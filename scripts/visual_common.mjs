export const GAG_UNIT_IDS = new Set([
  'ARND', 'CLNT', 'STLN', 'DNOA', 'DNOB', 'TREX',
  'GBEAR', 'POLAR', 'COW', 'MONKEY', 'CHIMP', 'APE',
  'CAMEL', 'ALLIGATOR', 'ELEPHANT', 'CDOG', 'WEST', 'RAMBO',
  'BUS', 'TAXI', 'LIMO', 'ICECREAM',
]);

export function isGagUnit(uid) {
  const id = String(uid || '').trim().toUpperCase();
  return GAG_UNIT_IDS.has(id) || /^CIV/i.test(id);
}

export const UNIT_SIDE_OVERRIDES = {
  // Allied campaign / multi-owner / un-tagged units
  AMCV: 'Allied',
  GARADR: 'Allied',
  LCRF: 'Allied',
  ADOG: 'Allied',
  EINS: 'Allied',
  PRES: 'Allied',
  CARV: 'Allied',
  PENTGENX: 'Allied',
  SSRV: 'Allied',
  AMWC: 'Allied',
  STARDUSTB: 'Allied',
  AHVYBOT: 'Allied',
  AHVYBOT2: 'Allied',
  MGG: 'Allied',
  SHINBOT: 'Allied',
  SPYP: 'Allied',
  PANTHER: 'Allied',
  CHRP: 'Allied',
  LIONH: 'Allied',
  MECHA: 'Allied',
  HARB: 'Allied',
  GAENGN: 'Allied',
  CABATT: 'Allied',
  HEPH: 'Allied',
  WIDOW: 'Allied',
  WIDOWA: 'Allied',
  // Soviet campaign / multi-owner / un-tagged units
  SAPC: 'Soviet',
  DOG: 'Soviet',
  BIKE: 'Soviet',
  TERROR: 'Soviet',
  NAPSYB: 'Soviet',
  ICBM: 'Soviet',
  MAMM: 'Soviet',
  VLADIMIRX: 'Soviet',
  FLATA: 'Soviet',
  RMNV: 'Soviet',
  ARTY: 'Soviet',
  RANGER: 'Soviet',
  V2: 'Soviet',
  KRUKOV: 'Soviet',
  REZNOV: 'Soviet',
  CYCOM: 'Soviet',
  IDRAG: 'Soviet',
  MADU: 'Soviet',
  BPLN: 'Soviet',
  CYBO: 'Soviet',
  GRAV: 'Soviet',
  LUNR: 'Soviet',
  NAICUR: 'Soviet',
  DHANDL: 'Soviet',
  PERUN: 'Soviet',
  GRUMBLE: 'Soviet',
  MIGSPY: 'Soviet',
  KSNK: 'Soviet',
  LONGBO: 'Soviet',
  MAMU: 'Soviet',
  SDRN: 'Soviet',
  BLACKGEN: 'Soviet',
  // Epsilon campaign / multi-owner / un-tagged units
  YURI: 'Epsilon',
  YURIPR: 'Epsilon',
  YURIX: 'Epsilon',
  ASSN: 'Epsilon',
  MOTHRA: 'Epsilon',
  CBRIS: 'Epsilon',
  HIJACKER: 'Epsilon',
  LIBRC: 'Epsilon',
  YHVR: 'Epsilon',
  YATUNL: 'Epsilon',
  PROS: 'Epsilon',
  MODEV: 'Epsilon',
  SALA: 'Epsilon',
  SAVG: 'Epsilon',
  CAOS: 'Epsilon',
  ESDR: 'Epsilon',
  RHAD: 'Epsilon',
  SLAV: 'Epsilon',
  YAPLN: 'Epsilon',
  SEIZER: 'Epsilon',
  SYCKLE: 'Epsilon',
  TRACTOR: 'Epsilon',
  DYBTR: 'Epsilon',
  // Foehn campaign / multi-owner / un-tagged units
  DUPL: 'Foehn',
  DEVI: 'Foehn',
  KINGS: 'Foehn',
  RAIL: 'Foehn',
  CAFUSI: 'Foehn',
  IRONWING: 'Foehn',
  // Neutral / Landmark structures
  CAEAST02: 'Neutral',
  CAPOWR2: 'Neutral',
  CALAB: 'Neutral',
  CAPARS01: 'Neutral',
  CASPAC: 'Neutral',
  CACITY05: 'Neutral',
  CAMONA: 'Neutral',
  CARUS02G: 'Neutral',
};

