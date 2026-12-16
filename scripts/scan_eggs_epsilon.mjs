import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MO_GAME_DIR || 'D:\\Mental Omega';
const OUT_JSON = path.join(PROJECT_ROOT, 'sources', 'easter_eggs', 'epsilon_ep23_ep24_eggs.json');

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

function loadMixArchive(mixPath) {
  const buf = fs.readFileSync(mixPath);
  const flags = buf.readUInt32LE(0);
  if ((flags & 0x00020000) !== 0) {
    throw new Error(`Encrypted MIX not supported: ${mixPath}`);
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
    if (end <= buf.length) {
      entries.set(id, { start, end, size: fileSize });
    }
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

function loadCsfMap(files) {
  const map = new Map();
  for (const file of files) {
    const p = path.join(PROJECT_ROOT, 'sources', 'csf', file);
    if (!fs.existsSync(p)) continue;
    const data = JSON.parse(fs.readFileSync(p, 'utf8'));
    for (const [k, v] of Object.entries(data)) {
      map.set(k.toLowerCase(), { key: k, value: v });
    }
  }
  return map;
}

function lookupCsf(csfEn, csfZh, key) {
  if (!key) return { en: null, zh: null };
  const lk = key.toLowerCase();
  return {
    en: csfEn.get(lk)?.value ?? null,
    zh: csfZh.get(lk)?.value ?? null,
  };
}

function parseFullMapIni(text) {
  const clean = text.replace(/^\uFEFF/, '');
  const sections = new Map();
  let current = null;

  for (const rawLine of clean.split(/\r?\n/)) {
    const semi = rawLine.indexOf(';');
    const line = (semi === -1 ? rawLine : rawLine.slice(0, semi)).trim();
    if (!line) continue;
    if (line.startsWith('[') && line.endsWith(']')) {
      current = line.slice(1, -1).trim();
      if (!sections.has(current)) sections.set(current, []);
      continue;
    }
    if (!current) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    sections.get(current).push([line.slice(0, eq).trim(), line.slice(eq + 1).trim()]);
  }

  return sections;
}

function secToObj(entries) {
  const obj = {};
  if (!entries) return obj;
  for (const [k, v] of entries) {
    obj[k] = v;
  }
  return obj;
}

function parseMapStructured(text) {
  const sections = parseFullMapIni(text);

  const basic = secToObj(sections.get('Basic'));
  const specialFlags = secToObj(sections.get('SpecialFlags'));
  const lighting = secToObj(sections.get('Lighting'));

  // VariableNames: index=Name,InitialValue
  const variables = {};
  for (const [idx, v] of sections.get('VariableNames') || []) {
    const parts = v.split(',');
    const initVal = Number.parseInt(parts[parts.length - 1], 10) || 0;
    const name = parts.slice(0, -1).join(',');
    variables[idx] = { index: Number.parseInt(idx, 10), name, initialValue: initVal };
  }

  // Triggers
  const triggers = {};
  for (const [id, v] of sections.get('Triggers') || []) {
    const parts = v.split(',');
    const house = parts[0] ?? '';
    const linkedRaw = parts[1] ?? '<none>';
    const unknown = parts.length >= 8 ? parts[parts.length - 1] : '0';
    const hard = parts.length >= 7 ? parts[parts.length - 2] === '1' : true;
    const medium = parts.length >= 6 ? parts[parts.length - 3] === '1' : true;
    const easy = parts.length >= 5 ? parts[parts.length - 4] === '1' : true;
    const disabled = parts.length >= 4 ? parts[parts.length - 5] === '1' : false;
    const name = parts.length >= 8 ? parts.slice(2, parts.length - 5).join(',') : (parts[2] ?? '');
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

  // Events
  const events = {};
  for (const [triggerId, v] of sections.get('Events') || []) {
    const parts = v.split(',');
    const count = Number.parseInt(parts[0], 10) || 0;
    const items = [];
    let idx = 1;
    for (let i = 0; i < count && idx < parts.length; i++) {
      const type = Number.parseInt(parts[idx], 10);
      const paramFlag = Number.parseInt(parts[idx + 1], 10);
      const stride = paramFlag === 2 ? 4 : 3;
      if (idx + stride > parts.length) break;
      items.push({
        type,
        paramFlag,
        params: parts.slice(idx + 2, idx + stride),
      });
      idx += stride;
    }
    events[triggerId] = items;
  }

  // Tags
  const tags = {};
  const triggerToTags = new Map();
  for (const [id, v] of sections.get('Tags') || []) {
    const parts = v.split(',');
    const persistence = Number.parseInt(parts[0], 10);
    const triggerId = parts[parts.length - 1] ?? '';
    const name = parts.length >= 3 ? parts.slice(1, parts.length - 1).join(',') : '';
    tags[id] = { id, persistence: Number.isNaN(persistence) ? 0 : persistence, name, triggerId };
    if (!triggerToTags.has(triggerId)) triggerToTags.set(triggerId, []);
    triggerToTags.get(triggerId).push(id);
  }

  // Actions
  const actions = {};
  for (const [triggerId, v] of sections.get('Actions') || []) {
    const parts = v.split(',');
    const count = Number.parseInt(parts[0], 10) || 0;
    const items = [];
    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      items.push({
        index: i,
        type: Number.parseInt(parts[base], 10),
        param1: parts[base + 1],
        param2: parts[base + 2],
        params: parts.slice(base + 3, base + 7),
        waypoint: parts[base + 7],
      });
    }
    actions[triggerId] = items;
  }

  // Waypoints
  const waypoints = {};
  for (const [wp, coord] of sections.get('Waypoints') || []) {
    waypoints[wp] = coord;
  }

  // CellTags
  const cellTags = [];
  const tagToCells = new Map();
  for (const [cell, tagId] of sections.get('CellTags') || []) {
    cellTags.push({ cell, tagId });
    if (!tagToCells.has(tagId)) tagToCells.set(tagId, []);
    tagToCells.get(tagId).push(cell);
  }

  // Entities: Structures, Units, Infantry, Aircraft, Terrain
  const structures = (sections.get('Structures') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), tag: p[6] !== 'None' ? p[6] : null, raw: v };
  });
  const units = (sections.get('Units') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), tag: p[7] !== 'None' ? p[7] : null, raw: v };
  });
  const infantry = (sections.get('Infantry') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), tag: p[7] !== 'None' ? p[7] : null, raw: v };
  });
  const aircraft = (sections.get('Aircraft') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), tag: p[7] !== 'None' ? p[7] : null, raw: v };
  });
  const terrain = (sections.get('Terrain') || []).map(([cell, type]) => ({ cell, type }));

  // TaskForces, TeamTypes, ScriptTypes
  const taskForceIds = new Set((sections.get('TaskForces') || []).map(([, v]) => v));
  const teamTypeIds = new Set((sections.get('TeamTypes') || []).map(([, v]) => v));
  const scriptTypeIds = new Set((sections.get('ScriptTypes') || []).map(([, v]) => v));

  const taskForces = {};
  for (const id of taskForceIds) {
    taskForces[id] = secToObj(sections.get(id));
  }
  const teamTypes = {};
  for (const id of teamTypeIds) {
    teamTypes[id] = secToObj(sections.get(id));
  }
  const scriptTypes = {};
  for (const id of scriptTypeIds) {
    scriptTypes[id] = secToObj(sections.get(id));
  }

  // Standard non-rule sections
  const STANDARD_SECTIONS = new Set([
    'Basic', 'Map', 'Lighting', 'SpecialFlags', 'Ranking', 'Preview', 'PreviewPack',
    'IsoMapPack5', 'OverlayPack', 'OverlayDataPack', 'Terrain', 'Smudge',
    'Infantry', 'Units', 'Aircraft', 'Structures', 'Waypoints', 'CellTags',
    'Triggers', 'Events', 'Tags', 'Actions', 'TaskForces', 'TeamTypes', 'ScriptTypes',
    'AITriggerTypes', 'AITriggerTypesEnable', 'VariableNames', 'Houses', 'Countries',
    'Digest',
  ]);

  const localRuleSections = {};
  for (const [secName, entries] of sections.entries()) {
    if (STANDARD_SECTIONS.has(secName)) continue;
    if (secName.endsWith(' House')) continue;
    if (taskForceIds.has(secName) || teamTypeIds.has(secName) || scriptTypeIds.has(secName)) continue;
    localRuleSections[secName] = secToObj(entries);
  }

  return {
    basic,
    specialFlags,
    lighting,
    variables,
    triggers,
    events,
    tags,
    triggerToTags,
    actions,
    waypoints,
    cellTags,
    tagToCells,
    structures,
    units,
    infantry,
    aircraft,
    terrain,
    taskForces,
    teamTypes,
    scriptTypes,
    localRuleSections,
  };
}

