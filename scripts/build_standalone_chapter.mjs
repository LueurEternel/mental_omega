import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import JSZip from 'jszip';
import { XMLValidator } from 'fast-xml-parser';
import {
  AlignmentType,
  Document,
  Footer,
  HeadingLevel,
  ImageRun,
  LineRuleType,
  Packer,
  PageBreak,
  PageNumber,
  Paragraph,
  TextRun,
} from 'docx';

const PROJECT_ROOT = 'D:\\mental_omega_novel';
const OUT_BOOK_ROOT = path.join(PROJECT_ROOT, '心灵终结_图文小说版');
const CACHE_ROOT = path.join(PROJECT_ROOT, 'visual_cache');
const RENDERED_ASSETS_ROOT = path.join(CACHE_ROOT, 'rendered_assets');
const BUILD_CACHE_DIR = path.join(CACHE_ROOT, 'build_cache');
const REGISTRY_PATH = path.join(PROJECT_ROOT, 'sources', 'chapter_debut_registry.json');
const SAMPLE_CH1_MD = path.join(PROJECT_ROOT, 'Sample_赤色黎明_图文样板版.md');

const PARTS_META = {
  '01_allied': {
    dirName: '01_第一部_盟军篇',
    partTitle: '第一部 · 同盟国联军篇',
    partSub: 'Allied Nations — 精密科学、自由壁垒与悖论之翼',
    color: '1B4F72',
  },
  '02_soviet': {
    dirName: '02_第二部_苏联篇',
    partTitle: '第二部 · 苏维埃联盟篇',
    partSub: 'Soviet Union — 赤色洪流、钢铁悲歌与星海余烬',
    color: '7B241C',
  },
  '03_epsilon': {
    dirName: '03_第三部_厄普西隆篇',
    partTitle: '第三部 · 厄普西隆军篇',
    partSub: 'Epsilon Army — 暗影帝国、心灵造物与唯一意志',
    color: '4A235A',
  },
  '04_foehn': {
    dirName: '04_第四部_焚风篇',
    partTitle: '第四部 · 焚风反抗军篇',
    partSub: 'Foehn Revolt — 时空孤岛、三翼协同与自由之风',
    color: '117864',
  },
};

function stripBom(s) {
  return s.charCodeAt(0) === 0xfeff ? s.slice(1) : s;
}

function countCJK(text) {
  const m = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  return m ? m.length : 0;
}

function getLocalChapterIndex(ch, registry) {
  const partChapters = (registry?.chapters || []).filter(c => c.part === ch.part);
  const idx = partChapters.findIndex(c => c.chapter_index === ch.chapter_index);
  if (idx >= 0) return idx + 1;
  const m = String(ch.chapter_title_zh || '').match(/^第(\d+)章/);
  return m ? Number(m[1]) : ch.chapter_index;
}

function getChapterFileStem(ch, registry) {
  const localIdx = getLocalChapterIndex(ch, registry);
  const chPad = String(localIdx).padStart(2, '0');
  const rawTitle = (ch.chapter_title_zh || '').replace(/^第\d+章\s*/, '').trim();
  const safeTitle = rawTitle.replace(/[\\/:*?"<>|]/g, '_');
  return `第${chPad}章_${safeTitle}`;
}

function tokenizeInline(text) {
  const tokens = [];
  const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
  let last = 0;
  let m;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) tokens.push({ kind: 'text', value: text.slice(last, m.index) });
    const raw = m[0];
    if (raw.startsWith('`')) tokens.push({ kind: 'code', value: raw.slice(1, -1) });
    else if (raw.startsWith('**')) tokens.push({ kind: 'bold', value: raw.slice(2, -2) });
    else tokens.push({ kind: 'italic', value: raw.slice(1, -1) });
    last = pattern.lastIndex;
  }
  if (last < text.length) tokens.push({ kind: 'text', value: text.slice(last) });
  return tokens;
}

