import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MENTAL_OMEGA_DIR || 'D:\\Mental Omega';
const OUTPUT_DIR = path.join(PROJECT_ROOT, 'sources', 'mission_arsenals', 'allied');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

const SIDE_LABELS = {
  GDI: 'Allied',
  Nod: 'Soviet',
  ThirdSide: 'Epsilon',
  FourthSide: 'Foehn',
  Civilian: 'Civilian',
  Mutant: 'Mutant',
};

// --- Westwood TS/RA2 CRC32 Padded Filename Hash & Unencrypted MIX Reader ---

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
  for (let i = 0; i < count; i++) {
    const off = i * 12;
    const id = indexBuf.readUInt32LE(off);
    const offset = indexBuf.readUInt32LE(off + 4);
    const size = indexBuf.readUInt32LE(off + 8);
    if (offset === 0xFFFFFFFF || size === 0xFFFFFFFF) continue;
    entries.set(id, { offset, size });
  }

  return {
    name: path.basename(mixPath),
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

// --- INI & CSF Helpers ---

function stripIniInlineComment(value) {
  const idx = value.indexOf(';');
  return idx === -1 ? value.trim() : value.slice(0, idx).trim();
}

function parseIniSections(text, options = {}) {
  const { stripInlineComments = false } = options;
  const sections = new Map();
  const sectionsLower = new Map();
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
        if (!sections.has(currentName)) {
          const arr = [];
          sections.set(currentName, arr);
          sectionsLower.set(currentName.toLowerCase(), arr);
        }
        currentEntries = sections.get(currentName);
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

  return {
    get(name) {
      return sections.get(name) || sectionsLower.get(name.toLowerCase()) || null;
    },
    has(name) {
      return sections.has(name) || sectionsLower.has(name.toLowerCase());
    },
    entries() {
      return sections.entries();
    },
  };
}

function entriesToObject(entries) {
  const obj = {};
  if (!entries) return obj;
  for (const [k, v] of entries) {
    obj[k] = v;
  }
  return obj;
}

function splitCsv(val) {
  if (!val) return [];
  return val.split(',').map((s) => s.trim()).filter(Boolean);
}

function buildCsfLookup(csfFiles) {
  const exact = new Map();
  const lower = new Map();
  for (const filePath of csfFiles) {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    for (const [k, v] of Object.entries(data)) {
      exact.set(k, v);
      lower.set(k.toLowerCase(), v);
    }
  }
  return {
    get(key) {
      if (!key) return null;
      if (exact.has(key)) return exact.get(key);
      const low = key.toLowerCase();
      return lower.has(low) ? lower.get(low) : null;
    },
  };
}

// --- Allied Mission Discovery (43 missions) ---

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

    missions.push({
      mission_id: missionId,
      category,
      battle_key: battleKey,
      act: secObj.Act ? Number(secObj.Act) : null,
      scenario,
      source_type: 'mix',
      coop_meta: null,
    });
  }

  // 2. Allied Epilogue ALLEND.MAP
  if (missionMoIni.has('ALLEND.MAP')) {
    missions.push({
      mission_id: 'ALLEND',
      category: 'epilogue',
      battle_key: null,
      act: 2,
      scenario: 'ALLEND.MAP',
      source_type: 'mix',
      coop_meta: null,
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
      coop_meta: {
        description: mapMeta.Description || null,
        disallowed_player_sides: splitCsv(mapMeta.DisallowedPlayerSides).map(Number),
        enemy_house_0: mapMeta.EnemyHouse0 || null,
        enemy_house_1: mapMeta.EnemyHouse1 || null,
        min_players: mapMeta.MinPlayers ? Number(mapMeta.MinPlayers) : null,
        max_players: mapMeta.MaxPlayers ? Number(mapMeta.MaxPlayers) : null,
      },
    });
  }

  return missions;
}

// --- Reference Catalogs (raw_rules_units.json + CSF) ---

