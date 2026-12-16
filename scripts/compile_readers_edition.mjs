import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import { XMLValidator } from "fast-xml-parser";
import {
  AlignmentType,
  Bookmark,
  Document,
  HeadingLevel,
  InternalHyperlink,
  LineRuleType,
  Packer,
  PageBreak,
  Paragraph,
  TableOfContents,
  TextRun,
} from "docx";

export const BOOK_TITLE_ZH = "心灵终结：自由之风";
export const BOOK_TITLE_EN = "Mental Omega 3.3.6 — Reader's Edition";
export const BOOK_IDENTIFIER = "urn:uuid:9b4e2c71-3360-4a8e-b512-mentalomega-readers-ed";

export const SECTIONS_SPEC = [
  {
    key: "allied",
    dir: "readers_edition/01_allied",
    expectedCount: 12,
    partTitle: "第一部 同盟国联军",
    navTitle: "第一部 同盟国联军",
    partSubtitle: "Allied Nations — 精密科学、自由壁垒与悖论之翼",
    factionColor: "1B4F72",
  },
  {
    key: "soviet",
    dir: "readers_edition/02_soviet",
    expectedCount: 11,
    partTitle: "第二部 苏维埃联盟",
    navTitle: "第二部 苏维埃联盟",
    partSubtitle: "Soviet Union — 赤色洪流、钢铁悲歌与星海余烬",
    factionColor: "7B241C",
  },
  {
    key: "epsilon",
    dir: "readers_edition/03_epsilon",
    expectedCount: 11,
    partTitle: "第三部 厄普西隆军",
    navTitle: "第三部 厄普西隆军",
    partSubtitle: "Epsilon Army — 暗影帝国、心灵造物与唯一意志",
    factionColor: "4A235A",
  },
  {
    key: "foehn",
    dir: "readers_edition/04_foehn",
    expectedCount: 8,
    partTitle: "第四部 焚风反抗军",
    navTitle: "第四部 焚风反抗军",
    partSubtitle: "Foehn Revolt — 时空孤岛、三翼协同与自由之风",
    factionColor: "117864",
  },
];

const IGNORED_FILENAMES = new Set(["LITERARY_CRAFT_PLAYBOOK.md"]);

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function normalizeRelPath(p) {
  return String(p || "").replace(/\\/g, "/").replace(/^\.\//, "");
}

function stripHtmlComments(md) {
  return md.replace(/<!--[\s\S]*?-->/g, "");
}

function stripInlineVisualAppendix(md) {
  return String(md || "")
    .replace(/\r\n/g, "\n")
    .replace(/(?:^|\n)(?:---+\s*\n+)?#{2,3}\s*本章[^\n]*图鉴[^\n]*[\s\S]*$/m, "")
    .replace(/^!\[[^\]]*\]\([^)]*visual_cache\/[^)]*\)\s*$/gm, "")
    .trimEnd();
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function countCJK(text) {
  const matches = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g);
  return matches ? matches.length : 0;
}

function parseMarkdownBlocks(rawMd) {
  const cleaned = stripHtmlComments(stripBom(rawMd)).replace(/\r\n/g, "\n");
  const lines = cleaned.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.length === 0) {
      i++;
      continue;
    }

    // Scene break
    if (/^---+\s*$/.test(trimmed) || /^\*\s*\*\s*\*\s*$/.test(trimmed)) {
      blocks.push({ type: "hr" });
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      i++;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", text: quoteLines.join(" ") });
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, "").trim());
        i++;
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, "").trim());
        i++;
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    // Paragraph (preserve separate single-line datelines or paragraphs)
    const paraLines = [];
    while (i < lines.length) {
      const cur = lines[i];
      const curTrim = cur.trim();
      if (
        curTrim.length === 0 ||
        /^---+\s*$/.test(curTrim) ||
        /^\*\s*\*\s*\*\s*$/.test(curTrim) ||
        /^#{1,4}\s+/.test(cur) ||
        /^>\s?/.test(curTrim) ||
        /^\s*[-*]\s+/.test(cur) ||
        /^\s*\d+\.\s+/.test(cur)
      ) {
        break;
      }
      paraLines.push(curTrim);
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: "paragraph", text: paraLines.join(" ") });
    }
  }

  return blocks;
}

