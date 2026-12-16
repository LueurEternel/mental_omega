import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import {
  isGagUnit,
  resolveUnitSide,
  translateArmorZh,
  translateCategoryZh,
  translateLocomotorZh,
  translateSuperweaponZh,
  translateWeaponNameZh,
} from './visual_common.mjs';

const PROJECT_ROOT = 'D:\\mental_omega_novel';
const CACHE_ROOT = path.join(PROJECT_ROOT, 'visual_cache');
const RENDERED_ASSETS_ROOT = path.join(CACHE_ROOT, 'rendered_assets');
const SPECS_DIR = path.join(CACHE_ROOT, 'specs');
const REGISTRY_PATH = path.join(PROJECT_ROOT, 'sources', 'chapter_debut_registry.json');
const GT_PATH = path.join(PROJECT_ROOT, 'sources', 'unit_fx_ground_truth.json');
const ARSENALS_ROOT = path.join(PROJECT_ROOT, 'sources', 'mission_arsenals');
const RULES_INI_PATH = path.join(CACHE_ROOT, '_ini', 'rulesmo.ini');

const UNIT_ZH_OVERRIDES = {
  SICALI: '阿莉兹',
};

const SCREENSHOT_SCENE_OVERRIDES = {
  '12_2': {
    missionId: 'AHAMARTIA',
    crop: { x: 700, y: 1550, w: 2200, h: 1320 },
    title: '罪与罚外围铁道激光防线实景俯瞰',
    locationZh: '阿拉斯加北极圈地下基地群外围铁道与激光闸门防线',
  },
  '34_2': {
    missionId: 'EMIGDAL',
    crop: { x: 1950, y: 220, w: 2000, h: 1200 },
    title: '通天之塔心灵终结仪核心区实景俯瞰',
    locationZh: '南极洲心灵终结仪核心高塔与多层防御阵地',
  },
  '35_1': {
    missionId: 'FCAPSULE',
    crop: { x: 1050, y: 520, w: 2250, h: 1350 },
    title: '时间胶囊地下核心实验室实景俯瞰',
    locationZh: '阿富汗巴米扬地下实验室核心廊道与能量棱锥区',
  },
};

function sanitizeCanonicalZh(text, uid = null) {
  if (uid && UNIT_ZH_OVERRIDES[uid]) return UNIT_ZH_OVERRIDES[uid];
  return String(text || '')
    .replace(/芸茹/g, '云茹')
    .replace(/齐格弗里德/g, '西格弗里德')
    .replace(/战神坦克/g, '冥卫坦克')
    .replace(/吴秀蓉/g, '武秀荣')
    .replace(/凤小队/g, '疾风小队')
    .replace(/迦楼罗/g, '金翅鸟')
    .replace(/卡玛斯/g, '卡玛兹')
    .replace(/喀什米尔/g, '克什米尔')
    .replace(/马尔弗/g, '马尔翁')
    .replace(/阿姆莉可|阿姆里奇|诺里奥/g, '友川纪夫')
    .replace(/尤里卡/g, '优莱卡')
    .replace(/阿[利里]兹/g, '阿莉兹')
    .replace(/异教徒/g, '异教')
    .replace(/莉布拉/g, '天秤')
    .replace(/(?<![\u4e00-\u9fff])布拉(?![\u4e00-\u9fff])/g, '天秤');
}

// Targeted spotlight fallback ONLY when a chapter's debut_registry has 0 unit blueprints AND 0 cards
const SPOTLIGHT_UNITS_BY_CHAPTER = {
  28: {
    blueprints: ['MIND', 'YTNK', 'MWF'],
    cards: [],
  },
  36: {
    blueprints: ['JACKAL', 'SENT'],
    cards: ['YUNRU', 'NAHAMM'],
  },
  38: {
    blueprints: ['IRONWING', 'TENGU', 'BLZZ'],
    cards: ['CAFUSI'],
  },
  39: {
    blueprints: ['BASIL', 'SWLF', 'HARB'],
    cards: [],
  },
  41: {
    blueprints: ['GHTNK', 'TARCHIA'],
    cards: ['COVE', 'BRUTE', 'GAENGN'],
  },
};

const EDGE_PATH = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find(p => fs.existsSync(p));

const THEMES = {
  Allied: {
    labelZh: '同盟国联军 · ALLIED',
    badgeShort: '盟军',
    bg0: '#071426',
    bg1: '#0c203d',
    border: '#1d4ed8',
    accent: '#38bdf8',
    badgeBg: '#0369a1',
    grid: 'rgba(56, 189, 248, 0.065)',
    emblem: 'M12 2L14.8 8.5L22 9.3L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.3L9.2 8.5Z',
  },
  Soviet: {
    labelZh: '苏维埃联盟 · SOVIET',
    badgeShort: '苏军',
    bg0: '#20070a',
    bg1: '#350d12',
    border: '#b91c1c',
    accent: '#f87171',
    badgeBg: '#991b1b',
    grid: 'rgba(248, 113, 113, 0.065)',
    emblem: 'M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6Z',
  },
  Epsilon: {
    labelZh: '厄普西隆军 · EPSILON',
    badgeShort: '厄军',
    bg0: '#150a26',
    bg1: '#261242',
    border: '#7e22ce',
    accent: '#c084fc',
    badgeBg: '#6b21a8',
    grid: 'rgba(192, 132, 252, 0.065)',
    emblem: 'M12 3C7 3 3 7.5 3 12C3 16.5 7 21 12 21C17 21 21 16.5 21 12C21 7.5 17 3 12 3ZM12 7.5A4.5 4.5 0 1 1 7.5 12A4.5 4.5 0 0 1 12 7.5Z',
  },
  Foehn: {
    labelZh: '焚风反抗军 · FOEHN',
    badgeShort: '焚风',
    bg0: '#051d1e',
    bg1: '#0a3133',
    border: '#0f766e',
    accent: '#2dd4bf',
    badgeBg: '#0d9488',
    grid: 'rgba(45, 212, 191, 0.065)',
    emblem: 'M12 2L20 12L12 22L4 12Z',
  },
  Neutral: {
    labelZh: '战区协同 / 中立设施',
    badgeShort: '中立',
    bg0: '#0c1524',
    bg1: '#182438',
    border: '#475569',
    accent: '#94a3b8',
    badgeBg: '#334155',
    grid: 'rgba(148, 163, 184, 0.06)',
    emblem: 'M12 3L21 19H3Z',
  },
};

function partToDefaultSide(part) {
  if (part === '01_allied') return 'Allied';
  if (part === '02_soviet') return 'Soviet';
  if (part === '03_epsilon') return 'Epsilon';
  if (part === '04_foehn') return 'Foehn';
  return 'Neutral';
}

function getTheme(side) {
  if (THEMES[side]) return THEMES[side];
  return THEMES.Neutral;
}

