import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { XMLParser, XMLValidator } from "fast-xml-parser";

const BOOKS_SPEC = [
  { key: "allied", dir: "01_allied", expectedCount: 12, partTitle: "第一部 同盟国联军" },
  { key: "soviet", dir: "02_soviet", expectedCount: 11, partTitle: "第二部 苏维埃联盟" },
  { key: "epsilon", dir: "03_epsilon", expectedCount: 11, partTitle: "第三部 厄普西隆军" },
  { key: "foehn", dir: "04_foehn", expectedCount: 8, partTitle: "第四部 焚风反抗军" },
];

const STANDALONE_VOLUMES_SPEC = [
  { key: "allied", dir: "01_第一部_盟军篇", startSeq: 1, endSeq: 12, expectedCount: 12 },
  { key: "soviet", dir: "02_第二部_苏联篇", startSeq: 1, endSeq: 11, expectedCount: 11 },
  { key: "epsilon", dir: "03_第三部_厄普西隆篇", startSeq: 1, endSeq: 11, expectedCount: 11 },
  { key: "foehn", dir: "04_第四部_焚风篇", startSeq: 1, endSeq: 8, expectedCount: 8 },
];

const CHAPTER_MIN_CJK = 4500;
const CHAPTER_MAX_CJK = 10000;
const TOTAL_MIN_CJK = 210000;
const TOTAL_MAX_CJK = 345000;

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

const GAME_UI_LEAKS = [
  "玩家一",
  "玩家二",
  "不再会导致任务失败",
  "任务失败",
  "提示——",
  "资金箱",
  "耐久度",
];

const PLAYBOOK_LEAKS = [
  "内容防火墙铁律",
  "Literary Craft Playbook",
  "改写前后对照模板",
  "铁律级章间共振桥",
  "慢燃五问",
];

const EXPLICIT_ANTI_DRIFT = [
  { wrong: "齐格弗里德", canonical: "西格弗里德" },
  { wrong: "战神坦克", canonical: "冥卫坦克" },
  { wrong: "吴秀蓉", canonical: "武秀荣" },
  { wrong: "凤小队", canonical: "疾风小队" },
  { wrong: "迦楼罗", canonical: "金翅鸟" },
  { wrong: "卡玛斯", canonical: "卡玛兹" },
  { wrong: "喀什米尔", canonical: "克什米尔" },
  { wrong: "马尔弗", canonical: "马尔翁" },
  { wrong: "阿姆莉可", canonical: "友川纪夫" },
  { wrong: "阿姆里奇", canonical: "友川纪夫" },
  { wrong: "诺里奥", canonical: "友川纪夫" },
  { wrong: "尤里卡", canonical: "优莱卡" },
  { wrong: "阿里兹", canonical: "阿莉兹" },
  { wrong: "阿利兹", canonical: "阿莉兹" },
  { wrong: "芸茹", canonical: "云茹" },
  { wrong: "米德加德", canonical: "非3.3.6单位禁用" },
  { wrong: "米德加尔特", canonical: "非3.3.6单位禁用" },
  { wrong: "杰克·哈洛", canonical: "安迪" },
  { wrong: "异教徒", canonical: "异教" },
  { wrong: "利布拉", canonical: "天秤" },
  { wrong: "莉布拉", canonical: "天秤" },
  { wrong: "？？？：", canonical: "具名角色或无线电代号" },
];

const GAG_CAMEO_BLOCKLIST = [
  { label: "暴龙", regex: /暴龙/ },
  { label: "霸王龙", regex: /霸王龙/ },
  { label: "法兰克福特", regex: /法兰克福特/ },
  { label: "克林特-西木", regex: /克林特-西木/ },
  { label: "西木之星", regex: /西木之星/ },
  { label: "史泰龙", regex: /史泰龙/ },
  { label: "兰博", regex: /兰博/ },
  { label: "施瓦辛格", regex: /施瓦辛格/ },
  { label: "法拉格", regex: /法拉格/ },
  { label: "北极熊", regex: /北极熊/ },
  { label: "六百六十六单位", regex: /六百六十六单位/ },
  { label: "奶牛帝国", regex: /奶牛帝国/ },
  { label: "冰淇淋车", regex: /冰淇淋车/ },
  { label: "猴子.*鬼魂", regex: /猴子.*鬼魂/ },
  { label: "好莱坞外景", regex: /好莱坞外景/ },
];

const RAW_INI_PLATE_LEAKS = [
  { label: "wood_b", regex: /\bwood_b\b/ },
  { label: "concrete_b", regex: /\bconcrete_b\b/ },
  { label: "shipyard", regex: /\bshipyard\b/ },
  { label: "wpower", regex: /\bwpower\b/ },
  { label: "Tracked/Crusher", regex: /Tracked\/Crusher/ },
  { label: "SpySatSpecial", regex: /SpySatSpecial/ },
  { label: "SonarPulseSpecial", regex: /SonarPulseSpecial/ },
  { label: "InstantShelterSpecial", regex: /InstantShelterSpecial/ },
  { label: "RepairDroneSpecial", regex: /RepairDroneSpecial/ },
  { label: "NavalMineSpecial", regex: /NavalMineSpecial/ },
  { label: "SpyPlaneSpecial", regex: /SpyPlaneSpecial/ },
  { label: "NotAnInhibitor", regex: /NotAnInhibitor/ },
  { label: "NotAShield", regex: /NotAShield/ },
  { label: "TankScanner", regex: /TankScanner/ },
  { label: "AFV", regex: /\bAFV\b/ },
  { label: "AirLift", regex: /\bAirLift\b/ },
  { label: "Transport", regex: /\bTransport\b/ },
  { label: "AirPower", regex: /\bAirPower\b/ },
  { label: "Civilian", regex: /\bCivilian\b/ },
  { label: "GAMGG", regex: /\bGAMGG\b/ },
  { label: "PSBOM", regex: /\bPSBOM\b/ },
  { label: "天秤提诺", regex: /天秤提诺/ },
  { label: "NAFIST", regex: /\bNAFIST\b/ },
  { label: "护甲 <raw_armor>", regex: /护甲\s+[a-z][a-z0-9_]*/ },
  { label: "超武：<raw_sw>", regex: /超武[：:]\s*[A-Za-z][A-Za-z0-9]*Special/ },
  { label: "部署：<RAW_ID>", regex: /部署[：:]\s*[A-Z]{3,}/ },
];

// v5.2 Hard Adverb Frequency Caps (per chapter)
const V52_ADVERB_CAPS = [
  { word: "死死", max: 2 },
  { word: "缓缓", max: 2 },
  { word: "狠狠", max: 2 },
  { word: "猛地", max: 2 },
  { word: "瞬间", max: 2 },
];
const V52_BANNED_ADVERB_COMBO = "死死卡死";

// v5.1/v5.2 Simile Balance & Anti-AI Cliché / Lab-Jargon Rules
const SIMILE_HARD_CAP = 14;
const SIMILE_IDEAL_MIN = 8;
const SIMILE_IDEAL_MAX = 12;
const NON_SIMILE_COMPOUNDS_RE =
  /如果|如何|如此|如今|如期|如实|如常|如故|如约|如愿|如初|如上|如下|不如|自如|比如|譬如|例如|莫如|一如既往|突如其来|恰如其分|诸如此类|何如|像样|不像话|[雕画头摄录显热成假幻偶群铜石塑佛神全息]像|自由女神像|影像|像素/g;
const SIMILE_TOKEN_RE = /(?:如同|宛如|犹如|好似|仿佛|恰似|就像|好像|倒像|像是|似的|像|如)/g;

const CLICHE_STOCK_METAPHORS = [
  { label: "灰抹布", regex: /灰抹布/ },
  { label: "砂纸", regex: /砂纸/ },
  { label: "灰铁兽", regex: /灰铁兽/ },
  { label: "圣诞老人", regex: /圣诞老人/ },
  { label: "省子弹", regex: /省子弹/ },
  { label: "断线风筝", regex: /断线风筝/ },
  {
    label: "花岗岩",
    regex: /(?:像|如|如同|宛如|好似|仿佛|似|稳如|硬如|冷如)(?:一块|整块)?花岗岩|花岗岩(?:一般|般|似的)/,
  },
  { label: "陈年血痂", regex: /陈年血痂/ },
];

const STIFF_LAB_JARGON = [
  { label: "骨传导", regex: /骨传导/ },
  { label: "冷油压", regex: /冷油压/ },
  { label: "接地铜排", regex: /接地铜排/ },
  { label: "散热片.*缩温", regex: /散热片.*缩温/ },
];