const AI_SIDE_MAP = {
  '0': 'Allied',
  '1': 'Soviet',
  '2': 'Epsilon',
  '3': 'Foehn',
  '4': 'Neutral',
};

export function resolveUnitSide(uid, uDebut = null, gt = null, defaultSide = 'Neutral', rulesIniSec = null) {
  const id = String(uid || '').trim().toUpperCase();
  if (UNIT_SIDE_OVERRIDES[id]) return UNIT_SIDE_OVERRIDES[id];

  const aiSide = rulesIniSec?.get?.('AIBasePlanningSide');
  if (aiSide !== undefined && AI_SIDE_MAP[String(aiSide).trim()]) {
    return AI_SIDE_MAP[String(aiSide).trim()];
  }

  const prereq = rulesIniSec?.get?.('Prerequisite') || '';
  if (/\b(?:GACNST|GAPILE|GAWEAP|GAAIRC|GAYARD|ALLWEAP|GATECH)\b/i.test(prereq)) return 'Allied';
  if (/\b(?:NACNST|NAHAND|SOVWEAP|NAYARD|NARADR|NATECHR)\b/i.test(prereq)) return 'Soviet';
  if (/\b(?:YACNST|YABRCK|YATECH|YAYARD|YAPSIS)\b/i.test(prereq)) return 'Epsilon';
  if (/\b(?:FACNST|FABARR|FOETECH|FACYBR)\b/i.test(prereq)) return 'Foehn';

  if (/^CA/i.test(id)) return 'Neutral';
  if (/^GA/i.test(id)) return 'Allied';
  if (/^NA/i.test(id)) return 'Soviet';
  if (/^YA/i.test(id)) return 'Epsilon';
  if (/^FA/i.test(id)) return 'Foehn';

  const rawSide = uDebut?.side ?? gt?.side;
  const arr = Array.isArray(rawSide) ? rawSide : rawSide ? [rawSide] : [];
  const nonNeutral = arr.filter(s => s && !/Neutral|Civilian/i.test(s));
  if (nonNeutral.length === 1) return nonNeutral[0];
  if (nonNeutral.includes(defaultSide)) return defaultSide;
  return nonNeutral[0] || arr[0] || defaultSide;
}

const SUPERWEAPON_ZH = {
  AmericanParaDropSpecial: '美国伞兵空降',
  BlasticadeSpecial: '冲击屏障',
  ChronoSphereSpecial: '超时空传送仪',
  ChronoliftSpecial: '超时空空运',
  CraneSpecial: '工程维修吊臂',
  CryomineSpawn: '极寒冰雷部署',
  CryoshotSpecial: '极寒射线炮击',
  EMPMineSpawn: '电磁脉冲雷部署',
  EMPulsSpecial: '电磁脉冲冲击',
  FakeChemplugSpawn: '化学毒雾诱饵',
  FakeDominatorSpecial: '伪装心灵支配仪',
  ForceShieldSpecial: '力场护盾',
  GearChangeSpecial: '战术模式切换',
  GenomineSpawn: '基因地雷部署',
  GreatTempestSpecial: '大风暴召唤',
  InstantShelterSpecial: '应急掩体空降',
  IronCurtainSpecial: '铁幕装置',
  IronGuardSpecial: '钢铁守卫护盾',
  KineticBarrierSpecial: '动能护盾屏障',
  LibraCloneSpecial: '天秤克隆增援',
  LightningStormSpecial: '闪电风暴',
  MaintenanceSpecial: '战地抢修',
  MercurySpecial: '墨丘利卫星打击',
  MotorAmbushSpecial: '摩托化伏击群',
  NavalMineSpecial: '海域布雷',
  NuclearPathSpecial: '辐射通道清理',
  NukeSpecial: '战术核弹发射',
  OldIronCurtainSpecial: '早期型铁幕装置',
  ParaDropSpecial: '战术伞兵空降',
  PsychicDominatorSpecial: '心灵支配仪',
  RageInductorSpecial: '狂暴激发器',
  RavenSpecial: '侦察乌鸦投放',
  RegenDrugsSpecial: '生化再生药剂',
  ReinfoPadSpecial: '空降增援投送',
  RepairDroneSpecial: '维修无人机支援',
  RisenMonolithSpecial: '暗影方尖碑升起',
  SonarPulseSpecial: '声呐脉冲侦测',
  SpyPlaneSpecial: '高空侦察机',
  SpySatSpecial: '间谍卫星扫描',
  TankDropSpecial: '空降装甲支援',
  TechMissileSpecial: '科技战术导弹',
  TickTrapSpawn: '潜伏感应地雷',
  ToxicStrikeSpecial: '生化毒气空袭',
  ZephyrBeaconSpecial: '西风信标指引',
};

