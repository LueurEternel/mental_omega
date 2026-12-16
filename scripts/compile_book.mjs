import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { XMLValidator } from "fast-xml-parser";
import {
  AlignmentType,
  Bookmark,
  BorderStyle,
  Document,
  HeadingLevel,
  InternalHyperlink,
  LineRuleType,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableOfContents,
  TableRow,
  TextRun,
  WidthType,
} from "docx";

const ROOT = path.resolve(import.meta.dirname, "..");

const BOOK_TITLE_ZH = "心灵终结 3.3.6：四阵营全战役编年史诗小说";
const BOOK_TITLE_EN = "Mental Omega 3.3.6: Almost Perfect Yuri's Revenge — Complete Chronological Novel";
const BOOK_AUTHOR = "《心灵终结 3.3.6》正史编纂项目组（基于 Mental Omega 3.3.6 官方英文/中文版游戏解包数据与官方档案）";
const BOOK_IDENTIFIER = "urn:uuid:7a8f3d1e-3360-4f9b-9c21-mentalomega336";

const SECTIONS_SPEC = [
  {
    key: "frontmatter",
    dir: "chapters/00_frontmatter",
    partTitle: null,
    navTitle: "卷首：序言与世界观设定",
    partSubtitle: null,
    isPart: false,
  },
  {
    key: "allied",
    dir: "chapters/01_allied",
    partTitle: "第一部 同盟国联军",
    navTitle: "第一部 同盟国联军（Allied Nations · 42场战役 + 结局）",
    partSubtitle: "Allied Nations — 精密科学、自由壁垒与悖论之翼（共43章）",
    isPart: true,
    factionColor: "1B4F72",
  },
  {
    key: "soviet",
    dir: "chapters/02_soviet",
    partTitle: "第二部 苏维埃社会主义共和国联盟",
    navTitle: "第二部 苏维埃社会主义共和国联盟（Soviet Union · 42场战役 + 结局）",
    partSubtitle: "Soviet Union — 赤色洪流、内部分裂与钢铁悲歌（共43章）",
    isPart: true,
    factionColor: "7B241C",
  },
  {
    key: "epsilon",
    dir: "chapters/03_epsilon",
    partTitle: "第三部 厄普西隆军",
    navTitle: "第三部 厄普西隆军（Epsilon Army · 42场战役 + 结局）",
    partSubtitle: "Epsilon Army — 暗影帝国、心灵造物与同一意志（共43章）",
    isPart: true,
    factionColor: "4A235A",
  },
  {
    key: "foehn",
    dir: "chapters/04_foehn",
    partTitle: "第四部 焚风反抗军",
    navTitle: "第四部 焚风反抗军（Foehn Revolt · 7场战役 + 结局）",
    partSubtitle: "Foehn Revolt — 时空孤岛、三翼协同与自由之风（共8章）",
    isPart: true,
    factionColor: "117864",
  },
  {
    key: "epilogue",
    dir: "chapters/05_epilogue",
    partTitle: "终幕与全战役编年总表",
    navTitle: "终幕与全战役编年总表",
    partSubtitle: "Epilogue & Complete Chronology — 四重结局交汇与全137编年节点总览",
    isPart: true,
    factionColor: "2C3E50",
  },
];

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function normalizeRelPath(p) {
  return String(p || "").replace(/\\/g, "/").replace(/^\.\//, "");
}

function readJson(relPath) {
  const full = path.join(ROOT, relPath);
  return JSON.parse(stripBom(fs.readFileSync(full, "utf8")));
}

function writeJson(relPath, obj) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, JSON.stringify(obj, null, 2) + "\n", "utf8");
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function countCJK(text) {
  const matches = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  return matches ? matches.length : 0;
}

function loadTimelineIndex() {
  const tm = readJson("sources/timeline_master.json");
  const byFile = new Map();
  const byMissionId = new Map();
  for (const [faction, list] of Object.entries(tm.factions || {})) {
    for (const entry of list) {
      const cf = normalizeRelPath(entry.chapter_file);
      const mid = String(entry.mission_id || "").toUpperCase();
      const enriched = { ...entry, faction };
      if (cf) byFile.set(cf, enriched);
      if (mid) byMissionId.set(mid, enriched);
    }
  }
  return { tm, byFile, byMissionId };
}