const NON_RED_BEAM_GUARD_RE = /光棱坦克|光棱攻城兵|磁暴|辐射|心灵|冷冻|声波/;
const WRONG_RED_LASER_COLOR_RE = /(?:蓝|青|绿|紫)(?:色|光)?(?:激光|光束)/;
const FORBIDDEN_ANNOTATED_SCREENSHOT_RE = /(?:^|[\\/])annotated(?:[\\/]|$)|_annotated(?=[.\\/]|$)/i;
const VALID_SCREENSHOT_EXT_RE = /\.(?:png|jpe?g)$/i;

// v6.0 Sentence-Length (>75ch) & Absurd Collocation Checks
const LONG_SENTENCE_MAX_CHARS = 75;
const LONG_SENTENCE_WARN_CAP = 5;
const LONG_SENTENCE_ERROR_CAP = 8;
const ABSURD_COLLOCATIONS = [
  { label: "拨不通.*井盖", regex: /拨不通.{0,12}井盖/ },
  { label: "接不通.*井盖", regex: /接不通.{0,12}井盖/ },
  { label: "街区屋顶.*铅皮屋顶", regex: /街区屋顶.{0,20}铅皮屋顶/ },
];

// Context-safe patterns for single-char hero misnaming "芬" (canonical: 菲因 / Fin)
// Avoids false positives on 气氛, 氛围, 芬兰, 芬芳, etc.
const SINGLE_CHAR_FIN_PATTERNS = [
  /(?:^|[\s“"‘'「『（(])芬\s*[：:]/m,
  /[“"‘'「『]芬[”"’'」』]/,
  /[“"‘'「『]芬[，,！!？?]/,
  /(?:名叫|叫|唤作|名为|代号|那个|对|向|朝|给|问|拉|救)芬(?![兰芳尼达奇克])/,
  /(?<![\u4e00-\u9fff])芬(?![\u4e00-\u9fff])/,
];

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function normalizeRelPath(p) {
  return String(p || "").replace(/\\/g, "/").replace(/^\.\//, "");
}

function countCJK(text) {
  const matches = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  return matches ? matches.length : 0;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasText(v) {
  return typeof v === "string" && v.trim().length > 0;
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

function loadMissionCodeTokens(rootDir, errors) {
  const tmPath = path.join(rootDir, "sources", "timeline_master.json");
  if (!fs.existsSync(tmPath)) {
    errors.push("archive: missing sources/timeline_master.json");
    return [];
  }
  let tm;
  try {
    tm = JSON.parse(stripBom(fs.readFileSync(tmPath, "utf8")));
  } catch (err) {
    errors.push(`archive: invalid JSON in sources/timeline_master.json (${err.message})`);
    return [];
  }

  const entries = [];
  if (tm?.factions && typeof tm.factions === "object") {
    for (const list of Object.values(tm.factions)) {
      if (Array.isArray(list)) entries.push(...list);
    }
  }
  for (const key of ["timeline", "missions", "entries", "chapters"]) {
    if (Array.isArray(tm?.[key])) entries.push(...tm[key]);
  }

  const tokenSet = new Set();
  for (const e of entries) {
    if (hasText(e?.mission_id)) tokenSet.add(e.mission_id.trim());
    if (hasText(e?.mission_code)) tokenSet.add(e.mission_code.trim());
  }

  // Sort longest first so COOP-A01 matches before A01
  const tokens = [...tokenSet].sort((a, b) => b.length - a.length);
  return tokens.map((tok) => ({
    token: tok,
    regex: new RegExp(`(?<![A-Za-z0-9])${escapeRegExp(tok)}(?![A-Za-z0-9])`, "i"),
  }));
}

function findMissionCodeLeaks(text, tokenMatchers) {
  const hits = [];
  for (const m of tokenMatchers) {
    if (m.regex.test(text)) {
      hits.push(m.token);
    }
  }
  return hits;
}

function loadAntiDriftList(rootDir) {
  const map = new Map();
  for (const item of EXPLICIT_ANTI_DRIFT) {
    map.set(item.wrong, item);
  }
  const termPath = path.join(rootDir, "sources", "web_official", "zh_terminology_official.json");
  if (fs.existsSync(termPath)) {
    try {
      const termData = JSON.parse(stripBom(fs.readFileSync(termPath, "utf8")));
      const warns = termData?.metadata?.anti_drift_warnings || [];
      for (const w of warns) {
        for (const variant of w.rejected_variants || []) {
          if (typeof variant === "string" && variant.trim().length >= 2) {
            const v = variant.trim();
            if (!map.has(v)) {
              map.set(v, { wrong: v, canonical: w.canonical_zh || "" });
            }
          }
        }
      }
    } catch {
      // handled in archive check
    }
  }
  return [...map.values()];
}

function hasSingleCharFinTrap(text) {
  return SINGLE_CHAR_FIN_PATTERNS.some((re) => re.test(text));
}

function countOccurrences(text, substr) {
  if (!substr) return 0;
  let count = 0;
  let idx = 0;
  while ((idx = text.indexOf(substr, idx)) !== -1) {
    count++;
    idx += substr.length;
  }
  return count;
}

function splitProseAndAppendix(raw) {
  const match = raw.match(/\r?\n##\s+本章[^\n]*图鉴/);
  if (!match || match.index === undefined) {
    return { prose: raw, appendix: "" };
  }
  return {
    prose: raw.slice(0, match.index),
    appendix: raw.slice(match.index),
  };
}

function countSimiles(proseText) {
  const noImages = proseText.replace(/!\[[^\]]*\]\([^)]*\)/g, "");
  const cleaned = noImages.replace(NON_SIMILE_COMPOUNDS_RE, "");
  const matches = cleaned.match(SIMILE_TOKEN_RE);
  return matches ? matches.length : 0;
}

function countLongProseSentences(proseText, maxChars = LONG_SENTENCE_MAX_CHARS) {
  const lines = proseText.split(/\r?\n/).filter((line) => {
    const t = line.trim();
    if (!t) return false;
    if (/^#{1,6}\s+/.test(t)) return false;
    if (t.startsWith(">")) return false;
    if (/^\*\s*\d{4}年[^\n*]+\*\s*$/.test(t)) return false;
    if (/^!\[[^\]]*\]\([^)]*\)\s*$/.test(t)) return false;
    if (/^\*\*图\s*\d+/.test(t)) return false;
    if (/^(?:-{3,}|\*\s*\*\s*\*)\s*$/.test(t)) return false;
    return true;
  });

  let longCount = 0;
  for (const line of lines) {
    const stripped = line.replace(/!\[[^\]]*\]\([^)]*\)/g, "");
    const sentences = stripped.match(/[^。！？\r\n]+[。！？]+(?:[”’」』）)]*)?/g) || [];
    for (const sent of sentences) {
      const normalized = sent.replace(/\s+/g, "").trim();
      if (normalized.length > maxChars) {
        longCount++;
      }
    }
  }
  return longCount;
}

function loadUnitFxGroundTruth(rootDir, errors) {
  const gtPath = path.join(rootDir, "sources", "unit_fx_ground_truth.json");
  if (!fs.existsSync(gtPath)) {
    errors.push("archive: missing sources/unit_fx_ground_truth.json");
    return { loaded: false, unitCount: 0, redLaserUnits: [] };
  }
  let gt;
  try {
    gt = JSON.parse(stripBom(fs.readFileSync(gtPath, "utf8")));
  } catch (err) {
    errors.push(`archive: invalid JSON in sources/unit_fx_ground_truth.json (${err.message})`);
    return { loaded: false, unitCount: 0, redLaserUnits: [] };
  }

  const units = gt?.units && typeof gt.units === "object" ? gt.units : {};
  const unitKeys = Object.keys(units);
  if (unitKeys.length === 0) {
    errors.push("archive: sources/unit_fx_ground_truth.json contains 0 units");
    return { loaded: false, unitCount: 0, redLaserUnits: [] };
  }

  const redSet = new Set();
  for (const u of Object.values(units)) {
    if (!hasText(u?.name_zh)) continue;
    for (const slot of ["primary", "secondary", "elite_primary", "elite_secondary"]) {
      const w = u.weapons?.[slot];
      if (w?.is_laser && /^(?:200|255|155),0,0$/.test(String(w.laser_inner_rgb || ""))) {
        redSet.add(u.name_zh.trim());
      }
    }
  }

  return {
    loaded: true,
    unitCount: unitKeys.length,
    redLaserUnits: [...redSet].sort((a, b) => b.length - a.length),
  };
}

function checkUnitFxInProse(text, relPath, unitFxRules, errors, stats) {
  if (!unitFxRules?.loaded || !Array.isArray(unitFxRules.redLaserUnits)) return;
  const clauses = text.split(/[。！？；\r\n]/);
  for (const clause of clauses) {
    if (!clause || NON_RED_BEAM_GUARD_RE.test(clause)) continue;
    if (!WRONG_RED_LASER_COLOR_RE.test(clause)) continue;
    for (const unitName of unitFxRules.redLaserUnits) {
      if (clause.includes(unitName)) {
        if (stats) stats.unit_fx_violations++;
        errors.push(
          `ground_truth (${relPath}): "${unitName}" uses red laser per unit_fx_ground_truth.json, cannot be described as blue/cyan/green/purple beam`
        );
        break;
      }
    }
  }
}

function checkArchiveAndPlaybookIntegrity(rootDir, errors) {
  const stats = {
    chapters_dir_md_count: 0,
    sources_dir_ok: false,
    unit_fx_ground_truth_ok: false,
    unit_fx_ground_truth_units: 0,
    provenance_dir_json_count: 0,
    complete_novel_files_ok: false,
    playbook_ok: false,
  };

  const chaptersMd = walkFiles(path.join(rootDir, "chapters"), ".md");
  stats.chapters_dir_md_count = chaptersMd.length;
  if (chaptersMd.length === 0) {
    errors.push("archive: chapters/ missing or contains 0 .md files");
  }

  const tmExists = fs.existsSync(path.join(rootDir, "sources", "timeline_master.json"));
  const termExists = fs.existsSync(path.join(rootDir, "sources", "web_official", "zh_terminology_official.json"));
  stats.sources_dir_ok = tmExists && termExists;
  if (!tmExists) errors.push("archive: missing sources/timeline_master.json");
  if (!termExists) errors.push("archive: missing sources/web_official/zh_terminology_official.json");

  const provJson = walkFiles(path.join(rootDir, "provenance"), ".json");
  stats.provenance_dir_json_count = provJson.length;
  if (provJson.length === 0) {
    errors.push("archive: provenance/ missing or contains 0 .json files");
  }

  let completeOk = true;
  for (const rel of [
    "Mental_Omega_3.3.6_Complete_Novel.md",
    "Mental_Omega_3.3.6_Complete_Novel.epub",
    "Mental_Omega_3.3.6_Complete_Novel.docx",
  ]) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs) || fs.statSync(abs).size === 0) {
      errors.push(`archive: missing or empty ${rel}`);
      completeOk = false;
    }
  }
  stats.complete_novel_files_ok = completeOk;

  const playbookPath = path.join(rootDir, "readers_edition", "LITERARY_CRAFT_PLAYBOOK.md");
  if (!fs.existsSync(playbookPath) || fs.statSync(playbookPath).size === 0) {
    errors.push("archive: missing or empty readers_edition/LITERARY_CRAFT_PLAYBOOK.md");
  } else {
    stats.playbook_ok = true;
  }

  return stats;
}