function tokenizeInline(text) {
  const tokens = [];
  const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: "text", value: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith("`")) {
      tokens.push({ kind: "code", value: raw.slice(1, -1) });
    } else if (raw.startsWith("**")) {
      tokens.push({ kind: "bold", value: raw.slice(2, -2) });
    } else if (raw.startsWith("*")) {
      tokens.push({ kind: "italic", value: raw.slice(1, -1) });
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < text.length) {
    tokens.push({ kind: "text", value: text.slice(lastIndex) });
  }
  return tokens;
}

function renderInlineXhtml(text) {
  return tokenizeInline(text)
    .map((t) => {
      const esc = escapeXml(t.value);
      if (t.kind === "code") return `<code>${esc}</code>`;
      if (t.kind === "bold") return `<strong>${esc}</strong>`;
      if (t.kind === "italic") return `<em>${esc}</em>`;
      return esc;
    })
    .join("");
}

function isDatelineParagraph(text) {
  return /^\*\d{4}年[^*\n]+\*$/.test(text.trim());
}

function loadReadersEditionChapters(rootDir) {
  const sections = [];
  const allChapters = [];
  let globalSeq = 0;

  for (const secSpec of SECTIONS_SPEC) {
    const absDir = path.join(rootDir, secSpec.dir);
    if (!fs.existsSync(absDir)) {
      throw new Error(`Missing required Reader's Edition directory: ${secSpec.dir}`);
    }

    const files = fs
      .readdirSync(absDir, { withFileTypes: true })
      .filter((ent) => {
        if (!ent.isFile()) return false;
        if (!ent.name.toLowerCase().endsWith(".md")) return false;
        if (IGNORED_FILENAMES.has(ent.name)) return false;
        return /^\d{2}_.+\.md$/i.test(ent.name);
      })
      .map((ent) => ent.name)
      .sort((a, b) => a.localeCompare(b, "en"));

    const secChapters = [];
    for (const fileName of files) {
      globalSeq++;
      const relPath = normalizeRelPath(path.join(secSpec.dir, fileName));
      const rawMd = stripInlineVisualAppendix(stripBom(fs.readFileSync(path.join(absDir, fileName), "utf8")));
      const blocks = parseMarkdownBlocks(rawMd);
      const h1Block = blocks.find((b) => b.type === "heading" && b.level === 1);
      const title = h1Block ? h1Block.text : fileName.replace(/\.md$/i, "");
      const cjkCount = countCJK(rawMd);

      const chObj = {
        seq: globalSeq,
        id: `ch_${String(globalSeq).padStart(3, "0")}`,
        sectionKey: secSpec.key,
        relPath,
        fileName,
        title,
        cjkCount,
        rawMd,
        blocks,
      };
      secChapters.push(chObj);
      allChapters.push(chObj);
    }

    sections.push({
      ...secSpec,
      chapters: secChapters,
    });
  }

  return { sections, allChapters };
}

