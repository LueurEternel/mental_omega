import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { XMLParser, XMLValidator } from "fast-xml-parser";

let ROOT = path.resolve(import.meta.dirname, "..");

const POST_ALIASES = {
  AHEAVENHELL: "post:aheavenandhell",
  AHAMMERFALL: "post:ahammertofall",
  AINSOMNIA: "post:ainsom",
};

const ENDING_IDS = new Set(["ALLEND", "SOVEND", "EPSEND", "FOEEND"]);

const EXPECTED_FACTION_COUNTS = {
  allied: 43,
  soviet: 43,
  epsilon: 43,
  foehn: 8,
};

const PLACEHOLDER_PATTERNS = [
  { label: "TODO", regex: /\bTODO\b/i },
  { label: "TBD", regex: /\bTBD\b/i },
  { label: "FIXME", regex: /\bFIXME\b/i },
  { label: "XXX", regex: /\bXXX\b/ },
  { label: "待补充", regex: /待补充/ },
  { label: "略写", regex: /略写/ },
  { label: "剧情梗概", regex: /剧情梗概/ },
  { label: "占位", regex: /占位/ },
];

const EXTRA_ANTI_DRIFT = [
  { wrong: "战神坦克", canonical: "冥卫坦克", en: "Paladin Tank" },
  { wrong: "吴秀蓉", canonical: "武秀荣", en: "Wu Xiurong" },
  { wrong: "凤小队", canonical: "疾风小队", en: "Zephyr" },
  { wrong: "迦楼罗", canonical: "金翅鸟", en: "Garuda" },
  { wrong: "？？？：", canonical: "具名角色或明确无线电代号", en: "Unnamed speaker placeholder" },
  { wrong: "卡玛斯", canonical: "卡玛兹", en: "Kamaz" },
  { wrong: "喀什米尔", canonical: "克什米尔", en: "Kashmir" },
];

const GAME_UI_LEAKS = [
  "玩家一",
  "玩家二",
  "不再会导致任务失败",
  "任务失败",
  "提示——",
  "资金箱",
  "耐久度",
];

const GENERIC_PHRASES = [
  "重型火炮",
  "装甲部队",
  "敌军防线",
  "空中编队",
  "重型坦克集群",
  "远程火炮",
];

const URL_REGEX = /https?:\/\/[^\s"'<>)\]]+/g;

function parseArgs(argv) {
  const args = {
    stage: "all",
    root: path.resolve(import.meta.dirname, ".."),
    out: null,
    quiet: false,
  };
  for (const arg of argv) {
    if (arg.startsWith("--stage=")) {
      args.stage = arg.slice("--stage=".length).toLowerCase();
    } else if (arg.startsWith("--root=")) {
      args.root = path.resolve(arg.slice("--root=".length));
    } else if (arg.startsWith("--out=")) {
      args.out = arg.slice("--out=".length);
    } else if (arg === "--quiet") {
      args.quiet = true;
    }
  }
  ROOT = args.root;
  args.out = args.out ? path.resolve(ROOT, args.out) : path.join(ROOT, "tests", "gate1_report.json");
  return args;
}

function countCJK(text) {
  const matches = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  return matches ? matches.length : 0;
}

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function normalizeText(s) {
  return String(s || "").replace(/\s+/g, " ").trim();
}

function normalizeRelPath(p) {
  return String(p || "").replace(/\\/g, "/").replace(/^\.\//, "");
}

function readJsonSafe(filePath, errors, context) {
  if (!fs.existsSync(filePath)) {
    errors.push(`${context}: missing file ${path.relative(ROOT, filePath)}`);
    return null;
  }
  try {
    const raw = stripBom(fs.readFileSync(filePath, "utf8"));
    return JSON.parse(raw);
  } catch (err) {
    errors.push(`${context}: invalid JSON in ${path.relative(ROOT, filePath)} (${err.message})`);
    return null;
  }
}

function extractEntries(container) {
  if (!container) return [];
  if (Array.isArray(container)) return container;
  for (const key of ["missions", "entries", "timeline", "chapters", "items", "dossiers"]) {
    if (Array.isArray(container[key])) return container[key];
  }
  for (const groupKey of ["factions", "parts"]) {
    if (container[groupKey] && typeof container[groupKey] === "object") {
      const out = [];
      for (const [fac, val] of Object.entries(container[groupKey])) {
        if (Array.isArray(val)) {
          for (const item of val) out.push({ faction: fac, ...item });
        } else if (val && Array.isArray(val.missions)) {
          for (const item of val.missions) out.push({ faction: fac, ...item });
        } else if (val && Array.isArray(val.chapters)) {
          for (const item of val.chapters) out.push({ faction: fac, ...item });
        }
      }
      if (out.length > 0) return out;
    }
  }
  return [];
}

function loadCsfDictionaries() {
  const csfDir = path.join(ROOT, "sources", "csf");
  const enMap = new Map();
  const zhMap = new Map();
  const allKeys = new Set();
  const filesLoaded = [];

  if (!fs.existsSync(csfDir)) {
    return { enMap, zhMap, allKeys, filesLoaded, exists: false };
  }

  for (const name of fs.readdirSync(csfDir).sort()) {
    if (!name.endsWith(".json")) continue;
    const full = path.join(csfDir, name);
    try {
      const obj = JSON.parse(stripBom(fs.readFileSync(full, "utf8")));
      const targetMap = name.startsWith("en")
        ? enMap
        : name.startsWith("zh")
          ? zhMap
          : null;
      filesLoaded.push(name);
      for (const [k, v] of Object.entries(obj)) {
        if (k.startsWith("_")) continue;
        const lower = k.toLowerCase();
        allKeys.add(lower);
        if (targetMap && typeof v === "string") {
          targetMap.set(lower, v);
        } else if (targetMap && v && typeof v === "object" && typeof v.value === "string") {
          targetMap.set(lower, v.value);
        }
      }
    } catch {
      // handled in check1 if malformed
    }
  }

  return { enMap, zhMap, allKeys, filesLoaded, exists: true };
}

function walkFiles(dir, extFilter = null) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, extFilter));
    } else if (!extFilter || entry.name.toLowerCase().endsWith(extFilter)) {
      out.push(full);
    }
  }
  return out.sort();
}

function inferMissionFloor(entry) {
  const id = String(entry.mission_id || "").toUpperCase();
  const cat = String(entry.category || "").toLowerCase();
  if (ENDING_IDS.has(id) || cat === "ending" || cat === "epilogue") return 2200;
  if (id.startsWith("COOP-") || cat === "coop" || cat === "cooperative") return 1800;
  return 2600;
}

function extractZhUnitNames(node, outSet) {
  if (!node) return;
  if (typeof node === "string") {
    const s = node.trim();
    if (/[\u4e00-\u9fff]{2,}/.test(s) && s.length <= 24) outSet.add(s);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) extractZhUnitNames(item, outSet);
    return;
  }
  if (typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (k === "mission_id" || k === "faction" || k === "title_zh" || k === "location_zh" || k === "source" || k === "notes" || k === "description_zh") {
        continue;
      }
      if ((k === "name_zh" || k === "zh" || k === "unit_zh" || k === "display_zh" || k === "label_zh") && typeof v === "string") {
        const s = v.trim();
        if (/[\u4e00-\u9fff]{2,}/.test(s) && s.length <= 24) outSet.add(s);
      } else {
        extractZhUnitNames(v, outSet);
      }
    }
  }
}