function validateChapterMarkdown({
  absPath,
  relPath,
  rootDir,
  expectedSeq = null,
  requireDateline = false,
  verifyImages = false,
  tokenMatchers,
  antiDriftList,
  unitFxRules,
  errors,
  warnings,
  stats,
}) {
  const fileName = path.basename(absPath);

  // Check filename for mission codes
  const fnCodeLeaks = findMissionCodeLeaks(fileName, tokenMatchers);
  if (fnCodeLeaks.length > 0) {
    if (stats) stats.mission_code_leaks += fnCodeLeaks.length;
    errors.push(`hygiene (${relPath}): filename contains forbidden mission code(s): [${fnCodeLeaks.join(", ")}]`);
  }

  const raw = stripBom(fs.readFileSync(absPath, "utf8"));
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    errors.push(`prose (${relPath}): file is empty`);
    return null;
  }

  // Disallow YAML frontmatter
  if (/^---\s*(?:\r?\n[\s\S]*?\r?\n---\s*(?:\r?\n|$))/.test(trimmed)) {
    errors.push(`hygiene (${relPath}): forbidden YAML frontmatter detected`);
  }

  const lines = trimmed.split(/\r?\n/);
  const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
  const firstLine = nonEmptyLines[0] || "";

  let h1Title = fileName.replace(/\.md$/i, "");
  let chapterNum = null;
  const h1Match = firstLine.match(/^#\s+第(\d+)章\s+(.+)$/);
  if (!h1Match) {
    errors.push(`prose (${relPath}): line 1 must match "# 第<N>章 <Title>", got "${firstLine.slice(0, 60)}"`);
  } else {
    chapterNum = Number(h1Match[1]);
    h1Title = firstLine.replace(/^#\s+/, "").trim();
    if (expectedSeq !== null && chapterNum !== expectedSeq) {
      errors.push(
        `prose (${relPath}): expected sequential chapter number 第${expectedSeq}章, got 第${chapterNum}章`
      );
    }
    if (!hasText(h1Match[2])) {
      errors.push(`prose (${relPath}): chapter title after 第${chapterNum}章 is empty`);
    }
  }

  if (requireDateline) {
    const openerSlice = nonEmptyLines.slice(1, 12);
    const hasDateline = openerSlice.some((l) => /^\*\s*\d{4}年[^\n*]+\*\s*$/.test(l.trim()));
    if (!hasDateline) {
      errors.push(
        `prose (${relPath}): Part-opening chapter missing mandatory "*YYYY年...*" dateline near opener`
      );
    }
  }

  const { prose } = splitProseAndAppendix(raw);
  const proseCjk = countCJK(prose);
  const totalCjk = countCJK(raw);
  if (proseCjk < CHAPTER_MIN_CJK || proseCjk > CHAPTER_MAX_CJK) {
    errors.push(
      `volume (${relPath}): CJK count ${proseCjk} out of slow-burn bounds [${CHAPTER_MIN_CJK}, ${CHAPTER_MAX_CJK}]`
    );
  }

  // Dynamic mission code scan in prose
  const proseCodeLeaks = findMissionCodeLeaks(raw, tokenMatchers);
  if (proseCodeLeaks.length > 0) {
    if (stats) stats.mission_code_leaks += proseCodeLeaks.length;
    errors.push(`hygiene (${relPath}): prose contains forbidden mission code(s): [${proseCodeLeaks.join(", ")}]`);
  }

  // Debug tags & system prompts & playbook leaks
  if (/\[CSF:/i.test(raw)) {
    errors.push(`hygiene (${relPath}): contains forbidden [CSF:...] tag`);
  }
  if (/\[系统提示\]/.test(raw)) {
    errors.push(`hygiene (${relPath}): contains forbidden [系统提示] tag`);
  }
  for (const pbLeak of PLAYBOOK_LEAKS) {
    if (raw.includes(pbLeak)) {
      errors.push(`hygiene (${relPath}): leaked LITERARY_CRAFT_PLAYBOOK.md marker "${pbLeak}"`);
    }
  }

  // Legacy IMPERIUM check (must be 0 across all 42 chapters)
  const imperiumHits = raw.match(/\bIMPERIUM\b/gi);
  if (imperiumHits && imperiumHits.length > 0) {
    if (stats) stats.imperium_leaks += imperiumHits.length;
    errors.push(
      `continuity (IMPERIUM): legacy placeholder "IMPERIUM" (${imperiumHits.length} hit(s)) must be replaced with "安迪" in ${relPath}`
    );
  }

  // UI leaks
  for (const leak of GAME_UI_LEAKS) {
    if (raw.includes(leak)) {
      if (stats) stats.ui_leak_violations++;
      errors.push(`hygiene (${relPath}): contains forbidden game-UI leak "${leak}"`);
    }
  }

  // Placeholders
  for (const pat of PLACEHOLDER_PATTERNS) {
    if (pat.regex.test(raw)) {
      errors.push(`hygiene (${relPath}): contains forbidden placeholder "${pat.label}"`);
    }
  }

  // Outline list rule (<= 3 markdown list lines per chapter)
  const listLines = lines.filter((l) => /^\s*(?:[-*]|\d+\.)\s+/.test(l));
  if (listLines.length > 3) {
    errors.push(`hygiene (${relPath}): zero-outline violation (${listLines.length} list lines > 3)`);
  }

  // Anti-drift traps
  for (const trap of antiDriftList) {
    if (raw.includes(trap.wrong)) {
      if (stats) stats.terminology_violations++;
      errors.push(
        `terminology (${relPath}): uses rejected variant "${trap.wrong}" (canonical: "${trap.canonical}")`
      );
    }
  }
  if (hasSingleCharFinTrap(raw)) {
    if (stats) stats.terminology_violations++;
    errors.push(`terminology (${relPath}): uses standalone single-char "芬" instead of "菲因"`);
  }

  for (const gag of GAG_CAMEO_BLOCKLIST) {
    if (gag.regex.test(raw)) {
      errors.push(`hygiene (${relPath}): contains forbidden gag/cameo reference "${gag.label}"`);
    }
  }

  // v5.2 Hard Adverb Frequency Caps
  if (prose.includes(V52_BANNED_ADVERB_COMBO)) {
    if (stats) stats.adverb_cap_violations++;
    errors.push(
      `style (${relPath}): contains forbidden v5.2 combo "${V52_BANNED_ADVERB_COMBO}" (${countOccurrences(prose, V52_BANNED_ADVERB_COMBO)} hit(s))`
    );
  }
  for (const cap of V52_ADVERB_CAPS) {
    const cnt = countOccurrences(prose, cap.word);
    if (cnt > cap.max) {
      if (stats) stats.adverb_cap_violations++;
      errors.push(`style (${relPath}): v5.2 adverb "${cap.word}" count ${cnt} exceeds cap ${cap.max}`);
    }
  }

  // v5.1/v5.2 Simile & Anti-AI Balance
  const simileCount = countSimiles(prose);
  if (simileCount > SIMILE_HARD_CAP) {
    if (stats) stats.simile_cap_violations++;
    errors.push(
      `style (${relPath}): simile count ${simileCount} exceeds v5.2 cap ${SIMILE_HARD_CAP} (ideal ${SIMILE_IDEAL_MIN}-${SIMILE_IDEAL_MAX})`
    );
  } else if (warnings && (simileCount < SIMILE_IDEAL_MIN || simileCount > SIMILE_IDEAL_MAX)) {
    warnings.push(
      `style (${relPath}): simile count ${simileCount} outside ideal ${SIMILE_IDEAL_MIN}-${SIMILE_IDEAL_MAX} band`
    );
  }

  for (const cliche of CLICHE_STOCK_METAPHORS) {
    if (cliche.regex.test(raw)) {
      if (stats) stats.cliche_metaphor_violations++;
      errors.push(`style (${relPath}): contains banned cliché stock metaphor "${cliche.label}"`);
    }
  }

  for (const jargon of STIFF_LAB_JARGON) {
    if (jargon.regex.test(raw)) {
      if (stats) stats.lab_jargon_violations++;
      errors.push(`style (${relPath}): contains stiff v5.0 lab jargon "${jargon.label}"`);
    }
  }

  // v6.0 Long prose sentences (>75ch) & absurd collocation checks
  const longSentenceCount = countLongProseSentences(prose);
  if (longSentenceCount > LONG_SENTENCE_ERROR_CAP) {
    if (stats) stats.long_sentence_violations++;
    errors.push(
      `style (${relPath}): v6.0 long prose sentences (>${LONG_SENTENCE_MAX_CHARS}ch) count ${longSentenceCount} exceeds cap ${LONG_SENTENCE_ERROR_CAP}`
    );
  } else if (warnings && longSentenceCount > LONG_SENTENCE_WARN_CAP) {
    warnings.push(
      `style (${relPath}): v6.0 long prose sentences (>${LONG_SENTENCE_MAX_CHARS}ch) count ${longSentenceCount} exceeds warn threshold ${LONG_SENTENCE_WARN_CAP}`
    );
  }

  for (const col of ABSURD_COLLOCATIONS) {
    if (col.regex.test(prose)) {
      if (stats) stats.collocation_violations++;
      errors.push(`style (${relPath}): contains absurd collocation / stacked-image regression "${col.label}"`);
    }
  }

  // unit_fx_ground_truth.json weapon FX consistency
  checkUnitFxInProse(raw, relPath, unitFxRules, errors, stats);

  // Verify embedded image links: forbid annotated screenshots (直接放原图), check existence when requested
  const imageMatches = [...raw.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)];
  const chapterDir = path.dirname(absPath);
  for (const m of imageMatches) {
    const imgRef = m[1].trim();
    const normalizedRef = normalizeRelPath(imgRef);
    if (FORBIDDEN_ANNOTATED_SCREENSHOT_RE.test(normalizedRef)) {
      if (stats) stats.annotated_screenshot_violations++;
      errors.push(
        `assets (${relPath}): annotated battlefield screenshot path "${imgRef}" is forbidden (直接放原图: use clean raw/official screenshot path instead of annotated/ or _annotated)`
      );
    }
    if (verifyImages && !/^https?:\/\//i.test(imgRef)) {
      const isBlueprintOrCard = /(?:^|\/)(?:blueprints|cards)(?:\/|$)/i.test(normalizedRef);
      if (!isBlueprintOrCard && !VALID_SCREENSHOT_EXT_RE.test(normalizedRef)) {
        errors.push(
          `assets (${relPath}): battlefield screenshot "${imgRef}" must be a clean .png/.jpg/.jpeg file`
        );
      }
      const candChapter = path.resolve(chapterDir, imgRef);
      const candRoot = path.resolve(rootDir, imgRef);
      const imgAbs = fs.existsSync(candChapter) ? candChapter : candRoot;
      if (!fs.existsSync(imgAbs) || fs.statSync(imgAbs).size === 0) {
        errors.push(`assets (${relPath}): missing or empty image "${imgRef}"`);
      }
    }
  }

  return {
    seq: expectedSeq ?? chapterNum,
    chapterNum,
    relPath,
    fileName,
    title: h1Title,
    cjk: proseCjk,
    totalCjk,
    simileCount,
    longSentenceCount,
    imageCount: imageMatches.length,
    raw,
  };
}

function checkLayoutAndChapters(rootDir, errors, warnings, tokenMatchers, antiDriftList, unitFxRules) {
  const stats = {
    total_chapters: 0,
    book_chapter_counts: {},
    total_cjk_chars: 0,
    book_cjk_subtotals: {},
    terminology_violations: 0,
    ui_leak_violations: 0,
    mission_code_leaks: 0,
    imperium_leaks: 0,
    adverb_cap_violations: 0,
    simile_cap_violations: 0,
    cliche_metaphor_violations: 0,
    lab_jargon_violations: 0,
    long_sentence_violations: 0,
    collocation_violations: 0,
    unit_fx_violations: 0,
    annotated_screenshot_violations: 0,
    andi_allied_hits: 0,
    andi_foehn_hits: 0,
  };

  const readersRoot = path.join(rootDir, "readers_edition");
  if (!fs.existsSync(readersRoot)) {
    errors.push("layout: missing readers_edition/ directory");
    return { stats, chapterRecords: [] };
  }

  // Disallow 00_frontmatter, 05_epilogue, or unexpected directories under readers_edition/
  const allowedDirs = new Set(BOOKS_SPEC.map((b) => b.dir));
  for (const ent of fs.readdirSync(readersRoot, { withFileTypes: true })) {
    if (ent.isDirectory()) {
      if (ent.name === "00_frontmatter" || ent.name === "05_epilogue" || ent.name.startsWith("00_") || ent.name.startsWith("05_")) {
        errors.push(`layout: forbidden directory readers_edition/${ent.name} (zero non-novel apparatus)`);
      } else if (!allowedDirs.has(ent.name)) {
        errors.push(`layout: unexpected directory readers_edition/${ent.name}`);
      }
    }
  }

  const chapterRecords = [];
  const bookFilesByKey = new Map();

  for (const book of BOOKS_SPEC) {
    const absBookDir = path.join(readersRoot, book.dir);
    if (!fs.existsSync(absBookDir)) {
      errors.push(`layout: missing readers_edition/${book.dir}`);
      stats.book_chapter_counts[book.key] = 0;
      stats.book_cjk_subtotals[book.key] = 0;
      continue;
    }

    const mdFiles = fs
      .readdirSync(absBookDir, { withFileTypes: true })
      .filter((ent) => ent.isFile() && ent.name.toLowerCase().endsWith(".md") && ent.name !== "LITERARY_CRAFT_PLAYBOOK.md")
      .map((ent) => ent.name)
      .sort((a, b) => a.localeCompare(b, "en"));

    stats.book_chapter_counts[book.key] = mdFiles.length;
    stats.total_chapters += mdFiles.length;
    if (mdFiles.length !== book.expectedCount) {
      errors.push(
        `layout (readers_edition/${book.dir}): expected ${book.expectedCount} chapters, got ${mdFiles.length}`
      );
    }

    let bookCjk = 0;
    const bookRecords = [];

    for (let idx = 0; idx < mdFiles.length; idx++) {
      const fileName = mdFiles[idx];
      const expectedSeq = idx + 1;
      const expectedPrefix = `${String(expectedSeq).padStart(2, "0")}_`;
      const relPath = normalizeRelPath(path.join("readers_edition", book.dir, fileName));
      const absPath = path.join(absBookDir, fileName);

      if (!fileName.startsWith(expectedPrefix)) {
        errors.push(`layout (${relPath}): expected filename starting with "${expectedPrefix}"`);
      }

      const validated = validateChapterMarkdown({
        absPath,
        relPath,
        rootDir,
        expectedSeq,
        requireDateline: idx === 0,
        verifyImages: false,
        tokenMatchers,
        antiDriftList,
        unitFxRules,
        errors,
        warnings,
        stats,
      });
      if (!validated) continue;

      bookCjk += validated.cjk;
      stats.total_cjk_chars += validated.cjk;

      const rec = {
        bookKey: book.key,
        ...validated,
      };
      bookRecords.push(rec);
      chapterRecords.push(rec);
    }

    stats.book_cjk_subtotals[book.key] = bookCjk;
    bookFilesByKey.set(book.key, bookRecords);
  }

  if (stats.total_chapters !== 42) {
    errors.push(`layout: expected 42 total chapters, got ${stats.total_chapters}`);
  }
  if (stats.total_cjk_chars < TOTAL_MIN_CJK || stats.total_cjk_chars > TOTAL_MAX_CJK) {
    errors.push(
      `volume: total CJK ${stats.total_cjk_chars} out of bounds [${TOTAL_MIN_CJK}, ${TOTAL_MAX_CJK}]`
    );
  }

  // Cast & Seam Continuity (安迪 replaces legacy IMPERIUM)
  const allied = bookFilesByKey.get("allied") || [];
  const soviet = bookFilesByKey.get("soviet") || [];
  const epsilon = bookFilesByKey.get("epsilon") || [];
  const foehn = bookFilesByKey.get("foehn") || [];

  for (const reqSeq of [1, 9, 11, 12]) {
    const ch = allied.find((c) => c.seq === reqSeq);
    if (!ch || !ch.raw.includes("安迪")) {
      errors.push(`continuity (安迪): missing required appearance in 01_allied Ch ${reqSeq}`);
    } else {
      stats.andi_allied_hits++;
    }
  }
  for (const reqSeq of [6, 7, 8]) {
    const ch = foehn.find((c) => c.seq === reqSeq);
    if (!ch || !ch.raw.includes("安迪")) {
      errors.push(`continuity (安迪): missing required appearance in 04_foehn Ch ${reqSeq}`);
    } else {
      stats.andi_foehn_hits++;
    }
  }

  const recurringLeads = [
    { name: "凯伦·沃森", records: allied, minChapters: 2, label: "01_allied" },
    { name: "加百列·金", records: allied, minChapters: 2, label: "01_allied" },
    { name: "高桥健二", records: allied, minChapters: 1, label: "01_allied" },
    { name: "阿列克谢·沃罗宁", records: soviet, minChapters: 2, label: "02_soviet" },
    { name: "马特奥·席尔瓦", records: soviet, minChapters: 2, label: "02_soviet" },
    { name: "异教", records: epsilon, minChapters: 2, label: "03_epsilon" },
    { name: "卡修斯·韦恩", records: epsilon, minChapters: 2, label: "03_epsilon" },
    { name: "阿米娜·哈桑", records: epsilon, minChapters: 2, label: "03_epsilon" },
    { name: "林海", records: foehn, minChapters: 2, label: "04_foehn" },
  ];
  for (const lead of recurringLeads) {
    const count = lead.records.filter((c) => c.raw.includes(lead.name)).length;
    if (count < lead.minChapters) {
      errors.push(
        `continuity (cast): "${lead.name}" appears in ${count} chapter(s) of ${lead.label} (expected >= ${lead.minChapters})`
      );
    }
  }

  return { stats, chapterRecords };
}

function inspectZipFirstEntry(buf) {
  if (buf.length < 38 || buf.readUInt32LE(0) !== 0x04034b50) {
    return { validHeader: false, reason: "Missing PK\\x03\\x04 local file header at offset 0" };
  }
  const compressionMethod = buf.readUInt16LE(8);
  const uncompressedSize = buf.readUInt32LE(22);
  const fileNameLen = buf.readUInt16LE(26);
  const extraLen = buf.readUInt16LE(28);
  const fileName = buf.subarray(30, 30 + fileNameLen).toString("utf8");
  const dataOffset = 30 + fileNameLen + extraLen;
  const content =
    compressionMethod === 0 && buf.length >= dataOffset + uncompressedSize
      ? buf.subarray(dataOffset, dataOffset + uncompressedSize).toString("utf8")
      : null;
  return { validHeader: true, fileName, compressionMethod, content };
}

function stripXmlTagsAndDecode(xml) {
  return xml
    .replace(/<[^>]+>/g, " ")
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

function checkCompiledPlainText(text, label, chapterRecords, tokenMatchers, errors) {
  for (const book of BOOKS_SPEC) {
    if (!text.includes(book.partTitle)) {
      errors.push(`deliverable (${label}): missing Part title "${book.partTitle}"`);
    }
  }
  let missingTitles = 0;
  for (const ch of chapterRecords) {
    if (!text.includes(ch.title)) {
      missingTitles++;
      if (missingTitles <= 10) {
        errors.push(`deliverable (${label}): missing chapter title "${ch.title}"`);
      }
    }
  }
  if (missingTitles > 10) {
    errors.push(`deliverable (${label}): ${missingTitles} total chapter titles missing`);
  }

  const codeLeaks = findMissionCodeLeaks(text, tokenMatchers);
  if (codeLeaks.length > 0) {
    errors.push(`deliverable (${label}): mission code leak(s): [${codeLeaks.join(", ")}]`);
  }

  for (const pbLeak of PLAYBOOK_LEAKS) {
    if (text.includes(pbLeak)) {
      errors.push(`deliverable (${label}): leaked LITERARY_CRAFT_PLAYBOOK.md marker "${pbLeak}"`);
    }
  }

  if (/\bIMPERIUM\b/i.test(text)) {
    errors.push(`deliverable (${label}): legacy placeholder "IMPERIUM" must be replaced with "安迪"`);
  }
  if (/\[系统提示\]/.test(text)) {
    errors.push(`deliverable (${label}): contains forbidden [系统提示] tag`);
  }
  if (/!\[[^\]]*\]\([^)]+\)/.test(text)) {
    errors.push(`deliverable (${label}): contains forbidden raw markdown image link`);
  }
  if (/visual_cache\/rendered_assets/i.test(text)) {
    errors.push(`deliverable (${label}): leaked visual_cache/rendered_assets path`);
  }
  if (/本章[^\n]*图鉴/.test(text)) {
    errors.push(`deliverable (${label}): leaked standalone visual appendix heading (本章...图鉴)`);
  }
}

