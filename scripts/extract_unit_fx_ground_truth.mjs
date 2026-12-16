import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MENTAL_OMEGA_DIR || 'D:\\Mental Omega';
const MIX_PATH = path.join(GAME_DIR, 'expandmo99.mix');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'sources', 'unit_fx_ground_truth.json');

const SIDE_LABELS = {
  GDI: 'Allied',
  Nod: 'Soviet',
  ThirdSide: 'Epsilon',
  FourthSide: 'Foehn',
  Civilian: 'Civilian',
  Mutant: 'Mutant',
};

const SIDE_LABELS_ZH = {
  GDI: '盟军',
  Nod: '苏联',
  ThirdSide: '厄普西隆',
  FourthSide: '焚风反抗军',
  Civilian: '平民/中立',
  Mutant: '特殊/变异体',
};

// --- Westwood TS/RA2 CRC32 Padded Filename Hash & Unencrypted MIX Reader ---
// Reused from scripts/extract_arsenal_allied.mjs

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
  const { stripInlineComments = true } = options;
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

  const objCache = new Map();
  const objCacheLower = new Map();

  function entriesToObj(entries) {
    const obj = Object.create(null);
    if (!entries) return obj;
    for (const [k, v] of entries) {
      obj[k] = v;
    }
    return obj;
  }

  return {
    get(name) {
      if (!name) return null;
      return sections.get(name) || sectionsLower.get(name.toLowerCase()) || null;
    },
    getObject(name) {
      if (!name) return null;
      if (objCache.has(name)) return objCache.get(name);
      const low = name.toLowerCase();
      if (objCacheLower.has(low)) return objCacheLower.get(low);
      const entries = this.get(name);
      if (!entries) return null;
      const obj = entriesToObj(entries);
      objCache.set(name, obj);
      objCacheLower.set(low, obj);
      return obj;
    },
    has(name) {
      if (!name) return false;
      return sections.has(name) || sectionsLower.has(name.toLowerCase());
    },
    entries() {
      return sections.entries();
    },
  };
}

function splitCsv(val) {
  if (!val) return [];
  return val.split(',').map((s) => s.trim()).filter(Boolean);
}

function buildCsfLookup(csfFiles) {
  const exact = new Map();
  const lower = new Map();
  for (const filePath of csfFiles) {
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
      return lower.has(low) ? lower.get(low) : null;
    },
  };
}

// --- Value Parsing Helpers ---

function cleanOpt(v) {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  if (!s || s.toLowerCase() === 'none') return null;
  return s;
}

function parseBool(v, defaultVal = false) {
  if (v === undefined || v === null || v === '') return defaultVal;
  const s = String(v).trim().toLowerCase();
  if (s === 'yes' || s === 'true' || s === '1') return true;
  if (s === 'no' || s === 'false' || s === '0') return false;
  return defaultVal;
}

function parseNum(v, defaultVal = null) {
  if (v === undefined || v === null || v === '') return defaultVal;
  const n = Number(v);
  return Number.isFinite(n) ? n : defaultVal;
}

// --- Locomotion Decoder ---

const LOCOMOTOR_GUID_MAP = {
  '{4A582741-9839-11D1-B709-00A024DDAFD1}': 'Drive',
  '{4A582742-9839-11D1-B709-00A024DDAFD1}': 'Hover',
  '{4A582743-9839-11D1-B709-00A024DDAFD1}': 'Tunnel',
  '{4A582744-9839-11D1-B709-00A024DDAFD1}': 'Foot',
  '{4A582746-9839-11D1-B709-00A024DDAFD1}': 'Fly',
  '{4A582747-9839-11D1-B709-00A024DDAFD1}': 'Teleport',
  '{92612C46-F71F-11D1-AC9F-006008055BB5}': 'Jumpjet',
  '{2BEA74E1-7CCA-11D3-BE14-00104B62A16C}': 'Ship',
  '{55D141B8-DB94-11D1-AC98-006008055BB5}': 'Mech',
  '{B7B49766-E576-11D3-9BD9-00104B972FE8}': 'Rocket',
};

function decodeLocomotion(category, sec) {
  if (category === 'structure') {
    return {
      locomotor: 'Structure',
      locomotor_guid: null,
      locomotor_raw_type: 'Building',
      speed_type: null,
      movement_zone: null,
      is_amphibious: false,
      is_naval: false,
      is_subterranean: false,
      is_teleport: false,
    };
  }

  const guid = cleanOpt(sec.Locomotor);
  const rawType = guid ? (LOCOMOTOR_GUID_MAP[guid.toUpperCase()] || 'Unknown') : null;
  const speedType = cleanOpt(sec.SpeedType);
  const movementZone = cleanOpt(sec.MovementZone);
  const navalFlag = parseBool(sec.Naval, false);
  const crusher = parseBool(sec.Crusher, false);

  const isAmphibious =
    speedType === 'Amphibious' ||
    speedType === 'Hover' ||
    (movementZone ? /amphibious/i.test(movementZone) : false);
  const isNaval =
    navalFlag ||
    rawType === 'Ship' ||
    speedType === 'Float' ||
    movementZone === 'Water';
  const isSubterranean = rawType === 'Tunnel' || movementZone === 'Subterannean';
  const isTeleport = rawType === 'Teleport';

  let locomotor;
  if (category === 'aircraft') {
    locomotor = 'Aircraft/Helicopter';
  } else if (rawType === 'Fly' || rawType === 'Rocket') {
    locomotor = 'Aircraft/Helicopter';
  } else if (rawType === 'Jumpjet') {
    locomotor = 'Jumpjet';
  } else if (rawType === 'Ship' || (navalFlag && rawType !== 'Hover' && speedType !== 'Hover')) {
    locomotor = 'Naval';
  } else if (speedType === 'Float') {
    locomotor = 'Naval';
  } else if (rawType === 'Hover' || speedType === 'Hover') {
    locomotor = 'Hover';
  } else if (speedType === 'Amphibious') {
    locomotor = 'Amphibious';
  } else if (rawType === 'Foot') {
    locomotor = 'Foot';
  } else if (rawType === 'Teleport') {
    if (category === 'infantry') {
      locomotor = 'Foot';
    } else {
      locomotor = crusher ? 'Tracked/Crusher' : 'Wheeled';
    }
  } else if (rawType === 'Drive' || rawType === 'Tunnel' || rawType === 'Mech') {
    locomotor = crusher ? 'Tracked/Crusher' : 'Wheeled';
  } else if (category === 'infantry') {
    locomotor = 'Foot';
  } else {
    locomotor = crusher ? 'Tracked/Crusher' : 'Wheeled';
  }

  return {
    locomotor,
    locomotor_guid: guid,
    locomotor_raw_type: rawType,
    speed_type: speedType,
    movement_zone: movementZone,
    is_amphibious: isAmphibious,
    is_naval: isNaval,
    is_subterranean: isSubterranean,
    is_teleport: isTeleport,
  };
}

