import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MENTAL_OMEGA_DIR || 'D:\\Mental Omega';
const OUTPUT_DIR = path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'allied');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

// --- Westwood TS/RA2 CRC32 Padded Filename Hash ---

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function tsMixHash(filename) {
  const upper = filename.toUpperCase();
  const len = upper.length;
  const blocks = len >> 2;
  const bytes = Array.from(Buffer.from(upper, 'latin1'));
  const rem = len & 3;
  if (rem !== 0) {
    bytes.push(rem);
    const padChar = bytes[blocks << 2];
    for (let i = 0; i < 3 - rem; i++) {
      bytes.push(padChar);
    }
  }
  return crc32(bytes);
}

// --- MIX Archive Reader ---

function openMixArchive(mixPath) {
  if (!fs.existsSync(mixPath)) {
    throw new Error(`MIX archive not found: ${mixPath}`);
  }
  const fd = fs.openSync(mixPath, 'r');
  const header = Buffer.alloc(10);
  fs.readSync(fd, header, 0, 10, 0);

  const flags = header.readUInt32LE(0);
  if ((flags & 0x00020000) !== 0) {
    fs.closeSync(fd);
    throw new Error(`Encrypted MIX header not supported for ${mixPath}`);
  }

  const count = header.readUInt16LE(4);
  const indexBuf = Buffer.alloc(count * 12);
  fs.readSync(fd, indexBuf, 0, count * 12, 10);
  const bodyStart = 10 + count * 12;

  const entries = new Map();
  let sentinelSkipped = 0;

  for (let i = 0; i < count; i++) {
    const off = i * 12;
    const id = indexBuf.readUInt32LE(off);
    const offset = indexBuf.readUInt32LE(off + 4);
    const size = indexBuf.readUInt32LE(off + 8);
    if (offset === 0xFFFFFFFF || size === 0xFFFFFFFF) {
      sentinelSkipped++;
      continue;
    }
    entries.set(id, { offset, size });
  }

  return {
    name: path.basename(mixPath),
    path: mixPath,
    count,
    validCount: entries.size,
    sentinelSkipped,
    has(filename) {
      return entries.has(tsMixHash(filename));
    },
    read(filename) {
      const entry = entries.get(tsMixHash(filename));
      if (!entry) return null;
      const buf = Buffer.alloc(entry.size);
      fs.readSync(fd, buf, 0, entry.size, bodyStart + entry.offset);
      return buf;
    },
    close() {
      fs.closeSync(fd);
    },
  };
}

// --- INI Parsing Helpers ---

function stripIniInlineComment(value) {
  // Note: In BattleClient.ini / MentalOmegaMaps.ini, comments are sometimes appended with ';'
  // Wait: in .MAP [Basic] or [Triggers], ';' inside values shouldn't be blindly stripped unless outside strings.
  // For client INIs (BattleClient.ini / MentalOmegaMaps.ini), strip trailing ' ; ...' comments safely.
  const idx = value.indexOf(';');
  return idx === -1 ? value.trim() : value.slice(0, idx).trim();
}

function parseIniSections(text, options = {}) {
  const { stripInlineComments = false, wantedSections = null } = options;
  const sections = new Map();
  let currentName = null;
  let currentEntries = null;

  const cleanText = text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text;
  const lines = cleanText.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith(';')) continue;
    if (line.startsWith('[')) {
      const closeIdx = line.indexOf(']');
      if (closeIdx !== -1) {
        currentName = line.slice(1, closeIdx).trim();
        if (!wantedSections || wantedSections.has(currentName)) {
          if (!sections.has(currentName)) {
            sections.set(currentName, []);
          }
          currentEntries = sections.get(currentName);
        } else {
          currentEntries = null;
        }
        continue;
      }
    }
    if (!currentEntries) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (stripInlineComments) {
      val = stripIniInlineComment(val);
    }
    currentEntries.push([key, val]);
  }
  return sections;
}