function buildDocxRuns(text, opts = {}) {
  const baseFont = opts.font || 'SimSun';
  const baseSize = opts.size || 22;
  const baseColor = opts.color || '1F2428';
  const tokens = tokenizeInline(text);
  if (tokens.length === 0) {
    return [new TextRun({ text: '', font: { name: baseFont, eastAsia: baseFont }, size: baseSize })];
  }
  return tokens.map((t) => {
    if (t.kind === 'code') {
      return new TextRun({
        text: t.value,
        font: { name: 'Consolas', eastAsia: baseFont },
        size: Math.max(16, baseSize - 2),
        color: '2C3E50',
      });
    }
    if (t.kind === 'bold') {
      return new TextRun({
        text: t.value,
        bold: true,
        font: { name: baseFont, eastAsia: baseFont },
        size: baseSize,
        color: baseColor,
      });
    }
    if (t.kind === 'italic') {
      return new TextRun({
        text: t.value,
        italics: true,
        font: { name: baseFont, eastAsia: baseFont },
        size: baseSize,
        color: baseColor,
      });
    }
    return new TextRun({
      text: t.value,
      bold: Boolean(opts.bold),
      italics: Boolean(opts.italics),
      font: { name: baseFont, eastAsia: baseFont },
      size: baseSize,
      color: baseColor,
    });
  });
}

function parseMarkdownBlocks(rawMd) {
  const lines = stripBom(rawMd).replace(/<!--[\s\S]*?-->/g, '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) { i++; continue; }

    if (/^---+\s*$/.test(trimmed) || /^\*\s*\*\s*\*\s*$/.test(trimmed)) {
      blocks.push({ type: 'hr' });
      i++;
      continue;
    }

    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      blocks.push({ type: 'image', alt: imgMatch[1].trim(), src: imgMatch[2].trim() });
      i++;
      continue;
    }

    const hm = line.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      blocks.push({ type: 'heading', level: hm[1].length, text: hm[2].trim() });
      i++;
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const q = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        q.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', text: q.join(' ') });
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'list', ordered: false, items });
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, '').trim());
        i++;
      }
      blocks.push({ type: 'list', ordered: true, items });
      continue;
    }

    const para = [];
    while (i < lines.length) {
      const c = lines[i];
      const ct = c.trim();
      if (!ct || /^---+\s*$/.test(ct) || /^#{1,4}\s+/.test(c) || /^>\s?/.test(ct) || /^\s*[-*]\s+/.test(c) || /^\s*\d+\.\s+/.test(c) || /^!\[([^\]]*)\]\(([^)]+)\)$/.test(ct)) {
        break;
      }
      para.push(ct);
      i++;
    }
    if (para.length > 0) blocks.push({ type: 'paragraph', text: para.join(' ') });
  }
  return blocks;
}

function getPngDimensions(buf) {
  if (buf.length < 24 || buf[0] !== 0x89 || buf[1] !== 0x50) {
    throw new Error('Invalid PNG buffer');
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function resolveChapterImageAbs(imgRef, chPad) {
  const candidates = [
    path.resolve(BUILD_CACHE_DIR, imgRef),
    path.resolve(PROJECT_ROOT, imgRef),
    path.resolve(RENDERED_ASSETS_ROOT, `ch${chPad}`, imgRef),
  ];
  for (const cand of candidates) {
    if (fs.existsSync(cand) && fs.statSync(cand).isFile()) return cand;
  }
  return candidates[1];
}

function buildAppendixMarkdownForChapter(ch) {
  const chPad = String(ch.chapter_index).padStart(2, '0');
  const assetsAbs = path.join(RENDERED_ASSETS_ROOT, `ch${chPad}`);

  if (ch.chapter_index === 1 && fs.existsSync(SAMPLE_CH1_MD)) {
    const sample = stripBom(fs.readFileSync(SAMPLE_CH1_MD, 'utf8')).replace(/\r\n/g, '\n');
    const idx = sample.indexOf('## 本章战场与首发装备图鉴');
    if (idx >= 0) {
      const appendix = sample.slice(idx);
      const imgCount = (appendix.match(/!\[[^\]]*\]\([^)]+\)/g) || []).length;
      return { md: appendix.trim(), plateCount: imgCount || 14 };
    }
  }

  const platesJsonPath = path.join(assetsAbs, `ch${chPad}_plates.json`);
  if (!fs.existsSync(platesJsonPath)) {
    return { md: '', plateCount: 0 };
  }
  const manifest = JSON.parse(fs.readFileSync(platesJsonPath, 'utf8'));
  const plates = manifest.plates || [];
  if (plates.length === 0) return { md: '', plateCount: 0 };

  const mapPlates = plates.filter(p => p.section === 'map');
  const bpPlates = plates.filter(p => p.section === 'blueprint');
  const cardPlates = plates.filter(p => p.section === 'card');

  const toMdSrc = (p) => {
    const rel = String(p.relPath || '').replace(/\\/g, '/').replace(new RegExp(`^assets/ch${chPad}/`), '');
    return `../rendered_assets/ch${chPad}/${rel}`;
  };

  const lines = [
    '## 本章战场与首发装备图鉴',
    '',
    `> 本章末尾附有官方战区实景截图（${mapPlates.length}幅）、首发核心载具/空海兵器三视图（${bpPlates.length}幅）及首发英雄/步兵/建筑图鉴（${cardPlates.length}幅），均基于《心灵终结 3.3.6》实装模型与武器数据直采渲染。`,
    '',
  ];

  if (mapPlates.length > 0) {
    lines.push('### 一、战场实景俯瞰', '');
    for (const p of mapPlates) {
      lines.push(`![${p.title}](${toMdSrc(p)})`, '', p.caption, '');
    }
  }
  if (bpPlates.length > 0) {
    lines.push('### 二、本章首发载具与空海兵器三视图', '');
    for (const p of bpPlates) {
      lines.push(`![${p.title}](${toMdSrc(p)})`, '', p.caption, '');
    }
  }
  if (cardPlates.length > 0) {
    lines.push('### 三、本章首发兵种与战场建筑图鉴', '');
    for (const p of cardPlates) {
      lines.push(`![${p.title}](${toMdSrc(p)})`, '', p.caption, '');
    }
  }
  return { md: lines.join('\n').trim(), plateCount: plates.length };
}