export function translateSuperweaponZh(sw) {
  if (!sw) return '';
  return SUPERWEAPON_ZH[sw] || '战区战略支援系统';
}

const LOCOMOTOR_ZH = {
  'Aircraft/Helicopter': '固定翼 / 旋翼航空器',
  Amphibious: '水陆两栖底盘',
  Foot: '步兵徒步',
  Hover: '全地形气垫悬浮',
  Jumpjet: '喷气飞行推进',
  Naval: '海上舰艇',
  Structure: '固定建筑设施',
  'Tracked/Crusher': '履带重装底盘',
  Wheeled: '轮式高速底盘',
};

export function translateLocomotorZh(loco) {
  if (!loco) return '战术机动底盘';
  return LOCOMOTOR_ZH[loco] || '战术机动底盘';
}

const ARMOR_EXACT_ZH = {
  addon: '建筑扩展组件甲',
  animal: '军用犬类护甲',
  animal_b: '强化兽类护甲',
  apoc: '天启重型复合甲',
  arch: '执政官重型甲',
  armory: '重型军械库结构',
  armory_2: '强化军械库结构',
  armory_b: '防爆军械库结构',
  arso: '纵火工兵防热甲',
  athena: '雅典娜卫星车甲',
  bfg: '超重型战列护甲',
  bfrt: '玄武要塞重甲',
  bggy: '轻型侦察车甲',
  bike: '高速摩托轻甲',
  blzz: '暴风雪复合重甲',
  boid: '机械造物复合甲',
  boidf: '机械造物强化甲',
  bridge: '桥梁钢构',
  brute: '狂兽人厚皮甲',
  c_hero: '英雄级重装防护',
  c_hero2: '特级英雄防护甲',
  camo: '伪装机动轻甲',
  car: '轻型轮式车甲',
  charon: '卡戎气垫护甲',
  chro: '超时空特种甲',
  cmin: '重型采矿车甲',
  cntr: '百夫长攻城重甲',
  concrete: '钢筋混凝土结构',
  concrete_b: '加厚钢筋混凝土',
  conf: '迷幻网格装甲',
  cyborg: '半机械合金甲',
  defense: '标准防御工事甲',
  defense_b: '强化防御工事甲',
  deso: '辐射防护重甲',
  drig: '重型钻井结构',
  dril: '钻地装甲壳',
  dune: '沙丘骑兵轻甲',
  empr: '女娲重炮复合甲',
  engi: '工程兵轻型护甲',
  erad: '根除者重型防化甲',
  eureka: '优莱卡神经防护甲',
  fact: '工业厂房复合甲',
  fire: '喷火防护重甲',
  flak: '防空步兵护甲',
  flak_t1: '一线步兵防弹甲',
  ftur: '炮塔防御重甲',
  fury: '狂怒无人机甲',
  fusi: '震波平衡设施甲',
  garrison_a: '野战掩体甲',
  garrison_b: '加固混凝土碉堡甲',
  garrison_b2: '特级加固碉堡甲',
  garrison_c: '重型要塞掩体甲',
  gate: '装甲闸门',
  gcarr: '重型导弹发射车甲',
  gharial: '巨鳄重型两栖甲',
  grid: '立场网格护甲',
  grum: '轰鸣防空车甲',
  grumble: '轰鸣导弹车甲',
  harvester: '重型矿车装甲',
  heavy: '重型主战装甲',
  hyper: '超能特种甲',
  indp: '重工业厂房甲',
  ivan: '防爆突击护甲',
  kaos: '生化甲壳',
  kfall: '空降特战护甲',
  killself: '自爆载体轻甲',
  krukov: '将军级重装护甲',
  libra: '天秤念力护盾甲',
  librc: '复制体念力护甲',
  light: '轻型装甲',
  lrod: '引雷塔结构甲',
  madm: 'M.A.D.震荡装甲',
  madt: 'M.A.D.坦克重甲',
  magnet: '磁控复合甲',
  mantis: '螳螂突击轻甲',
  mara: '掠夺者坦克甲',
  mcv: '机动建设车超重甲',
  medic: '战地救护轻甲',
  medium: '中型主战装甲',
  mega: '超巨型要塞装甲',
  mind: '心灵主宰复合甲',
  misc: '附属设施结构',
  moral: '士气激励核心甲',
  mort: '迫击掩体甲',
  mproj: '力场投射器甲',
  ncoat: '纳米涂层护甲',
  nmin: '水雷壳体',
  nuclear: '核能防护重甲',
  orcinx: '半机械重装甲',
  oxid: '氧化抗蚀装甲',
  passif: '通用民用结构',
  passif_b: '加固民用建筑',
  phal: '方阵重型护甲',
  phnt: '幻影隐身复合甲',
  plate: '单兵胸甲',
  power: '能源设施防护甲',
  prison: '机动监狱重甲',
  prome: '乳齿象超重装甲',
  racc: '浣熊干扰车甲',
  rahn: '拉恩幽能防护甲',
  ramw: '重装工程车甲',
  refinery: '精炼厂防爆结构',
  repu: '斥力护盾甲',
  riot: '防暴重盾甲',
  risen: '方尖碑石质甲',
  roach: '蛮牛重型主战甲',
  roadr: '高速突击轻甲',
  rock: '高强度岩石堡垒',
  scav: '清道夫复合甲',
  sdrn: '维修无人机轻甲',
  seitaad: '沙蟹重型甲',
  ship: '海军舰体装甲',
  shipyard: '船坞防浪重甲',
  shk: '磁暴绝缘重甲',
  sib_ali: '阿莉兹机动护甲',
  sib_fin: '菲因特战护甲',
  sieg: '攻城重型防护',
  slav: '劳工轻甲',
  sodar: '声呐探测结构',
  special: '特殊剧情结构',
  special_2: '强化剧情结构',
  splat: '飞溅抗性甲',
  stalker: '梦魇隐形护甲',
  steel: '重型装甲钢板',
  steel_b: '特级加厚钢板',
  super1: '战略超武设施甲',
  super1b: '强化超武设施甲',
  super2: '终极超武核心甲',
  supr: '反转士抗性甲',
  sweeper: '扫雷工程车甲',
  tany: '谭雅特战防护',
  target: '标靶结构',
  tbnk: '坦克碉堡重甲',
  tdrn: '无人侦察机轻甲',
  tengu: '长剑机动装甲',
  tesla: '磁暴线圈绝缘甲',
  tpower: '科技电厂防护甲',
  train: '装甲列车车体',
  trap: '隐蔽陷阱壳体',
  trench: '战壕掩体结构',
  ttnk: '磁能重甲',
  tunnel: '地下隧道掩体',
  ultra: '超重型复合装甲',
  umin: '幽灵矿车装甲',
  under: '地下结构甲',
  venom: '基因战机护甲',
  viru: '防生化狙击服',
  wall: '装甲围墙',
  wood: '常规建筑结构',
  wood_b: '加固常规建筑',
  wormq: '虫洞核心甲',
  wpower: '风能发电设施甲',
  wrig: '移动装配平台甲',
  xpower: '超能反应堆甲',
  yunru: '云茹EMP防护甲',
  yuri: '心灵特种防护',
};