function houseToSide(house) {
  const h = String(house || '').toLowerCase();
  if (/usa|unitedstates|allied|europe|pacific|gdi|korea|france|germany|britain|japan/.test(h)) return 'Allied';
  if (/ussr|soviet|russia|latin|china|chinese|iraq|cuba|libya|nod/.test(h)) return 'Soviet';
  if (/yuri|psi|epsilon|corp|hq|scorpion|libra/.test(h)) return 'Epsilon';
  if (/foehn|haihead|last|wing|coronia/.test(h)) return 'Foehn';
  return 'Neutral';
}

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toFileUrl(absPath) {
  const norm = path.resolve(absPath).replace(/\\/g, '/');
  return 'file:///' + encodeURI(norm).replace(/#/g, '%23');
}

function parseIniSections(text) {
  const sections = new Map();
  let cur = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const semi = rawLine.indexOf(';');
    const line = (semi >= 0 ? rawLine.slice(0, semi) : rawLine).trim();
    if (!line) continue;
    if (line.startsWith('[') && line.endsWith(']')) {
      const name = line.slice(1, -1).trim();
      cur = sections.get(name) || new Map();
      sections.set(name, cur);
      continue;
    }
    const eq = line.indexOf('=');
    if (eq > 0 && cur) {
      cur.set(line.slice(0, eq).trim(), line.slice(eq + 1).trim());
    }
  }
  return sections;
}

function loadChapterMissionUnitIds(chEntry) {
  const ids = new Set();
  for (const m of chEntry.missions || []) {
    for (const fac of ['allied', 'soviet', 'epsilon', 'foehn']) {
      const p = path.join(ARSENALS_ROOT, fac, `${m.mission_id}.json`);
      if (!fs.existsSync(p)) continue;
      const a = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (a.arsenal) {
        for (const k of ['infantry', 'vehicles', 'aircraft', 'buildings']) {
          const val = a.arsenal[k];
          if (Array.isArray(val)) val.forEach(x => x?.id && ids.add(x.id));
          else if (val && typeof val === 'object') Object.keys(val).forEach(id => ids.add(id));
        }
      } else {
        for (const k of ['infantry', 'units', 'aircraft', 'structures']) {
          (a[k] || []).forEach(x => ids.add(typeof x === 'string' ? x : x.id));
        }
      }
      break;
    }
  }
  return ids;
}

function describeWeaponFx(w, label, gt = null, gtUnits = {}) {
  if (!w) return null;
  if (w.weapon_id === 'V3Launcher') {
    const spawnZh = gt?.spawns ? sanitizeCanonicalZh((gtUnits[gt.spawns]?.name_zh || gt.spawns).split('\n')[0].trim(), gt.spawns) : 'V2弹道火箭';
    return {
      title: `${label}：${spawnZh}发射架（射程 ${w.range}）`,
      detail: '超远程战术弹道火箭发射器 ｜ 对地·拆建',
    };
  }
  const weaponZh = translateWeaponNameZh(w);
  const parts = [];
  if (w.is_laser && w.laser_color_zh) parts.push(`${w.laser_color_zh}`);
  else if (w.is_electric_bolt && w.bolt_color_zh) parts.push(`${w.bolt_color_zh}`);
  else if (w.is_rad_beam) parts.push(`辐射光束(RGB:${w.rad_color_rgb || '200,100,0'})`);
  else if (w.sonic) parts.push('声波震荡');
  else if (w.psychic) parts.push('心灵冲击');
  else if (w.cryo) parts.push('极寒冷冻');
  else if (w.flak) parts.push('防空破片弹幕');
  else if (w.temporal) parts.push('超时空抹除');

  const targets = [];
  if (w.aa) targets.push('对空');
  if (w.ag) targets.push('对地');
  if (w.anti_armor) targets.push('反甲');
  if (w.anti_infantry) targets.push('反步兵');
  if (w.anti_structure) targets.push('拆建');

  const isDummy = w.damage === 0 || /Scanner|Fake|Target|NotA/i.test(w.weapon_id || '');
  return {
    title: isDummy
      ? `${label}：${weaponZh}（射程 ${w.range}）`
      : `${label}：${weaponZh}（伤害 ${w.damage} · 射程 ${w.range}）`,
    detail: [parts.join(' / '), targets.join('·')].filter(Boolean).join(' ｜ ') || '战区制式常规弹药',
  };
}

function formatMissionNamesZh(missionIds, missionTitleMap, fallbackText) {
  const names = [];
  const seen = new Set();
  for (const mid of missionIds || []) {
    const key = String(mid || '').trim().toUpperCase();
    const zh = missionTitleMap?.get(key);
    if (zh && !seen.has(zh)) {
      seen.add(zh);
      names.push(zh);
    }
  }
  return names.length > 0 ? names.join(' / ') : fallbackText;
}

const EXTRA_ENTITY_NAME_ZH = {
  GAMGG: '固定式黑幕产生器',
  PSBOM: '幽能震荡导弹',
};

function resolveEntityNameZh(id, gtUnits) {
  if (!id) return '';
  const u = gtUnits?.[id];
  const raw = u?.name_zh || EXTRA_ENTITY_NAME_ZH[id] || id;
  return sanitizeCanonicalZh(String(raw).split('\n')[0].trim(), id);
}

function buildUnitCallouts(uid, uDebut, gt, gtUnits = {}, missionLabelZh = '本章战役') {
  const callouts = [];
  const w1 = describeWeaponFx(gt?.weapons?.primary, '主武器', gt, gtUnits);
  const w2 = describeWeaponFx(gt?.weapons?.secondary, '副武器', gt, gtUnits);
  if (w1) callouts.push(w1);
  if (w2) callouts.push(w2);

  if (callouts.length < 3) {
    const locoZh = translateLocomotorZh(gt?.locomotor || uDebut.locomotor || 'Tracked/Crusher');
    const armorZh = translateArmorZh(gt?.armor || 'medium');
    const traits = [];
    if (gt?.is_amphibious || uDebut.is_amphibious) traits.push('水陆两栖');
    if (gt?.is_naval || uDebut.is_naval) traits.push('海军舰艇');
    if (gt?.cloakable) traits.push('隐形潜行');
    if (gt?.detector || gt?.detect_disguise) traits.push('反隐侦测');
    if (gt?.passengers) traits.push(`载员 ${gt.passengers} 席`);
    if (gt?.spawns) traits.push(`舰载/子机：${resolveEntityNameZh(gt.spawns, gtUnits)}`);
    if (gt?.deploys_into) traits.push(`可展开为：${resolveEntityNameZh(gt.deploys_into, gtUnits)}`);
    callouts.push({
      title: `底盘与装甲：${locoZh} · ${armorZh}`,
      detail: traits.length ? traits.join(' · ') : `耐久值 ${gt?.strength ?? '—'} · 机动速度 ${gt?.speed ?? '—'}`,
    });
  }
  if (callouts.length < 3) {
    const tl = gt?.tech_level ?? uDebut.tech_level;
    const techStr = (tl === -1 || tl === null || tl === undefined) ? '剧情专属' : `科技 T${tl}`;
    const costStr = (gt?.cost && gt.cost > 0) ? `$${gt.cost}` : '剧情/非量产';
    callouts.push({
      title: `生产与科技：造价 ${costStr} · ${techStr}`,
      detail: `耐受生命值 ${gt?.strength ?? '—'} · 机动速度 ${gt?.speed ?? '—'}${gt?.crusher ? ' · 可碾压步兵' : ''}`,
    });
  }
  if (callouts.length < 3) {
    callouts.push({
      title: `实战定位：${translateCategoryZh(uDebut.unit_category || uDebut.category)}`,
      detail: `首发登场于 ${missionLabelZh || '本章战役'}`,
    });
  }
  return callouts.slice(0, 3);
}

