# 心灵终结 3.3.6：自由之风 · 纯享图文小说版 & 编年史诗全集

**Mental Omega 3.3.6: Almost Perfect Yuri's Revenge — InkOS v2.0.0 Reader's Edition, Illustrated Standalone PDFs, Craft Playbook & Canonical Research Archive (Simplified Chinese)**

本项目严格依据 **《心灵终结 3.3.6》（Mental Omega 3.3.6，2021-10-29）** 官方英文原版与简体中文版游戏解包档案（`expandmo94..99.mix`、`rulesmo.ini`、`artmo.ini`、全部 137 份 `.MAP` 触发器、双语 CSF 字符串表与 `ra2md.csf`）及官方正史设定（`mentalomega.com` / `moapyr.fandom.com`）构建，完整覆盖同盟国联军、苏维埃联盟、厄普西隆军与焚风反抗军四大阵营的 **133 场可游玩战役 + 4 篇结局（共 137 编年节点）**。

项目包含两条相辅相成的交付体系：
1. **InkOS v2.0.0 从零重写「纯享文学版 × 独立图文阅读版」（`232,676` 汉字 · 42 章 · 43 份 PDF）**——面向零游戏背景读者，融合现代白描节奏、海明威冰山叙事、潜台词节制、东亚科幻“人感”物理描写与实机图鉴伴读；
2. **第一阶段「66.3 万字全战役编年史档案」（`663,387` 汉字 · 140 篇逐关对应正文）**——完整留存全部 137 战役节点的逐关叙事与 100% 溯源索引。

---

## 一、 核心交付成品索引

### 1. 独立图文小说版（一章一文件 PDF · `心灵终结_图文小说版/`）
- **规模**：共 **43** 份排版精美的独立 PDF（`471` 页，总计约 `72.80 MiB`）：
  - `心灵终结_图文小说版/00_全书分章阅读目录索引.pdf` — 全书总览与四部 42 章导读目录
  - `心灵终结_图文小说版/01_第一部_盟军篇/` — `第01章_黎明赤潮.pdf` … `第12章_罪与罚.pdf`（12 章）
  - `心灵终结_图文小说版/02_第二部_苏联篇/` — `第01章_钢铁苏醒.pdf` … `第11章_血染莫斯科.pdf`（11 章）
  - `心灵终结_图文小说版/03_第三部_厄普西隆篇/` — `第01章_无声的棋子.pdf` … `第11章_通天之塔.pdf`（11 章）
  - `心灵终结_图文小说版/04_第四部_焚风篇/` — `第01章_深渊回响.pdf` … `第08章_焚风初起.pdf`（8 章）
- **视觉规范（`直接放原图`）**：每章正文末尾嵌入干净无叠加标注的战区地图原图与该章首次登场单位的实机卡片/三视图图鉴（由 `visual_cache/rendered_assets/ch01..ch42/` 提供渲染资产，经 Gate 1 与 Tier-2 全检确认 0 标注污染、0 参数错配）。

### 2. 全书纯享文字阅读版（Zero-Background Pure Prose · `readers_edition/`）
- **整本汇编成品（`232,676` 汉字 · 42 章 · 零任务代码/零图鉴冗余泄漏）**：
  - `Mental_Omega_Novel_Readers_Edition.md`（`772,622` 字节）
  - `Mental_Omega_Novel_Readers_Edition.epub`（`446,669` 字节；EPUB 3.0，51 份 XML/XHTML 全检通过）
  - `Mental_Omega_Novel_Readers_Edition.docx`（`452,951` 字节；Word DOCX，17 份 XML/RELS 全检通过）
- **分章源文件（`readers_edition/`）**：
  - `01_allied/`（12 章，`64,724` 汉字）
  - `02_soviet/`（11 章，`61,298` 汉字）
  - `03_epsilon/`（11 章，`60,712` 汉字）
  - `04_foehn/`（8 章，`45,942` 汉字）

### 3. InkOS v2.0.0 创作工作区、工艺蒸馏与范本档案
- **文学工艺与执行规范**：
  - `readers_edition/LITERARY_CRAFT_PLAYBOOK.md` — 叙事技法与慢燃打磨手册 v6.0（75% 现代白描 × 25% 高光修辞、海明威冰山、反“如你所知”潜台词、长句控制、认知反转章末钩子、`直接放原图`铁律）
  - `inkos_workspace/INKOS_V6_1_CRAFT_SYNTHESIS.md` — InkOS v2.0.0 原生架构与 v6.1 工艺融合总纲
  - `docs/` — 全程工程与文学底座归档：`NOVEL_BIBLE.md`、`SPEC.md`、`TRIAD_EAST_ASIA_DISTILLATE.md`、`GATE_RESULT.md`