function extractEasterEggRecords(node, out = []) {
  if (!node) return out;
  if (Array.isArray(node)) {
    for (const item of node) extractEasterEggRecords(item, out);
    return out;
  }
  if (typeof node === "object") {
    if (Array.isArray(node.chapters)) return extractEasterEggRecords(node.chapters, out);
    if (Array.isArray(node.all43EpsilonMaps)) return extractEasterEggRecords(node.all43EpsilonMaps, out);
    if (Array.isArray(node.foehnMaps)) return extractEasterEggRecords(node.foehnMaps, out);

    const hasMission = hasText(node.mission_id) || hasText(node.missionId);
    const hasTriggerOrEvidence =
      hasText(node.trigger_id) ||
      hasText(node.trigger_name) ||
      hasText(node.canon_safe_literary_hook) ||
      (Array.isArray(node.primary_eggs) && node.primary_eggs.length > 0) ||
      (Array.isArray(node.crate_triggers) && node.crate_triggers.length > 0) ||
      (Array.isArray(node.coreDestroyedJingles) && node.coreDestroyedJingles.length > 0) ||
      (Array.isArray(node.keywordTriggers) && node.keywordTriggers.length > 0) ||
      (node.counts && typeof node.counts === "object") ||
      (Array.isArray(node.secretCandidates) && node.secretCandidates.length > 0) ||
      (Array.isArray(node.allTextMessages) && node.allTextMessages.length > 0) ||
      (Array.isArray(node.triggers) && node.triggers.length > 0) ||
      (Array.isArray(node.csf_keys) && node.csf_keys.length > 0) ||
      hasText(node.description_zh);
    if (hasMission && hasTriggerOrEvidence) {
      out.push(node);
    } else {
      for (const val of Object.values(node)) {
        if (val && typeof val === "object") extractEasterEggRecords(val, out);
      }
    }
  }
  return out;
}