function entriesToObject(entries) {
  const obj = {};
  if (!entries) return obj;
  for (const [k, v] of entries) {
    obj[k] = v;
  }
  return obj;
}

// --- Mission Catalog Discovery ---

function discoverAlliedMissions(mixes) {
  const battleClientText = fs.readFileSync(path.join(GAME_DIR, 'INI', 'BattleClient.ini'), 'utf8');
  const battleIni = parseIniSections(battleClientText, { stripInlineComments: true });

  const missionMoBuf = mixes[0].read('missionmo.ini');
  if (!missionMoBuf) {
    throw new Error('Could not find missionmo.ini inside expandmo99.mix');
  }
  const missionMoIni = parseIniSections(missionMoBuf.toString('utf8'), { stripInlineComments: true });

  const mapsIniText = fs.readFileSync(path.join(GAME_DIR, 'INI', 'MentalOmegaMaps.ini'), 'utf8');
  const mapsIni = parseIniSections(mapsIniText, { stripInlineComments: true });

  const missions = [];

  // 1. SP & SpecOps Allied missions from BattleClient.ini [Battles]
  const battlesEntries = battleIni.get('Battles') || [];
  for (const [battleKey, missionId] of battlesEntries) {
    if (!missionId || !battleIni.has(missionId)) continue;
    const secObj = entriesToObject(battleIni.get(missionId));
    if (secObj.SideName !== 'Allies') continue;

    let category = 'specops';
    if (/^\d+$/.test(battleKey)) {
      category = Number(secObj.Act) === 1 ? 'act1' : 'act2';
    }
    const scenario = secObj.Scenario || `${missionId}.MAP`;
    const missionMoObj = entriesToObject(missionMoIni.get(scenario));

    missions.push({
      mission_id: missionId,
      category,
      battle_key: battleKey,
      act: secObj.Act ? Number(secObj.Act) : null,
      scenario,
      source_type: 'mix',
      client_meta: {
        description: secObj.Description || null,
        summary_csf_key: secObj.Summary || null,
        long_description: secObj.LongDescription || null,
        side_name: secObj.SideName || null,
      },
      missionmo_meta: {
        briefing_csf_key: missionMoObj.Briefing || null,
        ui_name_csf_key: missionMoObj.UIName || null,
        load_message_csf_key: missionMoObj.LSLoadMessage || null,
        load_briefing_csf_key: missionMoObj.LSLoadBriefing || null,
      },
    });
  }

  // 2. Allied Epilogue ALLEND.MAP from expandmo99.mix\missionmo.ini
  if (missionMoIni.has('ALLEND.MAP')) {
    const allendObj = entriesToObject(missionMoIni.get('ALLEND.MAP'));
    missions.push({
      mission_id: 'ALLEND',
      category: 'epilogue',
      battle_key: null,
      act: 2,
      scenario: 'ALLEND.MAP',
      source_type: 'mix',
      client_meta: null,
      missionmo_meta: {
        briefing_csf_key: allendObj.Briefing || null,
        ui_name_csf_key: allendObj.UIName || null,
        load_message_csf_key: allendObj.LSLoadMessage || null,
        load_briefing_csf_key: allendObj.LSLoadBriefing || null,
      },
    });
  } else {
    throw new Error('ALLEND.MAP section not found in missionmo.ini');
  }

  // 3. Allied Co-Op missions COOP-A01..A12 from MentalOmegaMaps.ini
  const multiMaps = mapsIni.get('MultiMaps') || [];
  for (const [key, relPath] of multiMaps) {
    if (!/^COOP-A\d{2}$/i.test(key)) continue;
    const mapMeta = entriesToObject(mapsIni.get(relPath));
    const mapRelFile = `${relPath}.map`;
    missions.push({
      mission_id: key.toUpperCase(),
      category: 'coop',
      battle_key: key.toUpperCase(),
      act: null,
      scenario: path.basename(mapRelFile),
      relative_map_path: mapRelFile,
      source_type: 'loose',
      client_meta: {
        description: mapMeta.Description || null,
        briefing: mapMeta.Briefing || null,
        game_modes: mapMeta.GameModes || null,
        min_players: mapMeta.MinPlayers ? Number(mapMeta.MinPlayers) : null,
        max_players: mapMeta.MaxPlayers ? Number(mapMeta.MaxPlayers) : null,
        disallowed_player_sides: mapMeta.DisallowedPlayerSides || null,
        enemy_house_0: mapMeta.EnemyHouse0 || null,
        enemy_house_1: mapMeta.EnemyHouse1 || null,
      },
      missionmo_meta: null,
    });
  }

  return missions;
}