async function validateAndWriteDocx(doc, outDocxPath, expectedMediaCount = 0) {
  const buf = await Packer.toBuffer(doc);
  const zip = await JSZip.loadAsync(buf);
  const settingsFile = zip.file('word/settings.xml');
  if (!settingsFile) throw new Error('DOCX missing word/settings.xml');
  let xmlCount = 0;
  let mediaCount = 0;
  for (const [name, entry] of Object.entries(zip.files)) {
    if (entry.dir) continue;
    const lower = name.toLowerCase();
    if (lower.startsWith('word/media/')) {
      mediaCount++;
    } else if (lower.endsWith('.xml') || lower.endsWith('.rels')) {
      const xmlText = await entry.async('string');
      const res = XMLValidator.validate(xmlText);
      if (res !== true) {
        const msg = res?.err ? `${res.err.msg} (line ${res.err.line})` : 'unknown XML error';
        throw new Error(`Invalid OOXML in ${name}: ${msg}`);
      }
      xmlCount++;
    }
  }
  if (mediaCount < expectedMediaCount) {
    throw new Error(`DOCX media count mismatch: expected >= ${expectedMediaCount}, got ${mediaCount}`);
  }
  fs.mkdirSync(path.dirname(outDocxPath), { recursive: true });
  fs.writeFileSync(outDocxPath, buf);
  return { bytes: buf.length, xmlCount, mediaCount };
}

function batchExportPdfsViaWordCom(pairs) {
  // pairs: Array<{ docxPath: string, pdfPath: string }>
  if (pairs.length === 0) return;
  const tmpDir = path.join(PROJECT_ROOT, 'visual_cache', '_tmp');
  fs.mkdirSync(tmpDir, { recursive: true });
  const reqFile = path.join(tmpDir, 'word_pdf_jobs.json');
  const psFile = path.join(tmpDir, 'word_export_pdf.ps1');
  fs.writeFileSync(reqFile, JSON.stringify(pairs), 'utf8');

  const psScript = `
$ErrorActionPreference = 'Stop'
$jobs = Get-Content -Raw -Encoding UTF8 '${reqFile}' | ConvertFrom-Json
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
  foreach ($j in $jobs) {
    if (Test-Path $j.pdfPath) { Remove-Item -Force $j.pdfPath }
    $doc = $word.Documents.Open($j.docxPath, $false, $true)
    $doc.Fields.Update() | Out-Null
    $doc.SaveAs([ref]$j.pdfPath, [ref]17)
    $doc.Close([ref]$false)
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($doc) | Out-Null
    Write-Host ('PDF OK: ' + $j.pdfPath)
  }
} finally {
  $word.Quit([ref]$false)
  [System.Runtime.InteropServices.Marshal]::ReleaseComObject($word) | Out-Null
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
`;
  fs.writeFileSync(psFile, psScript, 'utf8');
  execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', psFile], { stdio: 'pipe' });

  for (const j of pairs) {
    if (!fs.existsSync(j.pdfPath)) throw new Error(`PDF missing after Word export: ${j.pdfPath}`);
    const hdr = fs.readFileSync(j.pdfPath).subarray(0, 5).toString('ascii');
    if (hdr !== '%PDF-') throw new Error(`Invalid PDF header for ${j.pdfPath}: ${hdr}`);
  }
}