function resolveTriggerAttachments(parsed, triggerId) {
  const attachedTags = parsed.triggerToTags.get(triggerId) || [];
  const cells = [];
  const entities = [];
  for (const tg of attachedTags) {
    for (const c of parsed.tagToCells.get(tg) || []) cells.push(c);
    for (const s of parsed.structures) if (s.tag === tg) entities.push({ kind: 'structure', ...s });
    for (const u of parsed.units) if (u.tag === tg) entities.push({ kind: 'unit', ...u });
    for (const i of parsed.infantry) if (i.tag === tg) entities.push({ kind: 'infantry', ...i });
    for (const a of parsed.aircraft) if (a.tag === tg) entities.push({ kind: 'aircraft', ...a });
  }
  return { attachedTags, cells, entities };
}

function summarizeTrigger(parsed, tid, csfEn, csfZh) {
  const t = parsed.triggers[tid];
  if (!t) return null;
  const ev = parsed.events[tid] || [];
  const ac = parsed.actions[tid] || [];
  const texts = [];
  const sounds = [];
  const crates = [];
  const teamSpawns = [];
  const varChanges = [];
  const timers = [];
  const themes = [];

  for (const a of ac) {
    if (a.type === 11 || a.type === 103) {
      const csf = lookupCsf(csfEn, csfZh, a.param2);
      texts.push({ actionType: a.type, mode: a.param1, csfKey: a.param2, en: csf.en, zh: csf.zh });
    } else if (a.type === 19) {
      sounds.push(a.param2);
    } else if (a.type === 20) {
      themes.push(a.param2);
    } else if (a.type === 108) {
      crates.push({ crateType: a.param2, waypoint: a.waypoint, coord: parsed.waypoints[a.waypoint] ?? null });
    } else if (a.type === 7 || a.type === 80 || a.type === 4) {
      const tt = parsed.teamTypes[a.param2];
      const tf = tt?.TaskForce ? parsed.taskForces[tt.TaskForce] : null;
      teamSpawns.push({ actionType: a.type, teamTypeId: a.param2, teamName: tt?.Name ?? null, waypoint: a.waypoint, taskForce: tf });
    } else if (a.type === 56 || a.type === 57) {
      const varIdx = a.param2;
      varChanges.push({ op: a.type === 56 ? 'set' : 'clear', varIndex: varIdx, varName: parsed.variables[varIdx]?.name ?? null });
    } else if (a.type === 23 || a.type === 24 || a.type === 27) {
      timers.push({ actionType: a.type, seconds: a.type === 27 ? Number(a.param2) : null });
    }
  }

  return {
    id: tid,
    name: t.name,
    house: t.house,
    disabled: t.disabled,
    difficulties: { easy: t.easy, medium: t.medium, hard: t.hard },
    events: ev,
    actions: ac,
    attachments: resolveTriggerAttachments(parsed, tid),
    texts,
    sounds,
    themes,
    crates,
    teamSpawns,
    varChanges,
    timers,
  };
}

