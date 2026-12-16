import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MO_GAME_DIR || 'D:\\Mental Omega';
const OUT_BASE = path.join(PROJECT_ROOT, 'sources', 'maps_raw');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

/**
 * Westwood Tiberian Sun / Red Alert 2 MIX filename CRC32 padded hash.
 */
function westwoodHash(filename) {
  const upper = Buffer.from(filename.toUpperCase(), 'ascii');
  const len = upper.length;
  const aligned = len & ~3;
  const rem = len & 3;
  let padded = upper;
  if (rem !== 0) {
    padded = Buffer.alloc(aligned + 4);
    upper.copy(padded);
    padded[len] = rem;
    for (let i = len + 1; i < aligned + 4; i++) {
      padded[i] = upper[aligned];
    }
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < padded.length; i++) {
    crc = CRC_TABLE[(crc ^ padded[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

/**
 * Load MIX archive index, skipping 0xFFFFFFFF anti-tamper sentinel entries.
 * Supports standard RA2/TS unencrypted MIX headers (flags 0x00000000 / 0x00010000).
 */
function loadMixArchive(mixPath) {
  const buf = fs.readFileSync(mixPath);
  const flags = buf.readUInt32LE(0);
  if ((flags & 0x00020000) !== 0) {
    throw new Error(`Encrypted MIX header not supported for ${mixPath}`);
  }
  const hasFlags = (flags & 0xFFFF) === 0;
  const headerOffset = hasFlags ? 4 : 0;
  const count = buf.readUInt16LE(headerOffset);
  const bodyOffset = headerOffset + 6 + count * 12;

  const entries = new Map();
  for (let i = 0; i < count; i++) {
    const off = headerOffset + 6 + i * 12;
    const id = buf.readUInt32LE(off);
    const fileOffset = buf.readUInt32LE(off + 4);
    const fileSize = buf.readUInt32LE(off + 8);
    if (id === 0xFFFFFFFF || fileOffset === 0xFFFFFFFF || fileSize === 0xFFFFFFFF) {
      continue;
    }
    const start = bodyOffset + fileOffset;
    const end = start + fileSize;
    if (end > buf.length) {
      continue;
    }
    entries.set(id, { start, end, size: fileSize });
  }
  return { name: path.basename(mixPath), buf, entries };
}

function resolveFromMixes(mixes, filename) {
  const id = westwoodHash(filename);
  for (const mix of mixes) {
    const entry = mix.entries.get(id);
    if (entry) {
      return {
        sourceArchive: mix.name,
        buffer: mix.buf.subarray(entry.start, entry.end),
      };
    }
  }
  return null;
}

/**
 * Strip inline ';' INI comments (outside nothing, since MO INI values don't quote ';').
 */
function stripIniComment(line) {
  const idx = line.indexOf(';');
  return (idx === -1 ? line : line.slice(0, idx)).trim();
}

function parseIni(text, { stripInlineComments = true, keepSectionOrder = false } = {}) {
  const clean = text.replace(/^\uFEFF/, '');
  const sections = new Map();
  let currentSection = null;
  let currentMap = null;
  let currentList = null;

  for (const rawLine of clean.split(/\r?\n/)) {
    const line = stripInlineComments ? stripIniComment(rawLine) : rawLine.trim();
    if (!line || line.startsWith(';')) continue;
    if (line.startsWith('[') && line.endsWith(']')) {
      currentSection = line.slice(1, -1).trim();
      if (!sections.has(currentSection)) {
        sections.set(currentSection, keepSectionOrder ? [] : new Map());
      }
      if (keepSectionOrder) {
        currentList = sections.get(currentSection);
      } else {
        currentMap = sections.get(currentSection);
      }
      continue;
    }
    const eq = line.indexOf('=');
    if (eq === -1 || !currentSection) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    if (keepSectionOrder) {
      currentList.push([key, val]);
    } else {
      currentMap.set(key, val);
    }
  }
  return sections;
}

function mapToObject(m) {
  const obj = {};
  if (!m) return obj;
  for (const [k, v] of m.entries()) {
    obj[k] = v;
  }
  return obj;
}

/**
 * Parse a .MAP file extracting [Basic], [Triggers], [Events], [Tags], and [Actions].
 */
function parseMapContent(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const wanted = new Set(['Basic', 'Triggers', 'Events', 'Tags', 'Actions']);
  const rawSections = new Map();
  let currentSection = null;

  for (const rawLine of clean.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith(';')) continue;
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      const name = trimmed.slice(1, -1).trim();
      currentSection = wanted.has(name) ? name : null;
      if (currentSection && !rawSections.has(currentSection)) {
        rawSections.set(currentSection, []);
      }
      continue;
    }
    if (!currentSection) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    rawSections.get(currentSection).push([key, val]);
  }

  // [Basic]
  const basic = {};
  for (const [k, v] of rawSections.get('Basic') || []) {
    basic[k] = v;
  }

  // [Triggers]
  const triggers = {};
  for (const [id, v] of rawSections.get('Triggers') || []) {
    const parts = v.split(',');
    // Standard format: House,LinkedTriggerID,Name,Disabled,Easy,Medium,Hard,Unknown
    const house = parts[0] ?? '';
    const linkedRaw = parts[1] ?? '<none>';
    const unknown = parts.length >= 8 ? parts[parts.length - 1] : '0';
    const hard = parts.length >= 7 ? parts[parts.length - 2] === '1' : true;
    const medium = parts.length >= 6 ? parts[parts.length - 3] === '1' : true;
    const easy = parts.length >= 5 ? parts[parts.length - 4] === '1' : true;
    const disabled = parts.length >= 4 ? parts[parts.length - 5] === '1' : false;
    const name = parts.length >= 8
      ? parts.slice(2, parts.length - 5).join(',')
      : (parts[2] ?? '');

    triggers[id] = {
      id,
      house,
      linkedTriggerId: linkedRaw && linkedRaw !== '<none>' ? linkedRaw : null,
      name,
      disabled,
      easy,
      medium,
      hard,
      unknown,
    };
  }

  // [Events]
  const events = {};
  let totalEventCount = 0;
  for (const [triggerId, v] of rawSections.get('Events') || []) {
    const parts = v.split(',');
    const count = Number.parseInt(parts[0], 10) || 0;
    const items = [];
    let idx = 1;
    for (let i = 0; i < count && idx < parts.length; i++) {
      const type = Number.parseInt(parts[idx], 10);
      const paramFlag = Number.parseInt(parts[idx + 1], 10);
      // Ares string-parameterized events (paramFlag === 2) use 4 tokens; standard events use 3 tokens.
      const stride = paramFlag === 2 ? 4 : 3;
      if (idx + stride > parts.length) break;
      items.push({
        type,
        paramFlag,
        params: parts.slice(idx + 2, idx + stride),
      });
      idx += stride;
      totalEventCount++;
    }
    events[triggerId] = { count, items };
  }

  // [Tags]
  const tags = {};
  for (const [id, v] of rawSections.get('Tags') || []) {
    const parts = v.split(',');
    const persistence = Number.parseInt(parts[0], 10);
    const triggerId = parts[parts.length - 1] ?? '';
    const name = parts.length >= 3 ? parts.slice(1, parts.length - 1).join(',') : '';
    tags[id] = {
      id,
      persistence: Number.isNaN(persistence) ? 0 : persistence,
      name,
      triggerId,
    };
  }

  // [Actions]
  const actions = {};
  const textActions = [];
  const action53Links = [];
  const csfKeySet = new Set();
  let action11Count = 0;
  let action103Count = 0;
  let action53Count = 0;

  for (const [triggerId, v] of rawSections.get('Actions') || []) {
    const parts = v.split(',');
    const count = Number.parseInt(parts[0], 10) || 0;
    const items = [];
    const trig = triggers[triggerId];

    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      const type = Number.parseInt(parts[base], 10);
      const param1 = parts[base + 1];
      const param2 = parts[base + 2];
      const extraParams = parts.slice(base + 3, base + 7);
      const waypoint = parts[base + 7];

      items.push({
        index: i,
        type,
        param1,
        param2,
        params: extraParams,
        waypoint,
      });

      if (type === 11 || type === 103) {
        if (type === 11) action11Count++;
        if (type === 103) action103Count++;
        const csfKey = param2;
        if (csfKey && csfKey !== '0') {
          csfKeySet.add(csfKey);
        }
        textActions.push({
          triggerId,
          triggerName: trig?.name ?? null,
          house: trig?.house ?? null,
          disabled: trig?.disabled ?? false,
          actionIndex: i,
          actionType: type,
          mode: Number.parseInt(param1, 10),
          csfKey,
          rawParams: parts.slice(base, base + 8),
        });
      } else if (type === 53) {
        action53Count++;
        const targetTriggerId = param2;
        const targetTrig = triggers[targetTriggerId];
        action53Links.push({
          sourceTriggerId: triggerId,
          sourceTriggerName: trig?.name ?? null,
          actionIndex: i,
          targetTriggerId,
          targetTriggerName: targetTrig?.name ?? null,
        });
      }
    }
    actions[triggerId] = { count, items };
  }

  return {
    basic,
    triggers,
    events,
    tags,
    actions,
    textActions,
    action53Links,
    csfKeys: [...csfKeySet],
    stats: {
      triggerCount: Object.keys(triggers).length,
      eventTriggerCount: Object.keys(events).length,
      eventCount: totalEventCount,
      tagCount: Object.keys(tags).length,
      actionTriggerCount: Object.keys(actions).length,
      action11Count,
      action103Count,
      action53Count,
      uniqueCsfKeyCount: csfKeySet.size,
    },
  };
}

function buildMissionCatalog(battleIni, missionMoIni, mentalMapsIni) {
  const epsilon = [];
  const foehn = [];

  const battles = battleIni.get('Battles') || [];
  let currentGroup = null;
  let orderCounter = { epsilon: 0, foehn: 0 };

  for (const [k, v] of battles) {
    if (k === 'XE1') { currentGroup = 'epsilon_act1'; continue; }
    if (k === 'XE2') { currentGroup = 'epsilon_act2'; continue; }
    if (k === 'XF1') { currentGroup = 'foehn_origins'; continue; }
    if (k === 'XCO') { currentGroup = 'specops'; continue; }
    if (k.startsWith('XN')) { currentGroup = null; continue; }
    if (!currentGroup) continue;

    const missionId = v;
    const sec = battleIni.get(missionId);
    if (!sec) continue;
    const sideName = sec.get('SideName') || '';
    const scenario = sec.get('Scenario') || `${missionId}.MAP`;

    let faction = null;
    let category = null;
    if (currentGroup === 'epsilon_act1') { faction = 'epsilon'; category = 'act1'; }
    else if (currentGroup === 'epsilon_act2') { faction = 'epsilon'; category = 'act2'; }
    else if (currentGroup === 'foehn_origins') { faction = 'foehn'; category = 'origins'; }
    else if (currentGroup === 'specops') {
      if (sideName.toLowerCase() === 'epsilon') { faction = 'epsilon'; category = 'specops'; }
      else if (sideName.toLowerCase() === 'foehn') { faction = 'foehn'; category = 'specops'; }
    }
    if (!faction) continue;

    orderCounter[faction]++;
    const moSec = missionMoIni.get(scenario.toUpperCase()) || missionMoIni.get(scenario);

    const entry = {
      missionId,
      faction,
      category,
      act: Number.parseInt(sec.get('Act') || '0', 10) || null,
      order: orderCounter[faction],
      mapFile: scenario,
      loosePath: null,
      metadata: {
        battleKey: k,
        sideName,
        description: sec.get('Description') || null,
        longDescription: sec.get('LongDescription') || null,
        summaryKey: sec.get('Summary') || null,
        uiNameKey: moSec?.get('UIName') || null,
        briefingKey: moSec?.get('Briefing') || null,
        loadMessageKey: moSec?.get('LSLoadMessage') || null,
        loadBriefingKey: moSec?.get('LSLoadBriefing') || null,
      },
    };
    if (faction === 'epsilon') epsilon.push(entry);
    else foehn.push(entry);
  }

  // Co-Op Epsilon missions from MentalOmegaMaps.ini (COOP-E01..E12)
  const multiMaps = mentalMapsIni.get('MultiMaps') || [];
  const coopEntries = [];
  for (const [k, v] of multiMaps) {
    if (/^COOP-E\d+$/i.test(k)) {
      coopEntries.push([k.toUpperCase(), v]);
    }
  }
  coopEntries.sort((a, b) => a[0].localeCompare(b[0], 'en'));
  for (const [missionId, mapRelBase] of coopEntries) {
    orderCounter.epsilon++;
    const mapSec = mentalMapsIni.get(mapRelBase);
    const relMapPath = `${mapRelBase}.map`;
    epsilon.push({
      missionId,
      faction: 'epsilon',
      category: 'coop',
      act: null,
      order: orderCounter.epsilon,
      mapFile: path.basename(relMapPath),
      loosePath: path.join(GAME_DIR, relMapPath),
      metadata: {
        battleKey: missionId,
        sideName: 'Epsilon',
        mapPath: mapRelBase,
        description: mapSec?.get('Description') || null,
        longDescription: mapSec?.get('Briefing') || null,
        gameModes: mapSec?.get('GameModes') || null,
        minPlayers: mapSec ? Number.parseInt(mapSec.get('MinPlayers') || '2', 10) : 2,
        maxPlayers: mapSec ? Number.parseInt(mapSec.get('MaxPlayers') || '2', 10) : 2,
        disallowedPlayerSides: mapSec?.get('DisallowedPlayerSides') || null,
      },
    });
  }

  // Endings from missionmo.ini: EPSEND.MAP and FOEEND.MAP
  for (const [missionId, faction, mapFile] of [
    ['EPSEND', 'epsilon', 'EPSEND.MAP'],
    ['FOEEND', 'foehn', 'FOEEND.MAP'],
  ]) {
    const moSec = missionMoIni.get(mapFile);
    if (!moSec) {
      throw new Error(`Missing [${mapFile}] section in missionmo.ini`);
    }
    orderCounter[faction]++;
    const entry = {
      missionId,
      faction,
      category: 'ending',
      act: 2,
      order: orderCounter[faction],
      mapFile,
      loosePath: null,
      metadata: {
        battleKey: missionId,
        sideName: faction === 'epsilon' ? 'Epsilon' : 'Foehn',
        description: null,
        longDescription: null,
        summaryKey: null,
        uiNameKey: moSec.get('UIName') || null,
        briefingKey: moSec.get('Briefing') || null,
        loadMessageKey: moSec.get('LSLoadMessage') || null,
        loadBriefingKey: moSec.get('LSLoadBriefing') || null,
      },
    };
    if (faction === 'epsilon') epsilon.push(entry);
    else foehn.push(entry);
  }

  return { epsilon, foehn };
}

function main() {
  const mixes = MIX_PRECEDENCE.map((name) => {
    const fullPath = path.join(GAME_DIR, name);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Required MIX archive not found: ${fullPath}`);
    }
    return loadMixArchive(fullPath);
  });

  const battleIniPath = path.join(GAME_DIR, 'INI', 'BattleClient.ini');
  const mentalMapsIniPath = path.join(GAME_DIR, 'INI', 'MentalOmegaMaps.ini');
  const battleIniRaw = fs.readFileSync(battleIniPath, 'utf8');
  const mentalMapsIniRaw = fs.readFileSync(mentalMapsIniPath, 'utf8');

  // Read missionmo.ini specifically from expandmo99.mix (fallback via precedence if needed)
  const expand99 = mixes[0];
  const missionMoEntry = expand99.entries.get(westwoodHash('missionmo.ini'));
  if (!missionMoEntry) {
    throw new Error('missionmo.ini not found in expandmo99.mix');
  }
  const missionMoIniRaw = expand99.buf.subarray(missionMoEntry.start, missionMoEntry.end).toString('utf8');

  const battleBattlesOnly = parseIni(battleIniRaw, { keepSectionOrder: true });
  const battleSections = parseIni(battleIniRaw);
  battleSections.set('Battles', battleBattlesOnly.get('Battles'));

  const mentalMapsMultiOnly = parseIni(mentalMapsIniRaw, { keepSectionOrder: true });
  const mentalMapsSections = parseIni(mentalMapsIniRaw);
  mentalMapsSections.set('MultiMaps', mentalMapsMultiOnly.get('MultiMaps'));

  const missionMoSections = parseIni(missionMoIniRaw);

  const catalog = buildMissionCatalog(battleSections, missionMoSections, mentalMapsSections);

  const report = {};

  for (const faction of ['epsilon', 'foehn']) {
    const outDir = path.join(OUT_BASE, faction);
    fs.mkdirSync(outDir, { recursive: true });

    const missions = catalog[faction];
    const missingMaps = [];
    const categoryCounts = {};
    const summaryMissions = [];
    const totals = {
      triggers: 0,
      events: 0,
      tags: 0,
      action11: 0,
      action103: 0,
      action53: 0,
      uniqueCsfKeys: 0,
    };
    const factionCsfKeys = new Set();

    for (const m of missions) {
      let mapText = null;
      let sourceArchive = null;

      if (m.loosePath) {
        if (!fs.existsSync(m.loosePath)) {
          missingMaps.push({ missionId: m.missionId, expected: m.loosePath });
          continue;
        }
        mapText = fs.readFileSync(m.loosePath, 'utf8');
        sourceArchive = path.relative(GAME_DIR, m.loosePath);
      } else {
        const resolved = resolveFromMixes(mixes, m.mapFile);
        if (!resolved) {
          missingMaps.push({ missionId: m.missionId, expected: m.mapFile });
          continue;
        }
        mapText = resolved.buffer.toString('utf8');
        sourceArchive = resolved.sourceArchive;
      }

      const parsed = parseMapContent(mapText);
      const outputDoc = {
        missionId: m.missionId,
        faction: m.faction,
        category: m.category,
        act: m.act,
        order: m.order,
        mapFile: m.mapFile,
        sourceArchive,
        metadata: m.metadata,
        basic: parsed.basic,
        stats: parsed.stats,
        csfKeys: parsed.csfKeys,
        textActions: parsed.textActions,
        action53Links: parsed.action53Links,
        triggers: parsed.triggers,
        events: parsed.events,
        tags: parsed.tags,
        actions: parsed.actions,
      };

      const outFile = `${m.missionId}.json`;
      fs.writeFileSync(path.join(outDir, outFile), JSON.stringify(outputDoc, null, 2), 'utf8');

      categoryCounts[m.category] = (categoryCounts[m.category] || 0) + 1;
      totals.triggers += parsed.stats.triggerCount;
      totals.events += parsed.stats.eventCount;
      totals.tags += parsed.stats.tagCount;
      totals.action11 += parsed.stats.action11Count;
      totals.action103 += parsed.stats.action103Count;
      totals.action53 += parsed.stats.action53Count;
      for (const key of parsed.csfKeys) factionCsfKeys.add(key);

      summaryMissions.push({
        missionId: m.missionId,
        category: m.category,
        act: m.act,
        order: m.order,
        mapFile: m.mapFile,
        sourceArchive,
        basicName: parsed.basic.Name || null,
        description: m.metadata.description,
        uiNameKey: m.metadata.uiNameKey || null,
        briefingKey: m.metadata.briefingKey || null,
        summaryKey: m.metadata.summaryKey || null,
        stats: parsed.stats,
        outputFile: outFile,
      });
    }

    totals.uniqueCsfKeys = factionCsfKeys.size;

    const summaryDoc = {
      faction,
      generatedAt: new Date().toISOString(),
      gameDir: GAME_DIR,
      mixPrecedence: MIX_PRECEDENCE,
      expectedMaps: missions.length,
      parsedMaps: summaryMissions.length,
      missingMaps,
      categoryCounts,
      totals,
      missions: summaryMissions,
    };

    fs.writeFileSync(path.join(outDir, '_summary.json'), JSON.stringify(summaryDoc, null, 2), 'utf8');
    report[faction] = {
      expectedMaps: missions.length,
      parsedMaps: summaryMissions.length,
      missingCount: missingMaps.length,
      categoryCounts,
      totals,
    };

    if (missingMaps.length > 0) {
      throw new Error(`Missing ${missingMaps.length} maps for ${faction}: ${JSON.stringify(missingMaps)}`);
    }
  }

  console.log(JSON.stringify(report, null, 2));
}

main();
