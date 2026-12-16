# 第5章 焦土通途 — InkOS 审校诊断报告（audit_review.md）

> **审校准则**：依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`05_craft_and_style_contract.md`、`inkos-story-review` 与 `inkos-story-deslop` 语义七问，对 `ch05/draft.md` 执行逐行证据化诊断（非评分制）。

## Observations

### 1. `PACING_GPS_OR_SENSORY_GAP`（篇幅过短 `4,065` 字，关键战场阻力与人感细节未展开）
- **sourceRefs**: `draft.md:5-37`, `draft.md:69-97`, `draft.md:101-125`
- **证据**: 全章正文仅 4,065 汉字（跌破 `[4,500, 10,000]` 安全带，且远低于 `plan.md` 7,000 字预算）。黑森林突袭略过了狙击手追猎与杜克姆要塞侧击阻力；克麦罗沃 400 秒死守仅用两段便带过三波超时空奇袭与冥卫坦克压境；阿姆斯特丹船坞破袭仅一笔掠过。
- **Reader Impact**: 高潮战场的空间纵深、操作滞后、古拉格近邻心理压迫以及“最后一枚白杨M被拖走”前的战后疲惫余波均未蓄满，无法承接后半卷信任崩盘之重。
- **修复路由**: `structural`（rework 扩实四个核心场景的战术阻力、多波次超时空进攻物理反应及人感细节，使正文稳落 `6,000–7,200` 汉字区间）。

### 2. `DESLOP_LAB_JARGON_OR_CLICHE`（正文夹带原始 RGB 数值、“瞬间”超限与明喻偏少）
- **sourceRefs**: `draft.md:85`, `draft.md:11`, `draft.md:15`, `draft.md:55`, `draft.md:71`
- **证据**: 第 85 行正文直接出现技术参数括号“（`255,100,0`）”；“瞬间”全文出现 5 次超过上限 2；明喻仅 7 处略低于 `8–12` 呼吸区间。
- **Reader Impact**: 正文出现代码式 RGB 数字打破小说沉浸感；高频“瞬间”使节奏发平。
- **修复路由**: `local`（删去正文中括号 RGB 数值，仅在图鉴保留参数或改用文学色感词；将“瞬间”压缩至 `<= 2` 次；自然增补 2–3 处贴肉比喻至 `9–11` 处）。

### 3. `PACING_GPS_OR_SENSORY_GAP`（9 个超过 75 字符的长句需拆分）
- **sourceRefs**: `draft.md:15`, `draft.md:35`, `draft.md:49`, `draft.md:71`, `draft.md:85`, `draft.md:95`, `draft.md:103`, `draft.md:121`
- **证据**: 第 49 行（104ch）、第 103 行（103ch）、第 121 行（111ch）等长句超限。
- **Reader Impact**: 影响交火段与电报转场段落的呼吸节拍。
- **修复路由**: `local`（拆分长句，压回全章 `>75ch` 句子 `<= 2` 句）。
