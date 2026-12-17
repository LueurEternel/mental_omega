# 第6章 英伦残照 — 证据化审校与去 AI 味诊断（audit_review.md）

> 审校依据：`SPEC.md`（Tier 3a/3b 与 Section 5）、`INKOS_V6_1_CRAFT_SYNTHESIS.md`、`sources/missions/{COOP-A07,COOP-A08,COOP-A09,ASUNLIGHT,ADEMON}.json`、`sources/mission_arsenals/allied/ADEMON.json`、`sources/unit_fx_ground_truth.json`。本审校仅输出证据化观察项与最小修订路由，不作数字打分。

## Observations

1. **[`TIER3A_3B_CANON_CHECK` | severity=pass | lines=L5–147]**
   - **重铸率与文风**：全章 8 字 CJK 重铸率达 **94.8%**（vs `HEAD`），以美欧前线步兵日记白描重塑柏林—诺曼底二十分钟交叉剪辑、英格兰南岸多佛防御、青森雪夜撤离与朴茨茅斯对账。
   - **正史与 Tier 3a/3b 核验**：
     - 柏林 ⇄ 诺曼底二十分钟死线严格交叉，马祖里艾恩与茨威切断卫星链路移入战前简报；
     - 欧联下士初登场，伤处统一为 `右腿外侧`（删去动脉特写），甲板上凯伦先蹲下听其报出姓氏再包扎，多佛掩体里右腿外侧裹厚纱布扶矮墙借力；
     - 多佛明确写作 **英格兰南岸**，保留短剑防御系统拦截射向伦敦的 MIDAS（`ASUNLIGHT`），且无全知旁白“最后一枚”断言；
     - `ADEMON` 已按官方拆包修正：叛徒删光二号车间数据并仅启动**唯一一台**新型长剑毁灭装甲（友川+海豹+黑鹰摧毁），三座车间抢出装上科技卡车的**实验性反转力场武器数据**与韩国重制版**新型冰雹平台**设计方案及原型车，并由韩国海军运输艇接应南撤澳洲；
     - 朴茨茅斯战俘核对表第 418 号与第 419 号紧挨排列未留空号，纸背空白。

2. **[`PACING_LONG_SENTENCE_CAP` | severity=high | route=local | lines=L17, L53, L59, L67, L69, L83, L117, L119, L131, L137]**
   - **证据**：初稿共检出 **10 处**超过 75 字长句（`verify_readers_edition.mjs` 硬红线 `<= 8`、告警线 `<= 5`），且 L119 存在一处括号注释腔 `（悉数装上突围用的科技卡车）`，L17 出现量词笔误 `两条麒麟强袭坦克`。
   - **读者影响**：多佛舰炮防空与青森撤离段长句堆叠，削弱交火呼吸感；括号说明会短暂拉出沉浸感。
   - **修订指令（`polish` 模式）**：将上述 10 处长句按主谓宾与呼吸节拍拆成干脆短句（保留 1–2 处高光定格即可），L17 改 `两辆`，L119 去掉括号改为自然流白描；同时将 `缓缓`（2→1）、`瞬间`（2→1）、`狠狠`（1→0）再收紧，保持 `similes = 9–10`。

3. **[`UNIT_FX_GROUND_TRUTH_DLPH` | severity=medium | route=local | lines=L71]**
   - **证据**：按 `sources/unit_fx_ground_truth.json`，`DLPH`（海豚）主武器 `DolphinGun` 实为 `is_laser: true`、`123,123,163` 棱镜激光，而非旧稿残留的“嘴部声波发生器”。
   - **修订指令（`polish` 模式）**：已同步在 `draft.md`、`revised.md`（L71）及 `plan.md` 将“嘴部声波发生器连闪淡紫蓝细束”更正为“背鳍发射器连闪淡紫白棱镜激光”，确保 `ch06/revised.md` 内“声波”归零，与 `ch03` 及武器实机物理完全一致。