// --- RGB & Visual FX Color Decoders ---

const EXACT_LASER_COLOR_ZH = new Map([
  ['200,0,0|200,0,0', '深红/绯红激光'],
  ['200,0,0|155,0,0', '深红/暗红重型狙击激光'],
  ['255,0,0|255,0,0', '亮红/绯红高能激光'],
  ['255,0,0|0,0,0', '亮红黑边激光指示器'],
  ['225,0,0|225,0,0', '鲜红高能激光'],
  ['245,0,0|245,0,0', '炽红高能精英激光'],
  ['155,0,0|0,0,0', '暗红激光'],
  ['123,123,123|123,123,123', '雪白/银白棱镜强光'],
  ['255,123,123|255,123,123', '炽红/粉白高能棱镜强光'],
  ['123,123,163|123,123,163', '蓝白/淡紫白棱镜激光'],
  ['255,123,163|255,123,163', '粉紫/洋红高能棱镜激光'],
  ['255,255,255|255,255,255', '纯白高能脉冲光束'],
  ['0,0,0|255,255,255', '黑心白边脉冲网束'],
  ['0,0,0|225,225,255', '黑心冰白边脉冲网束'],
  ['100,100,245|10,10,245', '冰蓝/深蓝冷冻光束'],
  ['100,100,255|20,20,255', '炽蓝/幽蓝高能冷冻光束'],
  ['0,10,100|0,20,75', '暗蓝冷冻光束'],
  ['0,10,125|0,20,100', '深蓝冷冻光束'],
  ['0,15,200|0,25,125', '深靛蓝高能冷冻光束'],
  ['0,255,205|0,0,0', '青碧/电青EMP激光'],
  ['45,195,160|0,0,0', '青绿迷幻神经射线'],
  ['92,235,135|92,235,175', '翠绿/碧绿离子轨炮光束'],
  ['92,235,175|0,0,0', '翠绿/碧绿切割激光'],
  ['92,235,175|92,235,175', '碧绿高能离子光束'],
  ['0,200,0|0,200,0', '翠绿毒蚀/激光束'],
  ['50,170,0|50,170,0', '亮绿毒蚀/激光束'],
  ['0,175,0|0,0,0', '深绿指示激光'],
  ['0,150,0|0,150,0', '幽绿堡垒激光'],
  ['60,140,0|60,140,0', '黄绿高能激光'],
  ['255,255,0|0,0,0', '明黄电击晕眩激光'],
  ['225,175,0|80,40,0', '金橙/琥珀热能轨炮光束'],
  ['255,155,0|90,30,0', '炽橙/赤金高能轨炮光束'],
  ['225,225,0|80,40,0', '金黄/琥珀强能轨炮光束'],
  ['216,0,184|80,0,88', '紫红/品红变异射线'],
  ['225,50,225|225,50,225', '亮紫/品红射线'],
  ['74,81,189|74,81,189', '靛蓝/深紫蓝引力光束'],
  ['34,41,89|74,81,189', '深靛蓝引力强光束'],
]);

function parseRgbTuple(str) {
  if (!str) return null;
  const parts = str.split(',').map((s) => Number(s.trim()));
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  return parts;
}

function describeRgbFallbackZh(rgb, suffix = '激光') {
  if (!rgb) return null;
  const [r, g, b] = rgb;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  if (max < 20) return `暗黑${suffix}`;
  if (max - min < 30) {
    if (max >= 230) return `纯白${suffix}`;
    if (max >= 110) return `银白${suffix}`;
    return `灰白${suffix}`;
  }
  if (r > g + 60 && r > b + 60) {
    if (g > 110) return `金橙${suffix}`;
    return r >= 220 ? `亮红/绯红${suffix}` : `深红/绯红${suffix}`;
  }
  if (g > r + 40 && g > b + 40) return `翠绿${suffix}`;
  if (b > r + 40 && b > g + 40) return `幽蓝/冰蓝${suffix}`;
  if (r > 160 && g > 160 && b < 100) return `金黄${suffix}`;
  if (r > 150 && b > 140 && g < 120) return `紫红/品红${suffix}`;
  if (g > 150 && b > 140 && r < 110) return `青碧${suffix}`;
  return `彩色${suffix}(RGB:${r},${g},${b})`;
}