function collectLocalRuleHighlights(parsed, baseRules) {
  const highlights = {
    addedTypes: {},
    modifiedUnitsOrBuildings: {},
    customWeaponsAndWarheads: {},
    customSuperWeapons: {},
    otherLocalSections: {},
  };
  for (const typeList of ['InfantryTypes', 'VehicleTypes', 'BuildingTypes', 'AircraftTypes', 'SuperWeaponTypes']) {
    if (parsed.localRuleSections[typeList]) {
      highlights.addedTypes[typeList] = Object.values(parsed.localRuleSections[typeList]);
    }
  }

  for (const [sec, obj] of Object.entries(parsed.localRuleSections)) {
    if (['InfantryTypes', 'VehicleTypes', 'BuildingTypes', 'AircraftTypes', 'SuperWeaponTypes'].includes(sec)) continue;
    const isBaseUnit = Boolean(
      baseRules.infantry?.[sec] || baseRules.vehicles?.[sec] || baseRules.aircraft?.[sec] || baseRules.buildings?.[sec]
    );
    if (isBaseUnit || obj.Primary || obj.Strength || obj.Locomotor || obj.FakeOf || obj.Convert?.Script) {
      highlights.modifiedUnitsOrBuildings[sec] = obj;
    } else if (/Special$/i.test(sec) || obj.Type || obj.SW || obj.Action) {
      highlights.customSuperWeapons[sec] = obj;
    } else if (/WH$/i.test(sec) || obj.Warhead || obj.Damage || obj.Projectile || obj.ROF) {
      highlights.customWeaponsAndWarheads[sec] = obj;
    } else {
      highlights.otherLocalSections[sec] = obj;
    }
  }
  return highlights;
}

