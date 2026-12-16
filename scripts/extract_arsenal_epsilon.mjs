import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MO_GAME_DIR || 'D:\\Mental Omega';
const OUT_DIR = path.join(PROJECT_ROOT, 'sources', 'mission_arsenals', 'epsilon');

const MIX_PRECEDENCE = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
];

// ---------------------------------------------------------------------------
// Westwood TS/RA2 CRC32 MIX reader
// ---------------------------------------------------------------------------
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

// ---------------------------------------------------------------------------
// INI / MAP parsers
// ---------------------------------------------------------------------------
function stripIniComment(line) {
  const idx = line.indexOf(';');
  return (idx === -1 ? line : line.slice(0, idx)).trim();
}

function parseIni(text, { keepOrder = false } = {}) {
  const clean = text.replace(/^\uFEFF/, '');
  const sections = new Map();
  const sectionOrder = [];
  let current = null;

  for (const rawLine of clean.split(/\r?\n/)) {
    const line = stripIniComment(rawLine);
    if (!line) continue;
    if (line.startsWith('[') && line.endsWith(']')) {
      const name = line.slice(1, -1).trim();
      if (!sections.has(name)) {
        sections.set(name, keepOrder ? [] : {});
        sectionOrder.push(name);
      }
      current = sections.get(name);
      continue;
    }
    if (!current) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim();
    if (keepOrder) {
      current.push([key, val]);
    } else if (key === '+') {
      if (!Array.isArray(current.__plus)) current.__plus = [];
      current.__plus.push(val);
    } else {
      current[key] = val;
    }
  }
  return { sections, sectionOrder };
}

function splitCsv(val) {
  if (!val) return [];
  return String(val).split(',').map((s) => s.trim()).filter(Boolean);
}

function parseBool(val) {
  if (val === undefined || val === null) return null;
  const s = String(val).trim().toLowerCase();
  if (s === 'yes' || s === 'true' || s === '1') return true;
  if (s === 'no' || s === 'false' || s === '0') return false;
  return null;
}

function parseNum(val) {
  if (val === undefined || val === null || val === '') return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

// ---------------------------------------------------------------------------
// CSF Lookup
// ---------------------------------------------------------------------------
function loadCsfLookup() {
  const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'csf', rel), 'utf8'));

  // Precedence: MO patch stringtable00/10 overrides base ra2md, then stringtable01/09/11 fallback
  const enSources = [
    readJson('en_stringtable00.json'),
    readJson('en_ra2md.json'),
    readJson('en_stringtable01.json'),
  ];
  const zhSources = [
    readJson('zh_stringtable10.json'),
    readJson('zh_ra2md.json'),
    readJson('zh_stringtable09.json'),
    readJson('zh_stringtable11.json'),
  ];

  const makeMap = (objs) => {
    const exact = new Map();
    const lower = new Map();
    for (const obj of objs) {
      for (const [k, v] of Object.entries(obj)) {
        if (!exact.has(k)) exact.set(k, v);
        const lk = k.toLowerCase();
        if (!lower.has(lk)) lower.set(lk, v);
      }
    }
    return {
      get(key) {
        if (!key) return null;
        if (exact.has(key)) return exact.get(key);
        const lk = String(key).toLowerCase();
        if (lower.has(lk)) return lower.get(lk);
        return null;
      },
    };
  };

  return {
    en: makeMap(enSources),
    zh: makeMap(zhSources),
  };
}

// ---------------------------------------------------------------------------
// Epsilon Mission Catalog (43 maps: 12 Co-Op, 12 Act1, 12 Act2, 6 SpecOps, 1 Ending)
// ---------------------------------------------------------------------------
function buildEpsilonCatalog(battleIniOrdered, battleIni, missionMoIni, mentalMapsIniOrdered, mentalMapsIni) {
  const missions = [];
  const battles = battleIniOrdered.sections.get('Battles') || [];
  let currentGroup = null;
  let order = 0;

  for (const [k, v] of battles) {
    if (k === 'XE1') { currentGroup = 'epsilon_act1'; continue; }
    if (k === 'XE2') { currentGroup = 'epsilon_act2'; continue; }
    if (k === 'XCO') { currentGroup = 'specops'; continue; }
    if (k.startsWith('XN') || k === 'XF1') { currentGroup = null; continue; }
    if (!currentGroup) continue;

    const missionId = v;
    const sec = battleIni.sections.get(missionId);
    if (!sec) continue;
    const sideName = sec.SideName || '';
    const scenario = sec.Scenario || `${missionId}.MAP`;

    let category = null;
    if (currentGroup === 'epsilon_act1') category = 'act1';
    else if (currentGroup === 'epsilon_act2') category = 'act2';
    else if (currentGroup === 'specops' && sideName.toLowerCase() === 'epsilon') category = 'specops';
    if (!category) continue;

    order++;
    const moSec = missionMoIni.sections.get(scenario.toUpperCase()) || missionMoIni.sections.get(scenario) || {};
    missions.push({
      missionId,
      category,
      act: parseNum(sec.Act),
      order,
      mapFile: scenario,
      loosePath: null,
      battleKey: k,
      description: sec.Description || null,
      uiNameKey: moSec.UIName || null,
    });
  }

  // Co-Op Epsilon missions (COOP-E01 .. COOP-E12)
  const multiMaps = mentalMapsIniOrdered.sections.get('MultiMaps') || [];
  const coopEntries = [];
  for (const [k, v] of multiMaps) {
    if (/^COOP-E\d+$/i.test(k)) {
      coopEntries.push([k.toUpperCase(), v]);
    }
  }
  coopEntries.sort((a, b) => a[0].localeCompare(b[0], 'en'));
  for (const [missionId, mapRelBase] of coopEntries) {
    order++;
    const mapSec = mentalMapsIni.sections.get(mapRelBase) || {};
    const relMapPath = `${mapRelBase}.map`;
    missions.push({
      missionId,
      category: 'coop',
      act: null,
      order,
      mapFile: path.basename(relMapPath),
      loosePath: path.join(GAME_DIR, relMapPath),
      battleKey: missionId,
      description: mapSec.Description || null,
      uiNameKey: null,
      coopMeta: {
        disallowedPlayerSides: mapSec.DisallowedPlayerSides || null,
        minPlayers: parseNum(mapSec.MinPlayers),
        maxPlayers: parseNum(mapSec.MaxPlayers),
      },
    });
  }

  // Ending: EPSEND
  const epsEndSec = missionMoIni.sections.get('EPSEND.MAP') || {};
  order++;
  missions.push({
    missionId: 'EPSEND',
    category: 'ending',
    act: 2,
    order,
    mapFile: 'EPSEND.MAP',
    loosePath: null,
    battleKey: 'EPSEND',
    description: null,
    uiNameKey: epsEndSec.UIName || null,
  });

  if (missions.length !== 43) {
    throw new Error(`Expected 43 Epsilon missions, found ${missions.length}`);
  }
  return missions;
}