function decodeLaserColorZh(innerRgbStr, outerRgbStr, isHouseColor) {
  if (isHouseColor) {
    return '随所属阵营色变化';
  }
  const innerNorm = innerRgbStr ? innerRgbStr.replace(/\s+/g, '') : '';
  const outerNorm = outerRgbStr ? outerRgbStr.replace(/\s+/g, '') : '';
  const exactKey = `${innerNorm}|${outerNorm}`;
  if (EXACT_LASER_COLOR_ZH.has(exactKey)) {
    return EXACT_LASER_COLOR_ZH.get(exactKey);
  }
  const primaryRgb = parseRgbTuple(innerNorm) || parseRgbTuple(outerNorm);
  const primaryNorm = primaryRgb ? primaryRgb.join(',') : '';
  if (primaryNorm === '0,0,0' && outerNorm) {
    const outerRgb = parseRgbTuple(outerNorm);
    return outerRgb ? `黑心${describeRgbFallbackZh(outerRgb, '光束')}` : null;
  }
  return describeRgbFallbackZh(primaryRgb, '激光');
}

const EXACT_BOLT_COLOR_ZH = new Map([
  ['55,145,225||', '幽蓝电弧'],
  ['255,200,200|255,200,200|255,255,255', '红白高能电弧'],
  ['255,255,10||', '金黄电弧'],
  ['255,200,200|255,20,20|255,255,255', '赤红白芯高能电弧'],
  ['255,255,255|0,0,255|200,200,225', '蓝白电弧'],
  ['100,115,225|50,90,215|150,150,240', '深蓝紫电弧'],
  ['255,25,25|255,25,25|200,200,225', '赤红电弧'],
  ['200,200,100|200,200,100|200,200,155', '淡金白电弧'],
]);

function decodeBoltColorZh(c1, c2, c3, isElectricBolt) {
  if (!isElectricBolt && !c1 && !c2 && !c3) return null;
  const n1 = c1 ? c1.replace(/\s+/g, '') : '';
  const n2 = c2 ? c2.replace(/\s+/g, '') : '';
  const n3 = c3 ? c3.replace(/\s+/g, '') : '';
  if (!n1 && !n2 && !n3) {
    return '默认蓝白电弧';
  }
  const key = `${n1}|${n2}|${n3}`;
  if (EXACT_BOLT_COLOR_ZH.has(key)) {
    return EXACT_BOLT_COLOR_ZH.get(key);
  }
  const rgb = parseRgbTuple(n1) || parseRgbTuple(n2) || parseRgbTuple(n3);
  return describeRgbFallbackZh(rgb, '电弧') || '默认蓝白电弧';
}

// --- Warhead Verses Target Affinity Decoder ---

function parsePercent(str) {
  if (!str) return 0;
  const n = parseFloat(String(str).replace('%', '').trim());
  return Number.isFinite(n) ? n : 0;
}

function decodeVerses(versesRaw, damage) {
  if (!versesRaw) {
    return {
      verses_raw: null,
      anti_infantry: false,
      anti_armor: false,
      anti_structure: false,
      verses_summary: null,
    };
  }
  const parts = versesRaw.split(',').map((s) => parsePercent(s));
  // RA2/YR/MO Verses 11 slots:
  // [0]=none, [1]=flak, [2]=plate (Infantry)
  // [3]=light, [4]=medium, [5]=heavy (Armor/Vehicles)
  // [6]=wood, [7]=steel, [8]=concrete (Structures)
  // [9]=special_1, [10]=special_2
  const infArr = parts.slice(0, 3);
  const armArr = parts.slice(3, 6);
  const strArr = parts.slice(6, 9);

  const maxInf = infArr.length ? Math.max(...infArr) : 0;
  const maxArm = armArr.length ? Math.max(...armArr) : 0;
  const maxStr = strArr.length ? Math.max(...strArr) : 0;

  const hasDamage = damage === null || damage === undefined || damage > 0;

  return {
    verses_raw: versesRaw,
    anti_infantry: hasDamage && maxInf >= 25,
    anti_armor: hasDamage && maxArm >= 25,
    anti_structure: hasDamage && maxStr >= 25,
    verses_summary: {
      infantry_max_pct: maxInf,
      armor_max_pct: maxArm,
      structure_max_pct: maxStr,
      infantry_pcts: infArr,
      armor_pcts: armArr,
      structure_pcts: strArr,
    },
  };
}

// --- Weapon & FX Ground Truth Resolver ---

const CRYO_PATTERN = /cryo|freeze|frost|blizz|icefx|cryexp|icemu/i;
const SONIC_PATTERN = /sonic|soundwave|emitterzap|emitterwarhead/i;