function buildMapCropForMission(missionMeta) {
  if (!missionMeta) return null;
  const pngW = missionMeta.pngWidth || 5760;
  const pngH = missionMeta.pngHeight || 2820;

  const centers = Object.entries(missionMeta.baseCenters || {});
  let crop = { x: 0, y: 0, w: pngW, h: pngH };
  if (centers.length > 0) {
    const xs = centers.map(([, c]) => c.px);
    const ys = centers.map(([, c]) => c.py);
    const minX = Math.max(0, Math.min(...xs) - 900);
    const maxX = Math.min(pngW, Math.max(...xs) + 900);
    const minY = Math.max(0, Math.min(...ys) - 550);
    const maxY = Math.min(pngH, Math.max(...ys) + 550);
    let cw = Math.max(1700, maxX - minX);
    let ch = Math.max(1000, maxY - minY);
    const targetAspect = 1600 / 960;
    if (cw / ch > targetAspect) ch = Math.round(cw / targetAspect);
    else cw = Math.round(ch * targetAspect);
    if (cw > pngW) { cw = pngW; ch = Math.round(cw / targetAspect); }
    if (ch > pngH) { ch = pngH; cw = Math.round(ch * targetAspect); }
    const cx = Math.round((minX + maxX) / 2 - cw / 2);
    const cy = Math.round((minY + maxY) / 2 - ch / 2);
    crop = {
      x: Math.max(0, Math.min(pngW - cw, cx)),
      y: Math.max(0, Math.min(pngH - ch, cy)),
      w: cw,
      h: ch,
    };
  }
  return crop;
}