async function buildChapterFiles(ch, registry) {
  const partMeta = PARTS_META[ch.part];
  const volDirAbs = path.join(OUT_BOOK_ROOT, partMeta.dirName);
  fs.mkdirSync(volDirAbs, { recursive: true });
  fs.mkdirSync(BUILD_CACHE_DIR, { recursive: true });

  const chPad = String(ch.chapter_index).padStart(2, '0');
  const localIdx = getLocalChapterIndex(ch, registry);
  const stem = getChapterFileStem(ch, registry);
  const prosePath = path.join(PROJECT_ROOT, ch.chapter_file);
  const proseRaw = stripBom(fs.readFileSync(prosePath, 'utf8')).replace(/\r\n/g, '\n').trim();

  // Normalize per-volume 1-based chapter heading while preserving literary title
  const proseLines = proseRaw.split('\n');
  if (/^#\s+/.test(proseLines[0])) {
    const cleanTitle = proseLines[0].replace(/^#\s+第\d+章\s*/, '').trim();
    proseLines[0] = `# 第${localIdx}章 ${cleanTitle}`;
  }
  const normalizedProse = proseLines
    .join('\n')
    .replace(/(?:\n+---)?\n+##\s*本章(?:图鉴伴读|战局实景与图鉴伴读|实机战地档案与单位图鉴)[\s\S]*$/m, '')
    .trimEnd();

  const { md: appendixMd, plateCount } = buildAppendixMarkdownForChapter(ch);
  const combinedMd = appendixMd
    ? `${normalizedProse}\n\n---\n\n${appendixMd}\n`
    : `${normalizedProse}\n`;

  const tmpMdPath = path.join(BUILD_CACHE_DIR, `${stem}.md`);
  fs.writeFileSync(tmpMdPath, combinedMd, 'utf8');

  // Build DOCX
  const blocks = parseMarkdownBlocks(combinedMd);
  const elements = [];
  let h1Done = false;
  let afterH1 = false;
  let embeddedImages = 0;

  // Compact header banner line
  elements.push(
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { before: 0, after: 120 },
      children: [
        new TextRun({
          text: `《心灵终结：自由之风》图文小说版 · ${partMeta.partTitle} · 第 ${localIdx} 章`,
          font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' },
          size: 18,
          color: partMeta.color,
        }),
      ],
    })
  );

  for (const b of blocks) {
    if (b.type === 'heading') {
      if (b.level === 1 && !h1Done) {
        h1Done = true;
        afterH1 = true;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 80, after: 160, line: 340 },
            children: [
              new TextRun({
                text: b.text,
                bold: true,
                font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' },
                size: 40,
                color: '112233',
              }),
            ],
          })
        );
      } else if (b.level === 2) {
        afterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            pageBreakBefore: b.text.includes('图鉴'),
            spacing: { before: 280, after: 140, line: 300 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 30, bold: true, color: partMeta.color }),
          })
        );
      } else if (b.level === 3) {
        afterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 240, after: 100, line: 280 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 24, bold: true, color: '1F3A60' }),
          })
        );
      } else {
        afterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_4,
            spacing: { before: 180, after: 80, line: 280 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 22, bold: true, color: '2C3E50' }),
          })
        );
      }
    } else if (b.type === 'hr') {
      afterH1 = false;
      elements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 },
          children: [
            new TextRun({ text: '* * *', font: { name: 'SimSun', eastAsia: 'SimSun' }, size: 20, color: '7A8B99' }),
          ],
        })
      );
    } else if (b.type === 'image') {
      afterH1 = false;
      const imgAbs = resolveChapterImageAbs(b.src, chPad);
      if (!fs.existsSync(imgAbs)) {
        throw new Error(`Missing chapter plate PNG for ${stem}: ${b.src} (resolved ${imgAbs})`);
      }
      const imgBuf = fs.readFileSync(imgAbs);
      const { width, height } = getPngDimensions(imgBuf);
      const targetWidth = 580; // ~15.3cm inside A4 printable width
      const targetHeight = Math.round((height / width) * targetWidth);
      elements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          keepNext: true,
          spacing: { before: 140, after: 80 },
          children: [
            new ImageRun({
              type: 'png',
              data: imgBuf,
              transformation: { width: targetWidth, height: targetHeight },
            }),
          ],
        })
      );
      embeddedImages++;
    } else if (b.type === 'paragraph') {
      const isDateline = afterH1 && /^\*.*\*/.test(b.text.trim());
      const isCaption = /^\*\*图\s*\d+/.test(b.text.trim());
      if (isDateline) {
        elements.push(
          new Paragraph({
            spacing: { before: 0, after: 220, line: 280 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 19, color: '556677' }),
          })
        );
      } else if (isCaption) {
        elements.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { before: 20, after: 220, line: 300 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 19, color: '334155' }),
          })
        );
      } else {
        elements.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { firstLine: 440 },
            spacing: { before: 0, after: 140, line: 360, lineRule: LineRuleType.AUTO },
            children: buildDocxRuns(b.text, { font: 'SimSun', size: 22, color: '1F2428' }),
          })
        );
      }
      afterH1 = false;
    } else if (b.type === 'blockquote') {
      afterH1 = false;
      elements.push(
        new Paragraph({
          indent: { left: 360, right: 240 },
          spacing: { before: 80, after: 140, line: 300 },
          children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 19, italics: true, color: '475569' }),
        })
      );
    } else if (b.type === 'list') {
      afterH1 = false;
      b.items.forEach((it, idx) => {
        const prefix = b.ordered ? `${idx + 1}. ` : '• ';
        elements.push(
          new Paragraph({
            indent: { left: 400 },
            spacing: { before: 40, after: 80, line: 320 },
            children: buildDocxRuns(prefix + it, { font: 'SimSun', size: 21, color: '1F2428' }),
          })
        );
      });
    }
  }

  const doc = new Document({
    features: { updateFields: true },
    title: `${stem} — 《心灵终结：自由之风》图文小说版`,
    subject: 'Mental Omega 3.3.6 Illustrated Edition',
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // A4
            margin: { top: 1150, right: 1260, bottom: 1150, left: 1260 },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: `${stem}  |  第 `, font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ children: [PageNumber.CURRENT], font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ text: ' 页 / 共 ', font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ text: ' 页', font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                ],
              }),
            ],
          }),
        },
        children: elements,
      },
    ],
  });

  if (plateCount > 0 && embeddedImages !== plateCount) {
    throw new Error(`Embedded image count mismatch for ${stem}: expected ${plateCount}, got ${embeddedImages}`);
  }

  const tmpDocxPath = path.join(BUILD_CACHE_DIR, `${stem}.docx`);
  const outPdfPath = path.join(volDirAbs, `${stem}.pdf`);
  const docxCheck = await validateAndWriteDocx(doc, tmpDocxPath, embeddedImages);

  return {
    chapter_index: ch.chapter_index,
    stem,
    cjkChars: countCJK(normalizedProse),
    plateCount,
    embeddedImages,
    mdPath: tmpMdPath,
    docxPath: tmpDocxPath,
    pdfPath: outPdfPath,
    docxBytes: docxCheck.bytes,
    xmlCount: docxCheck.xmlCount,
    mediaCount: docxCheck.mediaCount,
  };
}