// ============================================================================
// Step A: Compile Mental_Omega_Novel_Readers_Edition.md
// ============================================================================
function buildReadersMarkdown(rootDir, sections, allChapters) {
  const totalCjk = allChapters.reduce((sum, ch) => sum + ch.cjkCount, 0);
  const lines = [];

  lines.push(`# ${BOOK_TITLE_ZH}`);
  lines.push("");
  lines.push(`*${BOOK_TITLE_EN}*`);
  lines.push("");
  lines.push(`全四部 · 共 ${allChapters.length} 章 · 约 ${totalCjk.toLocaleString("en-US")} 字`);
  lines.push("");
  lines.push("---");
  lines.push("");

  // Clean literary Table of Contents (zero mission codes)
  lines.push("## 目录");
  lines.push("");
  for (const sec of sections) {
    lines.push(`### [${sec.navTitle}](#part-${sec.key})`);
    lines.push("");
    for (const ch of sec.chapters) {
      lines.push(`- [${ch.title}](#${ch.id})`);
    }
    lines.push("");
  }

  lines.push("---");
  lines.push("");

  // Full Body
  for (const sec of sections) {
    lines.push(`<a id="part-${sec.key}"></a>`);
    lines.push("");
    lines.push(`# ${sec.partTitle}`);
    lines.push("");
    lines.push(`*${sec.partSubtitle}*`);
    lines.push("");
    lines.push("---");
    lines.push("");

    for (const ch of sec.chapters) {
      lines.push(`<a id="${ch.id}"></a>`);
      lines.push("");
      const cleanedBody = stripHtmlComments(stripBom(ch.rawMd)).replace(/\r\n/g, "\n").trim();
      const bodyLines = cleanedBody.split("\n").map((ln) => {
        if (/^###\s+/.test(ln)) return "#### " + ln.slice(4);
        if (/^##\s+/.test(ln)) return "### " + ln.slice(3);
        if (/^#\s+/.test(ln)) return "## " + ln.slice(2);
        return ln;
      });
      lines.push(bodyLines.join("\n"));
      lines.push("");
      lines.push("---");
      lines.push("");
    }
  }

  const outRel = "Mental_Omega_Novel_Readers_Edition.md";
  const outAbs = path.join(rootDir, outRel);
  const content = lines.join("\n");
  fs.writeFileSync(outAbs, content, "utf8");
  return {
    file: outRel,
    bytes: Buffer.byteLength(content, "utf8"),
    chapters: allChapters.length,
    totalCjk,
  };
}

// ============================================================================
// Step B: Build EPUB 3 Mental_Omega_Novel_Readers_Edition.epub
// ============================================================================
function renderBlocksToXhtml(blocks) {
  const parts = [];
  let seenH1 = false;

  for (const b of blocks) {
    if (b.type === "heading") {
      const tag = `h${Math.min(4, Math.max(1, b.level))}`;
      parts.push(`<${tag}>${renderInlineXhtml(b.text)}</${tag}>`);
      if (b.level === 1) seenH1 = true;
    } else if (b.type === "hr") {
      parts.push(`<hr class="scene-break" />`);
    } else if (b.type === "paragraph") {
      if (seenH1 && isDatelineParagraph(b.text)) {
        parts.push(`<p class="chapter-dateline">${renderInlineXhtml(b.text)}</p>`);
      } else {
        parts.push(`<p class="body-para">${renderInlineXhtml(b.text)}</p>`);
      }
      seenH1 = false;
    } else if (b.type === "blockquote") {
      parts.push(`<blockquote><p>${renderInlineXhtml(b.text)}</p></blockquote>`);
      seenH1 = false;
    } else if (b.type === "list") {
      const tag = b.ordered ? "ol" : "ul";
      const lis = b.items.map((it) => `<li>${renderInlineXhtml(it)}</li>`).join("\n");
      parts.push(`<${tag}>\n${lis}\n</${tag}>`);
      seenH1 = false;
    }
  }

  return parts.join("\n");
}

function wrapXhtml(title, bodyHtml) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="zh-CN" lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>${escapeXml(title)}</title>
  <link rel="stylesheet" type="text/css" href="style.css" />
</head>
<body>
${bodyHtml}
</body>
</html>
`;
}

function assertValidXml(xmlString, label) {
  const res = XMLValidator.validate(xmlString);
  if (res !== true) {
    const detail = res?.err ? `${res.err.msg} at line ${res.err.line}, col ${res.err.col}` : "unknown XML error";
    throw new Error(`XML validation failed for ${label}: ${detail}`);
  }
}

async function buildReadersEpub3(rootDir, sections, allChapters) {
  const totalCjk = allChapters.reduce((sum, ch) => sum + ch.cjkCount, 0);
  const zip = new JSZip();

  // 1. mimetype MUST be first and uncompressed STORE
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });

  // 2. META-INF/container.xml
  const containerXml = `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml" />
  </rootfiles>
</container>
`;
  assertValidXml(containerXml, "META-INF/container.xml");
  zip.file("META-INF/container.xml", containerXml);

  // 3. OEBPS/style.css
  const css = `
@charset "UTF-8";
body {
  font-family: "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", "SimSun", "Microsoft YaHei", serif;
  line-height: 1.8;
  font-size: 1rem;
  color: #1f2428;
  margin: 1.3em 1.5em;
  text-align: justify;
}
h1, h2, h3, h4 {
  font-family: "Noto Sans CJK SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif;
  text-indent: 0;
  text-align: left;
  color: #112233;
  line-height: 1.35;
  page-break-after: avoid;
}
h1 {
  font-size: 1.5em;
  border-bottom: 1px solid #c5cfd9;
  padding-bottom: 0.35em;
  margin: 0.5em 0 0.85em 0;
}
h2 {
  font-size: 1.2em;
  margin: 1.4em 0 0.6em 0;
  color: #1f3a60;
}
p.body-para {
  text-indent: 2em;
  margin: 0.45em 0 0.78em 0;
}
p.chapter-dateline {
  text-indent: 0;
  font-size: 0.92em;
  color: #556677;
  margin: -0.2em 0 1.4em 0;
  letter-spacing: 0.03em;
}
hr.scene-break {
  border: 0;
  border-top: 1px solid #b8c4d0;
  width: 32%;
  margin: 1.5em auto;
}
.cover-page {
  text-align: center;
  padding: 4em 1.2em 2em 1.2em;
}
.cover-title {
  font-size: 2em;
  text-align: center;
  border-bottom: none;
  margin-bottom: 0.4em;
}
.cover-subtitle {
  text-indent: 0;
  text-align: center;
  font-size: 1.05em;
  color: #445566;
  margin-bottom: 2.2em;
}
.cover-summary {
  text-indent: 0;
  text-align: center;
  color: #5a6a7a;
  font-size: 0.92em;
  line-height: 1.8;
}
.part-divider {
  text-align: center;
  padding: 5em 1em 2em 1em;
}
.part-divider h1 {
  text-align: center;
  border-bottom: none;
  font-size: 1.9em;
  margin-bottom: 0.5em;
}
.part-divider p.part-sub {
  text-indent: 0;
  text-align: center;
  color: #4a5a6a;
  font-size: 1em;
}
nav#toc ol {
  list-style-type: none;
  padding-left: 1.1em;
}
nav#toc > ol {
  padding-left: 0;
}
nav#toc li {
  margin: 0.3em 0;
}
nav#toc a {
  text-decoration: none;
  color: #1c4e80;
}
blockquote {
  margin: 0.9em 1.5em;
  padding: 0.45em 0.9em;
  border-left: 3px solid #7a8fa6;
  color: #3a4a5a;
  background: #f7f9fb;
}
blockquote p {
  text-indent: 0;
  margin: 0;
}
`;
  zip.file("OEBPS/style.css", css.trimStart());

  const manifestItems = [
    `<item id="style" href="style.css" media-type="text/css" />`,
    `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml" />`,
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav" />`,
    `<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml" />`,
  ];
  const spineRefs = [`<itemref idref="cover" />`, `<itemref idref="nav" />`];

  // 4. Cover XHTML
  const coverBody = `<div class="cover-page">
  <h1 class="cover-title">${escapeXml(BOOK_TITLE_ZH)}</h1>
  <p class="cover-subtitle">${escapeXml(BOOK_TITLE_EN)}</p>
  <p class="cover-summary">第一部 同盟国联军 · 第二部 苏维埃联盟 · 第三部 厄普西隆军 · 第四部 焚风反抗军</p>
  <p class="cover-summary">全 ${allChapters.length} 章 · 约 ${totalCjk.toLocaleString("en-US")} 字</p>
</div>`;
  const coverXhtml = wrapXhtml(BOOK_TITLE_ZH, coverBody);
  assertValidXml(coverXhtml, "OEBPS/cover.xhtml");
  zip.file("OEBPS/cover.xhtml", coverXhtml);

  // 5. Part Dividers & Chapters
  const navPartLis = [];
  const ncxPartPoints = [];
  let playOrder = 1;

  ncxPartPoints.push(`
    <navPoint id="navPoint-${playOrder}" playOrder="${playOrder}">
      <navLabel><text>封面</text></navLabel>
      <content src="cover.xhtml" />
    </navPoint>`);
  playOrder++;

  for (const sec of sections) {
    const chLis = [];
    const chNcxPoints = [];
    const partFile = `part_${sec.key}.xhtml`;
    const partId = `part_${sec.key}`;
    const secPlayOrder = playOrder++;

    const partBody = `<div class="part-divider">
  <h1 style="color:#${sec.factionColor || "112233"};">${escapeXml(sec.partTitle)}</h1>
  <p class="part-sub">${escapeXml(sec.partSubtitle || "")}</p>
</div>`;
    const partXhtml = wrapXhtml(sec.partTitle, partBody);
    assertValidXml(partXhtml, `OEBPS/${partFile}`);
    zip.file(`OEBPS/${partFile}`, partXhtml);
    manifestItems.push(`<item id="${partId}" href="${partFile}" media-type="application/xhtml+xml" />`);
    spineRefs.push(`<itemref idref="${partId}" />`);

    for (const ch of sec.chapters) {
      const chFile = `${ch.id}.xhtml`;
      const chBody = renderBlocksToXhtml(ch.blocks);
      const chXhtml = wrapXhtml(ch.title, chBody);
      assertValidXml(chXhtml, `OEBPS/${chFile}`);
      zip.file(`OEBPS/${chFile}`, chXhtml);

      manifestItems.push(`<item id="${ch.id}" href="${chFile}" media-type="application/xhtml+xml" />`);
      spineRefs.push(`<itemref idref="${ch.id}" />`);

      chLis.push(`        <li><a href="${chFile}">${escapeXml(ch.title)}</a></li>`);
      chNcxPoints.push(`
        <navPoint id="navPoint-${playOrder}" playOrder="${playOrder}">
          <navLabel><text>${escapeXml(ch.title)}</text></navLabel>
          <content src="${chFile}" />
        </navPoint>`);
      playOrder++;
    }

    navPartLis.push(`      <li>
        <a href="${partFile}">${escapeXml(sec.navTitle)}</a>
        <ol>
${chLis.join("\n")}
        </ol>
      </li>`);

    ncxPartPoints.push(`
    <navPoint id="navPoint-sec-${sec.key}" playOrder="${secPlayOrder}">
      <navLabel><text>${escapeXml(sec.navTitle)}</text></navLabel>
      <content src="${partFile}" />
      ${chNcxPoints.join("\n")}
    </navPoint>`);
  }

  // 6. OEBPS/nav.xhtml
  const navBody = `<h1>目录</h1>
<nav epub:type="toc" id="toc">
  <ol>
    <li><a href="cover.xhtml">封面</a></li>
${navPartLis.join("\n")}
  </ol>
</nav>`;
  const navXhtml = wrapXhtml(`目录 - ${BOOK_TITLE_ZH}`, navBody);
  assertValidXml(navXhtml, "OEBPS/nav.xhtml");
  zip.file("OEBPS/nav.xhtml", navXhtml);

  // 7. OEBPS/toc.ncx
  const tocNcx = `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${BOOK_IDENTIFIER}" />
    <meta name="dtb:depth" content="2" />
    <meta name="dtb:totalPageCount" content="0" />
    <meta name="dtb:maxPageNumber" content="0" />
  </head>
  <docTitle><text>${escapeXml(BOOK_TITLE_ZH)}</text></docTitle>
  <navMap>${ncxPartPoints.join("\n")}
  </navMap>
</ncx>
`;
  assertValidXml(tocNcx, "OEBPS/toc.ncx");
  zip.file("OEBPS/toc.ncx", tocNcx);

  // 8. OEBPS/content.opf
  const modifiedIso = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
  const contentOpf = `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="zh-CN">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">${BOOK_IDENTIFIER}</dc:identifier>
    <dc:title>${escapeXml(BOOK_TITLE_ZH)}</dc:title>
    <dc:language>zh-CN</dc:language>
    <dc:subject>Mental Omega 3.3.6; 心灵终结; Reader&apos;s Edition</dc:subject>
    <dc:description>《心灵终结：自由之风》——基于 Mental Omega 3.3.6 官方剧情创作的四部曲纯文学长篇小说。</dc:description>
    <meta property="dcterms:modified">${modifiedIso}</meta>
  </metadata>
  <manifest>
    ${manifestItems.join("\n    ")}
  </manifest>
  <spine toc="ncx">
    ${spineRefs.join("\n    ")}
  </spine>
</package>
`;
  assertValidXml(contentOpf, "OEBPS/content.opf");
  zip.file("OEBPS/content.opf", contentOpf);

  const epubBuf = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 9 },
  });

  // Verify first ZIP entry is uncompressed STORE mimetype
  const firstComp = epubBuf.readUInt16LE(8);
  const nameLen = epubBuf.readUInt16LE(26);
  const firstName = epubBuf.subarray(30, 30 + nameLen).toString("utf8");
  if (firstName !== "mimetype" || firstComp !== 0) {
    throw new Error(`EPUB mimetype entry invalid: firstName=${firstName}, compressionMethod=${firstComp}`);
  }

  const outRel = "Mental_Omega_Novel_Readers_Edition.epub";
  fs.writeFileSync(path.join(rootDir, outRel), epubBuf);
  return {
    file: outRel,
    bytes: epubBuf.length,
    xmlValidatedCount: 4 + sections.length + allChapters.length,
  };
}

