import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = path.resolve(import.meta.dirname, '..');
const GAME_DIR = process.env.MENTAL_OMEGA_DIR || process.env.MO_GAME_ROOT || 'D:\\Mental Omega';
const MIX_PRECEDENCE = ['expandmo99.mix', 'expandmo98.mix', 'expandmo97.mix', 'expandmo96.mix', 'expandmo95.mix'];

const OUT_DIR = path.join(PROJECT_ROOT, 'sources', 'easter_eggs');
const OUT_JSON = path.join(OUT_DIR, 'allied_soviet_eggs.json');
const OUT_MD = path.join(OUT_DIR, 'allied_soviet_eggs.md');

// --- Westwood TS/RA2 CRC32 MIX Reader ---
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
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
    for (let i = 0; i < 3 - rem; i++) bytes.push(padChar);
  }
  return crc32(bytes);
}

function openMixArchive(mixPath) {
  const fd = fs.openSync(mixPath, 'r');
  const header = Buffer.alloc(10);
  fs.readSync(fd, header, 0, 10, 0);
  const flags = header.readUInt32LE(0);
  if ((flags & 0x00020000) !== 0) {
    fs.closeSync(fd);
    throw new Error(`Encrypted MIX not supported: ${mixPath}`);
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
    close() { fs.closeSync(fd); },
  };
}

// --- INI & CSF Helpers ---
function parseIniSections(text) {
  const sections = new Map();
  const sectionOrder = [];
  let curName = null;
  let curEntries = null;
  const clean = text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text;
  for (const rawLine of clean.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith(';')) continue;
    if (line.startsWith('[')) {
      const closeIdx = line.indexOf(']');
      if (closeIdx !== -1) {
        curName = line.slice(1, closeIdx).trim();
        if (!sections.has(curName)) {
          sections.set(curName, []);
          sectionOrder.push(curName);
        }
        curEntries = sections.get(curName);
        continue;
      }
    }
    if (!curEntries) continue;
    const eq = line.indexOf('=');
    if (eq === -1) continue;
    curEntries.push([line.slice(0, eq).trim(), line.slice(eq + 1).trim()]);
  }
  return { sections, sectionOrder };
}

function entriesToObj(entries) {
  const obj = {};
  if (!entries) return obj;
  for (const [k, v] of entries) obj[k] = v;
  return obj;
}

function loadCsfLookup() {
  const load = (files) => {
    const exact = new Map();
    const lower = new Map();
    for (const f of files) {
      const data = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'csf', f), 'utf8'));
      for (const [k, v] of Object.entries(data)) {
        exact.set(k, v);
        lower.set(k.toLowerCase(), v);
      }
    }
    return (key) => {
      if (!key) return null;
      if (exact.has(key)) return exact.get(key);
      return lower.get(key.toLowerCase()) ?? null;
    };
  };
  return {
    en: load(['en_ra2md.json', 'en_stringtable00.json', 'en_stringtable01.json']),
    zh: load(['zh_ra2md.json', 'zh_stringtable09.json', 'zh_stringtable10.json', 'zh_stringtable11.json']),
  };
}

// --- Reference Catalogs ---
const CRATE_TYPES = {
  '0': 'Money (3000)',
  '1': 'Unit',
  '2': 'Heal Base',
  '3': 'Cloak',
  '4': 'Explosion',
  '5': 'Napalm/Explosion',
  '6': 'Money (3000)',
  '7': 'Darkness/Shroud',
  '8': 'Reveal Map',
  '9': 'Armor Upgrade',
  '10': 'Speed Upgrade',
  '11': 'Firepower Upgrade',
  '12': 'ICBM Missile',
  '13': 'Invulnerability',
  '14': 'Veterancy Upgrade',
  '15': 'Ion Storm',
  '16': 'Gas',
  '17': 'Tiberium',
  '18': 'Pod',
  'MONEY': 'Money (3000)',
  'REVEAL': 'Reveal Map',
  'VETERAN': 'Veterancy Upgrade',
  'ARMOR': 'Armor Upgrade',
  'FIREPOWR': 'Firepower Upgrade',
  'SPEED': 'Speed Upgrade',
  'HEALALL': 'Heal Base',
};

const EVENT_LABELS = {
  0: 'No Event',
  1: 'Entered by',
  2: 'Spied by',
  3: 'Thieved by',
  4: 'Discovered by player',
  5: 'House discovered',
  6: 'Attacked by any house',
  7: 'Destroyed by anything',
  8: 'Any event',
  9: 'Units leave area',
  10: 'Buildings exist',
  11: 'Build specific unit',
  12: 'Build specific building',
  13: 'Elapsed time',
  14: 'Mission timer expired',
  15: 'Destroyed buildings count',
  16: 'Destroyed units count',
  17: 'No factories left',
  18: 'Civilians evacuated',
  19: 'Build specific building type',
  20: 'Build specific unit type',
  21: 'Build specific infantry type',
  22: 'Build specific aircraft type',
  23: 'Leaves map',
  24: 'Zone entry by',
  25: 'Crosses horizontal line',
  26: 'Crosses vertical line',
  27: 'Global is set',
  28: 'Global is clear',
  29: 'Destroyed by anything (all)',
  30: 'Low power',
  31: 'Bridge destroyed',
  32: 'Building exists',
  33: 'Selected by player',
  34: 'Comes near waypoint',
  35: 'Enemy in spotlight',
  36: 'Local is set',
  37: 'Local is clear',
  38: 'First damaged (combat)',
  39: 'Half power',
  44: 'Near waypoint / Elapsed scenario time',
  45: 'Destroyed by player',
  48: 'All attached destroyed',
  51: 'Repeating elapsed / Ares timer',
  52: 'Credits check',
  55: 'Garrisoned by',
  57: 'Chronoshifted / Time',
  58: 'Object enters/exists',
  59: 'Ares/EMP/Owner event',
  60: 'Tech/Unit exists (Ares)',
  61: 'Tech/Unit destroyed/gone (Ares)',
  71: 'Captured/Occupied',
  75: 'Superweapon fired',
  81: 'Owned by house (Ares)',
  82: 'Count <= / Destroyed (Ares)',
  85: 'Garrisoned / Entered building',
};

const ACTION_LABELS = {
  1: 'Win',
  2: 'Lose',
  3: 'Production begins',
  4: 'Create team',
  5: 'Destroy team',
  6: 'All to hunt',
  7: 'Reinforcement (Team)',
  8: 'Drop zone flare',
  11: 'Display text (CSF)',
  12: 'Destroy trigger',
  14: 'Change house',
  16: 'Allow win',
  17: 'Reveal around waypoint',
  18: 'Reveal map',
  19: 'Play sound',
  20: 'Play movie',
  21: 'Play speech/EVA',
  22: 'Play music',
  23: 'Destroy attached object',
  24: 'Add one-time special weapon',
  25: 'Add repeating special weapon',
  30: 'Auto create begins',
  36: 'Set mission timer',
  53: 'Enable trigger',
  54: 'Disable trigger',
  55: 'Radar event',
  56: 'Set local',
  57: 'Clear local',
  63: 'Meteor/Lightning/Nuke/Damage',
  71: 'Center view on waypoint',
  80: 'Chronoshift reinforcement (Team)',
  103: 'Display centered text (CSF)',
  107: 'Reinforcement at waypoint (Team)',
  108: 'Create crate',
  113: 'Fire superweapon at waypoint',
  125: 'Build/Chrono at waypoint',
  139: 'Blackout radar',
};

const STANDARD_MAP_SECTIONS = new Set([
  'Basic', 'Map', 'Lighting', 'SpecialFlags', 'Ranking',
  'Preview', 'PreviewPack', 'IsoMapPack5', 'OverlayPack', 'OverlayDataPack',
  'Waypoints', 'CellTags', 'Triggers', 'Events', 'Actions', 'Tags',
  'TaskForces', 'TeamTypes', 'ScriptTypes', 'VariableNames',
  'Houses', 'Countries', 'Infantry', 'Units', 'Aircraft', 'Structures',
  'Terrain', 'Smudge', 'Digest', 'AI', 'AITriggerTypes', 'AITriggerTypesEnable',
]);

const SPECIAL_UNIT_IDS = new Set([
  'COW', 'JOSH', 'DNOA', 'DNOB', 'PIG', 'SEL', 'BISON', 'DEER', 'SHEEP', 'TAPIR',
  'HYENA', 'ALL', 'POLARB', 'CAML', 'ELEPHANT', 'GBEAR', 'LION', 'TIGER', 'WTIGR',
  'KANGAROO', 'CDOG', 'BEETLE',
  'REZNOV', 'KRUKOV', 'BORIS', 'TANY', 'YURI', 'YURIPR', 'YURIX', 'VOLKOV', 'CHITZ',
  'MORALES', 'AIMORA', 'YUNRU', 'SIEG', 'ARMR', 'ASSN', 'UNDER', 'LIBRA', 'SIBFIN',
  'SICALI', 'EUREKA', 'URAGAN', 'CARV', 'EINS', 'RMNV', 'PRES', 'ARND', 'STLN', 'CLNT',
  'CBRIS', 'CYCOM', 'MUMY', 'GHOST', 'SAMA', 'SVOLKOV', 'XREZNOV', 'XKRUKOV', 'VLADIMIRX',
  'CREAM', 'RDROLLER', 'ROLLER', 'DOLY', 'CRUISE', 'FBOAT', 'MAMM', 'SMAMM', 'MAMU',
  'MADU', 'OTRK', 'AHVYBOT', 'AHVYBOT2', 'PERUN', 'GOTTER', 'HEPH', 'STARDUST',
  'STARDUSTA', 'STARDUSTB', 'BOID', 'DHANDL', 'DHANDR', 'PROPA', 'LIMO', 'LIMOW',
  'BTRUCK', 'PICK', 'PTRUCK', 'SWAT1', 'MTRUCK', 'MTRUCKB', 'MTRUCKC', 'CBLC', 'MALUCH',
]);

const SPECIAL_TECH_STRUCTURES = new Set([
  'CASTAT01', 'CASTAT02', 'CASTAT03', 'CASTAT04', 'CASTAT05', 'CASTAT06', 'CASTAT07', 'CASTAT08',
  'CAKANE01', 'CAKANE02', 'CAKANE03', 'CAKANE04', 'CAKANE05', 'CAKANE05B', 'CAKANE05C',
  'CASECRET', 'CAOUTP', 'CAHOSP', 'CATECH', 'CAAIRP', 'CAOILD', 'CAPOWR', 'CAARM', 'CASYRD',
  'CAWASH09', 'CAWASH11', 'CAWASH13', 'CAWASH14', 'CAWASH15', 'CAWASH16', 'CAWASH17', 'CAWSH12', 'CACPTL',
  'CATEXA01', 'CATEXA02', 'CAPARS01', 'CAPARS08', 'CAPARS11', 'CAPRS03', 'CAOPERA', 'CACOLOS', 'CACASTL',
  'CASANF16', 'CAORAN', 'CAHBNK', 'CAMINE', 'CAMORR06', 'CAMSC08', 'CAMSC13', 'CAMSC14', 'CAMSC15',
  'CADRAG04', 'CACRSSX', 'CATIME02', 'CATIKI01', 'CATIKI07', 'CASEAT02', 'CAUSFGL', 'CAREDL',
  'NACLON', 'GACNST', 'NACNST', 'YACNST', 'FACNST', 'GAWEAP', 'NAWEAP', 'GAPILE', 'NAHAND',
]);

const EGG_TRIGGER_NAME_RE = /egg|easter|secret|fun|joke|lol|noone|cow|sheep|monkey|josh|tortoise|elephant|dolly|camel|pig|dog|ice\s*cream|roller|time\s*freeze|anachronism|torch|boo\b|friendly\s*fire|hutt|colosseum|castel|opera|mirage|sacrifice|mamu|nihau|moai|loval|macrosoft|birthday|grizzl|ghost\s*person|imcia|ifv\s*change|lighthouse|shipwreck|barrel\s*teleport|target\s*cruise|coffee\s*break|forced\s*shield|fake\s*supreme|fake\s*landing|437\s*gout|yuris\s*escape|camo|dragon\s*head|wrong\s*flag|tiny\s*tunnel|freedom\s*sniper|weird\s*pipe|fisher|survivors\s*(2|secret)|wall\s*yes|grassy|willis|water\s*healing|pyro\s*gauntlet|revealer|riot\s*egg|stranded|hurricane|missile\s*strike|desos\s*found|boris|reznov|krukov|magic\s*elephant|pretty\s*houses|sneaky\s*die|no\s*cars|arc\s*de|luv\s*de|gotlost|statue\s*occupied|perun|esa-|modev\s*hit|barrel\b|spatha|who's\s*watching|propaganda\s*truck\s*as\s*easter|action\s*heroes|dinoa|dinosaur|flag|cbris|lifeguard|mansion\s*crate|mammoth\s*get|unknown\s*building/i;
const OTHER_NOISE_RE = /chinese\s*ai|blackout\s*radar|change\s*house\s*airport|auto\s*create|ai\s*attack|attack\s*wave/i;