// ---------------------------------------------------------------------------
// Trigger Actions parser (to resolve SW grants & cameo/unit reveals)
// ---------------------------------------------------------------------------
function parseTriggerActions(mapSections) {
  const triggersSec = mapSections.get('Triggers') || {};
  const triggers = {};
  for (const [id, v] of Object.entries(triggersSec)) {
    const parts = v.split(',');
    triggers[id] = {
      id,
      house: parts[0] ?? '',
      name: parts.length >= 8 ? parts.slice(2, parts.length - 5).join(',') : (parts[2] ?? ''),
    };
  }

  const actionsSec = mapSections.get('Actions') || {};
  const superWeaponGrants = [];
  const cameoReveals = [];

  for (const [triggerId, v] of Object.entries(actionsSec)) {
    const parts = v.split(',');
    const count = Number.parseInt(parts[0], 10) || 0;
    const trig = triggers[triggerId];
    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      const type = Number.parseInt(parts[base], 10);
      const param1 = parts[base + 1];
      const param2 = parts[base + 2];
      if (type === 33 || type === 34) {
        const swIndex = Number.parseInt(param2, 10);
        if (!Number.isNaN(swIndex)) {
          superWeaponGrants.push({
            triggerId,
            triggerName: trig?.name || null,
            triggerHouse: trig?.house || null,
            actionType: type,
            grantMode: type === 33 ? 'one_time' : 'repeatable',
            swIndex,
          });
        }
      } else if (type === 106) {
        if (param2 && param2 !== '0') {
          cameoReveals.push({
            triggerId,
            triggerName: trig?.name || null,
            triggerHouse: trig?.house || null,
            technoId: param2.trim(),
          });
        }
      }
    }
  }
  return { superWeaponGrants, cameoReveals };
}

// ---------------------------------------------------------------------------
// Psychic-Tech Classification & Weapon/Unit/Building/SW Resolution
// ---------------------------------------------------------------------------
const PSYCHIC_TECH_IDS = new Set([
  'INIT', 'YURI', 'YURIPR', 'LIBRA', 'MIND', 'CHAOS', 'YURIX',
  'YAPSYT', 'YAPSYTAI', 'YAPPET', 'YAPPXT', 'YAPPPT',
  'NAPSYB', 'NAPSYB2', 'NAPSYA', 'KEYBLD', 'YAMPSI',
  'YADYNA', 'YABOLT', 'YAPVLT', 'YAGNTC', 'YATECH', 'YATXCH',
  'NACLON', 'YARIFT', 'YARIFTAI', 'MODEV',
  'PsychicDominatorSpecial', 'FakeDominatorSpecial', 'PsychicBeaconSpecial',
  'RageInductorSpecial', 'IllusionSpecial', 'C_IllusionSpecial',
  'VisionSpecial', 'LibraCloneSpecial', 'RisenMonolithSpecial',
  'TP_PsionicsLV1Special', 'TP_PsionicsLV2Special', 'TP_PsionicsLV3Special',
  'TP_PsionicsLV4Special', 'TP_PsionicsLV5Special',
  'SP_LIBRAP', 'C_RAGE',
]);

const PSYCHIC_NAME_RE = /psychic|psionic|psicorps|mind\s*control|mind\s*reader|dominator|mental|telepath|libra|adept|mastermind|rage\s*inductor|illusion|shadow\s*ring|omega\s*storm|omega\s*blast|心灵|精神|超能力|天秤|支配|控制塔|信标|狂暴|幻想|幻象|暗影|终结风暴|终结冲击/i;

function isPsychicWeapon(weaponSec, warheadSec, weaponId) {
  if (warheadSec) {
    if (parseBool(warheadSec.MindControl) === true) return { isPsychic: true, isMindControl: true };
    if (parseBool(warheadSec.PsychicDamage) === true) return { isPsychic: true, isMindControl: false };
    if (parseBool(warheadSec.Psychic) === true) return { isPsychic: true, isMindControl: false };
  }
  if (/^(Psi|Mind|Psychic|Libra|Chaos|SuperPsi|AntiGravity|Rage|Illusion)/i.test(weaponId)) {
    return {
      isPsychic: true,
      isMindControl: /MindControl/i.test(weaponId),
    };
  }
  return { isPsychic: false, isMindControl: false };
}

