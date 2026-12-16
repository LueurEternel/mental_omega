import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = 'D:\\mental_omega_novel';
const GAME_DIR = process.env.MENTAL_OMEGA_DIR || 'D:\\Mental Omega';
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'sources', 'chapter_debut_registry.json');

const MIX_ORDER = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
  'expandmo94.mix',
];

const THEATER_PREFIX_CHARS = ['G', 'A', 'N', 'C', 'T', 'U', 'D', 'L'];

// Canonical mapping of all 42 Reader's Edition chapters -> 137 MO 3.3.6 missions
const CHAPTER_DEFINITIONS = [
  // Part 1: Allied Nations (12 chapters -> 43 missions)
  { part: '01_allied', file: '01_red_dawn.md', mission_ids: ['AREDDAWN'] },
  { part: '01_allied', file: '02_broken_wing_ridge.md', mission_ids: ['AEAGLESFLY', 'AROADTRIP', 'COOP-A01', 'AHEAVENHELL', 'COOP-A02'] },
  { part: '01_allied', file: '03_purple_mist_and_ash.md', mission_ids: ['ABADAPPLE', 'ABMIND'] },
  { part: '01_allied', file: '04_broken_spear_expedition.md', mission_ids: ['COOP-A03', 'COOP-A04', 'AHAMMERFALL', 'AWRONGSIDE', 'COOP-A05', 'COOP-A06'] },
  { part: '01_allied', file: '05_zero_signal.md', mission_ids: ['AZEROSIGNAL', 'AGARDENER', 'APANIC'] },
  { part: '01_allied', file: '06_twilight_over_britain.md', mission_ids: ['COOP-A07', 'COOP-A08', 'COOP-A09', 'ASUNLIGHT', 'ADEMON'] },
  { part: '01_allied', file: '07_wallbreaker.md', mission_ids: ['COOP-A10', 'COOP-A11', 'ASIREN'] },
  { part: '01_allied', file: '08_decoy_and_feint.md', mission_ids: ['APUPPET', 'ASTONE', 'AOBST', 'AGHOST'] },
  { part: '01_allied', file: '09_adrift_into_the_abyss.md', mission_ids: ['ABOTTLE', 'AHYST', 'ACONV', 'ASTORM', 'COOP-A12'] },
  { part: '01_allied', file: '10_coordinates_of_southern_cross.md', mission_ids: ['APARA', 'AFULL', 'AGRID', 'ARELE'] },
  { part: '01_allied', file: '11_polar_day_long_night.md', mission_ids: ['AINSOMNIA', 'ASOMNIA', 'AWITHER'] },
  { part: '01_allied', file: '12_hamartia_and_dawn.md', mission_ids: ['AHAMARTIA', 'ALLEND'] },

  // Part 2: Soviet Union (11 chapters -> 43 missions)
  { part: '02_soviet', file: '01_iron_awakening.md', mission_ids: ['SARCHE', 'SBLEED'] },
  { part: '02_soviet', file: '02_fall_of_the_eagle.md', mission_ids: ['SGGATE', 'COOP-S01', 'SHBD', 'SSIDE', 'COOP-S02'] },
  { part: '02_soviet', file: '03_weight_of_the_curtain.md', mission_ids: ['SPEACE', 'COOP-S03', 'SRECH', 'COOP-S04'] },
  { part: '02_soviet', file: '04_cracks_beneath_the_frost.md', mission_ids: ['SIDLE', 'COOP-S05', 'COOP-S06', 'SDEATH', 'SECLIPSE'] },
  { part: '02_soviet', file: '05_scorched_passage.md', mission_ids: ['COOP-S07', 'SROAD', 'COOP-S08'] },
  { part: '02_soviet', file: '06_dragon_against_bear.md', mission_ids: ['SOPEN', 'SMACHINE', 'SDRAGON', 'STROPH'] },
  { part: '02_soviet', file: '07_flock_of_ravens.md', mission_ids: ['COOP-S09', 'COOP-S10', 'SRAVEN', 'SAWAKE'] },
  { part: '02_soviet', file: '08_fire_and_static.md', mission_ids: ['SEXIST', 'SFIRE', 'SNOISE', 'SJUGGER'] },
  { part: '02_soviet', file: '09_ashes_of_the_east.md', mission_ids: ['COOP-S11', 'SHEART', 'SRED', 'STHREAD'] },
  { part: '02_soviet', file: '10_earthrise.md', mission_ids: ['COOP-S12', 'SMELT', 'SEARTH', 'SDAWN', 'SARMS'] },
  { part: '02_soviet', file: '11_red_square_silence.md', mission_ids: ['SFATAL', 'SHAND', 'SOVEND'] },

  // Part 3: Epsilon Army (11 chapters -> 43 missions)
  { part: '03_epsilon', file: '01_silent_pawns.md', mission_ids: ['COOP-E01', 'EPEACE', 'EACCEL'] },
  { part: '03_epsilon', file: '02_tail_of_the_scorpion.md', mission_ids: ['ESCRAP', 'ESHIP', 'COOP-E02', 'EHUMAN', 'ELAND'] },
  { part: '03_epsilon', file: '03_arsonists_in_the_cracks.md', mission_ids: ['COOP-E03', 'ETHINK', 'ELORD', 'EFIELDS'] },
  { part: '03_epsilon', file: '04_declaration_by_moonlight.md', mission_ids: ['EFOCUS', 'COOP-E04', 'ESING', 'COOP-E05', 'EMOON', 'ETACI'] },
  { part: '03_epsilon', file: '05_shattered_throne.md', mission_ids: ['EDILEMMA', 'EASHES', 'EHUEHUE', 'EBREED'] },
  { part: '03_epsilon', file: '06_crossroads_of_irkalla.md', mission_ids: ['COOP-E06', 'EDIVER', 'EGODSEND', 'ELIZARD'] },
  { part: '03_epsilon', file: '07_blood_dance_over_totoya.md', mission_ids: ['COOP-E07', 'COOP-E08', 'COOP-E09', 'EBLOOD'] },
  { part: '03_epsilon', file: '08_fractured_libra.md', mission_ids: ['EHEAD', 'ERAGE', 'ESPLIT', 'COOP-E10'] },
  { part: '03_epsilon', file: '09_purge_in_the_dunes.md', mission_ids: ['ESANDS', 'COOP-E11', 'ENIGHT', 'ESURV', 'COOP-E12'] },
  { part: '03_epsilon', file: '10_mirror_of_reality.md', mission_ids: ['ETOTAL', 'EREALITY'] },
  { part: '03_epsilon', file: '11_tower_of_babel.md', mission_ids: ['EMIGDAL', 'EPSEND'] },

  // Part 4: Foehn Revolt (8 chapters -> 8 missions)
  { part: '04_foehn', file: '01_echoes_of_bamiyan.md', mission_ids: ['FCAPSULE'] },
  { part: '04_foehn', file: '02_exodus_from_ash.md', mission_ids: ['FNOBODY'] },
  { part: '04_foehn', file: '03_stolen_wings.md', mission_ids: ['FKILL'] },
  { part: '04_foehn', file: '04_tremor_in_the_north.md', mission_ids: ['FEMPIRE'] },
  { part: '04_foehn', file: '05_edge_of_the_bering.md', mission_ids: ['FBEYOND'] },
  { part: '04_foehn', file: '06_vanishing_point.md', mission_ids: ['FPOINT'] },
  { part: '04_foehn', file: '07_twenty_four_hours.md', mission_ids: ['FREMNANT'] },
  { part: '04_foehn', file: '08_rising_foehn.md', mission_ids: ['FOEEND'] },
];