// --- Curated Wiki Cross-Check & Canon-Safe Literary Hooks (All 86 Chapters) ---
// Each key is `${faction}:${mission_id}` -> { wiki_verified, wiki_notes, hooks: [...] }
const CURATED_CURATION = {
  'allied:AREDDAWN': {
    wiki_verified: true,
    wiki_notes: '摧毁五角大楼及盟军基地周围全部13面美国国旗后，五角大楼旁会出现4座老兵光棱塔（因距离无法充能连接），联络官调侃“超炫酷的欧洲实验型防御塔”（[OTHER]Anachronism / Anachronism 2）；占领/进入左下角特定建筑还有Bonus Mansion Crate。地图上亦放置了卡维利将军(CARV)。',
    hook: '可写“拆旗清障腾出射界”：五角大楼外围旗杆在炮火与工兵清障中悉数倒下后，欧联提前空运/测试的四座早期光棱实验塔（彼此尚无法串联充能）在草坪边缘紧急上线，通信官用略带荒诞的冷幽默缓解首都保卫战的窒息感；同时让退休却坚持坐镇指挥的卡维利将军在镜头一角露面。',
  },
  'allied:AEAGLESFLY': {
    wiki_verified: true,
    wiki_notes: '1) 地图左下角篝火旁有3名精英守卫大兵([SURVIVORS]Survivors 2，致敬RA2《Eagle Dawn》)；2) 中右方被拒马、岩石和科技炮台掩体困住的精英艾布拉姆斯坦克([SURVIVORS]Survivors Secret)，需派工程师进入招募。',
    hook: '适合穿插为谭雅突袭空军学院时的侧翼搜救微场景：寒风中围着篝火取暖、冻得瑟瑟发抖却仍死守哨位的三名守卫大兵归队；以及在岩石与铁丝网后抢修出一辆被遗弃的艾布拉姆斯坦克，补充地面突击火力而不改变主线结局。',
  },
  'allied:AROADTRIP': {
    wiki_verified: true,
    wiki_notes: '派工程师修复边境受损的“欢迎来到德克萨斯”路牌，触发[OTHER]/The Wall Yes：周围凭空升起一圈混凝土科技墙并刷出资金箱。',
    hook: '公路逃亡途中的黑色幽默插曲：莫拉莱斯阻击战的紧张转场里，一名较真的美国工兵顺手修好了弹痕累累的“Welcome to Texas”州界牌，还用随车预制板加固了一圈路障，结果真在路牌后的补给箱里翻出了应急军费。',
  },
  'allied:COOP-A01': {
    wiki_verified: true,
    wiki_notes: '地图隐藏好莱坞动作影星阿诺(ARND)、史泰龙(STLN)、克林特-西木(CLNT)为敌方阵营作战（MISSION:ALA07：“好莱坞的动作英雄们居然在为敌人而战！”）；南部还有带摄影车(DOLY)的恐龙电影片场与暴龙(DNOA)，触发[CRATES]/Egg Text（MISSION:ALA12：“看来拉丁同盟也非常热衷于恐龙题材的电影？！”）。',
    hook: '极佳的战地荒诞感素材：美墨边境工业区混乱交火中，盟军侦察兵在废弃制片厂外墙看到摄制轨道车与恐龙道具模型（甚至被拉丁同盟军征用充当路障），无线电里吐槽拉丁民兵“把好莱坞B级片搬上了真战场”，保留写实基调的同时暗藏双料致敬。',
  },
  'allied:AHEAVENHELL': {
    wiki_verified: true,
    wiki_notes: '清除左上角海军基地入口的水雷并派遣单位进入，触发[EGG]Reinforcements（1艘气垫船+2辆斗牛犬+1辆艾布拉姆斯）及[EGG]Crate / Crate 2资金箱。',
    hook: '可写为诺福克/沿岸扫雷行动的战术红利：盟军工兵排雷艇冒死清开水雷阵后，意外接应了一支被封锁在盲区湾口、无线电失联已久的陆战装甲小队（两辆斗牛犬与一辆艾布拉姆斯），为苦战中的登陆部队提供合理增援。',
  },
  'allied:COOP-A02': {
    wiki_verified: true,
    wiki_notes: '收集地图上的特定升级箱触发[CRATE]/Egg（MISSION:ASARIN13：“从工具箱中获得的升级设备同样可以作用在战鹰直升机上”），强化谭雅与战鹰直升机渗透苏军领地时的战力。',
    hook: '可写为战前/敌后空降补给细节：战鹰直升机（Warhawk）与装载便携激光炮的步兵战车（FV）在敌后低空掠过，后勤空投的隐蔽补给箱里的模块居然直接适配了战鹰火控系统，让谭雅的孤军渗透多了一线底气。',
  },
  'allied:ABADAPPLE': {
    wiki_verified: true,
    wiki_notes: '清理地图中上方的反登陆拒马与2艘台风潜艇后派单位抵达该滩头，触发Player wants an egg：空降4名海豹突击队、2辆斗牛犬和2名镇暴步兵。',
    hook: '自然融入纽约反攻登陆战：原定作为佯攻或备用滩头的北部栈桥被工兵与驱逐舰硬生生撕开后，后方司令部果断将预备空降连（海豹与镇暴部队）投送至此，形成意料之外的侧翼钳形攻势。',
  },
  'allied:ABMIND': {
    wiki_verified: true,
    wiki_notes: '1) 修复芝加哥水塔([OTHER]/Water Healing)获装甲与资金箱；2) 修复西尔斯/威利斯大厦([OTHER]/Willis Actually)获资金箱；3) 摧毁草地/陆地上的异常船只([OTHER]/Grassy Boats)获资金箱。',
    hook: '芝加哥巷战的真实地标质感：在心灵信标笼罩的摩天楼阴影下，盟军部队依托破损的芝加哥水塔与威利斯大厦（Sears/Willis Tower）底层建立临时野战修械所；而在内河/公园干涸岸边搁浅的游艇残骸也成了搜刮战争物资的掩体。',
  },
  'allied:COOP-A03': {
    wiki_verified: true,
    wiki_notes: '双方玩家单位抵达地图特定隐藏区域触发[EGG]/P1与[EGG]/P2，获得2个资金补给箱。',
    hook: '可写为东欧前线侦察班在废墟牧场边缘（地图角落仍有几头受惊的奶牛与废弃渔船）发现一处未被战火波及的秘密补给窖，为双线推进的欧联与美国分队补充弹药经费。',
  },
  'allied:COOP-A04': {
    wiki_verified: true,
    wiki_notes: '占领/进入地图中部的直升机碉堡(CAHBNK @104,76)触发[EGG]/Capture，奖励2个资金箱；地图中亦藏有被苏军/心灵军团收编的中立心灵专家(YURI)与路边蒸汽压路机。',
    hook: '在执法者部队清剿苏军地下钻地运输车(DRIL)与未知新型坦克的隙间，一支先锋小队控制了荒废的中立直升机停机坪碉堡，利用残留油料与补给箱维持空中掩护。',
  },
  'allied:AHAMMERFALL': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁中立冰淇淋车(CREAM @62,22)触发[Crate]/Ice Cream开图箱；2) 触发[OTHER]/Cows 1A/1B/2解放3头奶牛，广播mission:htf17“漂亮，你解放了这些奶牛。奶牛帝国就要崛起了！”，奶牛归玩家控制（带自爆特性）。',
    hook: '堪称MO最著名梗之一：在潜入苏联控制区、避开探照灯与军犬的重重危机中，可写谭雅或侦察兵踢开牲畜栅栏门放跑被苏军征用当“警戒生物”的奶牛群，随军频道里有人半开玩笑地冒出一句“奶牛帝国要崛起了”，在剑拔弩张的谍战中制造一秒松弛。',
  },
  'allied:AWRONGSIDE': {
    wiki_verified: true,
    wiki_notes: '4个独立彩蛋：1) Happy Birthday：帐篷旁招募4名守卫大兵(MISSION:ICBMD)；2) Free Grizzlies：解救2辆被困灰熊坦克；3) Ghost Person：抵达MIDAS核爆试爆区获工程师与2个资金箱；4) Crates Secret：秘密山谷获装甲/火力/医疗箱。敌阵中亦有2辆老式猛犸坦克(MAMU)。',
    hook: '墨西哥边境的险境群像：盟军突击队在MIDAS冲击波烤焦的边缘地带找到一名幸存工兵与未爆弹药箱，又在拒马后重启了两辆熄火的灰熊坦克，把所有残存战斗力拼凑起来冲破苏联防线。',
  },
  'allied:COOP-A05': {
    wiki_verified: true,
    wiki_notes: '按剧情救援首批囚犯后继续探索左上角角落，触发[2]Found Rest of Prisoners（mission:techno30），救出被遗忘的3名狙击手与3名海豹突击队；另有摧毁医院引发平民工程师暴动的[OTHER]Hospital Destroyed。',
    hook: '在护送盟军科技囚徒撤离之际，双人编队没有仓促撤退，而是清查了西北角一处隐蔽牢房，成功把失联的最后三名海豹与三名狙击手一并带出火线。',
  },
  'allied:COOP-A06': {
    wiki_verified: true,
    wiki_notes: '占领中部直升机碉堡(CAHBNK @73,111)触发[Egg]Capture获得2个资金箱；另P2后期获太阵玄武战斗要塞(BFRT)支援（MISSION:ATRACK:TORTOISE）。',
    hook: '拦截苏联自爆吉普车狂潮的戈壁公路战中，前锋抢占了一座废弃直升机掩体，将其中储存的军费箱分发给守桥的玄武要塞车组。',
  },
  'allied:AZEROSIGNAL': {
    wiki_verified: true,
    wiki_notes: '熄灭/摧毁特定火炬(CAMSC15)触发[OTHER]/Torch the Torch，点燃3座石火堆(CAMSC14)并刷出2个资金箱。',
    hook: '夜色下的山谷破袭战中，部队在清除哨所照明火炬时意外触发旧营地的信号火盆与应急军需储备，成为黑暗中转瞬即逝的坐标点缀。',
  },
  'allied:AGARDENER': {
    wiki_verified: true,
    wiki_notes: '摧毁地图西南角被EMP水雷包围的中立/中国籍渔船(FBOAT @140,187)触发[OTHER] Fisher Boat（Wiki记载奖励一次性劫持者支援技能）。',
    hook: '太平洋防线清剿战的一个小插曲：一艘卡在EMP水雷阵中的改装渔船里藏着劫持者遗留的便携电子入侵器材，侦察组将其起获后用于瘫痪后续敌方装甲纵队。',
  },
  'allied:APANIC': {
    wiki_verified: true,
    wiki_notes: '在地图四角寻找并点击（选中）4辆隐藏的Guild1幻影坦克(MGTK)，触发[OTHER]/Mega Mirage 1..4归为己用。',
    hook: '伦敦雾夜与泰晤士河畔的绝佳呼应：西格弗里德带队在林荫与废墟间穿行时，发现四辆因通讯中断而“拟态成行道树”休眠多时的欧联幻影坦克，重新激活后悄然加入阵线。',
  },
  'allied:COOP-A07': {
    wiki_verified: true,
    wiki_notes: '派单位进入城堡区域触发[CRATES]/Castle P1 & P2，获得老兵升级箱；若西格弗里德或谭雅被击倒会有各自的撤离台词（西格弗里德瞬移撤离、谭雅被幽默质疑“你们应该知道我们救回了她吧？”）。',
    hook: '欧洲古堡防线反击战中，先头部队绕入古堡内庭时发现一箱遗落的欧联精锐整备器材；战地通讯官在无线电里打趣谭雅与西格弗里德各自保命的绝活。',
  },
  'allied:COOP-A08': {
    wiki_verified: true,
    wiki_notes: '地图上下两处秘密区域分别触发[EGG]/Top P1/P2 与 [EGG]/Bottom P1/P2（使用Ares触发），伴随Super Apocalypse(SMAMM)与隐藏海豹/间谍彩蛋。',
    hook: '面对免疫EMP的超级天启坦克，欧联与太阵协同侦察组摸清了苏联矿区上下两翼的秘密军械库，配合代号“艾恩(Ein)”与“茨威(Zwei)”的两名隐蔽间谍完成渗入。',
  },
  'allied:COOP-A09': {
    wiki_verified: true,
    wiki_notes: '峡谷中发现3个触发点：[Ob1]Hidden Reinforcements 89_2（增援3xE1+2xMTNK+1xAMC）及[Ob1]Find Canyon2（MISSION:DownFall44：“不过也有一些士兵似乎很容易丧失斗志，他们弃车而逃了”）。',
    hook: '在溃败撤退的混乱峡谷里，侦察部队既收拢了一支躲在岩缝里的残存灰熊与步兵小队，也撞见几辆舱门大开、乘员早已弃车逃散的空坦克，真实刻画盟军当时的恐慌士气。',
  },
  'allied:ASUNLIGHT': {
    wiki_verified: true,
    wiki_notes: '占领地图上特定小屋(CAMSC08)触发[OTHER]The Hutt，获得2个老兵升级箱。',
    hook: '在西班牙/直布罗陀海峡破晓决战的海岸线边，一名盟军士兵敲开荒滩上看似不起眼的守望木屋（The Hutt），竟在里面找到欧联特种部队提前埋设的火控升级包。',
  },
  'allied:ADEMON': {
    wiki_verified: true,
    wiki_notes: '若金川科学家最后进入右上角的金川装配车间(CAKANE05)，且新剑·毁灭装甲(SHINBOT)尚未被毁，可触发[EGG]/02 Give（mission:ademon67/68），临时接管毁灭装甲6分钟，随后叛军切断连接([EGG]/03)。',
    hook: '极具戏剧张力的战术高潮插曲：友川纪夫掩护科学家攻入最后一座装配车间时，通过逆向指令流短暂夺取了“新剑·毁灭装甲”的控制权长达数分钟，让这台实验巨兽掉转炮口清理了大批叛军，直到对方强行熔断链路。',
  },
  'allied:COOP-A10': {
    wiki_verified: true,
    wiki_notes: '摧毁地图上两座特定的中立雕像(CASTAT01 @120,126 与 @120,88)触发[Egg]1与[Egg]2，各自生成资金箱与老兵升级箱。',
    hook: '在海上均势对峙的岛礁城区里，炮火震碎了两尊中立广场的石雕基座，露出战前紧急封存的加密军费补给箱。',
  },
  'allied:COOP-A11': {
    wiki_verified: true,
    wiki_notes: '摧毁波尔多战场一尊隐蔽的提基人面像(CATIKI01 @161,168)触发[Egg]Statue，获得装甲与火力升级箱；另有对天启坦克的调侃台词MISSION:panzer46（“这些天启坦克说到底只不过是苏联落后的‘传家宝’而已”）。',
    hook: '波尔多装甲决战期间，盟军坦克手在无线电里嘲笑苏军那批老式天启坦克是“压箱底的传家宝”；炮弹偏飞击碎路边一座莫名其妙的太平洋提基石像时，竟炸出了弹药车遗留的增强装甲套件。',
  },
  'allied:ASIREN': {
    wiki_verified: true,
    wiki_notes: '1) 穿越喷火兵封锁线触发[CRATES]/Pyro Gauntlet（2装甲+1火力箱）；2) 谭雅攻击国会大厦附近豪华轿车群中的一辆小车(MALUCH)，它会多次超时空传送至右下角，摧毁后触发[MALUCH]/4 The Revealer得开图箱。',
    hook: '华沙劫狱战的精彩电影感镜头：谭雅混入豪华车队旁时，敏锐地盯上一辆装有微型时空信标的波兰菲亚特小车(Maluch)，一路追击将其击毁在维斯瓦河岸角落，顺势缴获了整座华沙防区的电子地图芯片。',
  },
  'allied:APUPPET': {
    wiki_verified: true,
    wiki_notes: '派单位进入罗马斗兽场与圣天使堡区域触发[OTHER]/Colosseum与[OTHER]/Castel，各自获得资金补给箱。',
    hook: '罗马救主之战中，谭雅与西格弗里德的部队在罗马斗兽场(Colosseum)与圣天使堡(Castel Sant\'Angelo)废墟间推进时，从意大利地下抵抗组织事先藏匿在古迹拱廊中的补给箱里获得了战地资金。',
  },
  'allied:ASTONE': {
    wiki_verified: true,
    wiki_notes: '用千里马运输直升机载着步兵登陆两座水池中的孤岛触发[OTHER]/Island Capture 1 & 2，各获1个资金箱。',
    hook: '雅典卫城/矿区突袭中，一名千里马运输机驾驶员顺道降落两座水塘孤岛侦查，意外捡回盟军空投偏离的物资箱。',
  },
  'allied:AOBST': {
    wiki_verified: true,
    wiki_notes: '1) 清除右下角受困企业号航母(CARRIER @214,137)周围所有敌军触发1-0.1Carrier Cleared 2接管航母；2) 摧毁中央岛屿热狗摊触发1-Stranded得装甲箱；3) 触发1-Secret US增援2名穿美国总统(PRES)皮肤的金川科学家。',
    hook: '戛纳解围战里既有“扫清港口封锁线接管受困企业号航母”的硬核战场细节，也有“炮火误炸中心岛热狗摊炸出装甲维修包”和“两名衣着考究、酷似政要的神秘美国科学家混在营救名单里”的冷幽默。',
  },
  'allied:AGHOST': {
    wiki_verified: true,
    wiki_notes: '1) 消灭游荡的幽灵军犬“Boo”([OTHER]/Boo No More)获开图箱；2) 攻击友军触发[OTHER]/Friendly Fire（MISSION:GHOST17：“向友军开炮？指挥官，你没吃错药吧？”并刷出惩罚部队）；3) 发现隐藏的自由狙击手([OTHER]/Freedom Snipers)。',
    hook: '摩洛哥幽灵猎杀行动中，先遣小队在沙漠遗迹里撞见几名失联已久、自称“自由狙击手”的盟军游骑兵，还处理了一只神出鬼没的军犬“Boo”；而通讯频道里严格警告严禁误伤拉丁或天蝎同盟友军。',
  },
  'allied:ABOTTLE': {
    wiki_verified: true,
    wiki_notes: '摧毁特殊管道/图腾触发[OTHER]/Weird Pipe（MISSION:BOTTLE37：“看来你更喜欢利用这宝贵的时间和图腾守护神一起玩，是吧？指挥官？”），奖励装甲、火力箱并接管一艘苏军无畏战舰(DRED @44,114)；另有一架死追超时空军团兵直到耗尽燃料坠毁的旋翼飞行兵([OTHER]/Gyro Chaser, BOTTLE39/40)。',
    hook: '太平洋海战转折点：在悖论引擎濒临险境之际，无线电里插播了一段黑色幽默——一名倔强的厄普西隆旋翼飞行兵死咬超时空军团兵不放，直到燃油彻底耗尽才一头栽进大海；另一侧海上游击队顺手缴获了一艘动力受损的苏军无畏级战舰。',
  },
  'allied:AHYST': {
    wiki_verified: true,
    wiki_notes: '1) 修复特内里费歌剧院([OTHER]/Opera House)得资金与老兵箱；2) JOJO的奇妙冒险联动大彩蛋([EGG]/1..6)：用超时空军团兵抹除地图顶端“石鬼面”(CATIKI07)获得一次性超时空传送，传送渔船(FBOAT)至右下角月牙岛打捞“只能从内部打开的沉没旧棺材”(MISSION:HYST54)，触发9秒时间静止，选中路边压路机(RDROLLER @96,131)即可“Road Roller Da!”近战砸敌！',
    hook: '作为全作最传奇的流行文化彩蛋，可做极其克制而写意的文化隐喻处理：特内里费海岸的修复后歌剧院里传出空荡回声；码头旁停着一台生锈的黄色重型压路机，而潜艇声呐兵报告海底打捞起一只奇异的密封青铜古棺与火山崖石雕面具，配合悖论引擎“时间静止”的9秒苍白定格画面，为资深读者留下心照不宣的会心一笑。',
  },
  'allied:ACONV': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁所有渔船(FBOAT)奖励一次性导弹打击([EggEaster]Missile Strike)；2) 摧毁小雕像放出能劫持敌车的公羊(SHEEP @94,169)，再按顺序点击三座大提基像与四角风/水/电石像召唤飓风([EasterEgg]Start 3 Hurricane)。',
    hook: '巴拿马运河三英雄会师时，可写运河岸边农场的栅栏被流弹震塌，一头脾气暴躁的公羊惊慌乱窜；而海岸线沿线被厄普西隆征用或封锁的几艘渔船被肃清后，盟军炮舰群获得了干净的导弹引导视野。',
  },
  'allied:ASTORM': {
    wiki_verified: true,
    wiki_notes: '被心控的苏联海军基地北方小岛有帐篷和油桶，派单位靠近触发[OTHER]/Riot Egg：4名镇暴步兵(RIOT)走出并说“也许我们可以帮得上忙！”(MISSION:STORM46)。',
    hook: '可作为极自然的正史小插曲：北岛营帐后走出四名衣衫沾满泥污、避过心灵控制波的失散镇暴步兵，敬礼请缨加入西格弗里德与友川的突破队列。',
  },
  'allied:COOP-A12': {
    wiki_verified: true,
    wiki_notes: '摧毁地图下方中立圆顶体育馆/教堂(CAORAN @133,221)触发[Egg] Stadium，奖励装甲、速度、火力与老兵4个升级箱。',
    hook: '极地低温作战中，一座被冰雪半埋的圆顶体育馆在流弹波及下坍塌，暴露出此前被厄普西隆临时征用存储盟军缴获补给箱的地下看台。',
  },
  'allied:APARA': {
    wiki_verified: true,
    wiki_notes: '1) 隐藏狙击手加入([OTHER]/Secret Sniper, PARA12)；2) 谭雅找到特殊斯特瑞克IFV获得极速激光武器([OTHER]/IFV Change, PARA31)；3) 隐藏CIA特工彩蛋([OTHER]/IMCIA, PARA36：“CIA：‘谭雅特工，我是CIA！’”致敬《蝙蝠侠：黑暗骑士崛起》)；4) 摧毁卡车(TRUCKB @47,112)得隐形箱([OTHER]/Truck Crate)。',
    hook: '莫斯科外围偏执危机中，谭雅意外找到一辆改装过激光炮塔的斯特瑞克步兵战车和一名隐匿在废墟中的盟军狙击手；一名自称中情局联络员的神秘特工(CIVP)通过暗频只留下一句“谭雅特工，我是CIA”和一份局部情报芯片便消失在夜色中。',
  },
  'allied:AFULL': {
    wiki_verified: true,
    wiki_notes: '占领散落地图的3座中立雷达球（左下角、中部偏北、右上角）触发[Other] Reveal Map，开启全图视野。',
    hook: '纯正军事逻辑的隐藏支线：太平洋阵线机械化纵队在主攻之余顺势夺回三座串联的旧式雷达站，恢复了战区全域卫星拼图，使指挥部得以洞察心灵军团的伏兵。',
  },
  'allied:AGRID': {
    wiki_verified: true,
    wiki_notes: '“四大献祭召唤霸王龙”大彩蛋([FUN] 1..6)：集齐骆驼(CAML)、猪(PIG)、狗(CDOG)、牛(COW)并送往中央四座方尖碑献祭（触发闪电摧毁方尖碑，内部Team名甚至叫ObKill EINS/CARV/RMNV/PENTGENX），召唤霸王龙“Rex”(DNOA)；若Rex死会提示mission:hnh04“为什么你要这么做？”。',
    hook: '在交通管制的都市死斗边缘，可以写几只从城市动物园与警犬队逃散的动物（警犬、奶牛、甚至一只走失的骆驼）在交火中误闯通电的厄普西隆方尖碑阵列、意外引起放电过载炸毁了一组敌方防御塔，以写实笔法致敬“四牲祭碑”。',
  },
  'allied:ARELE': {
    wiki_verified: true,
    wiki_notes: '派5个单位或满足特定条件接近/控制旧金山恶魔岛/海岸灯塔(CASANF16)触发[OTHER]/Lighthouse Rock，播放Easter音效。',
    hook: '在反攻旧金山的惨烈巷战里，一组超时空侦察兵在海岸礁石上的古旧灯塔(CASANF16)顶部重新校准了无线电中继器，照亮了海湾雾气中的敌军动向。',
  },
  'allied:AINSOMNIA': {
    wiki_verified: true,
    wiki_notes: '1) 杀死所有中立海豹(SEL)触发[EASTER EGG] Death to all animals（mission:ainsom:abuser：“指挥官，我们认为这些海豹不是尤里的士兵...”）并奖励资金与老兵箱；2) 派工程师修复3艘沉船残骸触发[EASTER EGG] Shipwrecked Reveal（ainsom:shipwreck），三角测距开全图。',
    hook: '极昼冰海之战的双线彩蛋：盟军工兵登临三艘搁浅在浮冰间的沉船残骸，拼接其黑匣子声呐数据完成远距离三角测距（开全图）；而在浮冰边缘晒太阳的海豹群惊慌跳入冰水时，海豹突击队员不忘自嘲“它们可不是我们的同行，也不是尤里的兵”。',
  },
  'allied:ASOMNIA': {
    wiki_verified: true,
    wiki_notes: '第二阶段摧毁心灵阅读器后，将4辆两栖载具停入美军基地东南方的4个间歇泉石圈([YZone_Easter]Wave 1..4)，触发短暂时间静止并召唤一艘游轮(CRUISE)；用超时空监狱攻击游轮([YZone_Easter]Target Cruise)可获额外一次时间静止([YZone_Easter]Magic Freeze)。',
    hook: '南极冰原地下热泉区出现的诡异时空涟漪：由于悖论引擎多次发动时间静止，南极热泉喷口一带发生了局部时空错位，甚至把一艘失事游轮的残像短暂拖拽至冰海边缘，为工程组揭示了时间静止超载的副作用。',
  },
  'allied:AWITHER': {
    wiki_verified: true,
    wiki_notes: '1) 占领地图4座无线电塔且不去拾取作为诱饵的资金箱([Egg]Tower)，奖励额外超时空传送格(awithere4)；2) 观察天剑(YASPAT)有吐槽“校准目标为太空”(awithere1)；3) 发现妥善存放的油桶有吐槽awithere2“他们终于学会如何妥善保管油桶了”。',
    hook: '极地终战前的精密细节：四座荒废极地科考无线电塔被侦察兵一并接管（军官提醒不要贪图塔下可能是诱饵的物资箱），使超时空传送仪得以双倍功率超负荷运转；工兵还注意到厄普西隆罕见地把油桶规范存放在防爆区（反常的严谨暗示着巨塔已近）。',
  },
  'allied:AHAMARTIA': {
    wiki_verified: true,
    wiki_notes: '1) 第一阶段炸毁3个拒马发现损坏的时间机器残骸(CATIME02, [Obj2] Unknown Building 2, hamartia177：“西格弗里德：‘它运用了盟军的科技，可我却不认得它...’”)；2) 攻击心灵终结仪100次触发[Egg] MODEV Hit 100 / Reward（hamartia124：“可还行，指挥官，在这终局之战里费了那么大功夫，还是只让它流了一滴血”——致敬《复仇者联盟4》灭霸名台词）；3) 使用超时空传送60次触发[Egg] Barrel Teleport（hamartia190）。',
    hook: '终局之战极具史诗感与宿命感的三重伏笔：1) 西格弗里德在隧道侧翼发现的那台陌生盟军时空装置残骸（为焚风《时间胶囊》等后日谈埋下种子）；2) 饱和火力轰击心灵终结仪护盾却只在其表面留下一丝微不足道的焦痕（军官苦笑“费了这么大劲，只让它流了一滴血”）；3) 频繁的时空传送过载甚至偶然传送来了几桶燃料。',
  },
  'allied:ALLEND': {
    wiki_verified: false,
    wiki_notes: '纯过场尾声章节（无CoreDestroyed彩蛋），但包含西格弗里德牺牲启动旧超时空传送仪送走悖论引擎、以及“阿拉斯加波因特霍普美军自由据点”信号等核心正史桥段。',
    hook: '无恶搞型彩蛋；可聚焦正史微细节：西格弗里德留下的全部手稿笔记随悖论引擎一同传入阿拉斯加波因特霍普(Point Hope)，而那座在南极被修复的旧式盟军超时空传送仪只够单次传送一件庞然大物，照亮了他选择留下殿后的必然命运。',
  },

  // ==================== SOVIET 43 CHAPTERS ====================
  'soviet:SARCHE': {
    wiki_verified: true,
    wiki_notes: '探索地图角落发现隐藏的心灵军团特工([OTHER]/Yuris Escape)，触发2名尤里复制人撤离与4名美国大兵伏击，并奖励火力升级箱。',
    hook: '1972年乌克兰密林回收沃尔科夫与契特卡伊遗体时，鲍里斯与莫拉莱斯在实验室外围林区撞破了两名企图秘密撤离的陌生心灵特工（早期心灵军团雏形），短暂交火后留下几箱高能穿甲弹药。',
  },
  'soviet:SBLEED': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁西部与东北角小岛上的两辆白色豪华轿车(LIMOW @52,143 / @104,16)触发Island Egg 1 & 2得资金箱；2) 在666秒时触发Secret Goodie（恶魔数字梗），生成核弹/洲际导弹升级箱(ICBM Missile @KA)。',
    hook: '纽约登陆战的冷冽点缀：苏军炮火摧毁了自由岛周边政要逃生用的白色加长豪华轿车；随着全城陷入火海，工兵在曼哈顿地堡里截获了一枚美军未及发射的战术导弹装药箱。',
  },
  'soviet:SGGATE': {
    wiki_verified: true,
    wiki_notes: '1) 派步兵进驻右上角海滩救生员塔([OTHER]/Lifeguard)得资金箱；2) 摧毁左上角与右下角两栋豪宅([OTHER]/Mansion Crate 1 & 2)各得资金箱。',
    hook: '旧金山金门登陆战中，一名动员兵抢占海滩木制救生员瞭望塔充当临时炮兵观察哨；城市富人区的两座临海豪宅在巷战中被夷平，露出地下私藏的美元金库。',
  },
  'soviet:COOP-S01': {
    wiki_verified: true,
    wiki_notes: '西雅图战场上派步兵进驻“Macrosoft”大厦(CASEAT02 @94,75，恶搞Microsoft微软总部)触发Garrison Macrosoft P1/P2，奖励2个资金箱；亦是雷泽诺夫与库可夫中校首次登场。',
    hook: '极佳的时代背景细节：雷泽诺夫与库可夫率部横扫西雅图市区时，动员兵排进驻了一座玻璃幕墙写着“Macrosoft”的科技巨头总部大楼充当狙击据点，从董事长办公室搜出大笔流动资金。',
  },
  'soviet:SHBD': {
    wiki_verified: true,
    wiki_notes: '击毁在左上角高架桥下往返行驶的一辆箱式卡车(BTRUCK)触发[OTHER]/Sneaky Die，在桥底生成老兵箱与资金箱。',
    hook: '莫拉莱斯奇袭行动的顺手战果：在立交桥下鬼祟穿梭试图转移机密物资的美军厢式货车被热能狙击手一枪打爆，车厢散落的补给箱正好强化了突击小队。',
  },
  'soviet:SSIDE': {
    wiki_verified: true,
    wiki_notes: '在太平洋阵线进攻前提前击毁特定建筑/触发[Other]False Alarm Before Real Alarm（mission:sov04:shack：“我们已经遭到攻击了？别担心，援军马上就到！”），立刻提前召来两支波里洛(BOREK)+磁暴步兵+恐怖机器人增援。',
    hook: '夏威夷/太平洋前哨战中，巡逻警戒哨误触了敌前预警信号，导致后方两支待命的波里洛重炮与磁暴突击队提前冲出掩体投入迎战，反而打乱了敌军试探。',
  },
  'soviet:COOP-S02': {
    wiki_verified: true,
    wiki_notes: '猎杀地图上方的一只中立北极熊(POLARB)触发[EGG]/Bear，奖励2个Base Heal箱；地图上另有奶牛(COW)、鳄鱼(ALL)与2只猴子(JOSH)。',
    hook: '焦土寒带作战的生存侧写：冻原林区里一头误闯交火线的北极熊被流弹惊扰后扑向部队，击毙后在熊穴旁的猎人木屋里翻出了军医急救包与防寒药箱。',
  },
  'soviet:SPEACE': {
    wiki_verified: true,
    wiki_notes: '达成条件触发No Cars（[01000167]），在特定路径点刷出2座磁暴线圈与1座核子反应炉。',
    hook: '美苏停火陷阱的暗棋：苏军工程部队提前清空了交界公路上的全部民用车辆残骸，腾出空地秘密架设起两座磁暴线圈与核电站，为撕毁和约做足防备。',
  },
  'soviet:COOP-S03': {
    wiki_verified: true,
    wiki_notes: '摧毁地图上两座中立直升机碉堡(CAHBNK @80,99 与 @118,115)触发[EGG]/01 & 02，各得1个医疗维修箱。',
    hook: '在拉丁同盟与俄军反客为主的攻防战中，重炮摧毁了敌人遗弃在半山腰的两座旧直升机掩体，随车工兵顺手回收了其中的维修部件。',
  },
  'soviet:SRECH': {
    wiki_verified: true,
    wiki_notes: '埃菲尔铁塔充电行动中：1) 在铁塔被毁前找到塞纳河右岸教堂旁的建筑物(CAPARS08)触发[EGG]3 Acquire，获1名苏军工程师并触发5辆中立冰淇淋车(CREAM)彩蛋；2) 占领/触发凯旋门(CAPARS11, Arc de Money)与卢浮宫(CAPRS03, Luv de Money)各得资金箱。',
    hook: '巴黎光之城战役的浪漫与反差：沃尔科夫与契特卡伊突击塞纳河畔时，在教堂旁接应到一名迷路的友军工程师；街角停着五辆遗弃的法式冰淇淋车，而凯旋门与卢浮宫广场地下则成了战时临时金库。',
  },
  'soviet:COOP-S04': {
    wiki_verified: true,
    wiki_notes: '摧毁两座特定中立建筑(CAWASH13 @164,206 与 CAWASH11 @162,57)触发[EGG]01 & 02，各自掉落资金箱与老兵升级箱。',
    hook: '焦土作战推进到美国残存城区时，炮火掀翻了两栋看似普通的联邦办公楼，露出其中隐藏的战争债券与装甲改装套件。',
  },
  'soviet:SIDLE': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁东北角隐形在树林中的伪装机枪碉堡触发[OTHER]/Camo（MISSION:IDLE33：“一直有东西在暗处伏击我们，好在你及时把它解决掉了”）；2) 雷泽诺夫与库可夫增援出场（IDLE26/27/28，若倒下有救护车撤离台词）。',
    hook: '在雷泽诺夫与库可夫率队驰援、为全军高呼“希望这不是我们最后一次并肩作战”的同时，工兵在海岸树丛里拔除了一座隐蔽多年、不断冷枪偷袭的幻影/伪装机枪碉堡，彻底肃清了侧翼隐患。',
  },
  'soviet:COOP-S05': {
    wiki_verified: true,
    wiki_notes: '占领/进入地图中部的矿井入口(CAMINE @119,104)触发[EGG]/Capture，奖励2个资金箱。',
    hook: '夜幕掩护下的伏击战中，先遣分队控制了战区中段一座废弃矿井井口，防止敌军借地道穿插之余还搜出一批矿业炸药与补给箱。',
  },
  'soviet:COOP-S06': {
    wiki_verified: true,
    wiki_notes: '玩家到达地图左下角被异常闪电劈中的孤岛(cell@231131)触发[EGG] P1 / P2（mission:sthor:egg1/2），获得一次性“雷神过载(Overcharge)”支援技能！',
    hook: '与章节标题《雷霆之神》完美呼应：盟军在此地的气候与电磁实验引发了西南孤岛上的异常高频雷暴，苏联磁能工程师冒险在岛上树起引雷针，竟将这股自然天雷导入了己方磁能武器网络，实现一次超负荷过载！',
  },
  'soviet:SDEATH': {
    wiki_verified: true,
    wiki_notes: '1) 尼豪岛隐藏触发点([Other]/Nihau Crate)奖励2个老兵升级箱；2) 摧毁特定隐蔽建筑触发[Other]/Secret Drones，空降/增援2台苏联侦察/恐怖机器人(2xSDRN)。',
    hook: '在攻占夏威夷尼豪岛并修筑战术核弹发射井的空降战里，突击工兵从岛屿北角秘密哨所的仓库里起获了两台未拆封的遥控机械无人机与两箱精锐勋章/配件。',
  },
  'soviet:COOP-S07': {
    wiki_verified: true,
    wiki_notes: '抵达左上角森林触发[Egg] LOVAL（mission:sego:loval：“这里的草的生长方式似乎有些与众不同...不过这些树正好遮盖住了它们”），草坪地形暗藏地图作者“Loval”签名，并奖励装甲、速度、火力3个升级箱。',
    hook: '中国战场双线渗透时的趣味侦察插曲：林间巡逻的侦察兵在茂密树冠下发现草皮呈现出奇特的人工修剪纹路（仿佛某种秘密记号），顺藤摸瓜在林中木屋后找到了三箱特供装备。',
  },
  'soviet:SROAD': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁老式盟军/科技战争工厂触发[OTHER]/Old Mamu 1 & 2，奖励一辆经典款“老式猛犸坦克”(MAMU)；2) 另有[PEOPLE]/Propaganda Truck As Easter Egg，开出一辆播音宣传车(PROPA)。',
    hook: '绝境孤军转进途中，苏军部队在一座被太平洋阵线废弃的旧年代车库里翻出了一辆仍能轰鸣启动的第二次大战遗物——老式双炮管猛犸坦克(MAMU)，同时还征用了一辆民间宣传广播车沿途鼓舞濒临崩溃的士气。',
  },
  'soviet:COOP-S08': {
    wiki_verified: true,
    wiki_notes: '摧毁地图边缘中立翻斗车(DTRK @45,87)触发[EGG]/Destroy，奖励2个资金箱。',
    hook: '在战火纷飞的边境山谷里，一发流弹击毁了停在采石场边满载碎石的翻斗卡车，车斗夹层里居然掉出走私犯藏匿的两箱军费。',
  },
  'soviet:SOPEN': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁心灵信标后可在右上角收编迷路/投诚的苏军工程师([OTHER]/GotLost 1, LUNA19：“嗯？这个工程师似乎愿意加入我们”)；2) 发现地下矿井入口解释叛军渗透途径([OTHER]/GotLost 3, LUNA20/21)并奖励开图箱。',
    hook: '极其贴合剧情逻辑的隐藏线索：苏联部队攻破尤里信标后，不仅救出一名躲在矿区角落的迷途己方工程师，更在其指引下发现了直通地底的旧矿井巷道——瞬间解释了叛军为何能神不知鬼不觉渗入防区并夺走心灵信标。',
  },
  'soviet:SMACHINE': {
    wiki_verified: true,
    wiki_notes: '摧毁地图左下角隐藏小隧道道具(CACRSSX @50,141)触发[OTHER]Tiny Tunnel，钻出1辆波里洛火炮与6名辐射工兵(Borek Secret)作为强力秘密援军。',
    hook: '在突袭金川工业重装防线的苦战中，先遣队炸开了一处看似坍塌的隐蔽山体小隧道口，里面竟藏着一门由六名辐射工兵护卫、伺机待发的波里洛重炮，恰好成为撕裂机械防线的奇兵。',
  },
  'soviet:SECLIPSE': {
    wiki_verified: true,
    wiki_notes: '1) 击杀地图上所有22只猴子(JOSH)触发[Monkey] All Die（mission:secli42：“干得好，将军。这些猴子的冤魂会成为你永生难忘的噩梦的”）获3个箱子；2) 游戏进行12小时(43200秒)后派技师进驻战地情报局触发Sell Technician得5,000,005资金；3) 误毁盟友建筑触发mission:hnh04“为什么你要这么做？”。',
    hook: '热带岛屿夺取未来坦克X-0的秘密行动中，莫拉莱斯手下的侦察兵在椰林间被二十多只吵闹的猴子烦透了；可写小队驱赶/误伤猴群后，无线电里有人阴阳怪气地打趣“小心猴子的鬼魂晚上找你算账”，在热带夜战里平添几分狡黠氛围。',
  },
  'soviet:SDRAGON': {
    wiki_verified: true,
    wiki_notes: '摧毁美军基地内的中国龙首雕塑(CADRAG04 @154,93)触发[OTHER]/Dragon Head，获得资金补给箱。',
    hook: '中美决战“巨龙风暴”的绝妙讽刺细节：美军占领区一座唐人街牌楼/龙首雕像(Dragon Head)内居然藏着战前查封的资金箱，在双龙交锋的炮火中碎裂爆出。',
  },
  'soviet:STROPH': {
    wiki_verified: true,
    wiki_notes: '按顺序触发4个隐蔽点位([EGG]1..4)使5个阻拦拒马消失，触发[EGG]Done（mission:strophy46：“不行，将军，我们还不能将这些单位撤走。但这些补给应该可以让他们在战场上活得更久一些”），奖2老兵箱+1装甲箱。',
    hook: '在桑坦德掩护中国驻欧部队撤离的绝望阻击战中，留守掩护的先遣兵通过四处暗哨接力暗号开启了封锁路障，换来一批强化装甲与弹药箱——即便无法带走所有友军，也要让他们多活一小时。',
  },
  'soviet:COOP-S09': {
    wiki_verified: true,
    wiki_notes: '用捕获的千里马运输机载兵抵达地图东北角无法步行到达的孤立教堂，触发[Egg] Desos found（mission:combustion:egg：“有点意思，那支辐射工兵小队是怎么能够跑到那里去的？”），每名玩家获2名辐射工兵增援。',
    hook: '与“薪火相传”主题绝妙呼应：高地教堂里竟躲着四名被敌军重围隔绝、不知何时翻山越岭摸进来的苏联辐射工兵，苏联将士们调侃他们“到底是怎么摸到那座悬崖教堂去的”。',
  },
  'soviet:COOP-S10': {
    wiki_verified: true,
    wiki_notes: '摧毁地图中部的“里克酒馆”(CAMORR06 @125,103)触发[EGG]Destroy，掉落2个资金补给箱。',
    hook: '摩洛哥财源争夺战中，炮火击穿了一家名为“里克酒馆”（致敬经典电影《卡萨布兰卡》Rick\'s Café）的荒漠酒吧，从地下酒窖里炸出军阀囤积的黄金箱。',
  },
  'soviet:SRAVEN': {
    wiki_verified: true,
    wiki_notes: '第二阶段反攻莫斯科前夜（实际是反攻华盛顿DC占领区！）：1) 进入6座美国地标纪念馆(CAWASH14/15/16/17/CAWSH12/CACPTL)分别获得双份升级箱；2) 发现并清理一面遗漏的美国国旗触发[Crates] Egg - Wrong Flag（mission:sraven:flag：“这么长时间过去了，我们居然都没注意到这面旗子？好眼力啊，同志”）。',
    hook: '“斯大林顿”反抗军爆破之战中最贴合场景的彩蛋：苏美联合占领区（华盛顿DC）的林肯、杰弗逊纪念馆与国会大厦内均保留着应急战备箱；而在街头巷战中，雷泽诺夫/库可夫的一名侦察兵在残垣断壁间扯下一面遗漏两年都没换掉的旧美国星条旗，老兵们苦笑感叹“占领了这么久竟才发现这面漏网之旗”。',
  },
  'soviet:SAWAKE': {
    wiki_verified: true,
    wiki_notes: '1) 击杀地图左下角陆军无法触及的野生大象(ELEPHANT @20,150)触发[SCENERY] Magic Elephant，显示嘲讽“You monster.”（你个魔鬼，居然猎杀野生动物！），同时开全图并令所有载具自愈；2) 摧毁4座华盛顿地标建筑获各色升级箱；3) 摧毁右下角5座伦敦风格民宅(CALOND01/03)触发Pretty Houses。',
    hook: '华盛顿突围营救两位上校时，可写战乱中一头从国家动物园逃出的大象迷失在波多马克河畔沼泽（绝非故意猎杀，或改写为侦察无人机在绕飞林肯/华盛顿纪念碑和动物园外围时意外截获了全景战术地图与维修无人机信号，保留“动物园大象”的荒诞真实感）。',
  },
  'soviet:SEXIST': {
    wiki_verified: true,
    wiki_notes: '依次派步兵占领/进入地图上的4座广播/信号站([EGG]/Radio 1..4)触发[EGG]/AllStart（MISSION:EXIST36：“我们进行了全城广播，战士们的士气提高了——他们会更加拼命地战斗！”），全面提升友军战力。',
    hook: '绝佳的正面热血桥段！在逃离克隆缸魔窟的巷战里，残存红军分头抢占了城内四座地下广播中继站，向全城受困苏军播出反攻号角，瞬间让濒临绝境的部队士气爆棚！',
  },
  'soviet:SFIRE': {
    wiki_verified: true,
    wiki_notes: '用工程师修复地图中右方断桥旁的摄影车(DOLY @166,80)并开回初始起点平台，触发[OTHER]/Dolly Done，奖励2老兵+1资金箱并呼叫4批重装伞兵增援。',
    hook: '洛杉矶火线行军途中，工兵修好了一辆遗弃在好莱坞断桥边的影视摄影轨道车(Camera Dolly)，利用其便携无线电台接通了滞留在城郊的空降伞兵连队，成为意料之外的通讯中继器。',
  },
  'soviet:SNOISE': {
    wiki_verified: true,
    wiki_notes: '1) 地图右上角林区藏有1辆中立废弃的太平洋玄武战斗要塞(BFRT @155,46)，派部队靠近触发[OTHER]Easter Egg Tortoise（MISSION:sfr17：“一辆玄武战斗要塞？这一定是逃离此地的太平洋阵线部队废弃的”）并收编；2) 地图上有大量棕熊(42)、鹿(55)、老虎(6)、奶牛(5)。',
    hook: '自然嵌入“杂音”章节的林区追击战：莫拉莱斯与苏军特遣队在林海雪原中撞见一辆被溃逃的太平洋阵线部队丢弃在林间空地上的玄武战斗要塞（Battle Tortoise），接管这台移动堡垒后，正好用来抵挡暴走的天蝎组织与荒野猛兽。',
  },
  'soviet:SJUGGER': {
    wiki_verified: true,
    wiki_notes: '1) 接近重炮阵地触发[Setting]LOL!（MISSION:jugger12：“啥？你该不会认为这种火炮能把尤里的战舰送进地狱吧？”）；2) 触发极隐蔽的[Setting]Noone_Can_Find it!_3，刷出1名隐藏英雄级“半机械特种兵”(CYCOM @QE)！',
    hook: '远东决战最硬核的冷门彩蛋：在炮兵连自嘲“靠几门重炮哪能把伊利卡拉空中要塞轰进地狱”之时，一名不知何处潜伏至今的传奇“半机械特种兵”(Cyborg Commando，RA2/TS经典致敬兵种)悄然现身加入强攻，以血肉与钢铁之躯撕裂了厄普西隆滩头阵地。',
  },
  'soviet:COOP-S11': {
    wiki_verified: true,
    wiki_notes: '摧毁北方前哨（破坏者藏身处）旁一座等比例复制的复活节岛摩艾石像，触发[Random] Moai /a /b（mission:coopcyberamoai：“哇，这是一座以真实比例复制的复活节岛雕像？这个做工可真是够精美的”）及[Random] Moai rekt得装甲箱。',
    hook: '库可夫与雷泽诺夫在黑市/改造基地旁攻防时，库可夫对敌方军阀院子里那尊做工精致的等比例复活节岛摩艾石像忍不住吐槽了一句“审美真怪”，随后炮火将其震碎，竟砸出隐藏在底座里的复合装甲板。',
  },
  'soviet:SHEART': {
    wiki_verified: true,
    wiki_notes: '1) 发现地图上两座废弃前哨基地([Ob3]Find Abandoned Outpost A & B)触发CoreDestroyed音效并接管残余设施；2) 捕获/控制2名中国工程师([Ob3] Capture Engi)奖励2个资金箱。',
    hook: '深入中国腹地救援云茹心血结晶的苦战中，雷泽诺夫与库可夫分兵摸清了两座早已断电的废弃前哨基地，还及时收编了两名在断壁残垣间死守图纸的中国工程师，拼凑出继续强攻的基地班底。',
  },
  'soviet:SRED': {
    wiki_verified: true,
    wiki_notes: '1) 攻入特定区域触发[EGG]1Enter（mission:irenic4X：“女性：‘她已经不在这里了！你们这些傀儡要找的东西可不在这座城市里！’”）奖励2个资金箱；2) 侦察到角落里正乘千里马直升机准备撤离的云茹(YUNRU @32,97)与将军(PENTGENX)触发[EGG]3Spotted & 4Spotted_Leave，迅速起飞撤离！',
    hook: '极具张力的正史侧写镜头！在苏联玩家军团（当时受莫拉莱斯/分裂局势或误导逼近城市）破城之际，城市角落一架千里马运输直升机悄然升空——机舱下正是冷眼怒斥“她早就不在这儿了”并迅速护送云茹脱身的欧联/秘密接应小队，完美衔接双方时间线！',
  },
  'soviet:STHREAD': {
    wiki_verified: true,
    wiki_notes: '派单位进入特定民房(CAHSE01 @43,120)触发[OTHER]/Infiltrated，播放彩蛋音效（疑似渗透获得信息/伏笔）。',
    hook: '在穿行“惧之路”突破云茹铁幕防线时，一名工兵/侦察兵悄然摸进河畔一栋不起眼的民居(CAHSE01)截获了敌军内部巡防暗语。',
  },
  'soviet:COOP-S12': {
    wiki_verified: true,
    wiki_notes: '1) 摧毁后方峭壁墙角两处中立篝火堆(CAMSC14 @125,121 与 @144,121)触发[EGG] Left & Right，各获医疗箱与火力/装甲箱；2) 地图轨道沿线有5处[EGGS?] Train触发点刷出狂兽人(KAOS2)。',
    hook: '“沉醉”毒气战场中，雷泽诺夫与库可夫联手端掉敌军后方悬崖下的两处篝火哨位，截获抗毒医疗箱与防化装甲；铁路隧道沿线还不断冲出被迷幻毒素彻底异化的狂暴试验体。',
  },
  'soviet:SMELT': {
    wiki_verified: true,
    wiki_notes: '1) 占领右侧秘密护盾指挥中心([EGG]/Forced Shield)得资金箱；2) 占领右上角形状酷似咖啡杯的旧矿石精炼厂/矿仓触发[EGG]/Coffee Break（mission:melt47：“同志，现在可不是让你放松喝‘重制牌’咖啡的时候！我们得加紧行动！”），致敬RA1重制版，得资金箱。',
    hook: '在核熔毁倒计时与雷泽诺夫、库可夫火线支援的窒息氛围中，先遣兵冲进右上角一座形似巨型咖啡杯的旧工业储罐时，库可夫还不忘冷幽默一句“现在可不是喝咖啡歇脚的时候”，迅速清点物资奔赴反应堆。',
  },
  'soviet:SEARTH': {
    wiki_verified: true,
    wiki_notes: '1) 900秒后从尤里月球总部现身一名使用熟悉苏联语音样本的重装敌人——太空特种兵(CBRIS，即疑似被改造成生化机械体的**鲍里斯**复活彩蛋！MISSION:EARTHRISE44-50：“我们在月球通讯中截获了在数据库中有匹配记录的声音样本……分析其躯体与科技”）；2) 触发3条[OTHER]/Fake News触发[OTHER]/Fake Supreme；3) 摧毁美军月球着陆器与美国国旗触发[OTHER]/Fake Landing得火力箱。',
    hook: '全作最震撼的剧情级暗线彩蛋！月面决战中，厄普西隆基地走出一具穿着密封宇航外骨骼、手持激光武器的重装“太空特种兵”(CBRIS)，无线电竟截获了与在纽约牺牲的英雄“鲍里斯”完全匹配的声纹片段！击倒他后“分析其遗体与科技”的冰冷战报，以及顺手推倒阿波罗月球着陆器与星条旗、截获补给舱的细节，将悲壮与历史厚重感拉满。',
  },
  'soviet:SDAWN': {
    wiki_verified: true,
    wiki_notes: '1) 击杀农场旁2头特定奶牛(COW)触发1-Crates Cows得2个老兵箱；2) 派单位进驻农场建筑触发1-Crates Farm2得装甲与2资金箱；3) 摧毁特定战争工厂触发1-Crates WarFac得3升级箱；另有3辆老式猛犸(MAMU)与2辆老式自爆卡车(OTRK)。',
    hook: '非洲破晓突袭战中，天蝎组织与反抗武装在废弃农场掩护下藏匿了大批旧战争时期的猛犸坦克与自爆卡车；苏军部队控制农场后，迅速收缴了仓库里的装甲与资金储备。',
  },
  'soviet:SFATAL': {
    wiki_verified: true,
    wiki_notes: '1) 毁天灭地级超大隐藏迷你副本《斯拉夫超人历险记》([EsA] / "Slav Supermen\'s Adventure")：沃尔科夫(SVOLKOV)、雷泽诺夫(XREZNOV)、库可夫(XKRUKOV)三人进入神秘“437号区域”解谜（连线建筑、掷骰子、战车再掷、四象限占领、穿越地府与炼狱，“天堂可待”sfatal87）；2) 摧毁树后隐藏的7盏红色信号灯(CAREDL)触发[Egg]Torches奖励4个资金箱。',
    hook: '可将[Egg]Torches写为夜袭信号清理（7盏树后红色警示灯被狙击组逐一熄灭，避免暴露突击路径）；至于极度超现实的[EsA]隐藏解谜副本，则可作为战地传闻或三人组穿越黑夜雷暴隧道/地下秘密设施437区的紧凑支线意象（“渡过地府与炼狱，前方唯有黎明”），严守正史写实基调而不出现“掷骰子”等破壁字眼。',
  },
  'soviet:SARMS': {
    wiki_verified: true,
    wiki_notes: '在地图4个随机点位之一找到1名本地资深技师(CTECH)，派其修复起始点附近1辆十年前遗留的天启原型坦克(MAMU，旧译石魔像，MISSION:Stalingrad52/53：“这座基地里居然还有十多年前未投入使用的天启原型车，需要技术高超的本地技师才能重启”)。',
    hook: '最贴合正史的温情工业彩蛋！在《战火兄弟连》斯大林格勒反攻前夕，两位上校找到了一名在废墟车间坚守多年的老技师，亲手重启了一辆十年前“原型”时期封存的早期天启试验重坦，让老兵的钢铁意志再次轰鸣开赴前线。',
  },
  'soviet:SHAND': {
    wiki_verified: true,
    wiki_notes: '1) 占领两座高级雷达站夺取被偷走的佩龙旗舰([PERUN]Change to Player, shand86)；2) 修复鲍里斯雕像获3合1大礼包([OTHER]Boris Statue Repaired Reward)；3) 控制3座破损雕像(CASTAT01/02/03)召唤CATIKI07([EGG]Capture)；4) 无MCV/建造场条件下达成的超级隐藏援助([Easter]All Factor Completed)：神秘人(SAMA)乘钻地车(DRIL)现身关闭左右两只埃列什基伽勒之手(DHANDL/DHANDR)！',
    hook: '莫斯科终战“死神之手”的多重高潮素材：1) 夺回被窃的“佩龙旗舰”反向充能莫斯科城内的苏军磁能军团（全章核心高光之一）；2) 工兵在炮火间隙抢修倾颓的鲍里斯英雄雕像，振奋三军并在基座下找到守城军备；3) 传闻当主基地尽毁、绝境无援之时，曾有不知归属何方的神秘潜行者乘坐地下钻机悄然切断了空中黑手的部分链路（暗指焚风/第三方暗中观察莫斯科结局）。',
  },
  'soviet:SOVEND': {
    wiki_verified: true,
    wiki_notes: '纯过场尾声章节（无CoreDestroyed彩蛋），含莫斯科红场/鲍里斯雕像前胜利演讲、忠诚的契特卡伊(CHITZ)、雷泽诺夫(REZNOV)与库可夫(KRUKOV)对话：“叛徒终于被消灭了，但只要他的部队还在各地，这场战争就没有结束。”',
    hook: '无恶搞型彩蛋；可运用正史收束细节：莫斯科解放庆典上，人们在鲍里斯雕像前欢呼，契特卡伊忠实地守候在旁，而雷泽诺夫在喧嚣的胜利中冷静提醒——月球部队尚未归建、尤里余党仍在地球各地负隅顽抗，为第4部《焚风反抗军》及世界结局留下沉郁余韵。',
  },
};

