# 第3章 铁幕压境 — InkOS 审校诊断报告（audit_review.md）

> **审校准则**：依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`05_craft_and_style_contract.md`、`inkos-story-review` 与 `inkos-story-deslop` 语义七问，对 `ch03/draft.md` 执行逐行证据化诊断（非评分制）。

## Observations

### 1. `CANON_PHYSICS_VIOLATION`（埃菲尔铁塔过载磁暴线圈的对地射界越界）
- **sourceRefs**: `draft.md:127`
- **证据**: 第 127 行写到过载后的埃菲尔铁塔蓝白电弧“甚至劈中半空中一架来不及拉高的‘风暴之子’强击机”；且单位名误略为“风暴之子强击机”（标准译名为“风暴之子战机”）。按实机拆包 `TESLA` / `OPCoilBolt` 与铁塔过载机制，磁暴线圈仅限对地攻击（`AG-Only`）。
- **Reader Impact**: 违背磁暴线圈不能对空击落战机的实机物理规则，且单位译名不规范。
- **修复路由**: `local`（spot-fix 删去空中“风暴之子”被电弧劈落描写，聚焦地面欧联光棱塔、爱国者阵地与增援装甲集群；如提及风暴之子，仅写其对地扫射后因地面引导崩溃而急拉撤离）。

### 2. `DESLOP_LAB_JARGON_OR_CLICHE`（机械高频副词“猛地/瞬间”超限及重复副词）
- **sourceRefs**: `draft.md:29`, `draft.md:39`, `draft.md:43`, `draft.md:93`, `draft.md:97`, `draft.md:103`, `draft.md:119`, `draft.md:127`, `draft.md:131`, `draft.md:135`, `draft.md:153`
- **证据**: “猛地”出现 4 次、“瞬间”出现 6 次，均超过硬门禁 `<= 2`；第 119 行“生生捅进胸口导线”略显生硬，改为沃尔科夫以主武器磁能连锁炮直接向铁塔主接地钢梁灌注金黄电弧更契合实机设定；第 153 行连用“极其熟练地……极其幽微的……”副词撞车。
- **Reader Impact**: 连续“瞬间/猛地”削弱高压电弧与人感疼痛的真实节奏；“胸口扯导线”破坏半机械兵器作战仪态。
- **修复路由**: `local`（polish 删改冗余副词，将 `猛地` 与 `瞬间` 各压回 `<= 2` 次；修改第 119 行为磁能连锁炮金黄电弧直接灌注塔基；清理第 153 行重复“极其”）。

### 3. `PACING_GPS_OR_SENSORY_GAP`（15 个超过 75 字符的超长句影响阅读呼吸）
- **sourceRefs**: `draft.md:13`, `draft.md:15`, `draft.md:27`, `draft.md:31`, `draft.md:57`, `draft.md:61`, `draft.md:65`, `draft.md:93`, `draft.md:111`, `draft.md:119`, `draft.md:127`, `draft.md:131`, `draft.md:147`, `draft.md:153`, `draft.md:167`
- **证据**: 第 57 行达 136 字符、第 61 行达 157 字符、第 147 行达 107 字符、第 153 行达 102 字符。多从句战报与动作描写挤在同一句内。
- **Reader Impact**: 破坏 `75%` 干脆现代白描的阅读流畅度，易让读者在欧洲多线战报与铁塔充能高潮处感到句式拥堵。
- **修复路由**: `local`（polish 拆分 15 处超长句为短主谓宾与高光定格句，将全章 `>75ch` 句子压回 `<= 2` 句）。
