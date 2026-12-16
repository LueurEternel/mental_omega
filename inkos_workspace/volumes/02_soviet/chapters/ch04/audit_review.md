# 第4章 暗流裂隙 — InkOS 审校诊断报告（audit_review.md）

> **审校准则**：依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`05_craft_and_style_contract.md`、`inkos-story-review` 与 `inkos-story-deslop` 语义七问，对 `ch04/draft.md` 执行逐行证据化诊断（非评分制）。

## Observations

### 1. `DESLOP_LAB_JARGON_OR_CLICHE`（禁用暗喻词“触手”、相邻明喻叠用及超限副词“缓缓/瞬间”）
- **sourceRefs**: `draft.md:131`, `draft.md:87`, `draft.md:63`, `draft.md:69`, `draft.md:73`, `draft.md:129`, `draft.md:23`, `draft.md:31`, `draft.md:83`, `draft.md:95`
- **证据**:
  1. 第 131 行使用“尤里的触手”，触及心灵题材陈词禁忌；
  2. 第 87 行在同一句内叠用“如暴雨般”与“像气垫一样”；
  3. “缓缓”与“瞬间”各出现 4 次，超过单章 `<= 2` 基线。
- **Reader Impact**: 重复速度副词与玄幻套话词破坏了硬朗冷战军旅质感。
- **修复路由**: `local`（polish 替换为具体物证“暗桩与生物兵器”及“全地形气垫底盘”；将“缓缓”与“瞬间”各压缩至 1 次）。

### 2. `CANON_PHYSICS_VIOLATION`（狙击枪对单兵动词精确校准）
- **sourceRefs**: `draft.md:69`
- **证据**: 第 69 行“一枪点爆了正企图乘小艇撤离的日军高级技师”中，热线狙击步枪（`SuperSniper`）对人应为穿透/炽杀而非爆炸效果。
- **Reader Impact**: 易引起读者误解狙击弹药种。
- **修复路由**: `local`（spot-fix 改为“一枪贯杀正企图乘小艇撤离的日军高级技师”）。

### 3. `PACING_GPS_OR_SENSORY_GAP`（15 个超过 75 字符的长句阻塞节奏）
- **sourceRefs**: `draft.md:27`, `draft.md:31`, `draft.md:51`, `draft.md:55`, `draft.md:59`, `draft.md:63`, `draft.md:67`, `draft.md:83`, `draft.md:87`, `draft.md:105`, `draft.md:117`, `draft.md:121`, `draft.md:127`, `draft.md:131`
- **证据**: 第 51 行（138ch）、第 59 行（118ch）、第 87 行（155ch）等多从句混排，战报转述与交火动作粘连。
- **Reader Impact**: 削弱了德文岛冰原交火与宫崎抢厂战的快节奏爽脆感。
- **修复路由**: `local`（polish 拆分为短主谓宾与干脆动作句，将 `>75ch` 句子压回 `<= 2` 句）。