function parseMapFull(text) {
  const { sections, sectionOrder } = parseIniSections(text);
  const basic = entriesToObj(sections.get('Basic'));
  const housesList = new Set(Object.values(entriesToObj(sections.get('Houses'))));
  const countriesList = new Set(Object.values(entriesToObj(sections.get('Countries'))));
  const variableNames = entriesToObj(sections.get('VariableNames'));

  const triggers = {};
  const triggerOrder = [];
  for (const [id, val] of sections.get('Triggers') || []) {
    const parts = val.split(',');
    const house = parts[0] ?? '';
    const linked = parts[1] ?? '<none>';
    const repeating = Number(parts[parts.length - 1] ?? '0');
    const hard = parts[parts.length - 2] === '1';
    const medium = parts[parts.length - 3] === '1';
    const easy = parts[parts.length - 4] === '1';
    const disabled = parts[parts.length - 5] === '1';
    const name = parts.slice(2, parts.length - 5).join(',');
    triggers[id] = {
      id, house,
      linked_trigger_id: linked === '<none>' ? null : linked,
      name, disabled,
      difficulty: { easy, medium, hard },
      repeating,
    };
    triggerOrder.push(id);
  }

  const events = {};
  for (const [id, val] of sections.get('Events') || []) {
    const parts = val.split(',');
    const count = parseInt(parts[0], 10) || 0;
    const items = [];
    let idx = 1;
    for (let i = 0; i < count && idx < parts.length; i++) {
      const type = parseInt(parts[idx], 10);
      const p1 = parts[idx + 1] ?? '';
      const p2 = parts[idx + 2] ?? '';
      if (p1 === '2') {
        const extra = parts[idx + 3] ?? '';
        items.push({ type, label: EVENT_LABELS[type] || `Event#${type}`, p1, p2, extra });
        idx += 4;
      } else {
        items.push({ type, label: EVENT_LABELS[type] || `Event#${type}`, p1, p2 });
        idx += 3;
      }
    }
    events[id] = items;
  }

  const actions = {};
  for (const [id, val] of sections.get('Actions') || []) {
    const parts = val.split(',');
    const count = parseInt(parts[0], 10) || 0;
    const items = [];
    for (let i = 0; i < count; i++) {
      const base = 1 + i * 8;
      if (base + 7 >= parts.length) break;
      const type = parseInt(parts[base], 10);
      const params = parts.slice(base + 1, base + 8);
      items.push({
        index: i,
        type,
        label: ACTION_LABELS[type] || `Action#${type}`,
        params,
      });
    }
    actions[id] = items;
  }

  const tags = {};
  const tagsByTrigger = new Map();
  for (const [tagId, val] of sections.get('Tags') || []) {
    const first = val.indexOf(',');
    const last = val.lastIndexOf(',');
    const persistence = first !== -1 ? Number(val.slice(0, first)) : 0;
    const triggerId = last !== -1 ? val.slice(last + 1) : '';
    const name = (first !== -1 && last > first) ? val.slice(first + 1, last) : '';
    tags[tagId] = { id: tagId, persistence, name, trigger_id: triggerId };
    if (!tagsByTrigger.has(triggerId)) tagsByTrigger.set(triggerId, []);
    tagsByTrigger.get(triggerId).push(tags[tagId]);
  }

  const taskForces = {};
  for (const [, tfId] of sections.get('TaskForces') || []) {
    const tfEntries = sections.get(tfId) || [];
    const obj = entriesToObj(tfEntries);
    const units = [];
    for (const [k, v] of tfEntries) {
      if (/^\d+$/.test(k)) {
        const [cnt, uId] = v.split(',');
        units.push({ count: Number(cnt), unit_id: (uId || '').trim() });
      }
    }
    taskForces[tfId] = { id: tfId, name: obj.Name || tfId, units };
  }

  const teamTypes = {};
  for (const [, teamId] of sections.get('TeamTypes') || []) {
    const tEntries = sections.get(teamId) || [];
    const obj = entriesToObj(tEntries);
    const tfId = obj.TaskForce || null;
    teamTypes[teamId] = {
      id: teamId,
      name: obj.Name || teamId,
      house: obj.House || null,
      taskforce_id: tfId,
      taskforce: tfId ? taskForces[tfId] || null : null,
      tag: obj.Tag || null,
      waypoint: obj.Waypoint || null,
    };
  }

  const placed = { infantry: [], units: [], aircraft: [], structures: [], celltags: [] };
  const objectsByTag = new Map();
  const addTagged = (tagId, obj) => {
    if (!tagId || tagId === 'None' || tagId === '<none>') return;
    if (!objectsByTag.has(tagId)) objectsByTag.set(tagId, []);
    objectsByTag.get(tagId).push(obj);
  };

  for (const [id, val] of sections.get('Infantry') || []) {
    const p = val.split(',');
    const item = { kind: 'infantry', id, house: p[0], unit_id: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), veterancy: Number(p[7]), tag: p[8] };
    placed.infantry.push(item);
    addTagged(item.tag, item);
  }
  for (const [id, val] of sections.get('Units') || []) {
    const p = val.split(',');
    const item = { kind: 'unit', id, house: p[0], unit_id: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), veterancy: Number(p[6]), tag: p[7] };
    placed.units.push(item);
    addTagged(item.tag, item);
  }
  for (const [id, val] of sections.get('Aircraft') || []) {
    const p = val.split(',');
    const item = { kind: 'aircraft', id, house: p[0], unit_id: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), tag: p[7] };
    placed.aircraft.push(item);
    addTagged(item.tag, item);
  }
  for (const [id, val] of sections.get('Structures') || []) {
    const p = val.split(',');
    const item = { kind: 'structure', id, house: p[0], unit_id: p[1], health: Number(p[2]), x: Number(p[3]), y: Number(p[4]), tag: p[6] };
    placed.structures.push(item);
    addTagged(item.tag, item);
  }
  for (const [coord, tagId] of sections.get('CellTags') || []) {
    const item = { kind: 'celltag', coord, tag: tagId };
    placed.celltags.push(item);
    addTagged(tagId, item);
  }

  const ruleOverrides = {};
  for (const secName of sectionOrder) {
    if (STANDARD_MAP_SECTIONS.has(secName)) continue;
    if (secName.endsWith(' House') || housesList.has(secName) || countriesList.has(secName)) continue;
    if (triggers[secName] || teamTypes[secName] || taskForces[secName]) continue;
    if (sections.get('ScriptTypes')?.some(([k]) => k === secName)) continue;
    if (/^\d{8}$/.test(secName)) continue;
    ruleOverrides[secName] = entriesToObj(sections.get(secName));
  }

  return {
    basic, variableNames, triggers, triggerOrder, events, actions,
    tags, tagsByTrigger, taskForces, teamTypes, placed, objectsByTag, ruleOverrides,
  };
}