function loadEasterEggsIndex() {
  const byMissionId = new Map();
  const addEntry = (mid, item) => {
    const id = String(mid || "").toUpperCase();
    if (!id) return;
    if (!byMissionId.has(id)) byMissionId.set(id, []);
    const arr = byMissionId.get(id);
    const key = `${item.trigger_id || ""}::${item.trigger_name || ""}`;
    if (!arr.some((x) => `${x.trigger_id || ""}::${x.trigger_name || ""}` === key)) {
      arr.push(item);
    }
  };

  // 1. Allied & Soviet eggs
  const asPath = "sources/easter_eggs/allied_soviet_eggs.json";
  if (fs.existsSync(path.join(ROOT, asPath))) {
    const asData = readJson(asPath);
    for (const ch of asData.chapters || []) {
      const mid = String(ch.mission_id || "").toUpperCase();
      for (const pe of ch.primary_eggs || []) {
        const parts = [];
        if (Array.isArray(pe.signals) && pe.signals.length > 0) parts.push(`signals: ${pe.signals.slice(0, 3).join(", ")}`);
        if (Array.isArray(pe.csf_texts) && pe.csf_texts.length > 0) parts.push(`texts: ${pe.csf_texts.slice(0, 2).join(", ")}`);
        if (Array.isArray(pe.sounds) && pe.sounds.length > 0) parts.push(`sounds: ${pe.sounds.slice(0, 2).join(", ")}`);
        if (Array.isArray(pe.crates) && pe.crates.length > 0) parts.push(`crates: ${pe.crates.length}`);
        addEntry(mid, {
          trigger_id: String(pe.trigger_id || "EGG"),
          trigger_name: String(pe.trigger_name || "primary_egg"),
          summary: parts.length > 0 ? parts.join("; ") : `Primary egg trigger (${pe.house || "mission"})`,
        });
      }
      for (const ct of ch.crate_triggers || []) {
        const crateDesc = Array.isArray(ct.crates) && ct.crates.length > 0 ? `${ct.crates.length} crate(s)` : "crate";
        addEntry(mid, {
          trigger_id: String(ct.trigger_id || "CRATE"),
          trigger_name: String(ct.trigger_name || "crate_trigger"),
          summary: `Crate trigger (${crateDesc}${ct.is_difficulty_compensation ? ", difficulty compensation" : ""})`,
        });
      }
      for (const cm of ch.cameo_and_special_placed || []) {
        const label = cm.name_zh || cm.name_en || cm.unit_id || "special";
        addEntry(mid, {
          trigger_id: String(cm.trigger_id || cm.unit_id || "CAMEO"),
          trigger_name: String(cm.trigger_name || `${label} (${cm.unit_id || cm.kind || "unit"})`),
          summary: `${cm.kind || "object"} placed for ${cm.house || "map"} (count=${cm.count ?? 1})`,
        });
      }
      if (typeof ch.canon_safe_literary_hook === "string" && ch.canon_safe_literary_hook.trim().length > 0) {
        addEntry(mid, {
          trigger_id: "LITERARY_HOOK",
          trigger_name: "canon_safe_literary_hook",
          summary: ch.canon_safe_literary_hook.trim(),
        });
      }
    }
  }

  // 2. Epsilon eggs
  const epPath = "sources/easter_eggs/epsilon_ep23_ep24_eggs.json";
  if (fs.existsSync(path.join(ROOT, epPath))) {
    const epData = readJson(epPath);
    for (const m of epData.all43EpsilonMaps || []) {
      const mid = String(m.missionId || "").toUpperCase();
      for (const kt of m.keywordTriggers || []) {
        addEntry(mid, {
          trigger_id: String(kt.id || "KEYWORD"),
          trigger_name: String(kt.name || "keywordTrigger"),
          summary: `Keyword trigger (${kt.house || "Epsilon"}, disabled=${Boolean(kt.disabled)})`,
        });
      }
      for (const cj of m.coreDestroyedJingles || []) {
        const snd = Array.isArray(cj.sounds) && cj.sounds.length > 0 ? cj.sounds.join(", ") : "jingle";
        addEntry(mid, {
          trigger_id: String(cj.id || "JINGLE"),
          trigger_name: String(cj.name || "coreDestroyedJingle"),
          summary: `Core/secret jingle trigger (${snd})`,
        });
      }
      for (const sc of m.spawnCrates || []) {
        addEntry(mid, {
          trigger_id: String(sc.id || "CRATE"),
          trigger_name: String(sc.name || "spawnCrate"),
          summary: `Spawn crate trigger (${(sc.crates || []).length} crate action(s))`,
        });
      }
    }
  }

  // 3. Foehn eggs
  const foPath = "sources/easter_eggs/foehn_capsule_reznov_eggs.json";
  if (fs.existsSync(path.join(ROOT, foPath))) {
    const foData = readJson(foPath);
    for (const m of foData.foehnMaps || []) {
      const mid = String(m.missionId || "").toUpperCase();
      for (const sc of m.secretCandidates || []) {
        addEntry(mid, {
          trigger_id: String(sc.id || "SECRET"),
          trigger_name: String(sc.name || "secretCandidate"),
          summary: `Secret/trigger candidate (${sc.house || "Foehn"}, disabled=${Boolean(sc.disabled)})`,
        });
      }
    }
  }

  return byMissionId;
}

// ============================================================================
// Step A: Merge Provenance Shards
// ============================================================================
function mergeProvenanceShards(timelineIdx) {
  const easterEggsByMission = loadEasterEggsIndex();
  const shardGroups = [
    {
      outFile: "provenance/01_allied_provenance.json",
      faction: "allied",
      shards: [
        "provenance/shards/W_A01.json",
        "provenance/shards/W_A02.json",
        "provenance/shards/W_A03.json",
        "provenance/shards/W_A04.json",
        "provenance/shards/W_A05.json",
        "provenance/shards/W_A06.json",
        "provenance/shards/W_A07.json",
        "provenance/shards/W_A08.json",
        "provenance/shards/W_A09.json",
        "provenance/shards/W_A10.json",
      ],
    },
    {
      outFile: "provenance/02_soviet_provenance.json",
      faction: "soviet",
      shards: [
        "provenance/shards/W_S01.json",
        "provenance/shards/W_S02.json",
        "provenance/shards/W_S03.json",
        "provenance/shards/W_S04.json",
        "provenance/shards/W_S05.json",
        "provenance/shards/W_S06.json",
        "provenance/shards/W_S07.json",
        "provenance/shards/W_S08.json",
        "provenance/shards/W_S09.json",
        "provenance/shards/W_S10.json",
      ],
    },
    {
      outFile: "provenance/03_epsilon_provenance.json",
      faction: "epsilon",
      shards: [
        "provenance/shards/W_E01.json",
        "provenance/shards/W_E02.json",
        "provenance/shards/W_E03.json",
        "provenance/shards/W_E04.json",
        "provenance/shards/W_E05.json",
        "provenance/shards/W_E06.json",
        "provenance/shards/W_E07.json",
        "provenance/shards/W_E08.json",
        "provenance/shards/W_E09.json",
        "provenance/shards/W_E10.json",
      ],
    },
    {
      outFile: "provenance/04_foehn_provenance.json",
      faction: "foehn",
      shards: [
        "provenance/shards/W_FM.json",
        "provenance/shards/W_F01.json",
        "provenance/shards/W_F02.json",
        "provenance/shards/W_EP.json",
      ],
    },
  ];

  const results = [];

  for (const group of shardGroups) {
    const mergedMap = new Map();

    for (const shardRel of group.shards) {
      const shard = readJson(shardRel);
      for (const ch of shard.chapters || []) {
        const cf = normalizeRelPath(ch.chapter_file);
        if (!cf) continue;

        const tmEntry =
          timelineIdx.byFile.get(cf) ||
          (Array.isArray(ch.mission_ids) && ch.mission_ids.length > 0
            ? timelineIdx.byMissionId.get(String(ch.mission_ids[0]).toUpperCase())
            : null);

        let chronoIdx = ch.chronological_index;
        if (chronoIdx === undefined || chronoIdx === null) {
          if (tmEntry && tmEntry.chronological_index !== undefined) {
            chronoIdx = Number(tmEntry.chronological_index);
          } else if (cf.includes("00_preface_and_timeline")) {
            chronoIdx = -2;
          } else if (cf.includes("01_world_and_factions_codex")) {
            chronoIdx = -1;
          } else if (cf.includes("99_epilogue_and_chronology")) {
            chronoIdx = 99;
          } else {
            chronoIdx = 9999;
          }
        }

        const missionIds = Array.isArray(ch.mission_ids) ? ch.mission_ids : [];
        let easterEggsRef = ch.easter_eggs_referenced;
        if (!Array.isArray(easterEggsRef) || easterEggsRef.length === 0) {
          const collected = [];
          const seenEgg = new Set();
          for (const rawMid of missionIds) {
            const list = easterEggsByMission.get(String(rawMid).toUpperCase()) || [];
            for (const item of list) {
              const k = `${item.trigger_id || ""}::${item.trigger_name || ""}`;
              if (!seenEgg.has(k)) {
                seenEgg.add(k);
                collected.push(item);
              }
            }
          }
          easterEggsRef = collected;
        }

        const mergedEntry = {
          chapter_file: cf,
          chapter_title: ch.chapter_title || (tmEntry ? tmEntry.chapter_title : ""),
          mission_ids: missionIds,
          chronological_index: chronoIdx,
          ...ch,
          easter_eggs_referenced: easterEggsRef,
        };
        mergedEntry.chapter_file = cf;
        mergedEntry.chronological_index = chronoIdx;

        // Deduplicate by chapter_file deterministically
        mergedMap.set(cf, mergedEntry);
      }
    }

    const chapters = [...mergedMap.values()].sort((a, b) => {
      if (a.chronological_index !== b.chronological_index) {
        return a.chronological_index - b.chronological_index;
      }
      return a.chapter_file.localeCompare(b.chapter_file);
    });

    const outObj = {
      faction: group.faction,
      compiled_from_shards: group.shards,
      total_chapters: chapters.length,
      chapters,
    };

    writeJson(group.outFile, outObj);
    results.push({
      file: group.outFile,
      faction: group.faction,
      chapters: chapters.length,
      bytes: fs.statSync(path.join(ROOT, group.outFile)).size,
    });
  }

  return results;
}