// Core Chapter 1 starter entities covered in sample_red_dawn_assets/
const SAMPLE_RED_DAWN_STARTER_IDS = new Set([
  'ETNK', 'FV', 'AERO', 'ABRM', 'CARRIER', 'HORNET', 'SAPC', 'LCRF',
  'BOREK', 'HTNK', 'SCAR', 'ZEP', 'E1', 'GGI', 'E2', 'FLAKT', 'SHK',
  'FLAMER', 'NASAM', 'ATESLA', 'SMCV', 'CAWA2A',
  'AMEDIC', 'ENGINEER', 'ADOG', 'DOG', 'GHOST', 'SSRV',
]);

// Canonical ID normalization for campaign/AI/water/deployed duplicates
const CANONICAL_ALIASES = {
  ETNK2: 'ETNK',
  AERO2: 'AERO',
  BASS2: 'BASS',
  CHRTNK2: 'CHRTNK',
  ROBOW: 'ROBO',
  UMINW: 'UMIN',
  UMON: 'UMIN',
  CMON: 'CMIN',
  HORV: 'HARV',
  DRON2: 'DRON',
  BOREKW: 'BOREK',
  SCHPAI: 'SCHP',
  BURA2: 'BURA',
  SUB2: 'SUB',
  ARMAW: 'ARMA',
  AIHOWI: 'HOWI',
  AITHOR: 'THOR',
  CRYOAI: 'CRYO',
  AICLEG: 'CLEG',
  AIMORA: 'MORALES',
  TRIKE2: 'TRIKE',
  SHADOWF: 'SHADOW',
  MARAW: 'MARA',
  COYOW: 'COYO',
  DEVOD: 'DEVO',
  XPCV: 'PCV',
  YMON: 'YMIN',
  ICBMWO: 'ICBM',
  AMWB: 'AMWC',
  AMWD: 'AMWC',
  FLATB: 'FLATA',
  FLATC: 'FLATA',
  OTRK: 'DTRUCK',
  SIREN2: 'SIREN',
  REAPL: 'REAP',
  YAPLNB: 'YAPLN',
  BPLNE: 'BPLN',
  PDPLANE2: 'PDPLANE',
  PDPLANE3: 'PDPLANE',
  PDPLANE4: 'PDPLANE',
  PDPLANE5: 'PDPLANE',
  PDPLANEUS: 'PDPLANE',
  CARGOPLANE: 'PDPLANE',
  D_KNIGHT: 'KNIGHT',
  D_COVE: 'COVE',
  D_CLAIR: 'CLAIR',
  CLAIRAI: 'CLAIR',
  D_VIPER: 'VIPER',
  CONFD: 'CONF',
  MADAI: 'MAD',
  GHTNKW: 'GHTNK',
  D_QUETZ: 'QUETZ',
  ROADR2: 'ROADR',
  MSAW: 'MSA',
  ARCH2: 'ARCH',
  ARCHW: 'ARCH',
  AHVYBOT2B: 'AHVYBOT2',
  D_SEEKERD: 'SEEKERD',
  DHANDR: 'DHANDL',
  STARDUST: 'STARDUSTB',
  GAPILEB: 'GAPILE',
  GAWEAPB: 'GAWEAP',
  GAYARDAI: 'GAYARD',
  NAHANDB: 'NAHAND',
  NAWEAPB: 'NAWEAP',
  NAYARDAI: 'NAYARD',
  YAPOWRB: 'YAPOWR',
  YABRCKB: 'YABRCK',
  YAWEAPB: 'YAWEAP',
  YAYARDAI: 'YAYARD',
  YARIFTAI: 'YARIFT',
  YAPSYTAI: 'YAPSYT',
  YAHADEAI: 'YAHADE',
  FABARRB: 'FABARR',
  FAWEAPB: 'FAWEAP',
  FAYARDAI: 'FAYARD',
  FASPINAI: 'FASPIN',
  FAINHIB: 'FAINHI',
  FACOMPAI: 'FACOMP',
  FAFILDS: 'FAFILD',
  FACONFS: 'FACONF',
  FAMSAW: 'FAMSA',
  ORCINX: 'ORCIN',
  FAORCI: 'ORCIN',
  NAPSYB2: 'NAPSYB',
  NABNKRR: 'NABNKR',
  CAOPLT2: 'CAOPLT',
  MAYAN: 'CAMEX01',
};

// Story VIPs that have Civilian/null category in rulesmo.ini but are canonical named characters
const STORY_VIP_IDS = new Set([
  'CARV', 'RMNV', 'PRES', 'EINS', 'PENTGENX', 'BLACKGEN', 'VLADIMIRX',
  'PROS', 'YURIX', 'RHAD',
]);