async function checkDeliverables(rootDir, errors, chapterRecords, tokenMatchers) {
  const stats = {
    md_bytes: 0,
    epub_bytes: 0,
    epub_xml_validated: 0,
    docx_bytes: 0,
    docx_xml_validated: 0,
  };

  // 1. Markdown
  const mdPath = path.join(rootDir, "Mental_Omega_Novel_Readers_Edition.md");
  if (!fs.existsSync(mdPath)) {
    errors.push("deliverable: missing Mental_Omega_Novel_Readers_Edition.md");
  } else {
    const mdBuf = fs.readFileSync(mdPath);
    stats.md_bytes = mdBuf.length;
    if (mdBuf.length === 0) {
      errors.push("deliverable (Readers_Edition.md): file is 0 bytes");
    } else {
      const mdText = stripBom(mdBuf.toString("utf8"));
      checkCompiledPlainText(mdText, "Readers_Edition.md", chapterRecords, tokenMatchers, errors);
    }
  }

  // 2. EPUB 3
  const epubPath = path.join(rootDir, "Mental_Omega_Novel_Readers_Edition.epub");
  if (!fs.existsSync(epubPath)) {
    errors.push("deliverable: missing Mental_Omega_Novel_Readers_Edition.epub");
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
              for (const book of BOOKS_SPEC) {
                if (!navPlain.includes(book.partTitle)) {
                  errors.push(`deliverable (EPUB ${navZipPath}): TOC missing Part "${book.partTitle}"`);
                }
              }
              for (const ch of chapterRecords) {
                if (!navPlain.includes(ch.title)) {
                  errors.push(`deliverable (EPUB ${navZipPath}): TOC missing chapter "${ch.title}"`);
                }
              }
            }

            const itemrefsRaw = pkg?.spine?.itemref;
            const itemrefs = Array.isArray(itemrefsRaw) ? itemrefsRaw : itemrefsRaw ? [itemrefsRaw] : [];
            for (const ir of itemrefs) {
              if (ir?.["@_idref"] && !itemIds.has(ir["@_idref"])) {
                errors.push(`deliverable (EPUB ${opfPath}): spine idref "${ir["@_idref"]}" not found in manifest`);
              }
            }

            const ncxItem = items.find(
              (it) =>
                it &&
                (it["@_media-type"] === "application/x-dtbncx+xml" ||
                  String(it["@_href"] || "").toLowerCase().endsWith(".ncx"))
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

        const epubPlainChunks = [];
        for (const [entryName, zipObj] of Object.entries(zip.files)) {
          if (zipObj.dir) continue;
          const lower = entryName.toLowerCase();
          if (lower.endsWith(".opf") || lower.endsWith(".ncx") || lower.endsWith(".xhtml") || lower.endsWith(".xml")) {
            const text = await zipObj.async("string");
            validateXmlString(text, `EPUB ${entryName}`, errors);
            stats.epub_xml_validated++;
            if (lower.endsWith(".xhtml")) {
              epubPlainChunks.push(stripXmlTagsAndDecode(text));
            }
          }
        }
        if (epubPlainChunks.length > 0) {
          checkCompiledPlainText(
            epubPlainChunks.join("\n"),
            "Readers_Edition.epub",
            chapterRecords,
            tokenMatchers,
            errors
          );
        }
      } catch (err) {
        errors.push(`deliverable (EPUB): failed to open ZIP (${err.message})`);
      }
    }
  }

  // 3. DOCX
  const docxPath = path.join(rootDir, "Mental_Omega_Novel_Readers_Edition.docx");
  if (!fs.existsSync(docxPath)) {
    errors.push("deliverable: missing Mental_Omega_Novel_Readers_Edition.docx");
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
          checkCompiledPlainText(
            docPlain,
            "Readers_Edition.docx (word/document.xml)",
            chapterRecords,
            tokenMatchers,
            errors
          );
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

async function validateStandaloneDocx(absPath, label, { expectedTitle = null, requireMedia = false, tokenMatchers = [], errors }) {
  if (!fs.existsSync(absPath)) {
    errors.push(`bundle (${label}): missing DOCX file`);
    return { ok: false, bytes: 0, xmlValidated: 0, mediaCount: 0 };
  }
  const buf = fs.readFileSync(absPath);
  if (buf.length === 0) {
    errors.push(`bundle (${label}): DOCX is 0 bytes`);
    return { ok: false, bytes: 0, xmlValidated: 0, mediaCount: 0 };
  }

  let xmlValidated = 0;
  let mediaCount = 0;
  try {
    const zip = await JSZip.loadAsync(buf);
    if (!zip.file("[Content_Types].xml")) {
      errors.push(`bundle (${label}): DOCX missing [Content_Types].xml`);
    }
    const docXmlFile = zip.file("word/document.xml");
    if (!docXmlFile) {
      errors.push(`bundle (${label}): DOCX missing word/document.xml`);
    } else {
      const docXml = await docXmlFile.async("string");
      const docPlain = stripXmlTagsAndDecode(docXml);
      if (expectedTitle && !docPlain.includes(expectedTitle)) {
        errors.push(`bundle (${label}): DOCX missing chapter title "${expectedTitle}"`);
      }
      const codeLeaks = findMissionCodeLeaks(docPlain, tokenMatchers);
      if (codeLeaks.length > 0) {
        errors.push(`bundle (${label}): DOCX mission code leak(s): [${codeLeaks.join(", ")}]`);
      }
      for (const pbLeak of PLAYBOOK_LEAKS) {
        if (docPlain.includes(pbLeak)) {
          errors.push(`bundle (${label}): DOCX leaked playbook marker "${pbLeak}"`);
        }
      }
      if (/\bIMPERIUM\b/i.test(docPlain)) {
        errors.push(`bundle (${label}): DOCX contains legacy "IMPERIUM"`);
      }
      if (/\[系统提示\]/.test(docPlain)) {
        errors.push(`bundle (${label}): DOCX contains forbidden [系统提示]`);
      }
    }

    for (const [entryName, zipObj] of Object.entries(zip.files)) {
      if (zipObj.dir) continue;
      const lower = entryName.toLowerCase();
      if (lower.startsWith("word/media/")) {
        mediaCount++;
      } else if (lower.endsWith(".xml") || lower.endsWith(".rels")) {
        const text = await zipObj.async("string");
        validateXmlString(text, `${label} ${entryName}`, errors);
        xmlValidated++;
      }
    }
    if (requireMedia && mediaCount === 0) {
      errors.push(`bundle (${label}): DOCX contains 0 embedded images under word/media/`);
    }
  } catch (err) {
    errors.push(`bundle (${label}): DOCX failed to open ZIP (${err.message})`);
  }

  return { ok: true, bytes: buf.length, xmlValidated, mediaCount };
}

function validateStandalonePdf(absPath, label, errors) {
  if (!fs.existsSync(absPath)) {
    errors.push(`bundle (${label}): missing PDF file`);
    return { ok: false, bytes: 0 };
  }
  const buf = fs.readFileSync(absPath);
  if (buf.length === 0) {
    errors.push(`bundle (${label}): PDF is 0 bytes`);
    return { ok: false, bytes: 0 };
  }
  const head = buf.subarray(0, 8).toString("latin1");
  if (!head.startsWith("%PDF-1.")) {
    errors.push(`bundle (${label}): invalid PDF header "${head}"`);
  }
  const tail = buf.subarray(Math.max(0, buf.length - 1024)).toString("latin1");
  if (!tail.includes("%%EOF")) {
    errors.push(`bundle (${label}): PDF missing %%EOF trailer`);
  }
  return { ok: true, bytes: buf.length };
}

function isInsideStandaloneOutput(absPath, rootDir) {
  const standaloneRoot = path.resolve(rootDir, "心灵终结_图文小说版");
  const rel = path.relative(standaloneRoot, path.resolve(absPath));
  if (rel === "" || (!rel.startsWith("..") && !path.isAbsolute(rel))) return true;
  return path.resolve(absPath).split(/[\\/]/).includes("心灵终结_图文小说版");
}

export async function verifyStandaloneChapter(
  chapterTarget,
  rootDir = path.resolve(import.meta.dirname, ".."),
  options = {}
) {
  const errors = [];
  const warnings = [];
  const resolvedTarget = path.resolve(rootDir, chapterTarget);
  const pdfOnlyMode = options.pdfOnly ?? isInsideStandaloneOutput(resolvedTarget, rootDir);

  const tokenMatchers = loadMissionCodeTokens(rootDir, errors);
  const antiDriftList = loadAntiDriftList(rootDir);
  const unitFxRules = loadUnitFxGroundTruth(rootDir, errors);

  const stats = {
    target: resolvedTarget,
    pdf_only_mode: pdfOnlyMode,
    md_checked: false,
    docx_checked: false,
    pdf_checked: false,
    terminology_violations: 0,
    ui_leak_violations: 0,
    mission_code_leaks: 0,
    imperium_leaks: 0,
    adverb_cap_violations: 0,
    simile_cap_violations: 0,
    cliche_metaphor_violations: 0,
    lab_jargon_violations: 0,
    long_sentence_violations: 0,
    collocation_violations: 0,
    unit_fx_violations: 0,
    annotated_screenshot_violations: 0,
  };

  let mdPath = null;
  let docxPath = null;
  let pdfPath = null;
  let expectedTitle = null;
  let imageCount = 0;

  if (!fs.existsSync(resolvedTarget)) {
    const asPdf = `${resolvedTarget}.pdf`;
    const asMd = `${resolvedTarget}.md`;
    const asDocx = `${resolvedTarget}.docx`;
    if (pdfOnlyMode) {
      if (fs.existsSync(asPdf)) pdfPath = asPdf;
      else errors.push(`chapter: target PDF not found: ${asPdf}`);
      if (fs.existsSync(asMd)) errors.push(`standalone: forbidden .md file inside 心灵终结_图文小说版/: ${asMd}`);
      if (fs.existsSync(asDocx)) errors.push(`standalone: forbidden .docx file inside 心灵终结_图文小说版/: ${asDocx}`);
    } else if (fs.existsSync(asMd) || fs.existsSync(asDocx) || fs.existsSync(asPdf)) {
      if (fs.existsSync(asMd)) mdPath = asMd;
      if (fs.existsSync(asDocx)) docxPath = asDocx;
      if (fs.existsSync(asPdf)) pdfPath = asPdf;
    } else {
      errors.push(`chapter: target not found: ${resolvedTarget}`);
    }
  } else if (fs.statSync(resolvedTarget).isDirectory()) {
    const entries = fs.readdirSync(resolvedTarget, { withFileTypes: true }).filter((e) => e.isFile());
    const md = entries.find((e) => e.name.toLowerCase().endsWith(".md"));
    const docx = entries.find((e) => e.name.toLowerCase().endsWith(".docx"));
    const pdf = entries.find((e) => e.name.toLowerCase().endsWith(".pdf"));
    if (pdfOnlyMode) {
      if (md) errors.push(`standalone: forbidden .md file in PDF-only dir: ${md.name}`);
      if (docx) errors.push(`standalone: forbidden .docx file in PDF-only dir: ${docx.name}`);
      if (pdf) pdfPath = path.join(resolvedTarget, pdf.name);
      else errors.push(`chapter: directory contains no .pdf file: ${resolvedTarget}`);
    } else {
      if (md) mdPath = path.join(resolvedTarget, md.name);
      if (docx) docxPath = path.join(resolvedTarget, docx.name);
      if (pdf) pdfPath = path.join(resolvedTarget, pdf.name);
      if (!mdPath && !docxPath && !pdfPath) {
        errors.push(`chapter: directory contains no .md/.docx/.pdf files: ${resolvedTarget}`);
      }
    }
  } else {
    const ext = path.extname(resolvedTarget).toLowerCase();
    const stem = resolvedTarget.slice(0, resolvedTarget.length - ext.length);
    if (pdfOnlyMode) {
      if (ext !== ".pdf") {
        errors.push(`standalone: forbidden non-PDF target "${path.basename(resolvedTarget)}" inside 心灵终结_图文小说版/`);
      } else {
        pdfPath = resolvedTarget;
      }
      if (fs.existsSync(`${stem}.md`)) {
        errors.push(`standalone: forbidden .md sibling inside 心灵终结_图文小说版/: ${path.basename(stem)}.md`);
      }
      if (fs.existsSync(`${stem}.docx`)) {
        errors.push(`standalone: forbidden .docx sibling inside 心灵终结_图文小说版/: ${path.basename(stem)}.docx`);
      }
    } else {
      if (ext === ".md") mdPath = resolvedTarget;
      else if (ext === ".docx") docxPath = resolvedTarget;
      else if (ext === ".pdf") pdfPath = resolvedTarget;
      else errors.push(`chapter: unsupported extension "${ext}" (expected .md, .docx, or .pdf)`);

      // Auto-discover sibling bundle files when validating a standalone chapter file outside PDF-only output
      if (!mdPath && fs.existsSync(`${stem}.md`)) mdPath = `${stem}.md`;
      if (!docxPath && fs.existsSync(`${stem}.docx`)) docxPath = `${stem}.docx`;
      if (!pdfPath && fs.existsSync(`${stem}.pdf`)) pdfPath = `${stem}.pdf`;
    }
  }

  if (mdPath && !pdfOnlyMode) {
    const relPath = normalizeRelPath(path.relative(rootDir, mdPath));
    const rec = validateChapterMarkdown({
      absPath: mdPath,
      relPath,
      rootDir,
      expectedSeq: null,
      requireDateline: false,
      verifyImages: true,
      tokenMatchers,
      antiDriftList,
      unitFxRules,
      errors,
      warnings,
      stats,
    });
    stats.md_checked = true;
    if (rec) {
      expectedTitle = rec.title;
      imageCount = rec.imageCount;
      stats.cjk_chars = rec.cjk;
      stats.total_cjk_chars = rec.totalCjk;
      stats.simile_count = rec.simileCount;
      stats.long_sentence_count = rec.longSentenceCount;
      stats.image_count = rec.imageCount;
    }
  }

  if (docxPath && !pdfOnlyMode) {
    const relDocx = normalizeRelPath(path.relative(rootDir, docxPath));
    await validateStandaloneDocx(docxPath, relDocx, {
      expectedTitle,
      requireMedia: imageCount > 0,
      tokenMatchers,
      errors,
    });
    stats.docx_checked = true;
  }

  if (pdfPath) {
    const relPdf = normalizeRelPath(path.relative(rootDir, pdfPath));
    const fnCodeLeaks = findMissionCodeLeaks(path.basename(pdfPath), tokenMatchers);
    if (fnCodeLeaks.length > 0) {
      stats.mission_code_leaks += fnCodeLeaks.length;
      errors.push(`hygiene (${relPdf}): filename contains forbidden mission code(s): [${fnCodeLeaks.join(", ")}]`);
    }
    validateStandalonePdf(pdfPath, relPdf, errors);
    stats.pdf_checked = true;
  }

  const report = {
    generated_at: new Date().toISOString(),
    mode: "standalone_chapter",
    workspace: rootDir,
    overall_passed: errors.length === 0,
    checks: stats,
    errors,
    warnings,
  };

  if (options.outPath) {
    const outPath = path.resolve(rootDir, options.outPath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  }

  return report;
}

export async function verifyStandaloneDir(
  standaloneDir = path.join(path.resolve(import.meta.dirname, ".."), "心灵终结_图文小说版"),
  rootDir = path.resolve(import.meta.dirname, ".."),
  options = {}
) {
  const errors = [];
  const warnings = [];
  const resolvedDir = path.resolve(rootDir, standaloneDir);

  const tokenMatchers = loadMissionCodeTokens(rootDir, errors);
  const antiDriftList = loadAntiDriftList(rootDir);

  const stats = {
    standalone_dir: resolvedDir,
    pdf_only: true,
    index_pdf_ok: false,
    total_bundles: 0,
    volume_counts: {},
    forbidden_files: 0,
    forbidden_dirs: 0,
    mission_code_leaks: 0,
    annotated_screenshot_violations: 0,
  };

  if (!fs.existsSync(resolvedDir) || !fs.statSync(resolvedDir).isDirectory()) {
    errors.push(`standalone: missing directory ${resolvedDir}`);
  } else {
    // 1. Strict Root Check: ONLY 00_全书分章阅读目录索引.pdf + the 4 volume folders
    const allowedVolDirs = new Set(STANDALONE_VOLUMES_SPEC.map((v) => v.dir));
    for (const ent of fs.readdirSync(resolvedDir, { withFileTypes: true })) {
      if (ent.isDirectory()) {
        if (!allowedVolDirs.has(ent.name)) {
          stats.forbidden_dirs++;
          errors.push(
            `standalone: forbidden directory at root "${ent.name}" (only the 4 volume folders allowed; no assets/ or frontmatter/epilogue)`
          );
        }
      } else if (ent.isFile()) {
        if (ent.name !== "00_全书分章阅读目录索引.pdf") {
          stats.forbidden_files++;
          errors.push(
            `standalone: forbidden file at root "${ent.name}" (PDF-only packaging allows ONLY 00_全书分章阅读目录索引.pdf at root)`
          );
        }
      }
    }

    // 2. Master Index PDF
    const indexPdfPath = path.join(resolvedDir, "00_全书分章阅读目录索引.pdf");
    const idxPdfRes = validateStandalonePdf(indexPdfPath, "00_全书分章阅读目录索引.pdf", errors);
    stats.index_pdf_ok = idxPdfRes.ok && errors.every((e) => !e.includes("00_全书分章阅读目录索引.pdf"));

    // 3. Strict Volume Folder Check: ONLY standalone chapter PDFs (no subdirs/assets/, no .docx/.md/README.md, no mega-merged PDF)
    for (const vol of STANDALONE_VOLUMES_SPEC) {
      const volDirAbs = path.join(resolvedDir, vol.dir);
      if (!fs.existsSync(volDirAbs) || !fs.statSync(volDirAbs).isDirectory()) {
        errors.push(`standalone: missing volume directory "${vol.dir}"`);
        stats.volume_counts[vol.key] = 0;
        continue;
      }

      const seenSeqs = new Set();
      let volPdfCount = 0;
      for (const ent of fs.readdirSync(volDirAbs, { withFileTypes: true })) {
        const full = path.join(volDirAbs, ent.name);
        if (ent.isDirectory()) {
          stats.forbidden_dirs++;
          errors.push(
            `standalone (${vol.dir}): forbidden subdirectory "${ent.name}" (PDF-only packaging forbids assets/ inside 心灵终结_图文小说版/)`
          );
          continue;
        }
        if (!ent.isFile()) continue;

        const ext = path.extname(ent.name).toLowerCase();
        if (ext !== ".pdf") {
          stats.forbidden_files++;
          errors.push(
            `standalone (${vol.dir}): forbidden non-PDF file "${ent.name}" (PDF-only packaging forbids .docx/.md/README.md/assets)`
          );
          continue;
        }

        const fnCodeLeaks = findMissionCodeLeaks(ent.name, tokenMatchers);
        if (fnCodeLeaks.length > 0) {
          stats.mission_code_leaks += fnCodeLeaks.length;
          errors.push(`hygiene (${vol.dir}/${ent.name}): filename contains forbidden mission code(s): [${fnCodeLeaks.join(", ")}]`);
        }

        const chMatch = ent.name.match(/^第(\d{2})章_.+\.pdf$/);
        if (!chMatch) {
          stats.forbidden_files++;
          errors.push(
            `standalone (${vol.dir}): unexpected PDF "${ent.name}" (must match 第NN章_<标题>.pdf; no mega-merged or extra PDFs allowed)`
          );
          continue;
        }

        const seq = Number(chMatch[1]);
        if (seq < vol.startSeq || seq > vol.endSeq) {
          errors.push(
            `standalone (${vol.dir}): chapter PDF "${ent.name}" has out-of-range chapter index ${seq} (expected ${vol.startSeq}-${vol.endSeq})`
          );
        } else if (seenSeqs.has(seq)) {
          errors.push(`standalone (${vol.dir}): duplicate chapter PDF for 第${String(seq).padStart(2, "0")}章`);
        } else {
          seenSeqs.add(seq);
        }

        const pdfRes = validateStandalonePdf(full, `${vol.dir}/${ent.name}`, errors);
        if (pdfRes.ok) {
          volPdfCount++;
        }
      }

      for (let seq = vol.startSeq; seq <= vol.endSeq; seq++) {
        if (!seenSeqs.has(seq)) {
          const pad = String(seq).padStart(2, "0");
          errors.push(`standalone (${vol.dir}): missing standalone chapter PDF 第${pad}章_*.pdf`);
        }
      }

      stats.volume_counts[vol.key] = volPdfCount;
      stats.total_bundles += volPdfCount;
    }

    if (stats.total_bundles !== 42) {
      errors.push(`standalone: expected 42 standalone chapter PDFs across 4 volumes, got ${stats.total_bundles}`);
    }

    // 4. Verify rendered_assets outside output dir has zero annotated screenshots, zero anti-drift terms, and zero mission-code leaks
    const renderedAssetsRoot = path.join(rootDir, "visual_cache", "rendered_assets");
    if (fs.existsSync(renderedAssetsRoot)) {
      const pngs = walkFiles(renderedAssetsRoot, ".png");
      for (const p of pngs) {
        const rel = normalizeRelPath(path.relative(renderedAssetsRoot, p));
        if (FORBIDDEN_ANNOTATED_SCREENSHOT_RE.test(rel)) {
          stats.annotated_screenshot_violations++;
          errors.push(`assets (rendered_assets/${rel}): forbidden annotated screenshot path detected`);
        }
      }
      const plateJsons = walkFiles(renderedAssetsRoot, ".json").filter((p) => /_plates\.json$/i.test(p));
      for (const pj of plateJsons) {
        const rel = normalizeRelPath(path.relative(renderedAssetsRoot, pj));
        const rawJson = stripBom(fs.readFileSync(pj, "utf8"));
        for (const trap of antiDriftList) {
          if (rawJson.includes(trap.wrong)) {
            errors.push(`terminology (rendered_assets/${rel}): uses rejected variant "${trap.wrong}" (canonical: "${trap.canonical}")`);
          }
        }
        const leaks = findMissionCodeLeaks(rawJson, tokenMatchers);
        if (leaks.length > 0) {
          stats.mission_code_leaks += leaks.length;
          errors.push(`hygiene (rendered_assets/${rel}): contains forbidden mission code(s): [${leaks.join(", ")}]`);
        }
        for (const gag of GAG_CAMEO_BLOCKLIST) {
          if (gag.regex.test(rawJson)) {
            errors.push(`hygiene (rendered_assets/${rel}): contains forbidden gag/cameo reference "${gag.label}"`);
          }
        }
        const rawJsonNoParens = rawJson.replace(/（[^）"\n]*）/g, "");
        for (const iniLeak of RAW_INI_PLATE_LEAKS) {
          if (iniLeak.regex.test(rawJsonNoParens)) {
            errors.push(`hygiene (rendered_assets/${rel}): contains raw INI token "${iniLeak.label}"`);
          }
        }
      }
    }
    const specsRoot = path.join(rootDir, "visual_cache", "specs");
    if (fs.existsSync(specsRoot)) {
      const specJsons = walkFiles(specsRoot, ".json").filter((p) => /_spec\.json$/i.test(p));
      for (const sj of specJsons) {
        const rel = normalizeRelPath(path.relative(specsRoot, sj));
        const specObj = JSON.parse(stripBom(fs.readFileSync(sj, "utf8")));
        const textFields = [];
        for (const pl of specObj.plates || []) {
          for (const k of ["title", "subtitle", "caption", "roleTitle", "roleDesc", "footerNote"]) {
            if (pl[k]) textFields.push(pl[k]);
          }
          for (const c of pl.callouts || []) {
            if (c.title) textFields.push(c.title);
            if (c.detail) textFields.push(c.detail);
          }
          for (const it of pl.items || []) {
            if (it.nameZh) textFields.push(it.nameZh);
            if (it.line1) textFields.push(it.line1);
            if (it.line2) textFields.push(it.line2);
          }
        }
        const joined = textFields.join("\n");
        for (const trap of antiDriftList) {
          if (joined.includes(trap.wrong)) {
            errors.push(`terminology (specs/${rel}): uses rejected variant "${trap.wrong}" (canonical: "${trap.canonical}")`);
          }
        }
        const leaks = findMissionCodeLeaks(joined, tokenMatchers);
        if (leaks.length > 0) {
          stats.mission_code_leaks += leaks.length;
          errors.push(`hygiene (specs/${rel}): PNG graphic text contains forbidden mission code(s): [${leaks.join(", ")}]`);
        }
        for (const gag of GAG_CAMEO_BLOCKLIST) {
          if (gag.regex.test(joined)) {
            errors.push(`hygiene (specs/${rel}): PNG graphic text contains forbidden gag/cameo reference "${gag.label}"`);
          }
        }
        const joinedNoParens = joined.replace(/（[^）\n]*）/g, "");
        for (const iniLeak of RAW_INI_PLATE_LEAKS) {
          if (iniLeak.regex.test(joinedNoParens)) {
            errors.push(`hygiene (specs/${rel}): PNG graphic text contains raw INI token "${iniLeak.label}"`);
          }
        }
      }
    }
  }

  const report = {
    generated_at: new Date().toISOString(),
    mode: "standalone_dir",
    workspace: rootDir,
    overall_passed: errors.length === 0,
    checks: stats,
    errors,
    warnings,
  };

  const outPath = options.outPath
    ? path.resolve(rootDir, options.outPath)
    : path.join(rootDir, "tests", "standalone_edition_gate1_report.json");
  if (options.writeReport !== false) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  }

  return report;
}

export async function verifyReadersEdition(
  rootDir = path.resolve(import.meta.dirname, ".."),
  options = {}
) {
  const errors = [];
  const warnings = [];
  const outPath = options.outPath
    ? path.resolve(rootDir, options.outPath)
    : path.join(rootDir, "tests", "readers_edition_gate1_report.json");
  const writeReport = options.writeReport !== false;

  const archiveStats = checkArchiveAndPlaybookIntegrity(rootDir, errors);
  const tokenMatchers = loadMissionCodeTokens(rootDir, errors);
  const antiDriftList = loadAntiDriftList(rootDir);
  const unitFxRules = loadUnitFxGroundTruth(rootDir, errors);
  archiveStats.unit_fx_ground_truth_ok = unitFxRules.loaded;
  archiveStats.unit_fx_ground_truth_units = unitFxRules.unitCount;

  const { stats: proseStats, chapterRecords } = checkLayoutAndChapters(
    rootDir,
    errors,
    warnings,
    tokenMatchers,
    antiDriftList,
    unitFxRules
  );
  const delivStats = await checkDeliverables(rootDir, errors, chapterRecords, tokenMatchers);

  const report = {
    generated_at: new Date().toISOString(),
    workspace: rootDir,
    overall_passed: errors.length === 0,
    checks: {
      archive: archiveStats,
      prose: proseStats,
      deliverables: delivStats,
      mission_tokens_loaded: tokenMatchers.length,
    },
    errors,
    warnings,
  };

  if (writeReport) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n", "utf8");
  }

  return report;
}

function parseCliArgs(argv) {
  const args = {
    root: path.resolve(import.meta.dirname, ".."),
    out: null,
    chapter: null,
    standaloneDir: null,
    standaloneDefault: false,
    quiet: false,
  };
  for (const arg of argv) {
    if (arg.startsWith("--root=")) args.root = path.resolve(arg.slice("--root=".length));
    else if (arg.startsWith("--out=")) args.out = arg.slice("--out=".length);
    else if (arg.startsWith("--chapter=")) args.chapter = arg.slice("--chapter=".length);
    else if (arg.startsWith("--standalone-dir=")) args.standaloneDir = arg.slice("--standalone-dir=".length);
    else if (arg === "--standalone-dir") args.standaloneDefault = true;
    else if (arg === "--quiet") args.quiet = true;
  }
  if (args.standaloneDefault && !args.standaloneDir) {
    args.standaloneDir = path.join(args.root, "心灵终结_图文小说版");
  }
  return args;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (isMain) {
  const args = parseCliArgs(process.argv.slice(2));
  const runner = args.chapter
    ? verifyStandaloneChapter(args.chapter, args.root, { outPath: args.out })
    : args.standaloneDir
      ? verifyStandaloneDir(args.standaloneDir, args.root, { outPath: args.out })
      : verifyReadersEdition(args.root, { outPath: args.out });

  runner
    .then((report) => {
      if (!args.quiet) {
        console.log(
          `[verify_readers_edition] passed=${report.overall_passed} errors=${report.errors.length} warnings=${report.warnings.length}`
        );
        if (report.errors.length > 0) {
          console.log("--- ERRORS (first 25) ---");
          for (const e of report.errors.slice(0, 25)) console.log("  ERROR:", e);
          if (report.errors.length > 25) console.log(`  ... and ${report.errors.length - 25} more errors`);
        }
      }
      process.exitCode = report.overall_passed ? 0 : 1;
    })
    .catch((err) => {
      console.error("[verify_readers_edition] fatal error:", err);
      process.exit(1);
    });
}
