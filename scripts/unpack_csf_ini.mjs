import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = path.resolve(import.meta.dirname, "..");
const GAME_DIR = process.env.MO_GAME_DIR || "D:\\Mental Omega";

const OUT_CSF_DIR = path.join(PROJECT_ROOT, "sources", "csf");
const OUT_INI_DIR = path.join(PROJECT_ROOT, "sources", "ini");
const OUT_LORE_DIR = path.join(PROJECT_ROOT, "sources", "lore");

// ---------------------------------------------------------------------------
// Westwood TS/RA2 CRC32 MIX ID hash & unencrypted MIX reader
// ---------------------------------------------------------------------------
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function mixIdTSRA2(filename) {
  const upper = filename.toUpperCase();
  const len = upper.length;
  const rem = len & 3;
  const paddedLen = rem === 0 ? len : len + (4 - rem);
  const buf = Buffer.alloc(paddedLen);
  for (let i = 0; i < len; i++) {
    buf[i] = upper.charCodeAt(i);
  }
  if (rem !== 0) {
    buf[len] = rem;
    const fillByte = upper.charCodeAt((len >>> 2) * 4);
    for (let i = len + 1; i < paddedLen; i++) {
      buf[i] = fillByte;
    }
  }
  return crc32(buf);
}

export function readMixIndex(mixPath) {
  const fd = fs.openSync(mixPath, "r");
  try {
    const hdr = Buffer.alloc(10);
    fs.readSync(fd, hdr, 0, 10, 0);
    const flags = hdr.readUInt32LE(0);
    if (flags !== 0) {
      throw new Error(`Unsupported encrypted/flagged MIX (${mixPath}): flags=0x${flags.toString(16)}`);
    }
    const count = hdr.readUInt16LE(4);
    const bodySize = hdr.readUInt32LE(6);
    const indexBytes = count * 12;
    const idxBuf = Buffer.alloc(indexBytes);
    fs.readSync(fd, idxBuf, 0, indexBytes, 10);

    const bodyStart = 10 + indexBytes;
    const entries = new Map();
    let sentinelCount = 0;

    for (let i = 0; i < count; i++) {
      const id = idxBuf.readUInt32LE(i * 12);
      const offset = idxBuf.readUInt32LE(i * 12 + 4);
      const size = idxBuf.readUInt32LE(i * 12 + 8);
      if (id === 0xffffffff || size === 0xffffffff) {
        sentinelCount++;
        continue;
      }
      entries.set(id, { id, offset, size, absOffset: bodyStart + offset });
    }

    return { mixPath, flags, count, bodySize, bodyStart, sentinelCount, entries };
  } finally {
    fs.closeSync(fd);
  }
}

export function extractFromMix(mixPath, targetFilename) {
  const index = readMixIndex(mixPath);
  const targetId = mixIdTSRA2(targetFilename);
  const entry = index.entries.get(targetId);
  if (!entry) {
    throw new Error(`File "${targetFilename}" (id=0x${targetId.toString(16).padStart(8, "0")}) not found in ${mixPath}`);
  }
  const fd = fs.openSync(mixPath, "r");
  try {
    const out = Buffer.allocUnsafe(entry.size);
    const bytesRead = fs.readSync(fd, out, 0, entry.size, entry.absOffset);
    if (bytesRead !== entry.size) {
      throw new Error(`Short read for "${targetFilename}" in ${mixPath}: ${bytesRead}/${entry.size}`);
    }
    return out;
  } finally {
    fs.closeSync(fd);
  }
}