function deepInspectSpecialMap(missionMeta, parsed, csfEn, csfZh, allCsfEn, allCsfZh, baseRules, csfPrefixRegex) {
  const allTriggerSummaries = {};
  for (const tid of Object.keys(parsed.triggers)) {
    allTriggerSummaries[tid] = summarizeTrigger(parsed, tid, csfEn, csfZh);
  }

  // Find unused CSF keys for this mission's prefix
  const usedKeys = new Set();
  for (const t of Object.values(allTriggerSummaries)) {
    for (const tx of t.texts) {
      if (tx.csfKey) usedKeys.add(tx.csfKey.toLowerCase());
    }
  }
  const unusedCsfLines = [];
  for (const [lk, entry] of allCsfEn.entries()) {
    if (csfPrefixRegex.test(lk) && !usedKeys.has(lk)) {
      unusedCsfLines.push({
        key: entry.key,
        en: entry.value,
        zh: allCsfZh.get(lk)?.value ?? null,
      });
    }
  }

  // Categorize interesting triggers
  const eggAndSecretTriggers = [];
  const coreDestroyedTriggers = [];
  const spawnCrateTriggers = [];
  const initiallyEnabledTextTriggers = [];
  const symbolicOrLoreTriggers = [];

  for (const ts of Object.values(allTriggerSummaries)) {
    if (ts.sounds.includes('CoreDestroyed')) {
      coreDestroyedTriggers.push(ts);
    }
    if (ts.crates.length > 0) {
      spawnCrateTriggers.push(ts);
    }
    if (!ts.disabled && ts.texts.length > 0) {
      initiallyEnabledTextTriggers.push(ts);
    }
    if (/egg|easter|secret|ex-|crate|statue|bolt|wormhole|gravity|nightmare|illusion|echo|no crate|no talent|single star|30 times|polar|speeder|never use|pe phase|pass_|qte|z_|c_w|s_win|panic|bad ending|salamander|the end enable|skip|debug|test|blink|log1/i.test(ts.name)) {
      eggAndSecretTriggers.push(ts);
    }
    if (/yuri|rahan|rahn|libra|proselyte|stalker|norio|siegfried|ending|talk|murderer|sister|clone|fear|truth|hivemind|tower|babel|omega|crimson|red|nightmare|dream|void/i.test(ts.name) ||
        ts.texts.some(tx => /yuri|rahn|libra|proselyte|stalker|norio|siegfried|sister|clone|fear|truth|hivemind|tower|babel|nightmare|dream|little-death|wormhole|gravity|polar bear|speeder|30|1 \+ 2/i.test(tx.en || ''))) {
      symbolicOrLoreTriggers.push(ts);
    }
  }

  return {
    missionId: missionMeta.missionId,
    mapFile: missionMeta.mapFile,
    sourceArchive: missionMeta.sourceArchive,
    basic: parsed.basic,
    specialFlags: parsed.specialFlags,
    lighting: parsed.lighting,
    variables: Object.values(parsed.variables),
    counts: {
      triggers: Object.keys(parsed.triggers).length,
      taskForces: Object.keys(parsed.taskForces).length,
      teamTypes: Object.keys(parsed.teamTypes).length,
      scriptTypes: Object.keys(parsed.scriptTypes).length,
      structures: parsed.structures.length,
      units: parsed.units.length,
      infantry: parsed.infantry.length,
      aircraft: parsed.aircraft.length,
      terrain: parsed.terrain.length,
      waypoints: Object.keys(parsed.waypoints).length,
      cellTags: parsed.cellTags.length,
    },
    coreDestroyedTriggers,
    spawnCrateTriggers,
    eggAndSecretTriggers,
    initiallyEnabledTextTriggers,
    symbolicOrLoreTriggers,
    unusedCsfLines,
    localRuleHighlights: collectLocalRuleHighlights(parsed, baseRules),
  };
}

