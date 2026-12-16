# 第2章 鹰首陨落 — InkOS 审校诊断报告（audit_review.md）

> **审校准则**：依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`05_craft_and_style_contract.md`、`inkos-story-review` 与 `inkos-story-deslop` 语义七问，对 `ch02/draft.md` 执行逐行证据化诊断（非评分制）。

## Observations

### 1. `CANON_PHYSICS_VIOLATION`（步兵量词错用与增殖机器人战区归位）
- **sourceRefs**: `draft.md:51`, `draft.md:81`
- **证据**:
  1. 第 81 行将步兵单位“疯狂伊文（`Crazy Ivan`，Foot/Amphibious）”误写为“三辆疯狂伊文”；
  2. 第 51 行将“增殖机器人（`Duplicant`）”置于西雅图巷战，而关卡实装档案显示增殖机器人出现于德州圣安东尼奥阿拉莫守军序列（且属近距高爆反步兵单位），西雅图空降防线主要由美军空降控制站与风暴之子战机支撑。
- **Reader Impact**: 步兵量词错用出戏，且图鉴单位与战区登场位置错位。
- **修复路由**: `local`（spot-fix 改为“三名疯狂伊文”，将增殖机器人伏击段移至场景 3 圣安东尼奥阿拉莫外围守军，西雅图场景改为美军空降控制站投送的镇暴部队与守卫大兵）。

### 2. `DESLOP_LAB_JARGON_OR_CLICHE`（跳戏现代元指代、连续对称明喻与“瞬间”超限）
- **sourceRefs**: `draft.md:7`, `draft.md:23`, `draft.md:85`, `draft.md:113`, `draft.md:125`, `draft.md:127`
- **证据**:
  1. 第 23 行“不是电影里那种虚浮的绿光”带有元叙事吐槽感，削弱 1982 冷战质感；
  2. “瞬间”全文出现 3 次（第 7、23、85 行），超出参考基线；
  3. 第 113、125、127 行连续三句人物对白后均挂“像在掂量……”“像沙漠里的风沙……”“像啃了一嘴生铁”，构成对称式 AI 排比明喻。
- **Reader Impact**: 连续相似明喻句型消解了沃罗宁与莫拉莱斯初次对峙的冷峻真实感。
- **修复路由**: `local`（polish 删去“电影里”改用物理照明对比；“瞬间”压减至 1 次；打散第 113–127 行的连续“像……”排比，保留最有力的一处，其余改为动作与沉默）。

### 3. `PACING_GPS_OR_SENSORY_GAP`（10 个超过 75 字符的长句需拆分为呼吸感短句）
- **sourceRefs**: `draft.md:23`, `draft.md:45`, `draft.md:51`, `draft.md:59`, `draft.md:71`, `draft.md:77`, `draft.md:107`, `draft.md:117`, `draft.md:133`, `draft.md:139`
- **证据**: 第 59 行达 147 字符、第 133 行达 121 字符、第 117 行达 103 字符，将多条战报要素与人物心理压缩进同一长句。
- **Reader Impact**: 远东来电与终段密电并置处的信息密度过高，影响节奏与可扫读性。
- **修复路由**: `local`（polish 拆分 10 处超长句为干脆白描短句，将 `>75ch` 句子压回 `<= 2` 句）。