// Iconic campaign landmarks & special story structures (beyond standard rulesmo faction structures)
const ICONIC_LANDMARK_META = {
  CAWA2A: { name_en: 'Pentagon', name_zh: '五角大楼', side: 'Allied', image: 'CAWA2A', voxel: false },
  CANEWY04: { name_en: 'Statue of Liberty', name_zh: '自由女神像', side: 'Allied', image: 'CANEWY04', voxel: false },
  CANWY05: { name_en: 'World Trade Center', name_zh: '世界贸易中心', side: 'Allied', image: 'CANWY05', voxel: false },
  CAPARS01: { name_en: 'Eiffel Tower', name_zh: '埃菲尔铁塔', side: 'Allied', image: 'CAPARS01', voxel: false },
  CALOND05: { name_en: 'Big Ben', name_zh: '大笨钟', side: 'Allied', image: 'CALOND05', voxel: false },
  CALOND04: { name_en: 'British Parliament', name_zh: '英国国会', side: 'Allied', image: 'CALOND04', voxel: false },
  CAAZIZ: { name_en: "Rashidi's Palace", name_zh: '拉什迪的宫殿', side: 'Epsilon', image: 'CAAZIZ', voxel: false },
  CASYDN03: { name_en: 'Sydney Opera House', name_zh: '悉尼歌剧院', side: 'Allied', image: 'CASYDN03', voxel: false },
  CAMONA: { name_en: 'Hagia Sophia', name_zh: '圣索菲亚大教堂', side: 'Neutral', image: 'CAMONA', voxel: false },
  YAULAB: { name_en: 'Underground Lab', name_zh: '地下设施实验室', side: 'Epsilon', image: 'YAULAB', voxel: false },
  CAFORT2: { name_en: 'Tech Concrete Fortress', name_zh: '科技混凝土要塞', side: 'Foehn', image: 'CAFORT2', voxel: false },
  CALAB: { name_en: 'SteinsTech Laboratory', name_zh: '命运科技实验室', side: 'Allied', image: 'CALAB', voxel: false },
  CABATT: { name_en: 'Paradox Battery', name_zh: '悖论电池', side: 'Allied', image: 'CABATT', voxel: false },
  CASPAC: { name_en: 'Rocket Launch Bay', name_zh: '火箭发射台', side: 'Soviet', image: 'CASPAC', voxel: false },
  CAEAST02: { name_en: "Yuri's Bust", name_zh: '尤里雕像', side: 'Epsilon', image: 'CAEAST02', voxel: false },
  CAMEX01: { name_en: 'Mayan Prism', name_zh: '玛雅金字塔', side: 'Epsilon', image: 'CAMEX01', voxel: false },
  CACITY05: { name_en: 'Battersea Power Plant', name_zh: '巴特西发电站', side: 'Allied', image: 'CACITY05', voxel: false },
  CARUS02G: { name_en: 'Kremlin Wall Clock Tower', name_zh: '克里姆林宫钟楼', side: 'Soviet', image: 'CARUS02G', voxel: false },
  GAENGN: { name_en: 'Paradox Engine Wreckage', name_zh: '悖论引擎残骸', side: 'Allied', image: 'GAENGN', voxel: false },
  MODEV: { name_en: 'Mental Omega Device', name_zh: '心灵终结仪', side: 'Epsilon', image: 'MODEV', voxel: false },
};

// Tech/armed neutral structures worth tracking
const ICONIC_TECH_STRUCTURES = new Set([
  'CAART', 'CATUR', 'CASAM', 'CAHMG', 'CASSAM', 'CACANN', 'CANMIN',
  'CAFORT', 'CASHLD', 'CAMISL', 'CAAIRP', 'CAEXPS', 'CASTRF', 'CATPAD',
  'CASLAB', 'CACOMN', 'CATHOSP', 'CAFHOSP', 'CAOILD', 'CAMACH', 'CAFUSI',
  'CAPOWR', 'CAPOWR2', 'CAREFN', 'CANRCT', 'CADOCK', 'CAACAD', 'CADEFB',
  'CAHMCH', 'CAAERO', 'NAPSYB', 'KEYBLD', 'YACXST', 'YAPPXT',
]);

// Ambient wildlife / spawners / non-combat props / projectile munitions to exclude
const EXCLUDED_NON_COMBAT_IDS = new Set([
  'JOSH', 'POLARB', 'KANGAROO', 'LION', 'ALL', 'CAML', 'COW', 'PIG', 'SEL',
  'BISON', 'DEER', 'SHEEP', 'TAPIR', 'HYENA', 'TIGER', 'WTIGR', 'MUMY', 'CRAB', 'CLAM',
  'BOIDF', 'CDUMMY', 'GCHF', 'ICE1', 'F_ERESB', 'PASPLN1', 'PASPLN2',
  'V3ROCKET', 'DMISL', 'CMISL', 'ICBMROCKET', 'V2ROCKET', 'DUMMY_1', 'NAAFOX',
  'GAAHBIRD', 'YAABLIGHT', 'YAADBAT', 'YAVENOMX', 'YABLIGHTX', 'YADBATX', 'OILTANKER',
]);

// Buildable/prose-only iconic entities absent from placed/taskforce mission_arsenals
const PROSE_DEBUT_OVERRIDES = [
  { id: 'B52', chapter: '01_allied/03_purple_mist_and_ash.md', reason: 'prose_spotlight (Stratofortress bombing support)' },
  { id: 'GACRYOS', chapter: '02_soviet/04_cracks_beneath_the_frost.md', reason: 'prose_spotlight (Cryomines deployed in Pacific Front defense)' },
  { id: 'NADIST', chapter: '02_soviet/07_flock_of_ravens.md', reason: 'prose_spotlight (Disruptor AA tower)' },
  { id: 'SIBFIN', chapter: '04_foehn/08_rising_foehn.md', reason: 'prose_spotlight (Foehn hero Fin)' },
  { id: 'SICALI', chapter: '04_foehn/08_rising_foehn.md', reason: 'prose_spotlight (Foehn hero Alize)' },
  { id: 'EUREKA', chapter: '04_foehn/08_rising_foehn.md', reason: 'prose_spotlight (Foehn hero Eureka)' },
  { id: 'URAGAN', chapter: '04_foehn/08_rising_foehn.md', reason: 'prose_spotlight (Foehn hero Uragan)' },
  { id: 'BOID', chapter: '04_foehn/08_rising_foehn.md', reason: 'prose_spotlight (Foehn Boidmachine)' },
  { id: 'FABLST', chapter: '04_foehn/08_rising_foehn.md', reason: 'prose_spotlight (Foehn Blast Furnace)' },
];