function discoverChapters() {
  const list = [];
  for (const [faction, dir] of [['allied', 'chapters/01_allied'], ['soviet', 'chapters/02_soviet']]) {
    const files = fs.readdirSync(path.join(PROJECT_ROOT, dir)).filter((f) => f.endsWith('.md')).sort();
    for (const f of files) {
      const m = f.match(/^(\d+)_(.+)\.md$/);
      const chapterNum = Number(m[1]);
      const missionId = m[2];
      const missionMeta = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'missions', `${missionId}.json`), 'utf8'));
      const mapRaw = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'maps_raw', faction, `${missionId}.json`), 'utf8'));
      const arsenal = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'mission_arsenals', faction, `${missionId}.json`), 'utf8'));
      list.push({
        faction,
        chapter_number: chapterNum,
        chapter_code: m[1],
        chapter_file: `${dir}/${f}`,
        mission_id: missionId,
        mission_code: missionMeta.mission_code,
        category: missionMeta.category,
        title_en: missionMeta.title_en,
        title_zh: missionMeta.title_zh,
        location_en: missionMeta.location_en,
        location_zh: missionMeta.location_zh,
        date_or_phase: missionMeta.date_or_phase,
        scenario: mapRaw.scenario || mapRaw.map_file,
        resolved_from: mapRaw.resolved_from || mapRaw.source,
        missionMeta,
        mapRaw,
        arsenal,
      });
    }
  }
  return list;
}

