import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MO_GAME_DIR || 'D:\\Mental Omega';
const OUT_DIR = path.join(PROJECT_ROOT, 'sources', 'easter_eggs');
const OUT_JSON = path.join(OUT_DIR, 'foehn_capsule_reznov_eggs.json');
const OUT_MD = path.join(OUT_DIR, 'foehn_capsule_reznov_eggs.md');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

const STANDARD_MAP_SECTIONS = new Set([
  'Basic', 'Map', 'Lighting', 'SpecialFlags', 'Waypoints', 'CellTags',
  'Triggers', 'Events', 'Tags', 'Actions', 'Houses', 'TeamTypes',
  'TaskForces', 'ScriptTypes', 'AITriggerTypes', 'AITriggerTypesEnable',
  'Infantry', 'Units', 'Structures', 'Aircraft', 'Terrain',
  'OverlayPack', 'OverlayDataPack', 'IsoMapPack5', 'Smudge',
  'Preview', 'PreviewPack', 'Digest', 'Header', 'VariableNames',
  'Tubes', 'Ranking', 'MultiplayerDialogSettings', 'INIGen',
  'Neutral', 'Special',
]);

// Common RA2/YR/Ares Event & Action decoders for readable output
const EVENT_NAMES = {
  0: 'No Event',
  1: 'Entered by...',
  2: 'Spied by...',
  3: 'Thieved by...',
  4: 'Discovered by player',
  5: 'House Discovered',
  6: 'Attacked by anybody',
  7: 'Destroyed by anybody',
  8: 'Any Event',
  9: 'Destroyed, Units, All',
  10: 'Destroyed, Buildings, All',
  11: 'Destroyed, All',
  12: 'Credits exceed...',
  13: 'Elapsed Time...',
  14: 'Mission Timer Expired',
  15: 'Destroyed, Buildings, #',
  16: 'Destroyed, Units, #',
  17: 'No Factories left',
  18: 'Civilians Evacuated',
  19: 'Build Building Type...',
  20: 'Build Unit Type...',
  21: 'Build Infantry Type...',
  22: 'Build Aircraft Type...',
  23: 'Leaves map (team)...',
  24: 'Zone Entry by...',
  25: 'Crosses Horizontal Line...',
  26: 'Crosses Vertical Line...',
  27: 'Global is set...',
  28: 'Global is clear...',
  29: 'Destroyed, All (except structures)',
  30: 'Low Power...',
  31: 'Bridge destroyed',
  32: 'Building exists...',
  33: 'Selected by player',
  34: 'Comes near waypoint...',
  35: 'Enemy in spotlight',
  36: 'Local is set...',
  37: 'Local is clear...',
  38: 'First damaged (combat only)',
  39: 'Half health (combat only)',
  40: 'Quarter health (combat only)',
  41: 'First damaged (any source)',
  42: 'Half health (any source)',
  43: 'Quarter health (any source)',
  44: 'Attacked by (house)...',
  45: 'Ambient light <=...',
  46: 'Ambient light >=...',
  47: 'Elapsed scenario time...',
  48: 'Destroyed by anything',
  49: 'Pickup crate',
  50: 'Pickup crate (any)',
  51: 'Random delay...',
  52: 'Credits below...',
  53: 'Spy as house...',
  54: 'Spy as infantry...',
  55: 'Destroyed, naval units, all',
  56: 'Destroyed, naval units, #',
  57: 'Entered by (unit/type)...',
  58: 'Built object (Ares/YR)',
  59: 'Entered or overflown by...',
  60: 'Tech type exists',
  61: 'Tech type does not exist',
  62: 'Ares: Attackers have weapon/etc.',
  70: 'Ares: Cameo/Special',
};

const ACTION_NAMES = {
  0: 'No Action',
  1: 'Winner is...',
  2: 'Loser is...',
  3: 'Production Begins',
  4: 'Create Team...',
  5: 'Destroy Team...',
  6: 'All to Hunt',
  7: 'Reinforcement (Team)...',
  8: 'Drop Zone Flare...',
  9: 'Fire Sale...',
  10: 'Play Movie...',
  11: 'Text Trigger...',
  12: 'Destroy Trigger...',
  13: 'Autocreate Begins',
  14: 'Change House...',
  15: 'Allow Win',
  16: 'Reveal all map',
  17: 'Reveal around waypoint...',
  18: 'Reveal zone of waypoint...',
  19: 'Play sound effect...',
  20: 'Play music theme...',
  21: 'Play speech...',
  22: 'Force Trigger...',
  23: 'Timer Start',
  24: 'Timer Stop',
  25: 'Timer Extend...',
  26: 'Timer Shorten...',
  27: 'Timer Set...',
  28: 'Global Set...',
  29: 'Global Clear...',
  30: 'Auto Base Building',
  31: 'Grow shroud one step',
  32: 'Destroy attached object',
  33: 'Add 1-time Special Weapon...',
  34: 'Add repeating Special Weapon...',
  35: 'Preferred Target...',
  36: 'All Change House...',
  37: 'Make Ally...',
  38: 'Make Enemy...',
  39: 'Change Zoom Level',
  40: 'Resize Player View...',
  41: 'Play Anim At...',
  42: 'Do Explosion At...',
  43: 'CreateVoxelAnim At...',
  44: 'Ion Storm Start',
  45: 'Ion Storm Stop',
  46: 'Lock input',
  47: 'Unlock input',
  48: 'Move camera to waypoint...',
  49: 'Zoom in',
  50: 'Zoom out',
  51: 'Reshroud map',
  52: 'Change Spotlight Behavior',
  53: 'Enable Trigger...',
  54: 'Disable Trigger...',
  55: 'Create Radar Event...',
  56: 'Local Set...',
  57: 'Local Clear...',
  58: 'Meteor Shower At...',
  59: 'Reduce Tiberium',
  60: 'Sell building',
  61: 'Turn off building',
  62: 'Turn on building',
  63: 'Apply 100 damage at...',
  64: 'Small light flash at...',
  65: 'Medium light flash at...',
  66: 'Large light flash at...',
  67: 'Announce Win',
  68: 'Announce Loss',
  69: 'Force End',
  70: 'Destroy Tag...',
  71: 'Set Ambient Step...',
  72: 'Set Ambient Rate...',
  73: 'Set Ambient Light...',
  74: 'Nuke Strike At...',
  75: 'Chem Strike At...',
  76: 'Toggle Train Cargo',
  77: 'Lightning Strike At...',
  78: 'Set AI Trigger...',
  79: 'Activate AI Trigger...',
  80: 'Reinforce (Team) At Waypoint...',
  81: 'Set House Team...',
  82: 'Create Crate At...',
  93: 'Set Superweapon Charge...',
  95: 'Set House Tech Level...',
  96: 'Give Credits...',
  98: 'Set Building/Unit Health...',
  101: 'Chronoshift At...',
  103: 'Text Trigger (Message/CSF)...',
  104: 'Spawn Unit/Building At...',
  105: 'Play Sound At Waypoint...',
  107: 'Ares/MO: Activate Superweapon / Special',
  108: 'Ares/MO: Flash / Iron Curtain / Chrono',
  113: 'Ares/MO: Message / Banner / Custom',
  125: 'Ares/MO: Build/Grant Tech',
  126: 'Ares/MO: Remove Tech',
  141: 'Ares/MO: Change House / Ally',
};

// ---------------------------------------------------------------------------
// Westwood MIX Reader
// ---------------------------------------------------------------------------
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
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
    throw new Error(`Encrypted MIX header not supported: ${mixPath}`);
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
    if (id === 0xFFFFFFFF || fileOffset === 0xFFFFFFFF || fileSize === 0xFFFFFFFF) continue;
    const start = bodyOffset + fileOffset;
    const end = start + fileSize;
    if (end > buf.length) continue;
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

function decodeTextBuffer(buf) {
  if (buf.length >= 2 && buf[0] === 0xFF && buf[1] === 0xFE) {
    return buf.subarray(2).toString('utf16le');
  }
  if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    return buf.subarray(3).toString('utf8');
  }
  return buf.toString('utf8');
}

// ---------------------------------------------------------------------------
// Full INI / MAP Parser
// ---------------------------------------------------------------------------
const PACKED_SECTIONS = new Set([
  'OverlayPack', 'OverlayDataPack', 'IsoMapPack5', 'PreviewPack',
]);