// ---------------------------------------------------------------------------
// CSF parser (" FSC", " LBL", " RTS" / " STR" / "WRTS", UTF-16LE ^ 0xFF)
// ---------------------------------------------------------------------------
export function parseCsf(buf, sourceLabel = "unknown") {
  if (buf.length < 24) {
    throw new Error(`CSF buffer too small (${buf.length} bytes) for ${sourceLabel}`);
  }
  const magic = buf.toString("ascii", 0, 4);
  if (magic !== " FSC") {
    throw new Error(`Invalid CSF magic ${JSON.stringify(magic)} in ${sourceLabel}`);
  }
  const version = buf.readUInt32LE(4);
  const numLabels = buf.readUInt32LE(8);
  const numStrings = buf.readUInt32LE(12);
  // bytes 16..19 unused, 20..23 lang
  const lang = buf.readUInt32LE(20);

  let pos = 24;
  const entries = {};
  let parsedLabels = 0;

  while (pos < buf.length && parsedLabels < numLabels) {
    const lblMagic = buf.toString("ascii", pos, pos + 4);
    pos += 4;
    if (lblMagic !== " LBL") {
      throw new Error(`Expected " LBL" at offset ${pos - 4} in ${sourceLabel}, got ${JSON.stringify(lblMagic)}`);
    }
    const strCount = buf.readUInt32LE(pos);
    pos += 4;
    const labelLen = buf.readUInt32LE(pos);
    pos += 4;
    const label = buf.toString("ascii", pos, pos + labelLen);
    pos += labelLen;
    parsedLabels++;

    const values = [];
    for (let s = 0; s < strCount; s++) {
      const strMagic = buf.toString("ascii", pos, pos + 4);
      pos += 4;
      if (strMagic !== " RTS" && strMagic !== " STR" && strMagic !== "WRTS") {
        throw new Error(`Expected " RTS"/" STR"/"WRTS" at ${pos - 4} for label "${label}" in ${sourceLabel}, got ${JSON.stringify(strMagic)}`);
      }
      const charCount = buf.readUInt32LE(pos);
      pos += 4;
      const byteLen = charCount * 2;
      const decoded = Buffer.allocUnsafe(byteLen);
      for (let b = 0; b < byteLen; b++) {
        decoded[b] = buf[pos + b] ^ 0xff;
      }
      pos += byteLen;
      const text = decoded.toString("utf16le");
      if (strMagic === "WRTS") {
        const extraLen = buf.readUInt32LE(pos);
        pos += 4 + extraLen;
      }
      values.push(text);
    }

    entries[label] = values.length <= 1 ? (values[0] ?? "") : values;
  }

  return {
    meta: { version, numLabels, numStrings, lang, parsedLabels, remainingBytes: buf.length - pos },
    entries,
  };
}

// ---------------------------------------------------------------------------
// Text / Subtitle / INI parsers
// ---------------------------------------------------------------------------
function decodeTextBuffer(buf) {
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return buf.subarray(2).toString("utf16le");
  }
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    return buf.subarray(3).toString("utf8");
  }
  return buf.toString("utf8");
}

function parseSubtitleTxt(text) {
  const movies = {};
  let currentMovie = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith(";")) continue;

    const beginMatch = line.match(/^BeginMovie\s+(\S+)/i);
    if (beginMatch) {
      const id = beginMatch[1].trim();
      currentMovie = { id, font: null, lines: [] };
      movies[id] = currentMovie;
      continue;
    }

    if (/^EndMovie\b/i.test(line)) {
      currentMovie = null;
      continue;
    }

    if (!currentMovie) continue;

    const fontMatch = line.match(/^Font\s*=\s*(.+)$/i);
    if (fontMatch) {
      currentMovie.font = fontMatch[1].trim();
      continue;
    }

    if (line.startsWith("<") && line.endsWith(">")) {
      const inner = line.slice(1, -1);
      const timeMatch = inner.match(/Time\s*=\s*([^,]+)/i);
      const durMatch = inner.match(/Duration\s*=\s*([^,]+)/i);
      const posMatch = inner.match(/Position\s*=\s*([^,]+)/i);
      const colorMatch = inner.match(/Color\s*=\s*([^,]+)/i);
      const textMatch = inner.match(/Text\s*=\s*"([\s\S]*)"\s*$/i);

      currentMovie.lines.push({
        time: timeMatch ? timeMatch[1].trim() : "",
        duration: durMatch ? durMatch[1].trim() : "",
        position: posMatch ? posMatch[1].trim() : "",
        color: colorMatch ? colorMatch[1].trim() : "",
        text: textMatch ? textMatch[1] : "",
      });
    }
  }

  return movies;
}

