import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MO_GAME_DIR || 'D:\\Mental Omega';
const OUT_DIR = path.join(PROJECT_ROOT, 'sources', 'mission_arsenals', 'foehn');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

const FOEHN_MISSIONS_FALLBACK = [
  { missionId: 'FNOBODY', category: 'origins', act: 1, order: 1, mapFile: 'FNOBODY.MAP' },
  { missionId: 'FKILL', category: 'origins', act: 1, order: 2, mapFile: 'FKILL.MAP' },
  { missionId: 'FEMPIRE', category: 'origins', act: 2, order: 3, mapFile: 'FEMPIRE.MAP' },
  { missionId: 'FBEYOND', category: 'origins', act: 2, order: 4, mapFile: 'FBEYOND.MAP' },
  { missionId: 'FPOINT', category: 'origins', act: 2, order: 5, mapFile: 'FPOINT.MAP' },
  { missionId: 'FREMNANT', category: 'origins', act: 2, order: 6, mapFile: 'FREMNANT.MAP' },
  { missionId: 'FCAPSULE', category: 'specops', act: 2, order: 7, mapFile: 'FCAPSULE.MAP' },
  { missionId: 'FOEEND', category: 'ending', act: 2, order: 8, mapFile: 'FOEEND.MAP' },
];

// ---------------------------------------------------------------------------
// Westwood TS/RA2 MIX Archive Reader (CRC32 padded filename hash)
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
    if (id === 0xFFFFFFFF || fileOffset === 0xFFFFFFFF || fileSize === 0xFFFFFFFF) {
      continue;
    }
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

// ---------------------------------------------------------------------------
// INI & CSF Helpers
// ---------------------------------------------------------------------------
function decodeTextBuffer(buf) {
  if (buf.length >= 2 && buf[0] === 0xFF && buf[1] === 0xFE) {
    return buf.subarray(2).toString('utf16le');
  }
  if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    return buf.subarray(3).toString('utf8');
  }
  return buf.toString('utf8');
}

function parseIni(rawText) {
  const text = rawText.replace(/^\uFEFF/, '');
  const sections = new Map();
  const sectionOrder = [];
  let current = null;

  for (const rawLine of text.split(/\r?\n/)) {
    const semi = rawLine.indexOf(';');
    const clean = (semi >= 0 ? rawLine.slice(0, semi) : rawLine).trim();
    if (!clean) continue;

    if (clean.startsWith('[') && clean.endsWith(']')) {
      const name = clean.slice(1, -1).trim();
      if (!sections.has(name)) {
        sections.set(name, []);
        sectionOrder.push(name);
      }
      current = sections.get(name);
      continue;
    }

    if (!current) continue;
    const eq = clean.indexOf('=');
    if (eq < 0) continue;
    const key = clean.slice(0, eq).trim();
    const val = clean.slice(eq + 1).trim();
    current.push([key, val]);
  }

  return { sectionOrder, sections };
}

function pairsToObject(pairs) {
  const obj = {};
  if (!pairs) return obj;
  for (const [k, v] of pairs) {
    obj[k] = v;
  }
  return obj;
}

function splitCsv(val) {
  if (!val) return [];
  return val.split(',').map((s) => s.trim()).filter(Boolean);
}

function normalizeNone(val) {
  if (val === undefined || val === null) return null;
  const trimmed = String(val).trim();
  if (!trimmed || trimmed.toLowerCase() === 'none' || trimmed === '<none>') return null;
  return trimmed;
}

