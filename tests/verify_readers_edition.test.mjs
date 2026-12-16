import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import JSZip from "jszip";
import { compileReadersEdition } from "../scripts/compile_readers_edition.mjs";
import {
  verifyReadersEdition,
  verifyStandaloneChapter,
  verifyStandaloneDir,
} from "./verify_readers_edition.mjs";

const VERIFY_SCRIPT = path.resolve(import.meta.dirname, "verify_readers_edition.mjs");

const BOOKS = [
  { key: "allied", dir: "01_allied", count: 12, dateline: "*1982年3月8日 · 华盛顿特区*" },
  { key: "soviet", dir: "02_soviet", count: 11, dateline: "*1972年5月12日 · 东乌克兰*" },
  { key: "epsilon", dir: "03_epsilon", count: 11, dateline: "*1977年1月13日 · 哈萨克斯坦，列宁斯克航天区*" },
  { key: "foehn", dir: "04_foehn", count: 8, dateline: "*1983年 · 阿富汗，巴米扬峡谷*" },
];

function makeCjkProse(targetChars) {
  const unit =
    "雨点敲打在冰冷的装甲车顶上，远方地平线传来低沉的炮火回响，无线电频道里只剩下规律的静电底噪与士兵平稳的呼吸声。";
  let out = "";
  while (out.length < targetChars) out += unit;
  return out.slice(0, targetChars);
}

function createSyntheticArchive(rootDir) {
  // 1. Archive files (chapters/, sources/, provenance/, Mental_Omega_3.3.6_Complete_Novel.*)
  fs.mkdirSync(path.join(rootDir, "chapters", "01_allied"), { recursive: true });
  fs.writeFileSync(path.join(rootDir, "chapters", "01_allied", "01_AREDDAWN.md"), "# 序幕\n\n归档正文。\n");

  fs.mkdirSync(path.join(rootDir, "sources", "web_official"), { recursive: true });
  const timeline = {
    factions: {
      allied: [
        { mission_id: "AREDDAWN", mission_code: "A01", faction: "allied" },
        { mission_id: "COOP-A01", mission_code: "COOP-A01", faction: "allied" },
        { mission_id: "ALLEND", mission_code: "ALLEND", faction: "allied" },
      ],
      soviet: [
        { mission_id: "SARCHE", mission_code: "SARCHE", faction: "soviet" },
        { mission_id: "SOVEND", mission_code: "SOVEND", faction: "soviet" },
      ],
      epsilon: [
        { mission_id: "COOP-E01", mission_code: "COOP-E01", faction: "epsilon" },
        { mission_id: "EPSEND", mission_code: "EPSEND", faction: "epsilon" },
      ],
      foehn: [
        { mission_id: "FCAPSULE", mission_code: "FCAPSULE", faction: "foehn" },
        { mission_id: "FOEEND", mission_code: "FOEEND", faction: "foehn" },
      ],
    },
  };
  fs.writeFileSync(path.join(rootDir, "sources", "timeline_master.json"), JSON.stringify(timeline, null, 2));
  fs.writeFileSync(
    path.join(rootDir, "sources", "web_official", "zh_terminology_official.json"),
    JSON.stringify({
      metadata: {
        anti_drift_warnings: [
          { canonical_zh: "西格弗里德", rejected_variants: ["齐格弗里德"], en: "Siegfried" },
          { canonical_zh: "菲因", rejected_variants: ["芬"], en: "Fin" },
        ],
      },
    })
  );
  fs.writeFileSync(
    path.join(rootDir, "sources", "unit_fx_ground_truth.json"),
    JSON.stringify({
      metadata: { counts: { total: 2 } },
      units: {
        ABRM: {
          id: "ABRM",
          name_zh: "艾布拉姆斯坦克",
          weapons: {
            secondary: {
              weapon_id: "AbramsLaser",
              is_laser: true,
              laser_inner_rgb: "200,0,0",
              laser_color_zh: "深红/绯红激光",
            },
          },
        },
        AERO: {
          id: "AERO",
          name_zh: "天火防空坦克",
          weapons: {
            secondary: {
              weapon_id: "AeroblazeLaser",
              is_laser: true,
              laser_inner_rgb: "200,0,0",
              laser_color_zh: "深红/绯红激光",
            },
          },
        },
      },
    })
  );

  fs.mkdirSync(path.join(rootDir, "provenance"), { recursive: true });
  fs.writeFileSync(path.join(rootDir, "provenance", "01_allied_provenance.json"), JSON.stringify({ chapters: [] }));

  for (const name of [
    "Mental_Omega_3.3.6_Complete_Novel.md",
    "Mental_Omega_3.3.6_Complete_Novel.epub",
    "Mental_Omega_3.3.6_Complete_Novel.docx",
  ]) {
    fs.writeFileSync(path.join(rootDir, name), "ARCHIVE_PLACEHOLDER_CONTENT");
  }

  // 2. Standing Playbook inside readers_edition/ (must be preserved & excluded)
  fs.mkdirSync(path.join(rootDir, "readers_edition"), { recursive: true });
  fs.writeFileSync(
    path.join(rootDir, "readers_edition", "LITERARY_CRAFT_PLAYBOOK.md"),
    "# 叙事技法与慢燃打磨手册（Literary Craft Playbook v3.0）\n\n> **内容防火墙铁律**：严禁编译进正文。\n"
  );
}