function makeResolver({ rulesIni, rawCatalogById, rawCountries, heroById, csf, mapSections }) {
  const mapSecLower = new Map();
  for (const [k, v] of mapSections.entries()) {
    mapSecLower.set(k.toLowerCase(), v);
  }
  const rulesSecLower = new Map();
  for (const [k, v] of rulesIni.sections.entries()) {
    rulesSecLower.set(k.toLowerCase(), v);
  }

  const getMapSec = (id) => (id ? (mapSections.get(id) || mapSecLower.get(id.toLowerCase()) || null) : null);
  const getRulesSec = (id) => (id ? (rulesIni.sections.get(id) || rulesSecLower.get(id.toLowerCase()) || null) : null);

  // Build merged SuperWeaponTypes ordered array for this map
  const baseSwSec = rulesIni.sections.get('SuperWeaponTypes') || {};
  const swIndexList = [];
  for (const [k, v] of Object.entries(baseSwSec)) {
    if (/^\d+$/.test(k)) swIndexList[Number(k)] = v;
  }
  const mapSwSec = mapSections.get('SuperWeaponTypes') || {};
  for (const [k, v] of Object.entries(mapSwSec)) {
    if (/^\d+$/.test(k)) swIndexList[Number(k)] = v;
  }

  function resolveWeapon(weaponId) {
    if (!weaponId || weaponId.toLowerCase() === 'none') return null;
    const baseSec = getRulesSec(weaponId) || {};
    const localSec = getMapSec(weaponId) || {};
    const merged = { ...baseSec, ...localSec };
    const warheadId = merged.Warhead || null;
    const whMerged = warheadId ? { ...(getRulesSec(warheadId) || {}), ...(getMapSec(warheadId) || {}) } : null;

    const psy = isPsychicWeapon(merged, whMerged, weaponId);
    const csfKey = merged.UIName || `NAME:${weaponId}`;
    const csfEn = csf.en.get(csfKey);
    const csfZh = csf.zh.get(csfKey);

    return {
      id: weaponId,
      nameEn: csfEn || merged.Name || null,
      nameZh: csfZh || null,
      damage: parseNum(merged.Damage),
      rof: parseNum(merged.ROF),
      range: parseNum(merged.Range),
      burst: parseNum(merged.Burst),
      speed: parseNum(merged.Speed),
      warhead: warheadId,
      projectile: merged.Projectile || null,
      isPsychic: psy.isPsychic,
      isMindControl: psy.isMindControl,
      isEmp: whMerged ? parseBool(whMerged.EMP) === true : false,
      isTemporal: whMerged ? parseBool(whMerged.Temporal) === true : false,
      isRadiation: whMerged ? parseBool(whMerged.Radiation) === true : false,
      isSonic: whMerged ? parseBool(whMerged.Sonic) === true : false,
      isMapOverride: Object.keys(localSec).length > 0,
    };
  }

  function resolveSuperWeapon(swId) {
    if (!swId || swId.toLowerCase() === 'none') return null;
    const cat = rawCatalogById.get(swId.toUpperCase());
    const baseSec = getRulesSec(swId) || {};
    const localSec = getMapSec(swId) || {};
    const merged = { ...baseSec, ...localSec };

    const uiKey = localSec.UIName || merged.UIName || cat?.uiNameKey || null;
    const isEmptyUi = uiKey ? /^name:(empty|dummydummy)$/i.test(uiKey.trim()) : false;
    const csfEn = (!isEmptyUi && uiKey) ? csf.en.get(uiKey) : null;
    const csfZh = (!isEmptyUi && uiKey) ? csf.zh.get(uiKey) : null;

    const nameEn = csfEn ?? merged.Name ?? cat?.nameEn ?? cat?.rawName ?? null;
    const nameZh = csfZh ?? (!localSec.UIName ? cat?.nameZh : null) ?? null;

    const swType = merged.Type || cat?.type || null;
    const isPsychicTech =
      PSYCHIC_TECH_IDS.has(swId) ||
      swType === 'PsychicDominator' ||
      (swType === 'PsychicReveal' && !/SpySat/i.test(swId)) ||
      PSYCHIC_NAME_RE.test(`${swId} ${nameEn || ''} ${nameZh || ''}`);

    const isScriptedPlaceholder = Boolean(
      isEmptyUi ||
      /^P_\d+_Special$|^QTE_|^Team\d+Special$/i.test(swId) ||
      (!csfEn && !csfZh && /^(CrateDrop|FakeChemplug|DefenseOverload|SuperFlash)/i.test(swId))
    );

    return {
      id: swId,
      rawName: merged.Name || cat?.rawName || null,
      uiNameKey: uiKey,
      nameEn,
      nameZh,
      type: swType,
      rechargeTime: parseNum(merged.RechargeTime) ?? cat?.rechargeTime ?? null,
      isPsychicTech,
      isScriptedPlaceholder,
      isMapOverride: Object.keys(localSec).length > 0,
    };
  }

  function inferKind(id, mergedSec, cat) {
    if (cat?.kind) return cat.kind;
    if (mergedSec.Voxel === 'yes' || mergedSec.Turret || mergedSec.Crusher) return 'vehicle';
    if (mergedSec.Sequence || mergedSec.Category === 'Soldier' || mergedSec.Insignia) return 'infantry';
    if (mergedSec.FlyBy || mergedSec.Landable || mergedSec.AirportBound) return 'aircraft';
    if (mergedSec.Foundation || mergedSec.Power || mergedSec.BuildCat || mergedSec.SuperWeapon || mergedSec.SuperWeapons) return 'building';
    return 'unknown';
  }

  function resolveEntity(id, hintKind = null) {
    const upper = id.toUpperCase();
    const cat = rawCatalogById.get(upper) || null;
    const baseSec = getRulesSec(id) || {};
    const localSec = getMapSec(id) || {};
    const merged = { ...baseSec, ...localSec };
    const kind = cat?.kind || hintKind || inferKind(id, merged, cat);

    const hasUiOverride = Boolean(localSec.UIName);
    const uiKey = localSec.UIName || merged.UIName || cat?.uiNameKey || null;
    const isEmptyUi = uiKey ? /^name:(empty|dummydummy)$/i.test(uiKey.trim()) : false;

    const csfEn = (!isEmptyUi && uiKey) ? csf.en.get(uiKey) : null;
    const csfZh = (!isEmptyUi && uiKey) ? csf.zh.get(uiKey) : null;

    // Fallback: if DeploysInto points to a real unit/building (e.g. SP_NAPRIS -> NAPRIS)
    let deploysInto = merged.DeploysInto || null;
    let deploysCat = deploysInto ? rawCatalogById.get(deploysInto.toUpperCase()) : null;

    const rawName = merged.Name ?? cat?.rawName ?? null;
    const nameEn = csfEn ?? (isEmptyUi ? (rawName || deploysCat?.nameEn || null) : (rawName ?? cat?.nameEn ?? null));
    const nameZh = csfZh ?? (hasUiOverride ? (isEmptyUi ? (deploysCat?.nameZh || null) : null) : (cat?.nameZh ?? null));

    const baseNameEn = cat?.nameEn ?? null;
    const baseNameZh = cat?.nameZh ?? null;
    const nameOverridden = Boolean(
      (hasUiOverride || localSec.Name) &&
      ((nameEn && baseNameEn && nameEn !== baseNameEn) || (nameZh && baseNameZh && nameZh !== baseNameZh))
    );

    // Collect weapons
    const weaponSlots = [];
    const seenWeaponPairs = new Set();
    const addWeaponSlot = (slot, wId) => {
      if (!wId || wId.toLowerCase() === 'none') return;
      const key = `${slot}:${wId}`;
      if (seenWeaponPairs.has(key)) return;
      seenWeaponPairs.add(key);
      const resolved = resolveWeapon(wId);
      if (resolved) weaponSlots.push({ slot, ...resolved });
    };

    addWeaponSlot('primary', merged.Primary);
    addWeaponSlot('secondary', merged.Secondary);
    addWeaponSlot('elitePrimary', merged.ElitePrimary);
    addWeaponSlot('eliteSecondary', merged.EliteSecondary);
    addWeaponSlot('deathWeapon', merged.DeathWeapon);
    addWeaponSlot('deployFireWeapon', merged.DeployFireWeapon);

    const isGunner = parseBool(merged.Gunner) === true;
    const wc = Number.parseInt(merged.WeaponCount || '0', 10);
    if (wc > 0) {
      // Gunner=yes units (IFVs, Opus Custom Tank) use Weapon1 as native default; Weapon2..N are passenger-dependent
      const cap = isGunner ? 1 : Math.min(wc, 10);
      for (let i = 1; i <= cap; i++) {
        addWeaponSlot(`weapon${i}`, merged[`Weapon${i}`]);
        addWeaponSlot(`eliteWeapon${i}`, merged[`EliteWeapon${i}`]);
      }
    }

    // Collect SuperWeapons on building/unit
    const swIds = [];
    if (merged.SuperWeapon && merged.SuperWeapon.toLowerCase() !== 'none') {
      swIds.push(merged.SuperWeapon.trim());
    }
    if (merged.SuperWeapons && merged.SuperWeapons.toLowerCase() !== 'none') {
      for (const s of splitCsv(merged.SuperWeapons)) {
        if (s.toLowerCase() !== 'none' && !swIds.includes(s)) swIds.push(s);
      }
    }
    const superWeapons = swIds.map(resolveSuperWeapon).filter(Boolean);

    const heroCanon = heroById.get(upper) || null;
    const isHero = Boolean(
      cat?.isHero ||
      merged.Category === 'VIP' ||
      parseNum(merged.BuildLimit) === 1 ||
      heroCanon
    );

    const owner = splitCsv(merged.Owner).length > 0 ? splitCsv(merged.Owner) : (cat?.owner || []);
    const isEpsilonIntrinsic =
      /^YA/i.test(id) ||
      owner.some((o) => ['PsiCorps', 'Headquaters', 'ScorpionCell'].includes(o));

    const isPsychicTech = Boolean(
      PSYCHIC_TECH_IDS.has(id) ||
      PSYCHIC_TECH_IDS.has(upper) ||
      parseBool(merged.MindControl) === true ||
      parseNum(merged.PsychicDetectionRadius) > 0 ||
      weaponSlots.some((w) => w.isPsychic) ||
      (kind !== 'building' ? superWeapons.some((sw) => sw.isPsychicTech) : (isEpsilonIntrinsic && superWeapons.some((sw) => sw.isPsychicTech))) ||
      PSYCHIC_NAME_RE.test(`${id} ${nameEn || ''} ${nameZh || ''}`)
    );

    const isDummy = Boolean(
      isEmptyUi ||
      parseBool(merged.Insignificant) === true ||
      /^FAKEP$/i.test(merged.Image || '') ||
      /^(DUMMY|MDUMMY|ADUMMY|NOTHING|CASHGIVE)/i.test(id)
    );

    return {
      id,
      kind,
      rawName,
      uiNameKey: uiKey,
      nameEn,
      nameZh,
      ...(nameOverridden ? { baseNameEn, baseNameZh } : {}),
      ...(deploysInto ? { deploysInto, deploysIntoEn: deploysCat?.nameEn || null, deploysIntoZh: deploysCat?.nameZh || null } : {}),
      owner,
      techLevel: parseNum(merged.TechLevel) ?? cat?.techLevel ?? null,
      cost: parseNum(merged.Cost) ?? cat?.cost ?? null,
      category: merged.Category || cat?.category || null,
      isHero,
      isPsychicTech,
      isDummy,
      isMapOverride: Object.keys(localSec).length > 0,
      ...(heroCanon?.weapons_zh ? { heroCanonWeaponsZh: heroCanon.weapons_zh } : {}),
      weapons: weaponSlots,
      superWeapons,
    };
  }

  function resolveCountry(countryId) {
    if (!countryId) return { id: null, nameEn: null, nameZh: null, side: null };
    const rc = rawCountries[countryId] || Object.values(rawCountries).find((c) => c.id.toLowerCase() === countryId.toLowerCase());
    const localSec = getMapSec(countryId) || {};
    const rulesSec = getRulesSec(countryId) || {};
    const uiKey = localSec.UIName || rulesSec.UIName || rc?.uiNameKey || `NAME:${countryId}`;
    const nameEn = csf.en.get(uiKey) ?? localSec.Name ?? rc?.nameEn ?? rulesSec.Name ?? countryId;
    const nameZh = csf.zh.get(uiKey) ?? rc?.nameZh ?? null;
    const side = localSec.Side || rulesSec.Side || rc?.side || null;
    return { id: countryId, nameEn, nameZh, side };
  }

  return {
    swIndexList,
    resolveEntity,
    resolveWeapon,
    resolveSuperWeapon,
    resolveCountry,
    getMapSec,
  };
}

