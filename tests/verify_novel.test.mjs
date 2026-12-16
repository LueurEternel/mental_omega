import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import JSZip from "jszip";
import { Document, HeadingLevel, Packer, Paragraph, TableOfContents, TextRun } from "docx";

const VERIFY_SCRIPT = path.resolve(import.meta.dirname, "..", "scripts", "verify_novel.mjs");

function makeCjkParagraph(chars) {
  const unit = "夜色笼罩着战火纷飞的海岸线装甲纵队在冷雨中缓缓推进无线电频道里传来低沉而冷静的指令";
  let out = "";
  while (out.length < chars) out += unit;
  return out.slice(0, chars);
}

function buildManifestAndTimeline() {
  const missions = [];
  const makeList = (faction, prefix, count, endId) => {
    const out = [];
    for (let i = 1; i <= count; i++) {
      let id;
      let isCoop = i > count - 12 && faction !== "foehn";
      if (faction === "allied" && i === 1) id = "AREDDAWN";
      else if (faction === "allied" && i === 27) id = "AGRID";
      else if (faction === "allied" && i === 28) id = "AINSOMNIA";
      else if (faction === "allied" && i === 29) id = "AWITHER";
      else if (faction === "allied" && i === 30) id = "AHAMARTIA";
      else if (faction === "soviet" && i === 1) id = "SARCHE";
      else if (faction === "soviet" && i === 2) id = "SBLEED";
      else if (faction === "soviet" && i === 25) id = "SECLIPSE";
      else if (faction === "soviet" && i === 28) id = "SARMS";
      else if (faction === "soviet" && i === 29) id = "SFATAL";
      else if (faction === "epsilon" && i === 2) {
        id = "COOP-E02";
        isCoop = true;
      } else if (faction === "epsilon" && i === 3) id = "EHUMAN";
      else if (faction === "epsilon" && i === 20) id = "ESPLIT";
      else if (faction === "epsilon" && i === 21) id = "ESANDS";
      else if (faction === "epsilon" && i === 22) {
        id = "COOP-E11";
        isCoop = true;
      } else if (faction === "epsilon" && i === 23) id = "ENIGHT";
      else if (faction === "epsilon" && i === 24) id = "ESURV";
      else if (faction === "epsilon" && i === 32) {
        id = "E032_SP";
        isCoop = false;
      } else if (faction === "epsilon" && i === 41) {
        id = "E041_SP";
        isCoop = false;
      } else if (faction === "foehn" && i === 1) id = "FCAPSULE";
      else if (faction === "foehn" && i === 2) id = "FNOBODY";
      else if (faction === "foehn" && i === 6) id = "FPOINT";
      else if (faction === "foehn" && i === 7) id = "FREMNANT";
      else if (isCoop) id = `COOP-${prefix}${String(i - (count - 12)).padStart(2, "0")}`;
      else id = `${prefix}${String(i).padStart(3, "0")}`;
      const cat = isCoop ? "CoOp" : faction === "foehn" && i >= 2 && i <= 7 ? "Origins" : "Act1";
      out.push({ id, faction, cat });
    }
    out.push({ id: endId, faction, cat: "Ending" });
    return out;
  };

  const all = [
    ...makeList("allied", "A", 42, "ALLEND"),
    ...makeList("soviet", "S", 42, "SOVEND"),
    ...makeList("epsilon", "E", 42, "EPSEND"),
    ...makeList("foehn", "F", 7, "FOEEND"),
  ];

  const facFolder = {
    allied: "01_allied",
    soviet: "02_soviet",
    epsilon: "03_epsilon",
    foehn: "04_foehn",
  };

  let idx = 1;
  for (const m of all) {
    const numStr = String(idx).padStart(3, "0");
    missions.push({
      mission_id: m.id,
      faction: m.faction,
      category: m.cat,
      chronological_index: idx,
      chapter_number: String(idx).padStart(2, "0"),
      chapter_file: `chapters/${facFolder[m.faction]}/${numStr}_${m.id.toLowerCase()}.md`,
      chapter_title: `${m.id} 战火纪元`,
      source_mix: "expandmo97.mix",
    });
    idx++;
  }
  return missions;
}

