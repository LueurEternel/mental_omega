import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_ROOT = process.env.MO_GAME_ROOT || 'D:\\Mental Omega';
const OUT_DIR = path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'soviet');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

// --- Westwood TS/RA2 MIX CRC32 Padded Filename Hash ---

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32Bytes(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export function tsMixHash(filename) {
  const upper = filename.toUpperCase();
  const len = upper.length;
  const a = len & ~3;
  let buf;
  if ((len & 3) !== 0) {
    const paddedLen = a + 4;
    buf = Buffer.alloc(paddedLen);
    buf.write(upper, 0, 'ascii');
    buf[len] = len & 3;
    const fill = buf[a];
    for (let i = len + 1; i < paddedLen; i++) {
      buf[i] = fill;
    }
  } else {
    buf = Buffer.from(upper, 'ascii');
  }
  return crc32Bytes(buf);
}

// --- MIX Archive Reader ---

function loadMixArchive(mixPath) {
  const buf = fs.readFileSync(mixPath);
  const flags = buf.readUInt32LE(0);
  if ((flags & 0x00020000) !== 0) {
    throw new Error(`Encrypted MIX header is not supported: ${mixPath} (flags=0x${flags.toString(16)})`);
  }
  const cFiles = buf.readUInt16LE(4);
  const dataStart = 10 + cFiles * 12;
  const entries = new Map();
  let skippedSentinels = 0;

  for (let i = 0; i < cFiles; i++) {
    const base = 10 + i * 12;
    const id = buf.readUInt32LE(base);
    const offset = buf.readUInt32LE(base + 4);
    const size = buf.readUInt32LE(base + 8);
    if (offset === 0xffffffff || size === 0xffffffff) {
      skippedSentinels++;
      continue;
    }
    entries.set(id, {
      offset: dataStart + offset,
      size,
    });
  }

  return {
    name: path.basename(mixPath),
    path: mixPath,
    flags,
    cFiles,
    skippedSentinels,
    buf,
    entries,
  };
}

function resolveFromMixes(mixes, filename) {
  const id = tsMixHash(filename);
  for (const mix of mixes) {
    const entry = mix.entries.get(id);
    if (entry) {
      return {
        source: mix.name,
        idHex: '0x' + id.toString(16).padStart(8, '0'),
        buffer: mix.buf.subarray(entry.offset, entry.offset + entry.size),
      };
    }
  }
  return null;
}

// --- INI Parser ---

function stripIniComment(line) {
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') inQuotes = !inQuotes;
    else if (ch === ';' && !inQuotes) return line.slice(0, i);
  }
  return line;
}

function parseIniSections(text, { stripInlineComments = true } = {}) {
  const sections = new Map();
  let currentName = null;
  let currentEntries = null;

  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const rawLine of lines) {
    const cleaned = stripInlineComments ? stripIniComment(rawLine).trim() : rawLine.trim();
    if (!cleaned || cleaned.startsWith(';')) continue;
    if (cleaned.startsWith('[') && cleaned.endsWith(']')) {
      currentName = cleaned.slice(1, -1).trim();
      if (!sections.has(currentName)) {
        sections.set(currentName, []);
      }
      currentEntries = sections.get(currentName);
      continue;
    }
    if (!currentEntries) continue;
    const eqIdx = cleaned.indexOf('=');
    if (eqIdx === -1) continue;
    const key = cleaned.slice(0, eqIdx).trim();
    const value = cleaned.slice(eqIdx + 1).trim();
    currentEntries.push([key, value]);
  }

  return sections;
}

function entriesToObject(entries) {
  const obj = {};
  for (const [k, v] of entries) {
    obj[k] = v;
  }
  return obj;
}

// --- MAP File Parser ---