export function translateArmorZh(armor) {
  if (!armor) return '标准战术装甲';
  const k = String(armor).trim().toLowerCase();
  if (ARMOR_EXACT_ZH[k]) return ARMOR_EXACT_ZH[k];
  if (k.startsWith('f_')) {
    if (/jet|harb|gotter|mothra|seizer|paradox|viper|quetz|shrike|hurr|dybb/.test(k)) return '航空复合装甲';
    if (/hero/.test(k)) return '特级英雄防护甲';
    if (/heavy/.test(k)) return '重型主战装甲';
    if (/medium/.test(k)) return '中型复合装甲';
    if (/light/.test(k)) return '轻型机动装甲';
    return '空天特种复合甲';
  }
  if (k.startsWith('s_')) {
    if (/capital|heavy/.test(k)) return '主力舰重型装甲';
    if (/medium/.test(k)) return '舰艇中型装甲';
    return '海军舰艇装甲';
  }
  if (k.startsWith('n_') || k.startsWith('h_')) return '单兵复合防弹甲';
  if (k.startsWith('r_') || k.startsWith('spin')) return '特种机动复合甲';
  return '复合战术装甲';
}

const CATEGORY_ZH = {
  AFV: '装甲战车',
  ASW: '反潜作战',
  AirLift: '空中突击运输',
  AirPower: '空中兵器',
  Civilian: '民用载具',
  Naval: '海军舰艇',
  Soldier: '单兵/步兵',
  Support: '支援装备',
  Transport: '装甲运输',
  VIP: '剧情关键单位',
  vehicle: '战车单位',
  aircraft: '空中单位',
  structure: '战区建筑',
  infantry: '步兵单位',
};

export function translateCategoryZh(cat) {
  if (!cat) return '主战装备';
  return CATEGORY_ZH[cat] || cat;
}