function resolveWeaponRecord(weaponId, rulesIni, defaultRadColor) {
  const wid = cleanOpt(weaponId);
  if (!wid) return null;
  const w = rulesIni.getObject(wid);
  if (!w) {
    return {
      weapon_id: wid,
      missing_section: true,
    };
  }

  const warheadId = cleanOpt(w.Warhead);
  const wh = warheadId ? (rulesIni.getObject(warheadId) || {}) : {};
  const projId = cleanOpt(w.Projectile);
  const pr = projId ? (rulesIni.getObject(projId) || {}) : {};

  const damage = parseNum(w.Damage, null);
  const rof = parseNum(w.ROF, null);
  const range = parseNum(w.Range, null);
  const burst = parseNum(w.Burst, 1);

  // Target restrictions
  const aa = parseBool(pr.AA, false);
  const ag = parseBool(pr.AG, true);
  const versesInfo = decodeVerses(cleanOpt(wh.Verses), damage);

  // Laser FX
  const laserInnerRgb = cleanOpt(w.LaserInnerColor);
  const laserOuterRgb = cleanOpt(w.LaserOuterColor);
  const isHouseColor = parseBool(w.IsHouseColor, false);
  const isLaser =
    parseBool(w.IsLaser, false) ||
    parseBool(w.IsBigLaser, false) ||
    Boolean(laserInnerRgb || laserOuterRgb);
  const laserDuration = parseNum(w.LaserDuration, null);
  const laserColorZh = isLaser ? decodeLaserColorZh(laserInnerRgb, laserOuterRgb, isHouseColor) : null;

  // Electric Bolt FX
  const boltC1 = cleanOpt(w['Bolt.Color1']);
  const boltC2 = cleanOpt(w['Bolt.Color2']);
  const boltC3 = cleanOpt(w['Bolt.Color3']);
  const isElectricBolt =
    parseBool(w.IsElectricBolt, false) ||
    Boolean(boltC1 || boltC2 || boltC3);
  const boltColorsRgb = (boltC1 || boltC2 || boltC3)
    ? { color1: boltC1, color2: boltC2, color3: boltC3 }
    : null;
  const boltColorZh = decodeBoltColorZh(boltC1, boltC2, boltC3, isElectricBolt);

  // Rad Beam / Radiation FX
  const radLevel = parseNum(w.RadLevel, null);
  const beamColor = cleanOpt(w['Beam.Color']);
  const isRadBeam =
    parseBool(w.IsRadBeam, false) ||
    parseBool(w.IsRadEruption, false) ||
    parseBool(wh.Radiation, false) ||
    (radLevel !== null && radLevel > 0);
  const radColorRgb = isRadBeam ? (beamColor || defaultRadColor || null) : null;

  // Projectile flags
  const projImage = cleanOpt(pr.Image);
  const rotVal = parseNum(pr.ROT, 0);
  const rotates = rotVal > 0;
  const arcing = parseBool(pr.Arcing, false);
  const flak = parseBool(pr.FlakScatter, false);

  // Special FX flags: sonic / psychic / cryo
  const warheadAnim = cleanOpt(wh.AnimList);
  const infDeathAnim = cleanOpt(wh.InfDeathAnim);
  const aeAnim = cleanOpt(wh['AttachEffect.Animation']);

  const sonic =
    parseBool(wh.Sonic, false) ||
    SONIC_PATTERN.test(`${wid} ${warheadId || ''} ${warheadAnim || ''}`);

  const psychic =
    parseBool(wh.PsychicDamage, false) ||
    parseBool(wh.Psychedelic, false) ||
    parseBool(wh.MindControl, false);

  const cryo =
    (infDeathAnim ? /FREEZE/i.test(infDeathAnim) : false) ||
    CRYO_PATTERN.test(
      `${wid} ${warheadId || ''} ${warheadAnim || ''} ${aeAnim || ''} ${projImage || ''} ${cleanOpt(w.Anim) || ''}`
    );

  // Extra beam/particle metadata for completeness
  const isRailgun = parseBool(w.IsRailgun, false) || parseBool(w.IsDetachedRailgun, false);
  const isMagBeam = parseBool(w.IsMagBeam, false);
  const waveColorRgb = cleanOpt(w['Wave.Color']);

  return {
    weapon_id: wid,
    damage,
    rof,
    range,
    burst,
    warhead: warheadId,
    projectile: projId,

    // Target restrictions
    aa,
    ag,
    anti_infantry: versesInfo.anti_infantry,
    anti_armor: versesInfo.anti_armor,
    anti_structure: versesInfo.anti_structure,
    verses_raw: versesInfo.verses_raw,
    verses_summary: versesInfo.verses_summary,

    // Laser FX
    is_laser: isLaser,
    is_big_laser: parseBool(w.IsBigLaser, false),
    laser_inner_rgb: laserInnerRgb,
    laser_outer_rgb: laserOuterRgb,
    is_house_color: isHouseColor,
    laser_duration: laserDuration,
    laser_color_zh: laserColorZh,

    // Electric Bolt FX
    is_electric_bolt: isElectricBolt,
    bolt_colors_rgb: boltColorsRgb,
    bolt_color_zh: boltColorZh,

    // Radiation FX
    is_rad_beam: isRadBeam,
    rad_color_rgb: radColorRgb,
    rad_level: radLevel,

    // Audio & Animation FX
    anim: cleanOpt(w.Anim),
    report: cleanOpt(w.Report),
    warhead_anim: warheadAnim,
    inf_death: parseNum(wh.InfDeath, null),
    inf_death_anim: infDeathAnim,

    // Projectile & Special FX Flags
    projectile_image: projImage,
    rotates,
    rot: rotVal,
    arcing,
    flak,
    sonic,
    psychic,
    cryo,

    // Additional Ares/YR beam metadata
    is_railgun: isRailgun,
    is_mag_beam: isMagBeam,
    beam_color_rgb: beamColor,
    wave_color_rgb: waveColorRgb,
    attached_particle_system: cleanOpt(w.AttachedParticleSystem) || cleanOpt(pr.AttachedSystem),
    temporal: parseBool(wh.Temporal, false),
    em_effect: parseBool(wh.EMEffect, false),
    attach_effect_anim: aeAnim,
  };
}