// ============================================================================
// Markdown Parser (AST Blocks + Inline Tokens)
// ============================================================================
function stripHtmlComments(md) {
  return md.replace(/<!--[\s\S]*?-->/g, "");
}

function parseTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTableSeparatorLine(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith("|")) return false;
  const cells = parseTableRow(trimmed);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function parseMarkdownBlocks(rawMd) {
  const cleaned = stripHtmlComments(stripBom(rawMd)).replace(/\r\n/g, "\n");
  const lines = cleaned.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.length === 0) {
      i++;
      continue;
    }

    // Horizontal rule / scene break
    if (/^---+\s*$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i++;
      continue;
    }

    // Markdown pipe table
    if (trimmed.startsWith("|") && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      const headers = parseTableRow(lines[i]);
      const alignCells = parseTableRow(lines[i + 1]);
      const alignments = alignCells.map((c) => {
        if (c.startsWith(":") && c.endsWith(":")) return "center";
        if (c.endsWith(":")) return "right";
        return "left";
      });
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseTableRow(lines[i]));
        i++;
      }
      blocks.push({ type: "table", headers, alignments, rows });
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, "").trim());
        i++;
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, "").trim());
        i++;
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    // Paragraph (collect consecutive non-empty plain lines)
    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        curTrim.length === 0 ||
        /^---+\s*$/.test(curTrim) ||
        /^#{1,4}\s+/.test(cur) ||
        (curTrim.startsWith("|") && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) ||
        /^>\s?/.test(curTrim) ||
        /^\s*[-*]\s+/.test(cur) ||
        /^\s*\d+\.\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(curTrim);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    }
  }

  return blocks;
}

// Parse inline formatting (`code`, **bold**, *italic*) into flat typed spans
function tokenizeInline(text) {
  const tokens = [];
  const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: "text", value: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith("`")) {
      tokens.push({ kind: "code", value: raw.slice(1, -1) });
    } else if (raw.startsWith("**")) {
      tokens.push({ kind: "bold", value: raw.slice(2, -2) });
    } else if (raw.startsWith("*")) {
      tokens.push({ kind: "italic", value: raw.slice(1, -1) });
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) {
    tokens.push({ kind: "text", value: text.slice(lastIndex) });
  }
  return tokens;
}

function renderInlineXhtml(text) {
  return tokenizeInline(text)
    .map((t) => {
      const esc = escapeXml(t.value);
      if (t.kind === "code") return `<code>${esc}</code>`;
      if (t.kind === "bold") return `<strong>${esc}</strong>`;
      if (t.kind === "italic") return `<em>${esc}</em>`;
      return esc;
    })
    .join("");
}

function loadBookChapters(timelineIdx) {
  const sections = [];
  const allChapters = [];
  let globalChapterSeq = 0;

  for (const secSpec of SECTIONS_SPEC) {
    const absDir = path.join(ROOT, secSpec.dir);
    const files = fs
      .readdirSync(absDir)
      .filter((f) => f.toLowerCase().endsWith(".md"))
      .sort();

    const secChapters = [];
    for (const fileName of files) {
      globalChapterSeq++;
      const relPath = normalizeRelPath(path.join(secSpec.dir, fileName));
      const rawMd = stripBom(fs.readFileSync(path.join(absDir, fileName), "utf8"));
      const blocks = parseMarkdownBlocks(rawMd);
      const h1Block = blocks.find((b) => b.type === "heading" && b.level === 1);
      const title = h1Block ? h1Block.text : fileName.replace(/\.md$/i, "");
      const tmEntry = timelineIdx.byFile.get(relPath) || null;
      const cjkCount = countCJK(rawMd);

      const chObj = {
        seq: globalChapterSeq,
        id: `ch_${String(globalChapterSeq).padStart(3, "0")}`,
        sectionKey: secSpec.key,
        relPath,
        fileName,
        title,
        tmEntry,
        cjkCount,
        rawMd,
        blocks,
      };
      secChapters.push(chObj);
      allChapters.push(chObj);
    }

    sections.push({
      ...secSpec,
      chapters: secChapters,
    });
  }

  return { sections, allChapters };
}

// ============================================================================
// Step B: Compile Mental_Omega_3.3.6_Complete_Novel.md
// ============================================================================
function slugifyAnchor(str, fallbackId) {
  return fallbackId;
}

