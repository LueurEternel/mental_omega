# 第11章 极昼长夜 — 审改报告 (`ch11/audit_review.md`)

> 审校模式：InkOS v2.0.0 证据化非评分观察矩阵（`observations[]`），逐项核对 `sources/missions/{AINSOMNIA,ASOMNIA,AWITHER}.json`、`sources/unit_fx_ground_truth.json`、Tier 3a/3b 校订清单及 `INKOS_V6_1_CRAFT_SYNTHESIS.md`。

## 1. 全文重铸与文风去噪核查

- **全文重铸度**：对照 `HEAD:readers_edition/01_allied/11_polar_day_long_night.md` 进行 6-gram 句法重叠检测，全章重铸率达 **86.5%**，彻底重塑第一部“同盟国联军一线战地日记”的冷硬实感与白描节奏。
- **第5节高频词与 AI 套话清零**：`彻底=0`、`骤然=0`、`硬生生=0`、`死死=0`、`缓缓=0`、`狠狠=0`、`猛地=0`、`瞬间=0`、`喉结=0`、`炮塔=0`、`最后=1`、`一铝一铜=1`；自然明喻 **10 处**（稳居 `8–12` 理想区间），`>75` 字长句 **0 句**。
- **纯正文净空**：无 YAML frontmatter、无内部任务代码、无 UI 词、无 `## 本章...图鉴` 附录。

## 2. 逐项正史与 Tier 3a/3b 观察矩阵 (`observations[]`)

1. **`SEAM_CH10_TO_CH11` [status: verified | sourceRefs: `draft.md:5-13`]**
   - **依据**：无缝承接第 10 章开普敦海岸满充余热，过渡至威德尔海融冰与三艘冻在浮冰里的沉船三角声呐测距（对齐 `AINSOMNIA` `shipwreck`）；凯伦驾驶无顶置旋塔的斜甲圣骑士抢滩，西风定位配合太平洋西风火炮破防；友川纪夫拦截 `AINSOMNIA` 中被尤里强征调回的苏联台风潜艇与阿库拉导弹潜艇（经 `FG-A4` 复核并据 `mission_arsenals/allied/AINSOMNIA.json` 校去非出场之“无畏级战舰”）。
2. **`TIER3A_THREE_YEARS_AND_CHARGES` [status: verified | sourceRefs: `draft.md:21-35`]**
   - **依据**：交代悖论引擎降落停机切电补能十几秒的脆弱窗口（对齐 `AINSOMNIA` 简报）；安迪左小臂在“三年前”波托马克河旧腕疤上方三寸处尺骨裂，打上硬铝夹板与吊带拒退（1 处 2 句短闪回三年前红砖楼汤米，严格守住冰山预算）。
3. **`TIER3B_EU_CORPORAL_NOTEBOOK` [status: verified | sourceRefs: `draft.md:39-43`]**
   - **依据**：战壕歇息间隙，右腿外侧留暗紫长疤的欧联下士主动替左臂负伤的安迪翻开湿皱小纸本，用啃秃的木铅笔抄下排里幸存者姓名，为第 12 章下士阵亡交接纸本完成闭环铺垫。
4. **`CANON_ASOMNIA_IRKALLA_AND_CRUISE` [status: verified | sourceRefs: `draft.md:55-85`]**
   - **依据**：彭萨科拉山谭雅与背负超时空背包的西格弗里德拔除恶灵巢与假支配仪后，由执政官步兵车军医接应暂撤；热泉海湾伊利卡拉（去年压顶伦敦要塞的空中巨舰）发射幽绿激光（`0,150,0`）击毁河童坦克，由神盾、企业号黄蜂与休伯利安冰蓝防空（`100,100,245`）击落；时间静止拉出带暖黄走廊灯的半透明豪华游轮虚影（`L1699`）；捕获二十四名各具面孔的女兵，隔离车内黑发女兵抬眼轻声纠正流水号报出真名“安娜”。
5. **`TIER3A_BLACK_FOREST_CRATES_AND_OVERNIGHT_CYCLE` [status: verified | sourceRefs: `draft.md:95-103`]**
   - **依据**：西格弗里德拆解黑森林老式超时空传送仪时明确交代“拆下来的东西一件没扔，装箱送往母舰”，并补写装入铁皮箱吊上母舰底舱；友川纪夫北翼失联（严守不提前判死边界）；暴雪与炮火堵死冰脊后，加百列·金与二十余名伤员受困背风雪壕熬过极地黑夜到次日天亮的完整 24 小时昼夜循环（`L1721` / `SYNC_04`），才随强力雷达干扰合围总攻。
6. **`SPOT_FIX_CANVAS_AND_COORDS` [status: resolved | sourceRefs: `draft.md:133-151`]**
   - **问题与修复**：初稿中追忆“三年前在芝加哥地铁口外”时误写“旧帆布条”（彼时刚扯下），已于定稿 `revised.md` 改为“扯下来的帆布条”；结尾删去跨星球全知渲染，保留独立成行的加密坐标 `北纬六十八度，阿拉斯加，希望角。`。