// --- MAP File Parser ---

function parseMapContent(text) {
  const wanted = new Set(['Basic', 'Triggers', 'Events', 'Tags', 'Actions']);
  const sections = parseIniSections(text, { stripInlineComments: false, wantedSections: wanted });

  // [Basic]
  const basic = entriesToObject(sections.get('Basic'));

  // [Triggers]
  // Format: trigger_id=house,linked_trigger_id,name,disabled,easy,medium,hard,repeating
  const triggers = {};
  const triggerOrder = [];
  for (const [trigId, val] of sections.get('Triggers') || []) {
    const parts = val.split(',');
    const house = parts[0] ?? '';
    const linkedTriggerId = parts[1] ?? '<none>';
    // In case a trigger name ever had commas, reconstruct from remaining 5 trailing fields
    const repeating = parts[parts.length - 1] ?? '0';
    const hard = parts[parts.length - 2] === '1';
    const medium = parts[parts.length - 3] === '1';
    const easy = parts[parts.length - 4] === '1';
    const disabled = parts[parts.length - 5] === '1';
    const name = parts.slice(2, parts.length - 5).join(',');

    triggers[trigId] = {
      id: trigId,
      house,
      linked_trigger_id: linkedTriggerId === '<none>' ? null : linkedTriggerId,
      name,
      disabled_initially: disabled,
      difficulty: { easy, medium, hard },
      repeating: Number(repeating),
    };
    triggerOrder.push(trigId);
  }

  // [Events]
  // Format: trigger_id=count,type,p1,p2[,extra_if_p1_is_2]...
  const events = {};
  for (const [trigId, val] of sections.get('Events') || []) {
    const parts = val.split(',');
    const count = parseInt(parts[0], 10) || 0;
    const parsedEvents = [];
    let idx = 1;
    for (let i = 0; i < count && idx < parts.length; i++) {
      const type = parseInt(parts[idx], 10);
      const param1 = parts[idx + 1] ?? '';
      const param2 = parts[idx + 2] ?? '';
      if (param1 === '2') {
        const extra = parts[idx + 3] ?? '';
        parsedEvents.push({ type, param1, param2, extra });
        idx += 4;
      } else {
        parsedEvents.push({ type, param1, param2 });
        idx += 3;
      }
    }
    const trailing = idx < parts.length ? parts.slice(idx) : [];
    events[trigId] = {
      trigger_id: trigId,
      count,
      items: parsedEvents,
      ...(trailing.length > 0 ? { trailing_tokens: trailing } : {}),
    };
  }

  // [Tags]
  // Format: tag_id=persistence,name,trigger_id
  const tags = {};
  for (const [tagId, val] of sections.get('Tags') || []) {
    const firstComma = val.indexOf(',');
    const lastComma = val.lastIndexOf(',');
    const persistence = firstComma !== -1 ? Number(val.slice(0, firstComma)) : 0;
    const triggerId = lastComma !== -1 ? val.slice(lastComma + 1) : '';
    const name = (firstComma !== -1 && lastComma > firstComma)
      ? val.slice(firstComma + 1, lastComma)
      : '';
    tags[tagId] = {
      id: tagId,
      persistence,
      name,
      trigger_id: triggerId,
    };
  }

  // [Actions]
  // Format: trigger_id=count, (action_type, p1, p2, p3, p4, p5, p6, waypoint) * count
  const actions = {};
  const rawTextActions = [];
  const enableEdges = []; // Action 53: { source_trigger_id, target_trigger_id, action_index }

  for (const [trigId, val] of sections.get('Actions') || []) {
    const parts = val.split(',');
    const count = parseInt(parts[0], 10) || 0;
    const parsedActions = [];
    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) {
        throw new Error(`Malformed [Actions] entry for trigger ${trigId}: expected ${1 + count * 8} tokens, got ${parts.length}`);
      }
      const actionType = parseInt(parts[base], 10);
      const params = parts.slice(base + 1, base + 8);
      parsedActions.push({
        action_index: i,
        action_type: actionType,
        params,
      });

      if ((actionType === 11 || actionType === 103) && params[0] === '4') {
        rawTextActions.push({
          trigger_id: trigId,
          trigger_name: triggers[trigId]?.name ?? null,
          action_index: i,
          action_type: actionType,
          csf_key: params[1],
        });
      } else if (actionType === 53) {
        enableEdges.push({
          source_trigger_id: trigId,
          target_trigger_id: params[1],
          enable_mode: params[0],
          action_index: i,
        });
      }
    }
    actions[trigId] = {
      trigger_id: trigId,
      count,
      items: parsedActions,
    };
  }

  // Build Action 53 (Enable Trigger) graph and ordering metadata
  const enablesMap = new Map();
  const enabledByMap = new Map();
  for (const edge of enableEdges) {
    if (!enablesMap.has(edge.source_trigger_id)) enablesMap.set(edge.source_trigger_id, []);
    enablesMap.get(edge.source_trigger_id).push({
      target_trigger_id: edge.target_trigger_id,
      target_trigger_name: triggers[edge.target_trigger_id]?.name ?? null,
      action_index: edge.action_index,
    });

    if (!enabledByMap.has(edge.target_trigger_id)) enabledByMap.set(edge.target_trigger_id, []);
    enabledByMap.get(edge.target_trigger_id).push({
      source_trigger_id: edge.source_trigger_id,
      source_trigger_name: triggers[edge.source_trigger_id]?.name ?? null,
      action_index: edge.action_index,
    });
  }

  // Compute BFS chain depth & root triggers from initially-enabled triggers
  const chainDepth = new Map();
  const chainRoots = new Map();
  const queue = [];

  // Seed with initially-enabled triggers (or triggers not disabled initially)
  for (const trigId of triggerOrder) {
    const trig = triggers[trigId];
    if (!trig.disabled_initially) {
      chainDepth.set(trigId, 0);
      chainRoots.set(trigId, new Set([trigId]));
      queue.push(trigId);
    }
  }

  let head = 0;
  while (head < queue.length) {
    const curr = queue[head++];
    const currDepth = chainDepth.get(curr);
    const currRoots = chainRoots.get(curr);
    const outs = enablesMap.get(curr) || [];
    for (const out of outs) {
      const nextId = out.target_trigger_id;
      if (!triggers[nextId]) continue;
      if (!chainRoots.has(nextId)) chainRoots.set(nextId, new Set());
      const nextRoots = chainRoots.get(nextId);
      let addedRoot = false;
      for (const r of currRoots) {
        if (!nextRoots.has(r)) {
          nextRoots.add(r);
          addedRoot = true;
        }
      }
      if (!chainDepth.has(nextId)) {
        chainDepth.set(nextId, currDepth + 1);
        queue.push(nextId);
      } else if (addedRoot) {
        queue.push(nextId);
      }
    }
  }

  // Assign deterministic DFS/pre-order sequence over the Action 53 graph for dialogue ordering
  const triggerSeqOrder = new Map();
  let seqCounter = 0;
  const visitedForOrder = new Set();

  function getElapsedHint(trigId) {
    const ev = events[trigId];
    if (!ev) return Number.MAX_SAFE_INTEGER;
    for (const item of ev.items) {
      if (item.type === 13) {
        const val = parseInt(item.param2, 10);
        if (!Number.isNaN(val)) return val;
      }
    }
    return Number.MAX_SAFE_INTEGER;
  }

  function visitTriggerChain(trigId) {
    if (visitedForOrder.has(trigId)) return;
    visitedForOrder.add(trigId);
    triggerSeqOrder.set(trigId, seqCounter++);
    const outs = enablesMap.get(trigId) || [];
    for (const out of outs) {
      if (triggers[out.target_trigger_id]) {
        visitTriggerChain(out.target_trigger_id);
      }
    }
  }

  const rootIds = triggerOrder
    .filter((id) => !triggers[id].disabled_initially)
    .sort((a, b) => {
      const ta = getElapsedHint(a);
      const tb = getElapsedHint(b);
      if (ta !== tb) return ta - tb;
      return triggerOrder.indexOf(a) - triggerOrder.indexOf(b);
    });

  for (const r of rootIds) {
    visitTriggerChain(r);
  }
  for (const id of triggerOrder) {
    if (!visitedForOrder.has(id)) {
      visitTriggerChain(id);
    }
  }

  // Enrich text_actions with Action 53 ordering metadata while preserving exact core fields
  const textActions = rawTextActions.map((item) => {
    const trig = triggers[item.trigger_id];
    const outs = enablesMap.get(item.trigger_id) || [];
    const ins = enabledByMap.get(item.trigger_id) || [];
    const roots = chainRoots.has(item.trigger_id) ? [...chainRoots.get(item.trigger_id)] : [];
    const depth = chainDepth.has(item.trigger_id) ? chainDepth.get(item.trigger_id) : null;
    const seq = triggerSeqOrder.has(item.trigger_id) ? triggerSeqOrder.get(item.trigger_id) : Number.MAX_SAFE_INTEGER;
    const elapsedHint = getElapsedHint(item.trigger_id);

    return {
      trigger_id: item.trigger_id,
      trigger_name: item.trigger_name,
      action_index: item.action_index,
      action_type: item.action_type,
      csf_key: item.csf_key,
      order_meta: {
        chain_sequence: seq,
        action_index: item.action_index,
        chain_depth: depth,
        trigger_disabled_initially: trig ? trig.disabled_initially : null,
        elapsed_time_hint: elapsedHint === Number.MAX_SAFE_INTEGER ? null : elapsedHint,
        difficulty: trig ? trig.difficulty : null,
        enabled_by: ins,
        enables: outs,
        chain_roots: roots,
      },
    };
  });

  // Sort textActions by chain_sequence, then action_index to reflect narrative/trigger chain order
  const orderedTextActions = [...textActions].sort((a, b) => {
    if (a.order_meta.chain_sequence !== b.order_meta.chain_sequence) {
      return a.order_meta.chain_sequence - b.order_meta.chain_sequence;
    }
    return a.action_index - b.action_index;
  });

  const action11Count = textActions.filter((a) => a.action_type === 11).length;
  const action103Count = textActions.filter((a) => a.action_type === 103).length;

  return {
    Basic: basic,
    Triggers: triggers,
    Events: events,
    Tags: tags,
    Actions: actions,
    action_53_chains: {
      total_enable_edges: enableEdges.length,
      edges: enableEdges,
    },
    text_actions: textActions,
    text_actions_ordered: orderedTextActions,
    counts: {
      triggers: triggerOrder.length,
      events: Object.keys(events).length,
      tags: Object.keys(tags).length,
      actions_entries: Object.keys(actions).length,
      action_11: action11Count,
      action_103: action103Count,
      text_actions_total: textActions.length,
      action_53: enableEdges.length,
    },
  };
}