// Official assets in sample_red_dawn_assets/official/ mapped to unit IDs or chapter scopes
const OFFICIAL_UNIT_OVERRIDES = {
  abrams: ['ABRM'],
  allied_gi: ['E1'],
  bulldog: ['ETNK'],
  enterprise_carrier: ['CARRIER'],
  guardian_gi: ['GGI'],
  patriot_missile: ['NASAM'],
  pentagon: ['CAWA2A'],
  prism_tower: ['ATESLA'],
  skyfire_aeroblaze: ['AERO'],
  aeroblaze: ['AERO'],
  stryker: ['FV'],
  traveler_voyager: ['LCRF'],
  voyager_and_zubr: ['LCRF', 'SAPC'],
  borillo: ['BOREK'],
  conscript: ['E2'],
  flak_trooper: ['FLAKT'],
  flametrooper_pyro: ['FLAMER'],
  halftrack: ['HTK'],
  kirov: ['ZEP'],
  rhino: ['HTNK'],
  soviet_mcv: ['SMCV'],
  tesla_trooper: ['SHK'],
  tiger_apc: ['SCAR'],
  tigr_apc: ['SCAR'],
  zubr: ['SAPC'],
  blizzard_tank: ['BLZZ'],
  catastrophe: ['APOC'],
  future_tank: ['AHVYBOT', 'AHVYBOT2'],
  iron_dragon: ['IDRAG'],
  nuwa_cannon: ['EMPR'],
  paladin: ['PANTHER'],
  qilin: ['CTNK'],
  scud_launcher: ['V3'],
  tesla_cruiser: ['TTNK'],
  thor_gunship: ['THOR'],
  wolfhound: ['WOLF'],
  norio: ['ARMR'],
  reznov: ['REZNOV'],
  shadow_tank: ['SHADOW'],
  prism_hoplite: ['ATESLA', 'SREF'],
  prisms_and_lasers: ['ATESLA', 'SREF', 'ABRM', 'AERO'],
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

function openMixIndex(mixPath) {
  if (!fs.existsSync(mixPath)) return null;
  const fd = fs.openSync(mixPath, 'r');
  const header = Buffer.alloc(10);
  fs.readSync(fd, header, 0, 10, 0);
  const flags = header.readUInt32LE(0);
  if ((flags & 0x00020000) !== 0) {
    fs.closeSync(fd);
    return null;
  }
  const count = header.readUInt16LE(4);
  const indexBuf = Buffer.alloc(count * 12);
  fs.readSync(fd, indexBuf, 0, count * 12, 10);
  const entries = new Map();
  for (let i = 0; i < count; i++) {
    const off = i * 12;
    const id = indexBuf.readUInt32LE(off);
    const offset = indexBuf.readUInt32LE(off + 4);
    const size = indexBuf.readUInt32LE(off + 8);
    if (offset === 0xFFFFFFFF || size === 0xFFFFFFFF) continue;
    entries.set(id, { offset, size });
  }
  fs.closeSync(fd);
  return {
    name: path.basename(mixPath),
    has(filename) {
      return entries.has(tsMixHash(filename));
    },
    sizeOf(filename) {
      const e = entries.get(tsMixHash(filename));
      return e ? e.size : null;
    },
  };
}

function walkFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walkFiles(abs));
    else out.push(abs);
  }
  return out.sort();
}

function canonicalizeId(id) {
  return CANONICAL_ALIASES[id] || id;
}

function getEntityBucket(id, gtUnits) {
  if (ICONIC_LANDMARK_META[id]) return 'structures';
  const u = gtUnits[id];
  if (!u) return null;
  if (u.is_hero || STORY_VIP_IDS.has(id)) return 'heroes';
  if (u.category === 'aircraft') return 'aircraft';
  if (u.category === 'infantry') return 'infantry';
  if (u.category === 'vehicle') return 'vehicles';
  if (u.category === 'structure') return 'structures';
  return null;
}

function isTrackableEntity(id, gtUnits, missionMeta) {
  if (EXCLUDED_NON_COMBAT_IDS.has(id)) return false;
  if (SAMPLE_RED_DAWN_STARTER_IDS.has(id)) return true;
  if (ICONIC_LANDMARK_META[id]) return true;
  if (STORY_VIP_IDS.has(id)) return true;

  const u = gtUnits[id];
  if (!u) return false;

  if (u.is_hero) return true;

  if (u.category === 'structure') {
    if (ICONIC_TECH_STRUCTURES.has(id)) return true;
    if (/WALL|GATE|BRIK|FENC|SANDB|DUMMY/i.test(id)) return false;
    const hasWeapon = Boolean(u.weapons?.primary || u.weapons?.secondary || u.weapons?.death_weapon);
    const isFactionStruct = Boolean(
      u.side &&
      u.side !== 'Civilian' &&
      u.side !== 'Mutant' &&
      (u.tech_level >= 1 || u.superweapon || hasWeapon ||
        /CNST|POWR|NAINDP|TECH|RADR|SPYP|ORE|WEAP|PILE|HAND|YARD|AIRC|HPAD|CLON|PSIS|AERO|BARR|TRCH|BLST|NANO|CYBR|CLDP|AVAL|HARB/i.test(id))
    );
    return isFactionStruct || Boolean(u.superweapon);
  }

  // Infantry, vehicle, aircraft
  if (u.unit_category === 'Civilian' || u.side === 'Civilian') return false;
  const hasWeapon = Boolean(u.weapons?.primary || u.weapons?.secondary || u.weapons?.death_weapon);
  if (!u.side && u.unit_category === 'Transport' && !hasWeapon && !u.spawns) return false;
  if (/DUMMY/i.test(id) || /dummy/i.test(u.raw_name || '')) return false;

  // Include if faction-owned, armed, spawner, or map-overridden combat unit (e.g. FCAPSULE)
  if (u.side || hasWeapon || u.spawns || u.tech_level >= 1 || missionMeta?.mapOverride) {
    return true;
  }
  return false;
}