function buildReferenceIndex(rulesData, enCsf, zhCsf) {
  const byId = new Map();
  const kindMap = {
    infantry: 'infantry',
    vehicles: 'units',
    aircraft: 'aircraft',
    buildings: 'structures',
    superweapons: 'superweapons',
  };

  for (const [catKey, bucket] of Object.entries(kindMap)) {
    for (const item of rulesData.catalog[catKey] || []) {
      byId.set(item.id.toUpperCase(), { ...item, bucket });
    }
  }

  const countriesById = new Map();
  const countriesByIndex = new Map();
  for (const [cid, cinfo] of Object.entries(rulesData.countries || {})) {
    countriesById.set(cid.toUpperCase(), cinfo);
    if (cinfo.listIndex !== null && cinfo.listIndex !== undefined) {
      countriesByIndex.set(cinfo.listIndex, cinfo);
    }
  }

  const heroIds = new Set((rulesData.heroes || []).map((h) => h.id.toUpperCase()));
  const vipImageIds = new Set(
    (rulesData.heroes || [])
      .filter((h) => h.category === 'VIP')
      .map((h) => {
        const ref = byId.get(h.id.toUpperCase());
        return (ref?.image || h.id).toUpperCase();
      })
  );

  function lookupStrings(id, mergedSec, baseRule) {
    const uiNameKey =
      (mergedSec.UIName && mergedSec.UIName !== 'TXT_NONE' ? mergedSec.UIName : null) ||
      baseRule?.uiNameKey ||
      null;

    const suffix = uiNameKey && uiNameKey.includes(':') ? uiNameKey.split(':')[1] : id;

    let nameEn =
      (uiNameKey ? enCsf.get(uiNameKey) : null) ||
      enCsf.get(`Name:${id}`) ||
      mergedSec.Name ||
      baseRule?.nameEn ||
      baseRule?.rawName ||
      null;

    let nameZh =
      (uiNameKey ? zhCsf.get(uiNameKey) : null) ||
      zhCsf.get(`Name:${id}`) ||
      baseRule?.nameZh ||
      null;

    // Fallback via Image -> rules entry if map-custom unit lacks CSF localization
    const imageId = mergedSec.Image || baseRule?.image || null;
    const imageRule = imageId ? byId.get(imageId.toUpperCase()) : null;
    if (!nameZh && imageRule?.nameZh) {
      nameZh = imageRule.nameZh;
    }
    if (!nameEn && imageRule?.nameEn) {
      nameEn = imageRule.nameEn;
    }

    const descCandidates = [
      mergedSec.UIDescription,
      mergedSec.Description,
      baseRule?.descKey,
      `UIDesc:${id}`,
      `Desc:${id}`,
      `UIDesc:${suffix}`,
      `Desc:${suffix}`,
      `STT:${id}`,
      `STT:${suffix}`,
    ].filter(Boolean);

    let descEn = baseRule?.descEn || null;
    let descZh = baseRule?.descZh || null;
    for (const cand of descCandidates) {
      const e = enCsf.get(cand);
      const z = zhCsf.get(cand);
      if (e !== null || z !== null) {
        if (e !== null) descEn = e;
        if (z !== null) descZh = z;
        break;
      }
    }

    return { nameEn, nameZh, descEn, descZh };
  }

  return {
    byId,
    countriesById,
    countriesByIndex,
    heroIds,
    vipImageIds,
    superweaponsList: rulesData.catalog.superweapons || [],
    lookupStrings,
  };
}

// --- Map Arsenal Extractor ---