function parseMapContent(mapText) {
  // Note: Inside .MAP files, trigger names or strings might contain ';' rarely, so only strip full-line ';' comments.
  const sections = parseIniSections(mapText, { stripInlineComments: false });

  const basic = entriesToObject(sections.get('Basic') || []);

  // [Triggers]: ID=House,LinkedTriggerID,Name,Disabled,Easy,Medium,Hard,Unknown
  const triggers = [];
  const triggerById = new Map();
  for (const [id, val] of sections.get('Triggers') || []) {
    const parts = val.split(',');
    const trigger = {
      id,
      house: parts[0] ?? '',
      linked_trigger_id: parts[1] ?? '<none>',
      name: parts[2] ?? '',
      disabled: parts[3] === '1',
      easy: parts[4] === '1',
      medium: parts[5] === '1',
      hard: parts[6] === '1',
      unknown: parts[7] ?? '0',
      raw: val,
    };
    triggers.push(trigger);
    triggerById.set(id, trigger);
  }

  // [Tags]: ID=Persistence,Name,TriggerID
  const tags = [];
  for (const [id, val] of sections.get('Tags') || []) {
    const parts = val.split(',');
    tags.push({
      id,
      persistence: Number.parseInt(parts[0] ?? '0', 10),
      name: parts[1] ?? '',
      trigger_id: parts[2] ?? '',
      raw: val,
    });
  }

  // [Events]: TriggerID=Count, type, p1, p2, [p3 if p1 === '2'], ...
  const events = {};
  let eventCount = 0;
  for (const [triggerId, val] of sections.get('Events') || []) {
    const parts = val.split(',');
    const count = Number.parseInt(parts[0] ?? '0', 10);
    const list = [];
    let idx = 1;
    for (let i = 0; i < count && idx + 2 < parts.length; i++) {
      const type = Number.parseInt(parts[idx], 10);
      const p1 = parts[idx + 1];
      const hasExtra = p1 === '2' && idx + 3 < parts.length;
      const params = hasExtra
        ? [p1, parts[idx + 2], parts[idx + 3]]
        : [p1, parts[idx + 2]];
      list.push({
        event_index: i,
        event_type: type,
        params,
      });
      idx += hasExtra ? 4 : 3;
      eventCount++;
    }
    events[triggerId] = list;
  }

  // [Actions]: TriggerID=Count, [type, p1, p2, p3, p4, p5, p6, p7] * Count
  const actions = {};
  const csfActions = [];
  const triggerLinks = [];
  let actionCount = 0;
  let action11Count = 0;
  let action103Count = 0;
  let action53Count = 0;

  for (const [triggerId, val] of sections.get('Actions') || []) {
    const parts = val.split(',');
    const count = Number.parseInt(parts[0] ?? '0', 10);
    const triggerName = triggerById.get(triggerId)?.name ?? null;
    const list = [];

    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      const actionType = Number.parseInt(parts[base], 10);
      const params = parts.slice(base + 1, base + 8);
      list.push({
        action_index: i,
        action_type: actionType,
        params,
      });
      actionCount++;

      if (actionType === 11 || actionType === 103) {
        if (actionType === 11) action11Count++;
        else action103Count++;
        csfActions.push({
          trigger_id: triggerId,
          trigger_name: triggerName,
          action_index: i,
          action_type: actionType,
          param1: params[0],
          csf_key: params[1],
        });
      } else if (actionType === 53) {
        action53Count++;
        const targetId = params[1];
        triggerLinks.push({
          source_trigger_id: triggerId,
          source_trigger_name: triggerName,
          action_index: i,
          action_type: 53,
          param1: params[0],
          target_trigger_id: targetId,
          target_trigger_name: triggerById.get(targetId)?.name ?? null,
        });
      }
    }
    actions[triggerId] = list;
  }

  // Also include [Triggers] LinkedTriggerID links if present and not <none>
  const triggerParentLinks = triggers
    .filter((t) => t.linked_trigger_id && t.linked_trigger_id !== '<none>')
    .map((t) => ({
      trigger_id: t.id,
      trigger_name: t.name,
      linked_trigger_id: t.linked_trigger_id,
      linked_trigger_name: triggerById.get(t.linked_trigger_id)?.name ?? null,
    }));

  const uniqueCsfKeys = [...new Set(csfActions.map((a) => a.csf_key).filter(Boolean))];

  return {
    basic,
    triggers,
    events,
    tags,
    actions,
    csf_actions: csfActions,
    trigger_links: triggerLinks,
    trigger_parent_links: triggerParentLinks,
    stats: {
      trigger_count: triggers.length,
      event_count: eventCount,
      tag_count: tags.length,
      action_count: actionCount,
      action_11_count: action11Count,
      action_103_count: action103Count,
      action_53_count: action53Count,
      unique_csf_keys_count: uniqueCsfKeys.length,
    },
    unique_csf_keys: uniqueCsfKeys,
  };
}

// --- Mission Catalog Builders ---