function numOrNull(val) {
  if (val === undefined || val === null || val === '') return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

function buildCsfLookup(fileNames) {
  const exact = new Map();
  const lower = new Map();
  for (const fileName of fileNames) {
    const fullPath = path.join(PROJECT_ROOT, 'sources', 'csf', fileName);
    if (!fs.existsSync(fullPath)) continue;
    const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    for (const [k, v] of Object.entries(data)) {
      if (typeof v !== 'string') continue;
      exact.set(k, v);
      lower.set(k.toLowerCase(), v);
    }
  }
  return {
    get(key) {
      if (!key) return null;
      const val = exact.get(key) ?? lower.get(key.toLowerCase()) ?? null;
      if (val === null || val.trim() === '') return null;
      return val;
    },
  };
}

// ---------------------------------------------------------------------------
// Load Reference Databases
// ---------------------------------------------------------------------------
function loadReferenceData(mixes) {
  const rawRulesPath = path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json');
  const rawRules = JSON.parse(fs.readFileSync(rawRulesPath, 'utf8'));

  const rulesCatalogById = new Map();
  const rulesCatalogLower = new Map();
  const superweaponByIndex = rawRules.catalog.superweapons || [];

  for (const cat of ['infantry', 'vehicles', 'aircraft', 'buildings', 'superweapons']) {
    for (const item of rawRules.catalog[cat] || []) {
      rulesCatalogById.set(item.id, item);
      rulesCatalogLower.set(item.id.toLowerCase(), item);
    }
  }

  const rulesMoRes = resolveFromMixes(mixes, 'rulesmo.ini');
  if (!rulesMoRes) {
    throw new Error('rulesmo.ini not found in MIX archives');
  }
  const rulesIni = parseIni(decodeTextBuffer(rulesMoRes.buffer));
  const rulesSections = new Map();
  const rulesSectionsLower = new Map();
  for (const secName of rulesIni.sectionOrder) {
    const obj = pairsToObject(rulesIni.sections.get(secName));
    rulesSections.set(secName, obj);
    rulesSectionsLower.set(secName.toLowerCase(), obj);
  }

  // Primary CSF files + fallback mission stringtables (for mission:fzero:*, mission:ainsom:*, etc.)
  const enCsf = buildCsfLookup([
    'en_ra2md.json',
    'en_stringtable00.json',
    'en_stringtable01.json',
  ]);
  const zhCsf = buildCsfLookup([
    'zh_ra2md.json',
    'zh_stringtable10.json',
    'zh_stringtable09.json',
    'zh_stringtable11.json',
  ]);

  const foehnSummaryPath = path.join(PROJECT_ROOT, 'sources', 'maps_raw', 'foehn', '_summary.json');
  const missionCatalog = fs.existsSync(foehnSummaryPath)
    ? JSON.parse(fs.readFileSync(foehnSummaryPath, 'utf8')).missions
    : FOEHN_MISSIONS_FALLBACK;

  return {
    rawRules,
    rulesCatalogById,
    rulesCatalogLower,
    superweaponByIndex,
    rulesSections,
    rulesSectionsLower,
    rulesSourceArchive: rulesMoRes.sourceArchive,
    enCsf,
    zhCsf,
    missionCatalog,
  };
}

// ---------------------------------------------------------------------------
// Per-Map Extraction
// ---------------------------------------------------------------------------
function getMapSectionObj(mapIni, mapSectionsLower, id) {
  if (!id) return null;
  if (mapIni.sections.has(id)) return pairsToObject(mapIni.sections.get(id));
  return mapSectionsLower.get(id.toLowerCase()) || null;
}

function getRulesSectionObj(ref, id) {
  if (!id) return null;
  return ref.rulesSections.get(id) || ref.rulesSectionsLower.get(id.toLowerCase()) || null;
}

function getCatalogItem(ref, id) {
  if (!id) return null;
  return ref.rulesCatalogById.get(id) || ref.rulesCatalogLower.get(id.toLowerCase()) || null;
}

function determineKind(id, mapTypeMembership, catalogItem, mapSec, rulesSec) {
  if (mapTypeMembership.superweapons.has(id)) return 'superweapon';
  if (mapTypeMembership.infantry.has(id)) return 'infantry';
  if (mapTypeMembership.vehicles.has(id)) return 'vehicle';
  if (mapTypeMembership.aircraft.has(id)) return 'aircraft';
  if (mapTypeMembership.buildings.has(id)) return 'building';
  if (catalogItem?.kind) return catalogItem.kind;
  const merged = { ...(rulesSec || {}), ...(mapSec || {}) };
  if (merged.Type && merged.RechargeTime !== undefined) return 'superweapon';
  if (merged.MovementZone === 'Infantry' || merged.Category === 'Soldier') return 'infantry';
  if (merged.MovementZone === 'Fly' || merged.AirportBound) return 'aircraft';
  if (merged.Foundation || merged.Power !== undefined || merged.Adjacent !== undefined) return 'building';
  return 'vehicle';
}

function resolveEntity(id, ref, mapIni, mapSectionsLower, mapTypeMembership, kindHint = null) {
  const catalogItem = getCatalogItem(ref, id);
  const rulesSec = getRulesSectionObj(ref, id);
  const mapSec = getMapSectionObj(mapIni, mapSectionsLower, id);

  const kind = kindHint || determineKind(id, mapTypeMembership, catalogItem, mapSec, rulesSec);
  const overriddenFields = mapSec ? Object.keys(mapSec) : [];

  const merged = {
    ...(rulesSec || {}),
    ...(mapSec || {}),
  };

  const uiNameKey = normalizeNone(mapSec?.UIName) || catalogItem?.uiNameKey || normalizeNone(rulesSec?.UIName) || null;
  const rawName = mapSec?.Name || catalogItem?.rawName || rulesSec?.Name || null;

  // Official EN / ZH names (map UIName override takes precedence in CSF; NOSTR: is literal text)
  const nostrMatch = uiNameKey ? uiNameKey.match(/^NOSTR:(.*)$/i) : null;
  let nameEn = nostrMatch ? (nostrMatch[1].trim() || null) : (uiNameKey ? ref.enCsf.get(uiNameKey) : null);
  if (!nameEn && !mapSec?.UIName && catalogItem?.nameEn) {
    nameEn = catalogItem.nameEn;
  }
  if (!nameEn) {
    nameEn = mapSec?.Name || catalogItem?.nameEn || rawName || null;
  }

  let nameZh = nostrMatch ? null : (uiNameKey ? ref.zhCsf.get(uiNameKey) : null);
  if (!nameZh && !mapSec?.UIName && catalogItem?.nameZh) {
    nameZh = catalogItem.nameZh;
  }

  // Descriptions
  let descEn = catalogItem?.descEn || null;
  let descZh = catalogItem?.descZh || null;
  const descKey = normalizeNone(merged.UIDescription) || normalizeNone(merged.Description) || catalogItem?.descKey || null;
  if (descKey && (!descEn || !descZh || mapSec?.UIDescription || mapSec?.Description)) {
    descEn = ref.enCsf.get(descKey) || descEn;
    descZh = ref.zhCsf.get(descKey) || descZh;
  }

  const category = merged.Category || catalogItem?.category || null;
  const buildLimit = numOrNull(merged.BuildLimit) ?? catalogItem?.buildLimit ?? null;
  const isHero = Boolean(
    /^yes|true|1$/i.test(merged.Hero || '') ||
    category === 'VIP' ||
    buildLimit === 1 ||
    catalogItem?.isHero
  );

  // Weapons
  const primary = normalizeNone(mapSec && 'Primary' in mapSec ? mapSec.Primary : (rulesSec?.Primary ?? catalogItem?.primary));
  const secondary = normalizeNone(mapSec && 'Secondary' in mapSec ? mapSec.Secondary : (rulesSec?.Secondary ?? catalogItem?.secondary));
  const elitePrimary = normalizeNone(mapSec && 'ElitePrimary' in mapSec ? mapSec.ElitePrimary : (rulesSec?.ElitePrimary ?? catalogItem?.elitePrimary));
  const eliteSecondary = normalizeNone(mapSec && 'EliteSecondary' in mapSec ? mapSec.EliteSecondary : rulesSec?.EliteSecondary);
  const deathWeapon = normalizeNone(mapSec && 'DeathWeapon' in mapSec ? mapSec.DeathWeapon : rulesSec?.DeathWeapon);
  const occupyWeapon = normalizeNone(mapSec && 'OccupyWeapon' in mapSec ? mapSec.OccupyWeapon : rulesSec?.OccupyWeapon);

  // SuperWeapons (respect map overrides including "none")
  const sw1 = normalizeNone(
    mapSec && 'SuperWeapon' in mapSec
      ? mapSec.SuperWeapon
      : (rulesSec?.SuperWeapon ?? catalogItem?.superWeapon)
  );
  const sw2 = normalizeNone(
    mapSec && 'SuperWeapon2' in mapSec
      ? mapSec.SuperWeapon2
      : rulesSec?.SuperWeapon2
  );

  return {
    id,
    kind,
    rawName,
    uiNameKey,
    nameEn,
    nameZh,
    ...(descEn || descZh ? { descEn, descZh } : {}),
    owner: mapSec?.Owner ? splitCsv(mapSec.Owner) : (catalogItem?.owner || splitCsv(rulesSec?.Owner)),
    techLevel: numOrNull(merged.TechLevel) ?? catalogItem?.techLevel ?? null,
    cost: numOrNull(merged.Cost) ?? catalogItem?.cost ?? null,
    buildLimit,
    category,
    isHero,
    strength: numOrNull(merged.Strength) ?? catalogItem?.strength ?? null,
    armor: merged.Armor || catalogItem?.armor || null,
    speed: numOrNull(merged.Speed) ?? catalogItem?.speed ?? null,
    ...(kind === 'superweapon'
      ? {
          swType: merged.Type || catalogItem?.type || null,
          rechargeTime: numOrNull(merged.RechargeTime) ?? catalogItem?.rechargeTime ?? null,
        }
      : {
          weapons: {
            primary,
            secondary,
            elitePrimary,
            eliteSecondary,
            deathWeapon,
            occupyWeapon,
          },
          superWeapons: [sw1, sw2].filter(Boolean),
        }),
    mapOverride: overriddenFields.length > 0,
    ...(overriddenFields.length > 0 ? { overriddenFields } : {}),
  };
}

function resolveWeapon(weaponId, ref, mapIni, mapSectionsLower) {
  const rulesSec = getRulesSectionObj(ref, weaponId);
  const mapSec = getMapSectionObj(mapIni, mapSectionsLower, weaponId);
  const merged = { ...(rulesSec || {}), ...(mapSec || {}) };
  const warheadId = normalizeNone(merged.Warhead);
  const whRules = warheadId ? getRulesSectionObj(ref, warheadId) : null;
  const whMap = warheadId ? getMapSectionObj(mapIni, mapSectionsLower, warheadId) : null;
  const whMerged = warheadId ? { ...(whRules || {}), ...(whMap || {}) } : null;

  const uiNameKey = normalizeNone(merged.UIName);
  const nameEn = uiNameKey ? ref.enCsf.get(uiNameKey) : (normalizeNone(merged.Name) || null);
  const nameZh = uiNameKey ? ref.zhCsf.get(uiNameKey) : null;

  return {
    id: weaponId,
    nameEn,
    nameZh,
    damage: numOrNull(merged.Damage),
    rof: numOrNull(merged.ROF),
    range: numOrNull(merged.Range),
    minimumRange: numOrNull(merged.MinimumRange),
    burst: numOrNull(merged.Burst),
    speed: numOrNull(merged.Speed),
    projectile: normalizeNone(merged.Projectile),
    warhead: warheadId,
    warheadDetails: whMerged
      ? {
          id: warheadId,
          cellSpread: numOrNull(whMerged.CellSpread),
          verses: whMerged.Verses || null,
          empTime: numOrNull(whMerged['EMP.Duration']),
          radiation: /^yes|true|1$/i.test(whMerged.Radiation || ''),
          temporal: /^yes|true|1$/i.test(whMerged.Temporal || ''),
          psychicDamage: /^yes|true|1$/i.test(whMerged.PsychicDamage || ''),
        }
      : null,
    report: normalizeNone(merged.Report),
    mapOverride: Boolean(mapSec),
  };
}

function extractMissionArsenal(missionMeta, mixes, ref) {
  const res = resolveFromMixes(mixes, missionMeta.mapFile);
  if (!res) {
    throw new Error(`Map file not found in MIX archives: ${missionMeta.mapFile}`);
  }

  const mapText = decodeTextBuffer(res.buffer);
  const mapIni = parseIni(mapText);
  const mapSectionsLower = new Map();
  for (const secName of mapIni.sectionOrder) {
    mapSectionsLower.set(secName.toLowerCase(), pairsToObject(mapIni.sections.get(secName)));
  }

  const basic = pairsToObject(mapIni.sections.get('Basic'));

  // Map-local type additions
  const mapTypeMembership = {
    buildings: new Set((mapIni.sections.get('BuildingTypes') || []).map(([, v]) => v)),
    vehicles: new Set((mapIni.sections.get('VehicleTypes') || []).map(([, v]) => v)),
    infantry: new Set((mapIni.sections.get('InfantryTypes') || []).map(([, v]) => v)),
    aircraft: new Set((mapIni.sections.get('AircraftTypes') || []).map(([, v]) => v)),
    superweapons: new Set((mapIni.sections.get('SuperWeaponTypes') || []).map(([, v]) => v)),
  };

  // [Houses] & [Countries]
  const housesList = mapIni.sections.get('Houses') || [];
  const countriesList = mapIni.sections.get('Countries') || [];
  const countryIdByIndex = new Map();
  for (const [idx, countryId] of countriesList) {
    countryIdByIndex.set(idx, countryId);
  }

  const houses = [];
  const houseById = new Map();
  const houseByCountry = new Map();

  for (const [idx, houseId] of housesList) {
    const houseSec = getMapSectionObj(mapIni, mapSectionsLower, houseId) || {};
    const countryId = houseSec.Country || countryIdByIndex.get(idx) || houseId.replace(/\s+House$/i, '');
    const countryMapSec = getMapSectionObj(mapIni, mapSectionsLower, countryId) || {};
    const parentCountryId = countryMapSec.ParentCountry || null;
    const countryRef = ref.rawRules.countries[countryId] || (parentCountryId ? ref.rawRules.countries[parentCountryId] : null);

    const countryUiKey = normalizeNone(countryMapSec.UIName) || countryRef?.uiNameKey || null;
    const nameEn = (countryUiKey && ref.enCsf.get(countryUiKey)) || countryRef?.nameEn || countryMapSec.Name || countryId;
    const nameZh = (countryUiKey && ref.zhCsf.get(countryUiKey)) || countryRef?.nameZh || null;

    const houseObj = {
      index: Number(idx),
      houseId,
      countryId,
      parentCountryId,
      side: countryMapSec.Side || countryRef?.side || null,
      nameEn,
      nameZh,
      color: houseSec.Color || countryMapSec.Color || countryRef?.color || null,
      edge: houseSec.Edge || null,
      iq: numOrNull(houseSec.IQ),
      techLevel: numOrNull(houseSec.TechLevel),
      credits: numOrNull(houseSec.Credits),
      percentBuilt: numOrNull(houseSec.PercentBuilt),
      playerControl: /^yes|true|1$/i.test(houseSec.PlayerControl || ''),
      isPlayer: houseId === basic.Player,
      allies: splitCsv(houseSec.Allies),
    };
    houses.push(houseObj);
    houseById.set(houseId, houseObj);
    if (!houseByCountry.has(countryId)) {
      houseByCountry.set(countryId, houseId);
    }
  }

  function resolveHouseName(rawHouse) {
    if (!rawHouse || rawHouse === '<none>') return null;
    if (houseById.has(rawHouse)) return rawHouse;
    if (houseByCountry.has(rawHouse)) return houseByCountry.get(rawHouse);
    const withHouse = `${rawHouse} House`;
    if (houseById.has(withHouse)) return withHouse;
    return rawHouse;
  }

  // Track usage of every unit/building across sections and houses
  const entityUsage = new Map(); // id -> { kindsFound: Set, sources: Set, houses: Map<houseId, {placedCount, upgradeCount, taskForceCount, teamCount, buildAtCount}> }

  function recordEntityUsage(entityId, houseId, sourceType, count = 1, kindHint = null) {
    if (!entityId || entityId === 'None' || entityId === '<none>') return;
    if (!entityUsage.has(entityId)) {
      entityUsage.set(entityId, {
        kindHint,
        sources: new Set(),
        houses: new Map(),
      });
    }
    const rec = entityUsage.get(entityId);
    if (!rec.kindHint && kindHint) rec.kindHint = kindHint;
    rec.sources.add(sourceType);

    const hKey = houseId || 'Unknown';
    if (!rec.houses.has(hKey)) {
      rec.houses.set(hKey, {
        placedCount: 0,
        upgradeCount: 0,
        taskForceCount: 0,
        teamCount: 0,
        buildAtCount: 0,
      });
    }
    const hRec = rec.houses.get(hKey);
    if (sourceType === 'placedUpgrades') hRec.upgradeCount += count;
    else if (sourceType === 'taskForces') hRec.taskForceCount += count;
    else if (sourceType === 'triggerBuildAt') hRec.buildAtCount += count;
    else hRec.placedCount += count;
  }

  // Placed aggregation per house
  const placedAgg = new Map(); // `${houseId}|${section}|${id}` -> agg
  function addPlacedAgg(houseId, sectionName, entityId, meta = {}) {
    const key = `${houseId}|${sectionName}|${entityId}`;
    if (!placedAgg.has(key)) {
      placedAgg.set(key, {
        houseId,
        section: sectionName,
        id: entityId,
        count: 0,
        upgrades: {},
        missions: new Set(),
        tags: new Set(),
      });
    }
    const entry = placedAgg.get(key);
    entry.count++;
    if (meta.mission && meta.mission !== 'None') entry.missions.add(meta.mission);
    if (meta.tag && meta.tag !== 'None') entry.tags.add(meta.tag);
    if (meta.upgrades) {
      for (const upg of meta.upgrades) {
        entry.upgrades[upg] = (entry.upgrades[upg] || 0) + 1;
      }
    }
  }

  // [Structures]
  let placedStructuresCount = 0;
  let placedUpgradesCount = 0;
  for (const [, val] of mapIni.sections.get('Structures') || []) {
    const p = val.split(',');
    const houseId = resolveHouseName(p[0]);
    const id = p[1];
    const tag = p[6];
    const upgrades = [p[12], p[13], p[14]].filter((u) => u && u !== 'None');
    placedStructuresCount++;
    recordEntityUsage(id, houseId, 'placedStructures', 1, 'building');
    for (const upg of upgrades) {
      placedUpgradesCount++;
      recordEntityUsage(upg, houseId, 'placedUpgrades', 1, 'building');
    }
    addPlacedAgg(houseId, 'structures', id, { tag, upgrades });
  }

  // [Units]
  let placedUnitsCount = 0;
  for (const [, val] of mapIni.sections.get('Units') || []) {
    const p = val.split(',');
    const houseId = resolveHouseName(p[0]);
    const id = p[1];
    const mission = p[6];
    const tag = p[7];
    placedUnitsCount++;
    recordEntityUsage(id, houseId, 'placedUnits', 1, 'vehicle');
    addPlacedAgg(houseId, 'units', id, { mission, tag });
  }

  // [Infantry]
  let placedInfantryCount = 0;
  for (const [, val] of mapIni.sections.get('Infantry') || []) {
    const p = val.split(',');
    const houseId = resolveHouseName(p[0]);
    const id = p[1];
    const mission = p[6];
    const tag = p[8];
    placedInfantryCount++;
    recordEntityUsage(id, houseId, 'placedInfantry', 1, 'infantry');
    addPlacedAgg(houseId, 'infantry', id, { mission, tag });
  }

  // [Aircraft]
  let placedAircraftCount = 0;
  for (const [, val] of mapIni.sections.get('Aircraft') || []) {
    const p = val.split(',');
    const houseId = resolveHouseName(p[0]);
    const id = p[1];
    const mission = p[6];
    const tag = p[7];
    placedAircraftCount++;
    recordEntityUsage(id, houseId, 'placedAircraft', 1, 'aircraft');
    addPlacedAgg(houseId, 'aircraft', id, { mission, tag });
  }

  // [TaskForces]
  const taskForces = [];
  const taskForceById = new Map();
  for (const [, tfId] of mapIni.sections.get('TaskForces') || []) {
    const tfPairs = mapIni.sections.get(tfId) || [];
    const tfObj = pairsToObject(tfPairs);
    const members = [];
    let totalCount = 0;
    for (const [k, v] of tfPairs) {
      if (!/^\d+$/.test(k)) continue;
      const [countStr, unitId] = v.split(',');
      const count = Number.parseInt(countStr, 10) || 0;
      if (!unitId) continue;
      totalCount += count;
      members.push({ count, unitId: unitId.trim() });
    }
    const tfEntry = {
      id: tfId,
      name: tfObj.Name || null,
      group: numOrNull(tfObj.Group),
      totalCount,
      members,
    };
    taskForces.push(tfEntry);
    taskForceById.set(tfId, tfEntry);
  }

  // [Actions] scan for TeamType spawns (actions 4, 7, 80), BuildAt (action 125), and SW triggers (34, 35, 134, 135)
  const triggeredTeamCounts = new Map();
  const actionBuildAt = [];
  const actionSuperWeapons = [];

  for (const [triggerId, val] of mapIni.sections.get('Actions') || []) {
    const p = val.split(',');
    const count = Number.parseInt(p[0], 10) || 0;
    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= p.length) break;
      const type = Number.parseInt(p[base], 10);
      const param1 = p[base + 1];
      const param2 = p[base + 2];
      const waypoint = p[base + 7];

      if (type === 4 || type === 7 || type === 80) {
        if (param2) {
          triggeredTeamCounts.set(param2, (triggeredTeamCounts.get(param2) || 0) + 1);
        }
      } else if (type === 125) {
        // Build At: param1 is house index, param2 is building ID
        const houseObj = houses.find((h) => String(h.index) === String(param1));
        const houseId = houseObj ? houseObj.houseId : `House#${param1}`;
        actionBuildAt.push({ triggerId, houseId, buildingId: param2, waypoint });
        recordEntityUsage(param2, houseId, 'triggerBuildAt', 1, 'building');
      } else if (type === 34 || type === 35 || type === 134 || type === 135) {
        const swIdx = Number.parseInt(param2, 10);
        const swDef = Number.isInteger(swIdx) ? ref.superweaponByIndex[swIdx] : null;
        if (swDef) {
          actionSuperWeapons.push({
            triggerId,
            actionType: type,
            swIndex: swIdx,
            superWeaponId: swDef.id,
            waypoint,
          });
        }
      }
    }
  }

  // [TeamTypes]
  const teamTypes = [];
  for (const [, ttId] of mapIni.sections.get('TeamTypes') || []) {
    const ttObj = getMapSectionObj(mapIni, mapSectionsLower, ttId) || {};
    const rawHouse = ttObj.House || null;
    const resolvedHouseId = resolveHouseName(rawHouse);
    const tfId = ttObj.TaskForce || null;
    const tf = tfId ? taskForceById.get(tfId) : null;

    if (tf) {
      for (const m of tf.members) {
        recordEntityUsage(m.unitId, resolvedHouseId, 'taskForces', m.count);
        const rec = entityUsage.get(m.unitId);
        const hRec = rec?.houses.get(resolvedHouseId || 'Unknown');
        if (hRec) hRec.teamCount += 1;
      }
    }

    teamTypes.push({
      id: ttId,
      name: ttObj.Name || null,
      rawHouse,
      houseId: resolvedHouseId,
      taskForceId: tfId,
      taskForceName: tf?.name || null,
      scriptId: ttObj.Script || null,
      waypoint: ttObj.Waypoint || null,
      techLevel: numOrNull(ttObj.TechLevel),
      veteranLevel: numOrNull(ttObj.VeteranLevel),
      max: numOrNull(ttObj.Max),
      full: /^yes|true|1$/i.test(ttObj.Full || ''),
      reinforce: /^yes|true|1$/i.test(ttObj.Reinforce || ''),
      prebuild: /^yes|true|1$/i.test(ttObj.Prebuild || ''),
      autocreate: /^yes|true|1$/i.test(ttObj.Autocreate || ''),
      droppod: /^yes|true|1$/i.test(ttObj.Droppod || ''),
      suicide: /^yes|true|1$/i.test(ttObj.Suicide || ''),
      tag: normalizeNone(ttObj.Tag),
      triggeredCount: triggeredTeamCounts.get(ttId) || 0,
      members: tf ? tf.members : [],
    });
  }

  // Resolve all used entities
  const resolvedEntities = new Map();
  const weaponUsedBy = new Map(); // weaponId -> Set<entityId>
  const superWeaponSources = new Map(); // swId -> { buildings: [], triggerActions: [], mapAdded: boolean }

  function ensureSwSource(swId) {
    if (!superWeaponSources.has(swId)) {
      superWeaponSources.set(swId, {
        buildings: [],
        triggerActions: [],
        mapAdded: false,
      });
    }
    return superWeaponSources.get(swId);
  }

  for (const [entityId, usage] of entityUsage.entries()) {
    const resolved = resolveEntity(entityId, ref, mapIni, mapSectionsLower, mapTypeMembership, usage.kindHint);
    const housesObj = {};
    for (const [hId, counts] of usage.houses.entries()) {
      housesObj[hId] = counts;
    }
    resolved.sources = [...usage.sources].sort();
    resolved.houses = housesObj;
    resolvedEntities.set(entityId, resolved);

    // Collect weapons
    if (resolved.weapons) {
      for (const wId of Object.values(resolved.weapons)) {
        if (!wId) continue;
        if (!weaponUsedBy.has(wId)) weaponUsedBy.set(wId, new Set());
        weaponUsedBy.get(wId).add(entityId);
      }
    }

    // Collect superweapons attached to buildings present on map
    if (resolved.superWeapons && resolved.superWeapons.length > 0) {
      const buildingHouses = Object.keys(housesObj).filter((h) => h !== 'Unknown');
      for (let slotIdx = 0; slotIdx < resolved.superWeapons.length; slotIdx++) {
        const swId = resolved.superWeapons[slotIdx];
        const swRec = ensureSwSource(swId);
        swRec.buildings.push({
          buildingId: resolved.id,
          buildingNameEn: resolved.nameEn,
          buildingNameZh: resolved.nameZh,
          slot: slotIdx === 0 ? 'SuperWeapon' : 'SuperWeapon2',
          houses: buildingHouses,
        });
      }
    }
  }

  // Also include map-added [SuperWeaponTypes] and trigger-referenced SWs
  for (const swId of mapTypeMembership.superweapons) {
    ensureSwSource(swId).mapAdded = true;
  }
  for (const act of actionSuperWeapons) {
    ensureSwSource(act.superWeaponId).triggerActions.push({
      triggerId: act.triggerId,
      actionType: act.actionType,
      waypoint: act.waypoint,
    });
  }

  // Enrich TaskForces & TeamTypes members with EN/ZH names
  for (const tf of taskForces) {
    tf.members = tf.members.map((m) => {
      const ent = resolvedEntities.get(m.unitId);
      return {
        ...m,
        kind: ent?.kind || null,
        nameEn: ent?.nameEn || null,
        nameZh: ent?.nameZh || null,
      };
    });
  }
  for (const tt of teamTypes) {
    tt.members = tt.members.map((m) => {
      const ent = resolvedEntities.get(m.unitId);
      return {
        ...m,
        kind: ent?.kind || null,
        nameEn: ent?.nameEn || null,
        nameZh: ent?.nameZh || null,
      };
    });
  }

  // Build placedByHouse view with resolved names
  const placedByHouse = {};
  for (const h of houses) {
    placedByHouse[h.houseId] = { structures: [], units: [], infantry: [], aircraft: [] };
  }
  for (const entry of placedAgg.values()) {
    if (!placedByHouse[entry.houseId]) {
      placedByHouse[entry.houseId] = { structures: [], units: [], infantry: [], aircraft: [] };
    }
    const ent = resolvedEntities.get(entry.id);
    const out = {
      id: entry.id,
      nameEn: ent?.nameEn || null,
      nameZh: ent?.nameZh || null,
      count: entry.count,
      ...(Object.keys(entry.upgrades).length > 0 ? { upgrades: entry.upgrades } : {}),
      ...(entry.missions.size > 0 ? { missions: [...entry.missions].sort() } : {}),
      ...(entry.tags.size > 0 ? { tags: [...entry.tags].sort() } : {}),
    };
    placedByHouse[entry.houseId][entry.section].push(out);
  }
  for (const hSec of Object.values(placedByHouse)) {
    for (const key of ['structures', 'units', 'infantry', 'aircraft']) {
      hSec[key].sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
    }
  }

  // Build categorized arsenal lists
  const arsenalInfantry = [];
  const arsenalVehicles = [];
  const arsenalAircraft = [];
  const arsenalBuildings = [];

  for (const ent of resolvedEntities.values()) {
    if (ent.kind === 'infantry') arsenalInfantry.push(ent);
    else if (ent.kind === 'vehicle') arsenalVehicles.push(ent);
    else if (ent.kind === 'aircraft') arsenalAircraft.push(ent);
    else if (ent.kind === 'building') arsenalBuildings.push(ent);
    else arsenalVehicles.push(ent);
  }

  const sortById = (a, b) => a.id.localeCompare(b.id);
  arsenalInfantry.sort(sortById);
  arsenalVehicles.sort(sortById);
  arsenalAircraft.sort(sortById);
  arsenalBuildings.sort(sortById);

  // Resolve SuperWeapons
  const arsenalSuperWeapons = [];
  for (const [swId, src] of superWeaponSources.entries()) {
    const resolvedSw = resolveEntity(swId, ref, mapIni, mapSectionsLower, mapTypeMembership, 'superweapon');
    const swHouses = new Set();
    for (const b of src.buildings) {
      for (const h of b.houses) swHouses.add(h);
    }
    resolvedSw.grantedByBuildings = src.buildings;
    resolvedSw.houses = [...swHouses].sort();
    if (src.triggerActions.length > 0) resolvedSw.triggerActions = src.triggerActions;
    if (src.mapAdded) resolvedSw.mapAdded = true;
    arsenalSuperWeapons.push(resolvedSw);
  }
  arsenalSuperWeapons.sort(sortById);

  // Resolve Weapons
  const arsenalWeapons = [];
  for (const [wId, userSet] of weaponUsedBy.entries()) {
    const w = resolveWeapon(wId, ref, mapIni, mapSectionsLower);
    w.usedBy = [...userSet].sort();
    arsenalWeapons.push(w);
  }
  arsenalWeapons.sort(sortById);

  // Compute missing name counts (excluding pure map dummies/scenery if helpful, plus total)
  const allCombatAndBuildings = [
    ...arsenalInfantry,
    ...arsenalVehicles,
    ...arsenalAircraft,
    ...arsenalBuildings,
    ...arsenalSuperWeapons,
  ];
  const missingEnIds = allCombatAndBuildings.filter((e) => !e.nameEn).map((e) => e.id);
  const missingZhIds = allCombatAndBuildings.filter((e) => !e.nameZh).map((e) => e.id);

  return {
    missionId: missionMeta.missionId,
    faction: 'foehn',
    category: missionMeta.category,
    act: missionMeta.act,
    order: missionMeta.order,
    mapFile: missionMeta.mapFile,
    sourceArchive: res.sourceArchive,
    generatedAt: new Date().toISOString(),
    sources: {
      gameDir: GAME_DIR,
      mixPrecedence: MIX_PRECEDENCE,
      rulesSource: `${ref.rulesSourceArchive}/rulesmo.ini`,
      rawRulesUnits: 'sources/lore/raw_rules_units.json',
      csfFiles: [
        'en_ra2md.json',
        'en_stringtable00.json',
        'en_stringtable01.json',
        'zh_ra2md.json',
        'zh_stringtable10.json',
        'zh_stringtable09.json',
        'zh_stringtable11.json',
      ],
    },
    basic: {
      name: basic.Name || null,
      brief: basic.Brief || null,
      playerHouse: basic.Player || null,
      gameMode: basic.GameMode || null,
      theme: basic.Theme || null,
      official: /^yes|true|1$/i.test(basic.Official || ''),
    },
    stats: {
      houseCount: houses.length,
      placedStructures: placedStructuresCount,
      placedStructureUpgrades: placedUpgradesCount,
      placedUnits: placedUnitsCount,
      placedInfantry: placedInfantryCount,
      placedAircraft: placedAircraftCount,
      taskForceCount: taskForces.length,
      teamTypeCount: teamTypes.length,
      uniqueEntities: {
        total: allCombatAndBuildings.length,
        infantry: arsenalInfantry.length,
        vehicles: arsenalVehicles.length,
        aircraft: arsenalAircraft.length,
        buildings: arsenalBuildings.length,
        superweapons: arsenalSuperWeapons.length,
        weapons: arsenalWeapons.length,
      },
      missingEnCount: missingEnIds.length,
      missingZhCount: missingZhIds.length,
      missingEnIds,
      missingZhIds,
    },
    houses,
    placedByHouse,
    taskForces,
    teamTypes,
    ...(actionBuildAt.length > 0 ? { actionBuildAt } : {}),
    arsenal: {
      infantry: arsenalInfantry,
      vehicles: arsenalVehicles,
      aircraft: arsenalAircraft,
      buildings: arsenalBuildings,
      superweapons: arsenalSuperWeapons,
      weapons: arsenalWeapons,
    },
  };
}

function main() {
  const mixes = MIX_PRECEDENCE.map((name) => {
    const fullPath = path.join(GAME_DIR, name);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Required MIX archive not found: ${fullPath}`);
    }
    return loadMixArchive(fullPath);
  });

  const ref = loadReferenceData(mixes);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const report = [];
  for (const missionMeta of ref.missionCatalog) {
    const doc = extractMissionArsenal(missionMeta, mixes, ref);
    const outPath = path.join(OUT_DIR, `${missionMeta.missionId}.json`);
    fs.writeFileSync(outPath, JSON.stringify(doc, null, 2) + '\n', 'utf8');
    report.push({
      missionId: doc.missionId,
      sourceArchive: doc.sourceArchive,
      bytes: fs.statSync(outPath).size,
      stats: doc.stats,
    });
  }

  console.log(JSON.stringify({
    outDir: OUT_DIR,
    missionCount: report.length,
    missions: report,
  }, null, 2));
}

main();