function populateSynthetic42Chapters(rootDir) {
  const andiAllied = new Set([1, 9, 11, 12]);
  const andiFoehn = new Set([6, 7, 8]);

  for (const book of BOOKS) {
    const dirAbs = path.join(rootDir, "readers_edition", book.dir);
    fs.mkdirSync(dirAbs, { recursive: true });

    for (let i = 1; i <= book.count; i++) {
      const seqStr = String(i).padStart(2, "0");
      const fileName = `${seqStr}_chapter_slug_${book.key}.md`;
      const lines = [`# 第${i}章 静夜微光录${book.key}${i}`, ""];
      if (i === 1) {
        lines.push(book.dateline, "");
      }

      const castMentions = [];
      if (book.key === "allied") {
        if (andiAllied.has(i)) castMentions.push("安迪擦了擦那支M60机匣，望向五角大楼的花岗岩台阶。");
        if (i <= 3) castMentions.push("凯伦·沃森调整着车长潜望镜，加百列·金在无线电里报出航向。");
        if (i === 4) castMentions.push("高桥健二把加密航图摊在桌上。");
      } else if (book.key === "soviet") {
        if (i <= 3) castMentions.push("阿列克谢·沃罗宁望向雪线，马特奥·席尔瓦检查着狙击镜。");
      } else if (book.key === "epsilon") {
        if (i <= 3) castMentions.push("异教低声下达指令，卡修斯·韦恩合上密码本，阿米娜·哈桑核对沙漠坐标。");
      } else if (book.key === "foehn") {
        if (i <= 3) castMentions.push("林海带领侦察组穿过山脊。");
        if (andiFoehn.has(i)) castMentions.push("安迪在风雪战壕里点亮烟头。");
      }

      // Include safe everyday words containing 氛 / 芬兰 / 如果 / 影像 + natural 9 similes (ideal 8-12), all sentences <= 75ch
      castMentions.push(
        "现场气氛十分凝重，芬兰前线与北方海面飘来淡淡的松木芬芳。如果热成像和自由女神像都失灵了，远方乌云依然像湿棉絮、沉得像铅皮屋顶、仿佛无声压下。天边火光宛如裂口，海浪如同暗潮，风声好似低鸣，炮声似铁锤，雪雾犹如纱幔，枪管冷得像铁块。"
      );

      lines.push(castMentions.join(" "), "");
      lines.push(makeCjkProse(3400), "");
      lines.push("---", "");
      lines.push(makeCjkProse(3500), "");

      fs.writeFileSync(path.join(dirAbs, fileName), lines.join("\n"), "utf8");
    }
  }
}