async function createValidFixture(rootDir) {
  fs.mkdirSync(path.join(rootDir, "sources", "csf"), { recursive: true });
  fs.mkdirSync(path.join(rootDir, "sources", "lore"), { recursive: true });
  fs.mkdirSync(path.join(rootDir, "sources", "missions"), { recursive: true });
  fs.mkdirSync(path.join(rootDir, "sources", "web_official"), { recursive: true });
  fs.mkdirSync(path.join(rootDir, "provenance"), { recursive: true });

  // CSF dictionaries (>= 10000 keys each)
  const enCsf = {};
  const zhCsf = {};
  for (let i = 0; i < 10010; i++) {
    enCsf[`key:test_${i}`] = `English ${i}`;
    zhCsf[`key:test_${i}`] = `中文 ${i}`;
  }
  enCsf["Brief:AREDDAWN"] = "Defend the capital.";
  zhCsf["Brief:AREDDAWN"] = "保卫首都。";
  fs.writeFileSync(path.join(rootDir, "sources", "csf", "en.json"), JSON.stringify(enCsf));
  fs.writeFileSync(path.join(rootDir, "sources", "csf", "zh.json"), JSON.stringify(zhCsf));

  // RCKVID subtitles
  const lines = Array.from({ length: 19 }, (_, i) => ({ index: i + 1, en: `EN ${i}`, zh: `中 ${i}` }));
  fs.writeFileSync(path.join(rootDir, "sources", "lore", "rckvid_subtitles.json"), JSON.stringify({ lines }));

  // Web official
  fs.writeFileSync(
    path.join(rootDir, "sources", "web_official", "global_timeline.json"),
    JSON.stringify({ source: "https://moapyr.fandom.com/wiki/Storyline" })
  );
  fs.writeFileSync(
    path.join(rootDir, "sources", "web_official", "coop_en.json"),
    JSON.stringify({ source: "https://mentalomega.com/campaign" })
  );
  fs.writeFileSync(
    path.join(rootDir, "sources", "web_official", "zh_terminology_official.json"),
    JSON.stringify({
      metadata: {
        primary_sources: [{ url: "http://mentalomega.com/ch/factions" }],
        anti_drift_warnings: [
          { canonical_zh: "西格弗里德", rejected_variants: ["齐格弗里德"], en: "Siegfried" },
          { canonical_zh: "友川纪夫", rejected_variants: ["诺里奥"], en: "Norio" },
          { canonical_zh: "菲因", rejected_variants: ["芬"], en: "Fin" },
        ],
      },
    })
  );
  fs.writeFileSync(
    path.join(rootDir, "sources", "web_official", "allied_timeline.md"),
    "# Allied\nhttps://mentalomega.com/story\n"
  );

  // Timeline & Manifest + 137 dossiers + chapters + provenance
  const entries = buildManifestAndTimeline();
  fs.writeFileSync(path.join(rootDir, "sources", "sources_manifest.json"), JSON.stringify({ missions: entries }));
  fs.writeFileSync(path.join(rootDir, "sources", "timeline_master.json"), JSON.stringify({ timeline: entries }));

  // Easter eggs (real schemas: chapters, all43EpsilonMaps, foehnMaps)
  const eggsDir = path.join(rootDir, "sources", "easter_eggs");
  fs.mkdirSync(eggsDir, { recursive: true });
  fs.writeFileSync(
    path.join(eggsDir, "allied_soviet_eggs.json"),
    JSON.stringify({
      chapters: [
        {
          mission_id: "SBLEED",
          primary_eggs: [{ trigger_id: "01000012" }],
          crate_triggers: [],
          canon_safe_literary_hook: "自由女神像附近隐藏触发器。",
        },
      ],
    })
  );
  fs.writeFileSync(
    path.join(eggsDir, "epsilon_ep23_ep24_eggs.json"),
    JSON.stringify({
      all43EpsilonMaps: [
        {
          missionId: "EPSEND",
          coreDestroyedJingles: ["01000033"],
          keywordTriggers: [],
          counts: { triggers: 10 },
        },
      ],
    })
  );
  fs.writeFileSync(
    path.join(eggsDir, "foehn_capsule_reznov_eggs.json"),
    JSON.stringify({
      foehnMaps: [
        {
          missionId: "FCAPSULE",
          secretCandidates: [{ trigger_id: "01000077" }],
          allTextMessages: ["Time Capsule Memory"],
        },
      ],
    })
  );

  const provByFac = { allied: [], soviet: [], epsilon: [], foehn: [] };
  const allMdChunks = [];

  // Frontmatter (with fenced CODEX table and >= 5000 CJK chars)
  const fmDir = path.join(rootDir, "chapters", "00_frontmatter");
  fs.mkdirSync(fmDir, { recursive: true });
  const fmPrefaceTitle = "序章 终结纪元与世界时间线";
  const fmCodexTitle = "设定集 阵营、子阵营与英雄图鉴";
  const fmPreface = `# ${fmPrefaceTitle}\n\n${makeCjkParagraph(2600)}\n`;
  const fmCodex =
    `# ${fmCodexTitle}\n\n${makeCjkParagraph(2600)}\n\n` +
    `<!-- CODEX_TABLE_START -->\n- 盟军：美国 / 欧洲联盟 / 太平洋阵线\n- 苏联：苏俄 / 拉丁同盟 / 中国\n<!-- CODEX_TABLE_END -->\n`;
  fs.writeFileSync(path.join(fmDir, "00_preface_and_timeline.md"), fmPreface);
  fs.writeFileSync(path.join(fmDir, "01_world_and_factions_codex.md"), fmCodex);
  allMdChunks.push(fmPreface, fmCodex);

  provByFac.foehn.push(
    {
      chapter_file: "chapters/00_frontmatter/00_preface_and_timeline.md",
      mission_ids: [],
      csf_keys_used: ["brief:areddawn"],
      official_urls: ["https://mentalomega.com/story"],
      key_characters: ["爱因斯坦"],
      canon_outcome_summary: "序言梳理三大战役时代时间线。",
      easter_eggs_referenced: [],
    },
    {
      chapter_file: "chapters/00_frontmatter/01_world_and_factions_codex.md",
      mission_ids: [],
      csf_keys_used: ["key:test_0"],
      official_urls: ["https://mentalomega.com/factions"],
      key_characters: ["西格弗里德"],
      canon_outcome_summary: "四大阵营与十二子阵营档案总览。",
      easter_eggs_referenced: [],
    }
  );

  const chapterListForEbook = [
    { id: "fm0", title: fmPrefaceTitle, body: fmPreface },
    { id: "fm1", title: fmCodexTitle, body: fmCodex },
  ];

  for (const e of entries) {
    const isEnd = e.category === "Ending";
    const isCoop = e.category === "CoOp";
    const dossier = {
      mission_id: e.mission_id,
      faction: e.faction,
      category: e.category,
      source_mix: e.source_mix,
      title_en: `Mission ${e.mission_id}`,
      title_zh: `任务 ${e.mission_id}`,
      briefing_en: isEnd ? null : `Brief EN ${e.mission_id}`,
      briefing_zh: isEnd || isCoop ? null : `任务简报 ${e.mission_id}`,
      coop_briefing_zh: isCoop ? `合作简报 ${e.mission_id}` : null,
      post_en: isEnd || isCoop ? null : `Post EN ${e.mission_id}`,
      post_zh: isEnd || isCoop ? null : `战后总结 ${e.mission_id}`,
    };
    fs.writeFileSync(path.join(rootDir, "sources", "missions", `${e.mission_id}.json`), JSON.stringify(dossier));

    const arsenalDir = path.join(rootDir, "sources", "mission_arsenals", e.faction);
    fs.mkdirSync(arsenalDir, { recursive: true });
    fs.writeFileSync(
      path.join(arsenalDir, `${e.mission_id}.json`),
      JSON.stringify({
        mission_id: e.mission_id,
        faction: e.faction,
        units: [{ id: "ETNK", name_en: "Paladin Tank", name_zh: "冥卫坦克" }],
      })
    );

    const floor = isEnd ? 2200 : isCoop ? 1800 : 2600;
    const heading =
      e.chronological_index === 1
        ? `# 第01章 ${e.chapter_title}`
        : e.chronological_index % 2 === 0
          ? `# 第${e.chronological_index}章 ${e.chapter_title}`
          : `# ${e.chapter_title}`;
    const imperiumMids = new Set([
      "AREDDAWN",
      "COOP-A01",
      "AGRID",
      "AINSOMNIA",
      "AWITHER",
      "AHAMARTIA",
      "ALLEND",
      "FPOINT",
      "FREMNANT",
      "FOEEND",
    ]);
    const imperiumLine = imperiumMids.has(e.mission_id) ? "\n代号IMPERIUM的联络官在通讯频道低声回传了坐标。\n" : "";
    const body = `${heading}\n\n冥卫坦克连队沿着公路展开阵型。${imperiumLine}\n\n${makeCjkParagraph(floor + 20)}\n`;
    const absCh = path.join(rootDir, e.chapter_file);
    fs.mkdirSync(path.dirname(absCh), { recursive: true });
    fs.writeFileSync(absCh, body);
    allMdChunks.push(body);
    chapterListForEbook.push({ id: `ch_${e.chapter_number}`, title: e.chapter_title, body });

    const eggMids = new Set(["SBLEED", "EPSEND", "FCAPSULE"]);
    provByFac[e.faction].push({
      chapter_file: e.chapter_file,
      chapter_title: e.chapter_title,
      mission_ids: [e.mission_id],
      csf_keys_used: ["BRIEF:AREDDAWN", "key:test_1"],
      map_sources: [`sources/missions/${e.mission_id}.json`],
      official_urls: ["https://mentalomega.com/campaign"],
      key_characters: ["盟军指挥官"],
      canon_outcome_summary: `${e.mission_id} 剧情严格按官方设定收束。`,
      easter_eggs_referenced: eggMids.has(e.mission_id) ? [`${e.mission_id}: secret trigger`] : [],
    });
  }

  // Epilogue (with fenced CHRONOLOGY table and >= 2500 CJK chars)
  const epDir = path.join(rootDir, "chapters", "05_epilogue");
  fs.mkdirSync(epDir, { recursive: true });
  const epTitle = "终章 终局交汇与全战役编年表";
  const epBody =
    `# ${epTitle}\n\nIMPERIUM在终章档案中留下了最后一份观测记录。\n\n${makeCjkParagraph(2600)}\n\n` +
    `<!-- CHRONOLOGY_TABLE_START -->\n1. SARCHE\n2. AREDDAWN\n<!-- CHRONOLOGY_TABLE_END -->\n`;
  fs.writeFileSync(path.join(epDir, "99_epilogue_and_chronology.md"), epBody);
  allMdChunks.push(epBody);
  chapterListForEbook.push({ id: "ep99", title: epTitle, body: epBody });
  provByFac.foehn.push({
    chapter_file: "chapters/05_epilogue/99_epilogue_and_chronology.md",
    mission_ids: [],
    csf_keys_used: ["key:test_2"],
    official_urls: ["https://moapyr.fandom.com/wiki/Storyline"],
    key_characters: ["尤里", "云茹"],
    canon_outcome_summary: "四大阵营终局交汇与编年索引。",
    easter_eggs_referenced: [],
  });

  fs.writeFileSync(path.join(rootDir, "provenance", "01_allied_provenance.json"), JSON.stringify({ faction: "allied", chapters: provByFac.allied }));
  fs.writeFileSync(path.join(rootDir, "provenance", "02_soviet_provenance.json"), JSON.stringify({ faction: "soviet", chapters: provByFac.soviet }));
  fs.writeFileSync(path.join(rootDir, "provenance", "03_epsilon_provenance.json"), JSON.stringify({ faction: "epsilon", chapters: provByFac.epsilon }));
  fs.writeFileSync(path.join(rootDir, "provenance", "04_foehn_provenance.json"), JSON.stringify({ faction: "foehn", chapters: provByFac.foehn }));

  // Complete Markdown (>= 650,000 UTF-8 bytes)
  const fullMd =
    `# 心灵终结 3.3.6 编年体完整小说\n\n` +
    `## 第一部 同盟国联军\n## 第二部 苏联\n## 第三部 厄普西隆军\n## 第四部 焚风反抗军\n\n` +
    allMdChunks.join("\n---\n\n");
  fs.writeFileSync(path.join(rootDir, "Mental_Omega_3.3.6_Complete_Novel.md"), fullMd);

  // EPUB 3
  const zip = new JSZip();
  zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
  zip.file(
    "META-INF/container.xml",
    `<?xml version="1.0" encoding="UTF-8"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`
  );
  const manifestItems = [
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
    `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
    ...chapterListForEbook.map((c) => `<item id="${c.id}" href="${c.id}.xhtml" media-type="application/xhtml+xml"/>`),
  ].join("\n");
  const spineItems = chapterListForEbook.map((c) => `<itemref idref="${c.id}"/>`).join("\n");
  zip.file(
    "OEBPS/content.opf",
    `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">urn:uuid:1234</dc:identifier><dc:title>MO 3.3.6</dc:title><dc:language>zh-CN</dc:language><meta property="dcterms:modified">2026-12-16T04:00:00Z</meta></metadata><manifest>${manifestItems}</manifest><spine toc="ncx">${spineItems}</spine></package>`
  );
  const navPoints = chapterListForEbook
    .map((c, idx) => `<navPoint id="np_${idx + 1}" playOrder="${idx + 1}"><navLabel><text>${c.title}</text></navLabel><content src="${c.id}.xhtml"/></navPoint>`)
    .join("");
  zip.file(
    "OEBPS/toc.ncx",
    `<?xml version="1.0" encoding="UTF-8"?><ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="urn:uuid:1234"/></head><docTitle><text>MO 3.3.6</text></docTitle><navMap>${navPoints}</navMap></ncx>`
  );
  const navLis = chapterListForEbook.map((c) => `<li><a href="${c.id}.xhtml">${c.title}</a></li>`).join("");
  zip.file(
    "OEBPS/nav.xhtml",
    `<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>TOC</title></head><body><nav epub:type="toc"><ol>${navLis}</ol></nav></body></html>`
  );
  for (const c of chapterListForEbook) {
    zip.file(
      `OEBPS/${c.id}.xhtml`,
      `<?xml version="1.0" encoding="UTF-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>${c.title}</title></head><body><h1>${c.title}</h1><p>正文</p></body></html>`
    );
  }
  const epubBuf = await zip.generateAsync({ type: "nodebuffer" });
  fs.writeFileSync(path.join(rootDir, "Mental_Omega_3.3.6_Complete_Novel.epub"), epubBuf);

  // DOCX
  const doc = new Document({
    features: { updateFields: true },
    sections: [
      {
        children: [
          new TableOfContents("目录", { hyperlink: true }),
          new Paragraph({ text: "第一部 同盟国联军", heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: "第二部 苏联", heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: "第三部 厄普西隆军", heading: HeadingLevel.HEADING_1 }),
          new Paragraph({ text: "第四部 焚风反抗军", heading: HeadingLevel.HEADING_1 }),
          ...chapterListForEbook.map((c) => new Paragraph({ children: [new TextRun(c.title)], heading: HeadingLevel.HEADING_2 })),
        ],
      },
    ],
  });
  const docxBuf = await Packer.toBuffer(doc);
  fs.writeFileSync(path.join(rootDir, "Mental_Omega_3.3.6_Complete_Novel.docx"), docxBuf);
}