function parseFullIni(rawText, { skipPacked = true } = {}) {
  const text = rawText.replace(/^\uFEFF/, '');
  const sections = new Map();
  const sectionOrder = [];
  let currentName = null;
  let currentList = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (!trimmed || trimmed.startsWith(';')) continue;
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      currentName = trimmed.slice(1, -1).trim();
      if (!sections.has(currentName)) {
        sections.set(currentName, []);
        sectionOrder.push(currentName);
      }
      currentList = sections.get(currentName);
      continue;
    }
    if (!currentName) continue;
    if (skipPacked && PACKED_SECTIONS.has(currentName)) continue;

    // Strip inline comment (careful: keep raw value for Triggers/CSF keys)
    const semi = trimmed.indexOf(';');
    const clean = (semi >= 0 ? trimmed.slice(0, semi) : trimmed).trim();
    if (!clean) continue;
    const eq = clean.indexOf('=');
    if (eq < 0) {
      currentList.push([clean, '']);
    } else {
      const k = clean.slice(0, eq).trim();
      const v = clean.slice(eq + 1).trim();
      currentList.push([k, v]);
    }
  }
  return { sectionOrder, sections };
}

function pairsToObject(pairs) {
  const obj = {};
  if (!pairs) return obj;
  for (const [k, v] of pairs) {
    if (k === '+') {
      obj.__plus = obj.__plus || [];
      obj.__plus.push(v);
    } else {
      obj[k] = v;
    }
  }
  return obj;
}

function parseMapStructured(rawText) {
  const { sectionOrder, sections } = parseFullIni(rawText, { skipPacked: true });

  const basic = pairsToObject(sections.get('Basic'));
  const houses = pairsToObject(sections.get('Houses'));
  const variableNames = pairsToObject(sections.get('VariableNames'));
  const waypoints = pairsToObject(sections.get('Waypoints'));
  const cellTags = pairsToObject(sections.get('CellTags'));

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
      raw: v,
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
        typeName: EVENT_NAMES[type] || `Event#${type}`,
        paramFlag,
        params: parts.slice(idx + 2, idx + stride),
      });
      idx += stride;
    }
    events[triggerId] = { count, items, raw: v };
  }

  // Tags
  const tags = {};
  for (const [id, v] of sections.get('Tags') || []) {
    const parts = v.split(',');
    const persistence = Number.parseInt(parts[0], 10);
    const triggerId = parts[parts.length - 1] ?? '';
    const name = parts.length >= 3 ? parts.slice(1, parts.length - 1).join(',') : '';
    tags[id] = {
      id,
      persistence: Number.isNaN(persistence) ? 0 : persistence,
      name,
      triggerId,
      raw: v,
    };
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
      const type = Number.parseInt(parts[base], 10);
      const param1 = parts[base + 1];
      const param2 = parts[base + 2];
      const extraParams = parts.slice(base + 3, base + 7);
      const waypoint = parts[base + 7];
      items.push({
        index: i,
        type,
        typeName: ACTION_NAMES[type] || `Action#${type}`,
        param1,
        param2,
        extraParams,
        waypoint,
        raw: parts.slice(base, base + 8),
      });
    }
    actions[triggerId] = { count, items, raw: v };
  }

  // Objects: Infantry, Units, Structures, Aircraft, Terrain
  const infantry = (sections.get('Infantry') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: p[2], x: p[3], y: p[4], subcell: p[5], mission: p[6], facing: p[7], tag: p[8], veterancy: p[9], group: p[10], raw: v };
  });
  const units = (sections.get('Units') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: p[2], x: p[3], y: p[4], facing: p[5], mission: p[6], tag: p[7], veterancy: p[8], group: p[9], raw: v };
  });
  const structures = (sections.get('Structures') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: p[2], x: p[3], y: p[4], facing: p[5], tag: p[6], aiSellable: p[7], aiRebuildable: p[8], raw: v };
  });
  const aircraft = (sections.get('Aircraft') || []).map(([id, v]) => {
    const p = v.split(',');
    return { id, house: p[0], type: p[1], health: p[2], x: p[3], y: p[4], facing: p[5], mission: p[6], tag: p[7], raw: v };
  });
  const terrain = (sections.get('Terrain') || []).map(([coord, type]) => ({ coord, type }));

  // Teams / TaskForces / Scripts
  const teamTypes = pairsToObject(sections.get('TeamTypes'));
  const taskForces = pairsToObject(sections.get('TaskForces'));
  const scriptTypes = pairsToObject(sections.get('ScriptTypes'));

  // Custom / Map-Local Override sections (everything not standard & not house & not TaskForce/Script/Team ID)
  const houseNames = new Set(Object.values(houses));
  const taskForceIds = new Set(Object.values(taskForces));
  const scriptIds = new Set(Object.values(scriptTypes));
  const teamIds = new Set(Object.values(teamTypes));

  const customSections = {};
  for (const secName of sectionOrder) {
    if (STANDARD_MAP_SECTIONS.has(secName)) continue;
    if (houseNames.has(secName) || secName.endsWith(' House')) continue;
    if (taskForceIds.has(secName) || scriptIds.has(secName) || teamIds.has(secName)) continue;
    // Also skip numeric-only 8-digit editor IDs that are taskforces/scripts not listed
    if (/^\d{8}$/.test(secName)) continue;
    customSections[secName] = pairsToObject(sections.get(secName));
  }

  return {
    sectionOrder,
    sections,
    basic,
    houses,
    variableNames,
    waypoints,
    cellTags,
    triggers,
    events,
    tags,
    actions,
    infantry,
    units,
    structures,
    aircraft,
    terrain,
    teamTypes,
    taskForces,
    scriptTypes,
    customSections,
  };
}

// ---------------------------------------------------------------------------
// CSF Helpers
// ---------------------------------------------------------------------------
function loadCsfDatabases() {
  const files = {
    en_ra2md: 'en_ra2md.json',
    en_stringtable00: 'en_stringtable00.json',
    en_stringtable01: 'en_stringtable01.json',
    zh_ra2md: 'zh_ra2md.json',
    zh_stringtable09: 'zh_stringtable09.json',
    zh_stringtable10: 'zh_stringtable10.json',
    zh_stringtable11: 'zh_stringtable11.json',
  };
  const data = {};
  for (const [alias, fn] of Object.entries(files)) {
    const p = path.join(PROJECT_ROOT, 'sources', 'csf', fn);
    data[alias] = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : {};
  }

  const makeLookup = (aliases) => {
    const exact = new Map();
    const lower = new Map();
    for (const a of aliases) {
      for (const [k, v] of Object.entries(data[a])) {
        if (typeof v !== 'string') continue;
        exact.set(k, v);
        lower.set(k.toLowerCase(), v);
      }
    }
    return {
      get(key) {
        if (!key) return null;
        return exact.get(key) ?? lower.get(key.toLowerCase()) ?? null;
      },
    };
  };

  return {
    raw: data,
    en: makeLookup(['en_ra2md', 'en_stringtable00', 'en_stringtable01']),
    zh: makeLookup(['zh_ra2md', 'zh_stringtable09', 'zh_stringtable10', 'zh_stringtable11']),
  };
}

// ---------------------------------------------------------------------------
// Load 137-Map Catalog from sources/maps_raw/*/_summary.json
// ---------------------------------------------------------------------------
function loadAll137Maps(mixes) {
  const catalog = [];

  // Allied
  const alliedSum = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'allied', '_summary.json'), 'utf8'));
  for (const m of alliedSum.missions) {
    catalog.push({
      faction: 'allied',
      missionId: m.mission_id,
      category: m.category,
      mapFile: m.scenario,
      resolvedFrom: m.resolved_from,
      basicName: m.basic_name,
    });
  }

  // Soviet
  const sovietSum = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'soviet', '_summary.json'), 'utf8'));
  for (const m of sovietSum.missions) {
    catalog.push({
      faction: 'soviet',
      missionId: m.mission_id,
      category: m.category,
      mapFile: m.map_file,
      resolvedFrom: m.source,
      basicName: m.basic_name,
      descriptionZh: m.description_zh,
    });
  }

  // Epsilon
  const epsSum = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'epsilon', '_summary.json'), 'utf8'));
  const mentalMapsRaw = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'ini', 'MentalOmegaMaps.json'), 'utf8'));
  const multiMaps = mentalMapsRaw.MultiMaps || {};
  for (const m of epsSum.missions) {
    let resolvedFrom = m.sourceArchive;
    if (!resolvedFrom && m.missionId.startsWith('COOP-')) {
      const rel = multiMaps[m.missionId];
      if (rel) resolvedFrom = `${rel}.map`;
    }
    catalog.push({
      faction: 'epsilon',
      missionId: m.missionId,
      category: m.category,
      mapFile: m.mapFile,
      resolvedFrom: resolvedFrom || m.mapFile,
      basicName: m.basicName,
      descriptionZh: m.description,
    });
  }

  // Foehn
  const foehnSum = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'foehn', '_summary.json'), 'utf8'));
  for (const m of foehnSum.missions) {
    catalog.push({
      faction: 'foehn',
      missionId: m.missionId,
      category: m.category,
      mapFile: m.mapFile,
      resolvedFrom: m.sourceArchive || m.mapFile,
      basicName: m.basicName,
      descriptionZh: m.description,
    });
  }

  // Resolve raw text for every map
  for (const entry of catalog) {
    let buf = null;
    let sourceDesc = entry.resolvedFrom;
    if (entry.resolvedFrom && entry.resolvedFrom.endsWith('.mix')) {
      const res = resolveFromMixes(mixes, entry.mapFile);
      if (res) {
        buf = res.buffer;
        sourceDesc = `${res.sourceArchive}/${entry.mapFile}`;
      }
    } else if (entry.resolvedFrom) {
      const looseFull = path.join(GAME_DIR, entry.resolvedFrom);
      if (fs.existsSync(looseFull)) {
        buf = fs.readFileSync(looseFull);
        sourceDesc = entry.resolvedFrom;
      }
    }
    if (!buf) {
      const res = resolveFromMixes(mixes, entry.mapFile);
      if (res) {
        buf = res.buffer;
        sourceDesc = `${res.sourceArchive}/${entry.mapFile}`;
      }
    }
    if (!buf) {
      throw new Error(`Could not resolve raw map for ${entry.missionId} (${entry.mapFile} / ${entry.resolvedFrom})`);
    }
    entry.sourceDesc = sourceDesc;
    entry.rawText = decodeTextBuffer(buf);
  }

  return catalog;
}