function parseIni(rawText) {
  const text = rawText.replace(/^\uFEFF/, "");
  const sections = {};
  const sectionOrder = [];
  let current = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith(";")) continue;

    if (trimmed.startsWith("[")) {
      const headerMatch = trimmed.match(/^\[([^\]]+)\]/);
      if (headerMatch) {
        current = headerMatch[1].trim();
        if (!sections[current]) {
          sections[current] = {};
          sectionOrder.push(current);
        }
        continue;
      }
    }

    if (!current) continue;

    const semi = rawLine.indexOf(";");
    const cleanLine = (semi >= 0 ? rawLine.slice(0, semi) : rawLine).trim();
    if (!cleanLine) continue;

    const eq = cleanLine.indexOf("=");
    if (eq < 0) continue;

    const key = cleanLine.slice(0, eq).trim();
    const val = cleanLine.slice(eq + 1).trim();
    if (key === "+") {
      if (!Array.isArray(sections[current].__plus)) {
        sections[current].__plus = [];
      }
      sections[current].__plus.push(val);
    } else {
      sections[current][key] = val;
    }
  }

  return { sectionOrder, sections };
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

// ---------------------------------------------------------------------------
// Case-insensitive CSF lookup helper
// ---------------------------------------------------------------------------
function buildCsfLookup(csfObjectsInOrder) {
  const exact = new Map();
  const lower = new Map();
  for (const obj of csfObjectsInOrder) {
    for (const [k, v] of Object.entries(obj)) {
      exact.set(k, v);
      lower.set(k.toLowerCase(), v);
    }
  }
  return {
    get(key) {
      if (!key) return null;
      if (exact.has(key)) return exact.get(key);
      const low = key.toLowerCase();
      if (lower.has(low)) return lower.get(low);
      return null;
    },
  };
}

function splitCsv(val) {
  if (!val) return [];
  return val.split(",").map((s) => s.trim()).filter(Boolean);
}