function runVerify(rootDir, extraArgs = []) {
  try {
    execFileSync(process.execPath, [VERIFY_SCRIPT, `--root=${rootDir}`, "--quiet", ...extraArgs], { stdio: "pipe" });
    return { code: 0, report: JSON.parse(fs.readFileSync(path.join(rootDir, "tests", "gate1_report.json"), "utf8")) };
  } catch (err) {
    return { code: err.status ?? 1, report: JSON.parse(fs.readFileSync(path.join(rootDir, "tests", "gate1_report.json"), "utf8")) };
  }
}

test("verify_novel passes valid synthetic full workspace and catches negative regressions", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mo_verify_test_"));
  try {
    await createValidFixture(tmpDir);

    // 1. Valid full run (plus --stage=sources check)
    const srcOnly = runVerify(tmpDir, ["--stage=sources"]);
    assert.equal(srcOnly.code, 0, `Expected sources stage pass, got: ${JSON.stringify(srcOnly.report.errors)}`);
    assert.equal(srcOnly.report.checks.sources.mission_arsenals_checked, 137);
    assert.equal(srcOnly.report.checks.sources.easter_egg_files, 3);
    assert.equal(srcOnly.report.checks.sources.easter_egg_records, 3);

    const ok = runVerify(tmpDir);
    assert.equal(ok.code, 0, `Expected pass, got errors: ${JSON.stringify(ok.report.errors)}`);
    assert.equal(ok.report.overall_passed, true);
    assert.equal(ok.report.checks.sources.sp_post_en_ok, 97);
    assert.equal(ok.report.checks.sources.coop_brief_en_ok, 36);
    assert.equal(ok.report.checks.prose.imperium_chapters, 11);
    assert.equal(ok.report.checks.prose.imperium_directories, 3);
    assert.equal(ok.report.checks.prose.old_name_leaks, 0);
    assert.equal(ok.report.checks.provenance.easter_eggs_referenced_defined, 140);
    assert.equal(ok.report.checks.provenance.easter_eggs_referenced_populated, 3);

    // 2. Anti-drift / transliteration / UI-leak / generic-without-named-units / NCX non-monotonic / missing provenance fields / old name 杰克·哈洛
    const ch1 = path.join(tmpDir, "chapters", "01_allied", "001_areddawn.md");
    const origCh1 = fs.readFileSync(ch1, "utf8");
    const strippedCh1 = origCh1.replace(/冥卫坦克/g, "战车").replace(/IMPERIUM/g, "杰克·哈洛");
    fs.writeFileSync(
      ch1,
      `${strippedCh1}\n齐格弗里德 战神坦克 吴秀蓉 凤小队 迦楼罗 卡玛斯 喀什米尔 ？？？：\n玩家一 不再会导致任务失败 提示—— 资金箱 耐久度 重型火炮 [CSF:BAD]\n- 1\n- 2\n- 3\n- 4\n`
    );

    const prov1Path = path.join(tmpDir, "provenance", "01_allied_provenance.json");
    const origProv1 = fs.readFileSync(prov1Path, "utf8");
    const prov1 = JSON.parse(origProv1);
    prov1.chapters[0].csf_keys_used.push("NO_SUCH_KEY");
    prov1.chapters[0].key_characters.push("杰克·哈洛");
    delete prov1.chapters[0].canon_outcome_summary;
    delete prov1.chapters[0].easter_eggs_referenced;
    fs.writeFileSync(prov1Path, JSON.stringify(prov1));

    const prov2Path = path.join(tmpDir, "provenance", "02_soviet_provenance.json");
    const origProv2 = fs.readFileSync(prov2Path, "utf8");
    const prov2 = JSON.parse(origProv2);
    const sbleedEntry = prov2.chapters.find((c) => c.mission_ids.includes("SBLEED"));
    sbleedEntry.easter_eggs_referenced = [];
    fs.writeFileSync(prov2Path, JSON.stringify(prov2));

    // Corrupt EPUB mimetype compression (DEFLATE instead of STORE) + non-monotonic NCX playOrder
    const epubPath = path.join(tmpDir, "Mental_Omega_3.3.6_Complete_Novel.epub");
    const origEpub = fs.readFileSync(epubPath);
    const badZip = await JSZip.loadAsync(origEpub);
    badZip.file("mimetype", "application/epub+zip", { compression: "DEFLATE" });
    const origNcx = await badZip.file("OEBPS/toc.ncx").async("string");
    badZip.file("OEBPS/toc.ncx", origNcx.replace('playOrder="2"', 'playOrder="5"'));
    fs.writeFileSync(epubPath, await badZip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));

    const bad = runVerify(tmpDir);
    assert.equal(bad.code, 1);
    assert.equal(bad.report.overall_passed, false);
    for (const expectedTrap of [
      "齐格弗里德",
      "战神坦克",
      "吴秀蓉",
      "凤小队",
      "迦楼罗",
      "卡玛斯",
      "喀什米尔",
      "？？？：",
      "玩家一",
      "不再会导致任务失败",
      "提示——",
      "资金箱",
      "耐久度",
      "重型火炮",
      "[CSF:",
      "zero-outline",
      "NO_SUCH_KEY",
      "canon_outcome_summary",
      "STORE",
      "non-monotonic playOrder",
      "杰克·哈洛",
      "IMPERIUM",
      "missing \"easter_eggs_referenced\"",
      "easter_eggs_referenced\" must be populated",
    ]) {
      assert.ok(
        bad.report.errors.some((e) => e.includes(expectedTrap)),
        `Should catch "${expectedTrap}" in errors: ${JSON.stringify(bad.report.errors)}`
      );
    }

    // Generic phrase WITH named mission arsenal unit should only warn (exit 0)
    fs.writeFileSync(ch1, `${origCh1}\n重型火炮轰鸣，但冥卫坦克依然稳步推进。\n`);
    fs.writeFileSync(prov1Path, origProv1);
    fs.writeFileSync(prov2Path, origProv2);
    fs.writeFileSync(epubPath, origEpub);
    const warnOnly = runVerify(tmpDir);
    assert.equal(warnOnly.code, 0, `Expected pass with warning, got: ${JSON.stringify(warnOnly.report.errors)}`);
    assert.ok(warnOnly.report.warnings.some((w) => w.includes("重型火炮")), "Should warn on generic phrase when named unit present");

    // Verify single-char "芬" in normal words like "气氛" does NOT false-positive
    fs.writeFileSync(ch1, `${origCh1}\n现场气氛十分紧张，芬兰前线传来急电。\n`);
    const okClean = runVerify(tmpDir);
    assert.equal(okClean.code, 0, `Unexpected errors: ${JSON.stringify(okClean.report.errors)}`);

    // Verify wrong chapter number in H1 is rejected + empty easter egg file is rejected + bad Foehn order rejected
    const egg1Path = path.join(tmpDir, "sources", "easter_eggs", "allied_soviet_eggs.json");
    const origEgg1 = fs.readFileSync(egg1Path, "utf8");
    fs.writeFileSync(egg1Path, JSON.stringify({ entries: [] }));
    fs.writeFileSync(ch1, origCh1.replace("# 第01章", "# 第99章"));

    const tmPath = path.join(tmpDir, "sources", "timeline_master.json");
    const origTm = fs.readFileSync(tmPath, "utf8");
    const badTm = JSON.parse(origTm);
    const fcIdx = badTm.timeline.findIndex((x) => x.mission_id === "FCAPSULE");
    const fnIdx = badTm.timeline.findIndex((x) => x.mission_id === "FNOBODY");
    [badTm.timeline[fcIdx], badTm.timeline[fnIdx]] = [badTm.timeline[fnIdx], badTm.timeline[fcIdx]];
    fs.writeFileSync(tmPath, JSON.stringify(badTm));

    const badNum = runVerify(tmpDir);
    assert.equal(badNum.code, 1);
    assert.ok(badNum.report.errors.some((e) => e.includes("does not match timeline_master.json")), "Should reject wrong chapter number");
    assert.ok(badNum.report.errors.some((e) => e.includes("allied_soviet_eggs.json")), "Should reject empty easter egg records");
    assert.ok(badNum.report.errors.some((e) => e.includes("FCAPSULE") && e.includes("FNOBODY")), "Should reject FCAPSULE after FNOBODY");
    fs.writeFileSync(egg1Path, origEgg1);
    fs.writeFileSync(tmPath, origTm);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