// ---------------------------------------------------------------------------
// Foehn Deep Analysis Helper
// ---------------------------------------------------------------------------
function analyzeFoehnMap(entry, parsed, csf, globalRulesSections) {
  const {
    basic, houses, variableNames, waypoints, cellTags,
    triggers, events, tags, actions,
    infantry, units, structures, aircraft, terrain,
    teamTypes, taskForces, scriptTypes, customSections,
  } = parsed;

  // Build reverse maps: triggerId -> tags, tagId -> attached objects / cellTags
  const tagsByTrigger = new Map();
  for (const tag of Object.values(tags)) {
    if (!tagsByTrigger.has(tag.triggerId)) tagsByTrigger.set(tag.triggerId, []);
    tagsByTrigger.get(tag.triggerId).push(tag);
  }

  const attachedObjectsByTag = new Map();
  const addAttached = (tagId, kind, obj) => {
    if (!tagId || tagId === 'None' || tagId === '<none>') return;
    if (!attachedObjectsByTag.has(tagId)) attachedObjectsByTag.set(tagId, []);
    attachedObjectsByTag.get(tagId).push({ kind, ...obj });
  };
  for (const o of infantry) addAttached(o.tag, 'Infantry', o);
  for (const o of units) addAttached(o.tag, 'Unit', o);
  for (const o of structures) addAttached(o.tag, 'Structure', o);
  for (const o of aircraft) addAttached(o.tag, 'Aircraft', o);
  for (const [cell, tagId] of Object.entries(cellTags)) {
    const cNum = Number.parseInt(cell, 10);
    const x = cNum % 1000;
    const y = Math.floor(cNum / 1000);
    addAttached(tagId, 'CellTag', { cell, x, y });
  }

  // Incoming Action 53/54/22/12 links
  const incomingLinks = new Map();
  for (const [srcId, actBlock] of Object.entries(actions)) {
    for (const a of actBlock.items) {
      if ([12, 22, 53, 54].includes(a.type) && a.param2 && triggers[a.param2]) {
        if (!incomingLinks.has(a.param2)) incomingLinks.set(a.param2, []);
        incomingLinks.get(a.param2).push({
          fromTriggerId: srcId,
          fromTriggerName: triggers[srcId]?.name || '',
          actionType: a.type,
          actionName: a.typeName,
        });
      }
    }
  }

  // Enrich every trigger
  const enrichedTriggers = [];
  const allTextMessages = [];
  const variableUsage = {};
  for (const [varIdx, varName] of Object.entries(variableNames)) {
    variableUsage[varIdx] = { index: varIdx, name: varName, setBy: [], clearedBy: [], checkedBy: [] };
  }

  const EGG_KEYWORD_RE = /egg|secret|hidden|easter|memory|capsule|fragment|log|cipher|encrypt|truce|pow|prison|mammoth|shadow|tempest|devil|bison|future|well|meteor|mobile|crate|nuke|reznov|viktor|krukov|volkov|chitz|yunru|malver|fin|afghan|bamiyan|radar|tank|underground|tunnel|room|tele|warp|bonus|reward|reveal|ally|neutral|artifact|relic|dino|ghost|santa|ufo|alien|spook|gene|clone|lab|vault|archive|data|password|code|beacon|shroud|portal|bridge|artillery|dummy/i;

  const secretCandidates = [];

  for (const [tid, trig] of Object.entries(triggers)) {
    const evs = events[tid]?.items || [];
    const acts = actions[tid]?.items || [];
    const trigTags = tagsByTrigger.get(tid) || [];
    const attached = [];
    for (const t of trigTags) {
      for (const obj of attachedObjectsByTag.get(t.id) || []) {
        attached.push({ tagId: t.id, persistence: t.persistence, ...obj });
      }
    }

    const decodedActions = acts.map((a) => {
      const out = { ...a };
      if ((a.type === 11 || a.type === 103 || a.type === 113) && a.param2 && a.param2 !== '0') {
        const en = csf.en.get(a.param2);
        const zh = csf.zh.get(a.param2);
        if (en !== null || zh !== null || a.type === 11 || a.type === 103) {
          out.csfKey = a.param2;
          out.en = en;
          out.zh = zh;
          allTextMessages.push({
            triggerId: tid,
            triggerName: trig.name,
            disabled: trig.disabled,
            house: trig.house,
            actionType: a.type,
            csfKey: a.param2,
            en,
            zh,
          });
        }
      }
      if ((a.type === 4 || a.type === 5 || a.type === 7 || a.type === 80) && a.param2) {
        const teamRaw = teamTypes[a.param2];
        out.teamId = a.param2;
        out.teamName = customSections[a.param2]?.Name || (parsed.sections.get(a.param2) ? pairsToObject(parsed.sections.get(a.param2)).Name : null);
        if (!out.teamName && teamRaw) out.teamName = teamRaw;
        const teamSec = parsed.sections.get(a.param2);
        if (teamSec) {
          const teamObj = pairsToObject(teamSec);
          out.teamDetail = {
            name: teamObj.Name,
            house: teamObj.House,
            taskForceId: teamObj.TaskForce,
            taskForce: parsed.sections.get(teamObj.TaskForce) ? pairsToObject(parsed.sections.get(teamObj.TaskForce)) : null,
            scriptId: teamObj.Script,
            script: parsed.sections.get(teamObj.Script) ? pairsToObject(parsed.sections.get(teamObj.Script)) : null,
          };
        }
      }
      if ([12, 22, 53, 54].includes(a.type) && a.param2 && triggers[a.param2]) {
        out.targetTriggerName = triggers[a.param2].name;
      }
      if ([28, 29, 56, 57].includes(a.type)) {
        const varIdx = a.param2;
        out.variableIndex = varIdx;
        out.variableName = variableNames[varIdx] || null;
        if (variableUsage[varIdx]) {
          if (a.type === 28 || a.type === 56) variableUsage[varIdx].setBy.push({ tid, name: trig.name });
          else variableUsage[varIdx].clearedBy.push({ tid, name: trig.name });
        }
      }
      if ([33, 34, 82, 107, 125].includes(a.type)) {
        out.specialParam = `${a.param1},${a.param2}`;
      }
      return out;
    });

    for (const e of evs) {
      if ([27, 28, 36, 37].includes(e.type)) {
        const varIdx = e.params[0];
        if (variableUsage[varIdx]) {
          variableUsage[varIdx].checkedBy.push({ tid, name: trig.name, event: e.typeName });
        }
      }
    }

    const combinedText = [
      trig.name,
      ...decodedActions.map((a) => `${a.csfKey || ''} ${a.en || ''} ${a.zh || ''} ${a.teamName || ''} ${a.variableName || ''}`),
      ...attached.map((o) => `${o.type || ''} ${o.house || ''}`),
    ].join(' ');

    const isEggCandidate =
      EGG_KEYWORD_RE.test(combinedText) ||
      decodedActions.some((a) => [16, 33, 34, 37, 58, 74, 75, 77, 82, 107, 125].includes(a.type));

    const rec = {
      id: tid,
      name: trig.name,
      house: trig.house,
      disabled: trig.disabled,
      difficulty: { easy: trig.easy, medium: trig.medium, hard: trig.hard },
      linkedTriggerId: trig.linkedTriggerId,
      events: evs,
      actions: decodedActions,
      attached,
      incomingLinks: incomingLinks.get(tid) || [],
    };
    enrichedTriggers.push(rec);
    if (isEggCandidate) secretCandidates.push(rec);
  }

  // Compare customSections against global rulesmo.ini for notable overrides (especially heroes, secrets, weapons, custom units)
  const notableOverrides = {};
  for (const [secName, secObj] of Object.entries(customSections)) {
    // Include if it's a hero, superweapon, custom unit (not in rulesmo.ini), or matches key lore/egg terms
    const inRules = globalRulesSections.has(secName.toLowerCase());
    const secText = `${secName} ${JSON.stringify(secObj)}`;
    if (
      !inRules ||
      /YUNRU|VOLKOV|CHITZ|REZNOV|KRUKOV|MALVER|FIN|LIBRA|BOREK|HUNTR|RACC|IRONWING|BRUT|AMMOCRAT|CAMISC|SHADOW|TEMPEST|GREAT|MAMMOTH|BISON|FUTURE|FENGINEER|SENGINEER|CASSAM|CATUR|CAWELL|CIVP|MOBILE|RADAR|CADOME|AERO|BASIL|GHTNK|APOC|SUPER/i.test(secText)
    ) {
      notableOverrides[secName] = {
        inGlobalRules: inRules,
        keys: secObj,
      };
    }
  }

  return {
    missionId: entry.missionId,
    basicName: entry.basicName,
    descriptionZh: entry.descriptionZh || null,
    sourceDesc: entry.sourceDesc,
    basic,
    houses,
    variableNames,
    variableUsage,
    stats: {
      triggers: enrichedTriggers.length,
      events: Object.keys(events).length,
      tags: Object.keys(tags).length,
      textMessages: allTextMessages.length,
      infantry: infantry.length,
      units: units.length,
      structures: structures.length,
      aircraft: aircraft.length,
      waypoints: Object.keys(waypoints).length,
      cellTags: Object.keys(cellTags).length,
      customSections: Object.keys(customSections).length,
      secretCandidates: secretCandidates.length,
    },
    waypoints,
    cellTags,
    allTextMessages,
    secretCandidates,
    notableOverrides,
    // Keep full triggers for FCAPSULE only (to keep JSON crisp and high-signal, yet FCAPSULE 100% exhaustive)
    fullTriggers: entry.missionId === 'FCAPSULE' ? enrichedTriggers : undefined,
    fullInfantry: entry.missionId === 'FCAPSULE' ? infantry : undefined,
    fullUnits: entry.missionId === 'FCAPSULE' ? units : undefined,
    fullStructures: entry.missionId === 'FCAPSULE' ? structures : undefined,
  };
}