function loadArsenalEntities(faction, missionId) {
  const p = path.join(PROJECT_ROOT, 'sources', 'mission_arsenals', faction, `${missionId}.json`);
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  const map = new Map();

  function addRaw(rawObj, extraMeta = {}) {
    if (!rawObj || !rawObj.id) return;
    const rawId = rawObj.id;
    const canonId = canonicalizeId(rawId);
    const prev = map.get(canonId);
    const mapOverride = Boolean(rawObj.mapOverride || rawObj.map_override || rawObj.isMapOverride);
    const nameEn = rawObj.name_en || rawObj.nameEn || null;
    const nameZh = rawObj.name_zh || rawObj.nameZh || null;
    if (!prev) {
      map.set(canonId, {
        id: canonId,
        rawIds: [rawId],
        mapOverride,
        nameEn,
        nameZh,
        ...extraMeta,
      });
    } else {
      if (!prev.rawIds.includes(rawId)) prev.rawIds.push(rawId);
      prev.mapOverride = prev.mapOverride || mapOverride;
    }
  }

  if (d.arsenal) {
    for (const k of ['infantry', 'vehicles', 'aircraft', 'buildings']) {
      for (const x of d.arsenal[k] || []) addRaw(x);
    }
  } else if (d.arsenal_summary?.all_entities) {
    for (const x of d.arsenal_summary.all_entities) addRaw(x);
  } else if (d.arsenalSummary?.allUnits || d.arsenalSummary?.allBuildings) {
    for (const x of d.arsenalSummary.allUnits || []) addRaw(x);
    for (const x of d.arsenalSummary.allBuildings || []) addRaw(x);
  } else {
    for (const k of ['infantry', 'units', 'aircraft', 'structures']) {
      for (const x of d[k] || []) addRaw(x);
    }
  }
  return map;
}

function buildOfficialAssetsInventory() {
  const officialDir = path.join(PROJECT_ROOT, 'sample_red_dawn_assets', 'official');
  const files = walkFiles(officialDir).map((abs) => path.relative(PROJECT_ROOT, abs).replace(/\\/g, '/'));
  const byUnit = new Map();
  const globalPromoOrScene = [];

  for (const rel of files) {
    const base = path.basename(rel, path.extname(rel)).toLowerCase();
    let matchedIds = [];
    for (const [kw, ids] of Object.entries(OFFICIAL_UNIT_OVERRIDES)) {
      if (base.includes(kw)) {
        matchedIds.push(...ids);
      }
    }
    matchedIds = [...new Set(matchedIds)];
    if (matchedIds.length > 0) {
      for (const uid of matchedIds) {
        if (!byUnit.has(uid)) byUnit.set(uid, []);
        byUnit.get(uid).push(rel);
      }
    } else {
      globalPromoOrScene.push(rel);
    }
  }

  // Also check rendered views & blueprints in sample_red_dawn_assets
  const sampleSubdirs = ['annotated', 'blueprints', 'cards', 'raw'];
  const sampleSupplemental = [];
  for (const sub of sampleSubdirs) {
    for (const abs of walkFiles(path.join(PROJECT_ROOT, 'sample_red_dawn_assets', sub))) {
      sampleSupplemental.push(path.relative(PROJECT_ROOT, abs).replace(/\\/g, '/'));
    }
  }

  // Check web_official for images (expected 0; text/JSON lore only)
  const webOfficialFiles = walkFiles(path.join(PROJECT_ROOT, 'sources', 'web_official'))
    .map((abs) => path.relative(PROJECT_ROOT, abs).replace(/\\/g, '/'));
  const webOfficialImages = webOfficialFiles.filter((f) => /\.(png|jpg|jpeg|webp|gif|svg)$/i.test(f));

  return {
    total_official_files: files.length,
    official_files: files,
    by_unit: Object.fromEntries([...byUnit.entries()].sort((a, b) => a[0].localeCompare(b[0]))),
    global_promo_and_chapter1_screenshots: globalPromoOrScene,
    sample_red_dawn_supplemental_count: sampleSupplemental.length,
    web_official_inventory: {
      total_files: webOfficialFiles.length,
      image_files: webOfficialImages.length,
      note: 'sources/web_official/ contains text/JSON lore & terminology archives only (0 image renders).',
    },
  };
}

function resolveMixModel(id, gtUnits, mixes, officialByUnit) {
  const u = gtUnits[id];
  const lm = ICONIC_LANDMARK_META[id];
  const img = u?.image || lm?.image || id;
  const isVoxel = Boolean(u?.voxel);
  const officialAssets = officialByUnit[id] || [];

  let modelType = isVoxel ? 'VXL' : 'SHP';
  let modelArchive = null;
  let modelFilename = null;
  let hvaArchive = null;
  let cameoArchive = null;
  let cameoFilename = u?.cameo || null;

  if (isVoxel) {
    const vxlName = `${img}.vxl`;
    const hvaName = `${img}.hva`;
    const mVxl = mixes.find((m) => m.has(vxlName));
    if (mVxl) {
      modelArchive = mVxl.name;
      modelFilename = vxlName;
    }
    const mHva = mixes.find((m) => m.has(hvaName));
    if (mHva) hvaArchive = mHva.name;
  } else {
    const directShp = `${img}.shp`;
    const mShp = mixes.find((m) => m.has(directShp));
    if (mShp) {
      modelArchive = mShp.name;
      modelFilename = directShp;
    } else if (img.length >= 3) {
      for (const ch of THEATER_PREFIX_CHARS) {
        const alt = `${img[0]}${ch}${img.slice(2)}.shp`;
        const mAlt = mixes.find((m) => m.has(alt));
        if (mAlt) {
          modelArchive = mAlt.name;
          modelFilename = alt;
          break;
        }
      }
    }
  }

  if (cameoFilename) {
    const mCam = mixes.find((m) => m.has(cameoFilename));
    if (mCam) cameoArchive = mCam.name;
  }

  const coverageStatus =
    officialAssets.length > 0 && modelArchive
      ? 'official_art_and_mix_model'
      : officialAssets.length > 0
        ? 'official_art_only'
        : modelArchive
          ? 'mix_model_ready'
          : cameoArchive
            ? 'base_ra2_mix_shp_with_mo_cameo'
            : 'base_ra2_mix_asset';

  return {
    model_type: modelType,
    image_key: img,
    model_filename: modelFilename || `${img}.${modelType.toLowerCase()}`,
    model_archive: modelArchive || 'ra2.mix/ra2md.mix (encrypted vanilla base)',
    hva_archive: isVoxel ? (hvaArchive || 'ra2.mix/ra2md.mix') : null,
    cameo_filename: cameoFilename,
    cameo_archive: cameoArchive,
    official_assets: officialAssets,
    coverage_status: coverageStatus,
  };
}