function extractMissionArsenal(mission, mapText, refIndex) {
  const ini = parseIniSections(mapText, { stripInlineComments: false });
  const basic = entriesToObject(ini.get('Basic'));

  // 1. Collect map-local TechnoType & SuperWeaponType declarations
  const mapTypeSets = {
    infantry: new Set(),
    units: new Set(),
    aircraft: new Set(),
    structures: new Set(),
    superweapons: new Set(),
  };
  const mapSuperweaponsExtra = [];

  for (const [secName, bucket] of [
    ['InfantryTypes', 'infantry'],
    ['VehicleTypes', 'units'],
    ['AircraftTypes', 'aircraft'],
    ['BuildingTypes', 'structures'],
    ['SuperWeaponTypes', 'superweapons'],
  ]) {
    const entries = ini.get(secName) || [];
    for (const [, typeId] of entries) {
      if (!typeId) continue;
      mapTypeSets[bucket].add(typeId.toUpperCase());
      if (bucket === 'superweapons') {
        mapSuperweaponsExtra.push(typeId);
      }
    }
  }

  // Also parse map-local [Countries] overrides (e.g., Europeans2, RU2, etc.)
  const mapCountries = new Map();
  for (const [, countryId] of ini.get('Countries') || []) {
    if (!countryId) continue;
    const cSec = entriesToObject(ini.get(countryId));
    if (Object.keys(cSec).length > 0) {
      mapCountries.set(countryId.toUpperCase(), cSec);
    }
  }

  function resolveCountryInfo(countryId) {
    if (!countryId) return null;
    const up = countryId.toUpperCase();
    const base = refIndex.countriesById.get(up);
    if (base) return base;
    const local = mapCountries.get(up);
    if (local) {
      const parent = local.ParentCountry
        ? refIndex.countriesById.get(local.ParentCountry.toUpperCase())
        : null;
      return {
        id: countryId,
        side: local.Side || parent?.side || null,
        nameEn: parent?.nameEn || local.Name || countryId,
        nameZh: parent?.nameZh || null,
        parentCountry: local.ParentCountry || null,
      };
    }
    return null;
  }

  // 2. Parse [Houses] & [<HouseName>]
  const houseMap = new Map(); // exact houseName -> house record
  const houseMapLower = new Map();
  const baseHouseNameMap = new Map(); // e.g., "USSR" -> "USSR House"

  for (const [, houseName] of ini.get('Houses') || []) {
    if (!houseName) continue;
    const hSec = entriesToObject(ini.get(houseName));
    const countryId = hSec.Country || null;
    const cInfo = resolveCountryInfo(countryId);
    const side = cInfo?.side || null;
    const rec = {
      house_name: houseName,
      country: countryId,
      parent_country: cInfo?.parentCountry || null,
      side,
      side_label: side ? (SIDE_LABELS[side] || side) : null,
      name_en: cInfo?.nameEn || countryId || houseName,
      name_zh: cInfo?.nameZh || null,
      player_control:
        /^yes|true|1$/i.test(hSec.PlayerControl || '') ||
        (basic.Player && basic.Player.toLowerCase() === houseName.toLowerCase()),
      color: hSec.Color || null,
      allies: splitCsv(hSec.Allies),
      tech_level: hSec.TechLevel !== undefined ? Number(hSec.TechLevel) : null,
      node_count: hSec.NodeCount !== undefined ? Number(hSec.NodeCount) : 0,
      placed_objects_count: 0,
      teamtypes_count: 0,
      active_on_map: false,
    };
    houseMap.set(houseName, rec);
    houseMapLower.set(houseName.toLowerCase(), rec);
    if (houseName.endsWith(' House')) {
      const shortName = houseName.slice(0, -' House'.length);
      baseHouseNameMap.set(shortName.toLowerCase(), houseName);
    }
    if (countryId) {
      if (!baseHouseNameMap.has(countryId.toLowerCase())) {
        baseHouseNameMap.set(countryId.toLowerCase(), houseName);
      }
    }
  }

  // Handle Co-Op houses from MentalOmegaMaps.ini when [Houses] is empty
  const coopSlotHints = new Map();
  if (mission.category === 'coop' && mission.coop_meta) {
    const disallowed = new Set(mission.coop_meta.disallowed_player_sides || []);
    const allowedPlayers = [];
    for (const [idx, cInfo] of refIndex.countriesByIndex.entries()) {
      if (idx <= 11 && !disallowed.has(idx)) {
        allowedPlayers.push(cInfo);
      }
    }
    if (allowedPlayers.length > 0) {
      const labelEn = allowedPlayers.map((c) => c.nameEn).join(' / ');
      const labelZh = allowedPlayers.map((c) => c.nameZh).filter(Boolean).join(' / ');
      const side = allowedPlayers[0].side;
      for (const slot of ['<Player @ A>', '<Player @ B>']) {
        coopSlotHints.set(slot, `${slot} (${labelEn})`);
        const rec = {
          house_name: slot,
          country: allowedPlayers.map((c) => c.id).join('/'),
          parent_country: null,
          side,
          side_label: SIDE_LABELS[side] || side,
          name_en: labelEn,
          name_zh: labelZh || null,
          player_control: true,
          color: null,
          allies: ['<Player @ A>', '<Player @ B>'],
          tech_level: null,
          node_count: 0,
          placed_objects_count: 0,
          teamtypes_count: 0,
          active_on_map: false,
        };
        houseMap.set(slot, rec);
        houseMapLower.set(slot.toLowerCase(), rec);
      }
    }

    const parseEnemySlot = (slot, spec) => {
      if (!spec) return;
      const parts = spec.split(',').map((s) => Number(s.trim()));
      const cIdx = parts[0];
      const cInfo = refIndex.countriesByIndex.get(cIdx);
      if (!cInfo) return;
      coopSlotHints.set(slot, `${slot} (${cInfo.nameEn})`);
      const rec = {
        house_name: slot,
        country: cInfo.id,
        parent_country: null,
        side: cInfo.side,
        side_label: SIDE_LABELS[cInfo.side] || cInfo.side,
        name_en: cInfo.nameEn,
        name_zh: cInfo.nameZh,
        player_control: false,
        color: null,
        allies: ['<Player @ C>', '<Player @ D>'],
        tech_level: null,
        node_count: 0,
        placed_objects_count: 0,
        teamtypes_count: 0,
        active_on_map: false,
      };
      houseMap.set(slot, rec);
      houseMapLower.set(slot.toLowerCase(), rec);
    };
    parseEnemySlot('<Player @ C>', mission.coop_meta.enemy_house_0);
    parseEnemySlot('<Player @ D>', mission.coop_meta.enemy_house_1);
  }

  function normalizeHouseHint(rawHouse) {
    if (!rawHouse) return null;
    if (coopSlotHints.has(rawHouse)) return coopSlotHints.get(rawHouse);
    if (houseMap.has(rawHouse)) return rawHouse;
    const low = rawHouse.toLowerCase();
    if (houseMapLower.has(low)) return houseMapLower.get(low).house_name;
    if (baseHouseNameMap.has(low)) return baseHouseNameMap.get(low);
    // Map FA2 display aliases like Euro_Alliance2 -> Europeans2 House
    const euroAlias = low.replace(/^euro_alliance/, 'europeans').replace(/^scorpion_cell/, 'scorpioncell');
    if (baseHouseNameMap.has(euroAlias)) return baseHouseNameMap.get(euroAlias);
    return rawHouse;
  }

  function ensureAdHocHouse(rawHouse) {
    const norm = normalizeHouseHint(rawHouse);
    if (!norm) return null;
    if (houseMap.has(norm)) return houseMap.get(norm);
    const cInfo = resolveCountryInfo(rawHouse);
    const side = cInfo?.side || null;
    const rec = {
      house_name: norm,
      country: cInfo?.id || rawHouse,
      parent_country: cInfo?.parentCountry || null,
      side,
      side_label: side ? (SIDE_LABELS[side] || side) : null,
      name_en: cInfo?.nameEn || rawHouse,
      name_zh: cInfo?.nameZh || null,
      player_control: false,
      color: null,
      allies: [],
      tech_level: null,
      node_count: 0,
      placed_objects_count: 0,
      teamtypes_count: 0,
      active_on_map: false,
    };
    houseMap.set(norm, rec);
    houseMapLower.set(norm.toLowerCase(), rec);
    return rec;
  }

  function markHouseObject(rawHouse) {
    if (!rawHouse) return;
    const rec = houseMap.get(normalizeHouseHint(rawHouse)) || ensureAdHocHouse(rawHouse);
    if (rec) {
      rec.placed_objects_count++;
      rec.active_on_map = true;
    }
  }

  function markHouseTeamType(rawHouse) {
    if (!rawHouse) return;
    const norm = normalizeHouseHint(rawHouse);
    const rec = houseMap.get(rawHouse) || houseMap.get(norm) || ensureAdHocHouse(rawHouse);
    if (rec) {
      rec.teamtypes_count++;
      rec.active_on_map = true;
    }
  }

  // 3. Entity accumulator across buckets
  const entities = new Map(); // key: `${bucket}:${UPPER_ID}` -> record

  function classifyBucket(id, fallbackBucket = null) {
    const up = id.toUpperCase();
    if (mapTypeSets.infantry.has(up)) return 'infantry';
    if (mapTypeSets.units.has(up)) return 'units';
    if (mapTypeSets.aircraft.has(up)) return 'aircraft';
    if (mapTypeSets.structures.has(up)) return 'structures';
    const rule = refIndex.byId.get(up);
    if (rule && rule.bucket !== 'superweapons') return rule.bucket;
    return fallbackBucket || 'units';
  }

  function getOrCreateEntity(id, fallbackBucket = null) {
    const bucket = classifyBucket(id, fallbackBucket);
    const key = `${bucket}:${id.toUpperCase()}`;
    if (entities.has(key)) return entities.get(key);

    const up = id.toUpperCase();
    const baseRule = refIndex.byId.get(up) || null;
    const mapSec = entriesToObject(ini.get(id));
    const strings = refIndex.lookupStrings(id, mapSec, baseRule);

    const category = mapSec.Category || baseRule?.category || null;
    const buildLimit =
      mapSec.BuildLimit !== undefined ? Number(mapSec.BuildLimit) : (baseRule?.buildLimit ?? null);
    const imageUp = (mapSec.Image || baseRule?.image || '').toUpperCase();

    const isHero =
      bucket !== 'structures' &&
      (category === 'VIP' ||
        /hero|vip/i.test(category || '') ||
        buildLimit === 1 ||
        refIndex.heroIds.has(up) ||
        (imageUp && refIndex.vipImageIds.has(imageUp)));

    const cleanOpt = (v) => (v && v.toLowerCase() !== 'none' ? v : null);
    const primaryWeapon = cleanOpt(
      mapSec.Primary !== undefined ? mapSec.Primary : baseRule?.primary
    );
    const secondaryWeapon = cleanOpt(
      mapSec.Secondary !== undefined ? mapSec.Secondary : baseRule?.secondary
    );
    const elitePrimary = cleanOpt(
      mapSec.ElitePrimary !== undefined ? mapSec.ElitePrimary : baseRule?.elitePrimary
    );
    const superWeapon = cleanOpt(
      mapSec.SuperWeapon !== undefined ? mapSec.SuperWeapon : baseRule?.superWeapon
    );

    const rec = {
      id: baseRule?.id || id,
      bucket,
      name_en: strings.nameEn,
      name_zh: strings.nameZh,
      desc_en: strings.descEn,
      desc_zh: strings.descZh,
      category,
      is_hero: Boolean(isHero),
      count_on_map: 0,
      in_taskforces: false,
      count_in_taskforces: 0,
      script_build_count: 0,
      primary_weapon: primaryWeapon,
      secondary_weapon: secondaryWeapon,
      elite_primary: elitePrimary,
      superweapon: superWeapon,
      upgrades: new Set(),
      owner_hints: new Set(),
    };
    entities.set(key, rec);
    return rec;
  }

  // 4. Parse [Structures], [Units], [Infantry], [Aircraft]
  for (const [, val] of ini.get('Structures') || []) {
    const parts = val.split(',');
    const house = parts[0]?.trim();
    const id = parts[1]?.trim();
    if (!id) continue;
    markHouseObject(house);
    const ent = getOrCreateEntity(id, 'structures');
    ent.count_on_map++;
    const hint = normalizeHouseHint(house);
    if (hint) ent.owner_hints.add(hint);
    for (const upg of [parts[12], parts[13], parts[14]]) {
      const u = upg?.trim();
      if (u && u !== 'None') {
        ent.upgrades.add(u);
      }
    }
  }

  for (const [secName, bucket] of [
    ['Units', 'units'],
    ['Infantry', 'infantry'],
    ['Aircraft', 'aircraft'],
  ]) {
    for (const [, val] of ini.get(secName) || []) {
      const parts = val.split(',');
      const house = parts[0]?.trim();
      const id = parts[1]?.trim();
      if (!id) continue;
      markHouseObject(house);
      const ent = getOrCreateEntity(id, bucket);
      ent.count_on_map++;
      const hint = normalizeHouseHint(house);
      if (hint) ent.owner_hints.add(hint);
    }
  }

  // 5. Parse [TeamTypes] & [TaskForces]
  const teamTypeIds = (ini.get('TeamTypes') || []).map(([, ttId]) => ttId).filter(Boolean);
  const tfToHouses = new Map(); // tfId -> Set(houseHint)

  for (const ttId of teamTypeIds) {
    const ttSec = entriesToObject(ini.get(ttId));
    const house = ttSec.House?.trim() || null;
    const tfId = ttSec.TaskForce?.trim() || null;
    if (house) markHouseTeamType(house);
    if (tfId && house) {
      if (!tfToHouses.has(tfId)) tfToHouses.set(tfId, new Set());
      const hint = normalizeHouseHint(house);
      if (hint) tfToHouses.get(tfId).add(hint);
    }
  }

  const taskForceIds = (ini.get('TaskForces') || []).map(([, tfId]) => tfId).filter(Boolean);
  for (const tfId of taskForceIds) {
    const tfEntries = ini.get(tfId) || [];
    const tfHouses = tfToHouses.get(tfId) || new Set();
    for (const [k, v] of tfEntries) {
      if (!/^\d+$/.test(k)) continue;
      const parts = v.split(',');
      const qty = parseInt(parts[0], 10) || 1;
      const id = parts[1]?.trim();
      if (!id) continue;
      const ent = getOrCreateEntity(id, null);
      ent.in_taskforces = true;
      ent.count_in_taskforces += qty;
      for (const h of tfHouses) {
        ent.owner_hints.add(h);
      }
    }
  }

  // 6. Parse [Actions] for SuperWeapons (33/34), Tech enable/disable (106/115), Script build (125)
  const triggersObj = {};
  for (const [trigId, val] of ini.get('Triggers') || []) {
    const parts = val.split(',');
    const name = parts.slice(2, parts.length - 5).join(',');
    triggersObj[trigId] = { house: parts[0] || '', name };
  }

  const combinedSuperweapons = [
    ...refIndex.superweaponsList.map((s) => s.id),
    ...mapSuperweaponsExtra,
  ];

  const swRecords = new Map(); // UPPER_SW_ID -> record
  function ensureSwRecord(swId) {
    const up = swId.toUpperCase();
    if (swRecords.has(up)) return swRecords.get(up);
    const baseRule = refIndex.byId.get(up) || null;
    const mapSec = entriesToObject(ini.get(swId));
    const strings = refIndex.lookupStrings(swId, mapSec, baseRule);
    const rec = {
      id: baseRule?.id || swId,
      name_en: strings.nameEn,
      name_zh: strings.nameZh,
      desc_en: strings.descEn,
      desc_zh: strings.descZh,
      type: mapSec.Type || baseRule?.type || null,
      recharge_time:
        mapSec.RechargeTime !== undefined
          ? Number(mapSec.RechargeTime)
          : (baseRule?.rechargeTime ?? null),
      sources: new Set(),
      granted_by_structures: new Set(),
      trigger_actions: [],
    };
    swRecords.set(up, rec);
    return rec;
  }

  const techActions = [];
  const techSeen = new Set();

  for (const [trigId, val] of ini.get('Actions') || []) {
    const parts = val.split(',');
    const count = parseInt(parts[0], 10) || 0;
    const trigInfo = triggersObj[trigId] || { house: '', name: null };

    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      const actionType = parseInt(parts[base], 10);
      const params = parts.slice(base + 1, base + 8);

      if (actionType === 33 || actionType === 34) {
        const swIdx = parseInt(params[1], 10);
        const swId = combinedSuperweapons[swIdx];
        if (swId) {
          const rec = ensureSwRecord(swId);
          rec.sources.add(actionType === 33 ? 'action_33_one_time' : 'action_34_repeating');
          rec.trigger_actions.push({
            trigger_id: trigId,
            trigger_name: trigInfo.name,
            action_type: actionType,
          });
        }
      } else if (actionType === 125) {
        const bldId = params[1]?.trim();
        if (bldId) {
          const ent = getOrCreateEntity(bldId, 'structures');
          ent.script_build_count++;
          if (trigInfo.house) {
            const h = normalizeHouseHint(trigInfo.house);
            if (h) ent.owner_hints.add(h);
          }
        }
      } else if (actionType === 106 || actionType === 115) {
        const technoId = params[1]?.trim();
        if (technoId) {
          const key = `${actionType}:${technoId.toUpperCase()}`;
          if (!techSeen.has(key)) {
            techSeen.add(key);
            const up = technoId.toUpperCase();
            const baseRule = refIndex.byId.get(up) || null;
            const mapSec = entriesToObject(ini.get(technoId));
            const strings = refIndex.lookupStrings(technoId, mapSec, baseRule);
            techActions.push({
              id: baseRule?.id || technoId,
              name_en: strings.nameEn,
              name_zh: strings.nameZh,
              action_type: actionType,
              action_label: actionType === 106 ? 'enable_techno' : 'disable_or_toggle_techno',
              trigger_name: trigInfo.name,
            });
          }
        }
      }
    }
  }

  // Register superweapons granted by structures present or script-built on map
  for (const ent of entities.values()) {
    if (ent.superweapon && ent.superweapon.toLowerCase() !== 'none') {
      const rec = ensureSwRecord(ent.superweapon);
      rec.sources.add('structure');
      rec.granted_by_structures.add(ent.id);
    }
  }

  // Also register any map-defined [SuperWeaponTypes] even if not triggered directly (if any)
  for (const swId of mapSuperweaponsExtra) {
    const rec = ensureSwRecord(swId);
    rec.sources.add('map_superweapon_types');
  }

  // 7. Format output buckets
  const sortEntities = (arr) =>
    arr.sort((a, b) => {
      const scoreA = a.count_on_map + a.count_in_taskforces + a.script_build_count;
      const scoreB = b.count_on_map + b.count_in_taskforces + b.script_build_count;
      if (scoreB !== scoreA) return scoreB - scoreA;
      return a.id.localeCompare(b.id);
    });

  const formatEntity = (ent, includeStructureExtras = false) => {
    const base = {
      id: ent.id,
      name_en: ent.name_en,
      name_zh: ent.name_zh,
      desc_en: ent.desc_en,
      desc_zh: ent.desc_zh,
      category: ent.category,
      is_hero: ent.is_hero,
      count_on_map: ent.count_on_map,
      in_taskforces: ent.in_taskforces,
      count_in_taskforces: ent.count_in_taskforces,
      primary_weapon: ent.primary_weapon,
      secondary_weapon: ent.secondary_weapon,
      elite_primary: ent.elite_primary,
      owner_hints: [...ent.owner_hints].sort(),
    };
    if (includeStructureExtras) {
      base.script_build_count = ent.script_build_count;
      base.superweapon = ent.superweapon;
      base.upgrades = [...ent.upgrades].sort().map((uId) => {
        const uRule = refIndex.byId.get(uId.toUpperCase()) || null;
        const uSec = entriesToObject(ini.get(uId));
        const uStr = refIndex.lookupStrings(uId, uSec, uRule);
        return {
          id: uRule?.id || uId,
          name_en: uStr.nameEn,
          name_zh: uStr.nameZh,
        };
      });
    }
    return base;
  };

  const units = [];
  const structures = [];
  const infantry = [];
  const aircraft = [];
  const heroes = [];

  for (const ent of entities.values()) {
    if (ent.bucket === 'units') units.push(formatEntity(ent));
    else if (ent.bucket === 'structures') structures.push(formatEntity(ent, true));
    else if (ent.bucket === 'infantry') infantry.push(formatEntity(ent));
    else if (ent.bucket === 'aircraft') aircraft.push(formatEntity(ent));

    if (ent.is_hero) {
      heroes.push({
        id: ent.id,
        kind: ent.bucket === 'units' ? 'vehicle' : ent.bucket,
        name_en: ent.name_en,
        name_zh: ent.name_zh,
        desc_en: ent.desc_en,
        desc_zh: ent.desc_zh,
        count_on_map: ent.count_on_map,
        in_taskforces: ent.in_taskforces,
        count_in_taskforces: ent.count_in_taskforces,
        primary_weapon: ent.primary_weapon,
        secondary_weapon: ent.secondary_weapon,
        owner_hints: [...ent.owner_hints].sort(),
      });
    }
  }

  sortEntities(units);
  sortEntities(structures);
  sortEntities(infantry);
  sortEntities(aircraft);
  heroes.sort((a, b) => a.id.localeCompare(b.id));

  // Notable weapons index across active combat entities
  const weaponUsers = new Map(); // weaponId -> Map(entityId -> { id, name_en, name_zh })
  for (const list of [units, infantry, aircraft, structures]) {
    for (const item of list) {
      if (item.category === 'Civilian') continue;
      for (const w of [item.primary_weapon, item.secondary_weapon, item.elite_primary]) {
        if (!w || w === 'None') continue;
        if (!weaponUsers.has(w)) weaponUsers.set(w, new Map());
        weaponUsers.get(w).set(item.id, {
          id: item.id,
          name_en: item.name_en,
          name_zh: item.name_zh,
        });
      }
    }
  }

  const notableWeapons = [...weaponUsers.entries()]
    .map(([weaponId, usersMap]) => ({
      weapon_id: weaponId,
      used_by: [...usersMap.values()].sort((a, b) => a.id.localeCompare(b.id)),
    }))
    .sort((a, b) => b.used_by.length - a.used_by.length || a.weapon_id.localeCompare(b.weapon_id));

  const superweapons = [...swRecords.values()]
    .map((sw) => ({
      id: sw.id,
      name_en: sw.name_en,
      name_zh: sw.name_zh,
      desc_en: sw.desc_en,
      desc_zh: sw.desc_zh,
      type: sw.type,
      recharge_time: sw.recharge_time,
      sources: [...sw.sources].sort(),
      granted_by_structures: [...sw.granted_by_structures].sort(),
      trigger_actions: sw.trigger_actions,
    }))
    .sort((a, b) => a.id.localeCompare(b.id));

  const houses = [...houseMap.values()];

  return {
    mission_id: mission.mission_id,
    category: mission.category,
    scenario: mission.scenario,
    resolved_from: mission.resolved_from,
    basic_name: basic.Name || null,
    player_house: basic.Player || (mission.category === 'coop' ? '<Player @ A>/<Player @ B>' : null),
    houses,
    units,
    structures,
    infantry,
    aircraft,
    heroes,
    notable_weapons_and_superweapons: {
      superweapons,
      tech_actions: techActions,
      notable_weapons: notableWeapons,
    },
    summary_counts: {
      houses_total: houses.length,
      houses_active: houses.filter((h) => h.active_on_map).length,
      units_unique: units.length,
      units_on_map: units.reduce((acc, x) => acc + x.count_on_map, 0),
      structures_unique: structures.length,
      structures_on_map: structures.reduce((acc, x) => acc + x.count_on_map, 0),
      infantry_unique: infantry.length,
      infantry_on_map: infantry.reduce((acc, x) => acc + x.count_on_map, 0),
      aircraft_unique: aircraft.length,
      aircraft_on_map: aircraft.reduce((acc, x) => acc + x.count_on_map, 0),
      heroes_unique: heroes.length,
      superweapons_unique: superweapons.length,
      taskforces_total: taskForceIds.length,
      teamtypes_total: teamTypeIds.length,
    },
  };
}