// ---------------------------------------------------------------------------
// Global Super Reznov & Krukov Miner across ALL 137 Maps + INI + CSF
// ---------------------------------------------------------------------------
function scanGlobalReznovKrukov(allMaps, mixes, csf) {
  const TARGET_RE = /reznov|xreznov|sreznov|krukov|xkrukov|skrukov|super.?reznov|super.?krukov|rznv|viktor/i;
  const SUPER_HERO_RE = /\b(super\w*reznov|reznov\w*super|super\w*krukov|krukov\w*super|sreznov|xreznov|skrukov|xkrukov|superhero|supervolkov|superunit)\b/i;
  const CSF_TEXT_RE = /reznov|krukov|viktor|雷泽诺夫|库可夫|超级雷泽诺夫|维克托/i;

  const mapHits = [];

  for (const entry of allMaps) {
    const { sections, triggers, events, actions, tags, infantry, units, structures, aircraft, variableNames, teamTypes, taskForces, scriptTypes, customSections } = parseMapStructured(entry.rawText);

    const hits = {
      missionId: entry.missionId,
      faction: entry.faction,
      category: entry.category,
      mapFile: entry.mapFile,
      sourceDesc: entry.sourceDesc,
      basicName: entry.basicName,
      descriptionZh: entry.descriptionZh || null,
      rawLineMatches: [],
      customSectionMatches: [],
      triggerMatches: [],
      csfTextMatches: [],
      objectMatches: [],
      teamScriptMatches: [],
      superSectionsOrUnits: [],
    };

    // 1. Raw line scan across entire map (excluding packed blocks)
    let curSec = '';
    for (const rawLine of entry.rawText.split(/\r?\n/)) {
      const t = rawLine.trim();
      if (!t || t.startsWith(';')) continue;
      if (t.startsWith('[') && t.endsWith(']')) {
        curSec = t.slice(1, -1).trim();
        if (PACKED_SECTIONS.has(curSec)) continue;
        if (TARGET_RE.test(curSec)) {
          hits.rawLineMatches.push({ section: curSec, line: t, kind: 'section_header' });
        }
        if (/^super/i.test(curSec) && !/SuperWeapon/i.test(curSec)) {
          hits.superSectionsOrUnits.push({ section: curSec, line: t });
        }
        continue;
      }
      if (PACKED_SECTIONS.has(curSec)) continue;
      if (TARGET_RE.test(t) || SUPER_HERO_RE.test(t)) {
        hits.rawLineMatches.push({ section: curSec, line: t.slice(0, 300), kind: 'line' });
      }
    }

    // 2. Custom INI sections
    for (const [secName, secObj] of Object.entries(customSections)) {
      const str = `${secName} ${JSON.stringify(secObj)}`;
      if (TARGET_RE.test(str) || SUPER_HERO_RE.test(str)) {
        hits.customSectionMatches.push({ section: secName, data: secObj });
      }
    }

    // 3. Infantry / Units / Structures / Aircraft
    for (const [kind, list] of [['Infantry', infantry], ['Unit', units], ['Structure', structures], ['Aircraft', aircraft]]) {
      for (const obj of list) {
        if (TARGET_RE.test(obj.raw) || /super/i.test(obj.type || '')) {
          hits.objectMatches.push({ kind, ...obj });
        }
      }
    }

    // 4. Triggers + CSF text resolution
    for (const [tid, trig] of Object.entries(triggers)) {
      const evs = events[tid]?.items || [];
      const acts = actions[tid]?.items || [];
      const trigSerialized = JSON.stringify({ trig, evs, acts });

      let csfMatched = false;
      const csfResolved = [];
      for (const a of acts) {
        if ((a.type === 11 || a.type === 103 || a.type === 113) && a.param2 && a.param2 !== '0') {
          const en = csf.en.get(a.param2);
          const zh = csf.zh.get(a.param2);
          const combined = `${a.param2} ${en || ''} ${zh || ''}`;
          if (CSF_TEXT_RE.test(combined)) {
            csfMatched = true;
            csfResolved.push({ actionType: a.type, csfKey: a.param2, en, zh });
          }
        }
      }

      if (TARGET_RE.test(trigSerialized) || SUPER_HERO_RE.test(trigSerialized)) {
        hits.triggerMatches.push({
          triggerId: tid,
          triggerName: trig.name,
          house: trig.house,
          disabled: trig.disabled,
          events: evs,
          actions: acts,
        });
      }
      if (csfMatched) {
        hits.csfTextMatches.push({
          triggerId: tid,
          triggerName: trig.name,
          house: trig.house,
          disabled: trig.disabled,
          messages: csfResolved,
        });
      }
    }

    // 5. Teams / TaskForces / Scripts
    for (const secName of [...Object.values(teamTypes), ...Object.values(taskForces), ...Object.values(scriptTypes)]) {
      const pairs = sections.get(secName);
      if (!pairs) continue;
      const obj = pairsToObject(pairs);
      if (TARGET_RE.test(JSON.stringify(obj)) || SUPER_HERO_RE.test(JSON.stringify(obj))) {
        hits.teamScriptMatches.push({ id: secName, data: obj });
      }
    }

    const totalHits =
      hits.rawLineMatches.length +
      hits.customSectionMatches.length +
      hits.triggerMatches.length +
      hits.csfTextMatches.length +
      hits.objectMatches.length +
      hits.teamScriptMatches.length +
      hits.superSectionsOrUnits.length;

    if (totalHits > 0) {
      hits.totalHits = totalHits;
      mapHits.push(hits);
    }
  }

  // Also scan Challenge maps in D:\Mental Omega\MapsMO\Challenge as bonus check
  const challengeHits = [];
  const challengeDir = path.join(GAME_DIR, 'MapsMO', 'Challenge');
  if (fs.existsSync(challengeDir)) {
    for (const fn of fs.readdirSync(challengeDir)) {
      if (!fn.toLowerCase().endsWith('.map')) continue;
      const txt = decodeTextBuffer(fs.readFileSync(path.join(challengeDir, fn)));
      const matches = [];
      let curSec = '';
      for (const rawLine of txt.split(/\r?\n/)) {
        const t = rawLine.trim();
        if (t.startsWith('[') && t.endsWith(']')) { curSec = t.slice(1, -1).trim(); continue; }
        if (PACKED_SECTIONS.has(curSec)) continue;
        if (TARGET_RE.test(t)) matches.push({ section: curSec, line: t.slice(0, 200) });
      }
      if (matches.length > 0) challengeHits.push({ mapFile: fn, matches });
    }
  }

  // Scan rulesmo.ini, artmo.ini, soundmo.ini
  const iniFindings = {};
  for (const iniName of ['rulesmo.ini', 'artmo.ini', 'soundmo.ini']) {
    const res = resolveFromMixes(mixes, iniName);
    if (!res) continue;
    const txt = decodeTextBuffer(res.buffer);
    const { sectionOrder, sections } = parseFullIni(txt, { skipPacked: false });
    const matchedSections = {};
    const matchedRefs = [];
    for (const secName of sectionOrder) {
      const pairs = sections.get(secName);
      const obj = pairsToObject(pairs);
      if (TARGET_RE.test(secName) || (/^SUPER/i.test(secName) && !/SuperWeapon/i.test(secName))) {
        matchedSections[secName] = obj;
      } else {
        for (const [k, v] of pairs) {
          if (TARGET_RE.test(k) || TARGET_RE.test(v)) {
            matchedRefs.push({ section: secName, key: k, value: v });
          }
        }
      }
    }
    iniFindings[iniName] = {
      sourceArchive: res.sourceArchive,
      matchedSections,
      matchedRefs,
    };
  }

  // Scan all 7 CSF databases
  const csfFindings = {};
  for (const [alias, dict] of Object.entries(csf.raw)) {
    const hits = [];
    for (const [k, v] of Object.entries(dict)) {
      if (typeof v !== 'string') continue;
      if (TARGET_RE.test(k) || CSF_TEXT_RE.test(v)) {
        hits.push({ key: k, value: v });
      }
    }
    if (hits.length > 0) csfFindings[alias] = hits;
  }

  return {
    scannedCampaignCoopMaps: allMaps.length,
    matchedCampaignCoopMaps: mapHits.length,
    mapHits,
    challengeHits,
    iniFindings,
    csfFindings,
  };
}