function collectSovietSinglePlayerMissions(battleClientText, missionMoText) {
  const bcSections = parseIniSections(battleClientText, { stripInlineComments: true });
  const moSections = parseIniSections(missionMoText, { stripInlineComments: true });

  const battleEntries = bcSections.get('Battles') || [];
  const battleOrderMap = new Map();
  let currentGroup = null;
  let groupOrder = 0;

  for (const [k, v] of battleEntries) {
    if (k.startsWith('X')) {
      if (v === 'XACTONESOV') {
        currentGroup = 'act1';
        groupOrder = 0;
      } else if (v === 'XACTTWOSOV') {
        currentGroup = 'act2';
        groupOrder = 0;
      } else if (v === 'XCOVERTOPS') {
        currentGroup = 'specops';
        groupOrder = 0;
      } else {
        currentGroup = null;
      }
      continue;
    }
    if (currentGroup) {
      groupOrder++;
      battleOrderMap.set(v, {
        battle_key: k,
        group: currentGroup,
        order_in_group: groupOrder,
      });
    }
  }

  const missions = [];
  for (const [sectionName, entries] of bcSections.entries()) {
    if (sectionName === 'Battles' || sectionName.startsWith('X')) continue;
    const data = entriesToObject(entries);
    if (data.SideName !== 'Soviets') continue;

    const scenario = (data.Scenario || `${sectionName}.MAP`).toUpperCase();
    const battleMeta = battleOrderMap.get(sectionName) || {
      battle_key: null,
      group: data.Act === '1' ? 'act1' : 'act2',
      order_in_group: null,
    };
    const moMeta = entriesToObject(moSections.get(scenario) || []);

    missions.push({
      mission_id: sectionName,
      category: battleMeta.group === 'specops' ? 'specops' : `campaign_${battleMeta.group}`,
      act: Number.parseInt(data.Act ?? '0', 10),
      order_in_group: battleMeta.order_in_group,
      battle_key: battleMeta.battle_key,
      map_file: scenario,
      resolution_kind: 'mix',
      client_meta: data,
      missionmo_meta: moMeta,
    });
  }

  // Add SOVEND.MAP from missionmo.ini
  const sovendMo = entriesToObject(moSections.get('SOVEND.MAP') || []);
  if (Object.keys(sovendMo).length === 0) {
    throw new Error('Could not find [SOVEND.MAP] in expandmo99.mix\\missionmo.ini');
  }
  missions.push({
    mission_id: 'SOVEND',
    category: 'ending',
    act: 2,
    order_in_group: 13,
    battle_key: null,
    map_file: 'SOVEND.MAP',
    resolution_kind: 'mix',
    client_meta: {
      SideName: 'Soviets',
      Scenario: 'SOVEND.MAP',
      Description: '苏联结局',
    },
    missionmo_meta: sovendMo,
  });

  return missions;
}