// --- Inclusion Filters ---

const NOTABLE_EXTRA_STRUCTURES = new Set([
  'YAROCK', 'GAMISL', 'GARAIN', 'FTHQ', 'NAPSYB', 'YACOMD',
  'GASNPR', 'NASPOT', 'YASPOT', 'FASPOT',
  'CALAB', 'CAHOSP', 'CAAIRP', 'CAOILD', 'CASLAB', 'CAMACH', 'CAOUTP', 'CAPOWR',
  'CASPAC', 'CADOME', 'CABATT', 'GACOND', 'GAENGN', 'CACITY05', 'CAPARS01',
  'CAKANE03', 'NAPWR', 'NADOME', 'NATEKN', 'GAPWR', 'GADOME',
  'CARUS02A', 'CARUS02B', 'CARUS02G', 'MAYAN', 'CAMEX01',
  'GACRYOS', 'RADFLD1', 'RADFLD2', 'ORCINX', 'CAPP', 'MODEV',
]);

function hasAnyWeapon(sec) {
  return Boolean(
    cleanOpt(sec.Primary) ||
    cleanOpt(sec.Secondary) ||
    cleanOpt(sec.OccupyWeapon) ||
    cleanOpt(sec.Weapon1) ||
    (cleanOpt(sec.DeathWeapon) && cleanOpt(sec.DeathWeapon) !== 'UnitDeathWeapon')
  );
}

function shouldIncludeUnit(id, category, sec) {
  if (!sec) return false;
  const up = id.toUpperCase();
  const hasOwner = splitCsv(sec.Owner).length > 0;
  const hasWep = hasAnyWeapon(sec);
  const selectable = parseBool(sec.IsSelectableCombatant, false);
  const hasSw = Boolean(cleanOpt(sec.SuperWeapon));
  const tl = parseNum(sec.TechLevel, null);
  const isCivCat = sec.Category === 'Civilian';

  if (category === 'infantry' || category === 'aircraft') {
    return true;
  }

  if (category === 'vehicle') {
    const hasDeploy = Boolean(
      cleanOpt(sec.DeploysInto) ||
      cleanOpt(sec.UndeploysInto) ||
      cleanOpt(sec['Convert.Deploy']) ||
      cleanOpt(sec['Convert.Water']) ||
      cleanOpt(sec['Convert.Land'])
    );
    const hasSpawner = Boolean(cleanOpt(sec.Spawns));
    const cost = parseNum(sec.Cost, 0);
    return hasOwner || hasWep || selectable || hasSw || hasDeploy || hasSpawner || (cost > 0 && !isCivCat);
  }

  if (category === 'structure') {
    if (NOTABLE_EXTRA_STRUCTURES.has(up)) return true;
    const rawName = sec.Name || '';
    const isMapPropJunk =
      /\(Do Not Use\)|Light Post|Dummy Cash|Custom Prop|Destructible Rocks/i.test(rawName) ||
      parseBool(sec.InvisibleInGame, false);
    if (isMapPropJunk && !hasWep && !hasSw) return false;
    const isTech =
      /^tech/i.test(sec.Category || '') ||
      parseBool(sec.Capturable, false) ||
      parseBool(sec.NeedsEngineer, false) ||
      parseBool(sec.Spyable, false) ||
      (tl !== null && tl >= 0 && tl <= 10 && !isCivCat);
    const isDefense = parseBool(sec.IsBaseDefense, false);
    const isWall = parseBool(sec.Wall, false);
    return hasOwner || hasWep || hasSw || isTech || isDefense || isWall || (selectable && !isCivCat);
  }

  return false;
}

// --- Main ---