function countPngsRecursive(dir) {
  if (!fs.existsSync(dir)) return 0;
  let count = 0;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.isDirectory()) count += countPngsRecursive(path.join(dir, ent.name));
    else if (ent.name.toLowerCase().endsWith('.png')) count++;
  }
  return count;
}

async function buildSampleDocxAndPdf(skipPdf = false) {
  const mdRaw = stripBom(fs.readFileSync(SAMPLE_CH1_MD, 'utf8')).replace(/\r\n/g, '\n');
  const blocks = parseMarkdownBlocks(mdRaw);
  const elements = [];
  let h1Done = false;
  let afterH1 = false;
  let embeddedImages = 0;

  elements.push(
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { before: 0, after: 120 },
      children: [
        new TextRun({
          text: '《心灵终结：自由之风》图文小说版 · 样板章节',
          font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' },
          size: 18,
          color: PARTS_META['01_allied'].color,
        }),
      ],
    })
  );

  for (const b of blocks) {
    if (b.type === 'heading') {
      if (b.level === 1 && !h1Done) {
        h1Done = true;
        afterH1 = true;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 80, after: 160, line: 340 },
            children: [
              new TextRun({
                text: b.text,
                bold: true,
                font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' },
                size: 40,
                color: '112233',
              }),
            ],
          })
        );
      } else if (b.level === 2) {
        afterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            pageBreakBefore: b.text.includes('图鉴'),
            spacing: { before: 280, after: 140, line: 300 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 30, bold: true, color: PARTS_META['01_allied'].color }),
          })
        );
      } else if (b.level === 3) {
        afterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 240, after: 100, line: 280 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 24, bold: true, color: '1F3A60' }),
          })
        );
      } else {
        afterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_4,
            spacing: { before: 180, after: 80, line: 280 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 22, bold: true, color: '2C3E50' }),
          })
        );
      }
    } else if (b.type === 'hr') {
      afterH1 = false;
      elements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200 },
          children: [
            new TextRun({ text: '* * *', font: { name: 'SimSun', eastAsia: 'SimSun' }, size: 20, color: '7A8B99' }),
          ],
        })
      );
    } else if (b.type === 'image') {
      afterH1 = false;
      const imgAbs = path.resolve(PROJECT_ROOT, b.src);
      if (fs.existsSync(imgAbs)) {
        const imgBuf = fs.readFileSync(imgAbs);
        const { width, height } = getPngDimensions(imgBuf);
        const targetWidth = 580;
        const targetHeight = Math.round((height / width) * targetWidth);
        elements.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            keepNext: true,
            spacing: { before: 140, after: 80 },
            children: [
              new ImageRun({
                type: 'png',
                data: imgBuf,
                transformation: { width: targetWidth, height: targetHeight },
              }),
            ],
          })
        );
        embeddedImages++;
      }
    } else if (b.type === 'paragraph') {
      const isDateline = afterH1 && /^\*.*\*/.test(b.text.trim());
      const isCaption = /^\*\*图\s*\d+/.test(b.text.trim());
      if (isDateline) {
        elements.push(
          new Paragraph({
            spacing: { before: 0, after: 220, line: 280 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 19, color: '556677' }),
          })
        );
      } else if (isCaption) {
        elements.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { before: 20, after: 220, line: 300 },
            children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 19, color: '334155' }),
          })
        );
      } else {
        elements.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { firstLine: 440 },
            spacing: { before: 0, after: 140, line: 360, lineRule: LineRuleType.AUTO },
            children: buildDocxRuns(b.text, { font: 'SimSun', size: 22, color: '1F2428' }),
          })
        );
      }
      afterH1 = false;
    } else if (b.type === 'blockquote') {
      afterH1 = false;
      elements.push(
        new Paragraph({
          indent: { left: 360, right: 240 },
          spacing: { before: 80, after: 140, line: 300 },
          children: buildDocxRuns(b.text, { font: 'Microsoft YaHei', size: 19, italics: true, color: '475569' }),
        })
      );
    } else if (b.type === 'list') {
      afterH1 = false;
      b.items.forEach((it, idx) => {
        const prefix = b.ordered ? `${idx + 1}. ` : '• ';
        elements.push(
          new Paragraph({
            indent: { left: 400 },
            spacing: { before: 40, after: 80, line: 320 },
            children: buildDocxRuns(prefix + it, { font: 'SimSun', size: 21, color: '1F2428' }),
          })
        );
      });
    }
  }

  const doc = new Document({
    features: { updateFields: true },
    title: 'Sample_赤色黎明_图文样板版 — 《心灵终结：自由之风》',
    subject: 'Mental Omega 3.3.6 Illustrated Sample',
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1150, right: 1260, bottom: 1150, left: 1260 },
          },
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: 'Sample_赤色黎明_图文样板版  |  第 ', font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ children: [PageNumber.CURRENT], font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ text: ' 页 / 共 ', font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ children: [PageNumber.TOTAL_PAGES], font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                  new TextRun({ text: ' 页', font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 17, color: '64748B' }),
                ],
              }),
            ],
          }),
        },
        children: elements,
      },
    ],
  });

  const outDocxPath = path.join(PROJECT_ROOT, 'Sample_赤色黎明_图文样板版.docx');
  const outPdfPath = path.join(PROJECT_ROOT, 'Sample_赤色黎明_图文样板版.pdf');
  const docxCheck = await validateAndWriteDocx(doc, outDocxPath);
  if (!skipPdf) {
    batchExportPdfsViaWordCom([{ docxPath: outDocxPath, pdfPath: outPdfPath }]);
  }
  console.log(`[build_standalone_chapter] Built Sample_赤色黎明_图文样板版 -> DOCX (${docxCheck.bytes} B, ${docxCheck.xmlCount} XML, ${embeddedImages} PNGs)${skipPdf ? '' : ' + PDF'}`);
}