const WEAPON_EXACT_ZH = {
  V3Launcher: '弹道火箭发射架',
  NavalMineBomb: '高爆水雷起爆',
  HammerWeapon: '地锤声波震荡器',
  AbramsLaser: '艾布拉姆斯激光副炮',
  AeroblazeLaser: '天火高能激光阵列',
  ComancheLaser: '战鹰机载脉冲激光',
  ComancheStrike: '战鹰空地导弹齐射',
  StormMissile: '风暴对地重型导弹',
  StormGun: '风暴机载激光炮',
  SnakeMissile: '王蛇空地多用途导弹',
  SnakeGun: '王蛇激光机炮',
  TanyaLaser: '双持脉冲手枪激光',
  VolkovBolt: '沃尔科夫重型电弧炮',
  RoboTeeth: '机械猎犬高压撕咬',
  RadBeamWeapon: '辐射激光发射器',
  RadEradWeapon: '重型辐射炮',
  YunruEMP: 'EMP脉冲聚焦射线',
  EarthBreaker: '裂地震荡波',
  LancerAirslash: '高速穿甲裂空枪',
  FinAutoSniperGun: '切割激光连发狙击步枪',
  AlizeGun: '重型脉冲反甲步枪',
  EurekaBlast: '高能念力爆裂冲击',
  BlizzardBeam: '极寒激光主炮',
  BlizzardAA: '防空追踪导弹',
  BasiliskCannon: '毒蜥重型等离子主炮',
  HarbingerCannon: '先锋对地重型航炮',
  GharialCannon: '巨鳄双联主炮',
  TarchiaCannon: '多智龙超远程重炮',
  RoachBlast: '蛮牛高爆主炮',
  JackalZap: '豺狼高频电弧炮',
  SentinelAA: '哨兵多管防空炮',
  MultipleMindControlTank: '多重心灵控制波',
  AGGattling: '对地双联加特林机炮',
  AAGattling: '防空双联加特林机炮',
  HoverMissile: '悬浮多用途导弹巢',
  SeawolfCannon: '海狼速射舰炮',
  SeawolfAAGun: '海狼防空高射炮',
  SubTorpedo: '重型反舰鱼雷',
  '120mmJaguar': '120毫米滑膛主炮',
  '20mmRapid': '20毫米速射防卫机炮',
  BuratinoStrike: '重型温压火箭齐射',
  Demobomb: '高爆车载炸药',
  VultureCannon: '劫掠者机头链炮',
  VultureBombs: '高爆集束航弹',
  Punch: '重型格斗重拳',
  Smash: '狂暴重击拆建',
  GeneburstWeapon: '基因震荡防卫炮',
  YuriBustShot: '雕像翠绿毒蚀光束',
  ConfusionField: '迷幻心灵干扰场',
};

export function translateWeaponNameZh(w) {
  if (!w) return '制式武器';
  const id = String(w.weapon_id || '');
  if (WEAPON_EXACT_ZH[id]) return WEAPON_EXACT_ZH[id];
  if (w.damage === 0 || /Scanner|Fake|Target|NotA/i.test(id)) return '战术火控 / 辅助系统';
  if (w.is_laser) return '高能激光武器';
  if (w.is_electric_bolt) return '高压磁暴电弧';
  if (w.is_rad_beam) return '高能辐射武器';
  if (w.sonic) return '声波震荡武器';
  if (w.psychic) return '心灵冲击武器';
  if (w.cryo) return '极寒冷冻射线';
  if (w.temporal) return '超时空抹除射线';
  if (w.flak) return '高射防空破片炮';
  if (/Torp|Sub/i.test(id)) return '潜射反舰鱼雷';
  if (/Missile|Rocket|SAM|Patriot|Bomb|Strike|Silo/i.test(id)) return '战术导弹 / 火箭系统';
  if (/Gattling|Vulcan|Chain|Rapid|20mm|MG|Minigun/i.test(id)) return '速射机炮 / 机枪';
  if (/Sniper|Rifle|Carbine|Shotgun|Pistol/i.test(id)) return '单兵精确枪械';
  if (/Flame|Napalm|Torch|Burn/i.test(id)) return '高压喷火 / 燃烧武器';
  if (/Cannon|120mm|105mm|155mm|Artillery|Howitzer|Mortar/i.test(id)) return '重型火炮系统';
  if (w.aa && !w.ag) return '防空火力系统';
  if (w.anti_armor) return '反装甲主武器';
  if (w.anti_infantry) return '反步兵压制火力';
  return '制式战术武器';
}