function scanMapForEggs(missionMeta, parsed, csfEn, csfZh, allCsfEn, allCsfZh) {
  const coreDestroyedJingles = [];
  const spawnCrates = [];
  const keywordTriggers = [];
  const disabledOrOrphanTextTriggers = [];

  // Build reverse graph of Action 53 (Enable Trigger) to spot truly unreachable triggers
  const enabledByAction53 = new Set();
  for (const items of Object.values(parsed.actions)) {
    for (const a of items) {
      if (a.type === 53) enabledByAction53.add(a.param2);
    }
  }

  for (const tid of Object.keys(parsed.triggers)) {
    const ts = summarizeTrigger(parsed, tid, csfEn, csfZh);
    if (!ts) continue;

    if (ts.sounds.includes('CoreDestroyed')) {
      coreDestroyedJingles.push(ts);
    }
    if (ts.crates.length > 0) {
      spawnCrates.push(ts);
    }
    if (/egg|easter|secret|hidden|bonus|crate|bear|alligator|croc|mummy|pyramid|outhouse|billboard|spin|woolio|malver|rashidi|stalker|nightmare|illusion|echo|wormhole|gravity|ex-|statue|bust|kamaz|ufo|saucer|cow|chimp|monkey|lion|tiger|camel|joke|cameo|unused|debug|test|password|puzzle|qte|salamander|speeder|single star|never use|no crate|no talent|30 times|bad ending/i.test(ts.name) ||
        ts.texts.some(tx => /alligator|polar bear|woolio|kamaz|mummy|statue|1 \+ 2|wormhole|gravity|7 crates|7 words|speeder|unused|debug/i.test(tx.en || ''))) {
      keywordTriggers.push(ts);
    }
    if (ts.disabled && !enabledByAction53.has(tid) && ts.texts.length > 0) {
      disabledOrOrphanTextTriggers.push(ts);
    }
  }

  // Unusual / cameo preplaced units, infantry, structures
  const cameoEntityRegex = /MUMMY|BEAR|CROC|ALLIGATOR|COW|CHIMP|MONKEY|LION|TIGER|CAMEL|LUNR|UFO|SAUCER|DISK|OUTHOUSE|TOILET|BILLBOARD|STATUE|BUST|YURIB|CACRSS|CAHOLO|CAFTNK|CARCK|CALUNR|SPIN|WOOLIO|STALK|MALV|RASH|LIBR|RAHN|EINST|VOLK|TANYA|NORIO|SIEG|BORIS|MORAL|ROMAN|PREZ|CLON|CRAT|EGGG/i;
  const interestingEntities = [];
  for (const [kind, list] of [['structure', parsed.structures], ['unit', parsed.units], ['infantry', parsed.infantry], ['aircraft', parsed.aircraft]]) {
    for (const item of list) {
      if (cameoEntityRegex.test(item.type) || item.tag) {
        if (cameoEntityRegex.test(item.type) || (item.tag && parsed.tags[item.tag] && /egg|secret|hidden|crate|bear|alligator|mummy|statue|bust|kamaz|spin|outhouse|billboard|mine|tunnel|pyramid/i.test(parsed.tags[item.tag].name))) {
          interestingEntities.push({ kind, ...item, tagName: item.tag ? parsed.tags[item.tag]?.name : null });
        }
      }
    }
  }

  // Unused CSF keys matching missionId
  const mapKeyStem = missionMeta.missionId.toLowerCase().replace(/^coop-/, 'coop');
  const usedKeys = new Set();
  for (const items of Object.values(parsed.actions)) {
    for (const a of items) {
      if ((a.type === 11 || a.type === 103) && a.param2) {
        usedKeys.add(a.param2.toLowerCase());
      }
    }
  }
  const unusedCsfKeys = [];
  for (const [lk, entry] of allCsfEn.entries()) {
    if (lk.includes(mapKeyStem) && !/^brief:|^loadbrief:|^loadmsg:|^map:|^post:/i.test(lk) && !usedKeys.has(lk)) {
      unusedCsfKeys.push({
        key: entry.key,
        en: entry.value,
        zh: allCsfZh.get(lk)?.value ?? null,
      });
    }
  }

  const variablesMatchingEgg = Object.values(parsed.variables).filter(v =>
    /egg|secret|hidden|crate|bear|alligator|mummy|statue|bust|kamaz|spin|woolio|malver|rashidi|stalker|nightmare|illusion|echo|wormhole|gravity|ex|puzzle|code|pass|qte|star|speeder|never|30|test|debug/i.test(v.name)
  );

  return {
    missionId: missionMeta.missionId,
    category: missionMeta.category,
    act: missionMeta.act,
    order: missionMeta.order,
    mapFile: missionMeta.mapFile,
    sourceArchive: missionMeta.sourceArchive,
    basicName: parsed.basic.Name || null,
    description: missionMeta.description,
    counts: {
      triggers: Object.keys(parsed.triggers).length,
      coreDestroyedJingles: coreDestroyedJingles.length,
      spawnCrates: spawnCrates.length,
      keywordTriggers: keywordTriggers.length,
      disabledOrphanTextTriggers: disabledOrOrphanTextTriggers.length,
      unusedCsfKeys: unusedCsfKeys.length,
      localRuleSections: Object.keys(parsed.localRuleSections).length,
    },
    variablesMatchingEgg,
    coreDestroyedJingles,
    spawnCrates,
    keywordTriggers,
    disabledOrOrphanTextTriggers,
    interestingEntities,
    unusedCsfKeys,
    localRuleSectionNames: Object.keys(parsed.localRuleSections),
  };
}