function countChapterRenderedPngs(chPad) {
  const renderedDir = path.join(RENDERED_ASSETS_ROOT, `ch${chPad}`);
  if (fs.existsSync(renderedDir)) {
    return countPngsRecursive(renderedDir);
  }
  if (chPad === '01') {
    const sampleRoot = path.join(PROJECT_ROOT, 'sample_red_dawn_assets');
    return (
      countPngsRecursive(path.join(sampleRoot, 'screenshots')) +
      countPngsRecursive(path.join(sampleRoot, 'blueprints')) +
      countPngsRecursive(path.join(sampleRoot, 'cards'))
    );
  }
  return 0;
}

async function buildBookIndex(registry) {
  fs.mkdirSync(BUILD_CACHE_DIR, { recursive: true });
  const rows = [];
  let totalCjk = 0;

  for (const ch of registry.chapters) {
    const partMeta = PARTS_META[ch.part];
    const volDirAbs = path.join(OUT_BOOK_ROOT, partMeta.dirName);
    const stem = getChapterFileStem(ch, registry);
    const proseRaw = stripBom(fs.readFileSync(path.join(PROJECT_ROOT, ch.chapter_file), 'utf8'));
    const cjk = countCJK(proseRaw);
    totalCjk += cjk;

    const chPad = String(ch.chapter_index).padStart(2, '0');
    const localPad = String(getLocalChapterIndex(ch, registry)).padStart(2, '0');
    const pngCount = countChapterRenderedPngs(chPad);
    const builtPdf = fs.existsSync(path.join(volDirAbs, `${stem}.pdf`));

    let dateline = ch.dateline || '';
    if (!dateline) {
      const dlMatch = proseRaw.split(/\r?\n/).slice(0, 6).find(l => /^\*[^*]+\*$/.test(l.trim()));
      if (dlMatch) dateline = dlMatch.trim().slice(1, -1);
      else if (ch.missions?.[0]) dateline = `${ch.missions[0].date_or_phase || ''} · ${ch.missions[0].location_zh || ''}`.trim();
    }

    rows.push({
      ch: ch.chapter_index,
      chPad,
      localPad,
      part: ch.part,
      partDir: partMeta.dirName,
      partTitle: partMeta.partTitle,
      stem,
      title: (ch.chapter_title_zh || '').replace(/^第\d+章\s*/, '').trim(),
      dateline,
      cjk,
      pngCount,
      builtPdf,
    });
  }

  // Build temporary DOCX inside build_cache/ -> export ONLY 00_全书分章阅读目录索引.pdf into OUT_BOOK_ROOT
  const idxDocxPath = path.join(BUILD_CACHE_DIR, '00_全书分章阅读目录索引.docx');
  const idxPdfPath = path.join(OUT_BOOK_ROOT, '00_全书分章阅读目录索引.pdf');

  const elems = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 400, after: 160 },
      children: [
        new TextRun({ text: '《心灵终结：自由之风》图文小说版', bold: true, font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 46, color: '112233' }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 280 },
      children: [
        new TextRun({ text: `全书分章阅读目录索引 · 共 42 章 · 正文约 ${totalCjk.toLocaleString('en-US')} 字`, font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 22, color: '475569' }),
      ],
    }),
  ];

  for (const [partKey, meta] of Object.entries(PARTS_META)) {
    elems.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 260, after: 100 },
        children: [
          new TextRun({ text: meta.partTitle, bold: true, font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 28, color: meta.color }),
        ],
      }),
      new Paragraph({
        spacing: { before: 0, after: 120 },
        children: [
          new TextRun({ text: meta.partSub, italics: true, font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 19, color: '64748B' }),
        ],
      })
    );
    for (const r of rows.filter(x => x.part === partKey)) {
      elems.push(
        new Paragraph({
          indent: { left: 280 },
          spacing: { before: 40, after: 60 },
          children: [
            new TextRun({ text: `第${r.localPad}章  ${r.title}`, bold: true, font: { name: 'Microsoft YaHei', eastAsia: 'Microsoft YaHei' }, size: 21, color: '0F172A' }),
            new TextRun({ text: `    ${r.dateline}  （${r.cjk.toLocaleString('en-US')} 字 · ${r.pngCount} 张图版 · ${r.partDir}/${r.stem}.pdf）`, font: { name: 'SimSun', eastAsia: 'SimSun' }, size: 19, color: '475569' }),
          ],
        })
      );
    }
  }

  const idxDoc = new Document({
    features: { updateFields: true },
    title: '00_全书分章阅读目录索引',
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1150, right: 1260, bottom: 1150, left: 1260 },
          },
        },
        children: elems,
      },
    ],
  });

  await validateAndWriteDocx(idxDoc, idxDocxPath);
  return { idxDocxPath, idxPdfPath };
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
  return new Set([1]);
}