function buildUnitEntry(id, gtUnits, mixes, officialByUnit, extra = {}) {
  const u = gtUnits[id];
  const lm = ICONIC_LANDMARK_META[id];
  const sideVal = u?.side
    ? (Array.isArray(u.side) ? u.side : [u.side])
    : lm?.side
      ? [lm.side]
      : ['Neutral'];

  const cleanZh = (u?.name_zh || lm?.name_zh || extra.nameZh || '').split('\n')[0].trim() || null;
  const cleanEn = u?.name_en || lm?.name_en || extra.nameEn || id;

  return {
    id,
    name_en: cleanEn,
    name_zh: cleanZh,
    side: sideVal,
    category: u?.category || 'structure',
    unit_category: u?.unit_category || null,
    is_hero: Boolean(u?.is_hero),
    is_naval: Boolean(u?.is_naval),
    is_amphibious: Boolean(u?.is_amphibious),
    locomotor: u?.locomotor || (lm ? 'Structure' : null),
    tech_level: u?.tech_level ?? null,
    superweapon: u?.superweapon || null,
    spawns: u?.spawns || null,
    covered_in_sample_red_dawn_assets: SAMPLE_RED_DAWN_STARTER_IDS.has(id),
    debut_source: extra.debut_source || 'mission_arsenal',
    first_seen_in_missions: extra.first_seen_in_missions || [],
    visual: resolveMixModel(id, gtUnits, mixes, officialByUnit),
  };
}

function selectRecommendedMaps(missionsDetailed) {
  if (missionsDetailed.length <= 2) {
    return missionsDetailed.map((m) => ({
      mission_id: m.mission_id,
      map_file: m.map_file,
      map_source: m.map_source,
      maps_raw_json: m.maps_raw_json,
      role: missionsDetailed.length === 1 ? 'primary_single_mission' : 'primary_theater_mission',
    }));
  }
  // Prefer non-CoOp missions for primary screenshots (opening + climax)
  const nonCoop = missionsDetailed.filter((m) => m.category !== 'CoOp');
  const pool = nonCoop.length >= 2 ? nonCoop : missionsDetailed;
  const first = pool[0];
  const last = pool[pool.length - 1];
  const picked = first.mission_id === last.mission_id ? [first] : [first, last];
  return picked.map((m, i) => ({
    mission_id: m.mission_id,
    map_file: m.map_file,
    map_source: m.map_source,
    maps_raw_json: m.maps_raw_json,
    role: i === 0 ? 'opening_theater_primary' : 'climax_theater_primary',
  }));
}