function buildCompleteMarkdown(sections, allChapters) {
  const totalCjk = allChapters.reduce((sum, ch) => sum + ch.cjkCount, 0);
  const lines = [];

  // Title Header & Canon Metadata
  lines.push(`# ${BOOK_TITLE_ZH}`);
  lines.push("");
  lines.push(`**${BOOK_TITLE_EN}**`);
  lines.push("");
  lines.push(`- **编纂版本基准**：Mental Omega 3.3.6（官方英文原版与官方汉化版双重校勘）`);
  lines.push(`- **叙事正史原则**：全书 133 场战役与 4 篇阵营结局共同隶属同一连续正史时间线（1946—1985+ 第三次战间期），不包含任何非官方同人续写或 MO 3.3.6 之后未实装内容`);
  lines.push(`- **全书规模**：序言与设定总览 2 篇 + 四大阵营编年正传 137 章（盟军 43 / 苏联 43 / 厄普西隆 43 / 焚风 8）+ 终章与编年总表 1 篇 = 共 **${allChapters.length} 章**（约 **${totalCjk.toLocaleString("en-US")}** 汉字）`);
  lines.push("");
  lines.push("---");
  lines.push("");

  // Generated Table of Contents
  lines.push("## 目录（Table of Contents）");
  lines.push("");
  for (const sec of sections) {
    const secAnchor = `part-${sec.key}`;
    lines.push(`### [${sec.navTitle}](#${secAnchor})`);
    lines.push("");
    for (const ch of sec.chapters) {
      const chAnchor = slugifyAnchor(ch.title, ch.id);
      const subMeta = ch.tmEntry
        ? ` — \`${ch.tmEntry.mission_id}\` / ${ch.tmEntry.title_en}（${ch.tmEntry.date_or_phase}）`
        : "";
      lines.push(`- [${ch.title}](#${chAnchor})${subMeta}`);
    }
    lines.push("");
  }

  lines.push("---");
  lines.push("");

  // Full Concatenated Body
  for (const sec of sections) {
    lines.push(`<a id="part-${sec.key}"></a>`);
    lines.push("");
    if (sec.isPart) {
      lines.push(`# ${sec.partTitle}`);
      lines.push("");
      if (sec.partSubtitle) {
        lines.push(`*${sec.partSubtitle}*`);
        lines.push("");
      }
      lines.push("---");
      lines.push("");
    }

    for (const ch of sec.chapters) {
      lines.push(`<a id="${ch.id}"></a>`);
      lines.push("");

      // Clean HTML comment markers and shift internal headings so Part is H1 and Chapter is H2
      const cleanedBody = stripHtmlComments(stripBom(ch.rawMd)).replace(/\r\n/g, "\n").trim();
      const bodyLines = cleanedBody.split("\n").map((ln) => {
        if (/^###\s+/.test(ln)) return "#### " + ln.slice(4);
        if (/^##\s+/.test(ln)) return "### " + ln.slice(3);
        if (/^#\s+/.test(ln)) return "## " + ln.slice(2);
        return ln;
      });

      lines.push(bodyLines.join("\n"));
      lines.push("");
      lines.push("---");
      lines.push("");
    }
  }

  const outRel = "Mental_Omega_3.3.6_Complete_Novel.md";
  const outAbs = path.join(ROOT, outRel);
  const content = lines.join("\n");
  fs.writeFileSync(outAbs, content, "utf8");
  return {
    file: outRel,
    bytes: Buffer.byteLength(content, "utf8"),
    chapters: allChapters.length,
    totalCjk,
  };
}

// ============================================================================
// Step C: Build EPUB 3 Mental_Omega_3.3.6_Complete_Novel.epub
// ============================================================================
function renderBlocksToXhtml(blocks, extraHeaderMeta = null) {
  const parts = [];
  let titleInjected = false;

  for (const b of blocks) {
    if (b.type === "heading") {
      const tag = `h${Math.min(4, Math.max(1, b.level))}`;
      parts.push(`<${tag}>${renderInlineXhtml(b.text)}</${tag}>`);
      if (b.level === 1 && extraHeaderMeta && !titleInjected) {
        titleInjected = true;
        parts.push(`<p class="chapter-meta">${escapeXml(extraHeaderMeta)}</p>`);
      }
    } else if (b.type === "hr") {
      parts.push(`<hr class="scene-break" />`);
    } else if (b.type === "paragraph") {
      parts.push(`<p class="body-para">${renderInlineXhtml(b.text)}</p>`);
    } else if (b.type === "blockquote") {
      parts.push(`<blockquote><p>${renderInlineXhtml(b.text)}</p></blockquote>`);
    } else if (b.type === "list") {
      const tag = b.ordered ? "ol" : "ul";
      const lis = b.items.map((it) => `<li>${renderInlineXhtml(it)}</li>`).join("\n");
      parts.push(`<${tag}>\n${lis}\n</${tag}>`);
    } else if (b.type === "table") {
      const ths = b.headers
        .map((h, idx) => `<th class="align-${b.alignments[idx] || "left"}">${renderInlineXhtml(h)}</th>`)
        .join("");
      const trs = b.rows
        .map((row) => {
          const tds = b.headers
            .map((_, idx) => `<td class="align-${b.alignments[idx] || "left"}">${renderInlineXhtml(row[idx] ?? "")}</td>`)
            .join("");
          return `<tr>${tds}</tr>`;
        })
        .join("\n");
      parts.push(`<div class="table-wrap"><table>\n<thead><tr>${ths}</tr></thead>\n<tbody>\n${trs}\n</tbody>\n</table></div>`);
    }
  }

  return parts.join("\n");
}

function wrapXhtml(title, bodyHtml) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="zh-CN" lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>${escapeXml(title)}</title>
  <link rel="stylesheet" type="text/css" href="style.css" />
</head>
<body>
${bodyHtml}
</body>
</html>
`;
}

function assertValidXml(xmlString, label) {
  const res = XMLValidator.validate(xmlString);
  if (res !== true) {
    const detail = res?.err ? `${res.err.msg} at line ${res.err.line}, col ${res.err.col}` : "unknown XML error";
    throw new Error(`EPUB XML validation failed for ${label}: ${detail}`);
  }
}

async function buildEpub3(sections, allChapters) {
  const totalCjk = allChapters.reduce((sum, ch) => sum + ch.cjkCount, 0);
  const zip = new JSZip();

  // 1. mimetype MUST be first and uncompressed STORE
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });

  // 2. META-INF/container.xml
  const containerXml = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" />
  </rootfiles>
</container>
`;
  assertValidXml(containerXml, "META-INF/container.xml");
  zip.file("META-INF/container.xml", containerXml);

  // 3. OEBPS/style.css
  const css = `
@charset "UTF-8";
body {
  font-family: "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", "SimSun", "Microsoft YaHei", serif;
  line-height: 1.75;
  font-size: 1rem;
  color: #1f2428;
  margin: 1.2em 1.4em;
  text-align: justify;
}
h1, h2, h3, h4 {
  font-family: "Noto Sans CJK SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif;
  text-indent: 0;
  text-align: left;
  color: #112233;
  line-height: 1.35;
  page-break-after: avoid;
}
h1 {
  font-size: 1.55em;
  border-bottom: 2px solid #2b4c7e;
  padding-bottom: 0.35em;
  margin: 0.4em 0 0.9em 0;
}
h2 {
  font-size: 1.25em;
  margin: 1.4em 0 0.6em 0;
  color: #1f3a60;
}
h3 {
  font-size: 1.08em;
  margin: 1.1em 0 0.45em 0;
}
p.body-para {
  text-indent: 2em;
  margin: 0.45em 0 0.75em 0;
}
p.chapter-meta {
  text-indent: 0;
  font-size: 0.88em;
  color: #556677;
  margin: -0.4em 0 1.2em 0;
  border-left: 3px solid #6c8ebf;
  padding-left: 0.65em;
}
hr.scene-break {
  border: 0;
  border-top: 1px solid #b8c4d0;
  width: 36%;
  margin: 1.4em auto;
}
.cover-page {
  text-align: center;
  padding: 2.5em 1em;
}
.cover-title {
  font-size: 1.85em;
  text-align: center;
  border-bottom: none;
  margin-bottom: 0.4em;
}
.cover-subtitle {
  text-indent: 0;
  text-align: center;
  font-size: 1.05em;
  color: #445566;
  margin-bottom: 1.8em;
}
.cover-meta {
  text-indent: 0;
  text-align: left;
  background: #f4f7fa;
  border: 1px solid #d5dfe8;
  border-radius: 4px;
  padding: 1em 1.2em;
  font-size: 0.92em;
  line-height: 1.65;
}
.part-divider {
  text-align: center;
  padding: 4em 1em 2em 1em;
}
.part-divider h1 {
  text-align: center;
  border-bottom: none;
  font-size: 1.9em;
  margin-bottom: 0.5em;
}
.part-divider p.part-sub {
  text-indent: 0;
  text-align: center;
  color: #4a5a6a;
  font-size: 1em;
}
nav#toc ol {
  list-style-type: none;
  padding-left: 1.1em;
}
nav#toc > ol {
  padding-left: 0;
}
nav#toc li {
  margin: 0.28em 0;
}
nav#toc a {
  text-decoration: none;
  color: #1c4e80;
}
.table-wrap {
  overflow-x: auto;
  margin: 1em 0 1.4em 0;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.82em;
  line-height: 1.45;
  text-indent: 0;
}
th, td {
  border: 1px solid #c2ccd6;
  padding: 0.4em 0.55em;
  vertical-align: top;
  text-align: left;
}
th {
  background-color: #e8eef5;
  color: #162a42;
  font-weight: bold;
}
tr:nth-child(even) td {
  background-color: #f9fbfd;
}
code {
  font-family: "Consolas", "Courier New", monospace;
  font-size: 0.9em;
  background: #f0f3f6;
  padding: 0.08em 0.3em;
}
blockquote {
  margin: 0.8em 1.5em;
  padding: 0.4em 0.9em;
  border-left: 3px solid #7a8fa6;
  color: #3a4a5a;
  background: #f7f9fb;
}
blockquote p {
  text-indent: 0;
  margin: 0;
}
`;
  zip.file("OEBPS/style.css", css.trimStart());

  const manifestItems = [
    `<item id="style" href="style.css" media-type="text/css" />`,
    `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml" />`,
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav" />`,
    `<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml" />`,
  ];
  const spineRefs = [`<itemref idref="cover" />`, `<itemref idref="nav" />`];

  // 4. Cover XHTML
  const coverBody = `<div class="cover-page">
  <h1 class="cover-title">${escapeXml(BOOK_TITLE_ZH)}</h1>
  <p class="cover-subtitle">${escapeXml(BOOK_TITLE_EN)}</p>
  <div class="cover-meta">
    <p><strong>版本基准：</strong>Mental Omega 3.3.6 官方英文原版与官方中文版游戏解包档案</p>
    <p><strong>正史原则：</strong>全作 133 场战役与 4 篇结局（共 137 个编年节点）同属单一连续时间线（1946—1985+ 第三次战间期）</p>
    <p><strong>卷帙规模：</strong>卷首总览 2 篇 + 同盟国联军 43 章 + 苏维埃联盟 43 章 + 厄普西隆军 43 章 + 焚风反抗军 8 章 + 终幕总表 1 篇，共计 ${allChapters.length} 章（约 ${totalCjk.toLocaleString("en-US")} 汉字）</p>
    <p><strong>编纂署名：</strong>${escapeXml(BOOK_AUTHOR)}</p>
  </div>
</div>`;
  const coverXhtml = wrapXhtml(BOOK_TITLE_ZH, coverBody);
  assertValidXml(coverXhtml, "OEBPS/cover.xhtml");
  zip.file("OEBPS/cover.xhtml", coverXhtml);

  // 5. Part Dividers & Chapters
  const navPartLis = [];
  const ncxPartPoints = [];
  let playOrder = 1;

  ncxPartPoints.push(`
    <navPoint id="navPoint-${playOrder}" playOrder="${playOrder}">
      <navLabel><text>封面</text></navLabel>
      <content src="cover.xhtml" />
    </navPoint>`);
  playOrder++;

  for (const sec of sections) {
    const chLis = [];
    const chNcxPoints = [];
    let partFile = null;
    const secPlayOrder = playOrder++;

    if (sec.isPart) {
      partFile = `part_${sec.key}.xhtml`;
      const partId = `part_${sec.key}`;
      const partBody = `<div class="part-divider">
  <h1 style="color:#${sec.factionColor || "112233"};">${escapeXml(sec.partTitle)}</h1>
  <p class="part-sub">${escapeXml(sec.partSubtitle || "")}</p>
</div>`;
      const partXhtml = wrapXhtml(sec.partTitle, partBody);
      assertValidXml(partXhtml, `OEBPS/${partFile}`);
      zip.file(`OEBPS/${partFile}`, partXhtml);
      manifestItems.push(`<item id="${partId}" href="${partFile}" media-type="application/xhtml+xml" />`);
      spineRefs.push(`<itemref idref="${partId}" />`);
    }

    for (const ch of sec.chapters) {
      const chFile = `${ch.id}.xhtml`;
      const metaText = ch.tmEntry
        ? `${ch.tmEntry.mission_id}（${ch.tmEntry.title_en}） · ${ch.tmEntry.date_or_phase} · ${ch.tmEntry.location_zh || ch.tmEntry.location_en || ""}`
        : null;
      const chBody = renderBlocksToXhtml(ch.blocks, metaText);
      const chXhtml = wrapXhtml(ch.title, chBody);
      assertValidXml(chXhtml, `OEBPS/${chFile}`);
      zip.file(`OEBPS/${chFile}`, chXhtml);

      manifestItems.push(`<item id="${ch.id}" href="${chFile}" media-type="application/xhtml+xml" />`);
      spineRefs.push(`<itemref idref="${ch.id}" />`);

      chLis.push(`        <li><a href="${chFile}">${escapeXml(ch.title)}</a></li>`);
      chNcxPoints.push(`
        <navPoint id="navPoint-${playOrder}" playOrder="${playOrder}">
          <navLabel><text>${escapeXml(ch.title)}</text></navLabel>
          <content src="${chFile}" />
        </navPoint>`);
      playOrder++;
    }

    const firstHref = partFile || `${sec.chapters[0].id}.xhtml`;
    navPartLis.push(`      <li>
        <a href="${firstHref}">${escapeXml(sec.navTitle)}</a>
        <ol>
${chLis.join("\n")}
        </ol>
      </li>`);

    ncxPartPoints.push(`
    <navPoint id="navPoint-sec-${sec.key}" playOrder="${secPlayOrder}">
      <navLabel><text>${escapeXml(sec.navTitle)}</text></navLabel>
      <content src="${firstHref}" />
      ${chNcxPoints.join("\n")}
    </navPoint>`);
  }

  // 6. OEBPS/nav.xhtml
  const navBody = `<h1>目录</h1>
<nav epub:type="toc" id="toc">
  <ol>
    <li><a href="cover.xhtml">封面与编纂说明</a></li>
${navPartLis.join("\n")}
  </ol>
</nav>`;
  const navXhtml = wrapXhtml("目录 - " + BOOK_TITLE_ZH, navBody);
  assertValidXml(navXhtml, "OEBPS/nav.xhtml");
  zip.file("OEBPS/nav.xhtml", navXhtml);

  // 7. OEBPS/toc.ncx
  const tocNcx = `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${BOOK_IDENTIFIER}" />
    <meta name="dtb:depth" content="2" />
    <meta name="dtb:totalPageCount" content="0" />
    <meta name="dtb:maxPageNumber" content="0" />
  </head>
  <docTitle><text>${escapeXml(BOOK_TITLE_ZH)}</text></docTitle>
  <navMap>${ncxPartPoints.join("\n")}
  </navMap>
</ncx>
`;
  assertValidXml(tocNcx, "OEBPS/toc.ncx");
  zip.file("OEBPS/toc.ncx", tocNcx);

  // 8. OEBPS/content.opf
  const modifiedIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  const contentOpf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="zh-CN">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">${BOOK_IDENTIFIER}</dc:identifier>
    <dc:title>${escapeXml(BOOK_TITLE_ZH)}</dc:title>
    <dc:language>zh-CN</dc:language>
    <dc:creator>${escapeXml(BOOK_AUTHOR)}</dc:creator>
    <dc:subject>Mental Omega 3.3.6; 心灵终结; Red Alert 2; Chronological Novel</dc:subject>
    <dc:description>严格依据《心灵终结 3.3.6》中英文官方游戏档案与官方百科编写的四阵营编年小说全集，涵盖盟军、苏联、厄普西隆、焚风共计133场战役任务与4篇阵营结局。</dc:description>
    <meta property="dcterms:modified">${modifiedIso}</meta>
  </metadata>
  <manifest>
    ${manifestItems.join("\n    ")}
  </manifest>
  <spine toc="ncx">
    ${spineRefs.join("\n    ")}
  </spine>
</package>
`;
  assertValidXml(contentOpf, "OEBPS/content.opf");
  zip.file("OEBPS/content.opf", contentOpf);

  const epubBuf = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  });

  // Sanity check first ZIP entry is uncompressed mimetype
  const firstComp = epubBuf.readUInt16LE(8);
  const nameLen = epubBuf.readUInt16LE(26);
  const firstName = epubBuf.subarray(30, 30 + nameLen).toString("utf8");
  if (firstName !== "mimetype" || firstComp !== 0) {
    throw new Error(`EPUB mimetype entry invalid: firstName=${firstName}, compressionMethod=${firstComp}`);
  }

  const outRel = "Mental_Omega_3.3.6_Complete_Novel.epub";
  fs.writeFileSync(path.join(ROOT, outRel), epubBuf);
  return {
    file: outRel,
    bytes: epubBuf.length,
    xmlValidatedCount: 4 + sections.filter((s) => s.isPart).length + allChapters.length,
  };
}

// ============================================================================
// Step D: Build DOCX Mental_Omega_3.3.6_Complete_Novel.docx
// ============================================================================
function buildDocxRuns(text, opts = {}) {
  const tokens = tokenizeInline(text);
  const baseFont = opts.font || "SimSun";
  const baseSize = opts.size || 22;
  const baseColor = opts.color || "1F2428";

  if (tokens.length === 0) {
    return [new TextRun({ text: "", font: { name: baseFont, eastAsia: baseFont }, size: baseSize })];
  }

  return tokens.map((t) => {
    if (t.kind === "code") {
      return new TextRun({
        text: t.value,
        font: { name: "Consolas", eastAsia: baseFont },
        size: Math.max(16, baseSize - 2),
        color: "2C3E50",
      });
    }
    if (t.kind === "bold") {
      return new TextRun({
        text: t.value,
        bold: true,
        font: { name: baseFont, eastAsia: baseFont },
        size: baseSize,
        color: baseColor,
      });
    }
    if (t.kind === "italic") {
      return new TextRun({
        text: t.value,
        italics: true,
        font: { name: baseFont, eastAsia: baseFont },
        size: baseSize,
        color: baseColor,
      });
    }
    return new TextRun({
      text: t.value,
      bold: Boolean(opts.bold),
      italics: Boolean(opts.italics),
      font: { name: baseFont, eastAsia: baseFont },
      size: baseSize,
      color: baseColor,
    });
  });
}

function buildDocxTable(block) {
  const colCount = Math.max(1, block.headers.length);
  const borderSpec = {
    style: BorderStyle.SINGLE,
    size: 4,
    color: "BFC9D4",
  };
  const borders = {
    top: borderSpec,
    bottom: borderSpec,
    left: borderSpec,
    right: borderSpec,
    insideHorizontal: borderSpec,
    insideVertical: borderSpec,
  };

  const rows = [];

  // Header row
  rows.push(
    new TableRow({
      tableHeader: true,
      children: block.headers.map(
        (h) =>
          new TableCell({
            shading: { fill: "E6EEF6", type: ShadingType.CLEAR, color: "auto" },
            margins: { top: 80, bottom: 80, left: 100, right: 100 },
            children: [
              new Paragraph({
                spacing: { line: 280, before: 0, after: 0 },
                children: buildDocxRuns(h, { font: "Microsoft YaHei", size: 18, bold: true, color: "162A42" }),
              }),
            ],
          })
      ),
    })
  );

  // Body rows
  for (let r = 0; r < block.rows.length; r++) {
    const rowData = block.rows[r];
    const fill = r % 2 === 1 ? "F8FAFC" : undefined;
    const cells = [];
    for (let c = 0; c < colCount; c++) {
      const cellText = rowData[c] ?? "";
      cells.push(
        new TableCell({
          shading: fill ? { fill, type: ShadingType.CLEAR, color: "auto" } : undefined,
          margins: { top: 60, bottom: 60, left: 100, right: 100 },
          children: [
            new Paragraph({
              spacing: { line: 260, before: 0, after: 0 },
              children: buildDocxRuns(cellText, { font: "SimSun", size: 17, color: "222222" }),
            }),
          ],
        })
      );
    }
    rows.push(new TableRow({ children: cells }));
  }

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders,
    rows,
  });
}

function renderBlocksToDocxElements(blocks, chapterObj, isFirstContentPage) {
  const elements = [];
  let h1Handled = false;

  for (const b of blocks) {
    if (b.type === "heading") {
      if (b.level === 1 && !h1Handled) {
        h1Handled = true;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            pageBreakBefore: !isFirstContentPage,
            spacing: { before: 120, after: 180, line: 320 },
            children: [
              new Bookmark({
                id: chapterObj.id,
                children: [
                  new TextRun({
                    text: b.text,
                    bold: true,
                    font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                    size: 32,
                    color: "162A42",
                  }),
                ],
              }),
            ],
          })
        );
        if (chapterObj.tmEntry) {
          const metaText = `${chapterObj.tmEntry.mission_id}（${chapterObj.tmEntry.title_en}） · ${chapterObj.tmEntry.date_or_phase} · ${chapterObj.tmEntry.location_zh || chapterObj.tmEntry.location_en || ""}`;
          elements.push(
            new Paragraph({
              spacing: { before: 0, after: 200, line: 280 },
              children: [
                new TextRun({
                  text: metaText,
                  font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                  size: 18,
                  color: "556677",
                }),
              ],
            })
          );
        }
      } else if (b.level === 2) {
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 260, after: 120, line: 300 },
            children: buildDocxRuns(b.text, { font: "Microsoft YaHei", size: 26, bold: true, color: "1F3A60" }),
          })
        );
      } else {
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_4,
            spacing: { before: 200, after: 100, line: 280 },
            children: buildDocxRuns(b.text, { font: "Microsoft YaHei", size: 23, bold: true, color: "2C3E50" }),
          })
        );
      }
    } else if (b.type === "hr") {
      elements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200, line: 280 },
          children: [
            new TextRun({
              text: "*   *   *",
              font: { name: "SimSun", eastAsia: "SimSun" },
              size: 20,
              color: "7A8B99",
            }),
          ],
        })
      );
    } else if (b.type === "paragraph") {
      elements.push(
        new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          indent: { firstLine: 440 },
          spacing: { before: 0, after: 140, line: 360, lineRule: LineRuleType.AUTO },
          children: buildDocxRuns(b.text, { font: "SimSun", size: 22, color: "1F2428" }),
        })
      );
    } else if (b.type === "blockquote") {
      elements.push(
        new Paragraph({
          indent: { left: 440, right: 240 },
          spacing: { before: 80, after: 120, line: 320 },
          children: buildDocxRuns(b.text, { font: "SimSun", size: 21, italics: true, color: "3A4A5A" }),
        })
      );
    } else if (b.type === "list") {
      b.items.forEach((it, idx) => {
        const prefix = b.ordered ? `${idx + 1}. ` : "• ";
        elements.push(
          new Paragraph({
            indent: { left: 440 },
            spacing: { before: 40, after: 80, line: 320 },
            children: buildDocxRuns(prefix + it, { font: "SimSun", size: 21, color: "1F2428" }),
          })
        );
      });
    } else if (b.type === "table") {
      elements.push(buildDocxTable(b));
      elements.push(new Paragraph({ spacing: { before: 0, after: 120 }, children: [] }));
    }
  }

  return elements;
}

async function buildDocx(sections, allChapters) {
  const totalCjk = allChapters.reduce((sum, ch) => sum + ch.cjkCount, 0);
  const children = [];

  // 1. Cover Title Page
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 2200, after: 320 },
      children: [
        new TextRun({
          text: BOOK_TITLE_ZH,
          bold: true,
          font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
          size: 48,
          color: "112233",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 720 },
      children: [
        new TextRun({
          text: BOOK_TITLE_EN,
          font: { name: "Calibri", eastAsia: "Microsoft YaHei" },
          size: 24,
          color: "4A5A6A",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 160 },
      children: [
        new TextRun({
          text: "版本基准：Mental Omega 3.3.6 官方英文原版与官方中文版双重校勘",
          font: { name: "SimSun", eastAsia: "SimSun" },
          size: 22,
          color: "2C3E50",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 160 },
      children: [
        new TextRun({
          text: `全书规模：共 ${allChapters.length} 章（含133场战役 + 4篇结局 + 卷首设定 + 终章编年总表 · 约 ${totalCjk.toLocaleString("en-US")} 汉字）`,
          font: { name: "SimSun", eastAsia: "SimSun" },
          size: 22,
          color: "2C3E50",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 400 },
      children: [
        new TextRun({
          text: BOOK_AUTHOR,
          font: { name: "SimSun", eastAsia: "SimSun" },
          size: 20,
          color: "556677",
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 2. Table of Contents Section (Word dynamic field + Explicit Static Hyperlinked TOC)
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 240 },
      children: [
        new TextRun({
          text: "目录（Table of Contents）",
          bold: true,
          font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
          size: 36,
          color: "162A42",
        }),
      ],
    }),
    new TableOfContents("目录", {
      hyperlink: true,
      headingStyleRange: "1-2",
    }),
    new Paragraph({
      spacing: { before: 240, after: 140 },
      children: [
        new TextRun({
          text: "全书章节索引（离线直达导航）",
          bold: true,
          font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
          size: 24,
          color: "1F3A60",
        }),
      ],
    })
  );

  for (const sec of sections) {
    const partAnchor = sec.isPart ? `part_${sec.key}` : sec.chapters[0].id;
    children.push(
      new Paragraph({
        spacing: { before: 160, after: 80, line: 280 },
        children: [
          new InternalHyperlink({
            anchor: partAnchor,
            children: [
              new TextRun({
                text: sec.navTitle,
                bold: true,
                font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                size: 21,
                color: sec.factionColor || "162A42",
              }),
            ],
          }),
        ],
      })
    );

    for (const ch of sec.chapters) {
      const metaSuffix = ch.tmEntry
        ? `   [${ch.tmEntry.mission_id} · ${ch.tmEntry.title_en}]`
        : "";
      children.push(
        new Paragraph({
          indent: { left: 360 },
          spacing: { before: 20, after: 40, line: 260 },
          children: [
            new InternalHyperlink({
              anchor: ch.id,
              children: [
                new TextRun({
                  text: ch.title,
                  font: { name: "SimSun", eastAsia: "SimSun" },
                  size: 19,
                  color: "1C4E80",
                }),
              ],
            }),
            new TextRun({
              text: metaSuffix,
              font: { name: "Calibri", eastAsia: "SimSun" },
              size: 17,
              color: "667788",
            }),
          ],
        })
      );
    }
  }

  // 3. Body Sections (Parts & Chapters)
  for (const sec of sections) {
    if (sec.isPart) {
      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          pageBreakBefore: true,
          alignment: AlignmentType.CENTER,
          spacing: { before: 2400, after: 280 },
          children: [
            new Bookmark({
              id: `part_${sec.key}`,
              children: [
                new TextRun({
                  text: sec.partTitle,
                  bold: true,
                  font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                  size: 44,
                  color: sec.factionColor || "112233",
                }),
              ],
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 400 },
          children: [
            new TextRun({
              text: sec.partSubtitle || "",
              font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
              size: 22,
              color: "556677",
            }),
          ],
        })
      );
    }

    for (let idx = 0; idx < sec.chapters.length; idx++) {
      const ch = sec.chapters[idx];
      const isFirstDocBody = !sec.isPart && idx === 0;
      if (isFirstDocBody) {
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }
      const elems = renderBlocksToDocxElements(ch.blocks, ch, isFirstDocBody);
      children.push(...elems);
    }
  }

  const doc = new Document({
    features: {
      updateFields: true,
    },
    title: BOOK_TITLE_ZH,
    subject: "Mental Omega 3.3.6 Chronological Novel",
    creator: BOOK_AUTHOR,
    description: "Mental Omega 3.3.6 Four-Faction Complete Chronological Novel",
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children,
      },
    ],
  });

  const docxBuf = await Packer.toBuffer(doc);

  // In-memory XML & settings.xml sanity check
  const docxZip = await JSZip.loadAsync(docxBuf);
  const settingsFile = docxZip.file("word/settings.xml");
  if (!settingsFile) throw new Error("DOCX missing word/settings.xml");
  const settingsXml = await settingsFile.async("string");
  if (!/<w:updateFields\b/i.test(settingsXml)) {
    throw new Error("DOCX word/settings.xml missing <w:updateFields>");
  }
  let xmlCount = 0;
  for (const [name, entry] of Object.entries(docxZip.files)) {
    if (entry.dir) continue;
    if (name.endsWith(".xml") || name.endsWith(".rels")) {
      const text = await entry.async("string");
      assertValidXml(text, `DOCX ${name}`);
      xmlCount++;
    }
  }

  const outRel = "Mental_Omega_3.3.6_Complete_Novel.docx";
  fs.writeFileSync(path.join(ROOT, outRel), docxBuf);
  return {
    file: outRel,
    bytes: docxBuf.length,
    xmlValidatedCount: xmlCount,
  };
}

// ============================================================================
// Main Pipeline
// ============================================================================
async function main() {
  const t0 = Date.now();
  const timelineIdx = loadTimelineIndex();

  console.log("[compile_book] Step A: Merging provenance shards...");
  const provResults = mergeProvenanceShards(timelineIdx);
  for (const r of provResults) {
    console.log(`  -> ${r.file}: ${r.chapters} chapters (${r.bytes} bytes)`);
  }

  const { sections, allChapters } = loadBookChapters(timelineIdx);
  console.log(`[compile_book] Loaded ${allChapters.length} chapters across ${sections.length} sections.`);

  console.log("[compile_book] Step B: Compiling Complete Markdown...");
  const mdStats = buildCompleteMarkdown(sections, allChapters);
  console.log(`  -> ${mdStats.file}: ${mdStats.bytes} bytes (${mdStats.totalCjk} CJK chars)`);

  console.log("[compile_book] Step C: Building EPUB 3...");
  const epubStats = await buildEpub3(sections, allChapters);
  console.log(`  -> ${epubStats.file}: ${epubStats.bytes} bytes (${epubStats.xmlValidatedCount} XML/XHTML validated)`);

  console.log("[compile_book] Step D: Building DOCX...");
  const docxStats = await buildDocx(sections, allChapters);
  console.log(`  -> ${docxStats.file}: ${docxStats.bytes} bytes (${docxStats.xmlValidatedCount} XML/RELS validated)`);

  const elapsed = ((Date.now() - t0) / 1000).toFixed(2);
  console.log(`[compile_book] Done in ${elapsed}s.`);
}

main().catch((err) => {
  console.error("[compile_book] FATAL:", err);
  process.exit(1);
});