function main() {
  const summaryPath = path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'epsilon', '_summary.json');
  const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8'));
  const missions = summary.missions;

  const mixes = MIX_PRECEDENCE.map((name) => loadMixArchive(path.join(GAME_DIR, name)));
  const csfEn = loadCsfMap(['en_ra2md.json', 'en_stringtable00.json', 'en_stringtable01.json']);
  const csfZh = loadCsfMap(['zh_ra2md.json', 'zh_stringtable09.json', 'zh_stringtable10.json', 'zh_stringtable11.json']);
  const baseRules = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json'), 'utf8'));

  const mentalMapsRaw = fs.readFileSync(path.join(GAME_DIR, 'INI', 'MentalOmegaMaps.ini'), 'utf8');
  const coopPathById = new Map();
  for (const line of mentalMapsRaw.split(/\r?\n/)) {
    const m = line.trim().match(/^(COOP-E\d+)\s*=\s*(.+)$/i);
    if (m) coopPathById.set(m[1].toUpperCase(), path.join(GAME_DIR, `${m[2].trim()}.map`));
  }

  const allMapsReport = [];
  const deepInspections = {};

  for (const m of missions) {
    let mapText = null;
    if (m.category === 'coop') {
      const loose = coopPathById.get(m.missionId);
      if (!loose || !fs.existsSync(loose)) {
        throw new Error(`Missing loose Co-Op map for ${m.missionId}: ${loose}`);
      }
      mapText = fs.readFileSync(loose, 'utf8');
    } else {
      const resolved = resolveFromMixes(mixes, m.mapFile);
      if (!resolved) {
        throw new Error(`Missing MIX map for ${m.missionId}: ${m.mapFile}`);
      }
      mapText = resolved.buffer.toString('utf8');
    }

    const parsed = parseMapStructured(mapText);
    const scanEntry = scanMapForEggs(m, parsed, csfEn, csfZh, csfEn, csfZh);
    allMapsReport.push(scanEntry);

    if (m.missionId === 'EREALITY') {
      deepInspections.EREALITY = deepInspectSpecialMap(m, parsed, csfEn, csfZh, csfEn, csfZh, baseRules, /ereality/);
    } else if (m.missionId === 'EMIGDAL') {
      deepInspections.EMIGDAL = deepInspectSpecialMap(m, parsed, csfEn, csfZh, csfEn, csfZh, baseRules, /babel/);
    } else if (m.missionId === 'EPSEND') {
      deepInspections.EPSEND = deepInspectSpecialMap(m, parsed, csfEn, csfZh, csfEn, csfZh, baseRules, /epsend/);
    }
  }

  const out = {
    generatedAt: new Date().toISOString(),
    gameDir: GAME_DIR,
    totalEpsilonMapsScanned: allMapsReport.length,
    totals: {
      coreDestroyedJingleTriggers: allMapsReport.reduce((s, r) => s + r.counts.coreDestroyedJingles, 0),
      spawnCrateTriggers: allMapsReport.reduce((s, r) => s + r.counts.spawnCrates, 0),
      keywordEggTriggers: allMapsReport.reduce((s, r) => s + r.counts.keywordTriggers, 0),
      disabledOrphanTextTriggers: allMapsReport.reduce((s, r) => s + r.counts.disabledOrphanTextTriggers, 0),
      unusedMissionCsfKeys: allMapsReport.reduce((s, r) => s + r.counts.unusedCsfKeys, 0),
    },
    deepInspections,
    all43EpsilonMaps: allMapsReport,
  };

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(out, null, 2) + '\n', 'utf8');

  console.log(JSON.stringify({
    totalEpsilonMapsScanned: out.totalEpsilonMapsScanned,
    totals: out.totals,
    mapsWithCoreDestroyed: allMapsReport.filter(r => r.counts.coreDestroyedJingles > 0).map(r => `${r.missionId}(${r.counts.coreDestroyedJingles})`),
    mapsWithKeywords: allMapsReport.filter(r => r.counts.keywordTriggers > 0).map(r => `${r.missionId}(${r.counts.keywordTriggers})`),
    erealityCounts: deepInspections.EREALITY.counts,
    emigdalCounts: deepInspections.EMIGDAL.counts,
    epsendCounts: deepInspections.EPSEND.counts,
  }, null, 2));
}

main();