// ============================================================================
// Step C: Build DOCX Mental_Omega_Novel_Readers_Edition.docx
// ============================================================================
function buildDocxRuns(text, opts = {}) {
  const tokens = tokenizeInline(text);
  const baseFont = opts.font || "SimSun";
  const baseSize = opts.size || 22;
  const baseColor = opts.color || "1F2428";

  if (tokens.length === 0) {
    return [new TextRun({ text: "", font: { name: baseFont, eastAsia: baseFont }, size: baseSize })];
  }

  return tokens.map((t) => {
    if (t.kind === "code") {
      return new TextRun({
        text: t.value,
        font: { name: "Consolas", eastAsia: baseFont },
        size: Math.max(16, baseSize - 2),
        color: "2C3E50",
      });
    }
    if (t.kind === "bold") {
      return new TextRun({
        text: t.value,
        bold: true,
        font: { name: baseFont, eastAsia: baseFont },
        size: baseSize,
        color: baseColor,
      });
    }
    if (t.kind === "italic") {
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

function renderBlocksToDocxElements(blocks, chapterObj) {
  const elements = [];
  let h1Handled = false;
  let justAfterH1 = false;

  for (const b of blocks) {
    if (b.type === "heading") {
      if (b.level === 1 && !h1Handled) {
        h1Handled = true;
        justAfterH1 = true;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            pageBreakBefore: true,
            spacing: { before: 120, after: 200, line: 320 },
            children: [
              new Bookmark({
                id: chapterObj.id,
                children: [
                  new TextRun({
                    text: b.text,
                    bold: true,
                    font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                    size: 32,
                    color: "162A42",
                  }),
                ],
              }),
            ],
          })
        );
      } else if (b.level === 2) {
        justAfterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_3,
            spacing: { before: 260, after: 120, line: 300 },
            children: buildDocxRuns(b.text, { font: "Microsoft YaHei", size: 26, bold: true, color: "1F3A60" }),
          })
        );
      } else {
        justAfterH1 = false;
        elements.push(
          new Paragraph({
            heading: HeadingLevel.HEADING_4,
            spacing: { before: 200, after: 100, line: 280 },
            children: buildDocxRuns(b.text, { font: "Microsoft YaHei", size: 23, bold: true, color: "2C3E50" }),
          })
        );
      }
    } else if (b.type === "hr") {
      justAfterH1 = false;
      elements.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 200, after: 200, line: 280 },
          children: [
            new TextRun({
              text: "* * *",
              font: { name: "SimSun", eastAsia: "SimSun" },
              size: 20,
              color: "7A8B99",
            }),
          ],
        })
      );
    } else if (b.type === "paragraph") {
      if (justAfterH1 && isDatelineParagraph(b.text)) {
        elements.push(
          new Paragraph({
            spacing: { before: 0, after: 240, line: 280 },
            children: buildDocxRuns(b.text, { font: "Microsoft YaHei", size: 19, color: "556677" }),
          })
        );
      } else {
        elements.push(
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            indent: { firstLine: 440 },
            spacing: { before: 0, after: 140, line: 360, lineRule: LineRuleType.AUTO },
            children: buildDocxRuns(b.text, { font: "SimSun", size: 22, color: "1F2428" }),
          })
        );
      }
      justAfterH1 = false;
    } else if (b.type === "blockquote") {
      justAfterH1 = false;
      elements.push(
        new Paragraph({
          indent: { left: 440, right: 240 },
          spacing: { before: 80, after: 120, line: 320 },
          children: buildDocxRuns(b.text, { font: "SimSun", size: 21, italics: true, color: "3A4A5A" }),
        })
      );
    } else if (b.type === "list") {
      justAfterH1 = false;
      b.items.forEach((it, idx) => {
        const prefix = b.ordered ? `${idx + 1}. ` : "• ";
        elements.push(
          new Paragraph({
            indent: { left: 440 },
            spacing: { before: 40, after: 80, line: 320 },
            children: buildDocxRuns(prefix + it, { font: "SimSun", size: 21, color: "1F2428" }),
          })
        );
      });
    }
  }

  return elements;
}