function generateDefaultChapterSpec(chEntry, gtUnits, missionTitleMap, rulesIni = null) {
  const chNum = chEntry.chapter_index;
  const chPad = String(chNum).padStart(2, '0');
  const defaultSide = partToDefaultSide(chEntry.part);
  const rawTitle = (chEntry.chapter_title_zh || '').replace(/^第\d+章\s*/, '').trim();
  const globalTitle = chEntry.chapter_title_zh || `第${chNum}章 ${rawTitle}`;
  const chapterMissionLabelZh = formatMissionNamesZh(
    (chEntry.missions || []).map(m => m.mission_id),
    missionTitleMap,
    `${globalTitle}战役`
  );
  const plates = [];
  let figNo = 1;

  // 1. Clean Unannotated Battlefield Screenshots (1-2 per chapter, under screenshots/ — ZERO boxes/lines/text)
  const recMaps = chEntry.visual_plan?.recommended_screenshot_maps || [];
  for (let i = 0; i < recMaps.length; i++) {
    const rm = recMaps[i];
    const override = SCREENSHOT_SCENE_OVERRIDES[`${chNum}_${i + 1}`];
    const targetMissionId = override?.missionId || rm.mission_id;
    const mInfo = chEntry.missions.find(m => m.mission_id === targetMissionId) || {};
    const metaPath = path.join(CACHE_ROOT, 'maps', targetMissionId, `${targetMissionId}_meta.json`);
    const pngPath = path.join(CACHE_ROOT, 'maps', targetMissionId, `${targetMissionId}_local.png`);
    const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : null;
    const crop = override?.crop || (meta ? buildMapCropForMission(meta) : null);
    const figStr = String(figNo).padStart(2, '0');
    const filename = `${figStr}_fig_ch${chPad}_scene${i + 1}.png`;
    const sceneTitle = override?.title || `${mInfo.title_zh || rawTitle}战区实景俯瞰`;
    const locZh = override?.locationZh || mInfo.location_zh || '核心战区';
    plates.push({
      figNo,
      type: 'screenshot',
      section: 'map',
      subDir: 'screenshots',
      filename,
      title: `图 ${figNo} · ${sceneTitle}`,
      subtitle: `官方战区实景直采（对应${globalTitle}${locZh ? ` · ${locZh}` : ''}）`,
      caption: `**图 ${figNo} · ${sceneTitle}**：展示${locZh}的真实地形地貌与双方阵地纵深。`,
      missionId: targetMissionId,
      mapPngPath: pngPath,
      crop,
      side: defaultSide,
    });
    figNo++;
  }

  // 2. Blueprints for debuted vehicles & aircraft (filter out gag/joke units; cap cleanly up to 10)
  const d = chEntry.debut_registry;
  const mechPool = [...(d.vehicles || []), ...(d.aircraft || [])].filter(u => {
    if (isGagUnit(u.id)) return false;
    const vxlDir = path.join(CACHE_ROOT, 'units', u.id, 'vxl_views');
    const hasVxl = fs.existsSync(path.join(vxlDir, 'iso.png'));
    const hasOff = (u.visual?.official_assets || []).length > 0;
    return hasVxl || hasOff;
  });

  // Sort: faction units & combat/hero vehicles first, civilian props last
  mechPool.sort((a, b) => {
    const sideA = resolveUnitSide(a.id, a, gtUnits[a.id], defaultSide, rulesIni?.get(a.id));
    const sideB = resolveUnitSide(b.id, b, gtUnits[b.id], defaultSide, rulesIni?.get(b.id));
    const aCiv = /Civilian|Neutral/i.test(sideA) ? 1 : 0;
    const bCiv = /Civilian|Neutral/i.test(sideB) ? 1 : 0;
    if (aCiv !== bCiv) return aCiv - bCiv;
    return (b.is_hero ? 1 : 0) - (a.is_hero ? 1 : 0);
  });

  // Render dedicated 4-view blueprints for up to 10 primary debuted combat vehicles/aircraft per chapter (rest go to vehicle/support roster card so chapters stay balanced!)
  const blueprintUnits = mechPool.slice(0, 10);
  const overflowMech = mechPool.slice(10);

  for (const u of blueprintUnits) {
    const gt = gtUnits[u.id] || {};
    const side = resolveUnitSide(u.id, u, gt, defaultSide, rulesIni?.get(u.id));
    const figStr = String(figNo).padStart(2, '0');
    const cleanZh = sanitizeCanonicalZh((u.name_zh || gt.name_zh || u.id).split('\n')[0].trim(), u.id);
    const cleanEn = u.name_en || gt.name_en || u.id;
    const uMissionsZh = formatMissionNamesZh(u.first_seen_in_missions, missionTitleMap, chapterMissionLabelZh);
    const callouts = buildUnitCallouts(u.id, u, gt, gtUnits, uMissionsZh);
    const slug = u.id.toLowerCase().replace(/[^a-z0-9_]/g, '_');
    const tl = gt.tech_level ?? u.tech_level;
    const techLabel = (tl === -1 || tl === null || tl === undefined) ? '剧情专属' : `T${tl}`;

    plates.push({
      figNo,
      type: 'blueprint',
      section: 'blueprint',
      subDir: 'blueprints',
      filename: `${figStr}_bp_${side.toLowerCase()}_${slug}.png`,
      unitId: u.id,
      side,
      title: `图 ${figNo} · ${getTheme(side).badgeShort} · ${cleanZh}（${cleanEn}）`,
      subtitle: '三视图与结构解析（侧视 / 正视 / 俯视 / 立体）',
      roleTitle: `${translateCategoryZh(u.unit_category || u.category)} · ${techLabel}`,
      roleDesc: callouts[0]?.detail || `${cleanZh}，首发于${globalTitle}。`,
      footerNote: `小说关联场景：${globalTitle}（${uMissionsZh}）登场作战单位。`,
      caption: `**图 ${figNo} · ${cleanZh}（${cleanEn}）**：${callouts.map(c => c.title).join('；')}。`,
      callouts,
    });
    figNo++;
  }

  // 3. Roster cards (Infantry/Heroes + Structures/Overflow Vehicles, 4 items per card) — exclude gag units & bare cameo placeholders
  const infPool = [...(d.heroes || []), ...(d.infantry || [])].filter(u => {
    if (isGagUnit(u.id)) return false;
    const uDir = path.join(CACHE_ROOT, 'units', u.id);
    return fs.existsSync(path.join(uDir, 'shp_views', 'frame0.png')) || fs.existsSync(path.join(uDir, 'vxl_views', 'iso.png')) || (u.visual?.official_assets || []).length > 0;
  });

  if (infPool.length > 0) {
    for (let start = 0; start < Math.min(infPool.length, 12); start += 4) {
      const chunk = infPool.slice(start, start + 4);
      const figStr = String(figNo).padStart(2, '0');
      const cardNo = Math.floor(start / 4) + 1;
      const suffix = infPool.length > 4 ? `_${cardNo}` : '';
      const names = chunk.map(x => sanitizeCanonicalZh((x.name_zh || x.name_en || x.id).split('\n')[0].trim(), x.id));
      plates.push({
        figNo,
        type: 'roster_card',
        section: 'card',
        subDir: 'cards',
        filename: `${figStr}_card_infantry_heroes${suffix}.png`,
        side: defaultSide,
        title: `图 ${figNo} · ${globalTitle}首发英雄与步兵图鉴${infPool.length > 4 ? `（${cardNo}）` : ''}`,
        subtitle: '收录官方肖像（Cameo）与战场实装兵种形态——基于 3.3.6 官方数据直采',
        caption: `**图 ${figNo} · 本章首发英雄与步兵图鉴**：收录 ${names.join('、')} 等关键单兵与英雄单位。`,
        items: chunk.map(u => {
          const gt = gtUnits[u.id] || {};
          const w1 = describeWeaponFx(gt?.weapons?.primary, '主武器', gt, gtUnits);
          const uMissionsZh = formatMissionNamesZh(u.first_seen_in_missions, missionTitleMap, chapterMissionLabelZh);
          return {
            unitId: u.id,
            nameZh: sanitizeCanonicalZh((u.name_zh || gt.name_zh || u.id).split('\n')[0].trim(), u.id),
            nameEn: u.name_en || gt.name_en || u.id,
            side: resolveUnitSide(u.id, u, gt, defaultSide, rulesIni?.get(u.id)),
            badge: u.is_hero ? '英雄单位' : translateCategoryZh(u.unit_category || 'infantry'),
            line1: w1 ? `${w1.title}（${w1.detail}）` : `定位：${translateLocomotorZh(u.locomotor || 'Foot')} · 生命值 ${gt.strength || '—'}`,
            line2: `首次登场：${uMissionsZh}`,
          };
        }),
      });
      figNo++;
    }
  }

  const structPool = [...(d.structures || []), ...overflowMech].filter(u => {
    if (isGagUnit(u.id)) return false;
    const uDir = path.join(CACHE_ROOT, 'units', u.id);
    return fs.existsSync(path.join(uDir, 'shp_views', 'frame0.png')) || fs.existsSync(path.join(uDir, 'vxl_views', 'iso.png'));
  });
  // Prioritize faction buildings over generic civilian props
  structPool.sort((a, b) => {
    const sideA = resolveUnitSide(a.id, a, gtUnits[a.id], defaultSide, rulesIni?.get(a.id));
    const sideB = resolveUnitSide(b.id, b, gtUnits[b.id], defaultSide, rulesIni?.get(b.id));
    const aCiv = /Civilian|Neutral/i.test(sideA) ? 1 : 0;
    const bCiv = /Civilian|Neutral/i.test(sideB) ? 1 : 0;
    if (aCiv !== bCiv) return aCiv - bCiv;
    return (b.superweapon ? 1 : 0) - (a.superweapon ? 1 : 0);
  });

  if (structPool.length > 0) {
    for (let start = 0; start < Math.min(structPool.length, 8); start += 4) {
      const chunk = structPool.slice(start, start + 4);
      const figStr = String(figNo).padStart(2, '0');
      const cardNo = Math.floor(start / 4) + 1;
      const suffix = structPool.length > 4 ? `_${cardNo}` : '';
      const names = chunk.map(x => sanitizeCanonicalZh((x.name_zh || x.name_en || x.id).split('\n')[0].trim(), x.id));
      plates.push({
        figNo,
        type: 'roster_card',
        section: 'card',
        subDir: 'cards',
        filename: `${figStr}_card_structures_roster${suffix}.png`,
        side: defaultSide,
        title: `图 ${figNo} · ${globalTitle}核心建筑与支援装备图鉴${structPool.length > 4 ? `（${cardNo}）` : ''}`,
        subtitle: '官方建筑实装精灵、超武/防御设施与辅助载具对照',
        caption: `**图 ${figNo} · 本章核心建筑与支援装备图鉴**：收录 ${names.join('、')} 等战场关键建筑与配套装备。`,
        items: chunk.map(u => {
          const gt = gtUnits[u.id] || {};
          const w1 = describeWeaponFx(gt?.weapons?.primary, '防御火力', gt, gtUnits);
          const uMissionsZh = formatMissionNamesZh(u.first_seen_in_missions, missionTitleMap, chapterMissionLabelZh);
          const costStr = (gt.cost && gt.cost > 0) ? `$${gt.cost}` : '剧情专属';
          return {
            unitId: u.id,
            nameZh: sanitizeCanonicalZh((u.name_zh || gt.name_zh || u.id).split('\n')[0].trim(), u.id),
            nameEn: u.name_en || gt.name_en || u.id,
            side: resolveUnitSide(u.id, u, gt, defaultSide, rulesIni?.get(u.id)),
            badge: u.superweapon ? `超武：${translateSuperweaponZh(u.superweapon)}` : (u.category === 'structure' ? '战区建筑/防御' : '支援载具'),
            line1: w1 ? `${w1.title}（${w1.detail}）` : `耐久 ${gt.strength || '—'} · ${translateArmorZh(gt.armor || 'concrete')} · 造价 ${costStr}`,
            line2: `首次登场：${uMissionsZh}`,
          };
        }),
      });
      figNo++;
    }
  }

  // 4. Targeted spotlight fallback ONLY when a chapter has 0 blueprints AND 0 cards
  if (blueprintUnits.length === 0 && infPool.length === 0 && structPool.length === 0) {
    const spotlightCfg = SPOTLIGHT_UNITS_BY_CHAPTER[chNum];
    if (spotlightCfg) {
      const missionIds = loadChapterMissionUnitIds(chEntry);

      for (const uid of spotlightCfg.blueprints || []) {
        const vxlIso = path.join(CACHE_ROOT, 'units', uid, 'vxl_views', 'iso.png');
        if (!missionIds.has(uid) || !fs.existsSync(vxlIso)) continue;
        const gt = gtUnits[uid] || {};
        const side = resolveUnitSide(uid, null, gt, defaultSide, rulesIni?.get(uid));
        const figStr = String(figNo).padStart(2, '0');
        const cleanZh = sanitizeCanonicalZh((gt.name_zh || uid).split('\n')[0].trim(), uid);
        const cleanEn = gt.name_en || uid;
        const fakeDebut = { unit_category: gt.unit_category || gt.category };
        const callouts = buildUnitCallouts(uid, fakeDebut, gt, gtUnits, chapterMissionLabelZh);
        const slug = uid.toLowerCase().replace(/[^a-z0-9_]/g, '_');
        const tl = gt.tech_level;
        const techLabel = (tl === -1 || tl === null || tl === undefined) ? '剧情专属' : `T${tl}`;

        plates.push({
          figNo,
          type: 'blueprint',
          section: 'blueprint',
          subDir: 'blueprints',
          filename: `${figStr}_bp_${side.toLowerCase()}_${slug}.png`,
          unitId: uid,
          side,
          title: `图 ${figNo} · ${getTheme(side).badgeShort} · ${cleanZh}（${cleanEn}）`,
          subtitle: '三视图与结构解析（侧视 / 正视 / 俯视 / 立体）',
          roleTitle: `${translateCategoryZh(gt.unit_category || gt.category)} · ${techLabel}`,
          roleDesc: callouts[0]?.detail || `${cleanZh}，${globalTitle}焦点参战装备。`,
          footerNote: `小说关联场景：${globalTitle}（${chapterMissionLabelZh}）核心参战焦点单位。`,
          caption: `**图 ${figNo} · ${cleanZh}（${cleanEn}）**：${callouts.map(c => c.title).join('；')}。`,
          callouts,
        });
        figNo++;
      }

      const cardUnitIds = (spotlightCfg.cards || []).filter(uid => {
        if (!missionIds.has(uid)) return false;
        const uDir = path.join(CACHE_ROOT, 'units', uid);
        return fs.existsSync(path.join(uDir, 'shp_views', 'frame0.png')) || fs.existsSync(path.join(uDir, 'vxl_views', 'iso.png'));
      });

      if (cardUnitIds.length > 0) {
        const figStr = String(figNo).padStart(2, '0');
        const names = cardUnitIds.map(uid => sanitizeCanonicalZh((gtUnits[uid]?.name_zh || uid).split('\n')[0].trim(), uid));
        plates.push({
          figNo,
          type: 'roster_card',
          section: 'card',
          subDir: 'cards',
          filename: `${figStr}_card_spotlight_roster.png`,
          side: defaultSide,
          title: `图 ${figNo} · ${globalTitle}焦点参战单位与设施图鉴`,
          subtitle: '收录本章核心登场英雄、特种兵种与关键战场设施——基于 3.3.6 官方数据直采',
          caption: `**图 ${figNo} · 本章焦点参战单位与设施图鉴**：收录 ${names.join('、')} 等本章核心参战单位与设施。`,
          items: cardUnitIds.map(uid => {
            const gt = gtUnits[uid] || {};
            const w1 = describeWeaponFx(gt?.weapons?.primary, '主武器', gt, gtUnits);
            const costStr = (gt.cost && gt.cost > 0) ? `$${gt.cost}` : '剧情专属';
            return {
              unitId: uid,
              nameZh: sanitizeCanonicalZh((gt.name_zh || uid).split('\n')[0].trim(), uid),
              nameEn: gt.name_en || uid,
              side: resolveUnitSide(uid, null, gt, defaultSide, rulesIni?.get(uid)),
              badge: gt.is_hero ? '英雄单位' : (gt.category === 'structure' ? '核心战区设施' : translateCategoryZh(gt.unit_category || gt.category)),
              line1: w1 ? `${w1.title}（${w1.detail}）` : `耐久 ${gt.strength ?? '—'} · ${translateArmorZh(gt.armor || 'medium')} · 造价 ${costStr}`,
              line2: `核心参战：${chapterMissionLabelZh}`,
            };
          }),
        });
        figNo++;
      }
    }
  }

  return {
    chapter_index: chNum,
    part: chEntry.part,
    chapter_title_zh: globalTitle,
    dateline: chEntry.dateline,
    plates,
  };
}