// ---------------------------------------------------------------------------
// Per-Map Arsenal Extractor
// ---------------------------------------------------------------------------
function extractMissionArsenal({ mission, mapText, sourceArchive, rulesIni, rawCatalogById, rawCountries, heroById, csf }) {
  const { sections: mapSections } = parseIni(mapText);
  const basic = mapSections.get('Basic') || {};
  const resolver = makeResolver({ rulesIni, rawCatalogById, rawCountries, heroById, csf, mapSections });

  // 1. Parse [Houses] and per-house sections
  const housesListSec = mapSections.get('Houses') || {};
  const houseNamesOrdered = Object.entries(housesListSec)
    .filter(([k]) => /^\d+$/.test(k))
    .sort((a, b) => Number(a[0]) - Number(b[0]))
    .map(([, v]) => v.trim());

  const houseMap = new Map();
  const ensureHouse = (houseName) => {
    if (!houseName) return null;
    if (houseMap.has(houseName)) return houseMap.get(houseName);
    const hSec = mapSections.get(houseName) || {};
    const inferredCountry = hSec.Country || houseName.replace(/\s+House$/i, '');
    const countryInfo = resolver.resolveCountry(inferredCountry);
    const side = hSec.Side || countryInfo.side || null;
    const obj = {
      name: houseName,
      country: hSec.Country || countryInfo.id || null,
      countryNameEn: countryInfo.nameEn,
      countryNameZh: countryInfo.nameZh,
      side,
      actsLike: hSec.ActsLike || null,
      playerControl: parseBool(hSec.PlayerControl) ?? (basic.Player === houseName),
      color: hSec.Color || null,
      allies: splitCsv(hSec.Allies),
      techLevel: parseNum(hSec.TechLevel),
      credits: parseNum(hSec.Credits),
      iq: parseNum(hSec.IQ),
      edge: hSec.Edge || null,
      percentBuilt: parseNum(hSec.PercentBuilt),
      _structures: new Set(),
      _units: new Set(),
      _infantry: new Set(),
      _aircraft: new Set(),
      _teamTypes: new Set(),
      _superWeapons: new Set(),
      structuresCount: 0,
      unitsCount: 0,
      infantryCount: 0,
      aircraftCount: 0,
      teamTypesCount: 0,
    };
    houseMap.set(houseName, obj);
    return obj;
  };

  for (const hName of houseNamesOrdered) {
    ensureHouse(hName);
  }

  // Helper to resolve TeamType house name -> House entry name (e.g. "Guild2" -> "Guild2 House" if present)
  const houseLookupByLower = new Map();
  const resolveHouseRef = (rawHouse) => {
    if (!rawHouse) return null;
    if (houseMap.has(rawHouse)) return rawHouse;
    if (houseLookupByLower.size === 0) {
      for (const k of houseMap.keys()) houseLookupByLower.set(k.toLowerCase(), k);
    }
    const low = rawHouse.toLowerCase();
    if (houseLookupByLower.has(low)) return houseLookupByLower.get(low);
    const withHouse = `${low} house`;
    if (houseLookupByLower.has(withHouse)) return houseLookupByLower.get(withHouse);
    ensureHouse(rawHouse);
    houseLookupByLower.set(low, rawHouse);
    return rawHouse;
  };

  // Cache resolved entities for this map
  const entityCache = new Map();
  const getEntity = (id, hintKind = null) => {
    const key = `${id}|${hintKind || ''}`;
    if (!entityCache.has(key)) {
      entityCache.set(key, resolver.resolveEntity(id, hintKind));
    }
    return entityCache.get(key);
  };

  // 2. Parse [Structures], [Units], [Infantry], [Aircraft]
  const parsePlacedSection = (sectionName, hintKind, houseFieldKey, countFieldKey) => {
    const sec = mapSections.get(sectionName) || {};
    const agg = new Map();
    let totalPlaced = 0;

    for (const [idxKey, val] of Object.entries(sec)) {
      if (!/^\d+$/.test(idxKey)) continue;
      const parts = val.split(',');
      const houseRaw = parts[0]?.trim();
      const typeId = parts[1]?.trim();
      if (!typeId) continue;

      totalPlaced++;
      const houseName = resolveHouseRef(houseRaw);
      const hObj = houseMap.get(houseName);
      if (hObj) {
        hObj[countFieldKey]++;
        hObj[houseFieldKey].add(typeId);
      }

      if (!agg.has(typeId)) {
        const resolved = getEntity(typeId, hintKind);
        agg.set(typeId, {
          ...resolved,
          count: 0,
          upgradeCount: 0,
          byHouse: {},
        });
      }
      const entry = agg.get(typeId);
      entry.count++;
      entry.byHouse[houseName] = (entry.byHouse[houseName] || 0) + 1;

      if (hObj) {
        for (const sw of entry.superWeapons) {
          hObj._superWeapons.add(sw.id);
        }
      }

      // Structures can also have Upgrade1..Upgrade3 at indices 12, 13, 14
      if (sectionName === 'Structures') {
        for (const upgRaw of [parts[12], parts[13], parts[14]]) {
          const upgId = upgRaw?.trim();
          if (!upgId || upgId === 'None') continue;
          if (hObj) hObj[houseFieldKey].add(upgId);
          if (!agg.has(upgId)) {
            const upgResolved = getEntity(upgId, 'building');
            agg.set(upgId, {
              ...upgResolved,
              count: 0,
              upgradeCount: 0,
              byHouse: {},
            });
          }
          const upgEntry = agg.get(upgId);
          upgEntry.upgradeCount++;
          upgEntry.byHouse[houseName] = (upgEntry.byHouse[houseName] || 0) + 1;
          if (hObj) {
            for (const sw of upgEntry.superWeapons) {
              hObj._superWeapons.add(sw.id);
            }
          }
        }
      }
    }

    return { items: [...agg.values()], totalPlaced };
  };

  const structuresParsed = parsePlacedSection('Structures', 'building', '_structures', 'structuresCount');
  const unitsParsed = parsePlacedSection('Units', 'vehicle', '_units', 'unitsCount');
  const infantryParsed = parsePlacedSection('Infantry', 'infantry', '_infantry', 'infantryCount');
  const aircraftParsed = parsePlacedSection('Aircraft', 'aircraft', '_aircraft', 'aircraftCount');

  // 3. Parse [TaskForces]
  const tfListSec = mapSections.get('TaskForces') || {};
  const taskForceMap = new Map();
  const taskForces = [];

  for (const [k, tfId] of Object.entries(tfListSec)) {
    if (!/^\d+$/.test(k) || !tfId) continue;
    const tfSec = mapSections.get(tfId) || {};
    const members = [];
    for (const [mk, mv] of Object.entries(tfSec)) {
      if (!/^\d+$/.test(mk)) continue;
      const parts = mv.split(',');
      const count = Number.parseInt(parts[0], 10) || 1;
      const unitId = parts[1]?.trim();
      if (!unitId) continue;
      const ent = getEntity(unitId);
      members.push({
        count,
        id: unitId,
        kind: ent.kind,
        nameEn: ent.nameEn,
        nameZh: ent.nameZh,
        isHero: ent.isHero,
        isPsychicTech: ent.isPsychicTech,
      });
    }
    const tfObj = {
      id: tfId,
      name: tfSec.Name || null,
      group: parseNum(tfSec.Group),
      members,
      linkedTeamTypes: [],
    };
    taskForceMap.set(tfId, tfObj);
    taskForces.push(tfObj);
  }

  // 4. Parse [TeamTypes]
  const ttListSec = mapSections.get('TeamTypes') || {};
  const teamTypes = [];

  for (const [k, ttId] of Object.entries(ttListSec)) {
    if (!/^\d+$/.test(k) || !ttId) continue;
    const ttSec = mapSections.get(ttId) || {};
    const rawHouse = ttSec.House || null;
    const houseName = rawHouse ? resolveHouseRef(rawHouse) : null;
    const hObj = houseName ? houseMap.get(houseName) : null;
    if (hObj) {
      hObj.teamTypesCount++;
      hObj._teamTypes.add(ttId);
    }

    const tfId = ttSec.TaskForce || null;
    const tfObj = tfId ? taskForceMap.get(tfId) : null;
    if (tfObj) {
      tfObj.linkedTeamTypes.push({
        id: ttId,
        name: ttSec.Name || null,
        house: houseName,
      });
      if (hObj) {
        for (const mem of tfObj.members) {
          if (mem.kind === 'building') hObj._structures.add(mem.id);
          else if (mem.kind === 'infantry') hObj._infantry.add(mem.id);
          else if (mem.kind === 'aircraft') hObj._aircraft.add(mem.id);
          else hObj._units.add(mem.id);
        }
      }
    }

    teamTypes.push({
      id: ttId,
      name: ttSec.Name || null,
      house: houseName,
      rawHouse,
      houseSide: hObj?.side || null,
      taskForceId: tfId,
      taskForceName: tfObj?.name || null,
      scriptId: ttSec.Script || null,
      waypoint: ttSec.Waypoint || null,
      techLevel: parseNum(ttSec.TechLevel),
      veteranLevel: parseNum(ttSec.VeteranLevel),
      max: parseNum(ttSec.Max),
      reinforce: parseBool(ttSec.Reinforce),
      autocreate: parseBool(ttSec.Autocreate),
      droppod: parseBool(ttSec.Droppod),
      suicide: parseBool(ttSec.Suicide),
      isBaseDefense: parseBool(ttSec.IsBaseDefense),
      members: tfObj?.members || [],
    });
  }

  // 5. Trigger Actions (SuperWeapon grants + Cameo reveals)
  const { superWeaponGrants, cameoReveals } = parseTriggerActions(mapSections);

  // 6. Build unified arsenalSummary (allUnits, allBuildings, allWeapons, psychicTech, superWeapons, heroes)
  const unitMap = new Map();
  const buildingMap = new Map();
  const weaponMap = new Map();
  const superWeaponMap = new Map();

  const registerWeaponsForEntity = (ent) => {
    for (const w of ent.weapons || []) {
      if (!weaponMap.has(w.id)) {
        weaponMap.set(w.id, {
          id: w.id,
          nameEn: w.nameEn,
          nameZh: w.nameZh,
          damage: w.damage,
          rof: w.rof,
          range: w.range,
          burst: w.burst,
          speed: w.speed,
          warhead: w.warhead,
          projectile: w.projectile,
          isPsychic: w.isPsychic,
          isMindControl: w.isMindControl,
          isEmp: w.isEmp,
          isTemporal: w.isTemporal,
          isRadiation: w.isRadiation,
          isSonic: w.isSonic,
          usedBy: [],
        });
      }
      const wEntry = weaponMap.get(w.id);
      if (!wEntry.usedBy.some((u) => u.id === ent.id && u.slot === w.slot)) {
        wEntry.usedBy.push({
          id: ent.id,
          nameEn: ent.nameEn,
          nameZh: ent.nameZh,
          slot: w.slot,
        });
      }
    }
  };

  const registerSuperWeapon = (swObj, sourceLabel) => {
    if (!swObj) return;
    if (!superWeaponMap.has(swObj.id)) {
      superWeaponMap.set(swObj.id, {
        ...swObj,
        sources: [],
      });
    }
    const entry = superWeaponMap.get(swObj.id);
    if (sourceLabel && !entry.sources.includes(sourceLabel)) {
      entry.sources.push(sourceLabel);
    }
  };

  const upsertUnit = (ent, { placedCount = 0, taskForceCount = 0, houses = [], source }) => {
    if (!unitMap.has(ent.id)) {
      unitMap.set(ent.id, {
        id: ent.id,
        kind: ent.kind,
        rawName: ent.rawName,
        uiNameKey: ent.uiNameKey,
        nameEn: ent.nameEn,
        nameZh: ent.nameZh,
        ...(ent.baseNameEn ? { baseNameEn: ent.baseNameEn, baseNameZh: ent.baseNameZh } : {}),
        ...(ent.deploysInto ? { deploysInto: ent.deploysInto, deploysIntoEn: ent.deploysIntoEn, deploysIntoZh: ent.deploysIntoZh } : {}),
        owner: ent.owner,
        category: ent.category,
        techLevel: ent.techLevel,
        cost: ent.cost,
        isHero: ent.isHero,
        isPsychicTech: ent.isPsychicTech,
        isDummy: ent.isDummy,
        isMapOverride: ent.isMapOverride,
        ...(ent.heroCanonWeaponsZh ? { heroCanonWeaponsZh: ent.heroCanonWeaponsZh } : {}),
        placedCount: 0,
        taskForceCount: 0,
        houses: [],
        sources: [],
        weapons: ent.weapons,
        superWeapons: ent.superWeapons,
      });
      registerWeaponsForEntity(ent);
      for (const sw of ent.superWeapons || []) {
        registerSuperWeapon(sw, `unit:${ent.id}`);
      }
    }
    const u = unitMap.get(ent.id);
    u.placedCount += placedCount;
    u.taskForceCount += taskForceCount;
    for (const h of houses) {
      if (h && !u.houses.includes(h)) u.houses.push(h);
    }
    if (source && !u.sources.includes(source)) u.sources.push(source);
  };

  const upsertBuilding = (ent, { placedCount = 0, upgradeCount = 0, taskForceCount = 0, houses = [], source }) => {
    if (!buildingMap.has(ent.id)) {
      buildingMap.set(ent.id, {
        id: ent.id,
        kind: 'building',
        rawName: ent.rawName,
        uiNameKey: ent.uiNameKey,
        nameEn: ent.nameEn,
        nameZh: ent.nameZh,
        ...(ent.baseNameEn ? { baseNameEn: ent.baseNameEn, baseNameZh: ent.baseNameZh } : {}),
        owner: ent.owner,
        techLevel: ent.techLevel,
        cost: ent.cost,
        isPsychicTech: ent.isPsychicTech,
        isDummy: ent.isDummy,
        isMapOverride: ent.isMapOverride,
        placedCount: 0,
        upgradeCount: 0,
        taskForceCount: 0,
        houses: [],
        sources: [],
        weapons: ent.weapons,
        superWeapons: ent.superWeapons,
      });
      registerWeaponsForEntity(ent);
      for (const sw of ent.superWeapons || []) {
        registerSuperWeapon(sw, `building:${ent.id}`);
      }
    }
    const b = buildingMap.get(ent.id);
    b.placedCount += placedCount;
    b.upgradeCount += upgradeCount;
    b.taskForceCount += taskForceCount;
    for (const h of houses) {
      if (h && !b.houses.includes(h)) b.houses.push(h);
    }
    if (source && !b.sources.includes(source)) b.sources.push(source);
  };

  for (const s of structuresParsed.items) {
    upsertBuilding(s, {
      placedCount: s.count,
      upgradeCount: s.upgradeCount,
      houses: Object.keys(s.byHouse),
      source: s.upgradeCount > 0 && s.count === 0 ? 'structure_upgrade' : 'placed_structure',
    });
  }
  for (const u of unitsParsed.items) {
    upsertUnit(u, { placedCount: u.count, houses: Object.keys(u.byHouse), source: 'placed_unit' });
  }
  for (const inf of infantryParsed.items) {
    upsertUnit(inf, { placedCount: inf.count, houses: Object.keys(inf.byHouse), source: 'placed_infantry' });
  }
  for (const air of aircraftParsed.items) {
    upsertUnit(air, { placedCount: air.count, houses: Object.keys(air.byHouse), source: 'placed_aircraft' });
  }

  for (const tf of taskForces) {
    const tfHouses = tf.linkedTeamTypes.map((t) => t.house).filter(Boolean);
    for (const mem of tf.members) {
      const ent = getEntity(mem.id, mem.kind);
      if (ent.kind === 'building') {
        upsertBuilding(ent, { taskForceCount: mem.count, houses: tfHouses, source: 'taskForce' });
      } else {
        upsertUnit(ent, { taskForceCount: mem.count, houses: tfHouses, source: 'taskForce' });
      }
    }
  }

  for (const cr of cameoReveals) {
    const ent = getEntity(cr.technoId);
    const houses = cr.triggerHouse ? [resolveHouseRef(cr.triggerHouse)] : [];
    if (ent.kind === 'building') {
      upsertBuilding(ent, { houses, source: 'trigger_cameo_reveal' });
    } else {
      upsertUnit(ent, { houses, source: 'trigger_cameo_reveal' });
    }
  }

  // Trigger-granted SuperWeapons
  for (const gr of superWeaponGrants) {
    const swId = resolver.swIndexList[gr.swIndex];
    if (swId) {
      const sw = resolver.resolveSuperWeapon(swId);
      registerSuperWeapon(sw, `trigger_${gr.grantMode}:${gr.triggerHouse || 'unknown'}`);
      const hName = gr.triggerHouse ? resolveHouseRef(gr.triggerHouse) : null;
      if (hName && houseMap.has(hName)) {
        houseMap.get(hName)._superWeapons.add(swId);
      }
    }
  }

  // Map-local [SuperWeaponTypes] overrides
  const mapSwSec = mapSections.get('SuperWeaponTypes') || {};
  for (const [k, swId] of Object.entries(mapSwSec)) {
    if (/^\d+$/.test(k) && swId) {
      const sw = resolver.resolveSuperWeapon(swId);
      registerSuperWeapon(sw, `map_override_index_${k}`);
    }
  }

  const allUnits = [...unitMap.values()];
  const allBuildings = [...buildingMap.values()];
  const allWeapons = [...weaponMap.values()];
  const superWeapons = [...superWeaponMap.values()];
  const heroes = allUnits.filter((u) => u.isHero);

  const psychicTech = {
    units: allUnits.filter((u) => u.isPsychicTech).map((u) => ({
      id: u.id,
      kind: u.kind,
      nameEn: u.nameEn,
      nameZh: u.nameZh,
      ...(u.baseNameEn ? { baseNameEn: u.baseNameEn, baseNameZh: u.baseNameZh } : {}),
      isHero: u.isHero,
      weapons: u.weapons.map((w) => ({ id: w.id, isMindControl: w.isMindControl, isPsychic: w.isPsychic })),
    })),
    buildings: allBuildings.filter((b) => b.isPsychicTech).map((b) => ({
      id: b.id,
      nameEn: b.nameEn,
      nameZh: b.nameZh,
      ...(b.baseNameEn ? { baseNameEn: b.baseNameEn, baseNameZh: b.baseNameZh } : {}),
      superWeapons: b.superWeapons.map((sw) => ({ id: sw.id, nameEn: sw.nameEn, nameZh: sw.nameZh })),
    })),
    weapons: allWeapons.filter((w) => w.isPsychic).map((w) => ({
      id: w.id,
      warhead: w.warhead,
      damage: w.damage,
      range: w.range,
      isMindControl: w.isMindControl,
      usedBy: w.usedBy,
    })),
    superWeapons: superWeapons.filter((sw) => sw.isPsychicTech).map((sw) => ({
      id: sw.id,
      nameEn: sw.nameEn,
      nameZh: sw.nameZh,
      type: sw.type,
      sources: sw.sources,
    })),
  };

  // Finalize houses array
  const houses = [...houseMap.values()].map((h) => ({
    name: h.name,
    country: h.country,
    countryNameEn: h.countryNameEn,
    countryNameZh: h.countryNameZh,
    side: h.side,
    actsLike: h.actsLike,
    playerControl: h.playerControl,
    color: h.color,
    allies: h.allies,
    techLevel: h.techLevel,
    credits: h.credits,
    iq: h.iq,
    edge: h.edge,
    percentBuilt: h.percentBuilt,
    structuresCount: h.structuresCount,
    unitsCount: h.unitsCount,
    infantryCount: h.infantryCount,
    aircraftCount: h.aircraftCount,
    teamTypesCount: h.teamTypesCount,
    structureIds: [...h._structures],
    unitIds: [...h._units],
    infantryIds: [...h._infantry],
    aircraftIds: [...h._aircraft],
    superWeaponIds: [...h._superWeapons],
  }));

  const playerHouseObj = houses.find((h) => h.playerControl) || houses.find((h) => h.name === basic.Player) || null;
  const titleEn = mission.uiNameKey ? csf.en.get(mission.uiNameKey) : (basic.Name || null);
  const titleZh = mission.uiNameKey ? csf.zh.get(mission.uiNameKey) : (mission.description || null);

  return {
    missionId: mission.missionId,
    faction: 'epsilon',
    category: mission.category,
    act: mission.act,
    order: mission.order,
    mapFile: mission.mapFile,
    sourceArchive,
    mapName: basic.Name || null,
    titleEn,
    titleZh,
    playerHouse: basic.Player || playerHouseObj?.name || null,
    playerCountry: playerHouseObj?.country || null,
    ...(mission.coopMeta ? { coopMeta: mission.coopMeta } : {}),
    houses,
    structures: structuresParsed.items,
    units: unitsParsed.items,
    infantry: infantryParsed.items,
    aircraft: aircraftParsed.items,
    taskForces,
    teamTypes,
    triggerArsenalRefs: {
      superWeaponGrants,
      cameoReveals,
    },
    arsenalSummary: {
      allUnits,
      allBuildings,
      allWeapons,
      psychicTech,
      superWeapons,
      heroes,
    },
    stats: {
      housesCount: houses.length,
      placedStructuresTotal: structuresParsed.totalPlaced,
      uniquePlacedStructures: structuresParsed.items.length,
      placedUnitsTotal: unitsParsed.totalPlaced,
      uniquePlacedUnits: unitsParsed.items.length,
      placedInfantryTotal: infantryParsed.totalPlaced,
      uniquePlacedInfantry: infantryParsed.items.length,
      placedAircraftTotal: aircraftParsed.totalPlaced,
      uniquePlacedAircraft: aircraftParsed.items.length,
      taskForcesCount: taskForces.length,
      teamTypesCount: teamTypes.length,
      uniqueUnitsCount: allUnits.length,
      uniqueBuildingsCount: allBuildings.length,
      uniqueWeaponsCount: allWeapons.length,
      superWeaponsCount: superWeapons.length,
      heroesCount: heroes.length,
      psychicUnitsCount: psychicTech.units.length,
      psychicBuildingsCount: psychicTech.buildings.length,
      psychicWeaponsCount: psychicTech.weapons.length,
      psychicSuperWeaponsCount: psychicTech.superWeapons.length,
    },
  };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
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

  const missionMoEntry = resolveFromMixes(mixes, 'missionmo.ini');
  if (!missionMoEntry) throw new Error('missionmo.ini not found in MIX archives');
  const missionMoRaw = missionMoEntry.buffer.toString('utf8');

  const rulesMoEntry = resolveFromMixes(mixes, 'rulesmo.ini');
  if (!rulesMoEntry) throw new Error('rulesmo.ini not found in MIX archives');
  const rulesMoRaw = rulesMoEntry.buffer.toString('utf8');

  const battleIniOrdered = parseIni(battleIniRaw, { keepOrder: true });
  const battleIni = parseIni(battleIniRaw);
  const mentalMapsIniOrdered = parseIni(mentalMapsIniRaw, { keepOrder: true });
  const mentalMapsIni = parseIni(mentalMapsIniRaw);
  const missionMoIni = parseIni(missionMoRaw);
  const rulesIni = parseIni(rulesMoRaw);

  // Load raw_rules_units.json
  const rawRulesUnits = JSON.parse(
    fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json'), 'utf8')
  );
  const rawCatalogById = new Map();
  for (const cat of Object.keys(rawRulesUnits.catalog)) {
    for (const item of rawRulesUnits.catalog[cat]) {
      rawCatalogById.set(item.id.toUpperCase(), item);
    }
  }

  // Load canonical hero weapon ZH enrichments
  const canon = JSON.parse(
    fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'factions_and_heroes_canon.json'), 'utf8')
  );
  const heroById = new Map();
  for (const h of canon.heroes_zh || []) {
    if (h.csf_key && h.csf_key.includes(':')) {
      const id = h.csf_key.split(':')[1].toUpperCase();
      heroById.set(id, h);
    }
  }

  const csf = loadCsfLookup();
  const missions = buildEpsilonCatalog(battleIniOrdered, battleIni, missionMoIni, mentalMapsIniOrdered, mentalMapsIni);

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const missing = [];
  const reportMissions = [];
  const globalUnits = new Set();
  const globalBuildings = new Set();
  const globalWeapons = new Set();
  const globalSuperWeapons = new Set();
  const globalPsychicIds = new Set();
  let totalNonDummyUnitsMissingEn = 0;
  let totalNonDummyUnitsMissingZh = 0;

  for (const mission of missions) {
    let mapText = null;
    let sourceArchive = null;

    if (mission.loosePath) {
      if (!fs.existsSync(mission.loosePath)) {
        missing.push({ missionId: mission.missionId, expected: mission.loosePath });
        continue;
      }
      mapText = fs.readFileSync(mission.loosePath, 'utf8');
      sourceArchive = path.relative(GAME_DIR, mission.loosePath);
    } else {
      const resolved = resolveFromMixes(mixes, mission.mapFile);
      if (!resolved) {
        missing.push({ missionId: mission.missionId, expected: mission.mapFile });
        continue;
      }
      mapText = resolved.buffer.toString('utf8');
      sourceArchive = resolved.sourceArchive;
    }

    const arsenal = extractMissionArsenal({
      mission,
      mapText,
      sourceArchive,
      rulesIni,
      rawCatalogById,
      rawCountries: rawRulesUnits.countries || {},
      heroById,
      csf,
    });

    const outPath = path.join(OUT_DIR, `${mission.missionId}.json`);
    fs.writeFileSync(outPath, JSON.stringify(arsenal, null, 2) + '\n', 'utf8');

    for (const u of arsenal.arsenalSummary.allUnits) {
      globalUnits.add(u.id);
      if (!u.isDummy) {
        if (!u.nameEn) totalNonDummyUnitsMissingEn++;
        if (!u.nameZh) totalNonDummyUnitsMissingZh++;
      }
    }
    for (const b of arsenal.arsenalSummary.allBuildings) globalBuildings.add(b.id);
    for (const w of arsenal.arsenalSummary.allWeapons) globalWeapons.add(w.id);
    for (const sw of arsenal.arsenalSummary.superWeapons) globalSuperWeapons.add(sw.id);
    for (const pu of arsenal.arsenalSummary.psychicTech.units) globalPsychicIds.add(`unit:${pu.id}`);
    for (const pb of arsenal.arsenalSummary.psychicTech.buildings) globalPsychicIds.add(`bldg:${pb.id}`);
    for (const pw of arsenal.arsenalSummary.psychicTech.weapons) globalPsychicIds.add(`wpn:${pw.id}`);
    for (const psw of arsenal.arsenalSummary.psychicTech.superWeapons) globalPsychicIds.add(`sw:${psw.id}`);

    reportMissions.push({
      missionId: mission.missionId,
      category: mission.category,
      ...arsenal.stats,
    });
  }

  if (missing.length > 0) {
    throw new Error(`Missing Epsilon maps: ${JSON.stringify(missing)}`);
  }

  console.log(JSON.stringify({
    faction: 'epsilon',
    missionsProcessed: reportMissions.length,
    outDir: OUT_DIR,
    uniqueGlobalUnits: globalUnits.size,
    uniqueGlobalBuildings: globalBuildings.size,
    uniqueGlobalWeapons: globalWeapons.size,
    uniqueGlobalSuperWeapons: globalSuperWeapons.size,
    uniqueGlobalPsychicTechEntries: globalPsychicIds.size,
    totalNonDummyUnitsMissingEn,
    totalNonDummyUnitsMissingZh,
    missions: reportMissions,
  }, null, 2));
}

main();