function main() {
  const gtData = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'unit_fx_ground_truth.json'), 'utf8'));
  const gtUnits = gtData.units;

  const mixes = MIX_ORDER
    .map((name) => openMixIndex(path.join(GAME_DIR, name)))
    .filter(Boolean);

  const officialInventory = buildOfficialAssetsInventory();

  // Verify 100% coverage of all 137 missions
  const missionFiles = fs.readdirSync(path.join(PROJECT_ROOT, 'sources', 'missions')).filter((f) => f.endsWith('.json'));
  const allMissionDocs = new Map();
  for (const f of missionFiles) {
    const doc = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'missions', f), 'utf8'));
    allMissionDocs.set(doc.mission_id, doc);
  }

  const mappedMissionSet = new Set();
  for (const ch of CHAPTER_DEFINITIONS) {
    for (const mid of ch.mission_ids) {
      if (mappedMissionSet.has(mid)) {
        throw new Error(`Duplicate mission mapping: ${mid}`);
      }
      if (!allMissionDocs.has(mid)) {
        throw new Error(`Unknown mission_id: ${mid}`);
      }
      mappedMissionSet.add(mid);
    }
  }
  if (mappedMissionSet.size !== allMissionDocs.size) {
    const missing = [...allMissionDocs.keys()].filter((k) => !mappedMissionSet.has(k));
    throw new Error(`Unmapped missions: ${missing.join(', ')}`);
  }

  // First pass: load chapter prose + mission metadata + map arsenals
  const chaptersRaw = CHAPTER_DEFINITIONS.map((chDef, idx) => {
    const relChapterPath = `readers_edition/${chDef.part}/${chDef.file}`;
    const absChapterPath = path.join(PROJECT_ROOT, 'readers_edition', chDef.part, chDef.file);
    const mdText = fs.readFileSync(absChapterPath, 'utf8').replace(/^\uFEFF/, '');
    const lines = mdText.split(/\r?\n/);
    const h1 = (lines.find((l) => /^#\s+/.test(l)) || '').replace(/^#\s+/, '').trim();
    const dateline = (lines[2] && /^\*.*\*$/.test(lines[2].trim())) ? lines[2].trim().slice(1, -1) : null;

    const missionsDetailed = chDef.mission_ids.map((mid) => {
      const m = allMissionDocs.get(mid);
      const fac = m.faction;
      const mapFile = m.scenario;
      const resolvedFrom = m.resolved_from;
      const mapSource = resolvedFrom.endsWith('.mix')
        ? `${GAME_DIR}\\${resolvedFrom}/${mapFile}`
        : `${GAME_DIR}\\${resolvedFrom}`;
      const mapsRawJson = `sources/maps_raw/${fac}/${mid}.json`;
      const missionDossierJson = `sources/missions/${mid}.json`;
      const missionArsenalJson = `sources/mission_arsenals/${fac}/${mid}.json`;

      // Verify files exist
      if (!fs.existsSync(path.join(PROJECT_ROOT, mapsRawJson))) {
        throw new Error(`Missing maps_raw: ${mapsRawJson}`);
      }
      if (!fs.existsSync(path.join(PROJECT_ROOT, missionArsenalJson))) {
        throw new Error(`Missing mission_arsenals: ${missionArsenalJson}`);
      }
      if (resolvedFrom.endsWith('.mix')) {
        const mix = mixes.find((mx) => mx.name.toLowerCase() === resolvedFrom.toLowerCase());
        if (!mix || !mix.has(mapFile)) {
          throw new Error(`MAP ${mapFile} not found inside ${resolvedFrom}`);
        }
      } else if (!fs.existsSync(mapSource)) {
        throw new Error(`Loose MAP not found: ${mapSource}`);
      }

      return {
        mission_id: m.mission_id,
        mission_code: m.mission_code,
        faction: fac,
        category: m.category,
        chronological_index: m.chronological_index,
        title_en: m.title_en,
        title_zh: m.title_zh,
        location_en: m.location_en,
        location_zh: m.location_zh,
        date_or_phase: m.date_or_phase,
        map_file: mapFile,
        map_source: mapSource,
        maps_raw_json: mapsRawJson,
        mission_dossier_json: missionDossierJson,
        mission_arsenal_json: missionArsenalJson,
      };
    });

    // Aggregate entities across all missions in this chapter
    const chapterEntities = new Map();
    for (const md of missionsDetailed) {
      const mMap = loadArsenalEntities(md.faction, md.mission_id);
      for (const [id, meta] of mMap.entries()) {
        if (!chapterEntities.has(id)) {
          chapterEntities.set(id, {
            id,
            rawIds: [...meta.rawIds],
            mapOverride: meta.mapOverride,
            nameEn: meta.nameEn,
            nameZh: meta.nameZh,
            missions: [md.mission_id],
            debut_source: 'mission_arsenal',
          });
        } else {
          const prev = chapterEntities.get(id);
          for (const r of meta.rawIds) if (!prev.rawIds.includes(r)) prev.rawIds.push(r);
          prev.mapOverride = prev.mapOverride || meta.mapOverride;
          if (!prev.missions.includes(md.mission_id)) prev.missions.push(md.mission_id);
        }
      }
    }

    // Add spawned combat drones (e.g. CARRIER -> HORNET, DEST -> ASW)
    for (const [id, meta] of [...chapterEntities.entries()]) {
      const childId = gtUnits[id]?.spawns ? canonicalizeId(gtUnits[id].spawns) : null;
      if (childId && !EXCLUDED_NON_COMBAT_IDS.has(childId) && !chapterEntities.has(childId)) {
        chapterEntities.set(childId, {
          id: childId,
          rawIds: [childId],
          mapOverride: false,
          nameEn: gtUnits[childId]?.name_en || childId,
          nameZh: gtUnits[childId]?.name_zh || null,
          missions: [...meta.missions],
          debut_source: `spawned_by:${id}`,
        });
      }
    }

    // Inject prose-spotlight debut overrides if targeting this chapter
    for (const ov of PROSE_DEBUT_OVERRIDES) {
      if (ov.chapter === `${chDef.part}/${chDef.file}` && !chapterEntities.has(ov.id)) {
        chapterEntities.set(ov.id, {
          id: ov.id,
          rawIds: [ov.id],
          mapOverride: false,
          nameEn: gtUnits[ov.id]?.name_en || ov.id,
          nameZh: gtUnits[ov.id]?.name_zh || null,
          missions: [...chDef.mission_ids],
          debut_source: ov.reason,
        });
      }
    }

    return {
      chapter_index: idx + 1,
      part: chDef.part,
      chapter_file: relChapterPath,
      chapter_title_zh: h1,
      dateline,
      mdText,
      missions: missionsDetailed,
      chapterEntities,
    };
  });

  // Second pass: chronological First-Appearance (DEBUT_REGISTRY) across Chapters 1..42
  const seenDebuts = new Set();
  const unitFirstChapter = new Map();
  const unitVisualInventory = {};

  const chaptersOutput = chaptersRaw.map((ch) => {
    const debuts = {
      heroes: [],
      vehicles: [],
      aircraft: [],
      infantry: [],
      structures: [],
    };

    // Deterministic order: heroes first, then vehicles, aircraft, infantry, structures sorted by ID
    const candidateIds = [...ch.chapterEntities.keys()].sort();
    for (const id of candidateIds) {
      if (seenDebuts.has(id)) continue;
      const meta = ch.chapterEntities.get(id);
      if (!isTrackableEntity(id, gtUnits, meta)) continue;
      const bucket = getEntityBucket(id, gtUnits);
      if (!bucket) continue;

      seenDebuts.add(id);
      unitFirstChapter.set(id, ch.chapter_index);
      const entry = buildUnitEntry(id, gtUnits, mixes, officialInventory.by_unit, {
        debut_source: meta.debut_source,
        first_seen_in_missions: meta.missions,
        nameEn: meta.nameEn,
        nameZh: meta.nameZh,
      });
      debuts[bucket].push(entry);
      unitVisualInventory[id] = {
        first_appearance_chapter: ch.chapter_index,
        first_appearance_file: ch.chapter_file,
        bucket,
        name_en: entry.name_en,
        name_zh: entry.name_zh,
        side: entry.side,
        ...entry.visual,
      };
    }

    // Chapter-spotlighted entities (for Ch 2..42): heroes/VIPs/superweapons/epic units in this chapter
    // plus for zero-debut chapters, key non-starter combat units spotlighted in prose
    const debutCount =
      debuts.heroes.length +
      debuts.vehicles.length +
      debuts.aircraft.length +
      debuts.infantry.length +
      debuts.structures.length;

    const spotlighted = [];
    if (ch.chapter_index > 1) {
      const debutIdSet = new Set([
        ...debuts.heroes.map((x) => x.id),
        ...debuts.vehicles.map((x) => x.id),
        ...debuts.aircraft.map((x) => x.id),
        ...debuts.infantry.map((x) => x.id),
        ...debuts.structures.map((x) => x.id),
      ]);

      for (const id of candidateIds) {
        if (debutIdSet.has(id)) continue;
        if (SAMPLE_RED_DAWN_STARTER_IDS.has(id) && id !== 'CAWA2A') continue;
        const u = gtUnits[id];
        const lm = ICONIC_LANDMARK_META[id];
        const isEpicOrHero = Boolean(
          u?.is_hero ||
          STORY_VIP_IDS.has(id) ||
          ['STARDUSTB', 'GOTTER', 'CNTR', 'MWF', 'PERUN', 'DHANDL', 'HEPH', 'MODEV', 'GAENGN', 'YAPPET', 'GAWEAT', 'GACSPH', 'NAIRCT', 'NAMISL'].includes(id)
        );
        const isZeroDebutProseSpotlight =
          debutCount === 0 &&
          !SAMPLE_RED_DAWN_STARTER_IDS.has(id) &&
          isTrackableEntity(id, gtUnits, ch.chapterEntities.get(id)) &&
          Boolean(
            u?.is_hero ||
            STORY_VIP_IDS.has(id) ||
            u?.superweapon ||
            u?.category === 'aircraft' ||
            u?.is_naval ||
            (u?.tech_level !== null && u?.tech_level >= 5 && u?.category !== 'structure') ||
            ['JACKAL', 'COVE', 'KNIGHT', 'IRONWING', 'PROME', 'GHTNK', 'TARCHIA', 'DIVER', 'CAFUSI', 'YAPSYT', 'YARAIL', 'YAHADE', 'YAGNTC'].includes(id)
          ) &&
          ((u?.name_zh && ch.mdText.includes(u.name_zh.split('\n')[0].replace(/（.*?）/g, '').trim())) ||
            (lm?.name_zh && ch.mdText.includes(lm.name_zh)));

        if (isEpicOrHero || isZeroDebutProseSpotlight) {
          // Only spotlight if mentioned in prose OR is a hero/super-boss
          const zhName = (u?.name_zh || lm?.name_zh || '').split('\n')[0].replace(/（.*?）/g, '').trim();
          const mentionedInProse = zhName.length >= 2 && ch.mdText.includes(zhName);
          if (mentionedInProse || u?.is_hero) {
            spotlighted.push({
              id,
              name_en: u?.name_en || lm?.name_en || id,
              name_zh: zhName || null,
              bucket: getEntityBucket(id, gtUnits),
              first_appeared_in_chapter: unitFirstChapter.get(id) || null,
              reason: isZeroDebutProseSpotlight
                ? 'zero_debut_chapter_prose_spotlight'
                : u?.is_hero
                  ? 'hero_active_in_chapter'
                  : 'epic_or_superweapon_spotlight',
            });
          }
        }
      }
    }

    const recommendedMaps = selectRecommendedMaps(ch.missions);
    const totalDebutVisualReady = [
      ...debuts.heroes,
      ...debuts.vehicles,
      ...debuts.aircraft,
      ...debuts.infantry,
      ...debuts.structures,
    ].filter((x) => x.visual.official_assets.length > 0 || !x.visual.model_archive.includes('encrypted')).length;

    const totalDebuts = debutCount;

    return {
      chapter_index: ch.chapter_index,
      part: ch.part,
      chapter_file: ch.chapter_file,
      chapter_title_zh: ch.chapter_title_zh,
      dateline: ch.dateline,
      mission_ids: ch.missions.map((m) => m.mission_id),
      missions: ch.missions,
      visual_plan: {
        recommended_screenshot_maps: recommendedMaps,
        recommended_screenshot_count: ch.missions.length === 1 ? 2 : recommendedMaps.length,
        debut_counts: {
          total: totalDebuts,
          heroes: debuts.heroes.length,
          vehicles: debuts.vehicles.length,
          aircraft: debuts.aircraft.length,
          infantry: debuts.infantry.length,
          structures: debuts.structures.length,
        },
        debut_visual_coverage: {
          ready_via_official_or_unencrypted_mix: totalDebutVisualReady,
          total_debuts: totalDebuts,
        },
      },
      debut_registry: debuts,
      chapter_spotlighted: spotlighted,
    };
  });

  // Aggregate summary statistics
  const totals = {
    total_chapters: chaptersOutput.length,
    total_missions_mapped: mappedMissionSet.size,
    total_unique_debuted_entities: seenDebuts.size,
    by_bucket: {
      heroes: chaptersOutput.reduce((s, c) => s + c.debut_registry.heroes.length, 0),
      vehicles: chaptersOutput.reduce((s, c) => s + c.debut_registry.vehicles.length, 0),
      aircraft: chaptersOutput.reduce((s, c) => s + c.debut_registry.aircraft.length, 0),
      infantry: chaptersOutput.reduce((s, c) => s + c.debut_registry.infantry.length, 0),
      structures: chaptersOutput.reduce((s, c) => s + c.debut_registry.structures.length, 0),
    },
    visual_coverage_breakdown: {},
  };

  for (const item of Object.values(unitVisualInventory)) {
    const k = item.coverage_status;
    totals.visual_coverage_breakdown[k] = (totals.visual_coverage_breakdown[k] || 0) + 1;
  }

  const registry = {
    metadata: {
      title: 'Mental Omega 3.3.6 — 42-Chapter Chronological Debut Registry & Visual Plan',
      generated_at: new Date().toISOString(),
      generator_script: 'scripts/build_debut_registry.mjs',
      sources: [
        'readers_edition/{01_allied..04_foehn}/*.md',
        'sources/timeline_master.json',
        'sources/missions/*.json',
        'sources/maps_raw/{allied,soviet,epsilon,foehn}/*.json',
        'sources/mission_arsenals/{allied,soviet,epsilon,foehn}/*.json',
        'sources/unit_fx_ground_truth.json',
        'sample_red_dawn_assets/official/**/*',
        'sources/web_official/*',
        'D:\\Mental Omega\\expandmo94..99.mix & MapsMO\\Cooperative\\*.map',
      ],
      starter_units_chapter_1: [...SAMPLE_RED_DAWN_STARTER_IDS],
    },
    summary: totals,
    official_assets_inventory: officialInventory,
    chapters: chaptersOutput,
    unit_visual_inventory: unitVisualInventory,
  };

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(registry, null, 2) + '\n', 'utf8');
  console.log('Wrote:', OUTPUT_PATH);
  console.log('Summary:', JSON.stringify(totals, null, 2));
}

main();
