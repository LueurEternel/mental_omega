# 第2章 灰烬出走 — 审稿诊断报告（Audit Review）

> 依据：`INKOS_V6_1_CRAFT_SYNTHESIS.md`、`foundation/05_craft_and_style_contract.md`、`semantic-cleanup.md` 与 `unit_fx_ground_truth.json`（非评分证据化观察）。

## Observations

1. **[CANON_PHYSICS_VIOLATION] 魔影坦克底盘误写为履带、掠夺者描述不精确及正文夹带数值坐标（`local` 实机物理与文本洁净）**
   - **sourceRefs**：`draft.md:55, 59, 69, 93, 129, 137, 151`
   - **证据**：
     - 第 129 行将“魔影坦克和鞭打者坦克”一并写成“震得履带脱轨”——实机 `SHADOW`（魔影坦克）为 **Wheeled（轮式）**底盘，并非履带；
     - 第 55 行写掠夺者坦克“履带底盘与两侧浮筒兼备”，实机 `MARA` 为 `Amphibious` 两栖底盘，宜直接写两栖滑行；
     - 第 59、69、93、137 行正文内直接出现 `(0,255,205)`、`(200,100,0)`、`(255,255,255)` 括号 RGB 参数；
     - 第 151 行将豺狼突击载具的复合甲车厢误写为“铝合金船壳”。
   - **Reader Impact**：破坏 `unit_fx_ground_truth.json` 底盘统一性，正文括号 RGB 参数带来技术文档出戏感。
   - **修复路由**：`local` — 区分轮式魔影坦克（悬挂震断）与履带鞭打者坦克（履带脱轨），去除正文括号 RGB 数字，改以纯感官色泽（青绿、暗橙红、纯白）呈现并保留技术参数于章末图鉴。

2. **[PACING_GPS_OR_SENSORY_GAP] 多从句长句超限（15 句 >75 字符，超过红线 8 句）（`local` 节奏整理）**
   - **sourceRefs**：`draft.md:7, 9, 29, 47, 55, 59, 63, 69, 73, 111, 121, 125, 129, 137, 163, 167, 171`
   - **证据**：全章超过 75 字符的长句达 15 句，多集中在隧道伏击与曼格拉港口交火段落，且比喻分布偏少产生 1 条遥测告警。
   - **Reader Impact**：高强度战斗段落呼吸偏紧，部分长句多主语切换增加阅读负荷。
   - **修复路由**：`local` — 拆分为干脆的短主谓宾句式，将每段战术切镜落回活人感官与武器回馈，同时补齐自然贴肉的战地比喻至 `8–12` 区间。

---

## Batch 1 Auditor (`4898a52a`) 复核与定点补丁闭环（`status: resolved`）

3. **[TIMELINE_OR_PROP_CONTRADICTION] 1984 年末“莫斯科/中亚军区”与“金川被莫斯科收编前”政区时间线失准（`local` · `resolved`）**
   - **sourceRefs**：`revised.md:155, 159, 181`（同步 `readers_edition/04_foehn/02_exodus_from_ash.md`）
   - **处置**：莫斯科已于 1984 年 9 月陷落且中亚由中国接管，故将 `L155, L159` 修正为“苏联远东及太平洋方面军 / 苏军远东司令部”；`L181` 按 `FKILL.json` 修正为“金川工业曾为中国定制过一架未曾公开的高超音速实验喷气机”。

4. **[TIMELINE_OR_PROP_CONTRADICTION] 林海左前臂 1983 年旧疤在 1984 年“渗血”缺因由（`local` · `resolved`）**
   - **sourceRefs**：`revised.md:65, 79, 151` & `runtime/current_state.json`
   - **处置**：采用“隧道伏击新刮裂伤”方案，在 `L65` 击倒发狂士兵时补入被热能束炸飞的焦黑车门铁片刮裂巴米扬旧疤的硬因果（寸许血口渗血），并与 `L79, L151` 及 `runtime/current_state.json` 完全对齐。