function renderBlueprintHtml(plate) {
  const th = getTheme(plate.side);
  const uDir = path.join(CACHE_ROOT, 'units', plate.unitId);
  const cameoPath = path.join(uDir, 'cameo.png');
  const sidePath = path.join(uDir, 'vxl_views', 'side.png');
  const frontPath = path.join(uDir, 'vxl_views', 'front.png');
  const topPath = path.join(uDir, 'vxl_views', 'top.png');
  const isoPath = path.join(uDir, 'vxl_views', 'iso.png');

  const cameoHtml = fs.existsSync(cameoPath)
    ? `<img class="cameo" src="${toFileUrl(cameoPath)}" />`
    : `<div class="cameo-fallback">${esc(plate.unitId)}</div>`;

  const imgOrEmpty = (p, cls = '') => fs.existsSync(p)
    ? `<img class="${cls}" src="${toFileUrl(p)}" />`
    : `<div class="missing">NO MODEL</div>`;

  const calloutPositions = [
    { x: 560, y: 78, lx: 465, ly: 295 },
    { x: 560, y: 615, lx: 505, ly: 435 },
    { x: 34, y: 615, lx: 410, ly: 440 },
  ];

  const calloutsHtml = (plate.callouts || []).slice(0, 3).map((c, i) => {
    const pos = calloutPositions[i];
    return `
      <div class="callout" style="left:${pos.x}px; top:${pos.y}px;">
        <div class="c-title">${esc(c.title)}</div>
        <div class="c-desc">${esc(c.detail)}</div>
      </div>`;
  }).join('\n');

  const linesSvg = (plate.callouts || []).slice(0, 3).map((_, i) => {
    const pos = calloutPositions[i];
    const sx = pos.x < 400 ? pos.x + 170 : pos.x + 170;
    const sy = pos.y < 300 ? pos.y + 76 : pos.y;
    return `<line x1="${sx}" y1="${sy}" x2="${pos.lx}" y2="${pos.ly}" stroke="${th.accent}" stroke-width="2" opacity="0.85"/>
            <circle cx="${pos.lx}" cy="${pos.ly}" r="5" fill="#fff" stroke="${th.accent}" stroke-width="2"/>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1500px; height: 1050px; overflow: hidden;
    font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
    background: linear-gradient(135deg, ${th.bg0} 0%, ${th.bg1} 100%);
    color: #f1f5f9;
  }
  .canvas {
    width: 1500px; height: 1050px; padding: 20px 24px;
    background-image: linear-gradient(${th.grid} 1px, transparent 1px), linear-gradient(90deg, ${th.grid} 1px, transparent 1px);
    background-size: 28px 28px;
    display: flex; flex-direction: column; gap: 14px;
  }
  .header {
    display: flex; align-items: center; justify-content: space-between;
    border: 1.5px solid ${th.border}; border-radius: 10px;
    background: rgba(6, 12, 24, 0.78); padding: 12px 18px;
  }
  .h-left { display: flex; align-items: center; gap: 16px; }
  .cameo { width: 96px; height: 76px; object-fit: cover; border: 1.5px solid ${th.accent}; border-radius: 6px; image-rendering: pixelated; }
  .cameo-fallback { width: 96px; height: 76px; display: flex; align-items: center; justify-content: center; border: 1.5px solid ${th.accent}; border-radius: 6px; font-weight: 700; color: ${th.accent}; background: rgba(0,0,0,0.4); }
  .pill { display: inline-block; padding: 2px 10px; font-size: 13px; font-weight: 700; border-radius: 4px; background: ${th.badgeBg}; color: #fff; margin-bottom: 5px; }
  .h-title { font-size: 30px; font-weight: 800; letter-spacing: 0.5px; }
  .h-sub { font-size: 14px; color: #94a3b8; margin-top: 2px; }
  .h-right { text-align: right; max-width: 440px; }
  .role-title { font-size: 18px; font-weight: 700; color: ${th.accent}; }
  .role-desc { font-size: 13px; color: #cbd5e1; margin-top: 4px; line-height: 1.45; }
  .body-grid { flex: 1; display: grid; grid-template-columns: 490px 1fr; gap: 16px; min-height: 0; }
  .left-col { display: grid; grid-template-rows: 1fr 1fr 1fr; gap: 12px; min-height: 0; }
  .panel {
    position: relative; border: 1.2px solid ${th.border}; border-radius: 10px;
    background: rgba(6, 12, 24, 0.58); overflow: hidden;
    display: flex; align-items: center; justify-content: center;
  }
  .tag {
    position: absolute; top: 10px; left: 12px; padding: 3px 10px; font-size: 13px; font-weight: 700;
    border: 1px solid ${th.border}; border-radius: 5px; background: rgba(8, 16, 32, 0.88); color: #e2e8f0;
  }
  .panel img.ortho { max-width: 88%; max-height: 82%; object-fit: contain; image-rendering: pixelated; }
  .panel img.iso-img { width: 640px; height: 420px; object-fit: contain; image-rendering: pixelated; margin-top: -30px; }
  .emblem { position: absolute; top: 18px; right: 22px; width: 52px; height: 52px; opacity: 0.85; }
  .callout {
    position: absolute; width: 340px; padding: 10px 14px; border-radius: 8px;
    border: 1.2px solid ${th.accent}; background: rgba(6, 13, 26, 0.92);
    box-shadow: 0 6px 18px rgba(0,0,0,0.5);
  }
  .c-title { font-size: 14px; font-weight: 700; color: #f8fafc; margin-bottom: 4px; }
  .c-desc { font-size: 12.5px; color: #cbd5e1; line-height: 1.4; }
  .svg-overlay { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .footer {
    display: flex; align-items: center; justify-content: space-between;
    border: 1px solid ${th.border}; border-radius: 8px;
    background: rgba(6, 12, 24, 0.72); padding: 8px 16px; font-size: 13.5px; color: #cbd5e1;
  }
  .foot-badge { padding: 3px 10px; border: 1px solid ${th.accent}; border-radius: 5px; color: ${th.accent}; font-weight: 700; font-size: 12.5px; }
</style>
</head>
<body>
<div class="canvas">
  <div class="header">
    <div class="h-left">
      ${cameoHtml}
      <div>
        <div class="pill">${esc(th.labelZh)}</div>
        <div class="h-title">${esc(plate.title)}</div>
        <div class="h-sub">${esc(plate.subtitle)}</div>
      </div>
    </div>
    <div class="h-right">
      <div class="role-title">${esc(plate.roleTitle)}</div>
      <div class="role-desc">${esc(plate.roleDesc)}</div>
    </div>
  </div>
  <div class="body-grid">
    <div class="left-col">
      <div class="panel"><div class="tag">侧视图 · SIDE</div>${imgOrEmpty(sidePath, 'ortho')}</div>
      <div class="panel"><div class="tag">正视图 · FRONT</div>${imgOrEmpty(frontPath, 'ortho')}</div>
      <div class="panel"><div class="tag">俯视图 · TOP</div>${imgOrEmpty(topPath, 'ortho')}</div>
    </div>
    <div class="panel">
      <div class="tag">立体图 · 3/4 VIEW</div>
      <svg class="emblem" viewBox="0 0 24 24"><path d="${th.emblem}" fill="${th.accent}"/></svg>
      ${imgOrEmpty(isoPath, 'iso-img')}
      <svg class="svg-overlay" viewBox="0 0 946 820">${linesSvg}</svg>
      ${calloutsHtml}
    </div>
  </div>
  <div class="footer">
    <div>${esc(plate.footerNote)}</div>
    <div class="foot-badge">3.3.6 实装体素渲染 + 武器参数校核</div>
  </div>
</div>
</body>
</html>`;
}

function renderRosterCardHtml(plate) {
  const th = getTheme(plate.side);
  const cardsHtml = (plate.items || []).map(it => {
    const itTh = getTheme(it.side);
    const uDir = path.join(CACHE_ROOT, 'units', it.unitId);
    const cameoPath = path.join(uDir, 'cameo.png');
    const shpPath = path.join(uDir, 'shp_views', 'frame0.png');
    const vxlPath = path.join(uDir, 'vxl_views', 'iso.png');
    const dirPaths = [0,1,2,3,4,5,6,7].map(d => path.join(uDir, 'shp_views', `dir_${d}.png`)).filter(p => fs.existsSync(p));

    let spriteBoxHtml = '';
    if (dirPaths.length >= 6) {
      spriteBoxHtml = `<div class="ring-grid">${dirPaths.slice(0, 8).map(p => `<img src="${toFileUrl(p)}" />`).join('')}</div>`;
    } else if (fs.existsSync(shpPath)) {
      spriteBoxHtml = `<img class="sprite-main" src="${toFileUrl(shpPath)}" />`;
    } else if (fs.existsSync(vxlPath)) {
      spriteBoxHtml = `<img class="sprite-main" src="${toFileUrl(vxlPath)}" />`;
    } else {
      spriteBoxHtml = `<div class="missing">${esc(it.unitId)}</div>`;
    }

    const cameoImg = fs.existsSync(cameoPath)
      ? `<img class="mini-cameo" src="${toFileUrl(cameoPath)}" />`
      : '';

    return `
      <div class="card" style="border-color:${itTh.border};">
        <div class="card-top">
          <div class="card-title">${esc(it.nameZh)}（${esc(it.nameEn)}）</div>
          <div class="card-badge" style="background:${itTh.badgeBg};">${esc(it.badge)}</div>
        </div>
        <div class="card-body">
          <div class="sprite-box" style="border-color:${itTh.border};">
            ${spriteBoxHtml}
            ${cameoImg}
          </div>
          <div class="card-info">
            <div class="info-line"><strong>作战参数：</strong>${esc(it.line1)}</div>
            <div class="info-line"><strong>战役溯源：</strong>${esc(it.line2)}</div>
          </div>
        </div>
      </div>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1500px; height: 1050px; overflow: hidden;
    font-family: "Microsoft YaHei", "PingFang SC", sans-serif;
    background: linear-gradient(135deg, ${th.bg0} 0%, ${th.bg1} 100%);
    color: #f1f5f9;
  }
  .canvas {
    width: 1500px; height: 1050px; padding: 22px 26px;
    background-image: linear-gradient(${th.grid} 1px, transparent 1px), linear-gradient(90deg, ${th.grid} 1px, transparent 1px);
    background-size: 28px 28px;
    display: flex; flex-direction: column; gap: 16px;
  }
  .header {
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 1.5px solid ${th.border}; padding-bottom: 12px;
  }
  .h-title { font-size: 30px; font-weight: 800; }
  .h-sub { font-size: 14px; color: #94a3b8; margin-top: 4px; }
  .h-tag { font-size: 13px; color: ${th.accent}; border: 1px solid ${th.border}; padding: 5px 12px; border-radius: 6px; background: rgba(0,0,0,0.35); }
  .grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 18px; min-height: 0; }
  .card {
    border: 1.4px solid ${th.border}; border-radius: 12px;
    background: rgba(8, 14, 28, 0.78); padding: 16px 18px;
    display: flex; flex-direction: column; gap: 12px;
  }
  .card-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .card-title { font-size: 20px; font-weight: 800; color: #f8fafc; }
  .card-badge { padding: 3px 10px; border-radius: 5px; font-size: 12.5px; font-weight: 700; color: #fff; white-space: nowrap; }
  .card-body { flex: 1; display: grid; grid-template-columns: 280px 1fr; gap: 16px; align-items: center; min-height: 0; }
  .sprite-box {
    position: relative; height: 100%; min-height: 210px; border: 1.2px solid ${th.border}; border-radius: 8px;
    background: radial-gradient(circle at center, rgba(30,41,59,0.75) 0%, rgba(7,12,22,0.95) 100%);
    display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 10px;
  }
  .sprite-main { max-width: 92%; max-height: 90%; object-fit: contain; image-rendering: pixelated; }
  .ring-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; width: 94%; }
  .ring-grid img { width: 100%; height: 58px; object-fit: contain; image-rendering: pixelated; }
  .mini-cameo {
    position: absolute; bottom: 8px; right: 8px; width: 76px; height: 60px; object-fit: cover;
    border: 1.5px solid #e2e8f0; border-radius: 4px; image-rendering: pixelated; box-shadow: 0 3px 10px rgba(0,0,0,0.7);
  }
  .card-info { display: flex; flex-direction: column; gap: 12px; font-size: 15px; line-height: 1.55; color: #cbd5e1; }
  .info-line strong { color: ${th.accent}; }
</style>
</head>
<body>
<div class="canvas">
  <div class="header">
    <div>
      <div class="h-title">${esc(plate.title)}</div>
      <div class="h-sub">${esc(plate.subtitle)}</div>
    </div>
    <div class="h-tag">3.3.6 官方游戏实装直采</div>
  </div>
  <div class="grid">
    ${cardsHtml}
  </div>
</div>
</body>
</html>`;
}

function renderCleanScreenshotHtml(plate) {
  const mapUrl = toFileUrl(plate.mapPngPath);
  const crop = plate.crop;
  let imgStyle = `width:1600px; height:960px; object-fit:cover; display:block;`;
  if (crop && crop.w > 0 && crop.h > 0) {
    const hdr = fs.readFileSync(plate.mapPngPath).subarray(0, 24);
    const fullW = hdr.readUInt32BE(16);
    const fullH = hdr.readUInt32BE(20);
    const sc = Math.max(1600 / crop.w, 960 / crop.h);
    const wPx = Math.round(fullW * sc);
    const hPx = Math.round(fullH * sc);
    const leftPx = -Math.round(crop.x * sc);
    const topPx = -Math.round(crop.y * sc);
    imgStyle = `position:absolute; left:${leftPx}px; top:${topPx}px; width:${wPx}px; height:${hPx}px; display:block;`;
  }
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8" /></head>
<body style="margin:0;padding:0;width:1600px;height:960px;overflow:hidden;background:#030712;position:relative;">
  <img src="${mapUrl}" style="${imgStyle}" />
</body>
</html>`;
}

function renderHtmlToPng(htmlStr, outPngPath, width, height) {
  if (!EDGE_PATH) throw new Error('Microsoft Edge executable not found');
  const tmpDir = path.join(CACHE_ROOT, '_tmp_html');
  fs.mkdirSync(tmpDir, { recursive: true });
  const tmpHtml = path.join(tmpDir, `${path.basename(outPngPath, '.png')}.html`);
  fs.writeFileSync(tmpHtml, htmlStr, 'utf8');
  execFileSync(
    EDGE_PATH,
    [
      '--headless',
      '--disable-gpu',
      '--hide-scrollbars',
      '--run-all-compositor-stages-before-draw',
      `--window-size=${width},${height}`,
      `--screenshot=${outPngPath}`,
      toFileUrl(tmpHtml),
    ],
    { stdio: 'pipe' }
  );
  if (!fs.existsSync(outPngPath)) throw new Error(`Screenshot failed: ${outPngPath}`);
}

function parseChapterFilter(args) {
  const chArg = args.find(a => a.startsWith('--chapters='));
  const partArg = args.find(a => a.startsWith('--part='));
  const allFlag = args.includes('--all');
  if (allFlag) return new Set(Array.from({ length: 42 }, (_, i) => i + 1));
  if (partArg) {
    const p = partArg.slice('--part='.length);
    const reg = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
    return new Set(reg.chapters.filter(c => c.part === p).map(c => c.chapter_index));
  }
  if (chArg) {
    const spec = chArg.slice('--chapters='.length);
    const set = new Set();
    for (const part of spec.split(',')) {
      if (part.includes('-')) {
        const [a, b] = part.split('-').map(Number);
        for (let k = a; k <= b; k++) set.add(k);
      } else {
        set.add(Number(part));
      }
    }
    return set;
  }
  return new Set(Array.from({ length: 41 }, (_, i) => i + 2));
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const forceCh1 = args.includes('--force-ch1');
  const genSpecsOnly = args.includes('--gen-specs-only');
  const targetChapters = parseChapterFilter(args);

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  const gtUnits = JSON.parse(fs.readFileSync(GT_PATH, 'utf8')).units;
  const rulesIni = fs.existsSync(RULES_INI_PATH) ? parseIniSections(fs.readFileSync(RULES_INI_PATH, 'utf8')) : null;
  const missionTitleMap = new Map();
  for (const c of registry.chapters || []) {
    for (const m of c.missions || []) {
      if (m.mission_id && m.title_zh) missionTitleMap.set(m.mission_id.toUpperCase(), m.title_zh);
    }
  }
  const tmPath = path.join(PROJECT_ROOT, 'sources', 'timeline_master.json');
  if (fs.existsSync(tmPath)) {
    const tm = JSON.parse(fs.readFileSync(tmPath, 'utf8'));
    for (const list of Object.values(tm.factions || {})) {
      for (const m of list || []) {
        const id = String(m.mission_id || '').toUpperCase();
        if (id && !missionTitleMap.has(id) && (m.title_zh || m.mission_title_zh)) {
          missionTitleMap.set(id, m.title_zh || m.mission_title_zh);
        }
      }
    }
  }
  fs.mkdirSync(SPECS_DIR, { recursive: true });

  const results = [];

  for (const ch of registry.chapters) {
    if (!targetChapters.has(ch.chapter_index)) continue;
    if (ch.chapter_index === 1 && !forceCh1) {
      console.log('[render_visual_plates] Skipping Ch 01 (uses approved sample_red_dawn_assets; pass --force-ch1 to override).');
      continue;
    }

    const chPad = String(ch.chapter_index).padStart(2, '0');
    const assetsDir = path.join(RENDERED_ASSETS_ROOT, `ch${chPad}`);
    if (force && !genSpecsOnly && fs.existsSync(assetsDir)) {
      for (const sd of ['screenshots', 'blueprints', 'cards']) {
        const sdAbs = path.join(assetsDir, sd);
        if (fs.existsSync(sdAbs)) {
          for (const f of fs.readdirSync(sdAbs)) {
            if (f.toLowerCase().endsWith('.png')) fs.unlinkSync(path.join(sdAbs, f));
          }
        }
      }
    }
    fs.mkdirSync(assetsDir, { recursive: true });

    const specPath = path.join(SPECS_DIR, `ch${chPad}_spec.json`);
    let spec;
    if (!force && fs.existsSync(specPath)) {
      const existing = JSON.parse(fs.readFileSync(specPath, 'utf8'));
      const hasLegacyAnnotated = (existing.plates || []).some(p => p.type === 'annotated_map');
      if (hasLegacyAnnotated) {
        spec = generateDefaultChapterSpec(ch, gtUnits, missionTitleMap, rulesIni);
        fs.writeFileSync(specPath, JSON.stringify(spec, null, 2), 'utf8');
      } else {
        spec = existing;
      }
    } else {
      spec = generateDefaultChapterSpec(ch, gtUnits, missionTitleMap, rulesIni);
      fs.writeFileSync(specPath, JSON.stringify(spec, null, 2), 'utf8');
    }

    if (genSpecsOnly) {
      results.push({ chapter: ch.chapter_index, plates: spec.plates.length, specPath });
      continue;
    }

    const renderedPlates = [];
    for (const plate of spec.plates) {
      if (plate.type === 'annotated_map') {
        throw new Error(`Refusing to render forbidden annotated_map plate in Ch${chPad}; run with --force to regenerate clean spec.`);
      }
      const subDir = plate.subDir || (plate.type === 'screenshot' ? 'screenshots' : plate.type === 'blueprint' ? 'blueprints' : 'cards');
      const subDirAbs = path.join(assetsDir, subDir);
      fs.mkdirSync(subDirAbs, { recursive: true });
      const outPng = path.join(subDirAbs, plate.filename);
      if (force || !fs.existsSync(outPng)) {
        let html = '';
        let w = 1500, h = 1050;
        if (plate.type === 'screenshot') {
          if (!fs.existsSync(plate.mapPngPath)) {
            console.warn(`  [warn] Missing map PNG ${plate.mapPngPath}, skipping ${plate.filename}`);
            continue;
          }
          html = renderCleanScreenshotHtml(plate);
          w = 1600; h = 960;
        } else if (plate.type === 'blueprint') {
          html = renderBlueprintHtml(plate);
        } else {
          html = renderRosterCardHtml(plate);
        }
        renderHtmlToPng(html, outPng, w, h);
      }
      renderedPlates.push({
        figNo: plate.figNo,
        section: plate.section,
        subDir,
        filename: plate.filename,
        relPath: `${subDir}/${plate.filename}`,
        title: plate.title,
        caption: plate.caption,
      });
    }

    const platesManifestPath = path.join(assetsDir, `ch${chPad}_plates.json`);
    fs.writeFileSync(platesManifestPath, JSON.stringify({
      chapter_index: ch.chapter_index,
      chapter_title_zh: spec.chapter_title_zh,
      plates: renderedPlates,
    }, null, 2), 'utf8');

    console.log(`[render_visual_plates] Ch${chPad} -> ${renderedPlates.length} plates rendered in ${assetsDir}`);
    results.push({ chapter: ch.chapter_index, plates: renderedPlates.length, assetsDir });
  }

  console.log('[render_visual_plates] Summary:', JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error('[render_visual_plates] FATAL:', err);
  process.exit(1);
});