async function main() {
  const args = process.argv.slice(2);
  const indexOnly = args.includes('--index-only');
  const skipPdf = args.includes('--no-pdf');
  const keepCache = args.includes('--keep-cache');
  const sampleCh1 = args.includes('--sample-ch1');
  const targetChapters = indexOnly ? new Set() : parseChapterFilter(args);

  if (sampleCh1) {
    await buildSampleDocxAndPdf(skipPdf);
  }

  const registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, 'utf8'));
  fs.mkdirSync(OUT_BOOK_ROOT, { recursive: true });
  fs.mkdirSync(BUILD_CACHE_DIR, { recursive: true });
  for (const meta of Object.values(PARTS_META)) {
    fs.mkdirSync(path.join(OUT_BOOK_ROOT, meta.dirName), { recursive: true });
  }

  const built = [];
  for (const ch of registry.chapters) {
    if (!targetChapters.has(ch.chapter_index)) continue;
    const res = await buildChapterFiles(ch, registry);
    built.push(res);
    console.log(`[build_standalone_chapter] Built temp MD + DOCX (${res.docxBytes} B, ${res.xmlCount} XML, ${res.mediaCount}/${res.plateCount} PNGs) for ${res.stem}`);
  }

  if (!skipPdf && built.length > 0) {
    const pdfJobs = built.map(b => ({ docxPath: b.docxPath, pdfPath: b.pdfPath }));
    console.log(`[build_standalone_chapter] Exporting ${pdfJobs.length} PDF(s) via Word COM (wdFormatPDF=17)...`);
    batchExportPdfsViaWordCom(pdfJobs);
    if (!keepCache) {
      for (const b of built) {
        if (fs.existsSync(b.docxPath)) fs.unlinkSync(b.docxPath);
        if (fs.existsSync(b.mdPath)) fs.unlinkSync(b.mdPath);
      }
    }
  }

  // Always refresh index PDF after building chapters so PDF status is accurate
  const idx = await buildBookIndex(registry);
  if (!skipPdf) {
    batchExportPdfsViaWordCom([{ docxPath: idx.idxDocxPath, pdfPath: idx.idxPdfPath }]);
    if (!keepCache && fs.existsSync(idx.idxDocxPath)) {
      fs.unlinkSync(idx.idxDocxPath);
    }
  }

  console.log('[build_standalone_chapter] PDF-only output + index PDF updated cleanly.');
}

main().catch((err) => {
  console.error('[build_standalone_chapter] FATAL:', err);
  process.exit(1);
});