function collectSovietCoopMissions(mentalOmegaMapsText) {
  const iniSections = parseIniSections(mentalOmegaMapsText, { stripInlineComments: true });
  const multiMaps = iniSections.get('MultiMaps') || [];
  const missions = [];

  for (const [key, relPath] of multiMaps) {
    if (!/^COOP-S\d+$/i.test(key)) continue;
    const normalizedRel = relPath.replace(/\//g, '\\');
    const coopMeta = entriesToObject(iniSections.get(normalizedRel) || []);
    const diskRel = normalizedRel.endsWith('.map') ? normalizedRel : `${normalizedRel}.map`;
    const orderNum = Number.parseInt(key.replace(/^COOP-S/i, ''), 10);

    missions.push({
      mission_id: key.toUpperCase(),
      category: 'coop',
      act: null,
      order_in_group: orderNum,
      battle_key: key.toUpperCase(),
      map_file: path.basename(diskRel),
      relative_map_path: diskRel,
      resolution_kind: 'loose',
      coop_meta: coopMeta,
    });
  }

  return missions;
}

// --- Main ---

function main() {
  if (!fs.existsSync(GAME_ROOT)) {
    throw new Error(`Game root not found: ${GAME_ROOT}`);
  }

  const mixes = MIX_PRECEDENCE.map((name) => {
    const fullPath = path.join(GAME_ROOT, name);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Required MIX file missing: ${fullPath}`);
    }
    return loadMixArchive(fullPath);
  });

  const missionMoRes = resolveFromMixes(mixes, 'missionmo.ini');
  if (!missionMoRes) {
    throw new Error('Failed to resolve missionmo.ini from expandmo99..95.mix');
  }
  const missionMoText = missionMoRes.buffer.toString('utf8');

  const battleClientText = fs.readFileSync(path.join(GAME_ROOT, 'INI', 'BattleClient.ini'), 'utf8');
  const mentalOmegaMapsText = fs.readFileSync(path.join(GAME_ROOT, 'INI', 'MentalOmegaMaps.ini'), 'utf8');

  const spAndEnd = collectSovietSinglePlayerMissions(battleClientText, missionMoText);
  const coop = collectSovietCoopMissions(mentalOmegaMapsText);
  const allMissions = [...spAndEnd, ...coop];

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const missingMaps = [];
  const summaryEntries = [];
  const totals = {
    maps_expected: allMissions.length,
    maps_parsed: 0,
    missing_maps_count: 0,
    by_category: {},
    by_source: {},
    trigger_count: 0,
    event_count: 0,
    tag_count: 0,
    action_count: 0,
    action_11_count: 0,
    action_103_count: 0,
    action_53_count: 0,
    csf_actions_total: 0,
  };

  for (const mission of allMissions) {
    let mapSource = null;
    let mapText = null;
    let mixHashHex = null;

    if (mission.resolution_kind === 'mix') {
      const res = resolveFromMixes(mixes, mission.map_file);
      if (!res) {
        missingMaps.push({ mission_id: mission.mission_id, map_file: mission.map_file, kind: 'mix' });
        continue;
      }
      mapSource = res.source;
      mixHashHex = res.idHex;
      mapText = res.buffer.toString('utf8');
    } else {
      const fullMapPath = path.join(GAME_ROOT, mission.relative_map_path);
      if (!fs.existsSync(fullMapPath)) {
        missingMaps.push({ mission_id: mission.mission_id, map_file: mission.relative_map_path, kind: 'loose' });
        continue;
      }
      mapSource = mission.relative_map_path;
      mapText = fs.readFileSync(fullMapPath, 'utf8');
    }

    const parsed = parseMapContent(mapText);

    const outputDoc = {
      mission_id: mission.mission_id,
      category: mission.category,
      act: mission.act,
      order_in_group: mission.order_in_group,
      battle_key: mission.battle_key,
      map_file: mission.map_file,
      source: mapSource,
      ...(mixHashHex ? { mix_id_hex: mixHashHex } : {}),
      ...(mission.client_meta ? { client_meta: mission.client_meta } : {}),
      ...(mission.missionmo_meta ? { missionmo_meta: mission.missionmo_meta } : {}),
      ...(mission.coop_meta ? { coop_meta: mission.coop_meta } : {}),
      ...parsed,
    };

    const outPath = path.join(OUT_DIR, `${mission.mission_id}.json`);
    fs.writeFileSync(outPath, JSON.stringify(outputDoc, null, 2), 'utf8');

    totals.maps_parsed++;
    totals.by_category[mission.category] = (totals.by_category[mission.category] || 0) + 1;
    const srcBucket = mission.resolution_kind === 'mix' ? mapSource : 'MapsMO\\Cooperative (loose)';
    totals.by_source[srcBucket] = (totals.by_source[srcBucket] || 0) + 1;

    totals.trigger_count += parsed.stats.trigger_count;
    totals.event_count += parsed.stats.event_count;
    totals.tag_count += parsed.stats.tag_count;
    totals.action_count += parsed.stats.action_count;
    totals.action_11_count += parsed.stats.action_11_count;
    totals.action_103_count += parsed.stats.action_103_count;
    totals.action_53_count += parsed.stats.action_53_count;
    totals.csf_actions_total += parsed.csf_actions.length;

    summaryEntries.push({
      mission_id: mission.mission_id,
      category: mission.category,
      act: mission.act,
      order_in_group: mission.order_in_group,
      map_file: mission.map_file,
      source: mapSource,
      basic_name: parsed.basic.Name ?? null,
      basic_player: parsed.basic.Player ?? null,
      basic_theme: parsed.basic.Theme ?? null,
      basic_brief: parsed.basic.Brief ?? null,
      description_zh: mission.client_meta?.Description ?? mission.coop_meta?.Description ?? null,
      stats: parsed.stats,
    });
  }

  totals.missing_maps_count = missingMaps.length;

  const summaryDoc = {
    generated_at: new Date().toISOString(),
    game_root: GAME_ROOT,
    mix_precedence: MIX_PRECEDENCE,
    mix_archives: mixes.map((m) => ({
      name: m.name,
      cFiles: m.cFiles,
      valid_entries: m.entries.size,
      skipped_sentinels: m.skippedSentinels,
    })),
    totals,
    missing_maps: missingMaps,
    missions: summaryEntries,
  };

  fs.writeFileSync(path.join(OUT_DIR, '_summary.json'), JSON.stringify(summaryDoc, null, 2), 'utf8');

  console.log(JSON.stringify(totals, null, 2));
  if (missingMaps.length > 0) {
    console.error('Missing maps:', missingMaps);
    process.exitCode = 1;
  }
}

main();
