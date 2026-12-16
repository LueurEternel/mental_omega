import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { isGagUnit, resolveUnitSide } from './visual_common.mjs';

const PROJECT_ROOT = 'D:\\mental_omega_novel';
const GAME_DIR = process.env.MENTAL_OMEGA_DIR || 'D:\\Mental Omega';
const RENDERER_DIR = path.join(GAME_DIR, 'Map Renderer');
const RENDERER_EXE = path.join(RENDERER_DIR, 'CNCMaps.Renderer.exe');
const MO_CONFIG_XML = path.join(RENDERER_DIR, 'mo_config.xml');

const REGISTRY_PATH = path.join(PROJECT_ROOT, 'sources', 'chapter_debut_registry.json');
const GT_PATH = path.join(PROJECT_ROOT, 'sources', 'unit_fx_ground_truth.json');
const CACHE_ROOT = path.join(PROJECT_ROOT, 'visual_cache');

const MIX_ARCHIVES = [
  'expandmo99.mix',
  'expandmo98.mix',
  'expandmo97.mix',
  'expandmo96.mix',
  'expandmo95.mix',
  'expandmo94.mix',
  'ra2md.mix',
  'ra2.mix',
];

const THEATER_MIXES = [
  'isotemmd.mix', 'isotemp.mix', 'temperat.mix',
  'isourbmd.mix', 'isourb.mix', 'urban.mix',
  'isosnomd.mix', 'isosnow.mix', 'snow.mix',
  'isodesmd.mix', 'desert.mix',
  'isoubnmd.mix', 'isoubn.mix', 'urbann.mix',
  'isolunmd.mix', 'isolun.mix', 'lunar.mix',
];

const THEATER_CHARS = ['G', 'T', 'A', 'U', 'N', 'D', 'L', 'C'];

const FACTION_REMAP_HEX = {
  Allied: '#3b9eff',
  Soviet: '#ef4444',
  Epsilon: '#a855f7',
  Foehn: '#14b8a6',
  Neutral: '#94a3b8',
  Civilian: '#94a3b8',
};