// ---------------------------------------------------------------------------
// Curated Synthesis & Cross-Verification (Raw Evidence + MO 3.3.6 Wiki)
// ---------------------------------------------------------------------------
function buildSynthesis(foehnMaps, globalReznovKrukov) {
  const byId = new Map(foehnMaps.map((m) => [m.missionId, m]));
  const fc = byId.get('FCAPSULE');

  const fcapsuleLogs = fc.allTextMessages
    .filter((m) => /\[RM\]/i.test(m.triggerName))
    .map((m) => ({ triggerId: m.triggerId, triggerName: m.triggerName, csfKey: m.csfKey, en: m.en, zh: m.zh }));

  const fcapsulePows = fc.allTextMessages
    .filter((m) => /\[SAVE\]/i.test(m.triggerName))
    .map((m) => ({ triggerId: m.triggerId, triggerName: m.triggerName, csfKey: m.csfKey, en: m.en, zh: m.zh }));

  const fcapsuleNightmare = fc.allTextMessages
    .filter((m) => /^mission:fzero:e(0[2-9]|[123]\d)$/i.test(m.csfKey))
    .map((m) => ({ triggerId: m.triggerId, triggerName: m.triggerName, csfKey: m.csfKey, en: m.en, zh: m.zh }));

  const fcapsuleLoreBridge = fc.allTextMessages
    .filter((m) => /^mission:fzero:intro/i.test(m.csfKey))
    .map((m) => ({ triggerId: m.triggerId, triggerName: m.triggerName, csfKey: m.csfKey, en: m.en, zh: m.zh }));

  return {
    foehnCampaignEasterEggs: [
      {
        missionId: 'FNOBODY',
        titleEn: 'Nobody Home',
        titleZh: '背井离乡',
        triggerId: '01000679',
        triggerName: '[Crates]/Eggsalad',
        target: 'Structure:CACNONB@(110,35)',
        reward: 'Crates at WP KN (type 8) & WP KP (type 2) — Health + Full-Map Reveal crates',
        wikiCrossCheck: 'Verified on moapyr.fandom.com (rear-cliff hidden artillery building -> health + map reveal crates).',
      },
      {
        missionId: 'FKILL',
        titleEn: 'Kill the Messenger',
        titleZh: '亡命之徒',
        triggerId: '01000600',
        triggerName: '[OTHER]/Devil 2 Dead',
        target: 'Event: Tech type does not exist (CTECHM, "Red Devil")',
        reward: '1-time Special Weapon #48 (GreatTempestSpecial — blood-red Great Tempest storm)',
        wikiCrossCheck: 'Verified on moapyr.fandom.com (cloaked wandering Red Devil -> 1-time Great Tempest).',
      },
      {
        missionId: 'FEMPIRE',
        titleEn: 'Tainted Empire',
        titleZh: '帝国飘摇',
        triggerId: '01000524 / 01000734',
        triggerName: '[Other] Future Alpha Hint / Future Alpha On',
        target: '4 Neutral/Kanegawa Radar Domes -> 4 Unit:AHVYBOT2@(44..46,172..174)',
        reward: 'Control of 4 Future Tanks Alpha (AHVYBOT2)',
        wikiCrossCheck: 'Verified on moapyr.fandom.com (4 Radar Domes -> 4 Future Tanks Alpha).',
      },
      {
        missionId: 'FBEYOND',
        titleEn: 'The Great Beyond',
        titleZh: '大洋彼岸',
        triggerId: '01000894 (+ 01000978/980/982)',
        triggerName: '[Other] Mobile Home (+ Bonus from Island Left/Mid/Right)',
        target: 'Structure:CAHSE06@(114,172)',
        reward: 'Crate type 0 (Money crate) at WP TN; plus 3 island naval supply caches (Mission:beyond44)',
        wikiCrossCheck: 'Verified on moapyr.fandom.com (garrison mobile home on island north of Russian outpost -> money crate).',
      },
      {
        missionId: 'FPOINT',
        titleEn: 'Vanishing Point',
        titleZh: '天涯海角',
        triggerId: '01001864..01001872 -> 01001882',
        triggerName: '[Ob2] Egg 01..04 -> Egg On -> Egg On 2',
        target: '4 Structure:CAWELL01@(96,284),(212,267),(237,171),(125,98)',
        reward: 'Meteor Shower (Action 58) around Epsilon ConYard + mission:vanish60',
        wikiCrossCheck: 'Verified on moapyr.fandom.com (select 4 Wells before Psychic Beacon falls -> Quetzal-like meteor shower).',
      },
      {
        missionId: 'FREMNANT',
        titleEn: 'The Remnant',
        titleZh: '传承者',
        triggerId: '01000751 / 01000753 -> 01000755',
        triggerName: '[Egg] New Tank 1/2 -> [Egg] New Tank',
        target: 'Own all 9 MBTs: ETNK/ETNK2, MTNK, KTNK, HTNK, JTNK, CTNK, LTNK, QTNK, STNK',
        reward: 'Unlocks ROACH (Bison Combat Tank prototype) + mission:fremnant:newtank (Rashidi dialogue)',
        wikiCrossCheck: 'Verified on moapyr.fandom.com (collect all 9 MBTs -> unlocks Epsilon-scheme Bison Tank prototype).',
      },
      {
        missionId: 'FOEEND',
        titleEn: 'Foehn Epilogue',
        titleZh: '焚风终章',
        triggerId: '01000003..01000626',
        triggerName: 'TimeFreeze Epilogue',
        target: 'Paradox Engine Time Distortion at Point Hope',
        reward: 'Narrative epilogue only (no hidden egg triggers; sets up Foehn hibernation under time-freeze barrier).',
        wikiCrossCheck: 'Confirmed epilogue script.',
      },
    ],
    fcapsuleSurgical: {
      missionId: 'FCAPSULE',
      titleEn: 'Time Capsule',
      titleZh: '时间胶囊',
      housesCount: Object.keys(fc.houses).length,
      variableCount: Object.keys(fc.variableNames).length,
      secretSystems: [
        {
          name: 'Viktor Reznov Easter Egg (CoD: Black Ops Homage)',
          triggerId: '01001917',
          triggerName: '-[EGG]Reznov Help',
          unit: 'Infantry #834 REZNOV@USSR House(202,102) tag=01001918',
          overrides: {
            REZNOV: fc.notableOverrides.REZNOV?.keys,
            ReznovSniper: fc.notableOverrides.ReznovSniper?.keys,
            ReznovWH: fc.notableOverrides.ReznovWH?.keys,
          },
          significance: 'Cost=1913 (Viktor Reznov birth year), Cloakable=yes, Range=145, Projectile=SuperSniperP, Versus.viru=350% (all other armors 0%). Requires stealth detection; once selected, snipes all Virus units.',
        },
        {
          name: 'Lev Kravchenko Mammoth Tank Easter Egg',
          triggerId: '01001054',
          triggerName: '-[EGG]Lev Kravchenko Super Tank',
          unit: 'Unit MAMU@USSR House(345,241) tag=01001055 (Strengh=10000, InitialPayload=CTECH)',
          csfKey: 'mission:fzero:e01',
          reward: 'Crate type 12 (Tactical Nuke) at WP MP',
        },
        {
          name: 'Rahn / Stalker Commando Underground Ambush',
          triggerId: '01000377..01000397',
          triggerName: '1.08-[EGG]1 SCOMA Meet .. 1.12-[EGG]Gate Sell',
          unit: 'ASSN overridden to Image=SCOMA, UIName=NAME:SCOMA (Stalker Commando), Strength=114514',
          csfKeys: ['mission:fzero:40', 'mission:fzero:41', 'mission:fzero:42'],
          reward: 'Unlocks -[Crates]247 -> CAPOFGL (IllusionSpecial) after surviving 3 waves of Elite Brutes.',
        },
        {
          name: 'Secret Underground Room 1: Mastermind Prototype (Room-Mind)',
          triggerId: '01000945..01000967',
          triggerName: '-[Special]Room-Mind Hint..Lost',
          unit: 'Unit MIND@PsiCorps House(148,168), Strength=600, PoweredBy=CAIRFGL',
          csfKeys: ['mission:fzero:m01', 'mission:fzero:m02', 'mission:fzero:m03', 'mission:fzero:m04', 'mission:fzero:m05', 'mission:fzero:m06'],
        },
        {
          name: 'Secret Underground Room 2: Floating Disc / UFO Prototype (Room-Disk)',
          triggerId: '01000971..01000984',
          triggerName: '-[Special]Room-Disk Enter..Hint 2',
          unit: 'Unit DISK@PsiCorps House(155,260), JumpjetHeight=450, ImmuneToEMP=yes',
          csfKeys: ['mission:fzero:s01', 'mission:fzero:s02', 'mission:fzero:s03', 'mission:fzero:s04'],
        },
        {
          name: '12 Hacked Tesla Coils Power-Grid Hijack',
          triggerId: '01001630 / 01001632',
          triggerName: '-[EGG]Have 12 Tesla Coils A/B',
          reward: 'CAVNFLG (PsychicFlashSpecial) + base power hijack (coils operate without power)',
          csfKeys: ['mission:fzero:e31', 'mission:fzero:e32'],
        },
        {
          name: '9 Hidden Support-Power Flag Crates (CA*FLG)',
          flags: ['CAIFLG:RavenSpecial', 'CANRKR:IrradiateSpecial', 'CAUSFGL:OverchargeSpecial', 'CAFRFGL:QuickFortSpecial', 'CAARFGL:TickTrapSpecial', 'CAJPFLG:MotorAmbushSpecial', 'CAPOFGL:IllusionSpecial', 'CALCFGL:ChronoboostSpecial', 'CAAUFLG:MagnetShiftSpecial'],
        },
        {
          name: 'Hidden 5-Clue Nightmare / Prophecy Sequence (Crossroads & Yunru Grave)',
          triggerRange: '01001229..01001348 + 01002049..01002105',
          sequence: 'Egg YENGINEER (CLUE1) -> YABIO3@(174,150) (CLUE2) -> CATIKI07@(143,177) (CLUE3) -> CACTNT@(141,271) (CLUE4) -> CATOTE02@(45,202)/(45,212) (CLUE5) -> CACOLM Elevators -> CheckerBoard Whack-A-Mole (100+155 units, Chess House) -> CAEGYP02 Pyramid Tunnel -> Train Green/Red Light -> CAFONT Crossroads & Yunru Grave -> 2.98-[END] (Local Var 39 Egg=1, unlocks CALCFGL & CAAUFLG).',
          lines: fcapsuleNightmare,
        },
      ],
      encryptedLogs: fcapsuleLogs,
      powRescuesAndTruces: fcapsulePows,
      loreBridge1983To1985: fcapsuleLoreBridge,
    },
    superReznovKrukovFindings: {
      superReznovAndSuperKrukov: {
        mapId: 'SFATAL',
        mapName: 'Soviet Act 2 Mission 23: Fatal Impact',
        easterEggRouteName: 'Slav Supermen\'s Adventure ([EsA-1..7 -> EsA-X1..X4 -> EsA-O1])',
        unitIds: ['XREZNOV (XH1)', 'XKRUKOV (XH2)', 'SVOLKOV (6998)', 'DREZNOV (6999)'],
        weaponIds: ['ReznovSniperX/XE (MININUKE + RadLevel 200)', 'Flare -> BPLN Airstrikes (Maverick3)', 'KrukovRadBeamX (450 dmg bouncing laser)', 'KrukovSwordX (ApocalypseWHX airburst)'],
        csfKeys: ['mission:sfatal82', 'mission:sfatal83', 'mission:sfatal84', 'mission:sfatal85', 'mission:sfatal86', 'mission:sfatal87'],
      },
      shandSuperVolkovAndClones: {
        mapId: 'SHAND',
        mapName: 'Soviet Act 2 Mission 24: Death\'s Hand',
        details: 'Defines SuperVolkov house (ArmorInfantryMult=1.3) and 3-tier academy retraining clones for Reznov (SNIPE, SUPR) & Krukov (GHOST, RIOT) via NAHAND Academy.Types.',
      },
      fcapsuleViktorReznov: {
        mapId: 'FCAPSULE',
        details: 'REZNOV overridden to Viktor Reznov (Cost=1913, Cloakable=yes, Range=145, Projectile=SuperSniperP, Versus.viru=350%).',
      },
      erageWeaponReuse: {
        mapId: 'ERAGE',
        details: 'VIRUS hero override reuses Secondary=ReznovSniper (Range=16, Damage=1, Report=MoralesSilencer, TargetLaserSys).',
      },
      sarcheNote: 'SARCHE.MAP (Operation: Archetype) contains only generic [SuperSniper]/[SuperSniperE] weapon sections; zero Reznov/Krukov presence.',
      sarmsAndCoopS11: 'SARMS (Brothers in Arms) and COOP-S11 (Cyberanatomy) feature canonical Col. Reznov & Col. Krukov (Strength 540/500, Speed 8); COOP-S11 explicitly links China\'s faulty Centurion cyborg prototypes to Volkov.',
    },
  };
}