function hasText(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isPlaceholderPostEmpty(missionId, category) {
  return ENDING_IDS.has(String(missionId).toUpperCase()) || String(category).toLowerCase() === "ending";
}

function checkSources(errors, warnings) {
  const stats = {
    csf_files: [],
    csf_en_keys: 0,
    csf_zh_keys: 0,
    rckvid_lines: 0,
    manifest_missions: 0,
    timeline_missions: 0,
    faction_counts: {},
    dossiers_checked: 0,
    sp_brief_en_ok: 0,
    sp_brief_zh_ok: 0,
    sp_post_en_ok: 0,
    sp_post_zh_ok: 0,
    coop_brief_en_ok: 0,
    coop_brief_zh_ok: 0,
    mission_arsenals_checked: 0,
    easter_egg_files: 0,
    easter_egg_records: 0,
    web_official_files: 0,
  };
  const arsenalUnitsByMission = new Map();
  const missionsWithEggs = new Set();

  // 1. CSF tables
  const csf = loadCsfDictionaries();
  stats.csf_files = csf.filesLoaded;
  stats.csf_en_keys = csf.enMap.size;
  stats.csf_zh_keys = csf.zhMap.size;
  if (!csf.exists) {
    errors.push("sources: missing directory sources/csf");
  } else {
    if (csf.enMap.size < 10000) {
      errors.push(`sources/csf: expected >= 10000 EN CSF keys, got ${csf.enMap.size}`);
    }
    if (csf.zhMap.size < 10000) {
      errors.push(`sources/csf: expected >= 10000 ZH CSF keys, got ${csf.zhMap.size}`);
    }
  }

  // 2. RCKVID bilingual subtitles
  const rckvidPath = path.join(ROOT, "sources", "lore", "rckvid_subtitles.json");
  const rckvid = readJsonSafe(rckvidPath, errors, "sources/lore");
  if (rckvid) {
    const lines = Array.isArray(rckvid.lines) ? rckvid.lines : [];
    stats.rckvid_lines = lines.length;
    if (lines.length < 19) {
      errors.push(`sources/lore/rckvid_subtitles.json: expected >= 19 subtitle lines, got ${lines.length}`);
    }
    for (let i = 0; i < lines.length; i++) {
      if (!hasText(lines[i]?.en) || !hasText(lines[i]?.zh)) {
        errors.push(`sources/lore/rckvid_subtitles.json: line ${i + 1} missing en or zh text`);
      }
    }
  }

  // 3. Official web archive
  const webDir = path.join(ROOT, "sources", "web_official");
  if (!fs.existsSync(webDir)) {
    errors.push("sources: missing directory sources/web_official");
  } else {
    const webFiles = fs.readdirSync(webDir).sort();
    stats.web_official_files = webFiles.length;
    if (webFiles.length === 0) {
      errors.push("sources/web_official: directory is empty");
    }
    const jsonFiles = webFiles.filter((f) => f.endsWith(".json"));
    const mdFiles = webFiles.filter((f) => f.endsWith(".md"));
    if (jsonFiles.length === 0) {
      errors.push("sources/web_official: no JSON files found");
    }
    if (mdFiles.length === 0) {
      warnings.push("sources/web_official: no markdown files found");
    }

    const requiredNames = ["global_timeline.json", "zh_terminology_official.json"];
    for (const reqName of requiredNames) {
      if (!webFiles.includes(reqName)) {
        errors.push(`sources/web_official: missing required file ${reqName}`);
      }
    }
    const hasCoopOrFactions =
      webFiles.includes("coop_en.json") ||
      ["allied_official.json", "soviet_official.json", "epsilon_official.json", "foehn_official.json"].every((f) =>
        webFiles.includes(f)
      );
    if (!hasCoopOrFactions) {
      errors.push(
        "sources/web_official: expected coop_en.json or all 4 *_official.json files (allied/soviet/epsilon/foehn)"
      );
    }

    for (const f of webFiles) {
      const full = path.join(webDir, f);
      const raw = stripBom(fs.readFileSync(full, "utf8"));
      if (raw.trim().length === 0) {
        errors.push(`sources/web_official/${f}: file is empty`);
        continue;
      }
      if (f.endsWith(".json")) {
        try {
          JSON.parse(raw);
        } catch (err) {
          errors.push(`sources/web_official/${f}: invalid JSON (${err.message})`);
          continue;
        }
      }
      const urls = raw.match(URL_REGEX) || [];
      const moUrls = urls.filter((u) => u.includes("mentalomega.com") || u.includes("moapyr.fandom.com"));
      if (f.endsWith(".json") || f.endsWith(".md")) {
        if (moUrls.length === 0) {
          errors.push(`sources/web_official/${f}: contains no mentalomega.com or moapyr.fandom.com URLs`);
        }
      }
    }
  }

  // 4. sources_manifest.json & timeline_master.json
  const manifestPath = path.join(ROOT, "sources", "sources_manifest.json");
  const timelinePath = path.join(ROOT, "sources", "timeline_master.json");
  const manifest = readJsonSafe(manifestPath, errors, "sources");
  const timeline = readJsonSafe(timelinePath, errors, "sources");

  const manifestEntries = extractEntries(manifest).filter((e) => e && hasText(e.mission_id));
  const timelineEntries = extractEntries(timeline).filter((e) => e && hasText(e.mission_id));
  stats.manifest_missions = manifestEntries.length;
  stats.timeline_missions = timelineEntries.length;

  if (manifest && manifestEntries.length !== 137) {
    errors.push(`sources/sources_manifest.json: expected 137 mission/ending entries, got ${manifestEntries.length}`);
  }
  if (timeline && timelineEntries.length !== 137) {
    errors.push(`sources/timeline_master.json: expected 137 mission/ending entries, got ${timelineEntries.length}`);
  }

  const manifestIds = new Set(manifestEntries.map((e) => String(e.mission_id).toUpperCase()));
  const timelineIds = new Set();
  const factionCounts = { allied: 0, soviet: 0, epsilon: 0, foehn: 0 };
  const timelineById = new Map();

  for (let i = 0; i < timelineEntries.length; i++) {
    const entry = timelineEntries[i];
    const id = String(entry.mission_id).toUpperCase();
    const fac = String(entry.faction || "").toLowerCase();
    if (timelineIds.has(id)) {
      errors.push(`sources/timeline_master.json: duplicate mission_id "${id}"`);
    }
    timelineIds.add(id);
    timelineById.set(id, { ...entry, _order: i });

    if (fac in factionCounts) {
      factionCounts[fac]++;
    } else {
      errors.push(`sources/timeline_master.json: unknown faction "${entry.faction}" for "${id}"`);
    }

    if (!hasText(entry.chapter_file)) {
      errors.push(`sources/timeline_master.json: missing chapter_file for "${id}"`);
    }
    if (entry.chapter_number === undefined || entry.chapter_number === null || entry.chapter_number === "") {
      errors.push(`sources/timeline_master.json: missing chapter_number for "${id}"`);
    }
    if (!hasText(entry.chapter_title)) {
      errors.push(`sources/timeline_master.json: missing chapter_title for "${id}"`);
    }
  }
  stats.faction_counts = factionCounts;

  if (timeline) {
    for (const [fac, expected] of Object.entries(EXPECTED_FACTION_COUNTS)) {
      if (factionCounts[fac] !== expected) {
        errors.push(`sources/timeline_master.json: faction "${fac}" expected ${expected} entries, got ${factionCounts[fac]}`);
      }
    }
    for (const endId of ENDING_IDS) {
      if (!timelineIds.has(endId)) {
        errors.push(`sources/timeline_master.json: missing ending entry "${endId}"`);
      }
    }
    if (manifest) {
      for (const id of timelineIds) {
        if (!manifestIds.has(id)) {
          errors.push(`sources/sources_manifest.json: missing mission_id "${id}" present in timeline_master.json`);
        }
      }
    }

    // Chronological anchor checks (per TIMELINE_AUDIT.md)
    const chronoPairs = [
      ["SARCHE", "SBLEED"],
      ["SECLIPSE", "COOP-S07"],
      ["SARMS", "SFATAL"],
      ["COOP-E02", "EHUMAN"],
      ["ESPLIT", "ESANDS"],
      ["COOP-E11", "ENIGHT"],
      ["ENIGHT", "ESURV"],
      ["FCAPSULE", "FNOBODY"],
      ["FNOBODY", "FREMNANT"],
      ["FREMNANT", "FOEEND"],
    ];
    for (const [beforeId, afterId] of chronoPairs) {
      const bIdx = timelineById.get(beforeId)?._order;
      const aIdx = timelineById.get(afterId)?._order;
      if (bIdx !== undefined && aIdx !== undefined && bIdx >= aIdx) {
        errors.push(`sources/timeline_master.json: ${beforeId} (index ${bIdx}) must precede ${afterId} (index ${aIdx})`);
      }
    }
  }

  // 5. 137 per-mission dossiers under sources/missions/<ID>.json
  const missionsDir = path.join(ROOT, "sources", "missions");
  if (!fs.existsSync(missionsDir)) {
    errors.push("sources: missing directory sources/missions");
  } else {
    const idsToCheck = timelineIds.size > 0 ? [...timelineIds] : [...manifestIds];
    for (const id of idsToCheck) {
      const dossierPath = path.join(missionsDir, `${id}.json`);
      const d = readJsonSafe(dossierPath, errors, `sources/missions/${id}`);
      if (!d) continue;
      stats.dossiers_checked++;

      if (String(d.mission_id || "").toUpperCase() !== id) {
        errors.push(`sources/missions/${id}.json: mission_id mismatch ("${d.mission_id}")`);
      }
      if (!hasText(d.source_mix) && !hasText(d.source_map) && !hasText(d.resolved_from)) {
        errors.push(`sources/missions/${id}.json: missing source_mix/source_map attribution`);
      }
      if (!hasText(d.title_en) || !hasText(d.title_zh)) {
        errors.push(`sources/missions/${id}.json: missing title_en or title_zh`);
      }

      const cat = String(d.category || "").toLowerCase();
      const isEnd = isPlaceholderPostEmpty(id, cat);
      const isCoop = id.startsWith("COOP-") || cat === "coop" || cat === "cooperative";

      if (isEnd) {
        // Brief:EMPTY allowed; no post:* required
      } else if (isCoop) {
        const hasEn = hasText(d.briefing_en);
        const hasZh = hasText(d.coop_briefing_zh) || hasText(d.briefing_zh);
        if (hasEn) stats.coop_brief_en_ok++;
        else errors.push(`sources/missions/${id}.json: Co-Op missing briefing_en`);
        if (hasZh) stats.coop_brief_zh_ok++;
        else errors.push(`sources/missions/${id}.json: Co-Op missing coop_briefing_zh/briefing_zh`);
      } else {
        if (hasText(d.briefing_en)) stats.sp_brief_en_ok++;
        else errors.push(`sources/missions/${id}.json: SP mission missing briefing_en`);
        if (hasText(d.briefing_zh)) stats.sp_brief_zh_ok++;
        else errors.push(`sources/missions/${id}.json: SP mission missing briefing_zh`);

        if (hasText(d.post_en)) stats.sp_post_en_ok++;
        else {
          const aliasHint = POST_ALIASES[id] ? ` (alias ${POST_ALIASES[id]})` : "";
          errors.push(`sources/missions/${id}.json: SP mission missing post_en${aliasHint}`);
        }
        if (hasText(d.post_zh)) stats.sp_post_zh_ok++;
        else {
          const aliasHint = POST_ALIASES[id] ? ` (alias ${POST_ALIASES[id]})` : "";
          errors.push(`sources/missions/${id}.json: SP mission missing post_zh${aliasHint}`);
        }
      }
    }

    if (idsToCheck.length === 137) {
      if (stats.sp_post_en_ok < 97 || stats.sp_post_zh_ok < 97) {
        errors.push(
          `sources/missions: expected >= 97 SP post:* resolved in EN & ZH, got EN=${stats.sp_post_en_ok}, ZH=${stats.sp_post_zh_ok}`
        );
      }
      if (stats.coop_brief_en_ok < 36 || stats.coop_brief_zh_ok < 36) {
        errors.push(
          `sources/missions: expected 36 Co-Op briefings in EN & ZH, got EN=${stats.coop_brief_en_ok}, ZH=${stats.coop_brief_zh_ok}`
        );
      }
    }
  }

  // 6. 137 mission arsenal JSONs under sources/mission_arsenals/{allied,soviet,epsilon,foehn}/<ID>.json
  const arsenalsDir = path.join(ROOT, "sources", "mission_arsenals");
  if (!fs.existsSync(arsenalsDir)) {
    errors.push("sources: missing directory sources/mission_arsenals");
  } else {
    const idsToCheck = timelineIds.size > 0 ? [...timelineIds] : [...manifestIds];
    for (const id of idsToCheck) {
      const entry = timelineById.get(id) || manifestEntries.find((m) => String(m.mission_id).toUpperCase() === id);
      const fac = String(entry?.faction || "").toLowerCase();
      if (!fac || !(fac in EXPECTED_FACTION_COUNTS)) {
        errors.push(`sources/mission_arsenals: cannot determine valid faction for "${id}"`);
        continue;
      }
      const arsenalPath = path.join(arsenalsDir, fac, `${id}.json`);
      const a = readJsonSafe(arsenalPath, errors, `sources/mission_arsenals/${fac}/${id}`);
      if (!a) continue;
      stats.mission_arsenals_checked++;
      const unitNames = new Set();
      extractZhUnitNames(a, unitNames);
      arsenalUnitsByMission.set(id, unitNames);
    }
    if (idsToCheck.length === 137 && stats.mission_arsenals_checked !== 137) {
      errors.push(`sources/mission_arsenals: expected 137 arsenal JSONs, verified ${stats.mission_arsenals_checked}`);
    }
  }

  // 7. Verified map-editor easter eggs under sources/easter_eggs/
  const requiredEggFiles = [
    "allied_soviet_eggs.json",
    "epsilon_ep23_ep24_eggs.json",
    "foehn_capsule_reznov_eggs.json",
  ];
  const eggsDir = path.join(ROOT, "sources", "easter_eggs");
  if (!fs.existsSync(eggsDir)) {
    errors.push("sources: missing directory sources/easter_eggs");
  } else {
    for (const eggFile of requiredEggFiles) {
      const eggPath = path.join(eggsDir, eggFile);
      const eggData = readJsonSafe(eggPath, errors, `sources/easter_eggs/${eggFile}`);
      if (!eggData) continue;
      stats.easter_egg_files++;
      const records = extractEasterEggRecords(eggData);
      if (records.length === 0) {
        errors.push(
          `sources/easter_eggs/${eggFile}: contains 0 valid trigger/mission records (expected >= 1 entry with mission_id + trigger_id/trigger_name/csf_keys/description_zh)`
        );
      } else {
        stats.easter_egg_records += records.length;
        for (const rec of records) {
          const rawMid = rec.mission_id || rec.missionId;
          const mid = String(rawMid).toUpperCase();
          if (timelineById.size > 0 && !timelineById.has(mid)) {
            errors.push(`sources/easter_eggs/${eggFile}: unknown mission_id "${rawMid}"`);
          }
          const hasEggTriggers =
            (Array.isArray(rec.primary_eggs) && rec.primary_eggs.length > 0) ||
            (Array.isArray(rec.secretCandidates) && rec.secretCandidates.length > 0) ||
            (Array.isArray(rec.coreDestroyedJingles) && rec.coreDestroyedJingles.length > 0) ||
            (Array.isArray(rec.keywordTriggers) &&
              rec.keywordTriggers.some((t) => /\[egg\]/i.test(String(t?.name || t?.trigger_name || "")))) ||
            (Array.isArray(rec.other_flagged_triggers) &&
              rec.other_flagged_triggers.some((t) => /\[egg\]/i.test(String(t?.trigger_name || t?.name || "")))) ||
            (hasText(rec.trigger_name) && /\[egg\]/i.test(rec.trigger_name)) ||
            hasText(rec.trigger_id);
          if (hasEggTriggers) {
            missionsWithEggs.add(mid);
          }
        }
      }
    }
  }

  return { stats, csf, timelineEntries, timelineById, arsenalUnitsByMission, missionsWithEggs };
}

function checkProvenance(errors, warnings, csf, timelineById, missionsWithEggs) {
  const stats = {
    provenance_files: 0,
    provenance_chapters: 0,
    mission_ids_covered: 0,
    csf_keys_checked: 0,
    missing_csf_keys: 0,
    chapter_files_on_disk: 0,
    easter_eggs_referenced_defined: 0,
    easter_eggs_referenced_populated: 0,
  };

  const expectedProvFiles = [
    "provenance/01_allied_provenance.json",
    "provenance/02_soviet_provenance.json",
    "provenance/03_epsilon_provenance.json",
    "provenance/04_foehn_provenance.json",
  ];

  const coveredMissionsByFaction = {
    allied: new Set(),
    soviet: new Set(),
    epsilon: new Set(),
    foehn: new Set(),
  };
  const allCoveredMissions = new Set();
  const mappedChapterFiles = new Set();
  const chapterMissionsFromProv = new Map();

  for (const rel of expectedProvFiles) {
    const full = path.join(ROOT, rel);
    const data = readJsonSafe(full, errors, "provenance");
    if (!data) continue;
    stats.provenance_files++;

    const fileFaction = String(data.faction || "").toLowerCase();
    const chapters = Array.isArray(data.chapters) ? data.chapters : null;
    if (!chapters) {
      errors.push(`${rel}: missing "chapters" array`);
      continue;
    }

    for (const ch of chapters) {
      stats.provenance_chapters++;
      const chFile = normalizeRelPath(ch?.chapter_file);
      if (!chFile) {
        errors.push(`${rel}: provenance entry missing chapter_file`);
      } else {
        mappedChapterFiles.add(chFile);
        const absCh = path.join(ROOT, chFile);
        if (!fs.existsSync(absCh)) {
          errors.push(`${rel}: referenced chapter_file does not exist: ${chFile}`);
        }
      }

      const mids = Array.isArray(ch?.mission_ids) ? ch.mission_ids : [];
      if (chFile) {
        if (!chapterMissionsFromProv.has(chFile)) chapterMissionsFromProv.set(chFile, []);
        for (const mid of mids) chapterMissionsFromProv.get(chFile).push(String(mid).toUpperCase());
      }

      for (const rawMid of mids) {
        const mid = String(rawMid).toUpperCase();
        allCoveredMissions.add(mid);
        if (!timelineById.has(mid)) {
          errors.push(`${rel}: unknown mission_id "${mid}" not in timeline_master.json`);
        } else {
          const expectedFac = String(timelineById.get(mid).faction || "").toLowerCase();
          if (expectedFac in coveredMissionsByFaction) {
            if (fileFaction && fileFaction !== expectedFac && !chFile.startsWith("chapters/00_") && !chFile.startsWith("chapters/05_")) {
              warnings.push(`${rel}: mission "${mid}" belongs to "${expectedFac}" but is listed in "${fileFaction}" provenance`);
            }
            coveredMissionsByFaction[expectedFac].add(mid);
          }
        }
      }

      const isMissionChapter = mids.length > 0 || (!chFile.startsWith("chapters/00_") && !chFile.startsWith("chapters/05_"));
      if (isMissionChapter && (!Array.isArray(ch?.map_sources) || ch.map_sources.length === 0)) {
        errors.push(`${rel} (${chFile || "unknown"}): missing non-empty "map_sources" array`);
      }
      if (!Array.isArray(ch?.official_urls) || ch.official_urls.length === 0) {
        errors.push(`${rel} (${chFile || "unknown"}): missing non-empty "official_urls" array`);
      }
      if (!Array.isArray(ch?.key_characters) || ch.key_characters.length === 0) {
        errors.push(`${rel} (${chFile || "unknown"}): missing non-empty "key_characters" array`);
      }
      if (!hasText(ch?.canon_outcome_summary)) {
        errors.push(`${rel} (${chFile || "unknown"}): missing non-empty "canon_outcome_summary" string`);
      }
      if (!Array.isArray(ch?.easter_eggs_referenced)) {
        errors.push(`${rel} (${chFile || "unknown"}): missing "easter_eggs_referenced" array`);
      } else {
        stats.easter_eggs_referenced_defined++;
        if (ch.easter_eggs_referenced.length > 0) {
          stats.easter_eggs_referenced_populated++;
        } else if (isMissionChapter && mids.some((mid) => missionsWithEggs.has(mid))) {
          errors.push(
            `${rel} (${chFile || "unknown"}): mission(s) [${mids.join(", ")}] have easter-egg triggers in sources/easter_eggs/ so "easter_eggs_referenced" must be populated`
          );
        }
      }

      const csfKeys = Array.isArray(ch?.csf_keys_used) ? ch.csf_keys_used : [];
      for (const rawKey of csfKeys) {
        if (!hasText(rawKey)) continue;
        stats.csf_keys_checked++;
        const lower = String(rawKey).trim().toLowerCase();
        if (!csf.allKeys.has(lower)) {
          stats.missing_csf_keys++;
          errors.push(`${rel} (${chFile || "unknown"}): cited csf_key "${rawKey}" not found in sources/csf/`);
        }
      }
    }
  }

  stats.mission_ids_covered = allCoveredMissions.size;

  for (const [id, entry] of timelineById.entries()) {
    if (!allCoveredMissions.has(id)) {
      errors.push(`provenance: mission_id "${id}" from timeline_master.json is not covered in any provenance file`);
    }
    const tf = normalizeRelPath(entry.chapter_file);
    if (tf && !fs.existsSync(path.join(ROOT, tf))) {
      errors.push(`timeline_master.json: chapter_file "${tf}" (for ${id}) does not exist on disk`);
    }
  }

  // Every .md file under chapters/ must exist in provenance
  const chaptersDir = path.join(ROOT, "chapters");
  const diskChapterFiles = walkFiles(chaptersDir, ".md").map((abs) => normalizeRelPath(path.relative(ROOT, abs)));
  stats.chapter_files_on_disk = diskChapterFiles.length;

  if (diskChapterFiles.length === 0) {
    errors.push("chapters: no .md files found under chapters/");
  }

  const hasFrontmatter = diskChapterFiles.some((f) => f.startsWith("chapters/00_frontmatter/"));
  const hasEpilogue = diskChapterFiles.some((f) => f.startsWith("chapters/05_epilogue/"));
  if (!hasFrontmatter) errors.push("chapters: missing files under chapters/00_frontmatter/");
  if (!hasEpilogue) errors.push("chapters: missing files under chapters/05_epilogue/");

  for (const diskFile of diskChapterFiles) {
    if (!mappedChapterFiles.has(diskFile)) {
      errors.push(`provenance: chapter file on disk "${diskFile}" has no provenance entry`);
    }
  }

  // Clean-rename check across all provenance JSONs (including shards)
  const allProvFiles = walkFiles(path.join(ROOT, "provenance"), ".json");
  for (const absProv of allProvFiles) {
    const text = stripBom(fs.readFileSync(absProv, "utf8"));
    if (text.includes("杰克·哈洛")) {
      errors.push(`continuity (${normalizeRelPath(path.relative(ROOT, absProv))}): still contains old name "杰克·哈洛" (must be renamed to IMPERIUM)`);
    }
  }

  return { stats, diskChapterFiles, chapterMissionsFromProv };
}

function stripFencedTables(text) {
  return text
    .replace(/<!--\s*CODEX_TABLE_START\s*-->[\s\S]*?<!--\s*CODEX_TABLE_END\s*-->/g, "")
    .replace(/<!--\s*CHRONOLOGY_TABLE_START\s*-->[\s\S]*?<!--\s*CHRONOLOGY_TABLE_END\s*-->/g, "");
}

function checkProseAndTerminology(errors, warnings, diskChapterFiles, timelineById, chapterMissionsFromProv, arsenalUnitsByMission) {
  const stats = {
    chapters_checked: 0,
    total_cjk_chars: 0,
    frontmatter_cjk_chars: 0,
    epilogue_cjk_chars: 0,
    terminology_violations: 0,
    ui_leak_violations: 0,
    generic_phrase_chapters: 0,
    generic_phrase_hits: 0,
    chapters_without_named_units: 0,
    imperium_chapters: 0,
    imperium_directories: 0,
    old_name_leaks: 0,
  };

  // Build chapter_file -> list of timeline entries
  const fileToTimelineEntries = new Map();
  for (const entry of timelineById.values()) {
    const cf = normalizeRelPath(entry.chapter_file);
    if (!cf) continue;
    if (!fileToTimelineEntries.has(cf)) fileToTimelineEntries.set(cf, []);
    fileToTimelineEntries.get(cf).push(entry);
  }

  // Load anti-drift warnings from zh_terminology_official.json + fallback unit names
  const termPath = path.join(ROOT, "sources", "web_official", "zh_terminology_official.json");
  const antiDriftMap = new Map();
  for (const trap of EXTRA_ANTI_DRIFT) antiDriftMap.set(trap.wrong, trap);
  const fallbackOfficialUnits = new Set();

  if (fs.existsSync(termPath)) {
    try {
      const termData = JSON.parse(stripBom(fs.readFileSync(termPath, "utf8")));
      const warns = termData?.metadata?.anti_drift_warnings || [];
      for (const w of warns) {
        for (const variant of w.rejected_variants || []) {
          // Skip 1-char variants like "芬" that collide with everyday words (芬兰, 氛围)
          if (typeof variant === "string" && variant.trim().length >= 2) {
            const v = variant.trim();
            if (!antiDriftMap.has(v)) {
              antiDriftMap.set(v, {
                wrong: v,
                canonical: w.canonical_zh,
                en: w.en,
              });
            }
          }
        }
      }
      for (const secKey of ["heroes", "superweapons_and_lore_devices", "epic_and_special_units", "technologies_and_structures"]) {
        if (termData[secKey]) extractZhUnitNames(termData[secKey], fallbackOfficialUnits);
      }
    } catch {
      // already reported in checkSources
    }
  }
  const antiDriftList = [...antiDriftMap.values()];

  const chapterTitlesExpected = [];
  const imperiumFiles = new Set();
  const imperiumDirs = new Set();

  for (const relPath of diskChapterFiles) {
    const absPath = path.join(ROOT, relPath);
    const raw = stripBom(fs.readFileSync(absPath, "utf8"));
    stats.chapters_checked++;

    const trimmed = raw.trim();
    if (trimmed.length === 0) {
      errors.push(`prose (${relPath}): file is empty`);
      continue;
    }

    const lines = trimmed.split(/\r?\n/);
    const firstNonEmpty = lines.find((l) => l.trim().length > 0) || "";
    if (!firstNonEmpty.startsWith("# ")) {
      errors.push(`prose (${relPath}): must start with H1 heading "# ...", found "${firstNonEmpty.slice(0, 40)}"`);
    } else {
      const h1Title = firstNonEmpty.replace(/^#\s+/, "").trim();
      chapterTitlesExpected.push({ relPath, title: h1Title });

      const tEntries = fileToTimelineEntries.get(relPath);
      if (tEntries && tEntries.length === 1 && hasText(tEntries[0].chapter_title)) {
        const normH1 = normalizeText(h1Title);
        const expectedTitle = normalizeText(tEntries[0].chapter_title);
        const expectedNumRaw = tEntries[0].chronological_index ?? tEntries[0].chapter_number;
        const expectedNum = Number(expectedNumRaw);
        const numMatch = normH1.match(/^第0*(\d+)章\s*(.+)$/);
        const isExactMatch = normH1 === expectedTitle;
        const isNumberedMatch =
          Boolean(numMatch) &&
          !Number.isNaN(expectedNum) &&
          Number(numMatch[1]) === expectedNum &&
          normalizeText(numMatch[2]) === expectedTitle;
        if (!isExactMatch && !isNumberedMatch) {
          errors.push(
            `prose (${relPath}): H1 "${h1Title}" does not match timeline_master.json chapter_title "${expectedTitle}" (expected "${expectedTitle}" or "第${expectedNum}章 ${expectedTitle}")`
          );
        }
      }
    }

    if (/\[CSF:/i.test(raw)) {
      errors.push(`prose (${relPath}): contains forbidden [CSF:...] debug tag`);
    }

    for (const pat of PLACEHOLDER_PATTERNS) {
      if (pat.regex.test(raw)) {
        errors.push(`prose (${relPath}): contains forbidden placeholder "${pat.label}"`);
      }
    }

    // Terminology anti-drift check
    for (const trap of antiDriftList) {
      if (raw.includes(trap.wrong)) {
        stats.terminology_violations++;
        errors.push(
          `terminology (${relPath}): uses rejected variant "${trap.wrong}" instead of official "${trap.canonical}" (${trap.en})`
        );
      }
    }

    // Game-UI & player-index leak check
    for (const leak of GAME_UI_LEAKS) {
      if (raw.includes(leak)) {
        stats.ui_leak_violations++;
        errors.push(`prose-hygiene (${relPath}): contains forbidden game-UI / player-index leak "${leak}"`);
      }
    }

    // Spanning-character IMPERIUM continuity & clean-rename check
    if (raw.includes("杰克·哈洛")) {
      stats.old_name_leaks++;
      errors.push(`continuity (${relPath}): still contains old name "杰克·哈洛" (must be renamed to IMPERIUM)`);
    }
    if (raw.includes("IMPERIUM")) {
      imperiumFiles.add(relPath);
      const parts = relPath.split("/");
      if (parts.length >= 2) imperiumDirs.add(parts[1]);
    }

    const cjkCount = countCJK(raw);
    stats.total_cjk_chars += cjkCount;

    const isFrontmatter = relPath.startsWith("chapters/00_frontmatter/");
    const isEpilogue = relPath.startsWith("chapters/05_epilogue/");

    if (isFrontmatter) {
      stats.frontmatter_cjk_chars += cjkCount;
    } else if (isEpilogue) {
      stats.epilogue_cjk_chars += cjkCount;
    }

    // Zero-outline list/prose checks
    const bodyForOutlineCheck = isFrontmatter || isEpilogue ? stripFencedTables(raw) : raw;
    const bodyLines = bodyForOutlineCheck.split(/\r?\n/);
    const listLines = bodyLines.filter((l) => /^\s*(?:[-*]|\d+\.)\s+/.test(l));

    if (listLines.length > 3) {
      errors.push(
        `prose (${relPath}): zero-outline violation (${listLines.length} list-item lines > 3${isFrontmatter || isEpilogue ? " outside fenced tables" : ""})`
      );
    }

    if (isFrontmatter || isEpilogue) {
      const nonListNonHeadingChars = bodyLines
        .filter((l) => !/^\s*(?:[-*]|\d+\.)\s+/.test(l) && !/^\s*#/.test(l) && !/^\s*---+\s*$/.test(l))
        .join("\n").length;
      const totalNarrativeSectionChars = bodyLines
        .filter((l) => !/^\s*#/.test(l) && !/^\s*---+\s*$/.test(l))
        .join("\n").length;
      if (totalNarrativeSectionChars > 0) {
        const ratio = nonListNonHeadingChars / totalNarrativeSectionChars;
        if (ratio < 0.5) {
          errors.push(
            `prose (${relPath}): non-list prose ratio ${(ratio * 100).toFixed(1)}% < 50% outside fenced tables`
          );
        }
      }
    } else {
      // Narrative faction chapter floor check
      const tEntries = fileToTimelineEntries.get(relPath);
      const chapterMids = [];
      let floor = 0;
      if (tEntries && tEntries.length > 0) {
        for (const e of tEntries) {
          floor += inferMissionFloor(e);
          if (e.mission_id) chapterMids.push(String(e.mission_id).toUpperCase());
        }
      } else {
        const mids = chapterMissionsFromProv.get(relPath) || [];
        if (mids.length > 0) {
          for (const mid of mids) {
            const e = timelineById.get(mid);
            floor += e ? inferMissionFloor(e) : 2600;
            chapterMids.push(mid);
          }
        } else {
          floor = 2600;
        }
      }
      if (cjkCount < floor) {
        errors.push(`prose (${relPath}): CJK count ${cjkCount} < required floor ${floor}`);
      }

      // Generic-phrase & named official unit specificity check
      const foundGeneric = GENERIC_PHRASES.filter((p) => raw.includes(p));
      const candidateUnits = new Set();
      for (const mid of chapterMids) {
        const uSet = arsenalUnitsByMission.get(mid);
        if (uSet) {
          for (const u of uSet) candidateUnits.add(u);
        }
      }
      const unitPool = candidateUnits.size > 0 ? candidateUnits : fallbackOfficialUnits;
      const matchedUnits = [...unitPool].filter((u) => raw.includes(u));
      if (matchedUnits.length === 0) {
        stats.chapters_without_named_units++;
      }
      if (foundGeneric.length > 0) {
        stats.generic_phrase_chapters++;
        stats.generic_phrase_hits += foundGeneric.length;
        if (matchedUnits.length === 0) {
          errors.push(
            `specificity (${relPath}): generic phrases [${foundGeneric.join(", ")}] used with 0 named official units from mission arsenal`
          );
        } else {
          warnings.push(
            `specificity (${relPath}): generic phrases [${foundGeneric.join(", ")}] found (named units present: ${matchedUnits.length})`
          );
        }
      }
    }
  }

  if (stats.frontmatter_cjk_chars < 5000) {
    errors.push(`prose (chapters/00_frontmatter/): total CJK chars ${stats.frontmatter_cjk_chars} < 5000`);
  }
  if (stats.epilogue_cjk_chars < 2500) {
    errors.push(`prose (chapters/05_epilogue/): total CJK chars ${stats.epilogue_cjk_chars} < 2500`);
  }
  if (stats.total_cjk_chars < 330000) {
    errors.push(`prose (all chapters): total CJK chars ${stats.total_cjk_chars} < 330000`);
  }

  // IMPERIUM spanning-character continuity check (>= 10 chapters across >= 3 directories + exact anchors)
  stats.imperium_chapters = imperiumFiles.size;
  stats.imperium_directories = imperiumDirs.size;
  if (imperiumFiles.size < 10 || imperiumDirs.size < 3) {
    errors.push(
      `continuity (IMPERIUM): expected appearance in >= 10 chapters across >= 3 directories, got ${imperiumFiles.size} chapters across ${imperiumDirs.size} directories`
    );
  }
  const requiredImperiumMissionIds = [
    "AREDDAWN",
    "COOP-A01",
    "AGRID",
    "AINSOMNIA",
    "AWITHER",
    "AHAMARTIA",
    "ALLEND",
    "FPOINT",
    "FREMNANT",
    "FOEEND",
  ];
  for (const mid of requiredImperiumMissionIds) {
    const cf = normalizeRelPath(timelineById.get(mid)?.chapter_file);
    if (cf && !imperiumFiles.has(cf)) {
      errors.push(`continuity (IMPERIUM): missing required appearance in ${mid} (${cf})`);
    }
  }
  const epilogueRel = "chapters/05_epilogue/99_epilogue_and_chronology.md";
  if (diskChapterFiles.includes(epilogueRel) && !imperiumFiles.has(epilogueRel)) {
    errors.push(`continuity (IMPERIUM): missing required appearance in ${epilogueRel}`);
  }

  return { stats, chapterTitlesExpected };
}

function inspectZipFirstEntry(buf) {
  if (buf.length < 38 || buf.readUInt32LE(0) !== 0x04034b50) {
    return { validHeader: false, reason: "Missing PK\\x03\\x04 local file header at offset 0" };
  }
  const compressionMethod = buf.readUInt16LE(8);
  const compressedSize = buf.readUInt32LE(18);
  const uncompressedSize = buf.readUInt32LE(22);
  const fileNameLen = buf.readUInt16LE(26);
  const extraLen = buf.readUInt16LE(28);
  const fileName = buf.subarray(30, 30 + fileNameLen).toString("utf8");
  const dataOffset = 30 + fileNameLen + extraLen;
  const content =
    compressionMethod === 0 && buf.length >= dataOffset + uncompressedSize
      ? buf.subarray(dataOffset, dataOffset + uncompressedSize).toString("utf8")
      : null;
  return {
    validHeader: true,
    fileName,
    compressionMethod,
    compressedSize,
    uncompressedSize,
    content,
  };
}

function stripXmlTagsAndDecode(xml) {
  return xml
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function validateXmlString(xmlText, label, errors) {
  const res = XMLValidator.validate(xmlText);
  if (res !== true) {
    const msg = res?.err ? `${res.err.msg} (line ${res.err.line}, col ${res.err.col})` : "unknown XML error";
    errors.push(`${label}: XML validation failed - ${msg}`);
    return false;
  }
  return true;
}

async function checkDeliverables(errors, warnings, timelineById, chapterTitlesExpected) {
  const stats = {
    md_bytes: 0,
    epub_bytes: 0,
    epub_xml_validated: 0,
    docx_bytes: 0,
    docx_xml_validated: 0,
  };

  const h1ByFile = new Map();
  for (const ch of chapterTitlesExpected) {
    if (ch.relPath && hasText(ch.title)) h1ByFile.set(ch.relPath, ch.title.trim());
  }
  const titleGroups = [];
  const seenFiles = new Set();
  for (const e of timelineById.values()) {
    const cf = normalizeRelPath(e.chapter_file);
    const group = new Set();
    if (hasText(e.chapter_title)) group.add(e.chapter_title.trim());
    if (cf && h1ByFile.has(cf)) group.add(h1ByFile.get(cf));
    if (cf) seenFiles.add(cf);
    if (group.size > 0) titleGroups.push([...group]);
  }
  for (const [cf, h1] of h1ByFile.entries()) {
    if (!seenFiles.has(cf)) titleGroups.push([h1]);
  }

  const partChecks = [
    { name: "Allied", patterns: ["同盟国", "盟军"] },
    { name: "Soviet", patterns: ["苏联"] },
    { name: "Epsilon", patterns: ["厄普西隆"] },
    { name: "Foehn", patterns: ["焚风"] },
  ];

  // 1. Complete Markdown
  const mdPath = path.join(ROOT, "Mental_Omega_3.3.6_Complete_Novel.md");
  if (!fs.existsSync(mdPath)) {
    errors.push("deliverable: missing Mental_Omega_3.3.6_Complete_Novel.md");
  } else {
    const mdBuf = fs.readFileSync(mdPath);
    stats.md_bytes = mdBuf.length;
    if (mdBuf.length < 950000) {
      errors.push(`deliverable (Complete_Novel.md): UTF-8 size ${mdBuf.length} bytes < 950000`);
    }
    const mdText = mdBuf.toString("utf8");
    for (const p of partChecks) {
      if (!p.patterns.some((pat) => mdText.includes(pat))) {
        errors.push(`deliverable (Complete_Novel.md): missing Part header for ${p.name}`);
      }
    }
    let missingMdTitles = 0;
    for (const group of titleGroups) {
      if (!group.some((t) => mdText.includes(t))) {
        missingMdTitles++;
        if (missingMdTitles <= 10) {
          errors.push(`deliverable (Complete_Novel.md): missing chapter title "${group[0]}"`);
        }
      }
    }
    if (missingMdTitles > 10) {
      errors.push(`deliverable (Complete_Novel.md): ${missingMdTitles} total chapter titles missing`);
    }
  }

  // 2. EPUB 3
  const epubPath = path.join(ROOT, "Mental_Omega_3.3.6_Complete_Novel.epub");
  if (!fs.existsSync(epubPath)) {
    errors.push("deliverable: missing Mental_Omega_3.3.6_Complete_Novel.epub");
  } else {
    const epubBuf = fs.readFileSync(epubPath);
    stats.epub_bytes = epubBuf.length;
    if (epubBuf.length === 0) {
      errors.push("deliverable (EPUB): file is 0 bytes");
    } else {
      const firstEntry = inspectZipFirstEntry(epubBuf);
      if (!firstEntry.validHeader) {
        errors.push(`deliverable (EPUB): ${firstEntry.reason}`);
      } else {
        if (firstEntry.fileName !== "mimetype") {
          errors.push(`deliverable (EPUB): first ZIP entry must be "mimetype", got "${firstEntry.fileName}"`);
        }
        if (firstEntry.compressionMethod !== 0) {
          errors.push(
            `deliverable (EPUB): "mimetype" must be uncompressed STORE (method 0), got method ${firstEntry.compressionMethod}`
          );
        }
        if (firstEntry.content !== "application/epub+zip") {
          errors.push(
            `deliverable (EPUB): "mimetype" content must be "application/epub+zip", got ${JSON.stringify(firstEntry.content)}`
          );
        }
      }

      try {
        const zip = await JSZip.loadAsync(epubBuf);
        const xmlParser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

        // container.xml
        const containerFile = zip.file("META-INF/container.xml");
        let opfPath = "OEBPS/content.opf";
        if (!containerFile) {
          errors.push("deliverable (EPUB): missing META-INF/container.xml");
        } else {
          const containerXml = await containerFile.async("string");
          if (validateXmlString(containerXml, "EPUB META-INF/container.xml", errors)) {
            const parsed = xmlParser.parse(containerXml);
            const rootfiles = parsed?.container?.rootfiles?.rootfile;
            const rf = Array.isArray(rootfiles) ? rootfiles[0] : rootfiles;
            if (rf && rf["@_full-path"]) {
              opfPath = rf["@_full-path"];
            } else {
              errors.push("deliverable (EPUB): META-INF/container.xml missing rootfile full-path");
            }
          }
        }

        // content.opf
        const opfFile = zip.file(opfPath);
        if (!opfFile) {
          errors.push(`deliverable (EPUB): missing OPF file "${opfPath}"`);
        } else {
          const opfXml = await opfFile.async("string");
          const opfDir = path.posix.dirname(opfPath);
          if (validateXmlString(opfXml, `EPUB ${opfPath}`, errors)) {
            const opf = xmlParser.parse(opfXml);
            const pkg = opf?.package;
            const metas = pkg?.metadata?.meta;
            const metaList = Array.isArray(metas) ? metas : metas ? [metas] : [];
            const hasModified = metaList.some(
              (m) => m && m["@_property"] === "dcterms:modified" && hasText(String(m["#text"] ?? m))
            );
            if (!hasModified) {
              errors.push(`deliverable (EPUB ${opfPath}): missing <meta property="dcterms:modified">`);
            }

            const itemsRaw = pkg?.manifest?.item;
            const items = Array.isArray(itemsRaw) ? itemsRaw : itemsRaw ? [itemsRaw] : [];
            const itemIds = new Set();
            let hasNavProp = false;
            let navZipPath = null;
            for (const it of items) {
              if (!it) continue;
              if (it["@_id"]) itemIds.add(it["@_id"]);
              const props = String(it["@_properties"] || "").split(/\s+/);
              const href = it["@_href"];
              const targetZipPath = href
                ? opfDir === "."
                  ? href
                  : path.posix.join(opfDir, decodeURIComponent(href))
                : null;
              if (props.includes("nav")) {
                hasNavProp = true;
                navZipPath = targetZipPath;
              }
              if (targetZipPath && !zip.file(targetZipPath)) {
                errors.push(`deliverable (EPUB ${opfPath}): manifest href missing in ZIP: ${targetZipPath}`);
              }
            }
            if (!hasNavProp) {
              errors.push(`deliverable (EPUB ${opfPath}): manifest missing item with properties="nav"`);
            } else if (navZipPath && zip.file(navZipPath)) {
              const navXml = await zip.file(navZipPath).async("string");
              const navPlain = stripXmlTagsAndDecode(navXml);
              let missingNavTitles = 0;
              for (const group of titleGroups) {
                if (!group.some((t) => navPlain.includes(t))) {
                  missingNavTitles++;
                  if (missingNavTitles <= 5) {
                    errors.push(`deliverable (EPUB ${navZipPath}): TOC missing chapter title "${group[0]}"`);
                  }
                }
              }
              if (missingNavTitles > 5) {
                errors.push(`deliverable (EPUB ${navZipPath}): ${missingNavTitles} total chapter titles missing in TOC`);
              }
            }

            const itemrefsRaw = pkg?.spine?.itemref;
            const itemrefs = Array.isArray(itemrefsRaw) ? itemrefsRaw : itemrefsRaw ? [itemrefsRaw] : [];
            for (const ir of itemrefs) {
              if (ir?.["@_idref"] && !itemIds.has(ir["@_idref"])) {
                errors.push(`deliverable (EPUB ${opfPath}): spine idref "${ir["@_idref"]}" not found in manifest`);
              }
            }

            // EPUB 2 NCX monotonic playOrder check (1, 2, 3, ...)
            const ncxItem = items.find(
              (it) => it && (it["@_media-type"] === "application/x-dtbncx+xml" || String(it["@_href"] || "").toLowerCase().endsWith(".ncx"))
            );
            const ncxZipPath = ncxItem?.["@_href"]
              ? opfDir === "."
                ? ncxItem["@_href"]
                : path.posix.join(opfDir, decodeURIComponent(ncxItem["@_href"]))
              : "OEBPS/toc.ncx";
            const ncxFile = zip.file(ncxZipPath);
            if (!ncxFile) {
              errors.push(`deliverable (EPUB): missing NCX file "${ncxZipPath}"`);
            } else {
              const ncxXml = await ncxFile.async("string");
              const playOrders = [];
              const poRegex = /<navPoint\b[^>]*\bplayOrder=["'](\d+)["']/g;
              let m;
              while ((m = poRegex.exec(ncxXml)) !== null) {
                playOrders.push(Number(m[1]));
              }
              if (playOrders.length === 0) {
                errors.push(`deliverable (EPUB ${ncxZipPath}): no <navPoint playOrder="..."> elements found`);
              } else {
                for (let i = 0; i < playOrders.length; i++) {
                  if (playOrders[i] !== i + 1) {
                    errors.push(
                      `deliverable (EPUB ${ncxZipPath}): non-monotonic playOrder at navPoint #${i + 1}: expected ${i + 1}, got ${playOrders[i]}`
                    );
                    break;
                  }
                }
              }
            }
          }
        }

        // Validate every .opf, .ncx, .xhtml, .xml in EPUB
        for (const [entryName, zipObj] of Object.entries(zip.files)) {
          if (zipObj.dir) continue;
          const lower = entryName.toLowerCase();
          if (lower.endsWith(".opf") || lower.endsWith(".ncx") || lower.endsWith(".xhtml") || lower.endsWith(".xml")) {
            const text = await zipObj.async("string");
            validateXmlString(text, `EPUB ${entryName}`, errors);
            stats.epub_xml_validated++;
          }
        }
      } catch (err) {
        errors.push(`deliverable (EPUB): failed to open ZIP (${err.message})`);
      }
    }
  }

  // 3. DOCX
  const docxPath = path.join(ROOT, "Mental_Omega_3.3.6_Complete_Novel.docx");
  if (!fs.existsSync(docxPath)) {
    errors.push("deliverable: missing Mental_Omega_3.3.6_Complete_Novel.docx");
  } else {
    const docxBuf = fs.readFileSync(docxPath);
    stats.docx_bytes = docxBuf.length;
    if (docxBuf.length === 0) {
      errors.push("deliverable (DOCX): file is 0 bytes");
    } else {
      try {
        const zip = await JSZip.loadAsync(docxBuf);
        if (!zip.file("[Content_Types].xml")) {
          errors.push("deliverable (DOCX): missing [Content_Types].xml");
        }
        const docXmlFile = zip.file("word/document.xml");
        if (!docXmlFile) {
          errors.push("deliverable (DOCX): missing word/document.xml");
        } else {
          const docXml = await docXmlFile.async("string");
          const docPlain = stripXmlTagsAndDecode(docXml);
          if (docXml.length < 1000) {
            errors.push(`deliverable (DOCX): word/document.xml unexpectedly small (${docXml.length} chars)`);
          }
          for (const p of partChecks) {
            if (!p.patterns.some((pat) => docPlain.includes(pat))) {
              errors.push(`deliverable (DOCX word/document.xml): missing Part header for ${p.name}`);
            }
          }
          let missingDocxTitles = 0;
          for (const group of titleGroups) {
            if (!group.some((t) => docPlain.includes(t))) {
              missingDocxTitles++;
              if (missingDocxTitles <= 10) {
                errors.push(`deliverable (DOCX word/document.xml): missing chapter title "${group[0]}"`);
              }
            }
          }
          if (missingDocxTitles > 10) {
            errors.push(`deliverable (DOCX word/document.xml): ${missingDocxTitles} total chapter titles missing`);
          }
        }

        const settingsFile = zip.file("word/settings.xml");
        if (!settingsFile) {
          errors.push("deliverable (DOCX): missing word/settings.xml");
        } else {
          const settingsXml = await settingsFile.async("string");
          if (!/<w:updateFields\b/i.test(settingsXml)) {
            errors.push("deliverable (DOCX word/settings.xml): missing <w:updateFields> element");
          }
        }

        for (const [entryName, zipObj] of Object.entries(zip.files)) {
          if (zipObj.dir) continue;
          const lower = entryName.toLowerCase();
          if (lower.endsWith(".xml") || lower.endsWith(".rels")) {
            const text = await zipObj.async("string");
            validateXmlString(text, `DOCX ${entryName}`, errors);
            stats.docx_xml_validated++;
          }
        }
      } catch (err) {
        errors.push(`deliverable (DOCX): failed to open ZIP (${err.message})`);
      }
    }
  }

  return stats;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const errors = [];
  const warnings = [];

  const report = {
    generated_at: new Date().toISOString(),
    workspace: ROOT,
    stage: args.stage,
    overall_passed: false,
    checks: {},
    errors,
    warnings,
  };

  // Stage 1: Sources
  const { stats: sourceStats, csf, timelineById, arsenalUnitsByMission, missionsWithEggs } = checkSources(errors, warnings);
  report.checks.sources = sourceStats;

  if (args.stage !== "sources") {
    // Stage 2: Provenance
    const { stats: provStats, diskChapterFiles, chapterMissionsFromProv } = checkProvenance(
      errors,
      warnings,
      csf,
      timelineById,
      missionsWithEggs
    );
    report.checks.provenance = provStats;

    // Stage 3: Prose & Terminology
    const { stats: proseStats, chapterTitlesExpected } = checkProseAndTerminology(
      errors,
      warnings,
      diskChapterFiles,
      timelineById,
      chapterMissionsFromProv,
      arsenalUnitsByMission
    );
    report.checks.prose = proseStats;

    // Stage 4: Deliverables
    const delivStats = await checkDeliverables(errors, warnings, timelineById, chapterTitlesExpected);
    report.checks.deliverables = delivStats;
  }

  report.overall_passed = errors.length === 0;

  fs.mkdirSync(path.dirname(args.out), { recursive: true });
  fs.writeFileSync(args.out, JSON.stringify(report, null, 2), "utf8");

  if (!args.quiet) {
    console.log(`[verify_novel] stage=${args.stage} passed=${report.overall_passed} errors=${errors.length} warnings=${warnings.length}`);
    console.log(`[verify_novel] report written to ${args.out}`);
    if (errors.length > 0) {
      console.log("--- ERRORS (first 25) ---");
      for (const e of errors.slice(0, 25)) console.log("  ERROR:", e);
      if (errors.length > 25) console.log(`  ... and ${errors.length - 25} more errors`);
    }
    if (warnings.length > 0) {
      console.log("--- WARNINGS (first 10) ---");
      for (const w of warnings.slice(0, 10)) console.log("  WARN:", w);
    }
  }

  process.exitCode = report.overall_passed ? 0 : 1;
}

main().catch((err) => {
  console.error("[verify_novel] fatal error:", err);
  process.exit(1);
});