function main() {
  const mix = openMixArchive(MIX_PATH);
  let rulesIni;
  let artIni;

  try {
    const rulesBuf = mix.read('rulesmo.ini');
    const artBuf = mix.read('artmo.ini');
    if (!rulesBuf || !artBuf) {
      throw new Error('Failed to read rulesmo.ini or artmo.ini from expandmo99.mix');
    }
    rulesIni = parseIniSections(rulesBuf.toString('utf8'), { stripInlineComments: true });
    artIni = parseIniSections(artBuf.toString('utf8'), { stripInlineComments: true });
  } finally {
    mix.close();
  }

  const rawRulesData = JSON.parse(
    fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json'), 'utf8')
  );

  // Load CSF JSONs (in precedence order: ra2md -> stringtable00/10 -> stringtable01/11)
  const enCsf = buildCsfLookup([
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_ra2md.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_stringtable00.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'en_stringtable01.json'),
  ]);
  const zhCsf = buildCsfLookup([
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_ra2md.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_stringtable10.json'),
    path.join(PROJECT_ROOT, 'sources', 'csf', 'zh_stringtable11.json'),
  ]);

  // Index raw_rules_units.json as fallback
  const rawById = new Map();
  for (const bucket of ['infantry', 'vehicles', 'aircraft', 'buildings', 'superweapons']) {
    for (const item of rawRulesData.catalog?.[bucket] || []) {
      rawById.set(item.id.toUpperCase(), item);
    }
  }

  // Country -> Side lookup from rulesmo.ini [Countries]
  const countryToSide = new Map();
  for (const [, cid] of rulesIni.get('Countries') || []) {
    if (!cid) continue;
    const cSec = rulesIni.getObject(cid);
    if (cSec?.Side) {
      countryToSide.set(cid.toUpperCase(), cSec.Side);
    }
  }
  for (const [cid, cinfo] of Object.entries(rawRulesData.countries || {})) {
    if (!countryToSide.has(cid.toUpperCase()) && cinfo.side) {
      countryToSide.set(cid.toUpperCase(), cinfo.side);
    }
  }

  // Global Radiation default color
  const radSection = rulesIni.getObject('Radiation') || {};
  const defaultRadColor = cleanOpt(radSection.RadColor) || '200,100,0';

  // Reverse maps for undeploys_into & convert_deploy
  const reverseBuildingDeployMap = new Map(); // targetBuildingUpper -> sourceVehicleId
  const convertDeploySourceMap = new Map(); // deployedVariantUpper -> baseUnitId
  const listDefs = [
    ['InfantryTypes', 'infantry'],
    ['VehicleTypes', 'vehicle'],
    ['AircraftTypes', 'aircraft'],
    ['BuildingTypes', 'structure'],
  ];

  // Track list order to distinguish base vs secondary mode in bidirectional Convert.Deploy pairs
  const typeListOrder = new Map();
  let orderIdx = 0;
  for (const [secName] of listDefs) {
    for (const [, id] of rulesIni.get(secName) || []) {
      if (!id) continue;
      if (!typeListOrder.has(id.toUpperCase())) {
        typeListOrder.set(id.toUpperCase(), orderIdx++);
      }
      const s = rulesIni.getObject(id);
      if (!s) continue;
      const dep = cleanOpt(s.DeploysInto);
      if (dep && !reverseBuildingDeployMap.has(dep.toUpperCase())) {
        reverseBuildingDeployMap.set(dep.toUpperCase(), id);
      }
    }
  }

  for (const [secName] of listDefs) {
    for (const [, id] of rulesIni.get(secName) || []) {
      if (!id) continue;
      const s = rulesIni.getObject(id);
      if (!s) continue;
      const cdep = cleanOpt(s['Convert.Deploy']);
      if (!cdep) continue;
      const targetSec = rulesIni.getObject(cdep);
      const targetBack = targetSec ? cleanOpt(targetSec['Convert.Deploy']) : null;
      if (targetBack && targetBack.toUpperCase() === id.toUpperCase()) {
        // Bidirectional pair: base has lower TechLevel, or no parenthetical mode suffix, or earlier list order
        const tlA = parseNum(s.TechLevel, 99);
        const tlB = parseNum(targetSec.TechLevel, 99);
        const parenA = /\(/.test(s.Name || '');
        const parenB = /\(/.test(targetSec.Name || '');
        const ordA = typeListOrder.get(id.toUpperCase()) ?? 99999;
        const ordB = typeListOrder.get(cdep.toUpperCase()) ?? 99999;
        const aIsBase =
          tlA !== tlB ? tlA < tlB : (parenA !== parenB ? !parenA : ordA < ordB);
        if (aIsBase) {
          convertDeploySourceMap.set(cdep.toUpperCase(), id);
        }
      }
    }
  }

  function resolveNames(id, sec) {
    const rawRule = rawById.get(id.toUpperCase()) || null;
    const uiNameKey = cleanOpt(sec.UIName) && sec.UIName !== 'TXT_NONE'
      ? sec.UIName
      : (rawRule?.uiNameKey || null);

    let nameEn =
      (uiNameKey ? enCsf.get(uiNameKey) : null) ||
      enCsf.get(`Name:${id}`) ||
      cleanOpt(sec.Name) ||
      rawRule?.nameEn ||
      rawRule?.rawName ||
      null;

    let nameZh =
      (uiNameKey ? zhCsf.get(uiNameKey) : null) ||
      zhCsf.get(`Name:${id}`) ||
      rawRule?.nameZh ||
      null;

    // Fallback via Image -> rawRule if missing Chinese name
    const imgId = cleanOpt(sec.Image);
    if ((!nameZh || !nameEn) && imgId) {
      const imgRule = rawById.get(imgId.toUpperCase());
      if (!nameZh && imgRule?.nameZh) nameZh = imgRule.nameZh;
      if (!nameEn && imgRule?.nameEn) nameEn = imgRule.nameEn;
    }

    return { name_en: nameEn, name_zh: nameZh, ui_name_key: uiNameKey };
  }

  function resolveSides(owners) {
    const sideIds = [];
    const seen = new Set();
    for (const o of owners) {
      const s = countryToSide.get(o.toUpperCase());
      if (s && !seen.has(s)) {
        seen.add(s);
        sideIds.push(s);
      }
    }
    const sideLabels = sideIds.map((s) => SIDE_LABELS[s] || s);
    const sideLabelsZh = sideIds.map((s) => SIDE_LABELS_ZH[s] || s);
    return {
      side: sideLabels.length === 1 ? sideLabels[0] : (sideLabels.length > 1 ? sideLabels : null),
      side_ids: sideIds,
      side_labels: sideLabels,
      side_labels_zh: sideLabelsZh,
    };
  }

  // Extract all qualifying units
  const units = {};
  const counts = {
    total: 0,
    infantry: 0,
    vehicle: 0,
    aircraft: 0,
    structure: 0,
    missing_name_en: 0,
    missing_name_zh: 0,
  };
  const locoBreakdown = {};
  const fxSummary = {
    units_with_laser: 0,
    units_with_electric_bolt: 0,
    units_with_rad_beam: 0,
    units_with_sonic: 0,
    units_with_psychic: 0,
    units_with_cryo: 0,
  };

  const swGrantedBy = new Map(); // swIdUpper -> Set(unitId)

  for (const [listSection, category] of listDefs) {
    const seenIds = new Set();
    for (const [, rawId] of rulesIni.get(listSection) || []) {
      const id = cleanOpt(rawId);
      if (!id || seenIds.has(id.toUpperCase())) continue;
      seenIds.add(id.toUpperCase());

      const sec = rulesIni.getObject(id);
      if (!sec) continue;
      if (!shouldIncludeUnit(id, category, sec)) continue;

      const names = resolveNames(id, sec);
      const owners = splitCsv(sec.Owner);
      const sideInfo = resolveSides(owners);
      const techLevel = parseNum(sec.TechLevel, null);

      // Art resolution
      const artSectionId = cleanOpt(sec.Image) || id;
      const artSec = artIni.getObject(artSectionId) || artIni.getObject(id) || {};
      const cameo =
        cleanOpt(artSec.CameoPCX) ||
        cleanOpt(artSec.Cameo) ||
        cleanOpt(artSec.AltCameoPCX) ||
        cleanOpt(artSec.AltCameo) ||
        null;

      // Locomotion & physical traits
      const loco = decodeLocomotion(category, sec);
      const speed = parseNum(sec.Speed, null);
      const crusher = parseBool(sec.Crusher, false);
      const passengers = parseNum(sec.Passengers, null);

      const rawDeploysInto = cleanOpt(sec.DeploysInto);
      const rawUndeploysInto = cleanOpt(sec.UndeploysInto);
      const convertDeploy = cleanOpt(sec['Convert.Deploy']);
      const convertWater = cleanOpt(sec['Convert.Water']);
      const convertLand = cleanOpt(sec['Convert.Land']);

      const deploysInto =
        rawDeploysInto ||
        (convertDeploy && !convertDeploySourceMap.has(id.toUpperCase()) ? convertDeploy : null);
      const undeploysInto =
        rawUndeploysInto ||
        reverseBuildingDeployMap.get(id.toUpperCase()) ||
        convertDeploySourceMap.get(id.toUpperCase()) ||
        null;

      const sensors = parseBool(sec.Sensors, false);
      const sensorsSight = parseNum(sec.SensorsSight, null);
      const detectDisguise = parseBool(sec.DetectDisguise, false);
      const cloakable = parseBool(sec.Cloakable, false);
      const detector = sensors || (sensorsSight !== null && sensorsSight > 0) || detectDisguise;

      // Weapons resolution (handling both Primary/Secondary and Weapon1..WeaponN)
      const isGunner = parseBool(sec.Gunner, false);
      const weaponCount = parseNum(sec.WeaponCount, 0);

      let primaryId = cleanOpt(sec.Primary) || cleanOpt(sec.Weapon1);
      let elitePrimaryId = cleanOpt(sec.ElitePrimary) || cleanOpt(sec.EliteWeapon1);
      let secondaryId = cleanOpt(sec.Secondary);
      let eliteSecondaryId = cleanOpt(sec.EliteSecondary);

      const stagedWeapons = [];
      if (weaponCount > 0 && !isGunner) {
        const seenStaged = new Set();
        for (let idx = 1; idx <= weaponCount; idx++) {
          const wId = cleanOpt(sec[`Weapon${idx}`]);
          const ewId = cleanOpt(sec[`EliteWeapon${idx}`]);
          if (wId && !seenStaged.has(wId)) {
            seenStaged.add(wId);
            stagedWeapons.push({ slot: `Weapon${idx}`, weapon_id: wId, elite_weapon_id: ewId });
            if (!secondaryId && wId !== primaryId) {
              secondaryId = wId;
            }
          }
          if (ewId && !eliteSecondaryId && ewId !== elitePrimaryId && ewId !== primaryId) {
            eliteSecondaryId = ewId;
          }
        }
      }

      const occupyId = cleanOpt(sec.OccupyWeapon);
      const eliteOccupyId = cleanOpt(sec.EliteOccupyWeapon);
      const deathWeaponId = cleanOpt(sec.DeathWeapon);

      const weapons = {
        primary: resolveWeaponRecord(primaryId, rulesIni, defaultRadColor),
        secondary: resolveWeaponRecord(secondaryId, rulesIni, defaultRadColor),
        elite_primary: resolveWeaponRecord(elitePrimaryId, rulesIni, defaultRadColor),
        elite_secondary: resolveWeaponRecord(eliteSecondaryId, rulesIni, defaultRadColor),
        occupy_weapon: resolveWeaponRecord(occupyId, rulesIni, defaultRadColor),
        elite_occupy_weapon: resolveWeaponRecord(eliteOccupyId, rulesIni, defaultRadColor),
      };

      const deathWeaponRec =
        deathWeaponId && deathWeaponId !== 'UnitDeathWeapon'
          ? resolveWeaponRecord(deathWeaponId, rulesIni, defaultRadColor)
          : null;

      // Track FX summary across all resolved weapons on this unit
      const activeWeapons = Object.values(weapons).filter(Boolean);
      if (activeWeapons.some((w) => w.is_laser)) fxSummary.units_with_laser++;
      if (activeWeapons.some((w) => w.is_electric_bolt)) fxSummary.units_with_electric_bolt++;
      if (activeWeapons.some((w) => w.is_rad_beam)) fxSummary.units_with_rad_beam++;
      if (activeWeapons.some((w) => w.sonic)) fxSummary.units_with_sonic++;
      if (activeWeapons.some((w) => w.psychic)) fxSummary.units_with_psychic++;
      if (activeWeapons.some((w) => w.cryo)) fxSummary.units_with_cryo++;

      const superWeaponId = cleanOpt(sec.SuperWeapon);
      if (superWeaponId) {
        const swUp = superWeaponId.toUpperCase();
        if (!swGrantedBy.has(swUp)) swGrantedBy.set(swUp, new Set());
        swGrantedBy.get(swUp).add(id);
      }

      const isHero =
        category !== 'structure' &&
        (sec.Category === 'VIP' ||
          parseNum(sec.BuildLimit, null) === 1 ||
          /hero|vip/i.test(sec.Category || ''));

      const entry = {
        id,
        category,
        name_en: names.name_en,
        name_zh: names.name_zh,
        raw_name: cleanOpt(sec.Name),
        ui_name_key: names.ui_name_key,

        owner: owners,
        side: sideInfo.side,
        side_ids: sideInfo.side_ids,
        side_labels_zh: sideInfo.side_labels_zh,
        tech_level: techLevel,
        cost: parseNum(sec.Cost, null),
        strength: parseNum(sec.Strength, null),
        armor: cleanOpt(sec.Armor),
        unit_category: cleanOpt(sec.Category),
        is_hero: isHero,

        // Art & Appearance
        image: artSectionId,
        raw_image: cleanOpt(sec.Image),
        voxel: parseBool(artSec.Voxel, false),
        cameo,
        alt_cameo: cleanOpt(artSec.AltCameoPCX) || cleanOpt(artSec.AltCameo) || null,
        sequence: cleanOpt(artSec.Sequence),
        remapable: parseBool(artSec.Remapable, false),

        // Locomotion & Physical Traits
        speed,
        locomotor: loco.locomotor,
        locomotor_guid: loco.locomotor_guid,
        locomotor_raw_type: loco.locomotor_raw_type,
        speed_type: loco.speed_type,
        movement_zone: loco.movement_zone,
        is_amphibious: loco.is_amphibious,
        is_naval: loco.is_naval,
        is_subterranean: loco.is_subterranean,
        is_teleport: loco.is_teleport,
        crusher,
        passengers,
        deploys_into: deploysInto,
        undeploys_into: undeploysInto,
        convert_deploy: convertDeploy,
        convert_water: convertWater,
        convert_land: convertLand,
        sensors,
        sensors_sight: sensorsSight,
        detect_disguise: detectDisguise,
        cloakable,
        detector,

        // Special & Spawner / Superweapon traits
        spawns: cleanOpt(sec.Spawns),
        superweapon: superWeaponId,
        gunner_ifv: isGunner,
        weapon_count: weaponCount || null,

        // Weapons & FX Ground Truth
        weapons,
        ...(deathWeaponRec ? { death_weapon: deathWeaponRec } : {}),
        ...(stagedWeapons.length > 1 ? { staged_weapons: stagedWeapons } : {}),
      };

      units[id] = entry;
      counts.total++;
      counts[category]++;
      if (!entry.name_en) counts.missing_name_en++;
      if (!entry.name_zh) counts.missing_name_zh++;
      locoBreakdown[entry.locomotor] = (locoBreakdown[entry.locomotor] || 0) + 1;
    }
  }

  // Resolve [SuperWeaponTypes] catalog
  const superweapons = {};
  const seenSw = new Set();
  for (const [, rawSwId] of rulesIni.get('SuperWeaponTypes') || []) {
    const swId = cleanOpt(rawSwId);
    if (!swId || seenSw.has(swId.toUpperCase())) continue;
    seenSw.add(swId.toUpperCase());

    const s = rulesIni.getObject(swId) || {};
    const names = resolveNames(swId, s);
    const swWeaponId = cleanOpt(s.WeaponType);

    superweapons[swId] = {
      id: swId,
      name_en: names.name_en,
      name_zh: names.name_zh,
      raw_name: cleanOpt(s.Name),
      type: cleanOpt(s.Type),
      recharge_time: parseNum(s.RechargeTime, null),
      weapon: swWeaponId ? resolveWeaponRecord(swWeaponId, rulesIni, defaultRadColor) : null,
      granted_by_structures: [...(swGrantedBy.get(swId.toUpperCase()) || [])].sort(),
      sidebar_pcx: cleanOpt(s['Sidebar.PCX']),
    };
  }

  const output = {
    metadata: {
      generated_at: new Date().toISOString(),
      sources: [
        'D:\\Mental Omega\\expandmo99.mix/rulesmo.ini',
        'D:\\Mental Omega\\expandmo99.mix/artmo.ini',
        'sources/lore/raw_rules_units.json',
        'sources/csf/en_ra2md.json',
        'sources/csf/zh_ra2md.json',
        'sources/csf/en_stringtable00.json',
        'sources/csf/zh_stringtable10.json',
        'sources/csf/en_stringtable01.json',
        'sources/csf/zh_stringtable11.json',
      ],
      default_radiation_color_rgb: defaultRadColor,
      counts: {
        ...counts,
        superweapons: Object.keys(superweapons).length,
      },
      locomotion_breakdown: locoBreakdown,
      weapon_fx_summary: fxSummary,
    },
    units,
    superweapons,
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(output, null, 2) + '\n', 'utf8');

  const stat = fs.statSync(OUTPUT_PATH);
  console.log(JSON.stringify({
    output_path: OUTPUT_PATH,
    file_size_bytes: stat.size,
    file_size_mb: Number((stat.size / (1024 * 1024)).toFixed(2)),
    counts: output.metadata.counts,
    locomotion_breakdown: locoBreakdown,
    weapon_fx_summary: fxSummary,
  }, null, 2));
}

main();