test("compile_readers_edition and verify_readers_edition pass synthetic 42-chapter workspace and catch negative regressions", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mo_readers_test_"));
  try {
    createSyntheticArchive(tmpDir);
    populateSynthetic42Chapters(tmpDir);

    // 1. Compile all 3 Reader's Edition deliverables
    const compiled = await compileReadersEdition(tmpDir, { quiet: true });
    assert.equal(compiled.chapters, 42);
    assert.ok(compiled.totalCjk >= 255000 && compiled.totalCjk <= 345000);

    // Verify DOCX uses * * * for scene break and omits LITERARY_CRAFT_PLAYBOOK
    const mdOut = fs.readFileSync(path.join(tmpDir, "Mental_Omega_Novel_Readers_Edition.md"), "utf8");
    assert.ok(!mdOut.includes("内容防火墙铁律"), "Playbook must not be compiled into .md");
    assert.ok(mdOut.includes("心灵终结：自由之风"));

    const docxZip = await JSZip.loadAsync(fs.readFileSync(path.join(tmpDir, "Mental_Omega_Novel_Readers_Edition.docx")));
    const docXml = await docxZip.file("word/document.xml").async("string");
    assert.ok(docXml.includes("* * *"), "DOCX should render --- scene break as * * *");

    // 2. Positive Gate 1 verification (exported API + CLI)
    const report = await verifyReadersEdition(tmpDir);
    assert.equal(report.overall_passed, true, `Expected pass, got errors: ${JSON.stringify(report.errors)}`);
    assert.equal(report.checks.prose.total_chapters, 42);
    assert.equal(report.checks.archive.playbook_ok, true);
    assert.ok(fs.existsSync(path.join(tmpDir, "tests", "readers_edition_gate1_report.json")));

    // CLI check
    execFileSync(process.execPath, [VERIFY_SCRIPT, `--root=${tmpDir}`, "--quiet"], { stdio: "pipe" });

    // 3. Negative Regression Trap A: prose leaks, anti-drift, v5.2 adverb & simile caps, clichés, lab jargon, unit_fx, 安迪/IMPERIUM
    const ch1Path = path.join(tmpDir, "readers_edition", "01_allied", "01_chapter_slug_allied.md");
    const origCh1 = fs.readFileSync(ch1Path, "utf8");

    const longSent = "夜色沿着防线推进而远方的雷达屏幕与加密无线电通讯网在寒风中始终保持着极度微弱的信号脉动直到黎明前最后一批装甲车队越过河岸防线并在泥泞阵地前彻底停稳下来才终于静下来。";
    const badCh1 = origCh1
      .replace("# 第1章", "# 第99章")
      .replace("*1982年3月8日 · 华盛顿特区*", "无日期开场")
      .replace(/安迪/g, "IMPERIUM")
      .concat(
        "\nAREDDAWN [CSF:BAD] [系统提示] 玩家一 任务失败 资金箱 耐久度 TODO 待补充\n" +
          "齐格弗里德 战神坦克 吴秀蓉 凤小队 迦楼罗 卡玛斯 喀什米尔 马尔弗 阿姆莉可 阿姆里奇 诺里奥 尤里卡 阿里兹 阿利兹 芸茹 米德加德 米德加尔特 异教徒 利布拉 莉布拉 杰克·哈洛\n" +
          "死死 死死 死死 缓缓 缓缓 缓缓 狠狠 狠狠 狠狠 猛地 猛地 猛地 瞬间 瞬间 瞬间 死死卡死\n" +
          "像铁 像风 像水 像山 像火 像石 像钢 像雷 像灰抹布 像砂纸 像灰铁兽 圣诞老人 省子弹 像断线风筝 像花岗岩 像陈年血痂\n" +
          "骨传导 冷油压 接地铜排 散热片咔哒地缩温\n" +
          "拨不通范登堡的一口井盖。接不通任何井盖。巨影压过街区屋顶又像一块铅皮屋顶。\n" +
          longSent.repeat(9) +
          "\n艾布拉姆斯坦克射出蓝色激光。\n" +
          "暴龙 法兰克福特 克林特-西木 史泰龙 北极熊\n" +
          "芬：快撤！\n- 1\n- 2\n- 3\n- 4\n"
      );
    fs.writeFileSync(ch1Path, badCh1, "utf8");

    // Warn-band long sentences (6 > 5, <= 8) on ch4Path
    const ch4WarnPath = path.join(tmpDir, "readers_edition", "01_allied", "04_chapter_slug_allied.md");
    const origCh4 = fs.readFileSync(ch4WarnPath, "utf8");
    fs.writeFileSync(ch4WarnPath, origCh4 + "\n" + longSent.repeat(6) + "\n", "utf8");

    // Under-length (< 4500 CJK) + YAML frontmatter, and over-length (> 10000 CJK) chapters
    const ch2Path = path.join(tmpDir, "readers_edition", "01_allied", "02_chapter_slug_allied.md");
    const origCh2 = fs.readFileSync(ch2Path, "utf8");
    fs.writeFileSync(ch2Path, "---\ntitle: frontmatter_leak\n---\n# 第2章 短章\n\n" + makeCjkProse(1000) + "\n", "utf8");

    const ch3Path = path.join(tmpDir, "readers_edition", "01_allied", "03_chapter_slug_allied.md");
    const origCh3 = fs.readFileSync(ch3Path, "utf8");
    fs.writeFileSync(ch3Path, "# 第3章 过长章\n\n" + makeCjkProse(11000) + "\n", "utf8");

    const badA = await verifyReadersEdition(tmpDir);
    assert.equal(badA.overall_passed, false);
    assert.ok(
      badA.warnings.some((w) => w.includes("04_chapter_slug_allied.md") && w.includes("exceeds warn threshold 5")),
      `Expected warning for 6 long sentences on ch4, got warnings: ${JSON.stringify(badA.warnings)}`
    );
    for (const trap of [
      "YAML frontmatter",
      "sequential chapter number",
      "dateline",
      "IMPERIUM",
      "continuity (安迪)",
      "AREDDAWN",
      "[CSF:...]",
      "[系统提示]",
      "玩家一",
      "任务失败",
      "资金箱",
      "耐久度",
      "TODO",
      "待补充",
      "zero-outline",
      "齐格弗里德",
      "异教徒",
      "利布拉",
      "莉布拉",
      "阿姆里奇",
      "阿利兹",
      "芸茹",
      "米德加尔特",
      "杰克·哈洛",
      'standalone single-char "芬"',
      'v5.2 combo "死死卡死"',
      'adverb "死死"',
      'adverb "缓缓"',
      'adverb "狠狠"',
      'adverb "猛地"',
      'adverb "瞬间"',
      "simile count",
      "灰抹布",
      "砂纸",
      "灰铁兽",
      "圣诞老人",
      "省子弹",
      "断线风筝",
      "花岗岩",
      "陈年血痂",
      "骨传导",
      "冷油压",
      "接地铜排",
      "散热片.*缩温",
      "long prose sentences (>75ch) count 9 exceeds cap 8",
      "拨不通.*井盖",
      "接不通.*井盖",
      "街区屋顶.*铅皮屋顶",
      "unit_fx_ground_truth.json",
      "暴龙",
      "法兰克福特",
      "克林特-西木",
      "史泰龙",
      "北极熊",
      "02_chapter_slug_allied.md): CJK count",
      "03_chapter_slug_allied.md): CJK count",
    ]) {
      assert.ok(
        badA.errors.some((e) => e.includes(trap)),
        `Expected error containing "${trap}", got: ${JSON.stringify(badA.errors)}`
      );
    }

    // Restore ch1, ch2, ch3, ch4
    fs.writeFileSync(ch1Path, origCh1, "utf8");
    fs.writeFileSync(ch2Path, origCh2, "utf8");
    fs.writeFileSync(ch3Path, origCh3, "utf8");
    fs.writeFileSync(ch4WarnPath, origCh4, "utf8");

    // 4. Negative Regression Trap B: 00_frontmatter & 05_epilogue presence, playbook leak into compiled .md,
    // corrupt EPUB mimetype & NCX, corrupt DOCX missing <w:updateFields>, mission code in filename
    const fmDir = path.join(tmpDir, "readers_edition", "00_frontmatter");
    const epDir = path.join(tmpDir, "readers_edition", "05_epilogue");
    fs.mkdirSync(fmDir, { recursive: true });
    fs.mkdirSync(epDir, { recursive: true });

    const ch4Path = path.join(tmpDir, "readers_edition", "01_allied", "04_chapter_slug_allied.md");
    const badFnCh4Path = path.join(tmpDir, "readers_edition", "01_allied", "04_COOP-A01_slug.md");
    fs.renameSync(ch4Path, badFnCh4Path);

    const compiledMdPath = path.join(tmpDir, "Mental_Omega_Novel_Readers_Edition.md");
    const origCompiledMd = fs.readFileSync(compiledMdPath, "utf8");
    fs.writeFileSync(
      compiledMdPath,
      origCompiledMd + "\n内容防火墙铁律\nFCAPSULE\n## 本章图鉴伴读\n![图](visual_cache/rendered_assets/ch01/test.png)\n",
      "utf8"
    );

    const epubPath = path.join(tmpDir, "Mental_Omega_Novel_Readers_Edition.epub");
    const origEpub = fs.readFileSync(epubPath);
    const badZip = await JSZip.loadAsync(origEpub);
    badZip.file("mimetype", "application/epub+zip", { compression: "DEFLATE" });
    const origNcx = await badZip.file("OEBPS/toc.ncx").async("string");
    badZip.file("OEBPS/toc.ncx", origNcx.replace('playOrder="2"', 'playOrder="9"'));
    fs.writeFileSync(epubPath, await badZip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));

    const docxPath = path.join(tmpDir, "Mental_Omega_Novel_Readers_Edition.docx");
    const badDocxZip = await JSZip.loadAsync(fs.readFileSync(docxPath));
    const origSettings = await badDocxZip.file("word/settings.xml").async("string");
    badDocxZip.file("word/settings.xml", origSettings.replace(/<w:updateFields[^>]*\/>/gi, ""));
    fs.writeFileSync(docxPath, await badDocxZip.generateAsync({ type: "nodebuffer" }));

    const badB = await verifyReadersEdition(tmpDir);
    assert.equal(badB.overall_passed, false);
    for (const trap of [
      "00_frontmatter",
      "05_epilogue",
      "COOP-A01",
      "内容防火墙铁律",
      "FCAPSULE",
      "raw markdown image link",
      "visual_cache/rendered_assets",
      "本章...图鉴",
      "STORE",
      "non-monotonic playOrder",
      "<w:updateFields>",
    ]) {
      assert.ok(
        badB.errors.some((e) => e.includes(trap)),
        `Expected Trap B error containing "${trap}", got: ${JSON.stringify(badB.errors)}`
      );
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("verifyStandaloneChapter and verifyStandaloneDir validate PDF-only 一章一文件 bundles and index PDF", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "mo_standalone_test_"));
  try {
    createSyntheticArchive(tmpDir);
    const standaloneDir = path.join(tmpDir, "心灵终结_图文小说版");
    fs.mkdirSync(standaloneDir, { recursive: true });
    fs.writeFileSync(path.join(standaloneDir, "00_全书分章阅读目录索引.pdf"), "%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n");

    // Visual assets live outside 心灵终结_图文小说版/, inside visual_cache/rendered_assets/
    const renderedCh1 = path.join(tmpDir, "visual_cache", "rendered_assets", "ch01");
    fs.mkdirSync(path.join(renderedCh1, "screenshots"), { recursive: true });
    fs.mkdirSync(path.join(renderedCh1, "blueprints"), { recursive: true });
    fs.mkdirSync(path.join(renderedCh1, "cards"), { recursive: true });
    const pngStub = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    fs.writeFileSync(path.join(renderedCh1, "screenshots", "01_fig_ch01_scene1.png"), pngStub);
    fs.writeFileSync(path.join(renderedCh1, "blueprints", "bp1.png"), pngStub);
    fs.writeFileSync(path.join(renderedCh1, "cards", "card1.png"), pngStub);

    const volumes = [
      { dir: "01_第一部_盟军篇", start: 1, end: 12 },
      { dir: "02_第二部_苏联篇", start: 1, end: 11 },
      { dir: "03_第三部_厄普西隆篇", start: 1, end: 11 },
      { dir: "04_第四部_焚风篇", start: 1, end: 8 },
    ];

    for (const v of volumes) {
      const vDir = path.join(standaloneDir, v.dir);
      fs.mkdirSync(vDir, { recursive: true });
      for (let i = v.start; i <= v.end; i++) {
        const num = String(i).padStart(2, "0");
        fs.writeFileSync(path.join(vDir, `第${num}章_自由之风${v.dir.slice(0, 2)}_${i}.pdf`), "%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n");
      }
    }

    // 1. Single chapter PDF mode (--chapter API + CLI)
    const ch1Pdf = path.join(standaloneDir, "01_第一部_盟军篇", "第01章_自由之风01_1.pdf");
    const ch1Report = await verifyStandaloneChapter(ch1Pdf, tmpDir);
    assert.equal(ch1Report.overall_passed, true, `Expected chapter pass, got: ${JSON.stringify(ch1Report.errors)}`);
    assert.equal(ch1Report.checks.pdf_checked, true);
    assert.equal(ch1Report.checks.md_checked, false);
    assert.equal(ch1Report.checks.docx_checked, false);

    execFileSync(
      process.execPath,
      [VERIFY_SCRIPT, `--root=${tmpDir}`, `--chapter=${ch1Pdf}`, "--quiet"],
      { stdio: "pipe" }
    );

    // 2. Full standalone dir mode (--standalone-dir API + CLI)
    const dirReport = await verifyStandaloneDir(standaloneDir, tmpDir);
    assert.equal(dirReport.overall_passed, true, `Expected dir pass, got: ${JSON.stringify(dirReport.errors)}`);
    assert.equal(dirReport.checks.total_bundles, 42);
    assert.equal(dirReport.checks.index_pdf_ok, true);
    assert.deepEqual(dirReport.checks.volume_counts, { allied: 12, soviet: 11, epsilon: 11, foehn: 8 });

    execFileSync(
      process.execPath,
      [VERIFY_SCRIPT, `--root=${tmpDir}`, "--standalone-dir", "--quiet"],
      { stdio: "pipe" }
    );

    // 3. Negative check A: annotated screenshot inside markdown chapter (outside 心灵终结_图文小说版) is still caught
    const scratchMdDir = path.join(tmpDir, "scratch_check");
    fs.mkdirSync(path.join(scratchMdDir, "annotated"), { recursive: true });
    fs.writeFileSync(path.join(scratchMdDir, "annotated", "01_fig_annotated.png"), pngStub);
    const badMdPath = path.join(scratchMdDir, "第01章_测试.md");
    fs.writeFileSync(
      badMdPath,
      [
        "# 第1章 自由之风1",
        "",
        "安迪检查着M60机匣。炮声像铁锤，乌云像湿棉絮，仿佛压在河面上，宛如铅皮，如同潮水，好似低鸣，似铁块，犹如纱幔，就像夜色。",
        "",
        makeCjkProse(5000),
        "",
        "## 本章战场与首发装备图鉴",
        "",
        "![图1](annotated/01_fig_annotated.png)",
        "",
      ].join("\n"),
      "utf8"
    );
    const badMdReport = await verifyStandaloneChapter(badMdPath, tmpDir);
    assert.equal(badMdReport.overall_passed, false);
    assert.ok(badMdReport.errors.some((e) => e.includes("annotated battlefield screenshot")));

    // 4. Negative check B: forbidden README.md / .docx / .md / assets/ / mega-merged PDF inside 心灵终结_图文小说版/, missing PDFs
    fs.writeFileSync(path.join(standaloneDir, "README.md"), "# forbidden readme");
    fs.writeFileSync(path.join(standaloneDir, "00_全书分章阅读目录索引.docx"), "NOT_ALLOWED");
    fs.mkdirSync(path.join(standaloneDir, "01_第一部_盟军篇", "assets", "ch01"), { recursive: true });
    fs.writeFileSync(path.join(standaloneDir, "01_第一部_盟军篇", "第01章_自由之风01_1.docx"), "NOT_ALLOWED");
    fs.writeFileSync(path.join(standaloneDir, "01_第一部_盟军篇", "第01章_自由之风01_1.md"), "# forbidden");
    fs.writeFileSync(path.join(standaloneDir, "02_第二部_苏联篇", "Mental_Omega_Mega_Merged.pdf"), "%PDF-1.7\n%%EOF\n");
    fs.writeFileSync(path.join(standaloneDir, "02_第二部_苏联篇", "第13章_钢铁苏醒.pdf"), "%PDF-1.7\n%%EOF\n");
    fs.writeFileSync(
      path.join(renderedCh1, "ch01_plates.json"),
      JSON.stringify({
        chapter_index: 1,
        plates: [{
          title: "图1 · 芸茹与阿利兹 · 法兰克福特 · 天秤提诺",
          caption: "首发于 AREDDAWN · 护甲 wood_b · 超武：SpySatSpecial · AirLift · Transport",
        }],
      }),
      "utf8"
    );
    fs.unlinkSync(path.join(standaloneDir, "01_第一部_盟军篇", "第02章_自由之风01_2.pdf"));
    fs.unlinkSync(path.join(standaloneDir, "00_全书分章阅读目录索引.pdf"));

    const badCh1PdfReport = await verifyStandaloneChapter(ch1Pdf, tmpDir);
    assert.equal(badCh1PdfReport.overall_passed, false);
    assert.ok(badCh1PdfReport.errors.some((e) => e.includes("forbidden .md sibling")));
    assert.ok(badCh1PdfReport.errors.some((e) => e.includes("forbidden .docx sibling")));

    const badDirReport = await verifyStandaloneDir(standaloneDir, tmpDir);
    assert.equal(badDirReport.overall_passed, false);
    for (const trap of [
      "README.md",
      "00_全书分章阅读目录索引.docx",
      "00_全书分章阅读目录索引.pdf",
      'forbidden subdirectory "assets"',
      'forbidden non-PDF file "第01章_自由之风01_1.docx"',
      'forbidden non-PDF file "第01章_自由之风01_1.md"',
      'unexpected PDF "Mental_Omega_Mega_Merged.pdf"',
      "out-of-range chapter index 13",
      "missing standalone chapter PDF 第02章_*.pdf",
      'rejected variant "芸茹"',
      'rejected variant "阿利兹"',
      "AREDDAWN",
      "法兰克福特",
      "wood_b",
      "SpySatSpecial",
      "AirLift",
      "Transport",
      "天秤提诺",
    ]) {
      assert.ok(
        badDirReport.errors.some((e) => e.includes(trap)),
        `Expected error containing "${trap}", got: ${JSON.stringify(badDirReport.errors)}`
      );
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