// --- Main Execution ---

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const mixes = MIX_PRECEDENCE.map((name) => openMixArchive(path.join(GAME_DIR, name)));
  try {
    const missions = discoverAlliedMissions(mixes);

    const summary = {
      generated_at: new Date().toISOString(),
      game_dir: GAME_DIR,
      mix_precedence: MIX_PRECEDENCE,
      total_missions: missions.length,
      missing_maps: [],
      totals: {
        act1: 0,
        act2: 0,
        specops: 0,
        epilogue: 0,
        coop: 0,
        triggers: 0,
        events: 0,
        tags: 0,
        action_11: 0,
        action_103: 0,
        text_actions_total: 0,
        action_53: 0,
        unique_csf_keys: 0,
      },
      missions: [],
    };

    const allUniqueCsfKeys = new Set();

    for (const mission of missions) {
      let mapText = null;
      let resolvedFrom = null;

      if (mission.source_type === 'mix') {
        for (const mx of mixes) {
          const buf = mx.read(mission.scenario);
          if (buf) {
            mapText = buf.toString('utf8');
            resolvedFrom = mx.name;
            break;
          }
        }
      } else {
        const fullPath = path.join(GAME_DIR, mission.relative_map_path);
        if (fs.existsSync(fullPath)) {
          mapText = fs.readFileSync(fullPath, 'utf8');
          resolvedFrom = mission.relative_map_path;
        }
      }

      if (!mapText) {
        summary.missing_maps.push({
          mission_id: mission.mission_id,
          scenario: mission.scenario,
        });
        continue;
      }

      const parsed = parseMapContent(mapText);
      const uniqueMissionCsfKeys = [...new Set(parsed.text_actions.map((a) => a.csf_key))];
      for (const k of uniqueMissionCsfKeys) allUniqueCsfKeys.add(k);

      const outDoc = {
        mission_id: mission.mission_id,
        category: mission.category,
        battle_key: mission.battle_key,
        act: mission.act,
        scenario: mission.scenario,
        resolved_from: resolvedFrom,
        client_meta: mission.client_meta,
        missionmo_meta: mission.missionmo_meta,
        counts: {
          ...parsed.counts,
          unique_csf_keys: uniqueMissionCsfKeys.length,
        },
        Basic: parsed.Basic,
        Triggers: parsed.Triggers,
        Events: parsed.Events,
        Tags: parsed.Tags,
        Actions: parsed.Actions,
        action_53_chains: parsed.action_53_chains,
        text_actions: parsed.text_actions,
        text_actions_ordered: parsed.text_actions_ordered,
      };

      const outFile = path.join(OUTPUT_DIR, `${mission.mission_id}.json`);
      fs.writeFileSync(outFile, JSON.stringify(outDoc, null, 2), 'utf8');

      summary.totals[mission.category]++;
      summary.totals.triggers += parsed.counts.triggers;
      summary.totals.events += parsed.counts.events;
      summary.totals.tags += parsed.counts.tags;
      summary.totals.action_11 += parsed.counts.action_11;
      summary.totals.action_103 += parsed.counts.action_103;
      summary.totals.text_actions_total += parsed.counts.text_actions_total;
      summary.totals.action_53 += parsed.counts.action_53;

      summary.missions.push({
        mission_id: mission.mission_id,
        category: mission.category,
        battle_key: mission.battle_key,
        scenario: mission.scenario,
        resolved_from: resolvedFrom,
        basic_name: parsed.Basic.Name || null,
        basic_brief: parsed.Basic.Brief || null,
        basic_player: parsed.Basic.Player || null,
        basic_theme: parsed.Basic.Theme || null,
        counts: outDoc.counts,
        output_file: `${mission.mission_id}.json`,
      });
    }

    summary.totals.unique_csf_keys = allUniqueCsfKeys.size;

    const summaryPath = path.join(OUTPUT_DIR, '_summary.json');
    fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2), 'utf8');

    console.log(JSON.stringify({
      total_missions: summary.total_missions,
      parsed_missions: summary.missions.length,
      missing_maps: summary.missing_maps.length,
      totals: summary.totals,
      output_dir: OUTPUT_DIR,
    }, null, 2));

    if (summary.missing_maps.length > 0 || summary.missions.length !== 43) {
      process.exitCode = 1;
    }
  } finally {
    for (const mx of mixes) mx.close();
  }
}

main();