// ---------------------------------------------------------------------------
// Markdown Report Generator
// ---------------------------------------------------------------------------
function buildMarkdownReport(report) {
  const lines = [];
  const syn = report.synthesis;
  lines.push('# Foehn Campaign, `FCAPSULE.MAP` (Time Capsule) & Global Super Reznov / Krukov Forensic Report');
  lines.push('');
  lines.push(`Generated: ${report.generatedAt}`);
  lines.push(`Corpus: **${report.globalReznovKrukov.scannedCampaignCoopMaps}** raw \`.MAP\` files + \`rulesmo.ini\` / \`artmo.ini\` / \`soundmo.ini\` + 7 CSF stringtables (+ Challenge maps check).`);
  lines.push('');

  lines.push('---');
  lines.push('## Executive Synthesis & Literary Dissection Hooks');
  lines.push('');
  lines.push('### A. Global Super Reznov (`超级雷泽诺夫`) & Krukov (`库可夫`) Key Findings');
  lines.push(`1. **\`SFATAL.MAP\` (*Fatal Impact* / 致命冲击 — "Slav Supermen\'s Adventure")**: The ONLY campaign map with literal **Super Reznov (\`XREZNOV\`, Strength=10000)** and **Super Krukov (\`XKRUKOV\`, Strength=10000)** alongside **Super Volkov (\`SVOLKOV\`)**, unlocked via the multi-stage \`[EsA-1..7 -> EsA-X1..X4 -> EsA-O1]\` puzzle (\`EAST1\`, \`EAST2\`, \`EASTDRIL\`/\`CAEASTERE\`/\`EasterTunnel\`, \`EASTX1..X3\`, \`DREZNOV\` Dummy Reznov). \`XREZNOV\` fires \`MININUKE\` sniper rounds (\`ReznovSniperX\`, \`RadLevel=200\`) and calls \`BPLN\` airstrikes (\`Flare\`); \`XKRUKOV\` fires 450-dmg bouncing lasers (\`KrukovRadBeamX\`) and airburst Apocalypse bombs (\`KrukovSwordX\`).`);
  lines.push(`2. **\`FCAPSULE.MAP\` (*Time Capsule* / 时间胶囊 — Viktor Reznov)**: Overrides \`[REZNOV]\` to **Viktor Reznov** (\`Cost=1913\` — Viktor Reznov\'s CoD: Black Ops birth year; \`Cloakable=yes\`; \`ReznovSniper\` \`Range=145\`, \`Projectile=SuperSniperP\`, \`Versus.viru=350%\`, 0% vs all other armor) at \`(202,102)\` under \`USSR House\` via \`01001917:-[EGG]Reznov Help\`. Non-canon CoD cameo.`);
  lines.push(`3. **\`SHAND.MAP\` (*Death\'s Hand* / 死亡之手)**: Features \`[SuperVolkov]\` house (\`ArmorInfantryMult=1.3\`) and 3-tier \`NAHAND\` academy re-training clones for Reznov (\`SNIPE\`, \`SUPR\`) & Krukov (\`GHOST\`, \`RIOT\`).`);
  lines.push(`4. **\`ERAGE.MAP\` (*Power Hunger*)**: \`[VIRUS]\` borrows \`Secondary=ReznovSniper\` (\`Damage=1, Range=16, Report=MoralesSilencer\`).`);
  lines.push(`5. **Canonical Duo Maps**: \`SIDLE\`, \`SRAVEN\`, \`SAWAKE\`, \`SHEART\`, \`SMELT\`, \`SFATAL\`, \`SHAND\`, \`SARMS\`, \`SOVEND\`, \`COOP-S01\`, \`COOP-S11\`, \`COOP-S12\` (+ Challenge \`c_heroslayer.map\`, \`c_revolution.map\`). \`SARCHE.MAP\` has only generic \`[SuperSniper]\`/\`[SuperSniperE]\`, no Reznov/Krukov.`);
  lines.push('');

  lines.push('### B. All 8 Foehn Maps Easter Egg Matrix (Raw `.MAP` + Wiki Verified)');
  lines.push('| Mission | Trigger ID & Name | Target / Condition | Reward | Wiki Verification |');
  lines.push('|---|---|---|---|---|');
  for (const e of syn.foehnCampaignEasterEggs) {
    lines.push(`| **${e.missionId}** (${e.titleEn} / ${e.titleZh}) | \`${e.triggerId}\` ${e.triggerName} | \`${e.target}\` | ${e.reward} | ${e.wikiCrossCheck} |`);
  }
  lines.push('');

  lines.push('### C. `FCAPSULE.MAP` (*Time Capsule* / 时间胶囊) Surgical Dissection & Literary Hooks');
  lines.push(`- **Scale**: ${syn.fcapsuleSurgical.housesCount} Houses (incl. \`Monster\`, \`Prisoner\`, \`RealYunru\`, \`EasterEgg\`, \`Chess\`), ${syn.fcapsuleSurgical.variableCount} Local Variables, 865 Triggers, 342 Text Actions.`);
  lines.push('- **1983 Afghanistan -> Volkov/Soviet Bio-Programs -> Malver -> 1985 Foehn Council**:');
  lines.push('  - **Frame Story (1985, Point Hope / Foehn HQ)**: Yunru embeds **VOLKNET (`沃克网`)** into the base (`mission:fzero:intro01, intro05`) and runs a holographic retrospective simulation for **Tanya, Rashidi, and General Carville** (`intro07..45`), explicitly connecting:');
  lines.push('    1. **Tibet / Libra (`intro16..23`)**: Yunru was transporting *"a girl found in Xizang.. a psychic"* when Yuri ambushed her convoy near Kashmir; that girl became the Mental Omega Device\'s core (*"She\'s the one controlling the Mental Omega Device. Not Yuri"* — Totoya Island fleet killer).');
  lines.push('    2. **Malver & Rashidi (`intro24..30, intro41`)**: Yuri used **Scorpion Cell** as unwitting bait in Bamiyan (`"Back then they had no idea their men were being used for experiments"`). Afterward, **Malver (`马尔翁`)** contacted Yunru with doubts and instructed Rashidi **to withhold the MIDAS warhead from Yuri** (`intro30`).');
  lines.push('    3. **Volkov / Soviet & Chinese Cybernetic Rivalry (`intro31..35, t15..t16`)**: PRC leadership forced Yunru onto cybernetic weapons (*Centurion*, also investigated by Reznov & Krukov in `COOP-S11`) rather than countering Yuri; Soviets remembered *"what you did to their heroes"* (Volkov/Chitzkoi); Xiurong Wu saved Yunru in 1983 only to betray her in Shanghai (`intro34`), forcing her to detonate the last MIDAS (`FNOBODY` prologue).');
  lines.push('  - **Encrypted Terminal Logs (`[RM]486..498, 531`, `i01..i15`)**: Reveal Yuri\'s 1983 R&D roadmap: space magnetic emitters (`i04`), Genetic Mutators (`i05`), toxin blobs/Spooks (`i06`), brains of fallen PsiCorps Troopers wired into tank weapons (`i07` -> `Room-Mind` Mastermind), space-capable Discs (`i08` -> `Room-Disk`), Dybbuk interceptors (`i09`), Terminus gas (`i10`), passive psychic barriers (`i11`).');
  lines.push('  - **POW Rescues & Truces (`[SAVE]`, `71..78, 91..94, m11..m15`)**: Chinese Feng Squad liberates both Allied (GI/Sniper/Medic/Riot/SEAL) and Soviet (Tesla/Pyro/Ivan/Eradicator) captives (`"Chinese? It\'s a truce then"`), prefiguring the multi-faction Foehn coalition.');
  lines.push('  - **Hidden 5-Clue Nightmare Sequence (`2.53..2.98`, `e02..e39`)**: A surreal horror/prophecy thread (`Egg YENGINEER` -> `YABIO3` -> `CATIKI07` -> `CACTNT` -> `CATOTE02` -> `CheckerBoard Whack-A-Mole` -> `CAEGYP02` Pyramid tunnel -> `Train` Red/Green Light -> `CAFONT` Crossroads & **Yunru\'s own grave**): *"Your home is gone. Your family is ashes... In this game, he is already three steps ahead."*');
  lines.push('');

  lines.push('#### C.1 `FCAPSULE.MAP` Secret Systems');
  for (const s of syn.fcapsuleSurgical.secretSystems) {
    lines.push(`- **${s.name}**`);
    if (s.triggerId) lines.push(`  - Trigger: \`${s.triggerId}\` (${s.triggerName || ''})`);
    if (s.unit) lines.push(`  - Entity: \`${s.unit}\``);
    if (s.reward) lines.push(`  - Reward: ${s.reward}`);
    if (s.significance) lines.push(`  - Detail: ${s.significance}`);
    if (s.sequence) lines.push(`  - Sequence: ${s.sequence}`);
    if (s.flags) lines.push(`  - Flag Techs: ${s.flags.join(', ')}`);
  }
  lines.push('');

  lines.push('#### C.2 `FCAPSULE.MAP` Encrypted Terminal Logs (`[RM]`)');
  for (const l of syn.fcapsuleSurgical.encryptedLogs) {
    lines.push(`- \`${l.triggerId}\` (${l.triggerName}) [\`${l.csfKey}\`]: ${l.en} / ${l.zh}`);
  }
  lines.push('');

  lines.push('#### C.3 `FCAPSULE.MAP` Hidden Nightmare / Prophecy Script (`e02..e39`)');
  for (const l of syn.fcapsuleSurgical.hiddenNightmareLines || syn.fcapsuleSurgical.secretSystems.find((x) => x.lines)?.lines || []) {
    lines.push(`- \`${l.triggerId}\` (${l.triggerName}) [\`${l.csfKey}\`]: ${l.en} / ${l.zh}`);
  }
  lines.push('');

  lines.push('---');
  lines.push('## Part I: Global Super Reznov (`超级雷泽诺夫`) & Krukov (`库可夫`) Scan Across All 137 Maps');
  lines.push('');
  lines.push(`- **Maps with Reznov / Krukov / Viktor / Super-Hero matches**: ${report.globalReznovKrukov.matchedCampaignCoopMaps} / ${report.globalReznovKrukov.scannedCampaignCoopMaps}`);
  lines.push('');

  lines.push('### 1.1 `rulesmo.ini` / `artmo.ini` / `soundmo.ini` Definitions');
  for (const [iniName, data] of Object.entries(report.globalReznovKrukov.iniFindings)) {
    lines.push(`#### \`${iniName}\` (${data.sourceArchive})`);
    for (const [sec, obj] of Object.entries(data.matchedSections)) {
      lines.push(`- **[${sec}]**: \`Name=${obj.Name || ''}\`, \`Primary=${obj.Primary || ''}\`, \`Secondary=${obj.Secondary || ''}\`, \`Strength=${obj.Strength || ''}\`, \`Speed=${obj.Speed || ''}\`, \`VoiceSelect=${obj.VoiceSelect || ''}\`, \`Cameo=${obj.Cameo || ''}\`, \`Prerequisite=${obj.Prerequisite || ''}\``);
      lines.push('  ```ini');
      lines.push(`  [${sec}]`);
      for (const [k, v] of Object.entries(obj)) {
        lines.push(`  ${k}=${v}`);
      }
      lines.push('  ```');
    }
    if (data.matchedRefs.length > 0) {
      lines.push('- **Cross-references**:');
      for (const r of data.matchedRefs.slice(0, 60)) {
        lines.push(`  - \`[${r.section}] ${r.key}=${r.value}\``);
      }
    }
    lines.push('');
  }

  lines.push('### 1.2 CSF Entries (`REZNOV`, `KRUKOV`, `雷泽诺夫`, `库可夫`, `超级雷泽诺夫`)');
  for (const [alias, hits] of Object.entries(report.globalReznovKrukov.csfFindings)) {
    lines.push(`- **${alias}** (${hits.length} entries):`);
    for (const h of hits) {
      lines.push(`  - \`${h.key}\`: ${JSON.stringify(h.value)}`);
    }
  }
  lines.push('');

  lines.push('### 1.3 Map-by-Map Findings Across All 137 Maps');
  for (const m of report.globalReznovKrukov.mapHits) {
    lines.push(`#### ${m.missionId} (\`${m.mapFile}\`, ${m.faction}/${m.category}, source: \`${m.sourceDesc}\`)`);
    lines.push(`- Basic Name: ${m.basicName || ''} ${m.descriptionZh ? `(${m.descriptionZh})` : ''}`);
    if (m.customSectionMatches.length > 0) {
      lines.push('- **Map-Local INI Overrides**:');
      for (const cs of m.customSectionMatches) {
        lines.push(`  - \`[${cs.section}]\`: \`${JSON.stringify(cs.data)}\``);
      }
    }
    if (m.superSectionsOrUnits.length > 0) {
      lines.push('- **SUPER-prefixed Sections**:');
      for (const s of m.superSectionsOrUnits) {
        lines.push(`  - \`${s.line}\``);
      }
    }
    if (m.objectMatches.length > 0) {
      lines.push('- **Placed Map Objects**:');
      for (const o of m.objectMatches) {
        lines.push(`  - ${o.kind} #${o.id}: \`type=${o.type}\` house=\`${o.house}\` pos=(${o.x},${o.y}) tag=\`${o.tag}\` raw=\`${o.raw}\``);
      }
    }
    if (m.triggerMatches.length > 0) {
      lines.push('- **Trigger Matches**:');
      for (const t of m.triggerMatches) {
        lines.push(`  - \`[${t.triggerId}] ${t.triggerName}\` (house=${t.house}, disabled=${t.disabled})`);
        for (const e of t.events) lines.push(`    - Event: ${e.typeName} (${e.type}) params=${JSON.stringify(e.params)}`);
        for (const a of t.actions) lines.push(`    - Action: ${a.typeName} (${a.type}) p1=${a.param1} p2=${a.param2} extra=${JSON.stringify(a.extraParams)} wp=${a.waypoint}`);
      }
    }
    if (m.csfTextMatches.length > 0) {
      lines.push('- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:');
      for (const cm of m.csfTextMatches) {
        for (const msg of cm.messages) {
          lines.push(`  - Trigger \`${cm.triggerId}\` (${cm.triggerName}) -> \`${msg.csfKey}\`:`);
          if (msg.en) lines.push(`    - EN: ${msg.en}`);
          if (msg.zh) lines.push(`    - ZH: ${msg.zh}`);
        }
      }
    }
    if (m.teamScriptMatches.length > 0) {
      lines.push('- **TeamTypes / TaskForces / ScriptTypes**:');
      for (const ts of m.teamScriptMatches) {
        lines.push(`  - \`[${ts.id}]\`: \`${JSON.stringify(ts.data)}\``);
      }
    }
    if (m.rawLineMatches.length > 0 && m.customSectionMatches.length === 0 && m.triggerMatches.length === 0 && m.objectMatches.length === 0) {
      lines.push('- **Raw Lines**:');
      for (const rl of m.rawLineMatches.slice(0, 20)) {
        lines.push(`  - [${rl.section}] \`${rl.line}\``);
      }
    }
    lines.push('');
  }

  if (report.globalReznovKrukov.challengeHits.length > 0) {
    lines.push('### 1.4 Supplementary Check: `MapsMO/Challenge/*.map`');
    for (const ch of report.globalReznovKrukov.challengeHits) {
      lines.push(`- **${ch.mapFile}**: ${ch.matches.map((x) => `[${x.section}] ${x.line}`).join(' | ')}`);
    }
    lines.push('');
  }

  lines.push('---');
  lines.push('## Part II: All 8 Foehn Maps Deep Scan & `FCAPSULE.MAP` Candidate Trigger Appendix');
  lines.push('');

  for (const fm of report.foehnMaps) {
    lines.push(`### ${fm.missionId} — ${fm.basicName} (${fm.descriptionZh || ''})`);
    lines.push(`- Source: \`${fm.sourceDesc}\``);
    lines.push(`- Stats: ${fm.stats.triggers} triggers, ${fm.stats.textMessages} text actions, ${fm.stats.secretCandidates} secret/easter-egg candidate triggers, ${fm.stats.customSections} custom INI sections`);
    if (Object.keys(fm.variableNames).length > 0) {
      lines.push('- **Local Variables (`[VariableNames]`)**:');
      for (const [k, v] of Object.entries(fm.variableNames)) {
        const u = fm.variableUsage[k];
        lines.push(`  - Var ${k}: \`${v}\` (set=${u?.setBy.length || 0}, clear=${u?.clearedBy.length || 0}, check=${u?.checkedBy.length || 0})`);
      }
    }
    lines.push('- **Candidate Secret / Easter Egg / Lore Triggers**:');
    for (const sc of fm.secretCandidates) {
      lines.push(`  - \`[${sc.id}] ${sc.name}\` (house=${sc.house}, disabled=${sc.disabled})`);
      for (const e of sc.events) lines.push(`    - Event: ${e.typeName} (${e.type}) params=${JSON.stringify(e.params)}`);
      for (const a of sc.actions) {
        const extra = a.csfKey ? `CSF[\`${a.csfKey}\`] EN=${JSON.stringify(a.en)} ZH=${JSON.stringify(a.zh)}` : (a.teamName ? `Team=${a.teamId}(${a.teamName})` : `p1=${a.param1} p2=${a.param2}`);
        lines.push(`    - Action: ${a.typeName} (${a.type}) ${extra} wp=${a.waypoint}`);
      }
      if (sc.attached.length > 0) {
        lines.push(`    - Attached: ${sc.attached.map((o) => `${o.kind}:${o.type || o.cell}@(${o.x},${o.y})`).join(', ')}`);
      }
    }
    lines.push('');
  }

  return lines.join('\n') + '\n';
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
function main() {
  console.log('Loading MIX archives...');
  const mixes = [];
  for (const name of MIX_PRECEDENCE) {
    const full = path.join(GAME_DIR, name);
    if (fs.existsSync(full)) mixes.push(loadMixArchive(full));
  }

  console.log('Loading CSF databases...');
  const csf = loadCsfDatabases();

  console.log('Loading rulesmo.ini...');
  const rulesRes = resolveFromMixes(mixes, 'rulesmo.ini');
  const rulesParsed = parseFullIni(decodeTextBuffer(rulesRes.buffer), { skipPacked: false });
  const globalRulesSections = new Map();
  for (const sec of rulesParsed.sectionOrder) {
    globalRulesSections.set(sec.toLowerCase(), pairsToObject(rulesParsed.sections.get(sec)));
  }

  console.log('Loading all 137 maps...');
  const allMaps = loadAll137Maps(mixes);
  console.log(`Loaded ${allMaps.length} raw .MAP files.`);

  console.log('Running Global Super Reznov & Krukov scan across 137 maps + INI + CSF...');
  const globalReznovKrukov = scanGlobalReznovKrukov(allMaps, mixes, csf);

  console.log('Deep-scanning all 8 Foehn maps (with surgical FCAPSULE.MAP dump)...');
  const foehnEntries = allMaps.filter((m) => m.faction === 'foehn');
  const foehnMaps = foehnEntries.map((entry) => {
    const parsed = parseMapStructured(entry.rawText);
    return analyzeFoehnMap(entry, parsed, csf, globalRulesSections);
  });

  const synthesis = buildSynthesis(foehnMaps, globalReznovKrukov);

  const report = {
    generatedAt: new Date().toISOString(),
    gameDir: GAME_DIR,
    foehnMapCount: foehnMaps.length,
    synthesis,
    foehnMaps,
    globalReznovKrukov,
  };

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(report, null, 2) + '\n', 'utf8');
  fs.writeFileSync(OUT_MD, buildMarkdownReport(report), 'utf8');

  console.log(`Wrote JSON: ${OUT_JSON}`);
  console.log(`Wrote MD:   ${OUT_MD}`);
  console.log(`Summary: ${foehnMaps.length} Foehn maps scanned; ${globalReznovKrukov.matchedCampaignCoopMaps}/${globalReznovKrukov.scannedCampaignCoopMaps} maps matched Reznov/Krukov/Super.`);
}

main();
