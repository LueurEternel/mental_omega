import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_ROOT = process.env.MO_GAME_ROOT || 'D:\\Mental Omega';
const OUT_DIR = path.join(PROJECT_ROOT, 'sources', 'mission_arsenals', 'soviet');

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

function tsMixHash(filename) {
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

  for (let i = 0; i < cFiles; i++) {
    const base = 10 + i * 12;
    const id = buf.readUInt32LE(base);
    const offset = buf.readUInt32LE(base + 4);
    const size = buf.readUInt32LE(base + 8);
    if (offset === 0xffffffff || size === 0xffffffff) {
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

// --- Text / INI Parsers ---

function decodeTextBuffer(buf) {
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return buf.subarray(2).toString('utf16le');
  }
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    return buf.subarray(3).toString('utf8');
  }
  return buf.toString('utf8');
}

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

function buildCaseInsensitiveSectionLookup(sections) {
  const byUpper = new Map();
  for (const [secName, entries] of sections.entries()) {
    const upper = secName.toUpperCase();
    const obj = entriesToObject(entries);
    if (!byUpper.has(upper)) {
      byUpper.set(upper, { name: secName, obj, entries });
    } else {
      Object.assign(byUpper.get(upper).obj, obj);
      byUpper.get(upper).entries.push(...entries);
    }
  }
  return byUpper;
}

function getFieldCI(obj, fieldName) {
  if (!obj) return undefined;
  if (Object.prototype.hasOwnProperty.call(obj, fieldName)) return obj[fieldName];
  const low = fieldName.toLowerCase();
  for (const [k, v] of Object.entries(obj)) {
    if (k.toLowerCase() === low) return v;
  }
  return undefined;
}

function splitCsv(val) {
  if (!val) return [];
  return val.split(',').map((s) => s.trim()).filter(Boolean);
}

function parseBool(val) {
  if (val === undefined || val === null) return null;
  const low = String(val).trim().toLowerCase();
  if (low === 'yes' || low === 'true' || low === '1') return true;
  if (low === 'no' || low === 'false' || low === '0') return false;
  return null;
}

function parseNum(val) {
  if (val === undefined || val === null || val === '') return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

// --- CSF Lookup ---

function buildCsfLookup(filePaths) {
  const exact = new Map();
  const lower = new Map();
  for (const filePath of filePaths) {
    if (!fs.existsSync(filePath)) continue;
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
      if (lower.has(low)) return lower.get(low);
      return null;
    },
  };
}

// --- Soviet Mission Collection ---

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

  const sovendMo = entriesToObject(moSections.get('SOVEND.MAP') || []);
  if (Object.keys(sovendMo).length === 0) {
    throw new Error('Could not find [SOVEND.MAP] in missionmo.ini');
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

// --- Resolution Helpers ---

function resolveUiString(uiKey, csfLookup) {
  if (!uiKey) return null;
  if (/^TXT_NONE$/i.test(uiKey)) return '';
  if (/^NOSTR:/i.test(uiKey)) return uiKey.slice(6);
  const val = csfLookup.get(uiKey);
  return val !== undefined ? val : null;
}

function buildRulesContext(rawRulesUnits, rulesIniSections, enCsf, zhCsf) {
  const catalogByUpper = new Map();
  for (const kindKey of ['infantry', 'vehicles', 'aircraft', 'buildings', 'superweapons']) {
    for (const item of rawRulesUnits.catalog[kindKey] || []) {
      catalogByUpper.set(item.id.toUpperCase(), item);
    }
  }

  const countriesList = [];
  const countriesByUpper = new Map();
  const countriesByListIndex = new Map();
  for (const [id, c] of Object.entries(rawRulesUnits.countries || {})) {
    countriesList.push(c);
    countriesByUpper.set(id.toUpperCase(), c);
    if (c.listIndex !== null && c.listIndex !== undefined) {
      countriesByListIndex.set(c.listIndex, c);
    }
  }

  const superweaponIndexList = (rawRulesUnits.catalog.superweapons || []).map((s) => s.id);
  const rulesSectionsUpper = buildCaseInsensitiveSectionLookup(rulesIniSections);

  return {
    catalogByUpper,
    countriesList,
    countriesByUpper,
    countriesByListIndex,
    superweaponIndexList,
    rulesSectionsUpper,
    enCsf,
    zhCsf,
  };
}

function extractMapArsenal(mission, mapText, mapSource, ctx) {
  const mapSections = parseIniSections(mapText, { stripInlineComments: true });
  const mapSectionsRaw = parseIniSections(mapText, { stripInlineComments: false });
  const mapUpper = buildCaseInsensitiveSectionLookup(mapSections);

  const basic = entriesToObject(mapSections.get('Basic') || []);

  // Build map-local type declarations (e.g., [BuildingTypes], [VehicleTypes], etc.)
  const mapDeclaredKind = new Map();
  for (const [secName, kind] of [
    ['INFANTRYTYPES', 'infantry'],
    ['VEHICLETYPES', 'vehicle'],
    ['AIRCRAFTTYPES', 'aircraft'],
    ['BUILDINGTYPES', 'building'],
    ['SUPERWEAPONTYPES', 'superweapon'],
  ]) {
    const sec = mapUpper.get(secName);
    if (sec) {
      for (const [, val] of sec.entries) {
        if (val) mapDeclaredKind.set(val.toUpperCase(), kind);
      }
    }
  }

  // Build map-local superweapon index list (rulesmo base + map [SuperWeaponTypes] additions/overrides)
  const swIndexList = [...ctx.superweaponIndexList];
  const mapSwTypeSec = mapUpper.get('SUPERWEAPONTYPES');
  if (mapSwTypeSec) {
    for (const [k, v] of mapSwTypeSec.entries) {
      const idx = Number.parseInt(k, 10);
      if (Number.isFinite(idx) && v) {
        swIndexList[idx] = v;
      }
    }
  }

  // Helper: resolve country metadata (with map-local [Country] overrides)
  const resolveCountryInfo = (countryId) => {
    if (!countryId) return null;
    const up = countryId.toUpperCase();
    const base = ctx.countriesByUpper.get(up) || null;
    const mapCountrySec = mapUpper.get(up)?.obj || null;
    const parentCountryId = getFieldCI(mapCountrySec, 'ParentCountry');
    const parentBase = parentCountryId ? ctx.countriesByUpper.get(parentCountryId.toUpperCase()) : null;
    const uiKey = getFieldCI(mapCountrySec, 'UIName') || base?.uiNameKey || parentBase?.uiNameKey || null;
    const nameEn = resolveUiString(uiKey, ctx.enCsf) || base?.nameEn || getFieldCI(mapCountrySec, 'Name') || parentBase?.nameEn || countryId;
    const nameZh = resolveUiString(uiKey, ctx.zhCsf) || base?.nameZh || parentBase?.nameZh || null;
    return {
      country_id: countryId,
      side: getFieldCI(mapCountrySec, 'Side') || base?.side || parentBase?.side || null,
      parent_country: parentCountryId || null,
      name_en: nameEn,
      name_zh: nameZh,
    };
  };

  // Helper: resolve SuperWeapon by ID (checking map-local section first, then raw_rules_units)
  const resolveSuperWeapon = (swId) => {
    if (!swId || /^none$/i.test(swId)) return null;
    const up = swId.toUpperCase();
    const rulesSw = ctx.catalogByUpper.get(up);
    const mapSw = mapUpper.get(up)?.obj || null;
    const hasOverride = Boolean(mapSw);

    const uiKey = getFieldCI(mapSw, 'UIName') ?? rulesSw?.uiNameKey ?? null;
    let nameEn = resolveUiString(uiKey, ctx.enCsf);
    let nameZh = resolveUiString(uiKey, ctx.zhCsf);
    if (nameEn === null) nameEn = getFieldCI(mapSw, 'Name') ?? rulesSw?.nameEn ?? rulesSw?.rawName ?? null;
    if (nameZh === null && !getFieldCI(mapSw, 'UIName')) nameZh = rulesSw?.nameZh ?? null;

    return {
      id: rulesSw?.id || swId,
      name_en: nameEn,
      name_zh: nameZh,
      ui_name_key: uiKey,
      raw_name: getFieldCI(mapSw, 'Name') ?? rulesSw?.rawName ?? null,
      type: getFieldCI(mapSw, 'Type') ?? rulesSw?.type ?? null,
      recharge_time: parseNum(getFieldCI(mapSw, 'RechargeTime')) ?? rulesSw?.rechargeTime ?? null,
      map_override: hasOverride,
    };
  };

  // Helper: resolve Weapon stats by ID (checking map-local section first, then rulesmo.ini)
  const resolveWeapon = (weaponId) => {
    if (!weaponId || /^none$/i.test(weaponId)) return null;
    const up = weaponId.toUpperCase();
    const rulesW = ctx.rulesSectionsUpper.get(up)?.obj || null;
    const mapW = mapUpper.get(up)?.obj || null;
    const getW = (field) => getFieldCI(mapW, field) ?? getFieldCI(rulesW, field) ?? null;

    return {
      id: weaponId,
      damage: parseNum(getW('Damage')),
      rof: parseNum(getW('ROF')),
      range: parseNum(getW('Range')),
      warhead: getW('Warhead'),
      projectile: getW('Projectile'),
      burst: parseNum(getW('Burst')),
      report: getW('Report'),
      map_override: Boolean(mapW),
    };
  };

  // Helper: resolve Entity (Infantry/Vehicle/Aircraft/Building) by ID
  const resolvedEntityCache = new Map();
  const resolveEntity = (rawId, fallbackKind = null) => {
    if (!rawId) return null;
    const up = rawId.toUpperCase();
    const cacheKey = `${up}|${fallbackKind || ''}`;
    if (resolvedEntityCache.has(cacheKey)) return resolvedEntityCache.get(cacheKey);

    const rulesItem = ctx.catalogByUpper.get(up) || null;
    const mapEntry = mapUpper.get(up);
    const mapSec = mapEntry?.obj || null;
    const hasOverride = Boolean(mapSec);

    const kind = rulesItem?.kind || mapDeclaredKind.get(up) || fallbackKind || 'unknown';
    const mapUiKey = getFieldCI(mapSec, 'UIName');
    const uiKey = mapUiKey ?? rulesItem?.uiNameKey ?? null;

    let nameEn = resolveUiString(uiKey, ctx.enCsf);
    let nameZh = resolveUiString(uiKey, ctx.zhCsf);

    const isDummyOrEmptyUi = !uiKey || /^TXT_NONE$/i.test(uiKey) || /^NAME:(EMPTY|DUMMYDUMMY)$/i.test(uiKey);
    if (nameEn === null || nameEn === '') {
      const fallbackEn = getFieldCI(mapSec, 'Name') ?? rulesItem?.nameEn ?? rulesItem?.rawName ?? null;
      if (fallbackEn) nameEn = fallbackEn;
    }
    if ((nameZh === null || nameZh === '') && isDummyOrEmptyUi) {
      if (rulesItem?.nameZh) nameZh = rulesItem.nameZh;
    }

    const rawName = getFieldCI(mapSec, 'Name') ?? rulesItem?.rawName ?? null;
    const category = getFieldCI(mapSec, 'Category') ?? rulesItem?.category ?? null;
    const buildLimit = parseNum(getFieldCI(mapSec, 'BuildLimit')) ?? rulesItem?.buildLimit ?? null;
    const heroFlag = parseBool(getFieldCI(mapSec, 'Hero'));
    const isHero = Boolean(
      heroFlag === true ||
      category === 'VIP' ||
      buildLimit === 1 ||
      (rulesItem?.isHero && heroFlag !== false)
    );

    const normalizeWeapon = (w) => (!w || /^none$/i.test(String(w).trim()) ? null : String(w).trim());
    const primaryId = normalizeWeapon(
      getFieldCI(mapSec, 'Primary') !== undefined ? getFieldCI(mapSec, 'Primary') : rulesItem?.primary
    );
    const secondaryId = normalizeWeapon(
      getFieldCI(mapSec, 'Secondary') !== undefined ? getFieldCI(mapSec, 'Secondary') : rulesItem?.secondary
    );
    const elitePrimaryId = normalizeWeapon(
      getFieldCI(mapSec, 'ElitePrimary') !== undefined ? getFieldCI(mapSec, 'ElitePrimary') : rulesItem?.elitePrimary
    );

    const swRaw = getFieldCI(mapSec, 'SuperWeapon') !== undefined
      ? getFieldCI(mapSec, 'SuperWeapon')
      : rulesItem?.superWeapon;
    const swId = !swRaw || /^none$/i.test(String(swRaw).trim()) ? null : String(swRaw).trim();

    const techLevel = parseNum(getFieldCI(mapSec, 'TechLevel')) ?? rulesItem?.techLevel ?? null;
    const cost = parseNum(getFieldCI(mapSec, 'Cost')) ?? rulesItem?.cost ?? null;
    const strength = parseNum(getFieldCI(mapSec, 'Strength')) ?? rulesItem?.strength ?? null;
    const image = getFieldCI(mapSec, 'Image') ?? rulesItem?.image ?? null;

    const ownerFactions = getFieldCI(mapSec, 'Owner') !== undefined
      ? splitCsv(getFieldCI(mapSec, 'Owner'))
      : (rulesItem?.owner ?? []);

    const result = {
      id: rulesItem?.id || mapEntry?.name || rawId,
      kind,
      category,
      is_hero: isHero,
      name_en: nameEn === '' ? null : nameEn,
      name_zh: nameZh === '' ? null : nameZh,
      ui_name_key: uiKey,
      raw_name: rawName,
      owner_factions: ownerFactions,
      tech_level: techLevel,
      cost,
      strength,
      image,
      weapons: {
        primary: primaryId,
        secondary: secondaryId,
        elite_primary: elitePrimaryId,
      },
      superweapon: resolveSuperWeapon(swId),
      map_override: hasOverride,
    };

    resolvedEntityCache.set(cacheKey, result);
    return result;
  };

  // --- 1. Parse [Houses] ---
  const houses = [];
  const houseNamesSeen = new Set();
  for (const [, houseName] of mapSections.get('Houses') || []) {
    if (!houseName) continue;
    houseNamesSeen.add(houseName);
    const hEntries = mapSections.get(houseName) || mapUpper.get(houseName.toUpperCase())?.entries || [];
    const hObj = entriesToObject(hEntries);
    const baseNodes = [];
    for (const [k, v] of hEntries) {
      if (/^\d{3,}$/.test(k) && v.includes(',')) {
        const [bId, bx, by] = v.split(',');
        if (bId) {
          baseNodes.push({
            building_id: bId.trim(),
            x: parseNum(bx),
            y: parseNum(by),
          });
        }
      }
    }

    const countryInfo = resolveCountryInfo(hObj.Country);
    houses.push({
      house_id: houseName,
      country: hObj.Country ?? null,
      country_name_en: countryInfo?.name_en ?? null,
      country_name_zh: countryInfo?.name_zh ?? null,
      side: countryInfo?.side ?? null,
      player_control: parseBool(hObj.PlayerControl) ?? false,
      is_basic_player: basic.Player ? basic.Player.toLowerCase() === houseName.toLowerCase() : false,
      allies: splitCsv(hObj.Allies),
      color: hObj.Color ?? null,
      edge: hObj.Edge ?? null,
      iq: parseNum(hObj.IQ),
      tech_level: parseNum(hObj.TechLevel),
      credits: parseNum(hObj.Credits),
      percent_built: parseNum(hObj.PercentBuilt),
      base_nodes_count: baseNodes.length,
      base_nodes: baseNodes,
    });
  }

  // For Co-Op maps without [Houses], build coop_house_context from MentalOmegaMaps.ini
  let coopHouseContext = null;
  if (mission.coop_meta) {
    const disallowedIndices = new Set(
      splitCsv(mission.coop_meta.DisallowedPlayerSides).map((s) => Number.parseInt(s, 10)).filter(Number.isFinite)
    );
    const allowedCountries = ctx.countriesList
      .filter((c) => c.multiplay === 'yes' && !disallowedIndices.has(c.listIndex))
      .map((c) => ({
        country_id: c.id,
        list_index: c.listIndex,
        side: c.side,
        name_en: c.nameEn,
        name_zh: c.nameZh,
      }));
    const enemyHouses = [];
    for (const [k, v] of Object.entries(mission.coop_meta)) {
      if (/^EnemyHouse\d+$/i.test(k)) {
        const [cIdxStr, teamIdxStr, difficultyStr] = v.split(',');
        const cIdx = Number.parseInt(cIdxStr, 10);
        const c = ctx.countriesByListIndex.get(cIdx);
        enemyHouses.push({
          key: k,
          country_index: cIdx,
          country_id: c?.id ?? null,
          name_en: c?.nameEn ?? null,
          name_zh: c?.nameZh ?? null,
          side: c?.side ?? null,
          raw: v,
        });
      }
    }
    coopHouseContext = {
      min_players: parseNum(mission.coop_meta.MinPlayers),
      max_players: parseNum(mission.coop_meta.MaxPlayers),
      allowed_player_countries: allowedCountries,
      enemy_houses: enemyHouses,
    };
  }

  // --- 2. Parse [Structures], [Units], [Infantry], [Aircraft] ---
  const parsePlacedSection = (sectionName, defaultKind, { hasUpgrades = false } = {}) => {
    const entries = mapSections.get(sectionName) || [];
    const byId = new Map();
    let totalCount = 0;

    for (const [, val] of entries) {
      const parts = val.split(',');
      const house = (parts[0] || '').trim() || 'Unknown';
      const rawId = (parts[1] || '').trim();
      if (!rawId) continue;
      totalCount++;

      const resolved = resolveEntity(rawId, defaultKind);
      const key = resolved.id.toUpperCase();
      if (!byId.has(key)) {
        byId.set(key, {
          ...resolved,
          total_count: 0,
          houses: {},
          ...(hasUpgrades ? { upgrades_attached: new Map() } : {}),
        });
      }
      const bucket = byId.get(key);
      bucket.total_count++;
      bucket.houses[house] = (bucket.houses[house] || 0) + 1;

      if (hasUpgrades) {
        for (const upgRaw of [parts[12], parts[13], parts[14]]) {
          const upgId = (upgRaw || '').trim();
          if (!upgId || /^none$/i.test(upgId)) continue;
          const upgRes = resolveEntity(upgId, 'building');
          const upgKey = upgRes.id.toUpperCase();
          if (!bucket.upgrades_attached.has(upgKey)) {
            bucket.upgrades_attached.set(upgKey, {
              id: upgRes.id,
              name_en: upgRes.name_en,
              name_zh: upgRes.name_zh,
              ui_name_key: upgRes.ui_name_key,
              superweapon: upgRes.superweapon,
              count: 0,
              houses: {},
            });
          }
          const uBucket = bucket.upgrades_attached.get(upgKey);
          uBucket.count++;
          uBucket.houses[house] = (uBucket.houses[house] || 0) + 1;
        }
      }
    }

    const uniqueTypes = [...byId.values()]
      .map((item) => {
        if (hasUpgrades) {
          const upgrades = [...item.upgrades_attached.values()];
          return {
            ...item,
            upgrades_attached: upgrades,
          };
        }
        return item;
      })
      .sort((a, b) => b.total_count - a.total_count || a.id.localeCompare(b.id));

    return {
      total_count: totalCount,
      unique_count: uniqueTypes.length,
      unique_types: uniqueTypes,
    };
  };

  const structures = parsePlacedSection('Structures', 'building', { hasUpgrades: true });
  const units = parsePlacedSection('Units', 'vehicle');
  const infantry = parsePlacedSection('Infantry', 'infantry');
  const aircraft = parsePlacedSection('Aircraft', 'aircraft');

  // --- 3. Parse [TaskForces] ---
  const taskForceItems = [];
  const taskForceById = new Map();
  const tfUniqueUnits = new Map();

  for (const [, tfId] of mapSections.get('TaskForces') || []) {
    if (!tfId) continue;
    const tfEntries = mapSectionsRaw.get(tfId) || [];
    const tfObj = entriesToObject(tfEntries);
    const members = [];

    for (const [k, v] of tfEntries) {
      if (!/^\d+$/.test(k)) continue;
      const commaIdx = v.indexOf(',');
      if (commaIdx === -1) continue;
      const count = Number.parseInt(v.slice(0, commaIdx).trim(), 10) || 1;
      const unitId = v.slice(commaIdx + 1).trim();
      if (!unitId) continue;

      const resolved = resolveEntity(unitId, null);
      members.push({
        count,
        unit_id: resolved.id,
        kind: resolved.kind,
        category: resolved.category,
        is_hero: resolved.is_hero,
        name_en: resolved.name_en,
        name_zh: resolved.name_zh,
        ui_name_key: resolved.ui_name_key,
        weapons: resolved.weapons,
        superweapon: resolved.superweapon,
        map_override: resolved.map_override,
      });

      const uKey = resolved.id.toUpperCase();
      if (!tfUniqueUnits.has(uKey)) {
        tfUniqueUnits.set(uKey, {
          ...resolved,
          task_force_refs: 0,
          total_member_count: 0,
        });
      }
      const agg = tfUniqueUnits.get(uKey);
      agg.task_force_refs++;
      agg.total_member_count += count;
    }

    const tfItem = {
      id: tfId,
      name: tfObj.Name ?? null,
      group: parseNum(tfObj.Group),
      members,
    };
    taskForceItems.push(tfItem);
    taskForceById.set(tfId, tfItem);
  }

  // --- 4. Parse [TeamTypes] ---
  const teamTypeItems = [];
  const tfHouseCounts = new Map(); // unitKey -> { houseName: count }

  for (const [, ttId] of mapSections.get('TeamTypes') || []) {
    if (!ttId) continue;
    const ttObj = entriesToObject(mapSectionsRaw.get(ttId) || []);
    const tfId = ttObj.TaskForce || null;
    const tf = tfId ? taskForceById.get(tfId) : null;
    const house = ttObj.House || null;

    if (tf && house) {
      for (const mem of tf.members) {
        const uKey = mem.unit_id.toUpperCase();
        if (!tfHouseCounts.has(uKey)) tfHouseCounts.set(uKey, {});
        const mapH = tfHouseCounts.get(uKey);
        mapH[house] = (mapH[house] || 0) + mem.count;
      }
    }

    teamTypeItems.push({
      id: ttId,
      name: ttObj.Name ?? null,
      house,
      task_force_id: tfId,
      task_force_name: tf?.name ?? null,
      script: ttObj.Script ?? null,
      tag: ttObj.Tag ?? null,
      waypoint: ttObj.Waypoint ?? null,
      veteran_level: parseNum(ttObj.VeteranLevel),
      max: parseNum(ttObj.Max),
      full: parseBool(ttObj.Full),
      reinforce: parseBool(ttObj.Reinforce),
      prebuild: parseBool(ttObj.Prebuild),
      autocreate: parseBool(ttObj.Autocreate),
      is_base_defense: parseBool(ttObj.IsBaseDefense),
      members: tf ? tf.members : [],
    });
  }

  // --- 5. Parse Trigger Actions for Superweapons (Actions 33, 34, 35) ---
  const triggerById = new Map();
  for (const [tid, val] of mapSectionsRaw.get('Triggers') || []) {
    const parts = val.split(',');
    triggerById.set(tid, {
      id: tid,
      house: parts[0] ?? '',
      name: parts[2] ?? '',
    });
  }

  const triggerSuperweapons = [];
  for (const [tid, val] of mapSectionsRaw.get('Actions') || []) {
    const parts = val.split(',');
    const count = Number.parseInt(parts[0] ?? '0', 10);
    const trig = triggerById.get(tid);
    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      const actionType = Number.parseInt(parts[base], 10);
      if (actionType === 33 || actionType === 34 || actionType === 35) {
        const swIdx = Number.parseInt(parts[base + 2], 10);
        const swId = Number.isFinite(swIdx) ? swIndexList[swIdx] : null;
        if (swId) {
          triggerSuperweapons.push({
            action_type: actionType,
            trigger_id: tid,
            trigger_name: trig?.name ?? null,
            house: trig?.house ?? null,
            superweapon_index: swIdx,
            superweapon: resolveSuperWeapon(swId),
          });
        }
      }
    }
  }

  // --- 6. Build Consolidated Arsenal Summary ---
  const allEntitiesMap = new Map();
  const ensureEntity = (ent) => {
    const key = ent.id.toUpperCase();
    if (!allEntitiesMap.has(key)) {
      allEntitiesMap.set(key, {
        id: ent.id,
        kind: ent.kind,
        category: ent.category,
        is_hero: ent.is_hero,
        name_en: ent.name_en,
        name_zh: ent.name_zh,
        ui_name_key: ent.ui_name_key,
        raw_name: ent.raw_name,
        owner_factions: ent.owner_factions,
        tech_level: ent.tech_level,
        cost: ent.cost,
        strength: ent.strength,
        image: ent.image,
        weapons: ent.weapons,
        superweapon: ent.superweapon,
        map_override: ent.map_override,
        sources: new Set(),
        placed_count: 0,
        taskforce_member_count: 0,
        houses: {},
      });
    }
    return allEntitiesMap.get(key);
  };

  for (const [secLabel, sectionObj] of [
    ['structures', structures],
    ['units', units],
    ['infantry', infantry],
    ['aircraft', aircraft],
  ]) {
    for (const item of sectionObj.unique_types) {
      const target = ensureEntity(item);
      target.sources.add(secLabel);
      target.placed_count += item.total_count;
      for (const [h, cnt] of Object.entries(item.houses)) {
        target.houses[h] = (target.houses[h] || 0) + cnt;
      }
      if (item.upgrades_attached) {
        for (const upg of item.upgrades_attached) {
          const upgResolved = resolveEntity(upg.id, 'building');
          const uTarget = ensureEntity(upgResolved);
          uTarget.sources.add('structure_upgrades');
          uTarget.placed_count += upg.count;
          for (const [h, cnt] of Object.entries(upg.houses)) {
            uTarget.houses[h] = (uTarget.houses[h] || 0) + cnt;
          }
        }
      }
    }
  }

  for (const [uKey, tfEnt] of tfUniqueUnits.entries()) {
    const target = ensureEntity(tfEnt);
    target.sources.add('task_forces');
    target.taskforce_member_count += tfEnt.total_member_count;
    const hMap = tfHouseCounts.get(uKey) || {};
    for (const [h, cnt] of Object.entries(hMap)) {
      target.houses[h] = (target.houses[h] || 0) + cnt;
    }
  }

  const allEntities = [...allEntitiesMap.values()]
    .map((e) => ({
      ...e,
      sources: [...e.sources],
    }))
    .sort((a, b) => a.kind.localeCompare(b.kind) || a.id.localeCompare(b.id));

  // Build weapons dictionary for this mission
  const weaponsMap = new Map();
  for (const ent of allEntities) {
    for (const slot of ['primary', 'secondary', 'elite_primary']) {
      const wId = ent.weapons?.[slot];
      if (!wId) continue;
      const wKey = wId.toUpperCase();
      if (!weaponsMap.has(wKey)) {
        const wInfo = resolveWeapon(wId);
        weaponsMap.set(wKey, {
          ...(wInfo || { id: wId, damage: null, rof: null, range: null, warhead: null, projectile: null, burst: null, report: null, map_override: false }),
          used_by: [],
        });
      }
      weaponsMap.get(wKey).used_by.push({
        entity_id: ent.id,
        name_en: ent.name_en,
        name_zh: ent.name_zh,
        slot,
      });
    }
  }
  const weaponsList = [...weaponsMap.values()].sort((a, b) => a.id.localeCompare(b.id));

  // Build superweapons dictionary for this mission
  const superweaponsMap = new Map();
  const addSwSource = (swObj, sourceInfo) => {
    if (!swObj) return;
    const swKey = swObj.id.toUpperCase();
    if (!superweaponsMap.has(swKey)) {
      superweaponsMap.set(swKey, {
        ...swObj,
        sources: [],
      });
    }
    superweaponsMap.get(swKey).sources.push(sourceInfo);
  };

  for (const ent of allEntities) {
    if (ent.superweapon) {
      addSwSource(ent.superweapon, {
        kind: ent.sources.includes('structure_upgrades') ? 'upgrade' : 'entity',
        entity_id: ent.id,
        name_en: ent.name_en,
        name_zh: ent.name_zh,
        houses: Object.keys(ent.houses),
      });
    }
  }
  for (const tsw of triggerSuperweapons) {
    addSwSource(tsw.superweapon, {
      kind: 'trigger_action',
      action_type: tsw.action_type,
      trigger_id: tsw.trigger_id,
      trigger_name: tsw.trigger_name,
      house: tsw.house,
    });
  }
  const superweaponsList = [...superweaponsMap.values()].sort((a, b) => a.id.localeCompare(b.id));

  const heroes = allEntities.filter((e) => e.is_hero);

  // Build by_house breakdown
  const byHouse = {};
  const addByHouse = (houseName, bucketKey, entry) => {
    const h = houseName || 'Unknown';
    if (!byHouse[h]) {
      byHouse[h] = {
        structures: [],
        units: [],
        infantry: [],
        aircraft: [],
        task_force_units: [],
        superweapons: [],
      };
    }
    byHouse[h][bucketKey].push(entry);
  };

  for (const [bucketKey, sec] of [
    ['structures', structures],
    ['units', units],
    ['infantry', infantry],
    ['aircraft', aircraft],
  ]) {
    for (const item of sec.unique_types) {
      for (const [h, cnt] of Object.entries(item.houses)) {
        addByHouse(h, bucketKey, {
          id: item.id,
          name_en: item.name_en,
          name_zh: item.name_zh,
          count: cnt,
        });
      }
    }
  }

  for (const [uKey, hMap] of tfHouseCounts.entries()) {
    const ent = allEntitiesMap.get(uKey);
    if (!ent) continue;
    for (const [h, cnt] of Object.entries(hMap)) {
      addByHouse(h, 'task_force_units', {
        id: ent.id,
        kind: ent.kind,
        name_en: ent.name_en,
        name_zh: ent.name_zh,
        count: cnt,
      });
    }
  }

  for (const sw of superweaponsList) {
    const swHouses = new Set();
    for (const s of sw.sources) {
      if (s.house) swHouses.add(s.house);
      for (const h of s.houses || []) swHouses.add(h);
    }
    for (const h of swHouses) {
      addByHouse(h, 'superweapons', {
        id: sw.id,
        name_en: sw.name_en,
        name_zh: sw.name_zh,
      });
    }
  }

  const titleEn = mission.missionmo_meta?.UIName
    ? (resolveUiString(mission.missionmo_meta.UIName, ctx.enCsf) ?? basic.Name ?? null)
    : (basic.Name ?? null);
  const titleZh = mission.missionmo_meta?.UIName
    ? (resolveUiString(mission.missionmo_meta.UIName, ctx.zhCsf) ?? mission.client_meta?.Description ?? mission.coop_meta?.Description ?? null)
    : (mission.client_meta?.Description ?? mission.coop_meta?.Description ?? null);

  return {
    mission_id: mission.mission_id,
    faction: 'soviet',
    category: mission.category,
    act: mission.act,
    order_in_group: mission.order_in_group,
    map_file: mission.map_file,
    source: mapSource,
    title_en: titleEn,
    title_zh: titleZh,
    basic: {
      name: basic.Name ?? null,
      player: basic.Player ?? null,
      theme: basic.Theme ?? null,
      brief: basic.Brief ?? null,
    },
    houses,
    ...(coopHouseContext ? { coop_house_context: coopHouseContext } : {}),
    structures,
    units,
    infantry,
    aircraft,
    task_forces: {
      total_count: taskForceItems.length,
      unique_unit_count: tfUniqueUnits.size,
      items: taskForceItems,
      unique_unit_types: [...tfUniqueUnits.values()].sort((a, b) => b.total_member_count - a.total_member_count || a.id.localeCompare(b.id)),
    },
    team_types: {
      total_count: teamTypeItems.length,
      items: teamTypeItems,
    },
    trigger_superweapons: triggerSuperweapons,
    arsenal_summary: {
      counts: {
        houses: houses.length,
        structures_placed: structures.total_count,
        structures_unique: structures.unique_count,
        units_placed: units.total_count,
        units_unique: units.unique_count,
        infantry_placed: infantry.total_count,
        infantry_unique: infantry.unique_count,
        aircraft_placed: aircraft.total_count,
        aircraft_unique: aircraft.unique_count,
        task_forces: taskForceItems.length,
        team_types: teamTypeItems.length,
        all_unique_entities: allEntities.length,
        weapons: weaponsList.length,
        superweapons: superweaponsList.length,
        heroes: heroes.length,
      },
      all_entities: allEntities,
      weapons: weaponsList,
      superweapons: superweaponsList,
      heroes,
      by_house: byHouse,
    },
  };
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
  const missionMoText = decodeTextBuffer(missionMoRes.buffer);

  const rulesMoRes = resolveFromMixes(mixes, 'rulesmo.ini');
  if (!rulesMoRes) {
    throw new Error('Failed to resolve rulesmo.ini from expandmo99..95.mix');
  }
  const rulesIniSections = parseIniSections(decodeTextBuffer(rulesMoRes.buffer), { stripInlineComments: true });

  const battleClientText = fs.readFileSync(path.join(GAME_ROOT, 'INI', 'BattleClient.ini'), 'utf8');
  const mentalOmegaMapsText = fs.readFileSync(path.join(GAME_ROOT, 'INI', 'MentalOmegaMaps.ini'), 'utf8');

  const rawRulesUnits = JSON.parse(
    fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json'), 'utf8')
  );

  // Load CSF dictionaries (exact order: base ra2md overridden by MO stringtables)
  const enCsf = buildCsfLookup([
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_ra2md.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_stringtable00.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_stringtable01.json'),
  ]);
  const zhCsf = buildCsfLookup([
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_ra2md.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_stringtable09.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_stringtable10.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_stringtable11.json'),
  ]);

  const ctx = buildRulesContext(rawRulesUnits, rulesIniSections, enCsf, zhCsf);

  const spAndEnd = collectSovietSinglePlayerMissions(battleClientText, missionMoText);
  const coop = collectSovietCoopMissions(mentalOmegaMapsText);
  const allMissions = [...spAndEnd, ...coop];

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const stats = {
    missions_expected: allMissions.length,
    missions_written: 0,
    by_category: {},
    by_source: {},
    total_houses: 0,
    total_structures_placed: 0,
    total_units_placed: 0,
    total_infantry_placed: 0,
    total_aircraft_placed: 0,
    total_task_forces: 0,
    total_team_types: 0,
    unique_entities_global: new Set(),
    unique_weapons_global: new Set(),
    unique_superweapons_global: new Set(),
    chrtnk_resolutions: [],
    missing_maps: [],
  };

  for (const mission of allMissions) {
    let mapSource = null;
    let mapText = null;

    if (mission.resolution_kind === 'mix') {
      const res = resolveFromMixes(mixes, mission.map_file);
      if (!res) {
        stats.missing_maps.push({ mission_id: mission.mission_id, map_file: mission.map_file });
        continue;
      }
      mapSource = res.source;
      mapText = decodeTextBuffer(res.buffer);
    } else {
      const fullMapPath = path.join(GAME_ROOT, mission.relative_map_path);
      if (!fs.existsSync(fullMapPath)) {
        stats.missing_maps.push({ mission_id: mission.mission_id, map_file: mission.relative_map_path });
        continue;
      }
      mapSource = mission.relative_map_path;
      mapText = fs.readFileSync(fullMapPath, 'utf8');
    }

    const doc = extractMapArsenal(mission, mapText, mapSource, ctx);
    const outPath = path.join(OUT_DIR, `${mission.mission_id}.json`);
    fs.writeFileSync(outPath, JSON.stringify(doc, null, 2) + '\n', 'utf8');

    stats.missions_written++;
    stats.by_category[mission.category] = (stats.by_category[mission.category] || 0) + 1;
    const srcBucket = mission.resolution_kind === 'mix' ? mapSource : 'MapsMO\\Cooperative (loose)';
    stats.by_source[srcBucket] = (stats.by_source[srcBucket] || 0) + 1;

    const c = doc.arsenal_summary.counts;
    stats.total_houses += c.houses;
    stats.total_structures_placed += c.structures_placed;
    stats.total_units_placed += c.units_placed;
    stats.total_infantry_placed += c.infantry_placed;
    stats.total_aircraft_placed += c.aircraft_placed;
    stats.total_task_forces += c.task_forces;
    stats.total_team_types += c.team_types;

    for (const e of doc.arsenal_summary.all_entities) {
      stats.unique_entities_global.add(e.id);
      if (e.id.toUpperCase() === 'CHRTNK') {
        stats.chrtnk_resolutions.push({
          mission_id: mission.mission_id,
          name_en: e.name_en,
          name_zh: e.name_zh,
          sources: e.sources,
        });
      }
    }
    for (const w of doc.arsenal_summary.weapons) stats.unique_weapons_global.add(w.id);
    for (const sw of doc.arsenal_summary.superweapons) stats.unique_superweapons_global.add(sw.id);
  }

  console.log(JSON.stringify({
    ...stats,
    unique_entities_global: stats.unique_entities_global.size,
    unique_weapons_global: stats.unique_weapons_global.size,
    unique_superweapons_global: stats.unique_superweapons_global.size,
  }, null, 2));

  if (stats.missing_maps.length > 0 || stats.missions_written !== 43) {
    process.exitCode = 1;
  }
}

main();