async function buildReadersDocx(rootDir, sections, allChapters) {
  const totalCjk = allChapters.reduce((sum, ch) => sum + ch.cjkCount, 0);
  const children = [];

  // 1. Cover Page
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 2600, after: 320 },
      children: [
        new TextRun({
          text: BOOK_TITLE_ZH,
          bold: true,
          font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
          size: 52,
          color: "112233",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 720 },
      children: [
        new TextRun({
          text: BOOK_TITLE_EN,
          font: { name: "Calibri", eastAsia: "Microsoft YaHei" },
          size: 24,
          color: "4A5A6A",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 160 },
      children: [
        new TextRun({
          text: "第一部 同盟国联军 · 第二部 苏维埃联盟 · 第三部 厄普西隆军 · 第四部 焚风反抗军",
          font: { name: "SimSun", eastAsia: "SimSun" },
          size: 21,
          color: "2C3E50",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 400 },
      children: [
        new TextRun({
          text: `全四部 · 共 ${allChapters.length} 章 · 约 ${totalCjk.toLocaleString("en-US")} 字`,
          font: { name: "SimSun", eastAsia: "SimSun" },
          size: 21,
          color: "556677",
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 2. Dynamic Word TOC + Hyperlinked Index (zero mission codes)
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 240 },
      children: [
        new TextRun({
          text: "目录",
          bold: true,
          font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
          size: 36,
          color: "162A42",
        }),
      ],
    }),
    new TableOfContents("目录", {
      hyperlink: true,
      headingStyleRange: "1-2",
    }),
    new Paragraph({
      spacing: { before: 240, after: 140 },
      children: [
        new TextRun({
          text: "章节索引",
          bold: true,
          font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
          size: 24,
          color: "1F3A60",
        }),
      ],
    })
  );

  for (const sec of sections) {
    children.push(
      new Paragraph({
        spacing: { before: 160, after: 80, line: 280 },
        children: [
          new InternalHyperlink({
            anchor: `part_${sec.key}`,
            children: [
              new TextRun({
                text: sec.navTitle,
                bold: true,
                font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                size: 21,
                color: sec.factionColor || "162A42",
              }),
            ],
          }),
        ],
      })
    );

    for (const ch of sec.chapters) {
      children.push(
        new Paragraph({
          indent: { left: 360 },
          spacing: { before: 20, after: 40, line: 260 },
          children: [
            new InternalHyperlink({
              anchor: ch.id,
              children: [
                new TextRun({
                  text: ch.title,
                  font: { name: "SimSun", eastAsia: "SimSun" },
                  size: 19,
                  color: "1C4E80",
                }),
              ],
            }),
          ],
        })
      );
    }
  }

  // 3. Body Sections (Parts H1 + Chapters H2)
  for (const sec of sections) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        pageBreakBefore: true,
        alignment: AlignmentType.CENTER,
        spacing: { before: 2400, after: 280 },
        children: [
          new Bookmark({
            id: `part_${sec.key}`,
            children: [
              new TextRun({
                text: sec.partTitle,
                bold: true,
                font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
                size: 44,
                color: sec.factionColor || "112233",
              }),
            ],
          }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 0, after: 400 },
        children: [
          new TextRun({
            text: sec.partSubtitle,
            font: { name: "Microsoft YaHei", eastAsia: "Microsoft YaHei" },
            size: 22,
            color: "556677",
          }),
        ],
      })
    );

    for (const ch of sec.chapters) {
      const elems = renderBlocksToDocxElements(ch.blocks, ch);
      children.push(...elems);
    }
  }

  const doc = new Document({
    features: {
      updateFields: true,
    },
    title: BOOK_TITLE_ZH,
    subject: BOOK_TITLE_EN,
    description: "Mental Omega 3.3.6 — Reader's Edition",
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1440,
              right: 1440,
              bottom: 1440,
              left: 1440,
            },
          },
        },
        children,
      },
    ],
  });

  const docxBuf = await Packer.toBuffer(doc);

  // In-memory XML & settings.xml sanity check
  const docxZip = await JSZip.loadAsync(docxBuf);
  const settingsFile = docxZip.file("word/settings.xml");
  if (!settingsFile) throw new Error("DOCX missing word/settings.xml");
  const settingsXml = await settingsFile.async("string");
  if (!/<w:updateFields\b/i.test(settingsXml)) {
    throw new Error("DOCX word/settings.xml missing <w:updateFields>");
  }
  let xmlCount = 0;
  for (const [name, entry] of Object.entries(docxZip.files)) {
    if (entry.dir) continue;
    if (name.endsWith(".xml") || name.endsWith(".rels")) {
      const text = await entry.async("string");
      assertValidXml(text, `DOCX ${name}`);
      xmlCount++;
    }
  }

  const outRel = "Mental_Omega_Novel_Readers_Edition.docx";
  fs.writeFileSync(path.join(rootDir, outRel), docxBuf);
  return {
    file: outRel,
    bytes: docxBuf.length,
    xmlValidatedCount: xmlCount,
  };
}