- **InkOS v2.0.0 确定性状态与脚本引擎**：
  - `inkos/` — InkOS v2.0.0 核心源码与多智能体生产工具链
  - `inkos_workspace/` — 全局配置 `inkos.json`、`chapter_manifest.json`、世界观底座 `foundation/`（`01..05*.md`、`canon_authority.md`）、正史编年 `canon/`（`137_missions_chronology.json`、`serious_lore_threads.md`），以及四卷 `volumes/{01_allied..04_foehn}/` 的完整运行时账本（`runtime/{state_manifest,hooks,current_state,chapter_summaries}.json`、27/27 核心伏笔全部 `resolved`）与逐章 `memo.json` / `plan.md` / `revised.md` / `state_delta.json` / `snapshots/`
  - `scripts/inkos_harness.mjs` — InkOS v2.0.0 确定性 CLI 运行时（`init-volume`、`prepare-context`、`validate-plan`、`commit-chapter`、`status`、`list-chapters`）
- **样章迭代范本与对照统计**：
  - `Sample_赤色黎明_纯享小说样章.{md,docx}`、`Sample_赤色黎明_图文样板版.{md,docx,pdf}`、`Sample_赤色黎明_图文样板版_v6.1最新版.pdf`、`Sample_赤色黎明_修改对照统计表.{md,docx}`、`sample_red_dawn_assets/`

### 4. 第一阶段 66.3 万字全战役编年史档案（Phase 1 Complete Archive）
- `Mental_Omega_3.3.6_Complete_Novel.{md,epub,docx}`（`2,204,950` 字节 / `663,387` 汉字）
- `chapters/`（140 篇：`00_frontmatter/` 2 篇 + 四阵营 137 篇 + `05_epilogue/` 1 篇）
- `provenance/`（合并后的 4 份阵营溯源总表 + 34 份校验分片）

### 5. 官方解包考据、实机地面真值与自动化校验（`sources/`, `scripts/`, `tests/`）
- `sources/` — 137 份单关考据档案 `sources/missions/*.json`、137 份关卡兵种配置 `sources/mission_arsenals/`、`sources/unit_fx_ground_truth.json`（740 个实机单位武器光效/RGB/AA-AG/机动方式地面真值）、`sources/timeline_master.json`、`sources/chapter_debut_registry.json`（428 个首次登场实体视觉索引）、`sources/easter_eggs/`、`sources/web_official/zh_terminology_official.json`、`sources/lore/`、`sources/csf/`、`sources/ini/`
- `scripts/` — 解包、图鉴渲染、编译打包与 InkOS Harness 脚本（`compile_readers_edition.mjs`、`build_standalone_chapter.mjs`、`render_visual_plates.mjs`、`inkos_harness.mjs`、`compile_book.mjs` 等）
- `tests/` — 自动化门禁校验套件（`verify_readers_edition.mjs`、`verify_readers_edition.test.mjs`、`verify_novel.test.mjs`）及最新 Gate 1 报告

---

## 二、 构建与自动化校验命令

```powershell
# 1. 查看 InkOS v2.0.0 四卷运行时状态（27/27 核心伏笔已回收，42/42 章已提交）
node scripts/inkos_harness.mjs status

# 2. 重新编译全书纯享版 (MD / EPUB 3 / DOCX)
node scripts/compile_readers_edition.mjs

# 3. 运行 Reader's Edition Gate 1 全量校验（42 章正文、术语、RGB 实机真值、长句/副词/比喻与成品 XML）
node tests/verify_readers_edition.mjs --root=D:\mental_omega_novel

# 4. 运行独立图文 PDF 版 Gate 1 全量校验（43 份 PDF 与目录索引）
node tests/verify_readers_edition.mjs --root=D:\mental_omega_novel --standalone-dir

# 5. 运行自动化回归单测套件
node --test tests/verify_novel.test.mjs tests/verify_readers_edition.test.mjs
```

---

## 三、 当前校验结果快照

- **Reader's Edition Gate 1**：`passed=true, errors=0, warnings=0`（42 章 / `232,676` 汉字 / 0 术语漂移 / 0 实机光效错误 / 0 任务代码泄漏）
- **Standalone PDF Edition Gate 1**：`passed=true, errors=0, warnings=0`（43 份 `.pdf` / `471` 页 / 0 违规文件）
- **Node Test Suite**：`3/3` 全部通过（`verify_novel.test.mjs` + `verify_readers_edition.test.mjs`）
- **InkOS v2.0.0 Runtime**：4 卷 42 章全数提交，`27/27` 伏笔 `resolved`