// --- Main ---

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const rulesData = JSON.parse(
    fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json'), 'utf8')
  );
  const enCsf = buildCsfLookup([
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_ra2md.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_stringtable00.json'),
  ]);
  const zhCsf = buildCsfLookup([
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_ra2md.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_stringtable10.json'),
  ]);

  const refIndex = buildReferenceIndex(rulesData, enCsf, zhCsf);
  const mixes = MIX_PRECEDENCE.map((name) => openMixArchive(path.join(GAME_DIR, name)));

  try {
    const missions = discoverAlliedMissions(mixes);
    const stats = {
      total_missions: missions.length,
      generated: 0,
      missing_maps: [],
      by_category: { act1: 0, act2: 0, specops: 0, epilogue: 0, coop: 0 },
      totals: {
        units_entries: 0,
        structures_entries: 0,
        infantry_entries: 0,
        aircraft_entries: 0,
        heroes_entries: 0,
        superweapons_entries: 0,
      },
      unique_ids: {
        units: new Set(),
        structures: new Set(),
        infantry: new Set(),
        aircraft: new Set(),
        heroes: new Set(),
        superweapons: new Set(),
      },
      missing_names_en: new Set(),
      missions: [],
    };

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
        stats.missing_maps.push(mission.mission_id);
        continue;
      }

      mission.resolved_from = resolvedFrom;
      const arsenal = extractMissionArsenal(mission, mapText, refIndex);

      const outPath = path.join(OUTPUT_DIR, `${mission.mission_id}.json`);
      fs.writeFileSync(outPath, JSON.stringify(arsenal, null, 2) + '\n', 'utf8');

      stats.generated++;
      stats.by_category[mission.category]++;
      stats.totals.units_entries += arsenal.units.length;
      stats.totals.structures_entries += arsenal.structures.length;
      stats.totals.infantry_entries += arsenal.infantry.length;
      stats.totals.aircraft_entries += arsenal.aircraft.length;
      stats.totals.heroes_entries += arsenal.heroes.length;
      stats.totals.superweapons_entries += arsenal.notable_weapons_and_superweapons.superweapons.length;

      for (const u of arsenal.units) {
        stats.unique_ids.units.add(u.id);
        if (!u.name_en) stats.missing_names_en.add(u.id);
      }
      for (const s of arsenal.structures) {
        stats.unique_ids.structures.add(s.id);
        if (!s.name_en) stats.missing_names_en.add(s.id);
      }
      for (const i of arsenal.infantry) {
        stats.unique_ids.infantry.add(i.id);
        if (!i.name_en) stats.missing_names_en.add(i.id);
      }
      for (const a of arsenal.aircraft) {
        stats.unique_ids.aircraft.add(a.id);
        if (!a.name_en) stats.missing_names_en.add(a.id);
      }
      for (const h of arsenal.heroes) stats.unique_ids.heroes.add(h.id);
      for (const sw of arsenal.notable_weapons_and_superweapons.superweapons) {
        stats.unique_ids.superweapons.add(sw.id);
      }

      stats.missions.push({
        mission_id: arsenal.mission_id,
        category: arsenal.category,
        counts: arsenal.summary_counts,
      });
    }

    console.log(
      JSON.stringify(
        {
          output_dir: OUTPUT_DIR,
          total_missions: stats.total_missions,
          generated: stats.generated,
          missing_maps: stats.missing_maps,
          by_category: stats.by_category,
          totals: stats.totals,
          unique_across_campaign: {
            units: stats.unique_ids.units.size,
            structures: stats.unique_ids.structures.size,
            infantry: stats.unique_ids.infantry.size,
            aircraft: stats.unique_ids.aircraft.size,
            heroes: stats.unique_ids.heroes.size,
            superweapons: stats.unique_ids.superweapons.size,
          },
          missing_names_en: [...stats.missing_names_en],
        },
        null,
        2
      )
    );

    if (stats.missing_maps.length > 0 || stats.generated !== 43) {
      process.exitCode = 1;
    }
  } finally {
    for (const mx of mixes) mx.close();
  }
}

main();