export async function compileReadersEdition(rootDir = path.resolve(import.meta.dirname, ".."), options = {}) {
  const quiet = Boolean(options.quiet);
  const t0 = Date.now();
  const { sections, allChapters } = loadReadersEditionChapters(rootDir);

  if (!quiet) {
    console.log(`[compile_readers_edition] Loaded ${allChapters.length} chapters across ${sections.length} parts.`);
  }

  const mdStats = buildReadersMarkdown(rootDir, sections, allChapters);
  if (!quiet) {
    console.log(`  -> ${mdStats.file}: ${mdStats.bytes} bytes (${mdStats.totalCjk} CJK chars)`);
  }

  const epubStats = await buildReadersEpub3(rootDir, sections, allChapters);
  if (!quiet) {
    console.log(`  -> ${epubStats.file}: ${epubStats.bytes} bytes (${epubStats.xmlValidatedCount} XML/XHTML validated)`);
  }

  const docxStats = await buildReadersDocx(rootDir, sections, allChapters);
  if (!quiet) {
    console.log(`  -> ${docxStats.file}: ${docxStats.bytes} bytes (${docxStats.xmlValidatedCount} XML/RELS validated)`);
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(2);
  if (!quiet) {
    console.log(`[compile_readers_edition] Done in ${elapsed}s.`);
  }

  return {
    chapters: allChapters.length,
    totalCjk: mdStats.totalCjk,
    md: mdStats,
    epub: epubStats,
    docx: docxStats,
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (isMain) {
  let rootDir = path.resolve(import.meta.dirname, "..");
  let quiet = false;
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith("--root=")) rootDir = path.resolve(arg.slice("--root=".length));
    else if (arg === "--quiet") quiet = true;
  }
  compileReadersEdition(rootDir, { quiet }).catch((err) => {
    console.error("[compile_readers_edition] FATAL:", err);
    process.exit(1);
  });
}