// ---------------------------------------------------------------------------
// Main Extraction Pipeline
// ---------------------------------------------------------------------------
function main() {
  const mix97 = path.join(GAME_DIR, "expandmo97.mix");
  const mix98 = path.join(GAME_DIR, "expandmo98.mix");
  const mix99 = path.join(GAME_DIR, "expandmo99.mix");
  const looseZhRa2md = path.join(GAME_DIR, "ra2md.csf");

  // 1. Separate EN vs ZH CSF extraction
  const csfSpecs = [
    { out: "en_stringtable00.json", buf: extractFromMix(mix97, "stringtable00.csf"), src: "expandmo97.mix/stringtable00.csf" },
    { out: "en_stringtable01.json", buf: extractFromMix(mix97, "stringtable01.csf"), src: "expandmo97.mix/stringtable01.csf" },
    { out: "en_ra2md.json", buf: extractFromMix(mix97, "ra2md.csf"), src: "expandmo97.mix/ra2md.csf" },
    { out: "zh_stringtable09.json", buf: extractFromMix(mix98, "stringtable09.csf"), src: "expandmo98.mix/stringtable09.csf" },
    { out: "zh_stringtable10.json", buf: extractFromMix(mix98, "stringtable10.csf"), src: "expandmo98.mix/stringtable10.csf" },
    { out: "zh_stringtable11.json", buf: extractFromMix(mix98, "stringtable11.csf"), src: "expandmo98.mix/stringtable11.csf" },
    { out: "zh_ra2md.json", buf: fs.readFileSync(looseZhRa2md), src: "ra2md.csf (loose)" },
  ];

  const csfData = {};
  const csfStats = {};
  for (const spec of csfSpecs) {
    const parsed = parseCsf(spec.buf, spec.src);
    csfData[spec.out] = parsed.entries;
    csfStats[spec.out] = {
      source: spec.src,
      keys: Object.keys(parsed.entries).length,
      numLabels: parsed.meta.numLabels,
      remainingBytes: parsed.meta.remainingBytes,
    };
    writeJson(path.join(OUT_CSF_DIR, spec.out), parsed.entries);
  }

  const enLookup = buildCsfLookup([
    csfData["en_ra2md.json"],
    csfData["en_stringtable00.json"],
    csfData["en_stringtable01.json"],
  ]);
  const zhLookup = buildCsfLookup([
    csfData["zh_ra2md.json"],
    csfData["zh_stringtable09.json"],
    csfData["zh_stringtable10.json"],
    csfData["zh_stringtable11.json"],
  ]);

  // 2. Bilingual Cutscene Subtitles (subtitlemd.txt from expandmo97 & expandmo98)
  const subEnRaw = decodeTextBuffer(extractFromMix(mix97, "subtitlemd.txt"));
  const subZhRaw = decodeTextBuffer(extractFromMix(mix98, "subtitlemd.txt"));
  const subEnMovies = parseSubtitleTxt(subEnRaw);
  const subZhMovies = parseSubtitleTxt(subZhRaw);

  const rckEn = subEnMovies.RCKVID || { id: "RCKVID", font: null, lines: [] };
  const rckZh = subZhMovies.RCKVID || { id: "RCKVID", font: null, lines: [] };
  const maxLines = Math.max(rckEn.lines.length, rckZh.lines.length);
  const bilingualLines = [];
  for (let i = 0; i < maxLines; i++) {
    const e = rckEn.lines[i] || {};
    const z = rckZh.lines[i] || {};
    bilingualLines.push({
      index: i + 1,
      time: e.time || z.time || "",
      duration: e.duration || z.duration || "",
      position: e.position || z.position || "",
      color: e.color || z.color || "",
      en: e.text || "",
      zh: z.text || "",
    });
  }

  const subtitleOut = {
    movieId: "RCKVID",
    font: rckEn.font || rckZh.font || "arial.ttc",
    enLineCount: rckEn.lines.length,
    zhLineCount: rckZh.lines.length,
    lines: bilingualLines,
    movies: {
      en: subEnMovies,
      zh: subZhMovies,
    },
  };
  writeJson(path.join(OUT_LORE_DIR, "rckvid_subtitles.json"), subtitleOut);

  // 3. BattleClient.ini -> sources/ini/BattleClient.json (all 97 SP/SpecOps entries)
  const bcRaw = fs.readFileSync(path.join(GAME_DIR, "INI", "BattleClient.ini"), "utf8");
  const bcIni = parseIni(bcRaw);
  const battlesOrder = [];
  const headerLabels = {};
  const missions = {};

  let currentActLabelId = null;
  for (const [k, v] of Object.entries(bcIni.sections.Battles || {})) {
    battlesOrder.push({ key: k, id: v });
  }

  for (const secName of bcIni.sectionOrder) {
    if (secName === "Battles") continue;
    const sec = bcIni.sections[secName];
    if (sec.Scenario) {
      missions[secName] = { id: secName, ...sec };
    } else {
      headerLabels[secName] = sec;
    }
  }

  // Attach act header from [Battles] order
  const missionOrder = [];
  for (const item of battlesOrder) {
    if (item.id === "XNULL") {
      currentActLabelId = null;
      continue;
    }
    if (headerLabels[item.id]) {
      currentActLabelId = item.id;
      continue;
    }
    if (missions[item.id]) {
      missions[item.id].battleKey = item.key;
      missions[item.id].actHeaderId = currentActLabelId;
      missions[item.id].actHeaderText = currentActLabelId ? headerLabels[currentActLabelId]?.Description || null : null;
      missions[item.id].summaryEn = enLookup.get(missions[item.id].Summary);
      missions[item.id].summaryZh = zhLookup.get(missions[item.id].Summary);
      missionOrder.push(item.id);
    }
  }

  const battleClientOut = {
    source: "INI/BattleClient.ini",
    missionCount: Object.keys(missions).length,
    missionOrder,
    headerLabels,
    battlesOrder,
    missions,
  };
  writeJson(path.join(OUT_INI_DIR, "BattleClient.json"), battleClientOut);

  // 4. missionmo.ini -> sources/ini/missionmo.json (all 101 entries)
  const misRaw = decodeTextBuffer(extractFromMix(mix99, "missionmo.ini"));
  const misIni = parseIni(misRaw);
  const missionEntries = {};
  for (const secName of misIni.sectionOrder) {
    const sec = misIni.sections[secName];
    missionEntries[secName] = {
      ...sec,
      uiNameEn: enLookup.get(sec.UIName),
      uiNameZh: zhLookup.get(sec.UIName),
      briefingEn: enLookup.get(sec.Briefing),
      briefingZh: zhLookup.get(sec.Briefing),
      loadMessageEn: enLookup.get(sec.LSLoadMessage),
      loadMessageZh: zhLookup.get(sec.LSLoadMessage),
      loadBriefingEn: enLookup.get(sec.LSLoadBriefing),
      loadBriefingZh: zhLookup.get(sec.LSLoadBriefing),
    };
  }
  const missionMoOut = {
    source: "expandmo99.mix/missionmo.ini",
    entryCount: misIni.sectionOrder.length,
    sectionOrder: misIni.sectionOrder,
    entries: missionEntries,
  };
  writeJson(path.join(OUT_INI_DIR, "missionmo.json"), missionMoOut);

  // 5. MentalOmegaMaps.ini -> sources/ini/MentalOmegaMaps.json (all 36 Co-Op entries)
  const mmRaw = fs.readFileSync(path.join(GAME_DIR, "INI", "MentalOmegaMaps.ini"), "utf8");
  const mmIni = parseIni(mmRaw);
  const coopEntries = {};
  const coopOrder = [];
  const challengeEntries = {};
  const challengeOrder = [];

  for (const secName of mmIni.sectionOrder) {
    if (secName.startsWith("MapsMO\\Cooperative\\")) {
      coopOrder.push(secName);
      coopEntries[secName] = {
        id: path.posix.basename(secName.replace(/\\/g, "/")),
        section: secName,
        ...mmIni.sections[secName],
      };
    } else if (secName.startsWith("MapsMO\\Challenge\\")) {
      challengeOrder.push(secName);
      challengeEntries[secName] = {
        id: path.posix.basename(secName.replace(/\\/g, "/")),
        section: secName,
        ...mmIni.sections[secName],
      };
    }
  }

  const mentalOmegaMapsOut = {
    source: "INI/MentalOmegaMaps.ini",
    coopCount: coopOrder.length,
    coopOrder,
    coopEntries,
    challengeCount: challengeOrder.length,
    challengeOrder,
    challengeEntries,
    coopModes: {
      "Co-Op Easy": mmIni.sections["Co-Op Easy"] || {},
      "Co-Op Medium": mmIni.sections["Co-Op Medium"] || {},
      "Co-Op Hard": mmIni.sections["Co-Op Hard"] || {},
    },
    gameModes: mmIni.sections.GameModes || {},
  };
  writeJson(path.join(OUT_INI_DIR, "MentalOmegaMaps.json"), mentalOmegaMapsOut);

  // 6. rulesmo.ini + artmo.ini -> sources/lore/raw_rules_units.json
  const rulesRaw = decodeTextBuffer(extractFromMix(mix99, "rulesmo.ini"));
  const artRaw = decodeTextBuffer(extractFromMix(mix99, "artmo.ini"));
  const rulesIni = parseIni(rulesRaw);
  const artIni = parseIni(artRaw);

  // Build case-insensitive art section lookup
  const artByLower = new Map();
  for (const secName of artIni.sectionOrder) {
    artByLower.set(secName.toLowerCase(), artIni.sections[secName]);
  }
  const rulesByLower = new Map();
  for (const secName of rulesIni.sectionOrder) {
    rulesByLower.set(secName.toLowerCase(), rulesIni.sections[secName]);
  }

  function resolveUnitStrings(id, sec) {
    const uiNameKey = sec.UIName || null;
    const enemyUiNameKey = sec.EnemyUIName || null;
    const rawSuffix = uiNameKey && uiNameKey.includes(":") ? uiNameKey.split(":")[1] : id;

    const nameEn = enLookup.get(uiNameKey) ?? sec.Name ?? null;
    const nameZh = zhLookup.get(uiNameKey) ?? null;

    const enemyNameEn = enLookup.get(enemyUiNameKey);
    const enemyNameZh = zhLookup.get(enemyUiNameKey);

    const descCandidates = [
      sec.UIDescription,
      sec.Description,
      `UIDesc:${id}`,
      `Desc:${id}`,
      `UIDesc:${rawSuffix}`,
      `Desc:${rawSuffix}`,
      `STT:${id}`,
      `STT:${rawSuffix}`,
    ].filter(Boolean);

    let descKey = null;
    let descEn = null;
    let descZh = null;
    for (const cand of descCandidates) {
      const e = enLookup.get(cand);
      const z = zhLookup.get(cand);
      if (e !== null || z !== null) {
        descKey = cand;
        descEn = e;
        descZh = z;
        break;
      }
    }

    return {
      uiNameKey,
      nameEn,
      nameZh,
      ...(enemyUiNameKey ? { enemyUiNameKey, enemyNameEn, enemyNameZh } : {}),
      ...(descKey ? { descKey, descEn, descZh } : {}),
    };
  }

  // Sides & Countries
  const sides = {};
  for (const [sideId, countriesCsv] of Object.entries(rulesIni.sections.Sides || {})) {
    sides[sideId] = splitCsv(countriesCsv);
  }

  const countries = {};
  for (const [, countryId] of Object.entries(rulesIni.sections.Countries || {})) {
    const sec = rulesIni.sections[countryId] || rulesByLower.get(countryId.toLowerCase()) || {};
    const briefKey = sec["LoadScreenText.Brief"] || sec["MenuText.Status"] || null;
    const loadNameKey = sec["LoadScreenText.Name"] || sec.UIName || null;
    const specialNameKey = sec["LoadScreenText.SpecialName"] || null;
    countries[countryId] = {
      id: countryId,
      listIndex: sec.ListIndex !== undefined ? Number(sec.ListIndex) : null,
      side: sec.Side || null,
      rawName: sec.Name || null,
      uiNameKey: sec.UIName || null,
      nameEn: enLookup.get(sec.UIName) ?? enLookup.get(loadNameKey) ?? sec.Name ?? null,
      nameZh: zhLookup.get(sec.UIName) ?? zhLookup.get(loadNameKey) ?? null,
      specialNameEn: enLookup.get(specialNameKey),
      specialNameZh: zhLookup.get(specialNameKey),
      briefKey,
      briefEn: enLookup.get(briefKey),
      briefZh: zhLookup.get(briefKey),
      color: sec.Color || null,
      multiplay: sec.Multiplay || null,
      multiplayPassive: sec.MultiplayPassive || null,
      flagFile: sec["File.Flag"] || null,
    };
  }

  function extractCatalog(listSectionName, kind) {
    const listSec = rulesIni.sections[listSectionName] || {};
    const ids = Object.values(listSec);
    const items = [];
    for (const id of ids) {
      const sec = rulesIni.sections[id] || rulesByLower.get(id.toLowerCase()) || {};
      const imageId = sec.Image || id;
      const artSec = artIni.sections[imageId] || artByLower.get(imageId.toLowerCase()) || artIni.sections[id] || {};
      const strings = resolveUnitStrings(id, sec);
      const isHero =
        sec.Category === "VIP" ||
        sec.BuildLimit === "1" ||
        /hero|vip/i.test(sec.Category || "");

      const entry = {
        id,
        kind,
        rawName: sec.Name || null,
        ...strings,
        owner: splitCsv(sec.Owner),
        prerequisite: splitCsv(sec.Prerequisite),
        techLevel: sec.TechLevel !== undefined ? Number(sec.TechLevel) : null,
        cost: sec.Cost !== undefined ? Number(sec.Cost) : null,
        buildLimit: sec.BuildLimit !== undefined ? Number(sec.BuildLimit) : null,
        category: sec.Category || null,
        isHero,
        strength: sec.Strength !== undefined ? Number(sec.Strength) : null,
        armor: sec.Armor || null,
        speed: sec.Speed !== undefined ? Number(sec.Speed) : null,
        primary: sec.Primary || null,
        secondary: sec.Secondary || null,
        elitePrimary: sec.ElitePrimary || null,
        superWeapon: sec.SuperWeapon || null,
        type: sec.Type || null,
        rechargeTime: sec.RechargeTime !== undefined ? Number(sec.RechargeTime) : null,
        image: sec.Image || null,
        art: {
          cameo: artSec.Cameo || null,
          altCameo: artSec.AltCameo || null,
          cameoPcx: artSec.CameoPCX || null,
          altCameoPcx: artSec.AltCameoPCX || null,
          sequence: artSec.Sequence || null,
          voxel: artSec.Voxel || null,
        },
      };
      items.push(entry);
    }
    return items;
  }

  const infantry = extractCatalog("InfantryTypes", "infantry");
  const vehicles = extractCatalog("VehicleTypes", "vehicle");
  const aircraft = extractCatalog("AircraftTypes", "aircraft");
  const buildings = extractCatalog("BuildingTypes", "building");
  const superweapons = extractCatalog("SuperWeaponTypes", "superweapon");

  const heroes = [...infantry, ...vehicles, ...aircraft]
    .filter((u) => u.category === "VIP" || u.buildLimit === 1)
    .map((u) => ({
      id: u.id,
      kind: u.kind,
      rawName: u.rawName,
      nameEn: u.nameEn,
      nameZh: u.nameZh,
      owner: u.owner,
      category: u.category,
      buildLimit: u.buildLimit,
      techLevel: u.techLevel,
      cost: u.cost,
    }));

  const rawRulesUnitsOut = {
    sources: ["expandmo99.mix/rulesmo.ini", "expandmo99.mix/artmo.ini"],
    counts: {
      sides: Object.keys(sides).length,
      countries: Object.keys(countries).length,
      infantry: infantry.length,
      vehicles: vehicles.length,
      aircraft: aircraft.length,
      buildings: buildings.length,
      superweapons: superweapons.length,
      heroes: heroes.length,
      totalRulesSections: rulesIni.sectionOrder.length,
      totalArtSections: artIni.sectionOrder.length,
    },
    sides,
    countries,
    heroes,
    catalog: {
      infantry,
      vehicles,
      aircraft,
      buildings,
      superweapons,
    },
  };
  writeJson(path.join(OUT_LORE_DIR, "raw_rules_units.json"), rawRulesUnitsOut);

  // Summary printout
  console.log(JSON.stringify({
    projectRoot: PROJECT_ROOT,
    gameDir: GAME_DIR,
    csf: csfStats,
    subtitles: {
      movieId: subtitleOut.movieId,
      enLines: subtitleOut.enLineCount,
      zhLines: subtitleOut.zhLineCount,
    },
    ini: {
      BattleClient: { missions: battleClientOut.missionCount, headers: Object.keys(headerLabels).length },
      missionmo: { entries: missionMoOut.entryCount },
      MentalOmegaMaps: { coop: mentalOmegaMapsOut.coopCount, challenge: mentalOmegaMapsOut.challengeCount },
    },
    rulesUnits: rawRulesUnitsOut.counts,
  }, null, 2));
}

if (import.meta.main) {
  main();
}