function scanChapter(ch, readFromMix, csf, unitLookup) {
  let mapText = null;
  if (ch.resolved_from.endsWith('.mix')) {
    const res = readFromMix(ch.scenario);
    if (!res) throw new Error(`Missing ${ch.scenario} in MIX archives`);
    mapText = res.text;
  } else {
    mapText = fs.readFileSync(path.join(GAME_DIR, ch.resolved_from), 'utf8');
  }

  const parsed = parseMapFull(mapText);
  const knownTextKeys = new Set((ch.missionMeta.in_mission_texts || []).map((t) => t.csf_key));

  const enabledBy = new Map();
  const enables = new Map();
  for (const tid of parsed.triggerOrder) {
    for (const act of parsed.actions[tid] || []) {
      if (act.type === 53) {
        const target = act.params[1];
        if (!enabledBy.has(target)) enabledBy.set(target, []);
        enabledBy.get(target).push(tid);
        if (!enables.has(tid)) enables.set(tid, []);
        enables.get(tid).push(target);
      }
    }
  }

  const eggTriggers = [];
  const crateTriggers = [];
  const unusualCsf = [];

  for (const tid of parsed.triggerOrder) {
    const trig = parsed.triggers[tid];
    const evs = parsed.events[tid] || [];
    const acts = parsed.actions[tid] || [];
    const attachedTags = parsed.tagsByTrigger.get(tid) || [];
    const attachedObjects = [];
    for (const tg of attachedTags) {
      for (const obj of parsed.objectsByTag.get(tg.id) || []) attachedObjects.push(obj);
    }

    const signals = [];
    const sounds = [];
    const crates = [];
    const csfTexts = [];
    const spawnedTeams = [];
    const extraActions = [];

    for (const act of acts) {
      if (act.type === 19) {
        sounds.push(act.params[1]);
        if (/CoreDestroyed/i.test(act.params[1])) signals.push('audio:CoreDestroyed');
        else if (/^Cheer$/i.test(act.params[1]) || /MadCow/i.test(act.params[1])) signals.push(`audio:${act.params[1]}`);
      }
      if (act.type === 108) {
        const ctype = act.params[1];
        crates.push({ type: ctype, label: CRATE_TYPES[ctype] || `Crate#${ctype}`, waypoint: act.params[6] });
      }
      if (act.type === 11 || act.type === 103) {
        const key = act.params[1];
        csfTexts.push({
          action_type: act.type,
          csf_key: key,
          en: csf.en(key),
          zh: csf.zh(key),
          in_mission_texts: knownTextKeys.has(key),
        });
        if (!knownTextKeys.has(key) && key && !/NOSTR/i.test(key)) signals.push(`unlisted_csf:${key}`);
      }
      if ([4, 5, 7, 80, 107].includes(act.type)) {
        const teamId = act.params[1];
        const team = parsed.teamTypes[teamId];
        spawnedTeams.push({
          action_type: act.type,
          action_label: act.label,
          team_id: teamId,
          team_name: team?.name || null,
          house: team?.house || null,
          waypoint: act.params[6] || team?.waypoint || null,
          units: team?.taskforce?.units || [],
        });
      }
      if ([14, 17, 18, 24, 25, 56, 63, 113, 125, 139].includes(act.type)) {
        extraActions.push({ type: act.type, label: act.label, params: act.params });
      }
    }

    const isDifficultyCrateOnly = /^\[(EASY|MEDIUM|NORMAL|EM|Easy|Medium|DIFF)/i.test(trig.name) && !signals.some((s) => s.startsWith('audio:'));
    if (EGG_TRIGGER_NAME_RE.test(trig.name) && !OTHER_NOISE_RE.test(trig.name)) {
      signals.push('name_match');
    } else if (/^\[OTHER\]/i.test(trig.name) && !OTHER_NOISE_RE.test(trig.name) && (crates.length > 0 || sounds.some((s) => /CoreDestroyed|Cheer/i.test(s)) || csfTexts.length > 0 || spawnedTeams.length > 0)) {
      signals.push('other_tag');
    }

    if (crates.length > 0) {
      crateTriggers.push({
        trigger_id: tid,
        trigger_name: trig.name,
        is_difficulty_compensation: isDifficultyCrateOnly,
        crates,
        has_core_destroyed: signals.includes('audio:CoreDestroyed'),
      });
      if (!isDifficultyCrateOnly && (signals.includes('audio:CoreDestroyed') || !/\[BRIEF\]/i.test(trig.name))) {
        signals.push('bonus_crate');
      }
    }

    if (csfTexts.some((c) => !c.in_mission_texts)) {
      unusualCsf.push({ trigger_id: tid, trigger_name: trig.name, texts: csfTexts.filter((c) => !c.in_mission_texts) });
    }

    const isActionableEgg =
      signals.includes('audio:CoreDestroyed') ||
      signals.includes('name_match') ||
      signals.includes('other_tag') ||
      signals.includes('bonus_crate') ||
      signals.some((s) => s.startsWith('unlisted_csf:'));

    if (isActionableEgg && !/TIMEFREEZE.*(Lighting|Detect|Music|Process|Kill|Stop|Charge)|Recalculate/i.test(trig.name)) {
      eggTriggers.push({
        trigger_id: tid,
        trigger_name: trig.name,
        house: trig.house,
        disabled_initially: trig.disabled,
        difficulty: trig.difficulty,
        signals,
        events: evs,
        sounds,
        crates,
        csf_texts: csfTexts,
        spawned_teams: spawnedTeams,
        extra_actions: extraActions,
        attached_objects: attachedObjects.slice(0, 25),
        attached_objects_total: attachedObjects.length,
        enabled_by: (enabledBy.get(tid) || []).map((id) => ({ id, name: parsed.triggers[id]?.name || null })),
        enables: (enables.get(tid) || []).map((id) => ({ id, name: parsed.triggers[id]?.name || null })),
      });
    }
  }

  // Cameo / animal / VIP / secret units placed directly on map
  const cameoPlacedSummary = new Map();
  for (const list of [parsed.placed.infantry, parsed.placed.units, parsed.placed.aircraft, parsed.placed.structures]) {
    for (const obj of list) {
      const uid = (obj.unit_id || '').toUpperCase();
      const isSpecialId = SPECIAL_UNIT_IDS.has(uid);
      const isSpecialTech = SPECIAL_TECH_STRUCTURES.has(uid) && (/Neutral|Special/i.test(obj.house) || (obj.tag && obj.tag !== 'None'));
      if (!isSpecialId && !isSpecialTech) continue;
      // Exclude pure decorative scenery spam (mailboxes/dumpsters/pipes/barrels) unless tagged to an egg trigger
      const isGenericProp = /^CAMISC0[1-6]$|^CAEUR[12]$/.test(uid) && (!obj.tag || obj.tag === 'None');
      if (isGenericProp) continue;
      const tagObj = obj.tag && obj.tag !== 'None' ? parsed.tags[obj.tag] : null;
      const ruleInfo = unitLookup.get(uid);
      const key = `${obj.kind}:${obj.house}:${uid}:${tagObj?.trigger_id || ''}`;
      if (!cameoPlacedSummary.has(key)) {
        cameoPlacedSummary.set(key, {
          kind: obj.kind,
          house: obj.house,
          unit_id: uid,
          name_en: ruleInfo?.nameEn || parsed.ruleOverrides[uid]?.Name || null,
          name_zh: ruleInfo?.nameZh || null,
          count: 0,
          sample_coords: [],
          tag_id: obj.tag && obj.tag !== 'None' ? obj.tag : null,
          trigger_id: tagObj?.trigger_id || null,
          trigger_name: tagObj?.trigger_id ? parsed.triggers[tagObj.trigger_id]?.name || null : null,
        });
      }
      const entry = cameoPlacedSummary.get(key);
      entry.count++;
      if (entry.sample_coords.length < 4) entry.sample_coords.push([obj.x, obj.y]);
    }
  }

  const overrideKeys = Object.keys(parsed.ruleOverrides);
  const notableOverrides = {};
  for (const k of overrideKeys) {
    if (SPECIAL_UNIT_IDS.has(k.toUpperCase()) || SPECIAL_TECH_STRUCTURES.has(k.toUpperCase()) ||
        /crate|cow|sheep|monkey|josh|dummy|egg|roller|cream|boris|reznov|krukov|tany|yuri|volkov|chitz|morales|dolly|camel|elephant|tortoise|ship|stat|kane|flag|perun|mamu|madu|cbris|sama|east/i.test(k + ' ' + JSON.stringify(parsed.ruleOverrides[k]))) {
      notableOverrides[k] = parsed.ruleOverrides[k];
    }
  }

  const curationKey = `${ch.faction}:${ch.mission_id}`;
  const curated = CURATED_CURATION[curationKey] || { wiki_verified: false, wiki_notes: null, hook: null };

  // Prioritize primary easter eggs (CoreDestroyed triggers + explicit Egg/Secret/Cameo triggers)
  const primaryEggs = eggTriggers.filter((t) =>
    t.signals.includes('audio:CoreDestroyed') ||
    /\[EGG|\[Egg|\[EASTER|\[Easter|\[FUN\]|\[OTHER\]|\[SURVIVORS\]|\[BORIS\]|\[PERUN\]|\[SCENERY\]|\[YZone_Easter\]|\[EsA|\[Monkey\]|\[PEOPLE\]|\[Setting\](LOL|Noone)|3-Mammoth|1-Secret US|1-Stranded|1-0\.1Carrier|Happy Birthday|Free Grizzlies|Ghost Person|Crates Secret|Player wants an egg|No Cars|Secret Goodie|Garrison Macrosoft|Unknown Building|Siegfried Sacrifice|Loyal Chitzkoi|Switch To Boris/i.test(t.trigger_name)
  );

  return {
    faction: ch.faction,
    chapter_number: ch.chapter_number,
    chapter_code: ch.chapter_code,
    chapter_file: ch.chapter_file,
    mission_id: ch.mission_id,
    mission_code: ch.mission_code,
    category: ch.category,
    title_en: ch.title_en,
    title_zh: ch.title_zh,
    location_en: ch.location_en,
    location_zh: ch.location_zh,
    date_or_phase: ch.date_or_phase,
    scenario: ch.scenario,
    resolved_from: ch.resolved_from,
    basic_name: parsed.basic.Name || null,
    stats: {
      triggers_total: parsed.triggerOrder.length,
      primary_egg_triggers: primaryEggs.length,
      all_flagged_triggers: eggTriggers.length,
      core_destroyed_count: eggTriggers.filter((t) => t.signals.includes('audio:CoreDestroyed')).length,
      bonus_crate_triggers: crateTriggers.filter((c) => !c.is_difficulty_compensation).length,
      unusual_csf_count: unusualCsf.length,
      cameo_placed_groups: cameoPlacedSummary.size,
      rule_overrides_total: overrideKeys.length,
      notable_rule_overrides: Object.keys(notableOverrides).length,
    },
    wiki_verified: curated.wiki_verified,
    wiki_notes: curated.wiki_notes,
    canon_safe_literary_hook: curated.hook,
    primary_eggs: primaryEggs,
    other_flagged_triggers: eggTriggers.filter((t) => !primaryEggs.includes(t)),
    crate_triggers: crateTriggers,
    cameo_and_special_placed: [...cameoPlacedSummary.values()],
    notable_rule_overrides: notableOverrides,
    all_rule_override_keys: overrideKeys,
  };
}

function renderMarkdown(doc) {
  const lines = [];
  lines.push('# Mental Omega 3.3.6 同盟国与苏联战役全86章彩蛋与隐藏触发器总览');
  lines.push('');
  lines.push(`> 生成时间：${doc.summary.generated_at}  `);
  lines.push(`> 数据来源：\`D:\\Mental Omega\\expandmo95..99.mix\`、\`MapsMO\\Cooperative\\*.map\`、\`sources/maps_raw/{allied,soviet}/*.json\`、\`sources/missions/*.json\`、\`sources/mission_arsenals/{allied,soviet}/*.json\`、\`sources/csf/*.json\` 及 \`moapyr.fandom.com\` 官方维基交叉核验。`);
  lines.push('');
  lines.push('## 全局统计摘要');
  lines.push('');
  lines.push(`- 覆盖章节总数：**${doc.summary.total_chapters}**（盟军 **${doc.summary.allied_chapters}** 章 + 苏联 **${doc.summary.soviet_chapters}** 章）`);
  lines.push(`- 含官方 \`CoreDestroyed\` 彩蛋音效的章节：**${doc.summary.chapters_with_core_destroyed}** / 86（另 \`SARMS\` 含无音效“天启原型车(MAMU)”隐藏支线，\`ALLEND\`/\`SOVEND\` 为结局过场）`);
  lines.push(`- 累计 \`CoreDestroyed\` 彩蛋触发点：**${doc.summary.total_core_destroyed}** 处`);
  lines.push(`- 维基交叉核验章节数：**${doc.summary.wiki_verified_chapters}** / 86`);
  lines.push('');
  lines.push('> **小说化使用原则（Canon-Safe）**：所有彩蛋均须服务于战场质感、人物性格或冷幽默调剂，**绝不改变既定正史胜负、角色生死（如鲍里斯之死、西格弗里德留守、卡维利退休等）与战争走向**。破坏性/极度超现实恶搞彩蛋（如JOJO压路机、动物园献祭召唤暴龙、SLA超人解谜副本）建议采用**克制写意/侧写隐喻/战地传闻**方式融入。');
  lines.push('');

  for (const [factionKey, heading] of [['allied', '一、同盟国联军篇（Allied Nations — 43章）'], ['soviet', '二、苏维埃联盟篇（Soviet Union — 43章）']]) {
    lines.push(`## ${heading}`);
    lines.push('');
    const list = doc.chapters.filter((c) => c.faction === factionKey);
    for (const ch of list) {
      lines.push(`### ${ch.chapter_code}. ${ch.mission_id} — ${ch.title_zh}（${ch.title_en}）`);
      lines.push(`- **章节文件**：\`${ch.chapter_file}\` | **分类**：\`${ch.category}\` | **地图**：\`${ch.scenario}\`（\`${ch.resolved_from}\`）`);
      lines.push(`- **统计**：触发器 ${ch.stats.triggers_total} 个 | 主彩蛋触发器 ${ch.stats.primary_egg_triggers} 个（\`CoreDestroyed\` ×${ch.stats.core_destroyed_count}）| 维基核验：${ch.wiki_verified ? '✅ 已核验' : '⚠️ 过场/无Wiki条目'}`);
      if (ch.wiki_notes) {
        lines.push(`- **维基与机制交叉核验**：${ch.wiki_notes}`);
      }
      if (ch.primary_eggs.length > 0) {
        lines.push('- **地图编辑器精确触发点**：');
        for (const t of ch.primary_eggs.slice(0, 20)) {
          const bits = [];
          if (t.signals.includes('audio:CoreDestroyed')) bits.push('`[CoreDestroyed]`');
          if (t.events.length) {
            bits.push(`条件: ${t.events.map((e) => `${e.label}(${e.p1},${e.p2}${e.extra ? ',' + e.extra : ''})`).join(' + ')}`);
          }
          if (t.crates.length) bits.push(`箱子: ${t.crates.map((c) => `${c.label}@${c.waypoint}`).join(', ')}`);
          if (t.spawned_teams.length) {
            bits.push(`部队: ${t.spawned_teams.map((s) => `${s.team_name}[${s.units.map((u) => `${u.count}x${u.unit_id}`).join(',')}]`).join('; ')}`);
          }
          const nonCells = t.attached_objects.filter((o) => o.kind !== 'celltag');
          if (nonCells.length) {
            bits.push(`关联对象: ${nonCells.slice(0, 5).map((o) => `${o.unit_id}(${o.house}@${o.x},${o.y})`).join(', ')}`);
          }
          lines.push(`  - \`[${t.trigger_id}]\` **${t.trigger_name}** — ${bits.join('；')}`);
          for (const c of t.csf_texts) {
            lines.push(`    - CSF \`${c.csf_key}\`：EN "${c.en || ''}" / ZH "${c.zh || ''}"`);
          }
        }
        if (ch.primary_eggs.length > 20) {
          lines.push(`  - *（其余 ${ch.primary_eggs.length - 20} 条关联子触发器详见 \`allied_soviet_eggs.json\`）*`);
        }
      }
      const interestingCameos = ch.cameo_and_special_placed.filter((p) =>
        /^(COW|JOSH|DNOA|DNOB|PIG|SEL|BISON|DEER|SHEEP|ALL|POLARB|CAML|ELEPHANT|GBEAR|TIGER|REZNOV|KRUKOV|BORIS|TANY|YURIX|VOLKOV|CHITZ|MORALES|YUNRU|SIEG|ARMR|ASSN|CARV|EINS|PRES|ARND|STLN|CLNT|CBRIS|CYCOM|MUMY|CREAM|RDROLLER|ROLLER|DOLY|CRUISE|FBOAT|MAMU|MADU|OTRK|PERUN|SAMA|CATIME02|CAWASH14|CAWASH15|CAWASH16|CAWASH17|CAWSH12|CACPTL|CASEAT02|CAORAN|CATIKI01|CATIKI07|CADRAG04|CAMORR06)$/i.test(p.unit_id) ||
        p.trigger_id
      );
      if (interestingCameos.length > 0) {
        lines.push(`- **特殊配置/客串单位与地标**：${interestingCameos.slice(0, 12).map((p) => `\`${p.unit_id}\`(${p.name_zh || p.name_en || p.kind}, ${p.house}, ×${p.count}${p.trigger_name ? ', 绑定:' + p.trigger_name : ''})`).join('；')}`);
      }
      if (Object.keys(ch.notable_rule_overrides).length > 0) {
        lines.push(`- **局部规则覆写（Notable Overrides）**：\`${Object.keys(ch.notable_rule_overrides).slice(0, 15).join('`, `')}\`${Object.keys(ch.notable_rule_overrides).length > 15 ? ' 等' : ''}`);
      }
      if (ch.canon_safe_literary_hook) {
        lines.push(`- **小说可用文学化切入点（Canon-Safe Hook）**：${ch.canon_safe_literary_hook}`);
      }
      lines.push('');
    }
  }

  return lines.join('\n');
}

function main() {
  const args = new Set(process.argv.slice(2));
  const rawOnly = args.has('--raw-only');

  const csf = loadCsfLookup();
  const rulesData = JSON.parse(fs.readFileSync(path.join(PROJECT_ROOT, 'sources', 'lore', 'raw_rules_units.json'), 'utf8'));
  const unitLookup = new Map();
  for (const cat of ['infantry', 'vehicles', 'aircraft', 'buildings']) {
    for (const u of rulesData.catalog[cat] || []) {
      unitLookup.set(u.id.toUpperCase(), u);
    }
  }

  const mixes = MIX_PRECEDENCE.map((n) => openMixArchive(path.join(GAME_DIR, n)));
  const readFromMix = (filename) => {
    for (const mx of mixes) {
      const buf = mx.read(filename);
      if (buf) return { source: mx.name, text: buf.toString('utf8') };
    }
    return null;
  };

  try {
    const chapters = discoverChapters();
    const results = chapters.map((ch) => scanChapter(ch, readFromMix, csf, unitLookup));

    const summary = {
      generated_at: new Date().toISOString(),
      total_chapters: results.length,
      allied_chapters: results.filter((r) => r.faction === 'allied').length,
      soviet_chapters: results.filter((r) => r.faction === 'soviet').length,
      chapters_with_core_destroyed: results.filter((r) => r.stats.core_destroyed_count > 0).length,
      total_primary_egg_triggers: results.reduce((s, r) => s + r.stats.primary_egg_triggers, 0),
      total_core_destroyed: results.reduce((s, r) => s + r.stats.core_destroyed_count, 0),
      wiki_verified_chapters: results.filter((r) => r.wiki_verified).length,
    };

    const outputPayload = { summary, chapters: results };

    if (rawOnly) {
      const outPath = process.argv[3] || path.join(PROJECT_ROOT, 'raw_eggs_tmp.json');
      fs.writeFileSync(outPath, JSON.stringify(outputPayload, null, 2), 'utf8');
      console.log(JSON.stringify(summary, null, 2));
      return;
    }

    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(OUT_JSON, JSON.stringify(outputPayload, null, 2), 'utf8');
    fs.writeFileSync(OUT_MD, renderMarkdown(outputPayload), 'utf8');
    console.log('Wrote:', OUT_JSON);
    console.log('Wrote:', OUT_MD);
    console.log(JSON.stringify(summary, null, 2));
  } finally {
    for (const mx of mixes) mx.close();
  }
}

main();