// Standard RA2/YR VXL Normal Tables (Modes 1..4) — exact match to CNCMaps.FileFormats.VxlFile
const NORMALS_1 = [
  [0.54946,-0.00018,-0.83552],[0.00014,0.5494,-0.83556],[-0.5494,-0.00007,-0.83556],[0.00011,-0.54946,-0.83552],
  [0.94901,0.00032,-0.31525],[-0.00019,0.949,-0.31528],[-0.949,0.00032,-0.31528],[-0.00045,-0.94901,-0.31525],
  [0.95084,-0.00028,0.30967],[0.0002,0.95085,0.30966],[-0.95085,-0.00007,0.30966],[0.00015,-0.95084,0.30967],
  [0.55237,-0.00001,0.8336],[0.00002,0.55238,0.83359],[-0.55238,0.00006,0.83359],[-0.00007,-0.55237,0.8336],
];
const NORMALS_2 = [
  [0.67121,0.19849,-0.71419],[0.26964,0.58439,-0.76536],[-0.04055,0.09699,-0.99446],[-0.57243,-0.09191,-0.81479],
  [-0.1714,-0.57271,-0.80164],[0.36256,-0.303,-0.88133],[0.81035,-0.34897,-0.4707],[0.10396,0.93867,-0.32877],
  [-0.32405,0.58767,-0.74138],[-0.80086,0.34046,-0.49265],[-0.6655,-0.59015,-0.45699],[0.31477,-0.803,-0.50607],
  [0.97263,0.15108,-0.17655],[0.68029,0.68424,-0.26273],[-0.52008,0.82778,-0.21048],[-0.96164,-0.179,-0.20785],
  [-0.26271,-0.93745,-0.2284],[0.21971,-0.9713,0.09112],[0.92381,-0.22998,0.30609],[-0.08249,0.97066,0.22587],
  [-0.5918,0.69679,0.40529],[-0.9253,0.3666,0.09711],[-0.70505,-0.68778,0.17283],[0.7324,-0.68037,-0.0263],
  [0.85516,0.37458,0.35831],[0.47301,0.83648,0.2767],[-0.09762,0.65411,0.75007],[-0.90412,-0.15372,0.39866],
  [-0.21192,-0.85809,0.46773],[0.50023,-0.67441,0.54309],[0.58454,-0.11025,0.80384],[0.43737,0.45464,0.77589],
  [-0.04244,0.08332,0.99562],[-0.59625,0.22013,0.77203],[-0.50646,-0.39698,0.76545],[0.07057,-0.47847,0.87526],
];
const NORMALS_4 = [
  [0.52658,-0.35962,-0.77032],[0.15048,0.43598,0.88728],[0.4142,0.73826,-0.53237],[0.07515,0.91625,-0.3935],
  [-0.31615,0.93074,-0.18379],[-0.77382,0.62333,-0.11251],[-0.90084,0.42854,-0.06957],[-0.99894,-0.01097,0.04467],
  [-0.97976,-0.15767,-0.12332],[-0.91127,-0.36237,-0.19562],[-0.62407,-0.72094,-0.3013],[-0.31017,-0.80935,-0.49875],
  [0.14661,-0.81582,-0.55941],[-0.71652,-0.69436,-0.06689],[0.50397,-0.1142,-0.85614],[0.45549,0.87263,-0.17621],
  [-0.00501,-0.11437,-0.99343],[-0.10468,-0.3277,-0.93897],[0.56041,0.75259,-0.34576],[-0.06058,0.82163,-0.5668],
  [-0.30234,0.79701,-0.52285],[-0.67154,0.67074,-0.31486],[-0.7784,-0.12836,0.6145],[-0.92405,0.27838,-0.26199],
  [-0.69977,-0.55049,-0.45528],[-0.56825,-0.51719,-0.64001],[0.0541,-0.93286,-0.35614],[0.75838,0.57289,-0.31089],
  [0.00362,0.30503,-0.95234],[-0.06085,-0.98689,-0.14951],[0.63523,0.04548,-0.77098],[0.5217,0.24131,-0.81829],
  [0.2694,0.63542,-0.72364],[0.04568,0.67275,-0.73845],[-0.18051,0.67466,-0.71572],[-0.39713,0.63664,-0.66104],
  [-0.552,0.47251,-0.68704],[-0.77217,0.08309,-0.62996],[-0.66982,-0.11953,-0.73284],[-0.54045,-0.31844,-0.77878],
  [-0.38614,-0.52279,-0.75999],[-0.26147,-0.68857,-0.67639],[-0.01941,-0.6961,-0.71768],[0.30357,-0.48184,-0.82199],
  [0.68194,-0.19513,-0.7049],[-0.24489,-0.11656,-0.96252],[0.80076,-0.02298,-0.59855],[-0.37027,0.09558,-0.92399],
  [-0.33067,-0.32658,-0.88544],[-0.16322,-0.52758,-0.83368],[0.12639,-0.31315,-0.94126],[0.34955,-0.27223,-0.8965],
  [0.23992,-0.08583,-0.96699],[0.39085,0.08154,-0.91684],[0.25527,0.2687,-0.92879],[0.14625,0.48044,-0.86475],
  [-0.32602,0.47846,-0.81535],[-0.46968,-0.11252,-0.87564],[0.81844,-0.25852,-0.51315],[-0.47432,0.29224,-0.83043],
  [0.77894,0.39584,-0.48637],[0.61975,0.47471,-0.62499],[0.17238,0.85895,-0.48217],[-0.3795,0.84003,-0.38773],
  [-0.64245,0.59449,-0.48357],[-0.8673,0.2725,-0.41657],[-0.89795,-0.05613,-0.4365],[-0.7523,-0.36947,-0.54546],
  [-0.60646,-0.62483,-0.49173],[-0.36889,-0.78505,-0.49761],[-0.10455,-0.94218,-0.31838],[0.19306,-0.91294,-0.35954],
  [0.44089,-0.77983,-0.44439],[0.62793,-0.47937,-0.61311],[0.84372,-0.51234,-0.16016],[0.9773,-0.09856,-0.18752],
  [0.84629,0.52267,-0.10295],[0.67714,0.72132,-0.1455],[0.32096,0.87089,-0.37219],[-0.17898,0.91153,-0.37024],
  [-0.44717,0.8267,-0.34147],[-0.7032,0.49633,-0.50908],[-0.97718,0.06356,-0.20267],[-0.87817,-0.41294,0.24146],
  [-0.83583,-0.35855,-0.41573],[-0.49917,-0.69343,-0.51959],[-0.18879,-0.92375,-0.33323],[0.19225,-0.96936,-0.1529],
  [0.51594,-0.78391,-0.34539],[0.90592,-0.30095,-0.29787],[0.99111,-0.12775,0.03711],[0.99514,0.09842,-0.00438],
  [0.76012,0.64628,0.06737],[0.20522,0.95958,-0.19259],[-0.04275,0.97951,-0.19679],[-0.43802,0.89893,0.00849],
  [-0.82199,0.48079,-0.30524],[-0.89992,0.08171,-0.42834],[-0.92661,-0.14462,-0.3471],[-0.79366,-0.55779,-0.24284],
  [-0.43135,-0.84778,-0.30856],[-0.00549,-0.965,0.26219],[0.5879,-0.80403,-0.08894],[0.69949,-0.66769,-0.25477],
  [0.8893,0.3598,-0.28229],[0.78097,0.19704,0.59267],[0.52012,0.5067,0.68756],[0.40389,0.69396,0.59606],
  [-0.15498,0.89924,0.40909],[-0.65734,0.53717,0.52854],[-0.7462,0.33409,0.57583],[-0.62495,-0.04914,0.77912],
  [0.31814,-0.25471,0.91319],[-0.5559,0.40529,0.72575],[-0.79443,0.09941,0.59916],[-0.64036,-0.68946,0.33849],
  [-0.12671,-0.73409,0.66712],[0.10546,-0.78082,0.6158],[0.40799,-0.48092,0.77605],[0.69514,-0.54512,0.46865],
  [0.97319,-0.00649,0.22991],[0.94689,0.31751,-0.0508],[0.56358,0.82561,0.02718],[0.32577,0.94542,0.00695],
  [-0.17182,0.9851,-0.00781],[-0.67044,0.73994,0.05477],[-0.82298,0.55496,0.12132],[-0.96619,0.11786,0.22931],
  [-0.95377,-0.2947,0.05895],[-0.86439,-0.50273,-0.01001],[-0.53061,-0.84201,-0.09737],[-0.16262,-0.98408,0.07177],
  [0.08145,-0.99601,0.03644],[0.74598,-0.66596,0.00076],[0.94206,-0.32927,-0.06411],[0.9397,-0.28109,0.1948],
  [0.77121,0.55067,0.31936],[0.64135,0.73069,0.23402],[0.08068,0.99669,0.00988],[-0.04673,0.97664,0.20973],
  [-0.53108,0.821,0.20956],[-0.69582,0.65599,0.29243],[-0.97612,0.21671,-0.01491],[-0.96166,-0.14413,0.23331],
  [-0.77208,-0.61365,0.1653],[-0.4496,-0.83606,0.31443],[-0.3927,-0.91462,0.09625],[0.39059,-0.91947,0.04489],
  [0.58253,-0.7992,0.14813],[0.86643,-0.48981,0.09686],[0.90459,0.1115,0.41145],[0.95354,0.23233,0.19181],
  [0.49731,0.7708,0.39818],[0.19407,0.95632,0.21861],[0.42288,0.88228,0.2068],[-0.3738,0.84957,0.37217],
  [-0.5345,0.71402,0.4522],[-0.88183,0.23716,0.4076],[-0.90495,-0.01407,0.42529],[-0.75183,-0.51282,0.41446],
  [-0.50102,-0.69792,0.51176],[-0.23519,-0.92592,0.29555],[0.22898,-0.95394,0.19382],[0.73403,-0.6349,0.24106],
  [0.91375,-0.06325,-0.40132],[0.90574,-0.16149,0.39187],[0.85893,0.34245,0.38075],[0.62449,0.60758,0.49078],
  [0.28926,0.85748,0.42551],[0.06997,0.90217,0.42567],[-0.28618,0.9407,0.18216],[-0.57401,0.80512,-0.14931],
  [0.11126,0.09972,-0.98878],[-0.30539,-0.94423,-0.12316],[-0.60117,-0.78958,0.12316],[-0.29065,-0.81214,0.50592],
  [-0.06492,-0.87716,0.47578],[0.4083,-0.86222,0.29979],[0.5661,-0.72557,0.39126],[0.83936,-0.42739,0.33587],
  [0.8189,-0.04131,0.57245],[0.71978,0.415,0.5565],[0.88174,0.45027,0.14066],[0.40182,-0.89822,-0.17815],
  [-0.05402,0.79134,0.60898],[-0.29377,0.76399,0.57446],[-0.4508,0.61035,0.65135],[-0.63822,0.18669,0.74687],
  [-0.87287,-0.25713,0.41471],[-0.58726,-0.52171,0.61883],[-0.35366,-0.64197,0.68029],[0.04165,-0.61127,0.79032],
  [0.34834,-0.77918,0.52109],[0.49917,-0.62244,0.60283],[0.79002,-0.30383,0.5325],[0.66012,0.06073,0.7487],
  [0.60492,0.29416,0.73996],[0.3857,0.37935,0.84103],[0.23969,0.20788,0.94833],[0.01262,0.25853,0.96592],
  [-0.10056,0.45715,0.88369],[0.04697,0.62859,0.77632],[-0.43039,-0.44541,0.7851],[-0.43429,-0.19623,0.87914],
  [-0.25664,-0.33687,0.9059],[-0.13137,-0.15891,0.97851],[0.10238,-0.20877,0.97259],[0.19569,-0.45013,0.87126],
  [0.62732,-0.42315,0.65377],[0.68744,-0.17158,0.70568],[0.27592,-0.02125,0.96095],[0.45937,0.15747,0.87418],
  [0.28539,0.58318,0.76056],[-0.81217,0.4603,0.35846],[-0.18907,0.64122,0.7437],[-0.33887,0.47648,0.81125],
  [-0.92099,0.34719,0.17673],[0.04064,0.02447,0.99887],[-0.73913,-0.35375,0.57319],[-0.60351,-0.28662,0.74406],
  [-0.18868,-0.54706,0.81555],[-0.02605,-0.39782,0.91709],[0.2679,-0.64904,0.71202],[0.51825,-0.28489,0.80639],
  [0.49345,-0.06653,0.86722],[-0.32819,0.14025,0.93414],[0.32819,0.14025,0.93414],[-0.32819,0.14025,0.93414],
  [-0.32819,0.14025,0.93414],[-0.32819,0.14025,0.93414],
];

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(b) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < b.length; i++) c = CRC_TABLE[(c ^ b[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function encodePng(w, h, rgba) {
  const chunk = (type, data) => {
    const t = Buffer.from(type, 'ascii');
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
    return Buffer.concat([len, t, data, crcBuf]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function parsePal(buf, remapHex = null) {
  const pal = new Uint8Array(256 * 3);
  for (let i = 0; i < 256; i++) {
    const r = buf[i * 3], g = buf[i * 3 + 1], b = buf[i * 3 + 2];
    pal[i * 3] = (r << 2) | (r >> 4);
    pal[i * 3 + 1] = (g << 2) | (g >> 4);
    pal[i * 3 + 2] = (b << 2) | (b >> 4);
  }
  if (remapHex) {
    const tr = parseInt(remapHex.slice(1, 3), 16);
    const tg = parseInt(remapHex.slice(3, 5), 16);
    const tb = parseInt(remapHex.slice(5, 7), 16);
    for (let i = 16; i <= 31; i++) {
      const k = 1 - (i - 16) / 17.5;
      pal[i * 3] = Math.min(255, Math.round(tr * k));
      pal[i * 3 + 1] = Math.min(255, Math.round(tg * k));
      pal[i * 3 + 2] = Math.min(255, Math.round(tb * k));
    }
  }
  return pal;
}

function parseHva(buf) {
  const numFrames = buf.readUInt32LE(16);
  const numSecs = buf.readUInt32LE(20);
  const names = [];
  for (let s = 0; s < numSecs; s++) {
    names.push(buf.subarray(24 + s * 16, 24 + (s + 1) * 16).toString('ascii').replace(/\0.*$/, ''));
  }
  const mats = [];
  const off0 = 24 + numSecs * 16;
  for (let s = 0; s < numSecs; s++) {
    const mo = off0 + s * 48;
    const m = new Float32Array(12);
    for (let k = 0; k < 12; k++) m[k] = buf.readFloatLE(mo + k * 4);
    mats.push(m);
  }
  return { numFrames, numSecs, names, mats };
}

function parseVxl(buf) {
  if (buf.length < 802) throw new Error('VXL too short');
  const numLimbs = buf.readUInt32LE(20);
  const bodySize = buf.readUInt32LE(28);
  const limbHdrOff = 802;
  const bodyOff = limbHdrOff + numLimbs * 28;
  const footerOff = bodyOff + bodySize;
  const limbs = [];
  for (let i = 0; i < numLimbs; i++) {
    const ho = limbHdrOff + i * 28;
    const fo = footerOff + i * 92;
    const name = buf.subarray(ho, ho + 16).toString('ascii').replace(/\0.*$/, '');
    const spanStartOff = buf.readUInt32LE(fo);
    const spanDataOff = buf.readUInt32LE(fo + 8);
    const det = buf.readFloatLE(fo + 12) || 1.0;
    const mat = new Float32Array(12);
    for (let k = 0; k < 12; k++) mat[k] = buf.readFloatLE(fo + 16 + k * 4);
    const minB = [buf.readFloatLE(fo + 64), buf.readFloatLE(fo + 68), buf.readFloatLE(fo + 72)];
    const maxB = [buf.readFloatLE(fo + 76), buf.readFloatLE(fo + 80), buf.readFloatLE(fo + 84)];
    const sx = buf[fo + 88], sy = buf[fo + 89], sz = buf[fo + 90], normalsMode = buf[fo + 91];
    const voxels = [];
    const spanStartsBase = bodyOff + spanStartOff;
    const spanDataBase = bodyOff + spanDataOff;
    for (let y = 0; y < sy; y++) {
      for (let x = 0; x < sx; x++) {
        const idx = y * sx + x;
        const start = buf.readInt32LE(spanStartsBase + idx * 4);
        if (start === -1) continue;
        let p = spanDataBase + start;
        let z = 0;
        while (z < sz && p < footerOff) {
          const skip = buf[p++];
          z += skip;
          if (z >= sz) break;
          const cnt = buf[p++];
          for (let k = 0; k < cnt && z < sz; k++) {
            const color = buf[p++];
            const normal = buf[p++];
            voxels.push([x, y, z, color, normal]);
            z++;
          }
          p++;
        }
      }
    }
    limbs.push({ name, det, mat, minB, maxB, sx, sy, sz, normalsMode, voxels });
  }
  return limbs;
}

function getNormalTable(mode) {
  if (mode === 1) return NORMALS_1;
  if (mode === 2) return NORMALS_2;
  return NORMALS_4;
}

function gatherVxlPoints(vxlBuf, hvaBuf, extraOffset = [0, 0, 0]) {
  const limbs = parseVxl(vxlBuf);
  const hva = hvaBuf ? parseHva(hvaBuf) : null;
  const pts = [];
  for (let i = 0; i < limbs.length; i++) {
    const L = limbs[i];
    const m = (hva && i < hva.mats.length) ? hva.mats[i] : L.mat;
    const scX = (L.maxB[0] - L.minB[0]) / (L.sx || 1);
    const scY = (L.maxB[1] - L.minB[1]) / (L.sy || 1);
    const scZ = (L.maxB[2] - L.minB[2]) / (L.sz || 1);
    const tx = m[3] * L.det * scX + extraOffset[0];
    const ty = m[7] * L.det * scY + extraOffset[1];
    const tz = m[11] * L.det * scZ + extraOffset[2];
    const nTable = getNormalTable(L.normalsMode);
    for (const [vx, vy, vz, col, normIdx] of L.voxels) {
      const lx = L.minB[0] + (vx + 0.5) * scX;
      const ly = L.minB[1] + (vy + 0.5) * scY;
      const lz = L.minB[2] + (vz + 0.5) * scZ;
      const wx = m[0] * lx + m[1] * ly + m[2] * lz + tx;
      const wy = m[4] * lx + m[5] * ly + m[6] * lz + ty;
      const wz = m[8] * lx + m[9] * ly + m[10] * lz + tz;
      const nv = nTable[normIdx] || [0, 0, 1];
      const nx = m[0] * nv[0] + m[1] * nv[1] + m[2] * nv[2];
      const ny = m[4] * nv[0] + m[5] * nv[1] + m[6] * nv[2];
      const nz = m[8] * nv[0] + m[9] * nv[1] + m[10] * nv[2];
      pts.push({ wx, wy, wz, col, nx, ny, nz });
    }
  }
  return pts;
}

function renderVxlView(pts, pal, viewName, outPath, outW = 600, outH = 380) {
  if (!pts.length) return false;
  const proj = (p) => {
    if (viewName === 'side') return [p.wx, -p.wz, p.wy];
    if (viewName === 'front') return [-p.wy, -p.wz, p.wx];
    if (viewName === 'top') return [p.wx, p.wy, p.wz];
    const a = Math.PI * 0.25;
    const ca = Math.cos(a), sa = Math.sin(a);
    const pitch = Math.PI / 6;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const u = p.wx * ca + p.wy * sa;
    const toCamHoriz = p.wx * ca - p.wy * sa;
    const v = -(p.wz * cp - toCamHoriz * sp);
    const depth = p.wz * sp + toCamHoriz * cp;
    return [u, v, depth];
  };

  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  const projected = pts.map((p) => {
    const [u, v, d] = proj(p);
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
    return { u, v, d, p };
  });

  const pad = 28;
  const spanU = Math.max(1, maxU - minU);
  const spanV = Math.max(1, maxV - minV);
  const scale = Math.min((outW - pad * 2) / spanU, (outH - pad * 2) / spanV);
  const cx = outW * 0.5, cy = outH * 0.5;
  const midU = (minU + maxU) * 0.5, midV = (minV + maxV) * 0.5;

  const zBuf = new Float32Array(outW * outH).fill(-1e9);
  const img = Buffer.alloc(outW * outH * 4);
  const rSpl = Math.max(2, Math.min(7, Math.ceil(scale * 0.72)));

  const lx = 0.45, ly = -0.35, lz = 0.82;
  const lLen = Math.hypot(lx, ly, lz);
  const Lx = lx / lLen, Ly = ly / lLen, Lz = lz / lLen;

  for (const item of projected) {
    const sx = Math.round(cx + (item.u - midU) * scale);
    const sy = Math.round(cy + (item.v - midV) * scale);
    const { col, nx, ny, nz } = item.p;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    const dot = Math.max(0, (nx * Lx + ny * Ly + nz * Lz) / nLen);
    const shade = 0.52 + 0.62 * dot;
    const r = Math.min(255, Math.round(pal[col * 3] * shade));
    const g = Math.min(255, Math.round(pal[col * 3 + 1] * shade));
    const b = Math.min(255, Math.round(pal[col * 3 + 2] * shade));

    for (let dy = -rSpl; dy <= rSpl; dy++) {
      const py = sy + dy;
      if (py < 0 || py >= outH) continue;
      for (let dx = -rSpl; dx <= rSpl; dx++) {
        if (dx * dx + dy * dy > rSpl * rSpl) continue;
        const px = sx + dx;
        if (px < 0 || px >= outW) continue;
        const z = item.d + (rSpl - Math.hypot(dx, dy)) * 0.08;
        const pidx = py * outW + px;
        if (z > zBuf[pidx]) {
          zBuf[pidx] = z;
          img[pidx * 4] = r;
          img[pidx * 4 + 1] = g;
          img[pidx * 4 + 2] = b;
          img[pidx * 4 + 3] = 255;
        }
      }
    }
  }
  fs.writeFileSync(outPath, encodePng(outW, outH, img));
  return true;
}

function decodePcx(buf) {
  const bpp = buf[3];
  const xmin = buf.readUInt16LE(4), ymin = buf.readUInt16LE(6);
  const xmax = buf.readUInt16LE(8), ymax = buf.readUInt16LE(10);
  const w = xmax - xmin + 1, h = ymax - ymin + 1;
  const planes = buf[65], bpl = buf.readUInt16LE(66);
  const totalBytes = h * planes * bpl;
  const scan = new Uint8Array(totalBytes);
  let p = 128, out = 0;
  while (out < totalBytes && p < buf.length) {
    const v = buf[p++];
    if ((v & 0xC0) === 0xC0) {
      const run = v & 0x3F;
      const val = buf[p++];
      for (let k = 0; k < run && out < totalBytes; k++) scan[out++] = val;
    } else {
      scan[out++] = v;
    }
  }
  const rgba = Buffer.alloc(w * h * 4);
  if (planes === 1 && bpp === 8) {
    const palOff = buf.length - 768;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = scan[y * bpl + x];
        const di = (y * w + x) * 4;
        rgba[di] = buf[palOff + idx * 3];
        rgba[di + 1] = buf[palOff + idx * 3 + 1];
        rgba[di + 2] = buf[palOff + idx * 3 + 2];
        rgba[di + 3] = 255;
      }
    }
  } else if (planes === 3 && bpp === 8) {
    for (let y = 0; y < h; y++) {
      const rowBase = y * 3 * bpl;
      for (let x = 0; x < w; x++) {
        const di = (y * w + x) * 4;
        rgba[di] = scan[rowBase + x];
        rgba[di + 1] = scan[rowBase + bpl + x];
        rgba[di + 2] = scan[rowBase + 2 * bpl + x];
        rgba[di + 3] = 255;
      }
    }
  }
  return { w, h, rgba };
}

function decodeShpFrame(buf, frameIdx, pal, crop = true) {
  if (buf.length < 8) return null;
  const fullW = buf.readUInt16LE(2);
  const fullH = buf.readUInt16LE(4);
  const numFrames = buf.readUInt16LE(6);
  if (!fullW || !fullH || frameIdx >= numFrames) return null;
  const fh = 8 + frameIdx * 24;
  if (fh + 24 > buf.length) return null;
  const fx = buf.readUInt16LE(fh);
  const fy = buf.readUInt16LE(fh + 2);
  const cx = buf.readUInt16LE(fh + 4);
  const cy = buf.readUInt16LE(fh + 6);
  const flags = buf.readUInt32LE(fh + 8);
  const offset = buf.readUInt32LE(fh + 20);
  if (!offset || !cx || !cy || offset >= buf.length) return null;

  const idxBuf = new Uint8Array(cx * cy);
  if ((flags & 2) !== 0) {
    let p = offset;
    for (let y = 0; y < cy; y++) {
      if (p + 2 > buf.length) break;
      const lineLen = buf.readUInt16LE(p);
      const end = Math.min(buf.length, p + lineLen);
      p += 2;
      let x = 0;
      while (p < end && x < cx) {
        const b = buf[p++];
        if (b === 0) {
          const cnt = buf[p++] || 0;
          x += cnt;
        } else {
          idxBuf[y * cx + x] = b;
          x++;
        }
      }
      p = end;
    }
  } else {
    for (let i = 0; i < cx * cy && offset + i < buf.length; i++) idxBuf[i] = buf[offset + i];
  }

  if (crop) {
    let minX = cx, maxX = -1, minY = cy, maxY = -1;
    for (let y = 0; y < cy; y++) {
      for (let x = 0; x < cx; x++) {
        if (idxBuf[y * cx + x] !== 0) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX) return null;
    const cw = maxX - minX + 1, ch = maxY - minY + 1;
    const rgba = Buffer.alloc(cw * ch * 4);
    for (let y = 0; y < ch; y++) {
      for (let x = 0; x < cw; x++) {
        const ci = idxBuf[(minY + y) * cx + (minX + x)];
        if (ci === 0) continue;
        const di = (y * cw + x) * 4;
        rgba[di] = pal[ci * 3];
        rgba[di + 1] = pal[ci * 3 + 1];
        rgba[di + 2] = pal[ci * 3 + 2];
        rgba[di + 3] = 255;
      }
    }
    return { w: cw, h: ch, rgba };
  }

  const rgba = Buffer.alloc(fullW * fullH * 4);
  for (let y = 0; y < cy; y++) {
    for (let x = 0; x < cx; x++) {
      const ci = idxBuf[y * cx + x];
      if (ci === 0) continue;
      const gx = fx + x, gy = fy + y;
      if (gx >= fullW || gy >= fullH) continue;
      const di = (gy * fullW + gx) * 4;
      rgba[di] = pal[ci * 3];
      rgba[di + 1] = pal[ci * 3 + 1];
      rgba[di + 2] = pal[ci * 3 + 2];
      rgba[di + 3] = 255;
    }
  }
  return { w: fullW, h: fullH, rgba };
}

function alphaOver(dst, src, offX = 0, offY = 0) {
  for (let y = 0; y < src.h; y++) {
    const dy = y + offY;
    if (dy < 0 || dy >= dst.h) continue;
    for (let x = 0; x < src.w; x++) {
      const dx = x + offX;
      if (dx < 0 || dx >= dst.w) continue;
      const si = (y * src.w + x) * 4;
      if (src.rgba[si + 3] === 0) continue;
      const di = (dy * dst.w + dx) * 4;
      dst.rgba[di] = src.rgba[si];
      dst.rgba[di + 1] = src.rgba[si + 1];
      dst.rgba[di + 2] = src.rgba[si + 2];
      dst.rgba[di + 3] = 255;
    }
  }
}

function cropRgbaNonEmpty(img) {
  let minX = img.w, maxX = -1, minY = img.h, maxY = -1;
  for (let y = 0; y < img.h; y++) {
    for (let x = 0; x < img.w; x++) {
      if (img.rgba[(y * img.w + x) * 4 + 3] > 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX) return null;
  const cw = maxX - minX + 1, ch = maxY - minY + 1;
  const rgba = Buffer.alloc(cw * ch * 4);
  for (let y = 0; y < ch; y++) {
    const si = ((minY + y) * img.w + minX) * 4;
    img.rgba.copy(rgba, y * cw * 4, si, si + cw * 4);
  }
  return { w: cw, h: ch, rgba };
}

function decodeShpComposite(baseBuf, baseFrameIdx, overlayBufs, pal) {
  const baseFull = decodeShpFrame(baseBuf, baseFrameIdx, pal, false);
  if (!baseFull) return null;
  const canvas = { w: baseFull.w, h: baseFull.h, rgba: Buffer.alloc(baseFull.w * baseFull.h * 4) };
  for (const ov of overlayBufs) {
    if (!ov || !ov.under) continue;
    const f = decodeShpFrame(ov.buf, ov.frameIdx ?? 0, pal, false);
    if (f) alphaOver(canvas, f, Math.round((canvas.w - f.w) / 2), Math.round((canvas.h - f.h) / 2));
  }
  alphaOver(canvas, baseFull, 0, 0);
  for (const ov of overlayBufs) {
    if (!ov || ov.under) continue;
    const f = decodeShpFrame(ov.buf, ov.frameIdx ?? 0, pal, false);
    if (f) alphaOver(canvas, f, Math.round((canvas.w - f.w) / 2), Math.round((canvas.h - f.h) / 2));
  }
  return cropRgbaNonEmpty(canvas);
}

function upscaleNearest(img, factor) {
  if (factor <= 1) return img;
  const nw = img.w * factor, nh = img.h * factor;
  const out = Buffer.alloc(nw * nh * 4);
  for (let y = 0; y < nh; y++) {
    const sy = Math.floor(y / factor);
    for (let x = 0; x < nw; x++) {
      const sx = Math.floor(x / factor);
      const si = (sy * img.w + sx) * 4;
      const di = (y * nw + x) * 4;
      out[di] = img.rgba[si];
      out[di + 1] = img.rgba[si + 1];
      out[di + 2] = img.rgba[si + 2];
      out[di + 3] = img.rgba[si + 3];
    }
  }
  return { w: nw, h: nh, rgba: out };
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

function existsNonEmpty(p) {
  try {
    return fs.existsSync(p) && fs.statSync(p).size > 0;
  } catch {
    return false;
  }
}

function makeCroppedLocalSizeMap(srcMapPath, dstMapPath, maxTilesW = 76, maxTilesH = 76) {
  const raw = fs.readFileSync(srcMapPath, 'latin1');
  const m = raw.match(/LocalSize=(\d+),(\d+),(\d+),(\d+)/i);
  if (!m) return false;
  const lx = Number(m[1]), ly = Number(m[2]), lw = Number(m[3]), lh = Number(m[4]);
  const nw = Math.min(lw, maxTilesW);
  const nh = Math.min(lh, maxTilesH);
  const nlx = lx + Math.floor((lw - nw) / 2);
  const nly = ly + Math.floor((lh - nh) / 2);
  const patched = raw.replace(/LocalSize=\d+,\d+,\d+,\d+/i, `LocalSize=${nlx},${nly},${nw},${nh}`);
  fs.writeFileSync(dstMapPath, patched, 'latin1');
  return true;
}
// Pure-JS MIX reader for unencrypted expandmo94..99.mix (fast & zero stream lock)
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

function openUnencryptedMixes(mixNames) {
  const archives = [];
  for (const name of mixNames) {
    const p = path.join(GAME_DIR, name);
    if (!fs.existsSync(p)) continue;
    const fd = fs.openSync(p, 'r');
    const hdr = Buffer.alloc(10);
    fs.readSync(fd, hdr, 0, 10, 0);
    const flags = hdr.readUInt32LE(0);
    if ((flags & 0x00020000) !== 0) { fs.closeSync(fd); continue; }
    const count = hdr.readUInt16LE(4);
    const idx = Buffer.alloc(count * 12);
    fs.readSync(fd, idx, 0, count * 12, 10);
    const bodyStart = 10 + count * 12;
    const entries = new Map();
    for (let i = 0; i < count; i++) {
      const off = i * 12;
      const id = idx.readUInt32LE(off);
      const offset = idx.readUInt32LE(off + 4);
      const size = idx.readUInt32LE(off + 8);
      if (offset !== 0xFFFFFFFF && size !== 0xFFFFFFFF) entries.set(id, { offset, size });
    }
    archives.push({
      name,
      has: (fn) => entries.has(tsMixHash(fn)),
      read: (fn) => {
        const e = entries.get(tsMixHash(fn));
        if (!e) return null;
        const buf = Buffer.alloc(e.size);
        fs.readSync(fd, buf, 0, e.size, bodyStart + e.offset);
        return buf;
      },
      close: () => fs.closeSync(fd),
    });
  }
  return archives;
}

// Batch extract files: try pure-JS expandmo99..94 first, then CNCMaps.FileFormats VFS (for encrypted ra2/ra2md.mix + theater mixes)
function batchVfsExtract(tasks) {
  if (tasks.length === 0) return {};
  const results = {};
  const moMixes = openUnencryptedMixes(['expandmo99.mix','expandmo98.mix','expandmo97.mix','expandmo96.mix','expandmo95.mix','expandmo94.mix']);
  const remaining = [];
  for (const t of tasks) {
    let hit = null;
    for (const cand of t.candidates) {
      const mx = moMixes.find(m => m.has(cand));
      if (mx) {
        fs.mkdirSync(path.dirname(t.destPath), { recursive: true });
        fs.writeFileSync(t.destPath, mx.read(cand));
        hit = cand;
        break;
      }
    }
    if (hit) results[t.destPath] = hit;
    else remaining.push(t);
  }
  for (const m of moMixes) m.close();

  if (remaining.length === 0) return results;

  const tmpDir = path.join(CACHE_ROOT, '_tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  const reqFile = path.join(tmpDir, 'vfs_requests.json');
  const psFile = path.join(tmpDir, 'vfs_extract.ps1');
  const outFile = path.join(tmpDir, 'vfs_results.json');
  fs.writeFileSync(reqFile, JSON.stringify(remaining), 'utf8');

  const psMixes = MIX_ARCHIVES.map(m => `'${m}'`).join(',');
  const psTheater = THEATER_MIXES.map(m => `'${m}'`).join(',');
  const psScript = `
$ErrorActionPreference = 'Stop'
Add-Type -Path '${path.join(RENDERER_DIR, 'CNCMaps.Shared.dll')}'
Add-Type -Path '${path.join(RENDERER_DIR, 'CNCMaps.FileFormats.dll')}'
$vfs = New-Object CNCMaps.FileFormats.VirtualFileSystem.VirtualFileSystem
foreach ($m in @(${psMixes})) {
  $p = Join-Path '${GAME_DIR}' $m
  if (Test-Path $p) { $vfs.Add($p) | Out-Null }
}
$vfs.LoadMixes('${GAME_DIR}', [CNCMaps.Shared.EngineType]::YurisRevenge) | Out-Null
foreach ($tm in @(${psTheater})) {
  try { $vfs.Add($tm) | Out-Null } catch {}
}
$reqs = Get-Content -Raw -Encoding UTF8 '${reqFile}' | ConvertFrom-Json
$results = @{}
foreach ($t in $reqs) {
  $hit = $null
  foreach ($cand in $t.candidates) {
    if ($vfs.FileExists($cand)) {
      $vf = $vfs.Open($cand, [CNCMaps.FileFormats.FileFormat]::None, [CNCMaps.FileFormats.VirtualFileSystem.CacheMethod]::NoCache)
      if ($vf -ne $null -and $vf.CanRead) {
        $dir = Split-Path -Parent $t.destPath
        if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
        $fs = [System.IO.File]::Create($t.destPath)
        $vf.CopyTo($fs)
        $fs.Close()
        $vf.Close()
        $hit = $cand
        break
      }
      if ($vf -ne $null) { $vf.Close() }
    }
  }
  $results[$t.destPath] = $hit
}
$results | ConvertTo-Json -Compress | Set-Content -Encoding UTF8 '${outFile}'
`;
  fs.writeFileSync(psFile, psScript, 'utf8');
  execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psFile], { stdio: 'pipe' });
  const raw = fs.readFileSync(outFile, 'utf8').replace(/^\uFEFF/, '');
  return { ...results, ...JSON.parse(raw) };
}

// Parse .MAP INI & compute RA2 iso cell -> rendered PNG pixel coordinates
function parseMapMeta(mapPath, renderedPngPath) {
  const text = fs.readFileSync(mapPath, 'latin1');
  const secs = parseIniSections(text);
  const mapSec = secs.get('Map') || new Map();
  const basicSec = secs.get('Basic') || new Map();
  const sizeParts = (mapSec.get('Size') || '0,0,100,100').split(',').map(Number);
  const localParts = (mapSec.get('LocalSize') || '2,5,96,90').split(',').map(Number);
  const [lx, ly, lw, lh] = localParts;
  const fullW = sizeParts[2] || 100;

  let pngW = 0, pngH = 0;
  if (fs.existsSync(renderedPngPath)) {
    const hdr = fs.readFileSync(renderedPngPath).subarray(0, 24);
    pngW = hdr.readUInt32BE(16);
    pngH = hdr.readUInt32BE(20);
  }

  // CNCMaps LocalSize pixel transform:
  // Cell (cx, cy) -> iso rx = cx - cy + fullW - 1; ry = cx + cy
  // Pixel in full map: px_full = rx * 30, py_full = ry * 15 (before LocalSize crop)
  // LocalSize crop origin in CNCMaps: left = lx * 60, top = ly * 30? Wait: CNCMaps clip @(lx*60, ly*30; lw*60 x lh*30)
  // Verify with AEAGLESFLY: localParts = [2, 5, 96, 90] -> CNCMaps printed clip @(120,45;5760x2820)? Wait:
  // 2*60=120, 96*60=5760! And 5*30=150 vs 45 -> CNCMaps subtracts 105 or uses (ly*30 - ...)? We can still map rx/ry relative to map bounds!
  const cellToNorm = (cx, cy) => {
    const isoX = (cx - cy + fullW) * 30;
    const isoY = (cx + cy) * 15;
    const clipX = lx * 60;
    const clipY = Math.max(0, ly * 30 - 105);
    const clipW = lw * 60;
    const clipH = pngH || (lh * 30 + 120);
    return {
      cx, cy,
      px: Math.round(isoX - clipX),
      py: Math.round(isoY - clipY),
      nx: Number(((isoX - clipX) / (pngW || clipW)).toFixed(4)),
      ny: Number(((isoY - clipY) / (pngH || clipH)).toFixed(4)),
    };
  };

  const waypoints = {};
  const wpSec = secs.get('Waypoints');
  if (wpSec) {
    for (const [k, v] of wpSec.entries()) {
      const cell = Number(v);
      const cy = Math.floor(cell / 1000);
      const cx = cell % 1000;
      waypoints[k] = cellToNorm(cx, cy);
    }
  }

  const structures = [];
  const stSec = secs.get('Structures');
  if (stSec) {
    for (const [, v] of stSec.entries()) {
      const p = v.split(',');
      if (p.length >= 5) {
        const pt = cellToNorm(Number(p[3]), Number(p[4]));
        structures.push({ house: p[0], id: p[1], health: Number(p[2]), ...pt });
      }
    }
  }

  const units = [];
  const uSec = secs.get('Units');
  if (uSec) {
    for (const [, v] of uSec.entries()) {
      const p = v.split(',');
      if (p.length >= 5) {
        const pt = cellToNorm(Number(p[3]), Number(p[4]));
        units.push({ house: p[0], id: p[1], ...pt });
      }
    }
  }

  const infantry = [];
  const iSec = secs.get('Infantry');
  if (iSec) {
    for (const [, v] of iSec.entries()) {
      const p = v.split(',');
      if (p.length >= 5) {
        const pt = cellToNorm(Number(p[3]), Number(p[4]));
        infantry.push({ house: p[0], id: p[1], ...pt });
      }
    }
  }

  // Group structures by house to find key cluster centers for smart cropping
  const houseClusters = {};
  for (const s of structures) {
    if (s.house === 'Neutral' || s.house === 'Civilian') continue;
    if (!houseClusters[s.house]) houseClusters[s.house] = [];
    houseClusters[s.house].push(s);
  }
  const baseCenters = {};
  for (const [h, list] of Object.entries(houseClusters)) {
    const valid = list.filter(s => s.nx >= 0.02 && s.nx <= 0.98 && s.ny >= 0.02 && s.ny <= 0.98);
    if (!valid.length) continue;
    const avgX = valid.reduce((a, b) => a + b.px, 0) / valid.length;
    const avgY = valid.reduce((a, b) => a + b.py, 0) / valid.length;
    baseCenters[h] = {
      count: valid.length,
      px: Math.round(avgX),
      py: Math.round(avgY),
      nx: Number((avgX / (pngW || 1)).toFixed(4)),
      ny: Number((avgY / (pngH || 1)).toFixed(4)),
      keyIds: [...new Set(valid.map(x => x.id))].slice(0, 15),
    };
  }

  return {
    missionName: basicSec.get('Name') || null,
    playerHouse: basicSec.get('Player') || null,
    theater: mapSec.get('Theater') || 'Temperate',
    mapSize: sizeParts,
    localSize: localParts,
    pngWidth: pngW,
    pngHeight: pngH,
    waypointsCount: Object.keys(waypoints).length,
    structuresCount: structures.length,
    unitsCount: units.length,
    infantryCount: infantry.length,
    baseCenters,
    waypoints,
    keyStructures: structures.filter(s => s.house !== 'Neutral' && s.house !== 'Civilian').slice(0, 120),
    keyUnits: units.slice(0, 80),
  };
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
  // Default: 2..42
  return new Set(Array.from({ length: 41 }, (_, i) => i + 2));
}

async function main() {
  const args = process.argv.slice(2);
  const force = args.includes('--force');
  const mapsOnly = args.includes('--maps-only');
  const unitsOnly = args.includes('--units-only');
  const targetChapters = parseChapterFilter(args);

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  const gtUnits = JSON.parse(fs.readFileSync(GT_PATH, 'utf8')).units;

  fs.mkdirSync(path.join(CACHE_ROOT, '_palettes'), { recursive: true });
  fs.mkdirSync(path.join(CACHE_ROOT, '_ini'), { recursive: true });
  fs.mkdirSync(path.join(CACHE_ROOT, 'maps'), { recursive: true });
  fs.mkdirSync(path.join(CACHE_ROOT, 'units'), { recursive: true });

  // 1. Ensure palettes & artmo/rulesmo cached
  const baseFiles = [
    { candidates: ['unittem.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'unittem.pal') },
    { candidates: ['unitsno.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'unitsno.pal') },
    { candidates: ['uniturb.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'uniturb.pal') },
    { candidates: ['unitubn.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'unitubn.pal') },
    { candidates: ['unitdes.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'unitdes.pal') },
    { candidates: ['unitlun.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'unitlun.pal') },
    { candidates: ['cameo.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'cameo.pal') },
    { candidates: ['isotem.pal'], destPath: path.join(CACHE_ROOT, '_palettes', 'isotem.pal') },
    { candidates: ['artmo.ini'], destPath: path.join(CACHE_ROOT, '_ini', 'artmo.ini') },
    { candidates: ['rulesmo.ini'], destPath: path.join(CACHE_ROOT, '_ini', 'rulesmo.ini') },
  ].filter(t => force || !existsNonEmpty(t.destPath));

  if (baseFiles.length > 0) {
    console.log(`[extract_raw_visuals] Extracting ${baseFiles.length} base palettes/INIs...`);
    batchVfsExtract(baseFiles);
  }

  const artIni = parseIniSections(fs.readFileSync(path.join(CACHE_ROOT, '_ini', 'artmo.ini'), 'latin1'));
  const rulesIni = parseIniSections(fs.readFileSync(path.join(CACHE_ROOT, '_ini', 'rulesmo.ini'), 'latin1'));
  const unittemPalBuf = fs.readFileSync(path.join(CACHE_ROOT, '_palettes', 'unittem.pal'));
  const cameoPalBuf = fs.readFileSync(path.join(CACHE_ROOT, '_palettes', 'cameo.pal'));

  const selectedChapters = registry.chapters.filter(c => targetChapters.has(c.chapter_index));
  console.log(`[extract_raw_visuals] Processing ${selectedChapters.length} chapters: [${selectedChapters.map(c => c.chapter_index).join(', ')}]`);

  // 2. Gather maps & units to extract
  const mapEntries = new Map(); // mission_id -> { map_file, map_source }
  const unitEntries = new Map(); // unit_id -> debut entry

  for (const ch of selectedChapters) {
    const chMids = [
      ...(ch.missions || []).map(m => m.mission_id),
      ...(ch.visual_plan?.recommended_screenshot_maps || []).map(m => m.mission_id),
    ].filter(Boolean);
    for (const m of ch.visual_plan.recommended_screenshot_maps || []) {
      if (!mapEntries.has(m.mission_id)) mapEntries.set(m.mission_id, m);
    }
    const d = ch.debut_registry;
    for (const bucket of ['heroes', 'vehicles', 'aircraft', 'infantry', 'structures']) {
      for (const u of d[bucket] || []) {
        if (isGagUnit(u.id)) continue;
        if (!unitEntries.has(u.id)) unitEntries.set(u.id, { ...u, bucket, _chapterMids: chMids });
      }
    }
  }

  const vfsTasks = [];
  const mapStats = { total: mapEntries.size, rendered: 0, skippedCached: 0, failed: [] };

  // 2A. Maps
  if (!unitsOnly) {
    for (const [mid, m] of mapEntries.entries()) {
      const mDir = path.join(CACHE_ROOT, 'maps', mid);
      fs.mkdirSync(mDir, { recursive: true });
      const mapDest = path.join(mDir, `${mid}.map`);
      if (force || !fs.existsSync(mapDest)) {
        if (m.map_source && !m.map_source.includes('.mix/') && fs.existsSync(m.map_source)) {
          fs.copyFileSync(m.map_source, mapDest);
        } else {
          vfsTasks.push({ candidates: [m.map_file, `${mid}.map`, `${mid}.MAP`], destPath: mapDest });
        }
      }
    }
  }

  // 2B. Units
  const mapIniCache = new Map();
  const getMapIni = (mid) => {
    if (!mid) return null;
    if (mapIniCache.has(mid)) return mapIniCache.get(mid);
    const mp = path.join(CACHE_ROOT, 'maps', mid, `${mid}.map`);
    const parsed = fs.existsSync(mp) ? parseIniSections(fs.readFileSync(mp, 'latin1')) : null;
    mapIniCache.set(mid, parsed);
    return parsed;
  };

  const unitPlan = new Map();
  if (!mapsOnly) {
    for (const [uid, u] of unitEntries.entries()) {
      const gt = gtUnits[uid] || {};
      const rSec = rulesIni.get(uid);
      let mapUnitSec = null;
      if (!rSec || (!rSec.get('Image') && !artIni.get(uid))) {
        const candMids = [...new Set([...(u.first_seen_in_missions || []), ...(u._chapterMids || [])])];
        for (const mid of candMids) {
          const mIni = getMapIni(mid);
          if (mIni && mIni.has(uid)) {
            mapUnitSec = mIni.get(uid);
            break;
          }
        }
      }
      const imgKey = (
        rSec?.get('Image') ||
        mapUnitSec?.get('Image') ||
        gt.image ||
        (u.visual?.image_key && u.visual.image_key !== uid ? u.visual.image_key : null) ||
        uid
      ).trim();
      const aSec = artIni.get(imgKey) || artIni.get(uid);
      const trueImg = (aSec?.get('Image') || imgKey).trim();
      const effectiveRSec = rSec || mapUnitSec || rulesIni.get(trueImg) || rulesIni.get(imgKey);
      const isVoxel = /^yes|true$/i.test(aSec?.get('Voxel') || '') || Boolean(gt.voxel) || u.visual?.model_type === 'VXL';
      const hasTurret = /^yes|true$/i.test(effectiveRSec?.get('Turret') || '');
      const turretAnim = effectiveRSec?.get('TurretAnim')?.trim() || null;
      const turretAnimIsVxl = /^yes|true$/i.test(effectiveRSec?.get('TurretAnimIsVoxel') || '');
      const activeAnim = aSec?.get('ActiveAnim')?.trim() || null;
      const activeAnim2 = aSec?.get('ActiveAnimTwo')?.trim() || null;
      const activeAnim3 = aSec?.get('ActiveAnimThree')?.trim() || null;
      const specialAnim = aSec?.get('SpecialAnim')?.trim() || null;
      const idleAnim = aSec?.get('IdleAnim')?.trim() || null;
      const superAnim = aSec?.get('SuperAnim')?.trim() || null;
      const buildupName = aSec?.get('Buildup')?.trim() || null;
      const bibName = aSec?.get('BibShape')?.trim() || null;
      const turretOff = Number(aSec?.get('TurretOffset') || 0) || 0;
      const newTheater = /^yes|true$/i.test(aSec?.get('NewTheater') || '');
      const cameoName = aSec?.get('CameoPCX') || aSec?.get('Cameo') || gt.cameo || u.visual?.cameo_filename || null;

      const uDir = path.join(CACHE_ROOT, 'units', uid);
      const rawDir = path.join(uDir, 'raw');
      fs.mkdirSync(rawDir, { recursive: true });

      const plan = { uid, u, gt, rSec: effectiveRSec, imgKey, trueImg, isVoxel, hasTurret, turretAnim, turretAnimIsVxl, activeAnim, activeAnim2, activeAnim3, specialAnim, idleAnim, superAnim, buildupName, bibName, turretOff, newTheater, cameoName, files: {} };
      unitPlan.set(uid, plan);

      if (isVoxel) {
        const vxlPath = path.join(rawDir, `${trueImg}.vxl`);
        const hvaPath = path.join(rawDir, `${trueImg}.hva`);
        plan.files.vxl = vxlPath;
        plan.files.hva = hvaPath;
        if (force || !fs.existsSync(vxlPath)) {
          vfsTasks.push({ candidates: [`${trueImg}.vxl`, `${imgKey}.vxl`, `${uid}.vxl`], destPath: vxlPath });
        }
        if (force || !fs.existsSync(hvaPath)) {
          vfsTasks.push({ candidates: [`${trueImg}.hva`, `${imgKey}.hva`, `${uid}.hva`], destPath: hvaPath });
        }
        // Always probe tur & barl VXL/HVA (not gated on Turret=yes)
        const turVxl = path.join(rawDir, `${trueImg}tur.vxl`);
        const turHva = path.join(rawDir, `${trueImg}tur.hva`);
        const barlVxl = path.join(rawDir, `${trueImg}barl.vxl`);
        const barlHva = path.join(rawDir, `${trueImg}barl.hva`);
        plan.files.turVxl = turVxl;
        plan.files.turHva = turHva;
        plan.files.barlVxl = barlVxl;
        plan.files.barlHva = barlHva;
        if (force || !fs.existsSync(turVxl)) vfsTasks.push({ candidates: [`${trueImg}tur.vxl`, `${imgKey}tur.vxl`, `${uid}tur.vxl`], destPath: turVxl });
        if (force || !fs.existsSync(turHva)) vfsTasks.push({ candidates: [`${trueImg}tur.hva`, `${imgKey}tur.hva`, `${uid}tur.hva`], destPath: turHva });
        if (force || !fs.existsSync(barlVxl)) vfsTasks.push({ candidates: [`${trueImg}barl.vxl`, `${imgKey}barl.vxl`, `${uid}barl.vxl`], destPath: barlVxl });
        if (force || !fs.existsSync(barlHva)) vfsTasks.push({ candidates: [`${trueImg}barl.hva`, `${imgKey}barl.hva`, `${uid}barl.hva`], destPath: barlHva });
      } else {
        const shpPath = path.join(rawDir, `${trueImg}.shp`);
        plan.files.shp = shpPath;
        if (force || !existsNonEmpty(shpPath)) {
          const cands = [`${trueImg}.shp`, `${imgKey}.shp`, `${uid}.shp`];
          if (u.visual?.model_filename && u.visual.model_filename.toLowerCase().endsWith('.shp')) {
            cands.unshift(u.visual.model_filename);
          }
          for (const base of [trueImg, imgKey, uid]) {
            if (base.length >= 3) {
              for (const tc of THEATER_CHARS) cands.push(`${base[0]}${tc}${base.slice(2)}.shp`);
            }
          }
          vfsTasks.push({ candidates: [...new Set(cands)], destPath: shpPath });
        }
        if (buildupName) {
          const mkPath = path.join(rawDir, 'buildup.shp');
          plan.files.buildupShp = mkPath;
          if (force || !existsNonEmpty(mkPath)) {
            const mkCands = [`${buildupName}.shp`];
            if (buildupName.length >= 3) {
              for (const tc of THEATER_CHARS) mkCands.push(`${buildupName[0]}${tc}${buildupName.slice(2)}.shp`);
            }
            vfsTasks.push({ candidates: [...new Set(mkCands)], destPath: mkPath });
          }
        }
        if (bibName) {
          const bibPath = path.join(rawDir, 'bib.shp');
          plan.files.bibShp = bibPath;
          if (force || !existsNonEmpty(bibPath)) {
            const bibCands = [`${bibName}.shp`];
            if (bibName.length >= 3) {
              for (const tc of THEATER_CHARS) bibCands.push(`${bibName[0]}${tc}${bibName.slice(2)}.shp`);
            }
            vfsTasks.push({ candidates: [...new Set(bibCands)], destPath: bibPath });
          }
        }
        // Fallback & active-layer SHP/VXL for structures using TurretAnim / ActiveAnim* / SpecialAnim / IdleAnim / SuperAnim
        const altAnims = [turretAnim, activeAnim, activeAnim2, activeAnim3, specialAnim, idleAnim, superAnim]
          .filter(x => x && !/^DUMMY/i.test(x))
          .map(x => (artIni.get(x)?.get('Image') || x).trim());
        if (altAnims.length > 0) {
          const altExt = turretAnimIsVxl ? '.vxl' : '.shp';
          const altDest = path.join(rawDir, `fallback_anim${altExt}`);
          plan.files.fallbackAnim = altDest;
          if (force || !existsNonEmpty(altDest)) {
            const aCands = [];
            for (const an of altAnims) {
              aCands.push(`${an}${altExt}`);
              if (an.length >= 3) {
                for (const tc of THEATER_CHARS) aCands.push(`${an[0]}${tc}${an.slice(2)}${altExt}`);
              }
            }
            vfsTasks.push({ candidates: [...new Set(aCands)], destPath: altDest });
          }
        }
      }

      if (cameoName) {
        const camExt = path.extname(cameoName).toLowerCase() || '.pcx';
        const camDest = path.join(rawDir, `cameo_raw${camExt}`);
        plan.files.cameoRaw = camDest;
        if (force || !fs.existsSync(camDest)) {
          vfsTasks.push({ candidates: [cameoName, cameoName.replace(/\.pcx$/i, '.shp')], destPath: camDest });
        }
      }
    }
  }

  if (vfsTasks.length > 0) {
    console.log(`[extract_raw_visuals] Batch extracting ${vfsTasks.length} raw assets via CNCMaps VFS...`);
    batchVfsExtract(vfsTasks);
  }

  // 3. Render Maps via CNCMaps.Renderer.exe
  if (!unitsOnly) {
    for (const [mid] of mapEntries.entries()) {
      const mDir = path.join(CACHE_ROOT, 'maps', mid);
      const mapPath = path.join(mDir, `${mid}.map`);
      const pngOut = path.join(mDir, `${mid}_local.png`);
      const metaOut = path.join(mDir, `${mid}_meta.json`);
      if (!fs.existsSync(mapPath)) {
        mapStats.failed.push(`${mid} (missing .map)`);
        continue;
      }
      if (!force && existsNonEmpty(pngOut) && existsNonEmpty(metaOut)) {
        mapStats.skippedCached++;
        continue;
      }
      try {
        console.log(`[extract_raw_visuals] Rendering MAP ${mid}...`);
        const mapIniTxt = fs.readFileSync(mapPath, 'utf8');
        const ambMatch = mapIniTxt.match(/\[Lighting\][\s\S]*?\bAmbient\s*=\s*([0-9.+-]+)/i);
        const ignoreLighting = ambMatch && Number(ambMatch[1]) <= 0.05 ? ['-n'] : [];
        try {
          execFileSync(
            RENDERER_EXE,
            ['-M', MO_CONFIG_XML, '-m', GAME_DIR, '-p', ...ignoreLighting, '-i', mapPath, '-d', mDir, '-o', `${mid}_local`, '-f'],
            { cwd: RENDERER_DIR, stdio: 'pipe' }
          );
          const meta = parseMapMeta(mapPath, pngOut);
          fs.writeFileSync(metaOut, JSON.stringify(meta, null, 2), 'utf8');
        } catch (err1) {
          // Fallback for oversized maps (>40MP causing 32-bit CNCMaps OOM): render cropped LocalSize window
          const croppedMap = path.join(mDir, `${mid}_crop.map`);
          if (!makeCroppedLocalSizeMap(mapPath, croppedMap, 72, 72)) throw err1;
          console.log(`  [fallback] Cropped LocalSize render for oversized map ${mid}...`);
          execFileSync(
            RENDERER_EXE,
            ['-M', MO_CONFIG_XML, '-m', GAME_DIR, '-p', ...ignoreLighting, '-i', croppedMap, '-d', mDir, '-o', `${mid}_local`, '-f'],
            { cwd: RENDERER_DIR, stdio: 'pipe' }
          );
          const meta = parseMapMeta(croppedMap, pngOut);
          fs.writeFileSync(metaOut, JSON.stringify(meta, null, 2), 'utf8');
        }
        mapStats.rendered++;
      } catch (err) {
        mapStats.failed.push(`${mid}: ${err.message}`);
      }
    }
  }

  // 4. Render Unit VXL 4-views, SHP frames, and Cameos
  const unitStats = {
    total: unitEntries.size,
    vxlRendered: 0,
    shpRendered: 0,
    cameoDecoded: 0,
    officialCopied: 0,
    missingModel: [],
  };

  if (!mapsOnly) {
    for (const [uid, plan] of unitPlan.entries()) {
      const uDir = path.join(CACHE_ROOT, 'units', uid);
      const side = resolveUnitSide(uid, plan.u, plan.gt, 'Neutral', plan.rSec);
      const remapHex = FACTION_REMAP_HEX[side] || FACTION_REMAP_HEX.Neutral;
      const pal = parsePal(unittemPalBuf, remapHex);

      // Copy official art references if any
      const officialRefs = plan.u.visual?.official_assets || [];
      if (officialRefs.length > 0) unitStats.officialCopied++;

      // Decode cameo
      const cameoPng = path.join(uDir, 'cameo.png');
      if ((force || !fs.existsSync(cameoPng)) && plan.files.cameoRaw && fs.existsSync(plan.files.cameoRaw)) {
        try {
          const cBuf = fs.readFileSync(plan.files.cameoRaw);
          if (plan.files.cameoRaw.toLowerCase().endsWith('.pcx') && cBuf[0] === 0x0A) {
            const pcx = decodePcx(cBuf);
            const up = upscaleNearest(pcx, 2);
            fs.writeFileSync(cameoPng, encodePng(up.w, up.h, up.rgba));
            unitStats.cameoDecoded++;
          } else {
            const camPal = parsePal(cameoPalBuf, null);
            const fr = decodeShpFrame(cBuf, 0, camPal, false);
            if (fr) {
              const up = upscaleNearest(fr, 2);
              fs.writeFileSync(cameoPng, encodePng(up.w, up.h, up.rgba));
              unitStats.cameoDecoded++;
            }
          }
        } catch {}
      } else if (fs.existsSync(cameoPng)) {
        unitStats.cameoDecoded++;
      }

      // Render VXL 4-view OR SHP sprites
      let modelOk = false;
      if (plan.isVoxel) {
        const vxlDir = path.join(uDir, 'vxl_views');
        fs.mkdirSync(vxlDir, { recursive: true });
        const views = ['side', 'front', 'top', 'iso'];
        const allExist = !force && views.every(v => fs.existsSync(path.join(vxlDir, `${v}.png`)));
        if (allExist) {
          modelOk = true;
          unitStats.vxlRendered++;
        } else if (fs.existsSync(plan.files.vxl)) {
          try {
            const hullPts = gatherVxlPoints(
              fs.readFileSync(plan.files.vxl),
              fs.existsSync(plan.files.hva) ? fs.readFileSync(plan.files.hva) : null
            );
            const vxlTurOff = plan.turretOff * 0.18;
            let turPts = [];
            if (plan.files.turVxl && fs.existsSync(plan.files.turVxl)) {
              turPts = gatherVxlPoints(
                fs.readFileSync(plan.files.turVxl),
                fs.existsSync(plan.files.turHva) ? fs.readFileSync(plan.files.turHva) : null,
                [vxlTurOff, 0, 0]
              );
            }
            let barlPts = [];
            if (plan.files.barlVxl && fs.existsSync(plan.files.barlVxl)) {
              barlPts = gatherVxlPoints(
                fs.readFileSync(plan.files.barlVxl),
                fs.existsSync(plan.files.barlHva) ? fs.readFileSync(plan.files.barlHva) : null,
                [vxlTurOff, 0, 0]
              );
            }
            const allPts = [...hullPts, ...turPts, ...barlPts];
            for (const v of views) {
              renderVxlView(allPts, pal, v, path.join(vxlDir, `${v}.png`), 600, 380);
            }
            modelOk = true;
            unitStats.vxlRendered++;
          } catch (err) {
            unitStats.missingModel.push(`${uid} (VXL err: ${err.message})`);
          }
        } else {
          unitStats.missingModel.push(`${uid} (${plan.trueImg}.vxl missing)`);
        }
      } else {
        const shpDir = path.join(uDir, 'shp_views');
        fs.mkdirSync(shpDir, { recursive: true });
        const f0Path = path.join(shpDir, 'frame0.png');
        if (!force && existsNonEmpty(f0Path)) {
          modelOk = true;
          unitStats.shpRendered++;
        } else {
          const shpSource = [plan.files.shp, plan.files.fallbackAnim].find(p => p && p.endsWith('.shp') && existsNonEmpty(p));
          if (shpSource || (plan.files.buildupShp && existsNonEmpty(plan.files.buildupShp))) {
            try {
              let f0 = null;
              const bibOv = (plan.files.bibShp && existsNonEmpty(plan.files.bibShp))
                ? [{ buf: fs.readFileSync(plan.files.bibShp), frameIdx: 0, under: true }]
                : [];

              // For structures: prefer Buildup final assembled color frame (numFrames/2 - 1) + BibShape underlayer
              if (plan.u.bucket === 'structures' && plan.files.buildupShp && existsNonEmpty(plan.files.buildupShp)) {
                const mkBuf = fs.readFileSync(plan.files.buildupShp);
                const mkFrames = mkBuf.readUInt16LE(6);
                if (mkFrames >= 4) {
                  f0 = decodeShpComposite(mkBuf, Math.floor(mkFrames / 2) - 1, bibOv, pal);
                }
              }

              // Fallback / non-structure SHP decoding (with Bib + fallbackAnim overlay for structures without Buildup)
              if (!f0 && shpSource) {
                const sBuf = fs.readFileSync(shpSource);
                const numFrames = sBuf.readUInt16LE(6);
                if (plan.u.bucket === 'structures') {
                  const overlays = [...bibOv];
                  if (plan.files.fallbackAnim && plan.files.fallbackAnim !== shpSource && plan.files.fallbackAnim.endsWith('.shp') && existsNonEmpty(plan.files.fallbackAnim)) {
                    overlays.push({ buf: fs.readFileSync(plan.files.fallbackAnim), frameIdx: 0, under: false });
                  }
                  f0 = decodeShpComposite(sBuf, 0, overlays, pal);
                } else {
                  f0 = decodeShpFrame(sBuf, 0, pal, true);
                }
                if (!f0) {
                  for (let fi = 1; fi < Math.min(numFrames, 24); fi++) {
                    f0 = decodeShpFrame(sBuf, fi, pal, true);
                    if (f0) break;
                  }
                }
                if (!f0 && plan.files.fallbackAnim && plan.files.fallbackAnim !== shpSource && plan.files.fallbackAnim.endsWith('.shp') && existsNonEmpty(plan.files.fallbackAnim)) {
                  const fBuf = fs.readFileSync(plan.files.fallbackAnim);
                  const fnf = fBuf.readUInt16LE(6);
                  for (let fi = 0; fi < Math.min(fnf, 24); fi++) {
                    f0 = decodeShpFrame(fBuf, fi, pal, true);
                    if (f0) break;
                  }
                }
              }
              if (f0) {
                const scale = (plan.u.bucket === 'infantry' || plan.u.bucket === 'heroes') ? 3 : 2;
                const up = upscaleNearest(f0, scale);
                fs.writeFileSync(f0Path, encodePng(up.w, up.h, up.rgba));
                if ((plan.u.bucket === 'infantry' || plan.u.bucket === 'heroes') && shpSource) {
                  const sBuf = fs.readFileSync(shpSource);
                  const numFrames = sBuf.readUInt16LE(6);
                  if (numFrames >= 8) {
                    for (let d = 0; d < 8; d++) {
                      const fd = decodeShpFrame(sBuf, d, pal, true);
                      if (fd) {
                        const dup = upscaleNearest(fd, 2);
                        fs.writeFileSync(path.join(shpDir, `dir_${d}.png`), encodePng(dup.w, dup.h, dup.rgba));
                      }
                    }
                  }
                }
                modelOk = true;
                unitStats.shpRendered++;
              } else {
                unitStats.missingModel.push(`${uid} (empty SHP all frames)`);
              }
            } catch (err) {
              unitStats.missingModel.push(`${uid} (SHP err: ${err.message})`);
            }
          } else {
            unitStats.missingModel.push(`${uid} (${plan.trueImg}.shp missing)`);
          }
        }
      }

      const meta = {
        id: uid,
        name_zh: plan.u.name_zh,
        name_en: plan.u.name_en,
        side: plan.u.side,
        bucket: plan.u.bucket,
        category: plan.u.category,
        modelType: plan.isVoxel ? 'VXL' : 'SHP',
        imageKey: plan.trueImg,
        hasCameo: fs.existsSync(cameoPng),
        modelRendered: modelOk,
        officialAssets: officialRefs,
      };
      fs.writeFileSync(path.join(uDir, 'unit_meta.json'), JSON.stringify(meta, null, 2), 'utf8');
    }
  }

  const manifest = {
    generated_at: new Date().toISOString(),
    chapters_processed: selectedChapters.map(c => c.chapter_index),
    maps: mapStats,
    units: unitStats,
  };
  fs.writeFileSync(path.join(CACHE_ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  console.log('\n[extract_raw_visuals] DONE:', JSON.stringify(manifest, null, 2));
}

main().catch((err) => {
  console.error('[extract_raw_visuals] FATAL:', err);
  process.exit(1);
});
