# Foehn Campaign, `FCAPSULE.MAP` (Time Capsule) & Global Super Reznov / Krukov Forensic Report

Generated: 2026-12-16T05:27:48.847Z
Corpus: **137** raw `.MAP` files + `rulesmo.ini` / `artmo.ini` / `soundmo.ini` + 7 CSF stringtables (+ Challenge maps check).

---
## Executive Synthesis & Literary Dissection Hooks

### A. Global Super Reznov (`超级雷泽诺夫`) & Krukov (`库可夫`) Key Findings
1. **`SFATAL.MAP` (*Fatal Impact* / 致命冲击 — "Slav Supermen's Adventure")**: The ONLY campaign map with literal **Super Reznov (`XREZNOV`, Strength=10000)** and **Super Krukov (`XKRUKOV`, Strength=10000)** alongside **Super Volkov (`SVOLKOV`)**, unlocked via the multi-stage `[EsA-1..7 -> EsA-X1..X4 -> EsA-O1]` puzzle (`EAST1`, `EAST2`, `EASTDRIL`/`CAEASTERE`/`EasterTunnel`, `EASTX1..X3`, `DREZNOV` Dummy Reznov). `XREZNOV` fires `MININUKE` sniper rounds (`ReznovSniperX`, `RadLevel=200`) and calls `BPLN` airstrikes (`Flare`); `XKRUKOV` fires 450-dmg bouncing lasers (`KrukovRadBeamX`) and airburst Apocalypse bombs (`KrukovSwordX`).
2. **`FCAPSULE.MAP` (*Time Capsule* / 时间胶囊 — Viktor Reznov)**: Overrides `[REZNOV]` to **Viktor Reznov** (`Cost=1913` — Viktor Reznov's CoD: Black Ops birth year; `Cloakable=yes`; `ReznovSniper` `Range=145`, `Projectile=SuperSniperP`, `Versus.viru=350%`, 0% vs all other armor) at `(202,102)` under `USSR House` via `01001917:-[EGG]Reznov Help`. Non-canon CoD cameo.
3. **`SHAND.MAP` (*Death's Hand* / 死亡之手)**: Features `[SuperVolkov]` house (`ArmorInfantryMult=1.3`) and 3-tier `NAHAND` academy re-training clones for Reznov (`SNIPE`, `SUPR`) & Krukov (`GHOST`, `RIOT`).
4. **`ERAGE.MAP` (*Power Hunger*)**: `[VIRUS]` borrows `Secondary=ReznovSniper` (`Damage=1, Range=16, Report=MoralesSilencer`).
5. **Canonical Duo Maps**: `SIDLE`, `SRAVEN`, `SAWAKE`, `SHEART`, `SMELT`, `SFATAL`, `SHAND`, `SARMS`, `SOVEND`, `COOP-S01`, `COOP-S11`, `COOP-S12` (+ Challenge `c_heroslayer.map`, `c_revolution.map`). `SARCHE.MAP` has only generic `[SuperSniper]`/`[SuperSniperE]`, no Reznov/Krukov.

### B. All 8 Foehn Maps Easter Egg Matrix (Raw `.MAP` + Wiki Verified)
| Mission | Trigger ID & Name | Target / Condition | Reward | Wiki Verification |
|---|---|---|---|---|
| **FNOBODY** (Nobody Home / 背井离乡) | `01000679` [Crates]/Eggsalad | `Structure:CACNONB@(110,35)` | Crates at WP KN (type 8) & WP KP (type 2) — Health + Full-Map Reveal crates | Verified on moapyr.fandom.com (rear-cliff hidden artillery building -> health + map reveal crates). |
| **FKILL** (Kill the Messenger / 亡命之徒) | `01000600` [OTHER]/Devil 2 Dead | `Event: Tech type does not exist (CTECHM, "Red Devil")` | 1-time Special Weapon #48 (GreatTempestSpecial — blood-red Great Tempest storm) | Verified on moapyr.fandom.com (cloaked wandering Red Devil -> 1-time Great Tempest). |
| **FEMPIRE** (Tainted Empire / 帝国飘摇) | `01000524 / 01000734` [Other] Future Alpha Hint / Future Alpha On | `4 Neutral/Kanegawa Radar Domes -> 4 Unit:AHVYBOT2@(44..46,172..174)` | Control of 4 Future Tanks Alpha (AHVYBOT2) | Verified on moapyr.fandom.com (4 Radar Domes -> 4 Future Tanks Alpha). |
| **FBEYOND** (The Great Beyond / 大洋彼岸) | `01000894 (+ 01000978/980/982)` [Other] Mobile Home (+ Bonus from Island Left/Mid/Right) | `Structure:CAHSE06@(114,172)` | Crate type 0 (Money crate) at WP TN; plus 3 island naval supply caches (Mission:beyond44) | Verified on moapyr.fandom.com (garrison mobile home on island north of Russian outpost -> money crate). |
| **FPOINT** (Vanishing Point / 天涯海角) | `01001864..01001872 -> 01001882` [Ob2] Egg 01..04 -> Egg On -> Egg On 2 | `4 Structure:CAWELL01@(96,284),(212,267),(237,171),(125,98)` | Meteor Shower (Action 58) around Epsilon ConYard + mission:vanish60 | Verified on moapyr.fandom.com (select 4 Wells before Psychic Beacon falls -> Quetzal-like meteor shower). |
| **FREMNANT** (The Remnant / 传承者) | `01000751 / 01000753 -> 01000755` [Egg] New Tank 1/2 -> [Egg] New Tank | `Own all 9 MBTs: ETNK/ETNK2, MTNK, KTNK, HTNK, JTNK, CTNK, LTNK, QTNK, STNK` | Unlocks ROACH (Bison Combat Tank prototype) + mission:fremnant:newtank (Rashidi dialogue) | Verified on moapyr.fandom.com (collect all 9 MBTs -> unlocks Epsilon-scheme Bison Tank prototype). |
| **FOEEND** (Foehn Epilogue / 焚风终章) | `01000003..01000626` TimeFreeze Epilogue | `Paradox Engine Time Distortion at Point Hope` | Narrative epilogue only (no hidden egg triggers; sets up Foehn hibernation under time-freeze barrier). | Confirmed epilogue script. |

### C. `FCAPSULE.MAP` (*Time Capsule* / 时间胶囊) Surgical Dissection & Literary Hooks
- **Scale**: 32 Houses (incl. `Monster`, `Prisoner`, `RealYunru`, `EasterEgg`, `Chess`), 58 Local Variables, 865 Triggers, 342 Text Actions.
- **1983 Afghanistan -> Volkov/Soviet Bio-Programs -> Malver -> 1985 Foehn Council**:
  - **Frame Story (1985, Point Hope / Foehn HQ)**: Yunru embeds **VOLKNET (`沃克网`)** into the base (`mission:fzero:intro01, intro05`) and runs a holographic retrospective simulation for **Tanya, Rashidi, and General Carville** (`intro07..45`), explicitly connecting:
    1. **Tibet / Libra (`intro16..23`)**: Yunru was transporting *"a girl found in Xizang.. a psychic"* when Yuri ambushed her convoy near Kashmir; that girl became the Mental Omega Device's core (*"She's the one controlling the Mental Omega Device. Not Yuri"* — Totoya Island fleet killer).
    2. **Malver & Rashidi (`intro24..30, intro41`)**: Yuri used **Scorpion Cell** as unwitting bait in Bamiyan (`"Back then they had no idea their men were being used for experiments"`). Afterward, **Malver (`马尔翁`)** contacted Yunru with doubts and instructed Rashidi **to withhold the MIDAS warhead from Yuri** (`intro30`).
    3. **Volkov / Soviet & Chinese Cybernetic Rivalry (`intro31..35, t15..t16`)**: PRC leadership forced Yunru onto cybernetic weapons (*Centurion*, also investigated by Reznov & Krukov in `COOP-S11`) rather than countering Yuri; Soviets remembered *"what you did to their heroes"* (Volkov/Chitzkoi); Xiurong Wu saved Yunru in 1983 only to betray her in Shanghai (`intro34`), forcing her to detonate the last MIDAS (`FNOBODY` prologue).
  - **Encrypted Terminal Logs (`[RM]486..498, 531`, `i01..i15`)**: Reveal Yuri's 1983 R&D roadmap: space magnetic emitters (`i04`), Genetic Mutators (`i05`), toxin blobs/Spooks (`i06`), brains of fallen PsiCorps Troopers wired into tank weapons (`i07` -> `Room-Mind` Mastermind), space-capable Discs (`i08` -> `Room-Disk`), Dybbuk interceptors (`i09`), Terminus gas (`i10`), passive psychic barriers (`i11`).
  - **POW Rescues & Truces (`[SAVE]`, `71..78, 91..94, m11..m15`)**: Chinese Feng Squad liberates both Allied (GI/Sniper/Medic/Riot/SEAL) and Soviet (Tesla/Pyro/Ivan/Eradicator) captives (`"Chinese? It's a truce then"`), prefiguring the multi-faction Foehn coalition.
  - **Hidden 5-Clue Nightmare Sequence (`2.53..2.98`, `e02..e39`)**: A surreal horror/prophecy thread (`Egg YENGINEER` -> `YABIO3` -> `CATIKI07` -> `CACTNT` -> `CATOTE02` -> `CheckerBoard Whack-A-Mole` -> `CAEGYP02` Pyramid tunnel -> `Train` Red/Green Light -> `CAFONT` Crossroads & **Yunru's own grave**): *"Your home is gone. Your family is ashes... In this game, he is already three steps ahead."*

#### C.1 `FCAPSULE.MAP` Secret Systems
- **Viktor Reznov Easter Egg (CoD: Black Ops Homage)**
  - Trigger: `01001917` (-[EGG]Reznov Help)
  - Entity: `Infantry #834 REZNOV@USSR House(202,102) tag=01001918`
  - Detail: Cost=1913 (Viktor Reznov birth year), Cloakable=yes, Range=145, Projectile=SuperSniperP, Versus.viru=350% (all other armors 0%). Requires stealth detection; once selected, snipes all Virus units.
- **Lev Kravchenko Mammoth Tank Easter Egg**
  - Trigger: `01001054` (-[EGG]Lev Kravchenko Super Tank)
  - Entity: `Unit MAMU@USSR House(345,241) tag=01001055 (Strengh=10000, InitialPayload=CTECH)`
  - Reward: Crate type 12 (Tactical Nuke) at WP MP
- **Rahn / Stalker Commando Underground Ambush**
  - Trigger: `01000377..01000397` (1.08-[EGG]1 SCOMA Meet .. 1.12-[EGG]Gate Sell)
  - Entity: `ASSN overridden to Image=SCOMA, UIName=NAME:SCOMA (Stalker Commando), Strength=114514`
  - Reward: Unlocks -[Crates]247 -> CAPOFGL (IllusionSpecial) after surviving 3 waves of Elite Brutes.
- **Secret Underground Room 1: Mastermind Prototype (Room-Mind)**
  - Trigger: `01000945..01000967` (-[Special]Room-Mind Hint..Lost)
  - Entity: `Unit MIND@PsiCorps House(148,168), Strength=600, PoweredBy=CAIRFGL`
- **Secret Underground Room 2: Floating Disc / UFO Prototype (Room-Disk)**
  - Trigger: `01000971..01000984` (-[Special]Room-Disk Enter..Hint 2)
  - Entity: `Unit DISK@PsiCorps House(155,260), JumpjetHeight=450, ImmuneToEMP=yes`
- **12 Hacked Tesla Coils Power-Grid Hijack**
  - Trigger: `01001630 / 01001632` (-[EGG]Have 12 Tesla Coils A/B)
  - Reward: CAVNFLG (PsychicFlashSpecial) + base power hijack (coils operate without power)
- **9 Hidden Support-Power Flag Crates (CA*FLG)**
  - Flag Techs: CAIFLG:RavenSpecial, CANRKR:IrradiateSpecial, CAUSFGL:OverchargeSpecial, CAFRFGL:QuickFortSpecial, CAARFGL:TickTrapSpecial, CAJPFLG:MotorAmbushSpecial, CAPOFGL:IllusionSpecial, CALCFGL:ChronoboostSpecial, CAAUFLG:MagnetShiftSpecial
- **Hidden 5-Clue Nightmare / Prophecy Sequence (Crossroads & Yunru Grave)**
  - Sequence: Egg YENGINEER (CLUE1) -> YABIO3@(174,150) (CLUE2) -> CATIKI07@(143,177) (CLUE3) -> CACTNT@(141,271) (CLUE4) -> CATOTE02@(45,202)/(45,212) (CLUE5) -> CACOLM Elevators -> CheckerBoard Whack-A-Mole (100+155 units, Chess House) -> CAEGYP02 Pyramid Tunnel -> Train Green/Red Light -> CAFONT Crossroads & Yunru Grave -> 2.98-[END] (Local Var 39 Egg=1, unlocks CALCFGL & CAAUFLG).

#### C.2 `FCAPSULE.MAP` Encrypted Terminal Logs (`[RM]`)
- `01001460` (0.00-[RM]First Hint) [`mission:fzero:i01`]: YUNRU: "I can hack certain Control Panels to access more information." / 云茹： “我可以黑入某些特定的控制面板来获取更多的信息。”
- `01001466` (0.00-[RM]486 a) [`mission:fzero:i02`]: YUNRU: "We have an incomplete map of this facility. We're in the northeast." / 云茹： “我拿到了一副不太完整的设施地图。 我们现在位于整个地下设施的东北角。”
- `01001468` (0.00-[RM]486 b) [`mission:fzero:i03`]: YUNRU: "The Lab is in the northern part, but the route to it goes to the left." / 云茹： “那座地下实验室应该在我们当前位置的北部， 但通往那里的路线是向左侧走的。”
- `01001470` (0.00-[RM]487 ) [`mission:fzero:i04`]: YUNRU: "Magnetic weapons.. small fields first, then beams and.. space emitters?" / 云茹： “磁力武器... 小型磁力护盾， 磁力射线... 还有太空射线发射器？”
- `01001472` (0.00-[RM]488) [`mission:fzero:i05`]: YUNRU: "Mutations! Enhanced physique, then focus on mind to create a perfect soldier!" / 云茹： “基因突变， 强化身体和心灵意志， 最终制造出完美的生化战士 ！”
- `01001476` (0.00-[RM]489) [`mission:fzero:i06`]: YUNRU: "A small blob of toxins on four legs.. I can't tell if it's a machine or a monster." / 云茹： “一种盛满毒气的四腿小怪物... 我没法判别这到底是机械还是生化武器。”
- `01001480` (0.00-[RM]490) [`mission:fzero:i07`]: YUNRU: "This vehicle's weapon was made from brains of fallen PsiCorps Troopers.." / 云茹： “这辆载具的武器是由死去的超能力部队的大脑打造的...”
- `01001484` (0.00-[RM]491) [`mission:fzero:i00`]: YUNRU: "All data has been deleted." / 云茹： “这里的数据库空空如也。”
- `01001486` (0.00-[RM]492) [`mission:fzero:i00`]: YUNRU: "All data has been deleted." / 云茹： “这里的数据库空空如也。”
- `01001490` (0.00-[RM]493) [`mission:fzero:i08`]: YUNRU: "The aircraft are being designed to work both on Earth and in space? Why?" / 云茹： “这些飞行器的设计可以使它们在地球和太空中都可以正常运作... 为什么要这么做？”
- `01001494` (0.00-[RM]494) [`mission:fzero:i09`]: YUNRU: "A fleet of Dybbuk aircraft to be used to intercept all forms of enemy air force." / 云茹： “恶灵系列喷气机... 这些武器的设计宗旨是用来拦截所有类型的空军部队...”
- `01001498` (0.00-[RM]495) [`mission:fzero:i10`]: YUNRU: "Long exposure to the Terminus gas might have deadly effects on the mind.." / 云茹： “长期暴露在终点气体中可能会对心灵造成致命性创伤。”
- `01001502` (0.00-[RM]496) [`mission:fzero:i11`]: YUNRU: "Certain psychics are capable of forming passive energy barriers on self." / 云茹： “某些心灵能力者可以生成用来保护自身的能量屏障...”
- `01001506` (0.00-[RM]497) [`mission:fzero:i00`]: YUNRU: "All data has been deleted." / 云茹： “这里的数据库空空如也。”
- `01001508` (0.00-[RM]498) [`mission:fzero:i00`]: YUNRU: "All data has been deleted." / 云茹： “这里的数据库空空如也。”
- `01001516` (0.00-[RM]S-503) [`mission:fzero:i14`]: YUNRU: "A pipe emitting the mutation gas has been closed." / 云茹： “一条喷射毒气的管道被关闭了。”
- `01001520` (0.00-[RM]S-504) [`mission:fzero:i14`]: YUNRU: "A pipe emitting the mutation gas has been closed." / 云茹： “一条喷射毒气的管道被关闭了。”
- `01001524` (0.00-[RM]S-505) [`mission:fzero:i14`]: YUNRU: "A pipe emitting the mutation gas has been closed." / 云茹： “一条喷射毒气的管道被关闭了。”
- `01001528` (0.00-[RM]S-506) [`mission:fzero:i14`]: YUNRU: "A pipe emitting the mutation gas has been closed." / 云茹： “一条喷射毒气的管道被关闭了。”
- `01002210` (0.00-[RM]531) [`mission:fzero:i15`]: YUNRU: "This computer contained information on some patrols nearby." / 云茹： “这台电脑内含有周围敌军小队的巡逻点的数据。”

#### C.3 `FCAPSULE.MAP` Hidden Nightmare / Prophecy Script (`e02..e39`)
- `01001229` (2.53-[CLUE1]) [`mission:fzero:e02`]: SQUAD: "This guy had a piece of paper. It says: I FOUND A PERFECT JAR."" / 小队成员： “这家伙身上有张纸条， 上面写着 ‘我找到了一个完美无缺的罐子’。”
- `01001231` (2.54-[CLUE2]) [`mission:fzero:e03`]: SQUAD: "There's another piece of paper. It says: I SPOKE WITH A ROCK." / 小队成员： “我们找到了另一张纸条， 上面写着 ‘我和一座雕像聊过天’。”
- `01001233` (2.55-[CLUE3] ) [`mission:fzero:e05`]: SQUAD: "Another piece of paper. It says: I SAW A UFO FROM MY TENT." / 小队成员： “又一张纸条， 上面写着 ‘我从营帐里看到了飞碟’。”
- `01001235` (2.56-[CLUE4] ) [`mission:fzero:e06`]: SQUAD: "One more piece of paper. It says: I GOT ON TOP OF A POLE." / 小队成员： “还有一张纸条， 上面写着 ‘我爬上了一根柱状的图腾’。”
- `01001237` (2.57-[CLUE5]  ) [`mission:fzero:e04`]: ???: "You're here. The cage wasn't comfortable enough?" / ？？？： “你来了。 看来监狱里并不舒服， 是吧？”
- `01001241` (2.59-[DESTROY]Elevator 399&98) [`mission:fzero:e07`]: ???: "You can feel it, can't you? Your inevitable demise." / ？？？： “你已经感觉到了， 对吧？ 不可避免的死亡。”
- `01001243` (2.60-[HINT]Behind the Light) [`mission:fzero:e08`]: ???: "You've always thought you'd be ready for anything." / ？？？： “你总是认为自己做好了面对一切难题的准备。”
- `01001245` (2.61-[HINT]CheckerBoard) [`mission:fzero:e09`]: ???: "But it is a game you're destined to fail. Like this one." / ？？？： “可这场游戏， 你注定会失败。”
- `01001269` (2.72-[ELEVATOR]Destroy) [`mission:fzero:e10`]: YUNRU: "A pyramid..? What does this mean?" / 云茹： “一座金字塔？ 这是什么意思？”
- `01001273` (2.74-[ELEVATOR]11 412) [`mission:fzero:e11`]: ???: "You still cannot see the simplest of things." / ？？？： “你还是没能看破那最简单的一点。”
- `01001292` (2.81-[INTRO]Train 1) [`mission:fzero:e12`]: ???: "You're lost. You wish the train took you home." / ？？？： “你迷失了， 你希望这列火车能带你回家。”
- `01001294` (2.82-[INTRO]Train 2) [`mission:fzero:e13`]: ???: "Now look! Something's blocking your path!" / ？？？： “看吧， 前方有东西挡住了你的去路 ！”
- `01001296` (2.83-[INTRO]Train 3) [`mission:fzero:e14`]: ???: "Green light or red light? You must choose." / ？？？： “是绿灯还是红灯呢？ 你必须要做出选择。”
- `01001308` (2.84c-[RANDOM]NO DRIVER) [`mission:fzero:e15`]: ???: "This uncertainty will be your end.. Doctor." / ？？？： “摇摆不定的性格最终会害死你的， 博士。”
- `01001310` (2.84d-[RANDOM]EMPA LOST) [`mission:fzero:e16`]: ???: "Years in the labs have made you blind." / ？？？： “长年累月呆在实验室里， 你都无法看清真相了。”
- `01001316` (2.85c-[INTRO]FINISH) [`mission:fzero:e18`]: ???: "Your home is gone. Your family is ashes." / ？？？： “你的家园将不复存在， 你的家乡将化为尘土。”
- `01001318` (2.85d-[INTRO]Off) [`mission:fzero:e17`]: ???: "There are things beyond your imagination." / ？？？： “总有一些事物， 是超乎你的想象的。”
- `01001326` (2.87-[ELEVATOR]Destroy) [`mission:fzero:e19`]: YUNRU: "Where am I?" / 云茹： “我这是在哪里？”
- `01001328` (2.88-[INTRO]TXT 1) [`mission:fzero:e20`]: ???: "At the crossroads." / ？？？： “十字路口之上。”
- `01001330` (2.89-[INTRO]TXT 2) [`mission:fzero:e21`]: ???: "Look at the lives you've sacrificed.. and for what?" / ？？？： “看看那些你牺牲掉的生命吧... 这一切都为了什么呢？”
- `01001332` (2.90-[INTRO]TXT 3) [`mission:fzero:e22`]: YUNRU: "I'm not dead yet! Why is my own grave here?" / 云茹： “我还没有死 ！ 为什么这里会有我的墓地 ！”
- `01001334` (2.91-[INTRO]TXT 4) [`mission:fzero:e23`]: ???: "This battle is where you will meet your end." / ？？？： “这场战斗就是你见证自己死期的时刻。”
- `01001336` (2.92-[INTRO]TXT 5) [`mission:fzero:e24`]: ???: "Your little pack of soldiers will not help you." / ？？？： “你的那些小队、 士兵们， 他们根本就帮不了你。”
- `01001338` (2.93-[INTRO]TXT 6) [`mission:fzero:e25`]: YUNRU: "I'm hallucinating from all those chemicals!" / 云茹： “我肯定是受到药剂的影响产生幻觉了 ！”
- `01001340` (2.94-[INTRO]TXT 7) [`mission:fzero:e26`]: ???: "The wheels of fate are turning. He has foreseen it." / ？？？： “命运之轮开始转动， 他已经预知到了一切。”
- `01001342` (2.95-[INTRO]TXT 8) [`mission:fzero:e27`]: ???: "In this game, he is already three steps ahead." / ？？？： “在这场博弈中， 他已经领先你三步之遥了， 甚至更多。”
- `01001344` (2.96-[INTRO]TXT 9) [`mission:fzero:e28`]: ???: "Now run. The destiny will catch up to you." / ？？？： “跑吧， 命运终究会追上你的。”
- `01001346` (2.97-[Set]Timer ) [`mission:fzero:e30`]: The gate closes forever in: / 距离大门永远关闭还有：
- `01001346` (2.97-[Set]Timer ) [`mission:fzero:e29`]: ???: "I'm closing the gate in one minute." / ？？？： “我会在一分钟后关闭大门。”
- `01001630` (-[EGG]Have 12 Tesla Coils A) [`mission:fzero:e31`]: SQUAD: "Incredible work, Doctor. You've hacked so many Tesla Coils!" / 小队成员： “厉害啊博士， 你一个人就黑了这么多磁暴线圈 ！”
- `01001632` (-[EGG]Have 12 Tesla Coils B) [`mission:fzero:e32`]: SQUAD: "They've hijacked the power circuit of this base and went online!" / 小队成员： “这些线圈成功将基地内部的电路网络激活了， 它们无需电力便可以工作了 ！”
- `01001736` (0.61d-[HINT]DUNE) [`mission:fzero:e33`]: SQUAD: "Stay alert. We've never seen soldiers like these before." / 小队成员： “保持警惕， 我们从来没见过这种新奇装备的步兵。”
- `01002049` (2.61a-[INTRO]HINT CLICK 1) [`mission:fzero:e34`]: ???: "So many monsters around you. Can you kill them all?" / ？？？： “你的身边围绕着许多的怪物。 但你能把它们全部消灭吗？”
- `01002051` (2.61b-[INTRO]HINT CLICK 2) [`mission:fzero:e35`]: ???: "Click them to kill. Click the statue on the left to start." / ？？？： “点击它们便可以杀死它们。 点击左侧的雕像来开始杀戮吧。”
- `01002074` (2.61d-[GAME]Whack-A-Mole Finish -First Half) [`mission:fzero:e36`]: ???: "Don't let this victory cloud your mind." / ？？？： “别让这场胜利蒙蔽了你心灵的眼睛。”
- `01002081` (2.61e-[INTRO]HINT CLICK 3) [`mission:fzero:e37`]: ???: "There are more monsters nearby!" / ？？？： “更多的怪物围过来了 ！”
- `01002083` (2.61f-[INTRO]HINT CLICK 4) [`mission:fzero:e38`]: ???: "Click the statue on the right to begin." / ？？？： “点击右侧的雕像开始行动。”
- `01002105` (2.61h-[GAME]Whack-A-Mole Finish -Second Half ) [`mission:fzero:e39`]: ???: "Impressive. But not good enough." / ？？？： “还不赖， 不过你应该可以做的更好。”

---
## Part I: Global Super Reznov (`超级雷泽诺夫`) & Krukov (`库可夫`) Scan Across All 137 Maps

- **Maps with Reznov / Krukov / Viktor / Super-Hero matches**: 38 / 137

### 1.1 `rulesmo.ini` / `artmo.ini` / `soundmo.ini` Definitions
#### `rulesmo.ini` (expandmo99.mix)
- **[REZNOV]**: `Name=Col. Reznov`, `Primary=ReznovSniper`, `Secondary=TanyaC4`, `Strength=360`, `Speed=6`, `VoiceSelect=ReznovSelect`, `Cameo=`, `Prerequisite=NAHAND,NATECHR`
  ```ini
  [REZNOV]
  UIName=NAME:REZNOV
  Name=Col. Reznov
  Category=Soldier
  Prerequisite=NAHAND,NATECHR
  Cloneable=no
  Primary=ReznovSniper
  ElitePrimary=ReznovSniperE
  Secondary=TanyaC4
  EliteSecondary=TanyaC4
  OpenTransportWeapon=0
  NavalTargeting=0
  LeadershipRating=99
  CrushSound=InfantrySquish
  BuildTimeMultiplier=121
  Crushable=no
  TiberiumProof=yes
  Fearless=yes
  Strength=360
  Armor=tany
  TechLevel=11
  Pip=red
  Sensors=yes
  SensorsSight=9
  Assaulter=yes
  Sight=9
  Speed=6
  AllowedToStartInMultiplayer=no
  Cost=1500
  Soylent=750
  Bounty.Value=300
  Bounty=yes
  Bounty.Display=yes
  ImmuneToPsionics=yes
  Points=100
  IsSelectableCombatant=yes
  VoiceSelect=ReznovSelect
  VoiceMove=ReznovMove
  VoiceAttack=ReznovAttackCommand
  VoiceFeedback=ReznovFear
  DieSound=ReznovDie
  Promote.VeteranSound=UpgradeVeteranHero
  Promote.EliteSound=UpgradeEliteReznov
  Locomotor={4A582744-9839-11d1-B709-00A024DDAFD1}
  PhysicalSize=1
  MovementZone=Infantry
  ThreatPosed=25
  SpecialThreatValue=1
  ImmuneToVeins=yes
  VeteranAbilities=STRONGER
  EliteAbilities=SELF_HEAL,FIREPOWER,FASTER
  Size=1
  IFVMode=5
  UseOwnName=false
  BuildLimit=1
  PixelSelectionBracketDelta=-5
  SelfHealing=yes
  Insignia.Rookie=herostcr
  Insignia.Veteran=herostbr
  Insignia.Elite=herostar
  CanBeReversed=no
  ImmuneToEMP=no
  ```
- **[KRUKOV]**: `Name=Col. Krukov`, `Primary=KrukovRadBeam`, `Secondary=KrukovSword`, `Strength=360`, `Speed=6`, `VoiceSelect=KrukovSelect`, `Cameo=`, `Prerequisite=NAHAND,NATECHR`
  ```ini
  [KRUKOV]
  UIName=NAME:KRUKOV
  Name=Col. Krukov
  Category=Soldier
  Primary=KrukovRadBeam
  ElitePrimary=KrukovRadBeam
  Secondary=KrukovSword
  EliteSecondary=KrukovSword
  Ammo=2
  PipWrap=2
  PipScale=none
  EmptyReload=60
  Reload=60
  NoAmmoWeapon=1
  Prerequisite=NAHAND,NATECHR
  CrushSound=InfantrySquish
  BuildTimeMultiplier=121
  Cloneable=no
  Strength=360
  Armor=krukov
  TechLevel=11
  Pip=red
  Sensors=yes
  SensorsSight=9
  Sight=9
  Speed=6
  Cost=1500
  Soylent=750
  Bounty.Value=300
  Bounty=yes
  Bounty.Display=yes
  BuildLimit=1
  ImmuneToPsionics=yes
  Points=100
  SelfHealing=yes
  IsSelectableCombatant=yes
  VoiceSelect=KrukovSelect
  VoiceMove=KrukovMove
  VoiceAttack=KrukovAttackCommand
  VoiceFeedback=KrukovFear
  DieSound=KrukovDie
  Promote.VeteranSound=UpgradeVeteranHero
  Promote.EliteSound=UpgradeEliteKrukov
  Locomotor={4A582744-9839-11d1-B709-00A024DDAFD1}
  PhysicalSize=1
  MovementZone=Infantry
  ThreatPosed=25
  SpecialThreatValue=1
  AllowedToStartInMultiplayer=no
  VeteranAbilities=STRONGER
  EliteAbilities=SELF_HEAL,FIREPOWER,FASTER
  Size=1
  Fearless=yes
  Crushable=no
  IFVMode=9
  Insignia.Rookie=herostcr
  Insignia.Veteran=herostbr
  Insignia.Elite=herostar
  PixelSelectionBracketDelta=-6
  ImmuneToEMP=no
  TiberiumProof=yes
  UseOwnName=false
  CanBeReversed=no
  ```
- **[SuperIronWeapon]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperIronWeapon]
  Damage=1
  Warhead=DummyWH
  Projectile=InvisibleWork
  ```
- **[SuperSuppress]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=1`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSuppress]
  ROF=100
  Range=384
  Speed=1
  Damage=0
  Warhead=TargetAllCaster
  AreaFire=yes
  Projectile=SuperSuppressP
  ```
- **[SuperJammer]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=1`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperJammer]
  ROF=100
  Range=384
  Speed=1
  Damage=0
  Warhead=TargetAllCaster
  AreaFire=yes
  Projectile=SuperJammerP
  ```
- **[SuperCryo]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=1`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperCryo]
  ROF=100
  Range=384
  Speed=1
  Damage=0
  Warhead=TargetAllCaster
  AreaFire=yes
  Projectile=SuperCryoP
  ```
- **[SuperSubTorpedo]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSubTorpedo]
  Damage=150
  ROF=250
  Range=10
  ProjectileRange=10.5
  Projectile=TorpedoX
  Speed=100
  Report=SubAttackSuper
  Warhead=SuperSubAP
  DecloakToFire=no
  RevealOnFire=no
  Bright=yes
  Burst=1
  ```
- **[SuperSubTorpedoE]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSubTorpedoE]
  Damage=150
  ROF=250
  Range=10
  ProjectileRange=10.5
  Projectile=TorpedoXE
  Speed=100
  Report=SubAttackSuper
  Warhead=SuperSubAP
  DecloakToFire=no
  RevealOnFire=no
  Bright=yes
  Burst=1
  ```
- **[SuperSniper]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=30`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSniper]
  Damage=300
  AmbientDamage=300
  ROF=180
  Range=15
  Burst=1
  Projectile=SuperSniperP
  Speed=30
  Warhead=KillDriverWH
  Report=MoralesAttack
  IsRailgun=yes
  AttachedParticleSystem=TargetLaserSys
  FireInTransport=no
  Ammo=1
  ```
- **[SuperSniperE]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=30`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSniperE]
  Damage=300
  AmbientDamage=300
  ROF=165
  Range=15
  Burst=1
  Projectile=SuperSniperP
  Speed=30
  Warhead=KillDriverWH
  Report=MoralesAttack
  IsRailgun=yes
  AttachedParticleSystem=TargetLaserSysRed
  FireInTransport=no
  Ammo=1
  ```
- **[SuperSniperKill]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSniperKill]
  Damage=1
  ROF=150
  Range=1
  Projectile=CannonInviso
  Speed=100
  Warhead=KillDriverFixWH
  Bright=no
  ```
- **[SuperSniperAI]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=30`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSniperAI]
  Damage=300
  AmbientDamage=300
  ROF=180
  Range=15
  MinimumRange=5
  Burst=1
  Projectile=SuperSniperP
  Speed=30
  Warhead=KillDriverAIWH
  Report=MoralesAttack
  IsRailgun=yes
  AttachedParticleSystem=TargetLaserSys
  FireInTransport=no
  Ammo=1
  ```
- **[SuperSniperAIE]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=30`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSniperAIE]
  Damage=300
  AmbientDamage=300
  ROF=165
  Range=15
  MinimumRange=5
  Burst=1
  Projectile=SuperSniperP
  Speed=30
  Warhead=KillDriverAIWH
  Report=MoralesAttack
  IsRailgun=yes
  AttachedParticleSystem=TargetLaserSysRed
  FireInTransport=no
  Ammo=1
  ```
- **[ReznovSniper]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovSniper]
  Damage=225
  ROF=45
  Burst=1
  Range=14.5
  Speed=100
  Report=ReznovAttack
  Warhead=HollowPoint
  Projectile=InvisibleWork
  FireInTransport=no
  AssaultAnim=UCBLOOD
  ```
- **[ReznovSniperE]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovSniperE]
  Damage=225
  ROF=45
  Burst=1
  Range=14.5
  Speed=100
  Report=ReznovAttack
  Warhead=HollowPointE
  Projectile=InvisibleWork
  FireInTransport=no
  AssaultAnim=UCBLOOD
  ```
- **[Super120mm]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [Super120mm]
  Damage=105
  ROF=65
  Range=6
  Projectile=CannonInviso
  Speed=100
  Warhead=TeslaAP
  Report=RhinoTeslaAttack
  Anim=MUZZLEFLASH_N,MUZZLEFLASH_NE,MUZZLEFLASH_E,MUZZLEFLASH_SE,MUZZLEFLASH_S,MUZZLEFLASH_SW,MUZZLEFLASH_W,MUZZLEFLASH_NW
  Bright=yes
  Ammo=0
  ```
- **[Super120mmE]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [Super120mmE]
  Damage=105
  ROF=65
  Range=6
  Projectile=CannonInviso
  Speed=100
  Warhead=TeslaAPE
  Report=TankTeslaDestAttack
  Anim=VEMUZZLE
  Bright=yes
  Ammo=0
  ```
- **[SuperGehennaLauncher]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=10`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperGehennaLauncher]
  Damage=1
  ROF=150
  Range=96
  Spawner=yes
  Projectile=InvisibleAA
  Speed=10
  Warhead=SuperGehennaWH
  OmniFire=yes
  ```
- **[SuperSmash]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSmash]
  Damage=100
  ROF=8
  Range=1.5
  Speed=100
  Warhead=Smashing
  Report=SavagePunchAttack
  Projectile=InvisibleLowBrute
  FireInTransport=no
  Bright=yes
  ```
- **[KrukovRadBeam]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovRadBeam]
  Damage=150
  ROF=30
  Range=7
  MinimumRange=1.5
  Speed=100
  Projectile=InvisibleMedium
  Warhead=KrukovRadBeamWH
  Report=KrukovAttack
  Bright=no
  IsRadBeam=no
  IsDetachedRailgun=true
  AttachedParticleSystem=MegaRadSys
  FireWhileMoving=no
  FireInTransport=no
  RadLevel=100
  Anim=RADFX
  Ammo=1
  ```
- **[KrukovSword]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=1`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSword]
  Damage=1
  ROF=90
  Range=7
  MinimumRange=1.5
  Projectile=KrukovSwordP
  Speed=1
  Warhead=KrukovSwordWH
  FireWhileMoving=no
  FireInTransport=no
  ProjectileRange=4
  Ammo=0
  ```
- **[KrukovSwordFrag]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=25`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSwordFrag]
  Damage=1
  ROF=30
  Range=4
  Projectile=KrukovSwordFragP
  Speed=25
  Warhead=SmokebombsSingleWH
  Bright=no
  ```
- **[SuperMindControl]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperMindControl]
  Damage=1
  ROF=100
  Range=10
  Projectile=PsychicControl
  MinimumRange=0.5
  Speed=100
  Warhead=ControllerBuilding
  Anim=YURICNTL
  OpenToppedAnim=YURICNTL
  FireOnce=yes
  Report=YuriMindControl
  ```
- **[SuperPsiWave]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=1`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperPsiWave]
  Damage=300
  Range=1
  ROF=50
  Projectile=Psychic
  Speed=1
  Warhead=SuperPsiPulse
  AreaFire=yes
  FireOnce=yes
  Report=YuriDeploy
  Anim=PDFXLOC
  DecloakToFire=no
  ```
- **[SuperComet]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperComet]
  Damage=100
  ROF=110
  MinimumRange=1
  Range=13.5
  Projectile=SuperCometP
  Speed=100
  Report=PrismTankAttack
  Warhead=CometWH
  Bright=no
  LaserOuterSpread=123,123,123
  LaserInnerSpread=123,123,123
  LaserOuterColor=255,123,163
  LaserInnerColor=255,123,163
  LaserDuration=35
  IsLaser=true
  IsHouseColor=false
  FireWhileMoving=no
  Anim=PRISMUZ
  ```
- **[SuperCometFragment]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperCometFragment]
  Damage=40
  ROF=110
  Range=5
  Projectile=SuperSmallCometP
  Speed=100
  Warhead=CometFragmentWH
  Bright=no
  LaserOuterSpread=123,123,123
  LaserInnerSpread=123,123,123
  LaserOuterColor=255,123,163
  LaserInnerColor=255,123,163
  LaserDuration=35
  IsLaser=true
  IsHouseColor=false
  ```
- **[SuperCometFragmentB]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=100`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperCometFragmentB]
  Damage=30
  ROF=110
  Range=5
  Projectile=SmallCometP
  Speed=100
  Warhead=CometFragmentWH
  Bright=no
  LaserOuterSpread=123,123,123
  LaserInnerSpread=123,123,123
  LaserOuterColor=255,123,163
  LaserInnerColor=255,123,163
  LaserDuration=35
  IsLaser=true
  IsHouseColor=false
  ```
- **[SuperIronWeaponP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperIronWeaponP]
  AA=no
  AG=yes
  ROT=100
  Ranged=no
  Shadow=no
  Cluster=1
  Airburst=yes
  Dropping=yes
  Proximity=no
  Acceleration=100
  AroundTarget=no
  AirburstSpread=0.5
  AirburstWeapon=TrueSuperIronWeapon
  SubjectToWalls=no
  SubjectToCliffs=no
  DetonationAltitude=50000
  SubjectToElevation=no
  ```
- **[SuperSuppressP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSuppressP]
  AA=no
  AG=yes
  ROT=100
  Image=FAKEP
  Ranged=no
  Shadow=no
  Cluster=1
  Airburst=yes
  Dropping=yes
  Proximity=no
  Acceleration=100
  AroundTarget=no
  AirburstSpread=0.5
  AirburstWeapon=SuppressReal
  SubjectToWalls=no
  SubjectToCliffs=no
  CourseLockDuration=1
  DetonationAltitude=50000
  SubjectToElevation=no
  ```
- **[SuperJammerP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperJammerP]
  AA=no
  AG=yes
  ROT=100
  Image=FAKEP
  Ranged=no
  Shadow=no
  Cluster=1
  Airburst=yes
  Dropping=yes
  Proximity=no
  Acceleration=100
  AroundTarget=no
  AirburstSpread=0.5
  AirburstWeapon=JammerReal
  SubjectToWalls=no
  SubjectToCliffs=no
  CourseLockDuration=1
  DetonationAltitude=50000
  SubjectToElevation=no
  ```
- **[SuperCryoP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperCryoP]
  AA=no
  AG=yes
  ROT=100
  Image=FAKEP
  Ranged=no
  Shadow=no
  Cluster=1
  Airburst=yes
  Dropping=yes
  Proximity=no
  Acceleration=100
  AroundTarget=no
  AirburstSpread=0.5
  AirburstWeapon=CryoReal
  SubjectToWalls=no
  SubjectToCliffs=no
  CourseLockDuration=1
  DetonationAltitude=50000
  SubjectToElevation=no
  ```
- **[KrukovSwordP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSwordP]
  Shadow=no
  AA=no
  AG=yes
  Ranged=no
  Proximity=no
  Image=FAKEP
  ROT=100
  Dropping=yes
  SubjectToCliffs=yes
  SubjectToElevation=yes
  SubjectToWalls=no
  Acceleration=100
  Airburst=yes
  AirburstWeapon=KrukovSwordFrag
  Cluster=3
  DetonationAltitude=50000
  CourseLockDuration=1
  AirburstSpread=2
  AroundTarget=yes
  ```
- **[KrukovSwordFragP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSwordFragP]
  Arm=2
  Shadow=no
  Proximity=no
  Ranged=no
  AA=yes
  AG=yes
  Image=MBLST
  Acceleration=30
  ROT=100
  SubjectToCliffs=no
  SubjectToElevation=no
  SubjectToWalls=no
  ```
- **[SuperSniperP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSniperP]
  Inviso=yes
  Image=none
  SubjectToCliffs=yes
  SubjectToElevation=yes
  SubjectToWalls=yes
  SubjectToBuildings=yes
  Airburst=yes
  AirburstWeapon=SuperSniperKill
  Cluster=1
  AirburstSpread=0.5
  ```
- **[SuperCometP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperCometP]
  ShrapnelWeapon=SuperCometFragment
  ShrapnelCount=5
  Inviso=yes
  Image=none
  SubjectToCliffs=no
  SubjectToElevation=no
  SubjectToWalls=no
  ```
- **[SuperSmallCometP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSmallCometP]
  ShrapnelWeapon=SuperCometFragmentB
  ShrapnelCount=2
  Inviso=yes
  Image=none
  SubjectToCliffs=yes
  SubjectToElevation=no
  SubjectToWalls=no
  ```
- **[SuperIronWeaponWH]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperIronWeaponWH]
  Verses=100%,100%,100%,100%,100%,100%,100%,100%,100%,100%,100%
  InfDeath=0
  AffectsAllies=yes
  AffectsEnemies=yes
  ```
- **[SuperSubAP]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSubAP]
  CellSpread=1.2
  PercentAtMax=.25
  Wall=no
  Wood=yes
  Sparky=yes
  Verses=100%,85%,75%,75%,100%,100%,85%,85%,80%,25%,100%
  Versus.shipyard=40%
  Versus.s_siren2=-100%
  Versus.s_seamon=90%
  Conventional=no
  Rocker=yes
  InfDeath=5
  AnimList=KTSTLEXP2
  Bright=yes
  ProneDamage=50%
  CLDisableRed=true
  CLDisableGreen=true
  Versus.camo.PassiveAcquire=no
  ```
- **[SuperRuptureWH]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperRuptureWH]
  AffectsAllies=no
  AffectsEnemies=yes
  Verses=0%,0%,0%,100%,100%,100%,110%,100%,90%,25%,25%
  Wall=yes
  Wood=yes
  Sparky=yes
  InfDeath=1
  AnimList=SCAVEXP
  KillDriver=yes
  KillDriver.KillBelowPercent=0.34
  AttachEffect.Animation=SCAVFXB
  AttachEffect.Duration=30
  AttachEffect.DiscardOnEntry=yes
  Versus.camo.PassiveAcquire=no
  Versus.s_light=0%
  Versus.s_medium=0%
  Versus.s_reap=0%
  Versus.s_siren=0%
  Versus.s_siren2=0%
  Versus.s_scorch=0%
  Versus.s_trans=0%
  Versus.s_heavy=0%
  Versus.s_naut=0%
  Versus.s_capital=0%
  Versus.s_yhvr=0%
  Versus.s_shark=0%
  Versus.s_seamon=0%
  Versus.s_spin_medium=0%
  Versus.s_spin_manta=0%
  Versus.s_spin_seat=0%
  Versus.s_spin_levi=0%
  Versus.f_light=0%
  Versus.f_shad=0%
  Versus.f_seizer=0%
  Versus.f_jet=0%
  Versus.f_medium=0%
  Versus.f_gotter=0%
  Versus.f_heavy=0%
  Versus.f_dybb=0%
  Versus.f_spawn=0%
  Versus.f_shrike=0%
  Versus.f_widow=0%
  Versus.f_thor=0%
  Versus.f_quetz=0%
  Versus.f_harb=0%
  Versus.f_cryoc=0%
  Versus.f_hurr=0%
  Versus.f_diver=0%
  Versus.f_mothra=0%
  Versus.f_rock=0%
  Versus.f_hero=0%
  ```
- **[Super]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [Super]
  Verses=100%,100%,100%,100%,100%,100%,100%,100%,100%,100%,100%
  Tiberium=yes
  Sparky=yes
  InfDeath=2
  AnimList=EXPLOLRG
  ```
- **[SuperSeal]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSeal]
  Verses=100%,100%,100%,25%,25%,25%,75%,75%,75%,100%,100%
  Versus.s_siren2=-25%
  Sparky=yes
  Tiberium=yes
  InfDeath=2
  AnimList=EXPLOLRG
  ```
- **[SuperSpecial]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSpecial]
  Verses=0%,0%,0%,0%,0%,0%,0%,0%,0%,0%,0%
  Tiberium=yes
  InfDeath=2
  ```
- **[SuperFlashWH]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperFlashWH]
  CellSpread=1
  Wood=no
  Wall=no
  Verses=0%,0%,0%,0%,0%,0%,0%,0%,0%,0%,0%
  AffectsEnemies=no
  AffectsAllies=no
  PreventScatter=yes
  Malicious=no
  ```
- **[SuperPsiPulse]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperPsiPulse]
  CellSpread=3.5
  PercentAtMax=1
  Verses=100%,100%,100%,0%,0%,0%,0%,0%,0%,0%,0%
  InfDeath=6
  PsychicDamage=yes
  AffectsAllies=no
  ```
- **[KrukovSwordWH]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSwordWH]
  Verses=3%,3%,3%,3%,3%,3%,0%,0%,0%,3%,3%
  Bullets=yes
  Bright=no
  AffectsAllies=no
  InfDeath=4
  ```
- **[SuperGehennaWH]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperGehennaWH]
  Verses=0%,0%,0%,0%,0%,0%,0%,0%,0%,0%,0%
  Versus.f_heavy=100%
  ```
- **[SuperNapalmCloudSys]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperNapalmCloudSys]
  HoldsWhat=SuperNapalmCloudPart
  BehavesLike=Smoke
  Spawns=yes
  SpawnFrames=10
  SpawnRadius=10
  SpawnCutoff=15.6
  SpawnTranslucencyCutoff=10.3
  Slowdown=.0025
  ParticleCap=100
  LightSize=21
  ```
- **[SuperNapalmCloudPart]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperNapalmCloudPart]
  Image=NAPALMF
  MaxDC=60
  MaxEC=500
  Damage=20
  Warhead=ArsoFire
  StartFrame=0
  EndStateAI=28
  Translucency=0
  WindEffect=0
  BehavesLike=Gas
  StateAIAdvance=4
  Radius=10
  ```
- **[SuperFlashSpawn]**: `Name=Super Flash`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperFlashSpawn]
  Name=Super Flash
  IsPowered=false
  RechargeTime=1
  Type=LightningStorm
  Action=Custom
  ShowTimer=no
  DisableableFromShell=no
  AIDefendAgainst=no
  EVA.Ready=none
  EVA.Activated=none
  EVA.Detected=none
  Range=0
  LineMultiplier=0
  SW.FireIntoShroud=yes
  SW.CreateRadarEvent=no
  SW.Range=1
  SW.Damage=1
  SW.Warhead=SuperFlashWH
  SW.Deferment=0
  SW.ActivationSound=none
  SW.AITargeting=None
  SW.ShowCameo=false
  Lightning.Duration=300
  Lightning.RadarOutage=300
  Lightning.HitDelay=30
  Lightning.ScatterDelay=30
  Lightning.ScatterCount=1
  Lightning.PrintText=none
  Lightning.Sounds=none
  Lightning.IgnoreLightningRod=yes
  Lightning.DebrisMin=0
  Lightning.DebrisMax=0
  Lightning.CloudHeight=10
  Lightning.BoltExplosion=DUMMY
  Lightning.Clouds=DUMMY
  Lightning.Bolts=DUMMY
  Lightning.Debris=DUMMY
  FlashSidebarTabFrames=0
  Light.Enabled=yes
  Light.Red=0
  Light.Blue=255
  Light.Green=0
  ```
- **Cross-references**:
  - `[ArmorTypes] krukov=flak`
  - `[InfantryTypes] 91=REZNOV`
  - `[InfantryTypes] 92=KRUKOV`
  - `[Warheads] 567=KrukovSwordWH`
  - `[Warheads] 568=KrukovRadBeamWH`
  - `[WeaponTypes] 644=KrukovSwordFrag`
  - `[WeaponTypes] 863=ReznovSniper`
  - `[WeaponTypes] 864=KrukovRadBeam`
  - `[WeaponTypes] 865=KrukovSword`
  - `[WeaponTypes] 893=ReznovSniperE`
  - `[Projectiles] 253=KrukovSwordFragP`
  - `[Projectiles] 320=KrukovSwordP`
  - `[ScavengerTeslaBoltE] Report=KrukovAttack`
  - `[SalamanderFieldWH] Versus.krukov=0%`
  - `[ChaosTouchEffectWH] Versus.krukov=0%`
  - `[ConfuseWH] Versus.krukov=0%`
  - `[ConfuseRifleWH] Versus.krukov=0%`
  - `[SalamanderBeamWH] Versus.krukov=0%`
  - `[ConfusionWH] Versus.krukov=0%`
  - `[SharkSplash] Versus.krukov=0%`
  - `[SharkSplashWave] Versus.krukov=0%`
  - `[SharkSplashWave5] Versus.krukov=0%`
  - `[StormGunWH] Versus.krukov=60%`
  - `[DevourerWH] Versus.krukov=50%`
  - `[HuntressWH] Versus.krukov=50%`
  - `[MegashieldWH] Versus.krukov=0%`
  - `[StunGunWH] Versus.krukov=0%`
  - `[GrinderWH] Versus.krukov=75%`
  - `[GrinderRigWH] Versus.krukov=75%`
  - `[VirusWH] Versus.krukov=120%`
  - `[VirusWHE] Versus.krukov=120%`
  - `[Controller] Versus.krukov=0%`
  - `[ControllerSeizer] Versus.krukov=0%`
  - `[ControllerSpecial] Versus.krukov=0%`
  - `[ControllerBuilding] Versus.krukov=0%`
  - `[FuryWH] Versus.krukov=75%`
  - `[NUKESmall] Versus.krukov=0%`
  - `[EvolverRunWH] Versus.krukov=50%`
  - `[MutateExplosion] Versus.krukov=50%`
  - `[GeneburstWH] Versus.krukov=50%`
  - `[RadBeamWarhead] Versus.krukov=0%`
  - `[RadBeamWarhead] [KrukovRadBeamWH]=`
  - `[EradiationWH] Versus.krukov=0%`
  - `[RadSmallWarhead] Versus.krukov=0%`
  - `[RadBigWarhead] Versus.krukov=0%`
  - `[RadEruptionWarhead] Versus.krukov=0%`
  - `[RadEradicationWH] Versus.krukov=0%`
  - `[RadSite] Versus.krukov=0%`
  - `[MarauderRailgunWH] Versus.krukov=55%`
  - `[WormqueenBoltWH] Versus.krukov=15%`
  - `[DeathBoltWH] Versus.krukov=25%`
  - `[ORCAAPB] Versus.krukov=50%`
  - `[BEAGAP] Versus.krukov=50%`
  - `[FoxBurnAP] Versus.krukov=50%`
  - `[FoxBurnAPE] Versus.krukov=50%`
  - `[Snapshot] Versus.krukov=0%`
  - `[MonolithLaserWH] Versus.krukov=70%`
  - `[MercuryStrikeWH] Versus.krukov=50%`
  - `[IronDragonWarhead] Versus.krukov=50%`
  - `[LionheartWH] Versus.krukov=60%`

#### `artmo.ini` (expandmo99.mix)
- **[ReznovSequence]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovSequence]
  Ready=0,1,1
  Guard=0,1,1
  Prone=200,1,10
  Walk=8,8,8
  FireUp=72,12,12
  Down=360,2,2
  Crawl=200,10,10
  Up=168,2,2
  FireProne=280,12,12
  Idle1=376,25,0,E
  Idle2=401,40,0,S
  Die1=441,40,0
  Die2=491,50,0
  Die3=0,1,1
  Die4=0,1,1
  Die5=0,1,1
  Cheer=376,25,0,E
  Paradrop=531,1,0
  Panic=200,10,10
  ```
- **[KrukovSequence]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSequence]
  Ready=0,1,1
  Guard=0,1,1
  Walk=8,8,8
  FireUp=232,20,20
  SecondaryFire=392,20,20
  Prone=552,1,10
  Down=968,2,2
  Crawl=552,10,10
  Up=952,2,2
  FireProne=792,20,20
  Idle1=984,40,0,S
  Idle2=1024,24,0,E
  Die1=1048,50,0
  Die2=1098,40,0
  Die3=0,1,1
  Die4=0,1,1
  Die5=0,1,1
  Cheer=984,40,0,S
  Paradrop=1138,1,0
  Panic=8,8,8
  ```

#### `soundmo.ini` (expandmo99.mix)
- **[SuperHack]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperHack]
  Sounds=asuperhack
  Limit=1
  Volume=85
  ```
- **[KrukovAttack]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovAttack]
  Sounds=idesat2a
  FShift=12 12
  Volume=72
  VShift=5
  ```
- **[ReznovAttack]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovAttack]
  Sounds=ireznwea
  Priority=critical
  FShift=-5 5
  Range=15
  Volume=90
  ```
- **[SuperSpinWave]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [SuperSpinWave]
  Sounds=iuragwave
  FShift=0 10
  VShift=3
  Volume=70
  Range=16
  Limit=3
  ```
- **[UpgradeEliteKrukov]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [UpgradeEliteKrukov]
  Sounds=gveter2kr
  Control=predelay interrupt
  Delay=400
  Limit=1
  Volume=80
  Priority=high
  ```
- **[UpgradeEliteReznov]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [UpgradeEliteReznov]
  Sounds=gveter2rz
  Control=predelay interrupt
  Delay=400
  Limit=1
  Volume=80
  Priority=high
  ```
- **[KrukovSelect]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovSelect]
  Sounds=$ikruksela $ikrukselb $ikrukselc $ikrukseld $ikruksele $ikrukself $ikrukselg
  Control=random
  Volume=73
  ```
- **[KrukovMove]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovMove]
  Sounds=$ikrukmoa $ikrukmob $ikrukmoc $ikrukmod $ikrukmoe $ikrukmof
  Control=random
  Volume=73
  ```
- **[KrukovAttackCommand]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovAttackCommand]
  Sounds=$ikrukatta $ikrukattb $ikrukattc $ikrukattd $ikrukatte $ikrukattf $ikrukattg
  Control=random
  Volume=73
  ```
- **[KrukovDie]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovDie]
  Sounds=$ikrukdiea $ikrukdieb $ikrukdiec
  Control=random
  Volume=73
  ```
- **[KrukovFear]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [KrukovFear]
  Sounds=$ikrukfea $ikrukfeb $ikrukfec
  Control=random
  Volume=73
  ```
- **[ReznovSelect]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovSelect]
  Sounds=$ireznsela $ireznselb $ireznselc $ireznseld $ireznsele $ireznself $ireznselg
  Control=random
  Volume=70
  ```
- **[ReznovMove]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovMove]
  Sounds=$ireznmoa $ireznmob $ireznmoc $ireznmod $ireznmoe $ireznmof
  Control=random
  Volume=70
  ```
- **[ReznovAttackCommand]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovAttackCommand]
  Sounds=$ireznatta $ireznattb $ireznattc $ireznattd $ireznatte $ireznattf $ireznattg
  Control=random
  Volume=70
  ```
- **[ReznovDie]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovDie]
  Sounds=$irezndiea $irezndieb
  Control=random
  Volume=70
  ```
- **[ReznovFear]**: `Name=`, `Primary=`, `Secondary=`, `Strength=`, `Speed=`, `VoiceSelect=`, `Cameo=`, `Prerequisite=`
  ```ini
  [ReznovFear]
  Sounds=$ireznfea $ireznfeb $ireznfec
  Control=random
  Volume=70
  ```
- **Cross-references**:
  - `[SoundList] 736=KrukovSelect`
  - `[SoundList] 737=KrukovMove`
  - `[SoundList] 738=KrukovAttackCommand`
  - `[SoundList] 739=KrukovDie`
  - `[SoundList] 740=KrukovFear`
  - `[SoundList] 950=ReznovSelect`
  - `[SoundList] 951=ReznovMove`
  - `[SoundList] 952=ReznovAttackCommand`
  - `[SoundList] 953=ReznovFear`
  - `[SoundList] 954=ReznovDie`
  - `[SoundList] 1474=KrukovAttack`
  - `[SoundList] 1547=ReznovAttack`
  - `[SoundList] 2115=UpgradeEliteKrukov`
  - `[SoundList] 2116=UpgradeEliteReznov`

### 1.2 CSF Entries (`REZNOV`, `KRUKOV`, `雷泽诺夫`, `库可夫`, `超级雷泽诺夫`)
- **en_stringtable00** (2 entries):
  - `name:krukov`: "Krukov"
  - `name:reznov`: "Reznov"
- **en_stringtable01** (115 entries):
  - `brief:sarms`: "Moscow is a stone's throw away and soon shall be in our sights, Comrade. One of the last few obstacles that stand between us and our retaking of the capital is Yuri's massive production facility in Stalingrad, as well as another of his Psychic Amplifiers. This particular device most likely exists in case the primary one, built in Moscow shortly after Yuri's invasion, somehow goes down. Although it hasn't reached its full potential, a Chinese task force sent from Kazakhstan to tackle it has unfortunately fallen to its effect. Needless to say, time is not on our side, but hopefully those Chinese will make the right call and join us here once freed. A three-way fight is something we don't need now.\n\nAs they have not gone to the Moon, Reznov and Krukov have volunteered to help. Armed with technologies extracted from China, our surviving forces and the remaining Latin Confederation comrades in Europe have gathered for this final gambit. An offensive from all sides should overwhelm Yuri's forces in the city, and pave the way back home. The main task force on the Moon is preparing for an attack on Moscow from the above, using an untested strategy. If they succeed, they'll have the Psychic Amplifier in the capital destroyed and the city will be ours for retaking. There's no telling when that will be though, so we shouldn't waste time here, lest all our combined efforts go to waste.\n\nObjective 1: Destroy all Nuclear Reactors.\nObjective 2: Hold all three roads until MCVs arrive.\nObjective 3: Destroy all Stalin's Fists and Epsilon War Factories.\nObjective 4: Destroy the Psychic Amplifier.\nObjective 5: Destroy the Epsilon base."
  - `brief:sheart`: "Despite your best efforts to protect the Congress, things might not go as we hoped for at all, my friend. Not only did the negotiation in Singapore fail and the Psychic Amplifier in Chicago was overrun, we have more bad news from Reznov and Krukov! In their pursuit of Yuri, they've learned about a secret weapons facility in Xinjiang, where new tech based on China's research on Volkov and Chitzkoi was being produced. Evidence suggests that this program has been in the works for a while, possibly ever since their scientist, Yunru, managed to capture our cyborgs during the battles in Primorsky Krai. In fact, it seems to be at such a level that they might already be mass-producing new weapons and could have deployed them during the defense of Singapore! Had that be done, you wouldn't have suffered as many losses as you did..\n\nIn the end the Chinese never wanted to sincerely join forces or resources. They still consider us an enemy, and are probably readying themselves to challenge us again by producing weapons close to our borders, while pretending to show willingness to fight against Yuri's army together. And who knows; if we ever defeat him, they could attack us once again before we can stabilize the situation, and declare themselves the leaders of the Comintern. Worst case scenario, we will lose our lands as soon as we regain them to a full-scale invasion force! Now, a strike team will be sent into the region to steal the blueprints. After that, destroy all traces of the research facilities and their prototypes. Burn it all.\n \nObjective 1: Destroy the frontal Chinese Centrifuge.\nObjective 2: Infiltrate the Chinese Atomheart.\nObjective 3: Destroy the other Centrifuges."
  - `brief:sraven`: "Welcome back, Comrade. It seems you have already settled in nicely as one of our overseers in the new glorious Soviet States of America, just as I suggested. Don't get too comfortable just yet, though, as there is a new assignment for you. Before that, though, it should be stated that the investigations carried out by High Command have gone rather poorly. They suspect that the traitor Yuri may have a hand in all of this, so for now your name has been cleared, even if it took all those long months for this issue to be resolved. However, for some reason the traitor's forces have continued to contribute to the Soviet cause in the fights against resistance forces for the past couple of years, and this makes it complicated to truly expose his more heinous actions. It seems he might want our enemies to think he and his PsiCorps are still on our side..\n\nWith the investigations ongoing, combined with maintaining all the territories that we've conquered during the war, it has been extremely difficult to keep track everything in our dominion, including the motherland itself. Even the Premier himself is starting to suspect that our supremacy won't last for very much longer. For the time being, you must focus on your duties. There have been wild rumours of a major uprising brewing in Stalington, apparently instigated by the U.S. Gen. Carville, who remains uncaptured. The local commanders in charge of that theater, Krukov and Reznov, have requested your presence in ascertaining the threat. Pay attention to their requests, investigate and neutralize any enemy resistance you come across.\n\nObjective 1: Follow the objectives given during the mission."
  - `mission:coopcyberabrirep`: "KRUKOV: \"Good job. Let's proceed with the operation.\""
  - `mission:coopcyberacentri`: "REZNOV: \"This structure seems inactive at the moment, but I bet it's related.\""
  - `mission:coopcyberacyb1`: "REZNOV: \"What the hell are those things..\""
  - `mission:coopcyberacyb2`: "KRUKOV: \"If not for the weird conical hats, I'd say that's.. Volkovs?\""
  - `mission:coopcyberacyb3`: "KRUKOV: \"They're coming! Look! These are clearly cyborgs!\""
  - `mission:coopcyberacyb6`: "REZNOV: \"They've been disposed of! Were those faulty prototypes?\""
  - `mission:coopcyberacyborgsee2`: "REZNOV: \"They're not operational yet. There must be a factory nearby.\""
  - `mission:coopcyberainf03`: "They must not find out that Reznov and Krukov were here. Evacuate!"
  - `mission:coopcyberaintro002`: "Reznov and Krukov are investigating PsiCorps activity in China in recent years."
  - `mission:coopcyberalooseherokruk`: "We've lost Krukov - MISSION FAILED"
  - `mission:coopcyberalooseherorezn`: "We've lost Reznov - MISSION FAILED"
  - `mission:coopcyberanewway`: "REZNOV: \"This way is now open! We can escape through there!\""
  - `mission:coopcyberaobj03`: "Objective 3: Get Reznov and Krukov to the Kamaz for evac."
  - `mission:coopcyberateslas01`: "KRUKOV: \"I don't feel like taking a bolt to the face. We must shut it down.\""
  - `mission:coopcyberawin01`: "Reznov and Krukov escaped. We have data on the other facilities' locations."
  - `mission:heartwork04`: "Intel from Reznov and Krukov suggests the Chinese have reused Volkov's data."
  - `mission:heartwork11`: "Our agents managed to steal some Chinese equipment to aid Reznov and Krukov."
  - `mission:heartwork49`: "Reznov has fallen. We'll send reinforcements to recover him from the battlefield."
  - `mission:heartwork50`: "Krukov has fallen. We'll send reinforcements to recover him from the battlefield."
  - `mission:idle26`: "Comrade, two of our bravest soldiers, Reznov and Krukov have arrived to assist you."
  - `mission:idle27`: "REZNOV: \"Good to meet you, Comrade. Let's finish this battle together.\""
  - `mission:idle28`: "KRUKOV: \"Hopefully this is not our first and last battle. Lead us to victory.\""
  - `mission:melt38`: "Reznov and Krukov have arrived to assist you in this operation."
  - `mission:salive:airfield`: "REZNOV: \"Comrade, the Airbase is now under our control.\""
  - `mission:salive:bridgeboom`: "REZNOV: \"A broken bridge will delay them for a while. We must move forward!\""
  - `mission:salive:bridgetext`: "REZNOV: \"We have rigged this bridge. Destroy the dumpster to detonate the charges.\""
  - `mission:salive:bunker`: "KRUKOV: \"Comrade, the bunker is yours.\""
  - `mission:salive:cols`: "You can now control Colonel Reznov and Colonel Krukov."
  - `mission:salive:final1`: "KRUKOV: \"Do not worry about us. We will find our way out and continue to fight Yuri.\""
  - `mission:salive:final2`: "REZNOV: \"You must lead a resistance against his forces and find out what his plans are.\""
  - `mission:salive:final3`: "KRUKOV: \"May we meet again, Comrade.\""
  - `mission:salive:hospital`: "KRUKOV: \"Our team has taken control of this Hospital. It will certainly help us.\""
  - `mission:salive:intro1`: "REZNOV: \"Comrade, we are late.\""
  - `mission:salive:intro2`: "KRUKOV: \"Come with us. We'll explain on the way.\""
  - `mission:salive:ivan`: "KRUKOV: \"Our Crazy Ivan can swim across the waters to sabotage the blockade.\""
  - `mission:salive:liberate1`: "REZNOV: \"More comrades for our cause.\""
  - `mission:salive:liberate2`: "KRUKOV: \"The rebels agreed to support us to avenge their fallen comrades.\""
  - `mission:salive:liberate3`: "REZNOV: \"More comrades have joined our forces.\""
  - `mission:salive:losekrukov`: "Colonel Krukov has died - MISSION FAILED"
  - `mission:salive:losereznov`: "Colonel Reznov has died - MISSION FAILED"
  - `mission:salive:obj1`: "Objective 1: Follow Colonel Reznov and Colonel Krukov and escape from Yuri's clutches."
  - `mission:salive:patrols29`: "REZNOV: \"Do not get the Crazy Ivan killed by the patrols before he clears the blockade.\""
  - `mission:salive:ramb1`: "REZNOV: \"He has resurfaced, Comrade. The traitor Yuri has taken over this city.\""
  - `mission:salive:ramb2`: "KRUKOV: \"He used the rebel forces to weaken our defenses.\""
  - `mission:salive:ramb3`: "REZNOV: \"The reinforcements that came to our aid were already under his control.\""
  - `mission:salive:ramb4`: "KRUKOV: \"His forces have somehow launched simultaneous attacks all over the world.\""
  - `mission:salive:ramb5`: "KRUKOV: \"We must leave the city and plan our next move.\""
  - `mission:salive:reinf1`: "REZNOV: \"Comrades hidden in this building are now supporting our escape.\""
  - `mission:salive:rezc4`: "REZNOV: \"Comrade, I can plant C4 charges on enemy structures to eliminate them.\""
  - `mission:salive:selreveal`: "REZNOV: \"Use the Beacons in the south to move the Kirov. Once you do, it won't stop.\""
  - `mission:salive:sobj1c`: "REZNOV: \"Comrade, I knew you'd find a way to take down their sniper. Impressive!\""
  - `mission:salive:sobj2c`: "KRUKOV: \"Radar is down. Their ability to react to our moves are severely limited.\""
  - `mission:salive:t1`: "REZNOV: \"Not a single casualty. We salute you, Comrade, for saving all our men.\""
  - `mission:salive:t2`: "REZNOV: \"We lost good men, but their sacrifice will not be in vain. Secure the base!\""
  - `mission:salive:t3`: "REZNOV: \"Yuri's brutality is as rumored. We must make do with those who can still fight.\""
  - `mission:salive:te1`: "KRUKOV: \"That was too easy, Comrade. Moving at night has its merits.\""
  - `mission:salive:text1`: "KRUKOV: \"We must eliminate any anti-air emplacements that may threaten your escape.\""
  - `mission:salive:text2`: "KRUKOV: \"We will ensure your safety, Comrade.\""
  - `mission:salive:tm1`: "REZNOV: \"Our forces are still up and kicking. We will be able hold off the enemy here.\""
  - `mission:salive:tm2`: "REZNOV: \"We have suffered many casualites. We will need anyone we can find.\""
  - `mission:salive:yuri`: "WARNING - PsiCorps Troops patrol the area. Reznov and Krukov resist mind control."
  - `mission:scoop10`: "Lt. Col. Reznov has fallen. We'll try to recover him from the battlefield."
  - `mission:scoop11`: "Lt. Col. Krukov has fallen. We'll try to recover him from the battlefield."
  - `mission:scoop12`: "Lt. Col. Reznov and Lt. Col. Krukov will assist you in this operation."
  - `mission:sduo:afterus`: "KRUKOV: \"They're after us.\""
  - `mission:sduo:biotank1`: "REZNOV: \"These cylinders look like what Morales said he's seen in Rio.\""
  - `mission:sduo:biotank2`: "KRUKOV: \"These are all empty. He said they put a female soldier inside.\""
  - `mission:sduo:broomer`: "REZNOV: \"These Brutes are mutated to a whole other level!\""
  - `mission:sduo:careful`: "KRUKOV: \"If we destroy the Cloning Vats, Yuri's troops might chase us down.\""
  - `mission:sduo:careful2`: "REZNOV: \"We should eliminate as many of them as possible before we proceed.\""
  - `mission:sduo:end`: "KRUKOV: \"We're done here. Let us rest somewhere safe and plan for the next step.\""
  - `mission:sduo:infest`: "REZNOV: \"Testing grounds for Yuri's inhuman army! He must have Cloning Vats here.\""
  - `mission:sduo:intro1`: "REZNOV: \"This old Confederation base has been overrun by some dangerous foes.\""
  - `mission:sduo:intro2`: "KRUKOV: \"Yuri's doing. Whatever he has here will not be good news for us.\""
  - `mission:sduo:leaker`: "REZNOV: \"These things.. they're leaking all kinds of toxins.\""
  - `mission:sduo:tr1`: "KRUKOV: \"If we leave these creatures be, Yuri might return to weaponize them.\""
  - `mission:sduo:tr2`: "REZNOV: \"We should get rid of them all. Put them to rest.\""
  - `mission:sduo:tr3`: "KRUKOV: \"Agreed.\""
  - `mission:sduo:trucklost`: "REZNOV: \"Eh, Comrade.. Our supplies and ammunition were in there..\""
  - `mission:sfatal03`: "Once Reznov takes the Psychic Beacon down, we will attack this location."
  - `mission:sfatal15`: "Reznov has been critically wounded. He'll be taken away from the city to recover."
  - `mission:sfatal22`: "MCV has arrived with Krukov. This is our primary strike force for this battle."
  - `mission:sfatal23`: "Krukov has fallen. He must be taken away from the battlefield to recover."
  - `mission:sfatal50b`: "Reznov and Krukov are alive and well, but our cyborgs have been hit by the missiles."
  - `mission:sfatal78`: "Reznov has recovered and managed to return to the battlefield, Comrade."
  - `mission:sfatal79`: "Krukov has recovered and managed to return to the battlefield, Comrade."
  - `mission:shand44`: "Krukov has fallen. Our rescue team will take him to a safe place."
  - `mission:shand45`: "Reznov has fallen. Our rescue team will take him to a safe place."
  - `mission:shand96`: "Krukov has recovered and is awaiting your orders at the Barracks."
  - `mission:shand97`: "Reznov has recovered and is awaiting your orders at the Barracks."
  - `mission:sovend05`: "REZNOV: \"The traitor is dead, but as long as his troops roam free this fight is not over.\""
  - `mission:sovend06`: "KRUKOV: \"My friend, without Yuri at the helm the Epsilon will soon collapse into nothing.\""
  - `mission:sovend07`: "KRUKOV: \"Cheer up for once. Look, the people are celebrating the Liberator's victory!\""
  - `mission:sraven:allycom`: "REZNOV: \"Comrade, this is Reznov of the White House garrison. Good to hear from you.\""
  - `mission:sraven:allycom1`: "REZNOV: \"I've sent some scouts earlier, they have yet to report back. Be on your guard.\""
  - `mission:sraven:comment1`: "REZNOV: \"Their minds submit, their armies succumb, so why do they still resist?\""
  - `mission:sraven:comment2`: "REZNOV: \"As long as we live, the heart of the Red Army shall never be broken!\""
  - `mission:sraven:comment3`: "KRUKOV: \"We must fight and stand strong so you become the heroes of Mother Russia!\""
  - `mission:sraven:comms`: "KRUKOV: \"The Richmond garrison has received our call for backup and will arrive shortly.\""
  - `mission:sraven:commsr`: "KRUKOV: \"Comrade, the forces from the garrison in Richmond have arrived to assist us.\""
  - `mission:sraven:intro0`: "KRUKOV: \"Comrade, this is Colonel Krukov, in charge of the Pentagon base garrison.\""
  - `mission:sraven:intro1`: "KRUKOV: \"The rebels continue to test us, but our hold of America will never waver.\""
  - `mission:sraven:intro2`: "KRUKOV: \"We have control over their main base of operations in the Pentagon.\""
  - `mission:sraven:intro3`: "KRUKOV: \"The leadership of the White House now cower under the Soviet flag.\""
  - `mission:sraven:intro4`: "KRUKOV: \"Few hours ago, our comms went offline, cutting us off from bases in America.\""
  - `mission:sraven:intro5`: "KRUKOV: \"We should investigate before the rebels take advantage of the situation.\""
  - `mission:stalingrad12`: "Our enemies will definitely react to Reznov's and Krukov's presence, hurry."
  - `mission:stalingrad15`: "REZNOV: \"There are two more Nuclear Reactors, deeper in the city.\""
  - `mission:stalingrad16`: "Get Reznov and Krukov to this Kamaz, one of our agents has stolen it."
  - `mission:stalingrad40`: "KRUKOV: \"Our job is done, we're going to Moscow. Take care of the rest, Comrade.\""
  - `post:sheart`: "Chinese aspirations to create an army of cyborgs will be slowed down if not halted completely, to our benefit. With new data acquired from this complex thanks to Reznov and Krukov, we set our eyes on a potential solution to our problem with Yuri."
  - `post:sjugger`: "I am sorry to ruin your recent victory, Comrade, but despite your best efforts we have failed to reach an agreement with the Chinese due to their ridiculous demands. To make matters worse, Reznov and Krukov have found out something worrisome about China."
- **zh_ra2md** (2 entries):
  - `Name:REZNOV`: "雷泽诺夫"
  - `Name:KRUKOV`: "库可夫"
- **zh_stringtable10** (2 entries):
  - `name:krukov`: "库可夫"
  - `name:reznov`: "雷泽诺夫"
- **zh_stringtable11** (115 entries):
  - `brief:sarms`: "同志，莫斯科近在咫尺，并且很快就应该会出现在我们的视线之中。但在我们光复首都的道路上，还存在着最后几个障碍，其中之一就是尤里在斯大林格勒的大规模生产设施，以及他部署的另一座心灵控制增幅器。这个装置很可能是为了防止尤里入侵后不久建立在莫斯科的主心灵控制增幅器突发变故而被部署的。尽管这座增幅器还没有完全启动，但不幸的是，一支从哈萨克斯坦出发并试图摧毁它的中国部队已经受到了增幅器的影响。无需多言，我们的时间有限，但我们只能希望心灵控制增幅器化为废墟后，这些被解放的中国部队会做出正确的决定并与我们并肩作战。在这种危难情况下，统一战线总要好过各自为战。\n\n鉴于雷泽诺夫和库可夫二人没有前往月球，他们两位主动请缨参与了这次行动。我们剩余的部队将会使用之前获得的一些中国科技，并与欧洲残余的拉丁同盟的同志们聚集在一起做好了最后决战的准备。这次全方位的进攻应该足以击溃尤里在城内的部队，并为我们铺平回家的路。月球上的主力部队正准备通过一种未经试验的战术，从天而降进攻莫斯科。若能成功，位于首都的心灵控制增幅器将会被他们摧毁，我们也可以就此夺回首都。不过他们并未告知何时发动进攻，而为了不让我们共同的努力付之东流，我们绝不能在这里浪费时间。\n\n任务目标一： 摧毁所有核子反应炉\n任务目标二： 保护三条道路直至机动建设车到达\n任务目标三： 摧毁所有斯大林之拳和厄普西隆战争工厂\n任务目标四： 摧毁心灵控制增幅器\n任务目标五： 摧毁厄普西隆基地"
  - `brief:sheart`: "尽管你竭尽全力去保护新加坡国会，但我的朋友，事态可能并没有往我们所期望的方向发展。不仅我们在新加坡的谈判失败了，位于芝加哥的心灵控制增幅器也终被摧毁，而雷泽诺夫和库可夫也给我们带来了坏消息：在追捕尤里的过程中，他们追查到了一座位于新疆的秘密武器设施，这座设施正在生产基于中国对沃尔科夫和契特卡伊的研究而诞生的新技术的新式武器，而这些技术并没有在谈判中被公开。有证据表明，该计划已经开展了一段时间，也许早在他们的科学家云茹于滨海边疆区的战斗中成功控制住了我们的半机械英雄时就开始进行了。事实上，他们可能早已达到了大量生产新式武器的程度，而这些新式武器本可以在新加坡防卫战期间被部署并投入使用。如果他们这么做了，在那时你也不会遭受如此惨重的损失。\n\n这些情报表明了两件事：首先，他们压根就没打算推诚不饰地与我们分享他们的先进科技，其次，更糟的是，中国一直以来都把我们视为主要敌人，在假意与我们并肩作战对抗尤里的同时，他们也在准备通过在边境附近生产新武器来挑战我们。而且谁也不知道，如果我们最终能够击败尤里的话，他们是否会趁我们稳定局势之前再次袭击我们，进而登上共产国际的新领袖的宝座呢？最糟糕的情况就是：即使我们收复了领土，也会在第二次巨龙风暴下再次失去它。一支小规模突击部队将被派往这片区域，你要窃取中国的研究。在此之后，再将关于研究设施的一切痕迹以及这些原型机彻底销毁！\n\n任务目标一： 摧毁第一座中国离心机\n任务目标二： 渗透原子核心以定位剩余的离心机\n任务目标三： 摧毁剩余的离心机"
  - `brief:sraven`: "欢迎回来，将军同志。看来你听从了我的建议，已经在荣耀的苏维埃美利坚联邦安顿下来，并成为了那里的长官之一。但即便如此，也不要掉以轻心，因为现在你有一项新的任务。在此之前，还有一个消息：最高指挥部进行的调查陷入了僵局。他们现在认为可能是叛徒尤里操纵着之前发生的一切，因此你的名字暂时从嫌疑名单上被划去，尽管他们花了相当长的一段时间才勉强得出这个结果。而且不知为何，叛徒的部队在这两年来仍然在帮助苏联来对抗反抗势力，这让他的目的更加扑朔迷离。看起来他是想让我们共同的敌人认为：他仍然与苏联是一道的。\n\n由于调查一直在进行着，而我们又要守卫战争期间征服的所有领土，我们很难将我们领土中发生的每一件事都了解清楚，甚至包括我们的祖国俄罗斯。即使是总理也开始怀疑：我们的统治无法维持太久。但目前，你必须专注于你的新任务：有消息称有大批反抗军聚集在斯大林顿附近预谋发动起义，很明显，这是由未被俘虏的美国将军卡维利主导策划的行动。当地的指挥官，库可夫和雷泽诺夫，请求你出面去查清潜在的威胁。你需要留意他们的请求，调查并镇压你遭遇到的任何敌对势力。\n\n任务目标一： 完成任务过程中出现的目标"
  - `mission:coopcyberabrirep`: "库可夫： “干得好， 让我们继续执行任务。”"
  - `mission:coopcyberacentri`: "雷泽诺夫： “这座建筑似乎处于关闭状态， 但是我打赌它肯定和那些半机械人脱不了干系。”"
  - `mission:coopcyberacyb1`: "雷泽诺夫： “那些到底是什么鬼东西...”"
  - `mission:coopcyberacyb2`: "库可夫： “要不是他们有顶圆锥形的帽子， 我可能会说他们很像... 沃尔科夫？”"
  - `mission:coopcyberacyb3`: "库可夫： “他们来了 ！ 看 ！ 这些绝对是货真价实的半机械人 ！”"
  - `mission:coopcyberacyb6`: "雷泽诺夫： “他们被处理掉了 ！ 难道他们是失败的原型机？”"
  - `mission:coopcyberacyborgsee2`: "雷泽诺夫： “他们现在还没有完全武装， 附近一定有个生产设施。”"
  - `mission:coopcyberainf03`: "决不能让他们发现在这里行动的是雷泽诺夫和库可夫。 快撤离 ！"
  - `mission:coopcyberaintro002`: "雷泽诺夫和库可夫仍然在调查心灵军团最近几年在中国的行动痕迹。"
  - `mission:coopcyberalooseherokruk`: "我们失去了库可夫 - 任务失败"
  - `mission:coopcyberalooseherorezn`: "我们失去了雷泽诺夫 - 任务失败"
  - `mission:coopcyberanewway`: "雷泽诺夫： “这条道路现在打通了 ！ 我们可以从这里逃走。”"
  - `mission:coopcyberaobj03`: "任务目标三： 让雷泽诺夫和库可夫进入卡玛兹并撤离"
  - `mission:coopcyberateslas01`: "库可夫： “我可不想让这玩意的电流打到我的脸上， 我们必须关闭磁暴线圈的电源。”"
  - `mission:coopcyberawin01`: "雷泽诺夫和库可夫已经逃出来了， 我们成功获得了其他生产设施位置的信息。"
  - `mission:heartwork04`: "雷泽诺夫和库可夫的情报显示， 中国一直在研究并利用沃尔科夫的信息资料。"
  - `mission:heartwork11`: "我们的特工窃取了一些中国军备来支援雷泽诺夫和库可夫。"
  - `mission:heartwork49`: "雷泽诺夫倒下了， 我们会派人送他离开战场。"
  - `mission:heartwork50`: "库可夫倒下了， 我们会派人送他离开战场。"
  - `mission:idle26`: "同志， 我们军中两位最勇敢的战士， 雷泽诺夫和库可夫已经到达并协助你的行动。"
  - `mission:idle27`: "雷泽诺夫： “很高兴见到你，同志， 让我们共同结束这场战斗吧。”"
  - `mission:idle28`: "库可夫： “希望这不是我们最后一次并肩作战， 带领我们走向胜利吧， 同志 ！”"
  - `mission:melt38`: "雷泽诺夫和库可夫已经到达， 并会在这次战斗中协助你。"
  - `mission:salive:airfield`: "雷泽诺夫： “将军同志， 空军基地现在归我们控制了。”"
  - `mission:salive:bridgeboom`: "雷泽诺夫： “摧毁这座桥梁可以拖住他们一会， 我们得继续行动 ！”"
  - `mission:salive:bridgetext`: "雷泽诺夫： “我们在桥上设下了陷阱， 摧毁垃圾桶以引爆炸弹。”"
  - `mission:salive:bunker`: "库可夫： “将军同志， 碉堡是你的了。”"
  - `mission:salive:cols`: "你现在可以指挥雷泽诺夫上校和库可夫上校了。"
  - `mission:salive:final1`: "库可夫： “不用担心我们， 我们会继续在美国与尤里战斗 ！”"
  - `mission:salive:final2`: "雷泽诺夫： “你需要领导军队来反抗他， 并找出他的计划是什么。”"
  - `mission:salive:final3`: "库可夫： “希望我们能够再见面， 将军同志。”"
  - `mission:salive:intro1`: "雷泽诺夫： “将军同志， 我们来迟了。”"
  - `mission:salive:intro2`: "库可夫： “跟我们一起离开吧， 我们会在路上解释。”"
  - `mission:salive:ivan`: "库可夫： “将军同志， 我们的疯狂伊文可以游到对岸去破坏封锁线。”"
  - `mission:salive:liberate1`: "雷泽诺夫： “更多的同志加入了我们。”"
  - `mission:salive:liberate2`: "库可夫： “美国反抗军同意支援我们， 以此来为他们牺牲的同伴复仇。 你可以按照你的想法来指挥他们。”"
  - `mission:salive:liberate3`: "雷泽诺夫： “更多的同志已经加入了我军部队。”"
  - `mission:salive:losekrukov`: "库可夫上校牺牲了 - 任务失败"
  - `mission:salive:losereznov`: "雷泽诺夫上校牺牲了 - 任务失败"
  - `mission:salive:obj1`: "任务目标一： 跟随雷泽诺夫上校和库可夫上校逃离尤里的追击"
  - `mission:salive:patrols29`: "雷泽诺夫： “同志， 在疯狂伊文肃清封锁线之前， 不要让他被巡逻队消灭。”"
  - `mission:salive:ramb1`: "雷泽诺夫： “将军同志， 叛徒尤里复出了， 他占领了这座城市。”"
  - `mission:salive:ramb2`: "库可夫： “他使用美国反抗军的部队来弱化我们的防御。”"
  - `mission:salive:ramb3`: "雷泽诺夫： “那些来增援我们的部队已经被他控制了。”"
  - `mission:salive:ramb4`: "库可夫： “似乎他的部队同时在世界各地发起了进攻。”"
  - `mission:salive:ramb5`: "库可夫： “我们必须离开城市并决定下一步的行动计划。”"
  - `mission:salive:reinf1`: "雷泽诺夫： “藏在这座建筑物里的同志现在会支援我们逃离。”"
  - `mission:salive:rezc4`: "雷泽诺夫：“将军同志。 我可以用C4炸弹来对付建筑物。”"
  - `mission:salive:selreveal`: "雷泽诺夫： “用南部的信标来控制基洛夫指挥舰。 一旦指挥舰起飞， 就无法停止了。”"
  - `mission:salive:sobj1c`: "雷泽诺夫： “同志， 你真是一流的指挥官 ！ 能够在这种情况下杀死一个狙击手， 这让我很佩服。”"
  - `mission:salive:sobj2c`: "库可夫： “敌军的雷达被摧毁了， 他们无法对我们的行动作出快速反应了。”"
  - `mission:salive:t1`: "雷泽诺夫： “这次危险的追击没有任何同志牺牲？ 向你致敬， 将军同志， 你拯救了我们所有人。”"
  - `mission:salive:t2`: "雷泽诺夫： “我们失去了一些优秀的士兵， 他们的牺牲不能被浪费。 保卫基地 ！”"
  - `mission:salive:t3`: "雷泽诺夫： “尤里正如传闻中的那样残暴， 我们必须与那些仍然可以战斗的人并肩作战。”"
  - `mission:salive:te1`: "库可夫： “这太容易了， 将军同志。 在夜间进攻有它的优势。”"
  - `mission:salive:text1`: "库可夫： “我们必须清除掉所有可能威胁到你逃离的防空设施。”"
  - `mission:salive:text2`: "库可夫： “我们会保护你的安全， 将军同志。”"
  - `mission:salive:tm1`: "雷泽诺夫： “我们的部队仍然在奋战， 应该可以阻挡这里的敌军。”"
  - `mission:salive:tm2`: "雷泽诺夫： “我们已经承受了太多伤亡， 现在需要任何能够找到的帮手。”"
  - `mission:salive:yuri`: "警告 - 有超能力部队在城市内巡逻。 库可夫和雷泽诺夫可以抵抗心灵控制。"
  - `mission:scoop10`: "雷泽诺夫中校倒下了， 我们会试图从战场上将他撤离。"
  - `mission:scoop11`: "库可夫中校倒下了， 我们会试图从战场上将他撤离。"
  - `mission:scoop12`: "雷泽诺夫和库可夫中校会协助你们完成这次行动。"
  - `mission:sduo:afterus`: "库可夫： “他们在追击我们 ！”"
  - `mission:sduo:biotank1`: "雷泽诺夫： “这些罐子看起来就像莫拉莱斯同志在里约见到的一样。”"
  - `mission:sduo:biotank2`: "库可夫： “不过这些是空的， 莫拉莱斯说他们在罐子里装了一名女性士兵。”"
  - `mission:sduo:broomer`: "雷泽诺夫： “这些狂兽人已经突变的不成人样了 ！”"
  - `mission:sduo:careful`: "库可夫： “如果我们摧毁了克隆缸， 尤里的怪物们可能会追击我们。”"
  - `mission:sduo:careful2`: "雷泽诺夫： “那或许我们应该在此之前消灭尽可能多的敌人。”"
  - `mission:sduo:end`: "库可夫： “这里的任务搞定了， 让我们回到安全的地方准备下一步计划吧。”"
  - `mission:sduo:infest`: "雷泽诺夫： “这里是尤里非人类大军的实验中心 ！ 他在这里一定有克隆缸。”"
  - `mission:sduo:intro1`: "雷泽诺夫： “这座曾经属于拉丁同盟的要塞已经被一些危险的敌人摧毁了。”"
  - `mission:sduo:intro2`: "库可夫： “这肯定是尤里干的。 无论他有什么计划， 对我们来说都不是啥好事。”"
  - `mission:sduo:leaker`: "雷泽诺夫： “这些东西... 流的到处都是... 好像还在释放各种毒气... ”"
  - `mission:sduo:tr1`: "库可夫： “如果我们放任这些怪胎不管， 尤里可能会回来并把它们变成武器。”"
  - `mission:sduo:tr2`: "雷泽诺夫： “我们得把它们全部消灭， 也算是让这些实验的受害者们解脱了。”"
  - `mission:sduo:tr3`: "库可夫： “我同意。”"
  - `mission:sduo:trucklost`: "雷泽诺夫：“呃... 老弟啊，咱们的补给和弹药可全都在那里啊...”"
  - `mission:sraven:allycom`: "雷泽诺夫： “将军同志， 这里是驻守白宫的雷泽诺夫上校， 真高兴又能联系上你。”"
  - `mission:sraven:allycom1`: "雷泽诺夫： “我之前已经派出了一些侦察兵， 但他们还没有回复。 同志， 你要当心了。”"
  - `mission:sraven:comment1`: "雷泽诺夫： “他们的意志已经臣服， 他们的军队已经崩解， 那他们为什么仍然在坚持抵抗？”"
  - `mission:sraven:comment2`: "雷泽诺夫： “只要我们还活着， 红军的心脏就无法被摧毁 ！”"
  - `mission:sraven:comment3`: "库可夫： “同志们， 我们必须战斗并保持坚强， 这样我们就能成为俄罗斯母亲的英雄 ！”"
  - `mission:sraven:comms`: "库可夫： “里士满的驻防部队已经回应了我们的请求， 援军很快就会到达。”"
  - `mission:sraven:commsr`: "库可夫： “将军同志， 来自里士满驻防部队的增援已经前来支援你了。”"
  - `mission:sraven:intro0`: "库可夫： “将军同志， 这里是负责五角大楼基地防务的库可夫上校。”"
  - `mission:sraven:intro1`: "库可夫： “反抗军每周都在攻击我们的防线， 但我们对美国的控制并不会动摇。”"
  - `mission:sraven:intro2`: "库可夫： “我们已经控制了美军在五角大楼的主要行动基地。”"
  - `mission:sraven:intro3`: "库可夫： “而白宫现在也在苏联红旗的领导之下。”"
  - `mission:sraven:intro4`: "库可夫： “几小时前， 我们的联络站断线了， 这让我们无法与美国的其他基地联络。”"
  - `mission:sraven:intro5`: "库可夫： “我们需要在反抗军利用这一情况之前作出调查。”"
  - `mission:stalingrad12`: "我们的敌人很快就会注意到雷泽诺夫和库可夫的存在， 尽快行动。"
  - `mission:stalingrad15`: "雷泽诺夫： “我们又找到了两座核子反应炉， 但它们在城市内部。”"
  - `mission:stalingrad16`: "让雷泽诺夫和库可夫进入这辆卡玛兹卡车， 我们的一名特工已经窃取了它。"
  - `mission:stalingrad40`: "库可夫： “搞定了， 现在我们要前往莫斯科。 剩下的交给你了， 同志。”"
  - `post:sheart`: "中国组建半机械人军队的愿望即使没有被完全阻止，也将会被推迟，这正是我们所期望的。多亏了雷泽诺夫和库可夫，我们获取了研究复合基地里的资料，我们得到了一个对抗尤里的可行方法。"
  - `post:sjugger`: "我很抱歉打断你获得胜利的喜悦，同志。尽管你尽了最大努力去保护国会，但由于中国提出的条件过于苛刻，我们最终没能达成一致。雪上加霜的是，雷泽诺夫和库可夫发现了一些令人担忧的东西。"
  - `mission:sovend05`: "雷泽诺夫： “叛徒终于被消灭了， 但只要他的部队还在各地， 这场战争就没有结束。”"
  - `mission:sovend06`: "库可夫： “老兄啊， 尤里一死， 厄普西隆很快就会兵败如山倒了 ！”"
  - `mission:sovend07`: "库可夫： “哪怕就这一次， 好歹高兴点吧。 看吧， 人民正在为祖国解放者的胜利欢呼呢。”"
  - `mission:salive:hospital`: "库可夫： “我们的一些同志设法占领了这座医院， 这绝对会对我们的行动起到很大的帮助的。”"
  - `mission:sfatal03`: "一旦雷泽诺夫摧毁了这座心灵信标， 我们便可以从这里组织部队发起进攻。"
  - `mission:sfatal15`: "雷泽诺夫遭受了重创， 我们会将他撤离并进行治疗。"
  - `mission:sfatal22`: "库可夫也随着机动建设车一起抵达了。 这就是我们在这次行动中的主攻部队。"
  - `mission:sfatal23`: "库可夫遭受了重创， 我们会将他撤离并进行治疗。"
  - `mission:sfatal50b`: "幸存的同志们确认雷泽诺夫和库可夫已经安全了。 但半机械英雄们在轰炸中遭受了重创。"
  - `mission:shand44`: "库可夫倒下了， 我们的救援小队将会带他前往安全的地方。"
  - `mission:shand45`: "雷泽诺夫倒下了， 我们的救援小队将会带他前往安全的地方。"
  - `mission:shand96`: "库可夫已经恢复并在兵营中等候你的调遣。"
  - `mission:shand97`: "雷泽诺夫已经恢复并在兵营中等候你的调遣。"
  - `mission:sfatal78`: "同志， 雷泽诺夫已经恢复并重返战场继续战斗。"
  - `mission:sfatal79`: "同志， 库可夫已经恢复并做好了重返战场的准备。"

### 1.3 Map-by-Map Findings Across All 137 Maps
#### AROADTRIP (`AROADTRIP.MAP`, allied/act1, source: `expandmo97.mix/AROADTRIP.MAP`)
- Basic Name: Allied A1 Mission: Road Trippin' 
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### AGHOST (`AGHOST.MAP`, allied/act2, source: `expandmo97.mix/AGHOST.MAP`)
- Basic Name: Allied A2 Mission: Ghost Hunt 
- **SUPER-prefixed Sections**:
  - `[SuperSeal]`

#### AINSOMNIA (`AINSOMNIA.MAP`, allied/act2, source: `expandmo97.mix/AINSOMNIA.MAP`)
- Basic Name: Allied A2 Mission: Insomnia 
- **SUPER-prefixed Sections**:
  - `[SuperGehennaLauncher]`

#### AWITHER (`AWITHER.MAP`, allied/act2, source: `expandmo97.mix/AWITHER.MAP`)
- Basic Name: Allied A2 Mission: Withershins 
- **SUPER-prefixed Sections**:
  - `[Super]`
  - `[SuperGehennaLauncher]`
  - `[SuperGehennaLauncherX]`
  - `[SuperSeal]`

#### AHAMARTIA (`AHAMARTIA.MAP`, allied/act2, source: `expandmo99.mix/AHAMARTIA.MAP`)
- Basic Name: Allied A2 Mission: Hamartia 
- **SUPER-prefixed Sections**:
  - `[Super]`
  - `[SuperPsiPulse]`
  - `[SuperSeal]`

#### AGRID (`AGRID.MAP`, allied/specops, source: `expandmo97.mix/AGRID.MAP`)
- Basic Name: Allied Special Op: Gridlock 
- **SUPER-prefixed Sections**:
  - `[Super]`

#### ASOMNIA (`ASOMNIA.MAP`, allied/specops, source: `expandmo97.mix/ASOMNIA.MAP`)
- Basic Name: Allied Special Op: Parasomnia 
- **SUPER-prefixed Sections**:
  - `[SuperGehennaLauncher]`
  - `[SuperSpecial]`

#### COOP-A08 (`coop_amonster.map`, allied/coop, source: `MapsMO\Cooperative\coop_amonster.map`)
- Basic Name: Allies: Mad Monster 
- **SUPER-prefixed Sections**:
  - `[SuperSpecial]`

#### SHBD (`SHBD.MAP`, soviet/campaign_act1, source: `expandmo97.mix/SHBD.MAP`)
- Basic Name: Soviet A1 Mission: Happy Birthday (苏联任务03：生日快乐)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SIDLE (`SIDLE.MAP`, soviet/campaign_act1, source: `expandmo97.mix/SIDLE.MAP`)
- Basic Name: Soviet A1 Mission: Idle Gossip (苏联任务07：流言蜚语)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Strength":"500","SelfHealing.Amount":"2"}`
  - `[REZNOV]`: `{"Strength":"500","SelfHealing.Amount":"2"}`
- **Trigger Matches**:
  - `[01000267] [OTHER]/Kreznov` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["630"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000270 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000272 extra=["0","0","0","0"] wp=A
  - `[01000272] [OTHER]/Kreznov 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=MISSION:IDLE26 extra=["0","0","0","0"] wp=A
    - Action: Create Radar Event... (55) p1=0 p2=25 extra=["0","0","0","0"] wp=B
    - Action: Enable Trigger... (53) p1=2 p2=01000274 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000279 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000281 extra=["0","0","0","0"] wp=A
  - `[01000274] [OTHER]/Kreznov 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:IDLE27 extra=["0","0","0","0"] wp=A
    - Action: Create Team... (4) p1=1 p2=01000278 extra=["0","0","0","0"] wp=A
  - `[01000279] [OTHER]/Reznov Fall` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:HEARTWORK49 extra=["0","0","0","0"] wp=A
  - `[01000281] [OTHER]/Krukov Fall` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:HEARTWORK50 extra=["0","0","0","0"] wp=A
  - `[01000283] [WIN]2a.Reznov Talk` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:IDLE28 extra=["0","0","0","0"] wp=A
    - Action: Create Team... (4) p1=1 p2=01000278 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000272` ([OTHER]/Kreznov 2) -> `MISSION:IDLE26`:
    - EN: Comrade, two of our bravest soldiers, Reznov and Krukov have arrived to assist you.
    - ZH: 同志， 我们军中两位最勇敢的战士， 雷泽诺夫和库可夫已经到达并协助你的行动。
  - Trigger `01000274` ([OTHER]/Kreznov 3) -> `MISSION:IDLE27`:
    - EN: REZNOV: "Good to meet you, Comrade. Let's finish this battle together."
    - ZH: 雷泽诺夫： “很高兴见到你，同志， 让我们共同结束这场战斗吧。”
  - Trigger `01000279` ([OTHER]/Reznov Fall) -> `MISSION:HEARTWORK49`:
    - EN: Reznov has fallen. We'll send reinforcements to recover him from the battlefield.
    - ZH: 雷泽诺夫倒下了， 我们会派人送他离开战场。
  - Trigger `01000281` ([OTHER]/Krukov Fall) -> `MISSION:HEARTWORK50`:
    - EN: Krukov has fallen. We'll send reinforcements to recover him from the battlefield.
    - ZH: 库可夫倒下了， 我们会派人送他离开战场。
  - Trigger `01000283` ([WIN]2a.Reznov Talk) -> `MISSION:IDLE28`:
    - EN: KRUKOV: "Hopefully this is not our first and last battle. Lead us to victory."
    - ZH: 库可夫： “希望这不是我们最后一次并肩作战， 带领我们走向胜利吧， 同志 ！”
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000270]`: `{"Max":"5","Full":"yes","Name":"Kreznov","Group":"-1","House":"USSR","Script":"01000179","Whiner":"no","Droppod":"yes","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"Z","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000269","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","TransportWaypoint":"AN","UseTransportOrigin":"yes","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000278]`: `{"Max":"5","Full":"no","Name":"Reznov Talk","Group":"-1","House":"Chinese","Script":"01000276","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000277","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000269]`: `{"0":"1,REZNOV","1":"1,KRUKOV","Name":"Kreznov","Group":"-1"}`
  - `[01000277]`: `{"0":"1,REZNOV","Name":"Just Reznov","Group":"-1"}`

#### SMACHINE (`SMACHINE.MAP`, soviet/campaign_act1, source: `expandmo97.mix/SMACHINE.MAP`)
- Basic Name: Soviet A1 Mission: Unshakeable (苏联任务11：不可撼动)
- **SUPER-prefixed Sections**:
  - `[SuperSeal]`
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SDRAGON (`SDRAGON.MAP`, soviet/campaign_act1, source: `expandmo97.mix/SDRAGON.MAP`)
- Basic Name: Soviet A1 Mission: Dragonstorm (苏联任务12：巨龙风暴（结局）)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SRAVEN (`SRAVEN.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SRAVEN.MAP`)
- Basic Name: Soviet A2 Mission: The Raven (苏联任务13：暗鸦)
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000382` ([Ob2] Timer) -> `mission:sraven:comms`:
    - EN: KRUKOV: "The Richmond garrison has received our call for backup and will arrive shortly."
    - ZH: 库可夫： “里士满的驻防部队已经回应了我们的请求， 援军很快就会到达。”
  - Trigger `01000513` ([Intro]1b. Text1) -> `mission:sraven:intro1`:
    - EN: KRUKOV: "The rebels continue to test us, but our hold of America will never waver."
    - ZH: 库可夫： “反抗军每周都在攻击我们的防线， 但我们对美国的控制并不会动摇。”
  - Trigger `01000515` ([Intro]2. See Pentagon) -> `mission:sraven:intro2`:
    - EN: KRUKOV: "We have control over their main base of operations in the Pentagon."
    - ZH: 库可夫： “我们已经控制了美军在五角大楼的主要行动基地。”
  - Trigger `01000517` ([Intro]3. See White House) -> `mission:sraven:intro3`:
    - EN: KRUKOV: "The leadership of the White House now cower under the Soviet flag."
    - ZH: 库可夫： “而白宫现在也在苏联红旗的领导之下。”
  - Trigger `01000519` ([Intro]4. Note Radar base) -> `mission:sraven:intro4`:
    - EN: KRUKOV: "Few hours ago, our comms went offline, cutting us off from bases in America."
    - ZH: 库可夫： “几小时前， 我们的联络站断线了， 这让我们无法与美国的其他基地联络。”
  - Trigger `01000521` ([Intro]5. Back) -> `mission:sraven:intro5`:
    - EN: KRUKOV: "We should investigate before the rebels take advantage of the situation."
    - ZH: 库可夫： “我们需要在反抗军利用这一情况之前作出调查。”
  - Trigger `01000670` ([Ending] 1. Reinforcements Announce) -> `mission:sraven:commsr`:
    - EN: KRUKOV: "Comrade, the forces from the garrison in Richmond have arrived to assist us."
    - ZH: 库可夫： “将军同志， 来自里士满驻防部队的增援已经前来支援你了。”
  - Trigger `01000736` ([Ob2] Rant 1) -> `mission:sraven:comment1`:
    - EN: REZNOV: "Their minds submit, their armies succumb, so why do they still resist?"
    - ZH: 雷泽诺夫： “他们的意志已经臣服， 他们的军队已经崩解， 那他们为什么仍然在坚持抵抗？”
  - Trigger `01000738` ([Ob2] Rant 2 ) -> `mission:sraven:comment2`:
    - EN: REZNOV: "As long as we live, the heart of the Red Army shall never be broken!"
    - ZH: 雷泽诺夫： “只要我们还活着， 红军的心脏就无法被摧毁 ！”
  - Trigger `01000740` ([Ob2] Rant 3) -> `mission:sraven:comment3`:
    - EN: KRUKOV: "We must fight and stand strong so you become the heroes of Mother Russia!"
    - ZH: 库可夫： “同志们， 我们必须战斗并保持坚强， 这样我们就能成为俄罗斯母亲的英雄 ！”
  - Trigger `01000744` ([ALLY] USSR comments) -> `mission:sraven:allycom`:
    - EN: REZNOV: "Comrade, this is Reznov of the White House garrison. Good to hear from you."
    - ZH: 雷泽诺夫： “将军同志， 这里是驻守白宫的雷泽诺夫上校， 真高兴又能联系上你。”
  - Trigger `01000753` ([ALLY] USSR comments 2) -> `mission:sraven:allycom1`:
    - EN: REZNOV: "I've sent some scouts earlier, they have yet to report back. Be on your guard."
    - ZH: 雷泽诺夫： “我之前已经派出了一些侦察兵， 但他们还没有回复。 同志， 你要当心了。”
  - Trigger `01000755` ([Intro]1a. Text0) -> `mission:sraven:intro0`:
    - EN: KRUKOV: "Comrade, this is Colonel Krukov, in charge of the Pentagon base garrison."
    - ZH: 库可夫： “将军同志， 这里是负责五角大楼基地防务的库可夫上校。”

#### SAWAKE (`SAWAKE.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SAWAKE.MAP`)
- Basic Name: Soviet A2 Mission: Awake and Alive (苏联任务14：复苏)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Sight":"10","Strength":"700","SelfHealing.Amount":"2"}`
  - `[KrukovRadBeamWH]`: `{"AffectsAllies":"no"}`
  - `[REZNOV]`: `{"Sight":"10","Strength":"700","SelfHealing.Amount":"2"}`
- **Trigger Matches**:
  - `[01000389] [LOSE] Lose Colonel Reznov` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losereznov extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000385 extra=["0","0","0","0"] wp=A
  - `[01000391] [LOSE] Lose Colonel Krukov` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losekrukov extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000385 extra=["0","0","0","0"] wp=A
  - `[01000954] [Other] Kreznov Hospital` (house=PlayerEscort, disabled=false)
    - Event: Building exists... (32) params=["93"]
    - Action: Change House... (14) p1=0 p2=14 extra=["0","0","0","0"] wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000954 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000956 extra=["0","0","0","0"] wp=A
  - `[01000956] [Other] Kreznov Hospital no` (house=PlayerEscort, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["93"]
    - Action: Change House... (14) p1=0 p2=12 extra=["0","0","0","0"] wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000956 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000954 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000034` ([Intro] 3. Text1) -> `mission:salive:intro1`:
    - EN: REZNOV: "Comrade, we are late."
    - ZH: 雷泽诺夫： “将军同志， 我们来迟了。”
  - Trigger `01000043` ([Intro] 4. Text2) -> `mission:salive:intro2`:
    - EN: KRUKOV: "Come with us. We'll explain on the way."
    - ZH: 库可夫： “跟我们一起离开吧， 我们会在路上解释。”
  - Trigger `01000253` ([Ob1] Bridge Boom! Initiate) -> `mission:salive:bridgeboom`:
    - EN: REZNOV: "A broken bridge will delay them for a while. We must move forward!"
    - ZH: 雷泽诺夫： “摧毁这座桥梁可以拖住他们一会， 我们得继续行动 ！”
  - Trigger `01000255` ([Ob1] Objective) -> `mission:salive:obj1`:
    - EN: Objective 1: Follow Colonel Reznov and Colonel Krukov and escape from Yuri's clutches.
    - ZH: 任务目标一： 跟随雷泽诺夫上校和库可夫上校逃离尤里的追击
  - Trigger `01000257` ([Ob1] Objective Repeat) -> `mission:salive:obj1`:
    - EN: Objective 1: Follow Colonel Reznov and Colonel Krukov and escape from Yuri's clutches.
    - ZH: 任务目标一： 跟随雷泽诺夫上校和库可夫上校逃离尤里的追击
  - Trigger `01000273` ([Ob1] Bridge Boom! Text) -> `mission:salive:bridgetext`:
    - EN: REZNOV: "We have rigged this bridge. Destroy the dumpster to detonate the charges."
    - ZH: 雷泽诺夫： “我们在桥上设下了陷阱， 摧毁垃圾桶以引爆炸弹。”
  - Trigger `01000295` ([Ob1] Ivan appear) -> `mission:salive:ivan`:
    - EN: KRUKOV: "Our Crazy Ivan can swim across the waters to sabotage the blockade."
    - ZH: 库可夫： “将军同志， 我们的疯狂伊文可以游到对岸去破坏封锁线。”
  - Trigger `01000321` ([Ob1] Player Reinf) -> `mission:salive:reinf1`:
    - EN: REZNOV: "Comrades hidden in this building are now supporting our escape."
    - ZH: 雷泽诺夫： “藏在这座建筑物里的同志现在会支援我们逃离。”
  - Trigger `01000329` ([Ob1] Bunker Get) -> `mission:salive:bunker`:
    - EN: KRUKOV: "Comrade, the bunker is yours."
    - ZH: 库可夫： “将军同志， 碉堡是你的了。”
  - Trigger `01000337` ([HINT] Virus Bonus Complete) -> `mission:salive:sobj1c`:
    - EN: REZNOV: "Comrade, I knew you'd find a way to take down their sniper. Impressive!"
    - ZH: 雷泽诺夫： “同志， 你真是一流的指挥官 ！ 能够在这种情况下杀死一个狙击手， 这让我很佩服。”
  - Trigger `01000351` ([Ob1] 29 Patrols Inform) -> `mission:salive:patrols29`:
    - EN: REZNOV: "Do not get the Crazy Ivan killed by the patrols before he clears the blockade."
    - ZH: 雷泽诺夫： “同志， 在疯狂伊文肃清封锁线之前， 不要让他被巡逻队消灭。”
  - Trigger `01000389` ([LOSE] Lose Colonel Reznov) -> `mission:salive:losereznov`:
    - EN: Colonel Reznov has died - MISSION FAILED
    - ZH: 雷泽诺夫上校牺牲了 - 任务失败
  - Trigger `01000391` ([LOSE] Lose Colonel Krukov) -> `mission:salive:losekrukov`:
    - EN: Colonel Krukov has died - MISSION FAILED
    - ZH: 库可夫上校牺牲了 - 任务失败
  - Trigger `01000410` ([Easy-Medium] Hospital Freebie) -> `mission:salive:hospital`:
    - EN: KRUKOV: "Our team has taken control of this Hospital. It will certainly help us."
    - ZH: 库可夫： “我们的一些同志设法占领了这座医院， 这绝对会对我们的行动起到很大的帮助的。”
  - Trigger `01000412` ([Transition1-2] 1. Airfield) -> `mission:salive:airfield`:
    - EN: REZNOV: "Comrade, the Airbase is now under our control."
    - ZH: 雷泽诺夫： “将军同志， 空军基地现在归我们控制了。”
  - Trigger `01000416` ([Prisoners] Prisoners 1b) -> `mission:salive:liberate1`:
    - EN: REZNOV: "More comrades for our cause."
    - ZH: 雷泽诺夫： “更多的同志加入了我们。”
  - Trigger `01000423` ([Transition1-2] 3. Text1) -> `mission:salive:text1`:
    - EN: KRUKOV: "We must eliminate any anti-air emplacements that may threaten your escape."
    - ZH: 库可夫： “我们必须清除掉所有可能威胁到你逃离的防空设施。”
  - Trigger `01000442` ([Prisoners] Prisoners 2b) -> `mission:salive:liberate2`:
    - EN: KRUKOV: "The rebels agreed to support us to avenge their fallen comrades."
    - ZH: 库可夫： “美国反抗军同意支援我们， 以此来为他们牺牲的同伴复仇。 你可以按照你的想法来指挥他们。”
  - Trigger `01000594` ([Ob2-KIROV] Selection Reveal) -> `mission:salive:selreveal`:
    - EN: REZNOV: "Use the Beacons in the south to move the Kirov. Once you do, it won't stop."
    - ZH: 雷泽诺夫： “用南部的信标来控制基洛夫指挥舰。 一旦指挥舰起飞， 就无法停止了。”
  - Trigger `01000692` ([Transition1-2] 5. Text2) -> `mission:salive:text2`:
    - EN: KRUKOV: "We will ensure your safety, Comrade."
    - ZH: 库可夫： “我们会保护你的安全， 将军同志。”
  - Trigger `01000694` ([BONUS] Do not lose any troops in the first objective H only) -> `mission:salive:t1`:
    - EN: REZNOV: "Not a single casualty. We salute you, Comrade, for saving all our men."
    - ZH: 雷泽诺夫： “这次危险的追击没有任何同志牺牲？ 向你致敬， 将军同志， 你拯救了我们所有人。”
  - Trigger `01000696` ([BONUS] Do not lose more than 6 troops in the first objective H only) -> `mission:salive:t2`:
    - EN: REZNOV: "We lost good men, but their sacrifice will not be in vain. Secure the base!"
    - ZH: 雷泽诺夫： “我们失去了一些优秀的士兵， 他们的牺牲不能被浪费。 保卫基地 ！”
  - Trigger `01000698` ([BONUS] Lost more than 6 troops in the first objective H only) -> `mission:salive:t3`:
    - EN: REZNOV: "Yuri's brutality is as rumored. We must make do with those who can still fight."
    - ZH: 雷泽诺夫： “尤里正如传闻中的那样残暴， 我们必须与那些仍然可以战斗的人并肩作战。”
  - Trigger `01000700` ([BONUS] Lost more than 6 troops in the first objective M only) -> `mission:salive:tm2`:
    - EN: REZNOV: "We have suffered many casualites. We will need anyone we can find."
    - ZH: 雷泽诺夫： “我们已经承受了太多伤亡， 现在需要任何能够找到的帮手。”
  - Trigger `01000702` ([BONUS] Do not lose more than 6 troops in the first objective M only) -> `mission:salive:tm1`:
    - EN: REZNOV: "Our forces are still up and kicking. We will be able hold off the enemy here."
    - ZH: 雷泽诺夫： “我们的部队仍然在奋战， 应该可以阻挡这里的敌军。”
  - Trigger `01000704` ([BONUS] No serious evaluation for ya - too EASY ) -> `mission:salive:te1`:
    - EN: KRUKOV: "That was too easy, Comrade. Moving at night has its merits."
    - ZH: 库可夫： “这太容易了， 将军同志。 在夜间进攻有它的优势。”
  - Trigger `01000712` ([HINT] Radar Complete) -> `mission:salive:sobj2c`:
    - EN: KRUKOV: "Radar is down. Their ability to react to our moves are severely limited."
    - ZH: 库可夫： “敌军的雷达被摧毁了， 他们无法对我们的行动作出快速反应了。”
  - Trigger `01000724` ([Ob2] Rezhov's C4) -> `mission:salive:rezc4`:
    - EN: REZNOV: "Comrade, I can plant C4 charges on enemy structures to eliminate them."
    - ZH: 雷泽诺夫：“将军同志。 我可以用C4炸弹来对付建筑物。”
  - Trigger `01000736` ([Transition1-2] 4c. Get Colonels Text) -> `mission:salive:cols`:
    - EN: You can now control Colonel Reznov and Colonel Krukov.
    - ZH: 你现在可以指挥雷泽诺夫上校和库可夫上校了。
  - Trigger `01000757` ([Prisoners] Prisoners 3b) -> `mission:salive:liberate3`:
    - EN: REZNOV: "More comrades have joined our forces."
    - ZH: 雷泽诺夫： “更多的同志已经加入了我军部队。”
  - Trigger `01000791` ([Ob2] Warning - PsiCorps Troops) -> `mission:salive:yuri`:
    - EN: WARNING - PsiCorps Troops patrol the area. Reznov and Krukov resist mind control.
    - ZH: 警告 - 有超能力部队在城市内巡逻。 库可夫和雷泽诺夫可以抵抗心灵控制。
  - Trigger `01000793` ([Ob1] Ramble 1) -> `mission:salive:ramb1`:
    - EN: REZNOV: "He has resurfaced, Comrade. The traitor Yuri has taken over this city."
    - ZH: 雷泽诺夫： “将军同志， 叛徒尤里复出了， 他占领了这座城市。”
  - Trigger `01000795` ([Ob1] Ramble 2) -> `mission:salive:ramb2`:
    - EN: KRUKOV: "He used the rebel forces to weaken our defenses."
    - ZH: 库可夫： “他使用美国反抗军的部队来弱化我们的防御。”
  - Trigger `01000797` ([Ob1] Ramble 3) -> `mission:salive:ramb3`:
    - EN: REZNOV: "The reinforcements that came to our aid were already under his control."
    - ZH: 雷泽诺夫： “那些来增援我们的部队已经被他控制了。”
  - Trigger `01000799` ([Ob1] Ramble 4) -> `mission:salive:ramb4`:
    - EN: KRUKOV: "His forces have somehow launched simultaneous attacks all over the world."
    - ZH: 库可夫： “似乎他的部队同时在世界各地发起了进攻。”
  - Trigger `01000801` ([Ob1] Ramble 5) -> `mission:salive:ramb5`:
    - EN: KRUKOV: "We must leave the city and plan our next move."
    - ZH: 库可夫： “我们必须离开城市并决定下一步的行动计划。”
  - Trigger `01000833` ([Ending] 2. Final Chase) -> `mission:salive:final1`:
    - EN: KRUKOV: "Do not worry about us. We will find our way out and continue to fight Yuri."
    - ZH: 库可夫： “不用担心我们， 我们会继续在美国与尤里战斗 ！”
  - Trigger `01000837` ([Ending] 3. Switch again to Kirov) -> `mission:salive:final3`:
    - EN: KRUKOV: "May we meet again, Comrade."
    - ZH: 库可夫： “希望我们能够再见面， 将军同志。”
  - Trigger `01000861` ([Ending] 2c. Final Chase Raven) -> `mission:salive:final2`:
    - EN: REZNOV: "You must lead a resistance against his forces and find out what his plans are."
    - ZH: 雷泽诺夫： “你需要领导军队来反抗他， 并找出他的计划是什么。”
  - Trigger `01000894` ([Ob2-KIROV] Selection Text Repeat) -> `mission:salive:selreveal`:
    - EN: REZNOV: "Use the Beacons in the south to move the Kirov. Once you do, it won't stop."
    - ZH: 雷泽诺夫： “用南部的信标来控制基洛夫指挥舰。 一旦指挥舰起飞， 就无法停止了。”
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000166]`: `{"Max":"5","Full":"no","Name":"Reznov 8","Group":"-1","House":"USSR1","Script":"01000020","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"G","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000176]`: `{"Max":"5","Full":"no","Name":"Reznov 9","Group":"-1","House":"USSR1","Script":"01000027","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"I","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000189]`: `{"Max":"5","Full":"no","Name":"Reznov 27","Group":"-1","House":"USSR1","Script":"01000182","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"J","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000190]`: `{"Max":"5","Full":"no","Name":"Reznov 34","Group":"-1","House":"USSR1","Script":"01000191","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AB","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000192]`: `{"Max":"5","Full":"no","Name":"Reznov 70","Group":"-1","House":"USSR1","Script":"01000324","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AB","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000193]`: `{"Max":"5","Full":"no","Name":"Reznov 29","Group":"-1","House":"USSR1","Script":"01000184","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AC","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000194]`: `{"Max":"5","Full":"no","Name":"Reznov 30","Group":"-1","House":"USSR1","Script":"01000185","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AD","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000195]`: `{"Max":"5","Tag":"01000427","Full":"no","Name":"Reznov 32","Group":"-1","House":"USSR1","Script":"01000187","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AE","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000821]`: `{"Max":"5","Full":"no","Name":"Col Reznov Final Route","Group":"-1","House":"USSR1","Script":"01000819","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"JI","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000822]`: `{"Max":"5","Full":"no","Name":"Col Krukov Final Route","Group":"-1","House":"USSR1","Script":"01000819","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"IQ","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000171","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000928]`: `{"Max":"5","Full":"no","Name":"Reznov Convert","Group":"-1","House":"USSR1","Script":"01000927","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AG","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000026","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"yes","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"yes"}`
  - `[01000026]`: `{"0":"1,REZNOV","Name":"Reznov","Group":"-1"}`
  - `[01000171]`: `{"0":"1,KRUKOV","Name":"Colonel Krukov","Group":"-1"}`

#### SEXIST (`SEXIST.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SEXIST.MAP`)
- Basic Name: Soviet A2 Mission: Exist to Exit (苏联任务15：逃出生天)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SJUGGER (`SJUGGER.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SJUGGER.MAP`)
- Basic Name: Soviet A2 Mission: Juggernaut (苏联任务17：主宰)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SHEART (`SHEART.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SHEART.MAP`)
- Basic Name: Soviet A2 Mission: Heartwork (苏联任务18：心血结晶)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Strength":"540","SelfHealing.Amount":"2"}`
  - `[REZNOV]`: `{"Strength":"540","SelfHealing.Amount":"2"}`
- **Trigger Matches**:
  - `[01000548] [Other]/Reznov Falls` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:HEARTWORK49 extra=["0","0","0","0"] wp=A
  - `[01000550] [Other]/Krukov Falls` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:HEARTWORK50 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000011` ([Start]Convoy 01) -> `MISSION:heartwork04`:
    - EN: Intel from Reznov and Krukov suggests the Chinese have reused Volkov's data.
    - ZH: 雷泽诺夫和库可夫的情报显示， 中国一直在研究并利用沃尔科夫的信息资料。
  - Trigger `01000045` ([Start]Reinforcements arrive) -> `MISSION:heartwork11`:
    - EN: Our agents managed to steal some Chinese equipment to aid Reznov and Krukov.
    - ZH: 我们的特工窃取了一些中国军备来支援雷泽诺夫和库可夫。
  - Trigger `01000548` ([Other]/Reznov Falls) -> `MISSION:HEARTWORK49`:
    - EN: Reznov has fallen. We'll send reinforcements to recover him from the battlefield.
    - ZH: 雷泽诺夫倒下了， 我们会派人送他离开战场。
  - Trigger `01000550` ([Other]/Krukov Falls) -> `MISSION:HEARTWORK50`:
    - EN: Krukov has fallen. We'll send reinforcements to recover him from the battlefield.
    - ZH: 库可夫倒下了， 我们会派人送他离开战场。
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000560]`: `{"Max":"5","Full":"no","Name":"Reznov","Group":"-1","House":"USSR","Script":"01000556","Whiner":"yes","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"FO","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000558","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000561]`: `{"Max":"5","Full":"no","Name":"Krukov","Group":"-1","House":"USSR","Script":"01000557","Whiner":"yes","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"FQ","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000559","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000558]`: `{"0":"1,REZNOV","Name":"Reznov","Group":"-1"}`
  - `[01000559]`: `{"0":"1,KRUKOV","Name":"Krukov","Group":"-1"}`
  - `[01000556]`: `{"0":"3,171","Name":"Reznov"}`
  - `[01000557]`: `{"0":"3,173","Name":"Krukov"}`

#### SRED (`SRED.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SRED.MAP`)
- Basic Name: Soviet A2 Mission: Power Hunger (苏联任务19：力量嗜欲)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### STHREAD (`STHREAD.MAP`, soviet/campaign_act2, source: `expandmo97.mix/STHREAD.MAP`)
- Basic Name: Soviet A2 Mission: Thread of Dread (苏联任务20：惧之路)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SMELT (`SMELT.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SMELT.MAP`)
- Basic Name: Soviet A2 Mission: Meltdown (苏联任务21：熔毁)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Sight":"10","Strength":"700","SelfHealing.Amount":"2"}`
  - `[REZNOV]`: `{"Sight":"10","Strength":"700","SelfHealing.Amount":"2"}`
- **Trigger Matches**:
  - `[01000167] [TEAM]/Reznov and Krukov MH` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["620"]
    - Action: Create Radar Event... (55) p1=0 p2=5 extra=["0","0","0","0"] wp=M
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=MISSION:MELT38 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000170 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000171 extra=["0","0","0","0"] wp=A
  - `[01000171] [TEAM]/Reznov and Krukov 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Play sound effect... (19) p1=7 p2=ReznovSelect extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000173 extra=["0","0","0","0"] wp=A
  - `[01000173] [TEAM]/Reznov and Krukov 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Play sound effect... (19) p1=7 p2=KrukovSelect extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000175 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000177 extra=["0","0","0","0"] wp=A
  - `[01000175] [OTHER]/Reznov Falls` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:HEARTWORK49 extra=["0","0","0","0"] wp=A
  - `[01000177] [OTHER]/Krukov Falls` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:HEARTWORK50 extra=["0","0","0","0"] wp=A
  - `[01000179] [TEAM]/Reznov and Krukov E` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["420"]
    - Action: Create Radar Event... (55) p1=0 p2=5 extra=["0","0","0","0"] wp=M
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=MISSION:MELT38 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000170 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000171 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000167` ([TEAM]/Reznov and Krukov MH) -> `MISSION:MELT38`:
    - EN: Reznov and Krukov have arrived to assist you in this operation.
    - ZH: 雷泽诺夫和库可夫已经到达， 并会在这次战斗中协助你。
  - Trigger `01000175` ([OTHER]/Reznov Falls) -> `MISSION:HEARTWORK49`:
    - EN: Reznov has fallen. We'll send reinforcements to recover him from the battlefield.
    - ZH: 雷泽诺夫倒下了， 我们会派人送他离开战场。
  - Trigger `01000177` ([OTHER]/Krukov Falls) -> `MISSION:HEARTWORK50`:
    - EN: Krukov has fallen. We'll send reinforcements to recover him from the battlefield.
    - ZH: 库可夫倒下了， 我们会派人送他离开战场。
  - Trigger `01000179` ([TEAM]/Reznov and Krukov E) -> `MISSION:MELT38`:
    - EN: Reznov and Krukov have arrived to assist you in this operation.
    - ZH: 雷泽诺夫和库可夫已经到达， 并会在这次战斗中协助你。
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000170]`: `{"Max":"5","Full":"yes","Name":"Reznov and Krukov","Group":"-1","House":"USSR","Script":"01000073","Whiner":"no","Droppod":"yes","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"BU","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000169","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","TransportWaypoint":"BT","UseTransportOrigin":"yes","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000169]`: `{"0":"1,REZNOV","1":"1,KRUKOV","Name":"Reznov and Krukov","Group":"-1"}`

#### SFATAL (`SFATAL.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SFATAL.MAP`)
- Basic Name: Soviet A2 Mission: Fatal Impact (苏联任务23：致命冲击)
- **Map-Local INI Overrides**:
  - `[AudioVisual]`: `{"OnFire":"NOANIM,NOANIM,NOANIM","StormSound":"Dummy","LightningSounds":"Dummy","FirestormAirAnim":"DURASMOKE","AmbientChangeRate":"0.01","AmbientChangeStep":"1","FirestormIdleAnim":"NOANIM","FirestormActiveAnim":"NOANIM","FirestormGroundAnim":"NOANIM","AirstrikeAttackVoice":"ReznovAttackCommand"}`
  - `[DREZNOV]`: `{"Pip":"red","Cost":"1500","Name":"Dummy Reznov","Size":"1","Armor":"special","Image":"REZNOV","Sight":"9","Speed":"6","Points":"100","UIName":"Name:REZNOV","IFVMode":"15","Primary":"ReznovSniper","Sensors":"yes","Soylent":"750","Category":"VIP","DieSound":"ReznovDie","Strength":"360","Assaulter":"yes","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"TanyaC4","TechLevel":"11","VoiceMove":"ReznovMove","CrushSound":"InfantrySquish","UseOwnName":"false","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"ReznovAttackCommand","VoiceSelect":"ReznovSelect","ElitePrimary":"ReznovSniper","MovementZone":"Infantry","PhysicalSize":"1","SensorsSight":"9","CanBeReversed":"no","ImmuneToVeins":"yes","TiberiumProof":"yes","VoiceFeedback":"ReznovFear","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"TanyaC4","Insignia.Elite":"HEROSTAR","Insignia.Rookie":"HEROSTCR","ImmuneToPsionics":"yes","Insignia.Veteran":"HEROSTBR","LeadershipRating":"99","VeteranAbilities":"STRONGER","Promote.EliteSound":"UpgradeEliteReznov","SpecialThreatValue":"1","OpenTransportWeapon":"0","Promote.VeteranSound":"UpgradeVeteranHero","IsSelectableCombatant":"yes","ImmuneToPsionicWeapons":"no","PixelSelectionBracketDelta":"-5"}`
  - `[InfantryTypes]`: `{"6998":"SVOLKOV","6999":"DREZNOV","XH1":"XREZNOV","XH2":"XKRUKOV","EAST1":"EAST1","EAST2":"EAST2","ENTRT":"INTRUDERX","EASTX1":"EASTX1","EASTX2":"EASTX2","EASTX3":"EASTX3"}`
  - `[InvisibleKrukov]`: `{"Image":"none","Inviso":"yes","SubjectToWalls":"no","SubjectToCliffs":"yes","IgnoresFirestorm":"yes","SubjectToElevation":"yes"}`
  - `[KRUKOV]`: `{"Strength":"1200","IgnoresFirestorm":"yes","SelfHealing.Amount":"3"}`
  - `[KrukovFragX1]`: `{"ROF":"30","Ammo":"1","Range":"8.5","Speed":"100","Bright":"no","Damage":"300","Report":"KrukovAttack","IsLaser":"yes","Warhead":"KrukovRadBeamWH","RadLevel":"100","IsBigLaser":"false","Projectile":"KrukovbounceP2","MinimumRange":"1.5","LaserDuration":"17","LaserInnerColor":"255,100,0","LaserOuterColor":"255,100,0","LaserOuterSpread":"255,100,0"}`
  - `[KrukovFragX2]`: `{"ROF":"30","Ammo":"1","Range":"8.5","Speed":"100","Bright":"no","Damage":"225","Report":"KrukovAttack","IsLaser":"yes","Warhead":"KrukovRadBeamWH","RadLevel":"100","IsBigLaser":"false","Projectile":"InvisibleMedium","MinimumRange":"1.5","LaserDuration":"10","LaserInnerColor":"255,100,0","LaserOuterColor":"255,100,0","LaserOuterSpread":"255,100,0"}`
  - `[KrukovRadBeam]`: `{"Damage":"225","Projectile":"InvisibleKrukov"}`
  - `[KrukovRadBeamWH]`: `{"Versus.trap":"100%","Versus.deso.PassiveAcquire":"no","Versus.erad.PassiveAcquire":"no"}`
  - `[KrukovRadBeamX]`: `{"ROF":"30","Ammo":"1","Range":"8.5","Speed":"100","Bright":"no","Damage":"450","Report":"KrukovAttack","IsLaser":"yes","Warhead":"KrukovRadBeamWH","RadLevel":"100","IsBigLaser":"false","Projectile":"KrukovbounceP1","MinimumRange":"0.5","LaserDuration":"25","LaserInnerColor":"255,100,0","LaserOuterColor":"255,100,0","LaserOuterSpread":"255,100,0"}`
  - `[KrukovSwordFragX]`: `{"ROF":"30","Range":"5","Speed":"25","Bright":"no","Damage":"40","Warhead":"ApocalypseWHX","Projectile":"KrukovSwordFragP"}`
  - `[KrukovSwordPX]`: `{"AA":"no","AG":"yes","ROT":"100","Image":"FAKEP","Ranged":"no","Shadow":"no","Cluster":"3","Airburst":"yes","Dropping":"yes","Proximity":"no","Acceleration":"100","AroundTarget":"yes","AirburstSpread":"2","AirburstWeapon":"KrukovSwordFragX","SubjectToWalls":"no","SubjectToCliffs":"yes","CourseLockDuration":"1","DetonationAltitude":"50000","SubjectToElevation":"yes"}`
  - `[KrukovSwordX]`: `{"ROF":"30","Ammo":"0","Range":"9.5","Speed":"1","Damage":"1","Warhead":"Special2","Projectile":"KrukovSwordPX","MinimumRange":"0.5","FireInTransport":"no","FireWhileMoving":"no","ProjectileRange":"6"}`
  - `[KrukovbounceP1]`: `{"Image":"none","Inviso":"yes","ShrapnelCount":"3","ShrapnelWeapon":"KrukovFragX1","SubjectToWalls":"no","SubjectToCliffs":"yes","SubjectToElevation":"yes"}`
  - `[KrukovbounceP2]`: `{"Image":"none","Inviso":"yes","ShrapnelCount":"2","ShrapnelWeapon":"KrukovFragX2","SubjectToWalls":"no","SubjectToCliffs":"yes","SubjectToElevation":"yes"}`
  - `[Maverick3]`: `{"ROF":"125","Range":"1.5","Speed":"80","Bright":"yes","Damage":"1000","Report":"AirRaidSiren","Warhead":"DemobombWH","FireOnce":"yes","OmniFire":"yes","Projectile":"ReznovBombP","CellRangefinding":"yes"}`
  - `[Maverick3E]`: `{"ROF":"125","Range":"1.5","Speed":"80","Bright":"yes","Damage":"1000","Report":"AirRaidSiren","Warhead":"DemobombWH","FireOnce":"yes","OmniFire":"yes","Projectile":"ReznovBombP","CellRangefinding":"yes"}`
  - `[Parasite]`: `{"Versus.tany":"0%","Versus.krukov":"0%"}`
  - `[REZNOV]`: `{"Strength":"1200","IgnoresFirestorm":"yes","SelfHealing.Amount":"3"}`
  - `[RegenHealWH]`: `{"Versus.tany":"-300%","Versus.c_hero":"-300%","Versus.krukov":"-300%"}`
  - `[ReznovBombP]`: `{"Arm":"100","ROT":"1","Image":"GROCKET","Ranged":"yes","Shadow":"no","Cluster":"1","Proximity":"yes","Acceleration":"80","IgnoresFirestorm":"no","DetonationAltitude":"50000"}`
  - `[ReznovSniperX]`: `{"ROF":"15","Burst":"1","Range":"15","Speed":"100","Damage":"250","Report":"RashidiAttack","Warhead":"ReznovXWH","RadLevel":"200","Projectile":"CannonAbrams","FireInTransport":"no"}`
  - `[ReznovSniperXE]`: `{"ROF":"15","Burst":"1","Range":"15","Speed":"100","Damage":"250","Report":"RashidiAttack","Warhead":"ReznovXWH","RadLevel":"200","Projectile":"CannonAbrams","FireInTransport":"no"}`
  - `[SCARX]`: `{"ROT":"7","Cost":"600","Name":"Tigr APC","Size":"6","Armor":"special","Image":"SCAR","Sight":"6","Speed":"6","Points":"20","Turret":"yes","UIName":"Name:SCAR","Weight":"4","Crusher":"no","IFVMode":"2","Soylent":"300","Category":"Transport","DieSound":"GenVehicleDie","PipScale":"Passengers","Strength":"385","Explosion":"UNITEXPL3,UNITEXPL4,UNITEXPL5,UNITEXPL6","Locomotor":"{4A582741-9839-11d1-B709-00A024DDAFD1}","MaxDebris":"3","MoveSound":"LynxMoveStart","SizeLimit":"50","TechLevel":"11","TurretROT":"12","VoiceMove":"TigrMove","CrushSound":"TankCrush","DeployTime":".022","Passengers":"1","Selectable":"no","Accelerates":"true","DamageSound":"VehicleDamagedHeavy","DebrisTypes":"TIRE","ThreatPosed":"10","VoiceAttack":"TigrAttackCommand","VoiceSelect":"TigrSelect","MovementZone":"Normal","ZFudgeColumn":"10","ZFudgeTunnel":"13","AirRangeBonus":"2","CanBeReversed":"no","VoiceFeedback":"","DebrisMaximums":"6","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","OpportunityFire":"yes","SlowdownDistance":"1","VeteranAbilities":"STRONGER","Passengers.BySize":"no","PreventAttackMove":"no","AccelerationFactor":"1","Passengers.Allowed":"VOLKOV,KRUKOV,REZNOV","EnterTransportSound":"EnterTransport","LeaveTransportSound":"ExitTransport","DeaccelerationFactor":"0","DamageParticleSystems":"SparkSys,SmallGreySSys","IsSelectableCombatant":"yes","VoiceSecondaryWeaponAttack":"TigrSecondaryAttack","Survivor.ElitePassengerChance":"80%","Survivor.RookiePassengerChance":"50%","Survivor.VeteranPassengerChance":"65%"}`
  - `[Warheads]`: `{"6666":"SpecialZEP","6667":"SpathaICWH","6668":"ColossusAAWHX","6669":"GxtterBufferWH","6670":"RegenWHX","6671":"ApocalypseWHX","6672":"ReznovXWH","6673":"PostSwitchWH"}`
  - `[WeaponTypes]`: `{"XHW1":"KrukovRadBeamX","XHW2":"KrukovSwordX","XHW3":"KrukovSwordFragX","XHW4":"KrukovFragX1","XHW5":"KrukovFragX2","XHW6":"ReznovSniperX","XHW7":"ReznovSniperXE","XHW8":"SpathaIronCurtain","XHW9":"KillAllAirs","XHW10":"ColossusAAX","XHW11":"GxtterBuffer","XHW12":"PostSwitch","XHW13":"GotterLaserX","XHW14":"GotterLaserXE","XHW15":"GotterBowX","XHW16":"GotterBowXE"}`
  - `[XKRUKOV]`: `{"Pip":"red","Cost":"1500","Name":"Col. Krukov","Size":"1","Armor":"krukov","Image":"KRUKOV","Sight":"15","Speed":"8","Points":"100","UIName":"Name:KRUKOV","IFVMode":"9","Primary":"KrukovRadBeamX","Sensors":"yes","Soylent":"750","Bombable":"yes","Category":"VIP","DieSound":"KrukovDie","Fearless":"yes","Strength":"10000","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"KrukovSwordX","TechLevel":"11","VoiceMove":"KrukovMove","CrushSound":"InfantrySquish","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"KrukovAttackCommand","VoiceSelect":"KrukovSelect","ElitePrimary":"KrukovRadBeamX","MovementZone":"Infantry","NoAmmoWeapon":"1","Parasiteable":"no","PhysicalSize":"1","SensorsSight":"9","VoiceFeedback":"KrukovFear","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"KrukovSwordX","Insignia.Elite":"HEROSTAR","Insignia.Rookie":"HEROSTCR","IgnoresFirestorm":"yes","ImmuneToPsionics":"yes","Insignia.Veteran":"HEROSTBR","SelfHealing.Rate":".008","SelfHealing.Step":"18","VeteranAbilities":"STRONGER","Promote.EliteSound":"UpgradeEliteKrukov","SelfHealing.Amount":"10","SpecialThreatValue":"1","Promote.VeteranSound":"UpgradeVeteranHero","AttachEffect.Duration":"-1","IsSelectableCombatant":"yes","AttachEffect.Animation":"REGEN","SelfHealing.CombatDelay":"120","AttachEffect.ForceDecloak":"yes","PixelSelectionBracketDelta":"-4","AttachEffect.DiscardOnEntry":"yes"}`
  - `[XREZNOV]`: `{"Pip":"red","Cost":"1500","Name":"Col. Reznov","Size":"1","Armor":"tany","Image":"REZNOV","Sight":"15","Speed":"8","Points":"100","UIName":"Name:REZNOV","IFVMode":"5","Primary":"ReznovSniperX","Sensors":"yes","Soylent":"750","Category":"VIP","DieSound":"ReznovDie","Fearless":"yes","Strength":"10000","Assaulter":"yes","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"Flare","TechLevel":"11","VoiceMove":"ReznovMove","CrushSound":"InfantrySquish","UseOwnName":"false","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"ReznovAttackCommand","VoiceSelect":"ReznovSelect","ElitePrimary":"ReznovSniperXE","MovementZone":"Infantry","Parasiteable":"no","PhysicalSize":"1","SensorsSight":"9","AirstrikeTeam":"1","CanBeReversed":"no","ImmuneToVeins":"yes","TiberiumProof":"yes","VoiceFeedback":"ReznovFear","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"Flare","Insignia.Elite":"HEROSTAR","NavalTargeting":"0","Insignia.Rookie":"HEROSTCR","IgnoresFirestorm":"yes","ImmuneToPsionics":"yes","Insignia.Veteran":"HEROSTBR","LeadershipRating":"99","SelfHealing.Rate":".008","SelfHealing.Step":"18","VeteranAbilities":"STRONGER","AirstrikeTeamType":"BPLN","EliteAirstrikeTeam":"1","Promote.EliteSound":"UpgradeEliteReznov","SelfHealing.Amount":"10","SpecialThreatValue":"1","OpenTransportWeapon":"0","Promote.VeteranSound":"UpgradeVeteranHero","AirstrikeRechargeTime":"50","AttachEffect.Duration":"-1","IsSelectableCombatant":"yes","AttachEffect.Animation":"REGEN","EliteAirstrikeTeamType":"BPLN","ImmuneToPsionicWeapons":"no","SelfHealing.CombatDelay":"120","Experience.FromAirstrike":"100%","AttachEffect.ForceDecloak":"yes","EliteAirstrikeRechargeTime":"25","PixelSelectionBracketDelta":"-5","AttachEffect.DiscardOnEntry":"yes"}`
  - `[YTUNNEL]`: `{"Name":"Elevator","Armor":"special","Image":"NATUNS","Owner":"PsiCorps","Sight":"0","Points":"100","Tunnel":"FatalTunnel","UIName":"MISSION:sfatalyt","Powered":"false","PipScale":"None","Strength":"800","Explosion":"GBLDEXP1,GBLDEXP2,GBLDEXP3,GBLDEXP4,GBLDEXP5,GBLDEXP6,GBLDEXP7,GBLDEXP8,GBLDEXP9,GBLDEXP10","MaxDebris":"6","MinDebris":"3","SizeLimit":"2","TechLevel":"11","Capturable":"false","Passengers":"2","UnitAbsorb":"yes","Unsellable":"yes","AIBuildThis":"no","DebrisAnims":"DBRIS1LG,DBRIS1SM,DBRIS2LG,DBRIS4LG,DBRIS4SM,DBRIS5LG,DBRIS5SM,DBRIS6SM,DBRIS7LG,DBRIS7SM","ImmuneToEMP":"yes","RadarVisible":"no","InfantryAbsorb":"yes","RadarInvisible":"yes","ProtectWithWall":"no","Passengers.Allowed":"SVOLKOV,KRUKOV,REZNOV,XKRUKOV,XREZNOV","EnterTransportSound":"TunnelEnter","LeaveTransportSound":"TunnelExit","EligibileForAllyBuilding":"no"}`
  - `[ReznovXWH]`: `{"Wall":"yes","Wood":"yes","Bright":"no","Sparky":"yes","Verses":"150%,135%,125%,150%,125%,110%,0%,0%,0%,100%,100%","AnimList":"MININUKE","InfDeath":"4","MaxDebris":"4","MinDebris":"2","CellSpread":"2","Versus.fury":"50%","Versus.grid":"50%","Versus.madm":"50%","Versus.misc":"50%","Versus.trap":"50%","PercentAtMax":".25","Versus.sodar":"50%","Versus.venom":"50%","Versus.sweeper":"50%"}`
- **SUPER-prefixed Sections**:
  - `[SuperIronWeaponWH]`
- **Trigger Matches**:
  - `[01000050] [INTRO]2b.Reznov Go` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000049 extra=["0","0","0","0"] wp=A
    - Action: Action#109 (109) p1=0 p2=0 extra=["0","0","0","0"] wp=I
  - `[01000063] [INTRO]2d1.Reznov GO` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["2"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000062 extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport extra=["0","0","0","0"] wp=A
  - `[01000067] [INTRO]2f. Reznov Back` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Create Team... (4) p1=1 p2=01000065 extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=EnterTransport extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:sfatal04 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000071 extra=["0","0","0","0"] wp=A
  - `[01000145] [Ob1_R]Reznov Selected` (house=UnitedStates, disabled=false)
    - Event: Selected by player (33) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000141 extra=["0","0","0","0"] wp=A
  - `[01000173] [KILLED_R]Reznov Killed` (house=USSR, disabled=false)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:sfatal15 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001753 extra=["0","0","0","0"] wp=A
  - `[01000187] [Ob1_K]Krukov's Pioneer Arrives` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["600"]
    - Action: Text Trigger... (11) p1=4 p2=mission:sfatal80 extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced extra=["0","0","0","0"] wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 extra=["0","0","0","0"] wp=KC
    - Action: Enable Trigger... (53) p1=2 p2=01001799 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001809 extra=["0","0","0","0"] wp=A
  - `[01000221] [KILLED_K]Krukov Killed` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:sfatal23 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001757 extra=["0","0","0","0"] wp=A
  - `[01001133] [EsA-X2]Krukov ?` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Create Team... (4) p1=1 p2=01001089 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001135 extra=["0","0","0","0"] wp=A
  - `[01001135] [EsA-X2]Reznov *` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Create Team... (4) p1=1 p2=01001090 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001137 extra=["0","0","0","0"] wp=A
  - `[01001156] [EsA-F]Reznov Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Loser is... (2) p1=0 p2=3 extra=["0","0","0","0"] wp=A
  - `[01001158] [EsA-F]Krukov Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Loser is... (2) p1=0 p2=3 extra=["0","0","0","0"] wp=A
  - `[01001241] [AI]Stop HQ AI` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","MAMM"]
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Destroy Trigger... (12) p1=2 p2=01001225 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001227 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001229 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001431 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001433 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001435 extra=["0","0","0","0"] wp=A
  - `[01001375] [EsA-F]XKrukov Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","XKRUKOV"]
    - Action: Loser is... (2) p1=0 p2=3 extra=["0","0","0","0"] wp=A
  - `[01001377] [EsA-F]XReznov Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","XREZNOV"]
    - Action: Loser is... (2) p1=0 p2=3 extra=["0","0","0","0"] wp=A
  - `[01001753] [Ob1_R]Reznov Respawn` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Event#81 (81) params=["1","YASPAT"]
    - Event: Local is clear... (37) params=["78"]
    - Action: Create Radar Event... (55) p1=0 p2=1 extra=["0","0","0","0"] wp=K
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001755 extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:sfatal78 extra=["0","0","0","0"] wp=A
  - `[01001757] [Ob1_K]Krukov Respawn` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Event#81 (81) params=["1","YASPAT"]
    - Event: Local is clear... (37) params=["78"]
    - Action: Create Radar Event... (55) p1=0 p2=1 extra=["0","0","0","0"] wp=KE
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001756 extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:sfatal79 extra=["0","0","0","0"] wp=A
  - `[01001799] [Ob1_K]Krukov's Pioneer Arrives 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001782 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001783 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001784 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001785 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001786 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001787 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001788 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001789 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001801 extra=["0","0","0","0"] wp=A
  - `[01001801] [Ob1_K]Krukov's Pioneer Arrives 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001790 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001791 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001792 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001793 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000189 extra=["0","0","0","0"] wp=A
  - `[01001803] [Ob1_K]Krukov's Pioneer Arrives 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001795 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001796 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001797 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01001798 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000040` ([INTRO]2a.Move to Beacon) -> `mission:sfatal03`:
    - EN: Once Reznov takes the Psychic Beacon down, we will attack this location.
    - ZH: 一旦雷泽诺夫摧毁了这座心灵信标， 我们便可以从这里组织部队发起进攻。
  - Trigger `01000173` ([KILLED_R]Reznov Killed) -> `mission:sfatal15`:
    - EN: Reznov has been critically wounded. He'll be taken away from the city to recover.
    - ZH: 雷泽诺夫遭受了重创， 我们会将他撤离并进行治疗。
  - Trigger `01000219` ([Ob1_K]Text22) -> `mission:sfatal22`:
    - EN: MCV has arrived with Krukov. This is our primary strike force for this battle.
    - ZH: 库可夫也随着机动建设车一起抵达了。 这就是我们在这次行动中的主攻部队。
  - Trigger `01000221` ([KILLED_K]Krukov Killed) -> `mission:sfatal23`:
    - EN: Krukov has fallen. He must be taken away from the battlefield to recover.
    - ZH: 库可夫遭受了重创， 我们会将他撤离并进行治疗。
  - Trigger `01000573` ([Ob2]Citadel Move) -> `mission:sfatal50b`:
    - EN: Reznov and Krukov are alive and well, but our cyborgs have been hit by the missiles.
    - ZH: 幸存的同志们确认雷泽诺夫和库可夫已经安全了。 但半机械英雄们在轰炸中遭受了重创。
  - Trigger `01001753` ([Ob1_R]Reznov Respawn) -> `mission:sfatal78`:
    - EN: Reznov has recovered and managed to return to the battlefield, Comrade.
    - ZH: 同志， 雷泽诺夫已经恢复并重返战场继续战斗。
  - Trigger `01001757` ([Ob1_K]Krukov Respawn) -> `mission:sfatal79`:
    - EN: Krukov has recovered and managed to return to the battlefield, Comrade.
    - ZH: 同志， 库可夫已经恢复并做好了重返战场的准备。
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000065]`: `{"Max":"5","Full":"no","Name":"Reznov Back","Group":"-1","House":"USSR","Script":"01000066","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000630","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000216]`: `{"Max":"5","Full":"no","Name":"Krukov Flash","Group":"-1","House":"USSR","Script":"01000021","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000211","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001199]`: `{"Max":"5","Full":"no","Name":"XREZNOV","Group":"-1","House":"USSR","Script":"01000019","Whiner":"no","Droppod":"yes","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"RM","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001074","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","TransportWaypoint":"RF","UseTransportOrigin":"yes","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001200]`: `{"Max":"5","Full":"no","Name":"XKRUKOV","Group":"-1","House":"USSR","Script":"01000019","Whiner":"no","Droppod":"yes","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"RG","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001075","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","TransportWaypoint":"DK","UseTransportOrigin":"yes","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001755]`: `{"Max":"5","Full":"no","Name":"Reznov Respawn","Group":"-1","House":"USSR","Script":"01000019","Whiner":"no","Droppod":"yes","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"K","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001751","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","TransportWaypoint":"I","UseTransportOrigin":"yes","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001756]`: `{"Max":"5","Full":"no","Name":"Krukov Respawn","Group":"-1","House":"USSR","Script":"01000019","Whiner":"no","Droppod":"yes","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"KE","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001752","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","TransportWaypoint":"DB","UseTransportOrigin":"yes","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000043]`: `{"0":"1,SCAR","1":"1,REZNOV","Name":"Reznov's Tigr","Group":"-1"}`
  - `[01000060]`: `{"0":"1,REZNOV","Name":"Reznov","Group":"-1"}`
  - `[01000208]`: `{"0":"1,SAPC","1":"1,SMCV","2":"1,KRUKOV","3":"1,SENT","Name":"SAPC-MCV","Group":"-1"}`
  - `[01000211]`: `{"0":"1,KRUKOV","Name":"KRUKOV","Group":"-1"}`
  - `[01000630]`: `{"0":"1,DREZNOV","Name":"Dummy Reznov","Group":"-1"}`
  - `[01001074]`: `{"0":"1,XREZNOV","Name":"XREZNOV","Group":"-1"}`
  - `[01001075]`: `{"0":"1,XKRUKOV","Name":"XKRUKOV","Group":"-1"}`
  - `[01001751]`: `{"0":"1,REZNOV","1":"2,DESOR","2":"3,SHOCK","Name":"Reznov TF","Group":"-1"}`
  - `[01001752]`: `{"0":"1,KRUKOV","1":"2,DESOR","2":"3,SHOCK","Name":"Krukov TF","Group":"-1"}`
  - `[01000061]`: `{"0":"3,584","1":"1,585","2":"39,1","Name":"Reznov A3"}`
  - `[01000066]`: `{"0":"3,11","1":"39,3","2":"37,0","Name":"Reznov Back"}`

#### SHAND (`SHAND.MAP`, soviet/campaign_act2, source: `expandmo97.mix/SHAND.MAP`)
- Basic Name: Soviet A2 Mission: Death's Hand (苏联任务24：死神之手（结局）)
- **Map-Local INI Overrides**:
  - `[GHOST]`: `{"Pip":"red","Ammo":"2","Cost":"1500","Name":"Col. Krukov","Size":"1","Armor":"krukov","Image":"KRUKOV","Owner":"USSR","Sight":"9","Speed":"6","Bounty":"yes","Points":"100","Reload":"60","UIName":"Name:KRUKOV","IFVMode":"9","PipWrap":"2","Primary":"KrukovRadBeam","Sensors":"yes","Soylent":"750","Category":"Soldier","DieSound":"KrukovDie","Fearless":"yes","PipScale":"none","Strength":"700","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"KrukovSword","TechLevel":"11","VoiceMove":"KrukovMove","BuildLimit":"1","CrushSound":"InfantrySquish","EmptyReload":"60","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"KrukovAttackCommand","VoiceSelect":"KrukovSelect","Bounty.Value":"750","ElitePrimary":"KrukovRadBeam","MovementZone":"Infantry","NoAmmoWeapon":"1","PhysicalSize":"1","Prerequisite":"NAHAND","SensorsSight":"9","VoiceFeedback":"KrukovFear","Bounty.Display":"yes","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"KrukovSword","Insignia.Elite":"herostar","Insignia.Rookie":"herostcr","ImmuneToPsionics":"yes","Insignia.Veteran":"herostbr","VeteranAbilities":"STRONGER","Promote.EliteSound":"UpgradeEliteKrukov","SelfHealing.Amount":"2","SpecialThreatValue":"1","Promote.VeteranSound":"UpgradeVeteranHero","IsSelectableCombatant":"yes","PixelSelectionBracketDelta":"-4","AllowedToStartInMultiplayer":"no"}`
  - `[KRUKOV]`: `{"Owner":"USSR","Strength":"720","BuildLimit":"1","Prerequisite":"NAHAND","SelfHealing.Amount":"2","BuildTimeMultiplier":"1"}`
  - `[NAHAND]`: `{"Academy.Types":"KRUKOV,REZNOV,GHOST,RIOT,SUPR,SNIPE","EligibileForAllyBuilding":"no","Academy.InfantryVeterancy":"2.0"}`
  - `[REZNOV]`: `{"Owner":"USSR","Strength":"720","BuildLimit":"1","Prerequisite":"NAHAND","SelfHealing.Amount":"2","BuildTimeMultiplier":"1"}`
  - `[RIOT]`: `{"Pip":"red","Ammo":"2","Cost":"1500","Name":"Col. Krukov","Size":"1","Armor":"krukov","Image":"KRUKOV","Owner":"USSR","Sight":"9","Speed":"6","Bounty":"yes","Points":"100","Reload":"60","UIName":"Name:KRUKOV","IFVMode":"9","PipWrap":"2","Primary":"KrukovRadBeam","Sensors":"yes","Soylent":"750","Category":"Soldier","DieSound":"KrukovDie","Fearless":"yes","PipScale":"none","Strength":"680","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"KrukovSword","TechLevel":"11","VoiceMove":"KrukovMove","BuildLimit":"1","CrushSound":"InfantrySquish","EmptyReload":"60","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"KrukovAttackCommand","VoiceSelect":"KrukovSelect","Bounty.Value":"750","ElitePrimary":"KrukovRadBeam","MovementZone":"Infantry","NoAmmoWeapon":"1","PhysicalSize":"1","Prerequisite":"NAHAND","SensorsSight":"9","VoiceFeedback":"KrukovFear","Bounty.Display":"yes","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"KrukovSword","Insignia.Elite":"herostar","Insignia.Rookie":"herostcr","ImmuneToPsionics":"yes","Insignia.Veteran":"herostbr","VeteranAbilities":"STRONGER","Promote.EliteSound":"UpgradeEliteKrukov","SelfHealing.Amount":"2","SpecialThreatValue":"1","Promote.VeteranSound":"UpgradeVeteranHero","IsSelectableCombatant":"yes","PixelSelectionBracketDelta":"-4","AllowedToStartInMultiplayer":"no"}`
  - `[SNIPE]`: `{"Pip":"red","Cost":"1500","Name":"Col. Reznov","Size":"1","Armor":"tany","Image":"REZNOV","Owner":"USSR","Sight":"9","Speed":"6","Bounty":"yes","Points":"100","UIName":"Name:REZNOV","IFVMode":"5","Primary":"ReznovSniper","Sensors":"yes","Soylent":"750","Category":"Soldier","DieSound":"ReznovDie","Fearless":"yes","Strength":"700","Assaulter":"no","Cloneable":"no","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"TanyaC4","TechLevel":"11","VoiceMove":"ReznovMove","BuildLimit":"1","CrushSound":"InfantrySquish","UseOwnName":"false","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"ReznovAttackCommand","VoiceSelect":"ReznovSelect","Bounty.Value":"750","ElitePrimary":"ReznovSniperE","MovementZone":"Infantry","PhysicalSize":"1","Prerequisite":"NAHAND","SensorsSight":"9","CanBeReversed":"no","ImmuneToVeins":"yes","TiberiumProof":"yes","VoiceFeedback":"ReznovFear","Bounty.Display":"yes","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"TanyaC4","Insignia.Elite":"herostar","NavalTargeting":"0","Insignia.Rookie":"herostcr","ImmuneToPsionics":"yes","Insignia.Veteran":"herostbr","LeadershipRating":"99","VeteranAbilities":"STRONGER","Promote.EliteSound":"UpgradeEliteReznov","SelfHealing.Amount":"2","SpecialThreatValue":"1","BuildTimeMultiplier":"1.5","OpenTransportWeapon":"0","Promote.VeteranSound":"UpgradeVeteranHero","IsSelectableCombatant":"yes","PixelSelectionBracketDelta":"-5","AllowedToStartInMultiplayer":"no"}`
  - `[SUPR]`: `{"Pip":"red","Cost":"1500","Name":"Col. Reznov","Size":"1","Armor":"tany","Image":"REZNOV","Owner":"USSR","Sight":"9","Speed":"6","Bounty":"yes","Points":"100","UIName":"Name:REZNOV","IFVMode":"5","Primary":"ReznovSniper","Sensors":"yes","Soylent":"750","Category":"Soldier","DieSound":"ReznovDie","Fearless":"yes","Strength":"680","Assaulter":"no","Cloneable":"no","Crushable":"no","Locomotor":"{4A582744-9839-11d1-B709-00A024DDAFD1}","Secondary":"TanyaC4","TechLevel":"11","Trainable":"yes","VoiceMove":"ReznovMove","BuildLimit":"1","CrushSound":"InfantrySquish","UseOwnName":"false","ImmuneToEMP":"no","SelfHealing":"yes","ThreatPosed":"25","VoiceAttack":"ReznovAttackCommand","VoiceSelect":"ReznovSelect","Bounty.Value":"750","ElitePrimary":"ReznovSniperE","MovementZone":"Infantry","PhysicalSize":"1","Prerequisite":"NAHAND","SensorsSight":"9","CanBeReversed":"no","ImmuneToVeins":"yes","TiberiumProof":"yes","VoiceFeedback":"ReznovFear","Bounty.Display":"yes","EliteAbilities":"SELF_HEAL,FIREPOWER,FASTER","EliteSecondary":"TanyaC4","Insignia.Elite":"herostar","NavalTargeting":"0","Insignia.Rookie":"herostcr","ImmuneToPsionics":"yes","Insignia.Veteran":"herostbr","LeadershipRating":"99","VeteranAbilities":"STRONGER","Promote.EliteSound":"UpgradeEliteReznov","SelfHealing.Amount":"2","SpecialThreatValue":"1","BuildTimeMultiplier":"1.5","OpenTransportWeapon":"0","Promote.VeteranSound":"UpgradeVeteranHero","IsSelectableCombatant":"yes","PixelSelectionBracketDelta":"-5","AllowedToStartInMultiplayer":"no"}`
  - `[Countries]`: `{"0":"UnitedStates","1":"Europeans","2":"Pacific","3":"USSR","4":"Latin","5":"Chinese","6":"PsiCorps","7":"ScorpionCell","8":"Headquaters","9":"Guild1","10":"Guild2","11":"Guild3","12":"Neutral","13":"Special","14":"SovietSW","15":"SovietNE","16":"SovietEP","17":"EpsilonFront","18":"Kremlin","19":"Revive","20":"DHandLeft","21":"DHandRight","22":"SuperVolkov","23":"Mystery","24":"PodCount","25":"NonAIBase","26":"PCFrontA","27":"PCFrontB","28":"PCFrontC","29":"PDC","30":"PDD"}`
  - `[SuperVolkov]`: `{"Name":"SuperVolkov","Side":"Nod","Color":"SovietLoad","Prefix":"B","Suffix":"Soviet","SmartAI":"yes","CostUnitsMult":"1","ParentCountry":"USSR","ArmorInfantryMult":"1.3","BuildTimeInfantryMult":"0.65"}`
- **SUPER-prefixed Sections**:
  - `[Super]`
  - `[SuperGehennaLauncher]`
  - `[SuperVolkov]`
  - `[SuperVolkov House]`
- **Trigger Matches**:
  - `[01000107] [TEAM]USSR/ Reznov & Krukov` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000103 extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000106 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000130 extra=["0","0","0","0"] wp=A
  - `[01001930] [Finale]3e.Krukov Talk` (house=Guild2, disabled=true)
  - `[01001932] [Finale]3f.Reznov Talk` (house=Guild2, disabled=true)
  - `[01001971] [Finale]5c.Krukov Talk?` (house=Guild2, disabled=true)
  - `[01001977] [Finale]5d.Reznov Talk!` (house=Guild2, disabled=true)
  - `[01002289] [Ob1-KR]Krukov killed` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand44 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003504 extra=["0","0","0","0"] wp=A
  - `[01002291] [Ob1-KR]Reznov killed` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand45 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003522 extra=["0","0","0","0"] wp=A
  - `[01003504] [Ob1-KR]Krukov Training 1st Ready` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["150"]
    - Event: Building exists... (32) params=["31"]
    - Action: Action#106 (106) p1=9 p2=KRUKOV extra=["0","0","0","0"] wp=10
    - Action: Text Trigger... (11) p1=4 p2=mission:shand96 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003506 extra=["0","0","0","0"] wp=A
  - `[01003506] [Ob1-KR]Krukov Training 1st` (house=USSR, disabled=true)
    - Event: Build Infantry Type... (21) params=["92"]
    - Action: Action#106 (106) p1=9 p2=KRUKOV extra=["0","0","0","0"] wp=11
    - Action: Enable Trigger... (53) p1=2 p2=01003508 extra=["0","0","0","0"] wp=A
  - `[01003508] [Ob1-KR]Krukov Training 1st Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand44 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003510 extra=["0","0","0","0"] wp=A
  - `[01003510] [Ob1-KR]Krukov Training 2nd Ready` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["225"]
    - Event: Building exists... (32) params=["31"]
    - Action: Action#106 (106) p1=9 p2=GHOST extra=["0","0","0","0"] wp=10
    - Action: Text Trigger... (11) p1=4 p2=mission:shand96 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003512 extra=["0","0","0","0"] wp=A
  - `[01003512] [Ob1-KR]Krukov Training 2nd` (house=USSR, disabled=true)
    - Event: Build Infantry Type... (21) params=["6"]
    - Action: Action#106 (106) p1=9 p2=GHOST extra=["0","0","0","0"] wp=11
    - Action: Enable Trigger... (53) p1=2 p2=01003514 extra=["0","0","0","0"] wp=A
  - `[01003514] [Ob1-KR]Krukov Training 2nd Killed` (house=USSR, disabled=true)
    - Event: Event#82 (82) params=["0","GHOST"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand44 extra=["0","0","0","0"] wp=L
    - Action: Enable Trigger... (53) p1=2 p2=01003516 extra=["0","0","0","0"] wp=A
  - `[01003516] [Ob1-KR]Krukov Training 3rd Ready` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["31"]
    - Action: Action#106 (106) p1=9 p2=RIOT extra=["0","0","0","0"] wp=10
    - Action: Text Trigger... (11) p1=4 p2=mission:shand96 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003518 extra=["0","0","0","0"] wp=A
  - `[01003518] [Ob1-KR]Krukov Training 3rd` (house=USSR, disabled=true)
    - Event: Build Infantry Type... (21) params=["10"]
    - Action: Action#106 (106) p1=9 p2=RIOT extra=["0","0","0","0"] wp=11
    - Action: Enable Trigger... (53) p1=2 p2=01003520 extra=["0","0","0","0"] wp=A
  - `[01003520] [Ob1-KR]Krukov Training 3rd Killed` (house=USSR, disabled=true)
    - Event: Event#82 (82) params=["0","RIOT"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand44 extra=["0","0","0","0"] wp=L
  - `[01003522] [Ob1-KR]Reznov Training 1st Ready` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["150"]
    - Event: Building exists... (32) params=["31"]
    - Action: Action#106 (106) p1=9 p2=REZNOV extra=["0","0","0","0"] wp=10
    - Action: Text Trigger... (11) p1=4 p2=mission:shand97 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003524 extra=["0","0","0","0"] wp=A
  - `[01003524] [Ob1-KR]Reznov Training 1st` (house=USSR, disabled=true)
    - Event: Build Infantry Type... (21) params=["91"]
    - Action: Action#106 (106) p1=9 p2=REZNOV extra=["0","0","0","0"] wp=11
    - Action: Enable Trigger... (53) p1=2 p2=01003526 extra=["0","0","0","0"] wp=A
  - `[01003526] [Ob1-KR]Reznov Training 1st Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand45 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003528 extra=["0","0","0","0"] wp=A
  - `[01003528] [Ob1-KR]Reznov Training 2nd Ready` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["225"]
    - Event: Building exists... (32) params=["31"]
    - Action: Action#106 (106) p1=9 p2=SUPR extra=["0","0","0","0"] wp=10
    - Action: Text Trigger... (11) p1=4 p2=mission:shand97 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003530 extra=["0","0","0","0"] wp=A
  - `[01003530] [Ob1-KR]Reznov Training 2nd` (house=USSR, disabled=true)
    - Event: Build Infantry Type... (21) params=["12"]
    - Action: Action#106 (106) p1=9 p2=SUPR extra=["0","0","0","0"] wp=11
    - Action: Enable Trigger... (53) p1=2 p2=01003532 extra=["0","0","0","0"] wp=A
  - `[01003532] [Ob1-KR]Reznov Training 2nd Killed` (house=USSR, disabled=true)
    - Event: Event#82 (82) params=["0","SUPR"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand45 extra=["0","0","0","0"] wp=L
    - Action: Enable Trigger... (53) p1=2 p2=01003534 extra=["0","0","0","0"] wp=A
  - `[01003534] [Ob1-KR]Reznov Training 3rd Ready` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["31"]
    - Action: Action#106 (106) p1=9 p2=SNIPE extra=["0","0","0","0"] wp=10
    - Action: Text Trigger... (11) p1=4 p2=mission:shand97 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01003536 extra=["0","0","0","0"] wp=A
  - `[01003536] [Ob1-KR]Reznov Training 3rd` (house=USSR, disabled=true)
    - Event: Build Infantry Type... (21) params=["11"]
    - Action: Action#106 (106) p1=9 p2=SNIPE extra=["0","0","0","0"] wp=11
    - Action: Enable Trigger... (53) p1=2 p2=01003538 extra=["0","0","0","0"] wp=A
  - `[01003538] [Ob1-KR]Reznov Training 3rd Killed` (house=USSR, disabled=true)
    - Event: Event#82 (82) params=["0","SNIPE"]
    - Action: Text Trigger... (11) p1=4 p2=mission:shand45 extra=["0","0","0","0"] wp=L
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01002289` ([Ob1-KR]Krukov killed) -> `mission:shand44`:
    - EN: Krukov has fallen. Our rescue team will take him to a safe place.
    - ZH: 库可夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01002291` ([Ob1-KR]Reznov killed) -> `mission:shand45`:
    - EN: Reznov has fallen. Our rescue team will take him to a safe place.
    - ZH: 雷泽诺夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01003504` ([Ob1-KR]Krukov Training 1st Ready) -> `mission:shand96`:
    - EN: Krukov has recovered and is awaiting your orders at the Barracks.
    - ZH: 库可夫已经恢复并在兵营中等候你的调遣。
  - Trigger `01003508` ([Ob1-KR]Krukov Training 1st Killed) -> `mission:shand44`:
    - EN: Krukov has fallen. Our rescue team will take him to a safe place.
    - ZH: 库可夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01003510` ([Ob1-KR]Krukov Training 2nd Ready) -> `mission:shand96`:
    - EN: Krukov has recovered and is awaiting your orders at the Barracks.
    - ZH: 库可夫已经恢复并在兵营中等候你的调遣。
  - Trigger `01003514` ([Ob1-KR]Krukov Training 2nd Killed) -> `mission:shand44`:
    - EN: Krukov has fallen. Our rescue team will take him to a safe place.
    - ZH: 库可夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01003516` ([Ob1-KR]Krukov Training 3rd Ready) -> `mission:shand96`:
    - EN: Krukov has recovered and is awaiting your orders at the Barracks.
    - ZH: 库可夫已经恢复并在兵营中等候你的调遣。
  - Trigger `01003520` ([Ob1-KR]Krukov Training 3rd Killed) -> `mission:shand44`:
    - EN: Krukov has fallen. Our rescue team will take him to a safe place.
    - ZH: 库可夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01003522` ([Ob1-KR]Reznov Training 1st Ready) -> `mission:shand97`:
    - EN: Reznov has recovered and is awaiting your orders at the Barracks.
    - ZH: 雷泽诺夫已经恢复并在兵营中等候你的调遣。
  - Trigger `01003526` ([Ob1-KR]Reznov Training 1st Killed) -> `mission:shand45`:
    - EN: Reznov has fallen. Our rescue team will take him to a safe place.
    - ZH: 雷泽诺夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01003528` ([Ob1-KR]Reznov Training 2nd Ready) -> `mission:shand97`:
    - EN: Reznov has recovered and is awaiting your orders at the Barracks.
    - ZH: 雷泽诺夫已经恢复并在兵营中等候你的调遣。
  - Trigger `01003532` ([Ob1-KR]Reznov Training 2nd Killed) -> `mission:shand45`:
    - EN: Reznov has fallen. Our rescue team will take him to a safe place.
    - ZH: 雷泽诺夫倒下了， 我们的救援小队将会带他前往安全的地方。
  - Trigger `01003534` ([Ob1-KR]Reznov Training 3rd Ready) -> `mission:shand97`:
    - EN: Reznov has recovered and is awaiting your orders at the Barracks.
    - ZH: 雷泽诺夫已经恢复并在兵营中等候你的调遣。
  - Trigger `01003538` ([Ob1-KR]Reznov Training 3rd Killed) -> `mission:shand45`:
    - EN: Reznov has fallen. Our rescue team will take him to a safe place.
    - ZH: 雷泽诺夫倒下了， 我们的救援小队将会带他前往安全的地方。
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000103]`: `{"Max":"5","Full":"no","Name":"Krukov 42","Group":"-1","House":"USSR","Script":"01000104","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AS","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000045","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000106]`: `{"Max":"5","Full":"no","Name":"Reznov 43","Group":"-1","House":"USSR","Script":"01000105","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AT","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000046","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000845]`: `{"Max":"5","Full":"no","Name":"Volkov Out","Group":"-1","House":"SuperVolkov","Script":"01000844","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"BR","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000803","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001707]`: `{"Max":"5","Full":"no","Name":"Col. Krukov","Group":"-1","House":"Guild2","Script":"01000020","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"OB","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001699","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001708]`: `{"Max":"5","Full":"no","Name":"Col. Reznov","Group":"-1","House":"Guild2","Script":"01000020","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"OD","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001700","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001928]`: `{"Max":"5","Full":"no","Name":"KRUKOV Talk*","Group":"-1","House":"Guild2","Script":"01001702","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001699","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001929]`: `{"Max":"5","Full":"no","Name":"REZNOV Talk*","Group":"-1","House":"Guild2","Script":"01001702","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001700","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001949]`: `{"Max":"5","Full":"no","Name":"Krukov 593","Group":"-1","House":"Guild2","Script":"01001946","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001699","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001950]`: `{"Max":"5","Full":"no","Name":"Reznov 595","Group":"-1","House":"Guild2","Script":"01001948","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001700","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001975]`: `{"Max":"5","Full":"no","Name":"Krukov Talk?","Group":"-1","House":"Guild2","Script":"01001973","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001699","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001976]`: `{"Max":"5","Full":"no","Name":"Reznov Talk!","Group":"-1","House":"Guild2","Script":"01001974","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001700","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000045]`: `{"0":"1,KRUKOV","Name":"Krukov","Group":"-1"}`
  - `[01000046]`: `{"0":"1,REZNOV","Name":"Reznov","Group":"-1"}`
  - `[01001699]`: `{"0":"1,KRUKOV","Name":"Col. Krukov","Group":"-1"}`
  - `[01001700]`: `{"0":"1,REZNOV","Name":"Col. Reznov","Group":"-1"}`
  - `[01001705]`: `{"0":"1,SCAR3","1":"1,VLADIMIRX","2":"1,KRUKOV","3":"1,REZNOV","Name":"Tigr + YOU + Col.","Group":"-1"}`
  - `[01000104]`: `{"0":"3,42","Name":"KRUKOV44-42"}`
  - `[01000105]`: `{"0":"3,43","Name":"REZNOV45-43"}`
  - `[01001946]`: `{"0":"3,593","Name":"Krukov-593"}`
  - `[01001948]`: `{"0":"3,595","Name":"Reznov-595"}`

#### SARCHE (`SARCHE.MAP`, soviet/specops, source: `expandmo97.mix/SARCHE.MAP`)
- Basic Name: Soviet Special Op: Archetype (苏联特殊行动：原型)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### SARMS (`SARMS.MAP`, soviet/specops, source: `expandmo97.mix/SARMS.MAP`)
- Basic Name: Soviet Special Op: Brothers in Arms (苏联特殊行动：战火兄弟连)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Speed":"8","Strength":"540","SelfHealing.Amount":"2"}`
  - `[KrukovRadBeamWH]`: `{"Versus.ex_apoc":"0%"}`
  - `[REZNOV]`: `{"Speed":"8","Strength":"540","SelfHealing.Amount":"2"}`
- **Trigger Matches**:
  - `[01000270] 0-Lose-1.Krukov` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Enable Trigger... (53) p1=2 p2=01000726 extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losekrukov extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
  - `[01000272] 0-Lose-1.Reznov` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Enable Trigger... (53) p1=2 p2=01000726 extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losereznov extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
  - `[01000279] 0-Lose-2.Krukov` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Enable Trigger... (53) p1=2 p2=01000726 extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losekrukov extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
  - `[01000281] 0-Lose-2.Reznov` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Enable Trigger... (53) p1=2 p2=01000726 extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losereznov extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
  - `[01000994] 1-Colonel-Krukov evacuate` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Event: Tech type exists (60) params=["1","KRUKOV"]
    - Action: Create Team... (4) p1=1 p2=01001376 extra=["0","0","0","0"] wp=A
  - `[01001049] 1-Colonel EVA1` (house=USSR, disabled=false)
    - Event: Elapsed Time... (13) params=["52"]
    - Action: Play sound effect... (19) p1=7 p2=ReznovMove extra=["0","0","0","0"] wp=A
  - `[01001051] 1-Colonel EVA2` (house=USSR, disabled=false)
    - Event: Elapsed Time... (13) params=["56"]
    - Action: Play sound effect... (19) p1=7 p2=KrukovAttackCommand extra=["0","0","0","0"] wp=A
  - `[01001377] 1-Colonel-Reznov evacuate ` (house=USSR, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Event: Tech type exists (60) params=["1","REZNOV"]
    - Action: Create Team... (4) p1=1 p2=01001375 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000195` (1-Text5) -> `MISSION:Stalingrad12`:
    - EN: Our enemies will definitely react to Reznov's and Krukov's presence, hurry.
    - ZH: 我们的敌人很快就会注意到雷泽诺夫和库可夫的存在， 尽快行动。
  - Trigger `01000201` (1-Truck text1) -> `MISSION:Stalingrad15`:
    - EN: REZNOV: "There are two more Nuclear Reactors, deeper in the city."
    - ZH: 雷泽诺夫： “我们又找到了两座核子反应炉， 但它们在城市内部。”
  - Trigger `01000203` (1-Truck text2) -> `MISSION:Stalingrad16`:
    - EN: Get Reznov and Krukov to this Kamaz, one of our agents has stolen it.
    - ZH: 让雷泽诺夫和库可夫进入这辆卡玛兹卡车， 我们的一名特工已经窃取了它。
  - Trigger `01000270` (0-Lose-1.Krukov) -> `mission:salive:losekrukov`:
    - EN: Colonel Krukov has died - MISSION FAILED
    - ZH: 库可夫上校牺牲了 - 任务失败
  - Trigger `01000272` (0-Lose-1.Reznov) -> `mission:salive:losereznov`:
    - EN: Colonel Reznov has died - MISSION FAILED
    - ZH: 雷泽诺夫上校牺牲了 - 任务失败
  - Trigger `01000279` (0-Lose-2.Krukov) -> `mission:salive:losekrukov`:
    - EN: Colonel Krukov has died - MISSION FAILED
    - ZH: 库可夫上校牺牲了 - 任务失败
  - Trigger `01000281` (0-Lose-2.Reznov) -> `mission:salive:losereznov`:
    - EN: Colonel Reznov has died - MISSION FAILED
    - ZH: 雷泽诺夫上校牺牲了 - 任务失败
  - Trigger `01000996` (1-Colonel evacuate Text) -> `MISSION:Stalingrad40`:
    - EN: KRUKOV: "Our job is done, we're going to Moscow. Take care of the rest, Comrade."
    - ZH: 库可夫： “搞定了， 现在我们要前往莫斯科。 剩下的交给你了， 同志。”
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000148]`: `{"Max":"5","Full":"yes","Name":"Krukov-8","Group":"-1","House":"USSR","Script":"01000141","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"G","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000145","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000149]`: `{"Max":"5","Full":"yes","Name":"Reznov-9","Group":"-1","House":"USSR","Script":"01000147","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"G","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000146","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000254]`: `{"Max":"5","Full":"no","Name":"Kamaz+Reznov+Krukov-133","Group":"-1","House":"Europeans","Script":"01000250","Whiner":"yes","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"DH","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000289","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000257]`: `{"Max":"5","Full":"yes","Name":"Kamaz+Reznov+Krukov-136","Group":"-1","House":"Europeans","Script":"01000251","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"EE","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01001499","TechLevel":"0","Aggressive":"no","Autocreate":"yes","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000276]`: `{"Max":"5","Full":"no","Name":"Reznov-PF","Group":"-1","House":"USSR","Script":"01000305","Whiner":"yes","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"10","Waypoint":"A","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000146","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001375]`: `{"Max":"5","Full":"no","Name":"Reznov Evacuate","Group":"-1","House":"Chinese","Script":"01001053","Whiner":"yes","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"BM","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000146","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01001376]`: `{"Max":"5","Full":"no","Name":"Krukov Evacuate","Group":"-1","House":"Chinese","Script":"01001053","Whiner":"yes","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"BM","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000145","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000145]`: `{"0":"1,KRUKOV","Name":"Krukov","Group":"-1"}`
  - `[01000146]`: `{"0":"1,REZNOV","Name":"Reznov","Group":"-1"}`
  - `[01001499]`: `{"0":"1,REZNOV","1":"1,KRUKOV","2":"1,SKAMAZ","Name":"Kamaz+Reznov+Krukov","Group":"-1"}`
  - `[01000305]`: `{"0":"52,1","1":"20,2","Name":"Reznov-PF"}`

#### SOVEND (`SOVEND.MAP`, soviet/ending, source: `expandmo97.mix/SOVEND.MAP`)
- Basic Name: Soviet Epilogue (苏联结局)
- **Trigger Matches**:
  - `[01000030] [BRIEF]09.Reznov Talk` (house=Latin, disabled=false)
    - Event: Elapsed Time... (13) params=["36"]
    - Action: Create Team... (4) p1=1 p2=01000029 extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:sovend05 extra=["0","0","0","0"] wp=A
  - `[01000032] [BRIEF]10.Krukov Talk 1` (house=Latin, disabled=false)
    - Event: Elapsed Time... (13) params=["44"]
    - Action: Create Team... (4) p1=1 p2=01000034 extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:sovend06 extra=["0","0","0","0"] wp=A
  - `[01000035] [BRIEF]11.Krukov Talk 2 and Purplize 1` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["48"]
    - Action: Action#142 (142) p1=0 p2=76 extra=["0","0","0","0"] wp=A
    - Action: Action#143 (143) p1=0 p2=50 extra=["0","0","0","0"] wp=A
    - Action: Action#144 (144) p1=0 p2=64 extra=["0","0","0","0"] wp=A
    - Action: Text Trigger... (11) p1=4 p2=mission:sovend07 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000030` ([BRIEF]09.Reznov Talk) -> `mission:sovend05`:
    - EN: REZNOV: "The traitor is dead, but as long as his troops roam free this fight is not over."
    - ZH: 雷泽诺夫： “叛徒终于被消灭了， 但只要他的部队还在各地， 这场战争就没有结束。”
  - Trigger `01000032` ([BRIEF]10.Krukov Talk 1) -> `mission:sovend06`:
    - EN: KRUKOV: "My friend, without Yuri at the helm the Epsilon will soon collapse into nothing."
    - ZH: 库可夫： “老兄啊， 尤里一死， 厄普西隆很快就会兵败如山倒了 ！”
  - Trigger `01000035` ([BRIEF]11.Krukov Talk 2 and Purplize 1) -> `mission:sovend07`:
    - EN: KRUKOV: "Cheer up for once. Look, the people are celebrating the Liberator's victory!"
    - ZH: 库可夫： “哪怕就这一次， 好歹高兴点吧。 看吧， 人民正在为祖国解放者的胜利欢呼呢。”
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000025]`: `{"Max":"5","Full":"no","Name":"Krukov 22","Group":"-1","House":"Latin","Script":"01000023","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"W","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000036","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000026]`: `{"Max":"5","Full":"no","Name":"Reznov 23","Group":"-1","House":"Latin","Script":"01000024","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"X","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000062","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000029]`: `{"Max":"5","Full":"no","Name":"Reznov *","Group":"-1","House":"Latin","Script":"01000037","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AA","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000062","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000034]`: `{"Max":"5","Full":"no","Name":"Krukov *","Group":"-1","House":"Latin","Script":"01000037","Whiner":"no","Droppod":"no","Suicide":"no","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AB","Annoyance":"no","IonImmune":"no","Recruiter":"yes","Reinforce":"no","TaskForce":"01000036","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000036]`: `{"0":"1,KRUKOV","Name":"Krukov TF","Group":"-1"}`
  - `[01000062]`: `{"0":"1,REZNOV","Name":"Reznov TF","Group":"-1"}`

#### COOP-S01 (`coop_sneedle.map`, soviet/coop, source: `MapsMO\Cooperative\coop_sneedle.map`)
- Basic Name: Soviets: Needlehead (苏联：针尖麦芒)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Strength":"500","SelfHealing.Amount":"2"}`
  - `[REZNOV]`: `{"Strength":"500","SelfHealing.Amount":"2"}`
- **Placed Map Objects**:
  - Infantry #48: `type=REZNOV` house=`Neutral` pos=(57,113) tag=`0C2ADEAC` raw=`Neutral,REZNOV,256,57,113,0,Guard,64,0C2ADEAC,0,-1,0,1,0`
  - Infantry #49: `type=KRUKOV` house=`Neutral` pos=(49,77) tag=`0C2ADB2C` raw=`Neutral,KRUKOV,256,49,77,1,Guard,64,0C2ADB2C,0,-1,0,1,0`
- **Trigger Matches**:
  - `[01000074] Reznov Died` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["10"]
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:SCOOP10 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000078 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000080 extra=["0","0","0","0"] wp=A
  - `[01000076] Krukov Died` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["10"]
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:SCOOP11 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000078 extra=["0","0","0","0"] wp=A
  - `[01000078] MissionLtCol` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["11"]
    - Action: Text Trigger... (11) p1=4 p2=MISSION:scoop12 extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=KrukovSelect extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000080 extra=["0","0","0","0"] wp=A
  - `[01000080] MissionLtCol 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Play sound effect... (19) p1=7 p2=ReznovSelect extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000074` (Reznov Died) -> `MISSION:SCOOP10`:
    - EN: Lt. Col. Reznov has fallen. We'll try to recover him from the battlefield.
    - ZH: 雷泽诺夫中校倒下了， 我们会试图从战场上将他撤离。
  - Trigger `01000076` (Krukov Died) -> `MISSION:SCOOP11`:
    - EN: Lt. Col. Krukov has fallen. We'll try to recover him from the battlefield.
    - ZH: 库可夫中校倒下了， 我们会试图从战场上将他撤离。
  - Trigger `01000078` (MissionLtCol) -> `MISSION:scoop12`:
    - EN: Lt. Col. Reznov and Lt. Col. Krukov will assist you in this operation.
    - ZH: 雷泽诺夫和库可夫中校会协助你们完成这次行动。

#### COOP-S09 (`coop_scomb.map`, soviet/coop, source: `MapsMO\Cooperative\coop_scomb.map`)
- Basic Name: Soviets: Combustion (苏联：薪火相传)
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
  - `[SuperSniperE]`

#### COOP-S11 (`coop_scyber.map`, soviet/coop, source: `MapsMO\Cooperative\coop_scyber.map`)
- Basic Name: Soviets: Cyberanatomy (苏联：钢骨)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Speed":"8","Strength":"500","SelfHealing.Amount":"2"}`
  - `[REZNOV]`: `{"Speed":"8","Strength":"500","SelfHealing.Amount":"2"}`
- **Trigger Matches**:
  - `[01000016] [Intro] 02 Krukov & Reznov B` (house=Neutral, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000114 extra=["0","0","0","0"] wp=A
  - `[01000107] [Intro] 02 Krukov & Reznov` (house=Neutral, disabled=false)
    - Event: Entered by... (1) params=["4475"]
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000111 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000016 extra=["0","0","0","0"] wp=A
  - `[01000202] [Lose] Krukov Dies` (house=Neutral, disabled=true)
    - Event: Tech type does not exist (61) params=["0","KRUKOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:coopcyberalooseherokruk extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000499 extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000204 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000332 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000328 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000330 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000135 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000138 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000140 extra=["0","0","0","0"] wp=A
  - `[01000204] [Lose] Reznov Dies` (house=Neutral, disabled=true)
    - Event: Tech type does not exist (61) params=["0","REZNOV"]
    - Action: Text Trigger... (11) p1=4 p2=mission:coopcyberalooseherorezn extra=["0","0","0","0"] wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000499 extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000202 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000332 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000328 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000330 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000135 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000138 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000140 extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000090` ([Obj 1] Repair Bridge) -> `mission:coopcyberabrirep`:
    - EN: KRUKOV: "Good job. Let's proceed with the operation."
    - ZH: 库可夫： “干得好， 让我们继续执行任务。”
  - Trigger `01000093` ([Random] Destroy Centrifuge) -> `mission:coopcyberacentri`:
    - EN: REZNOV: "This structure seems inactive at the moment, but I bet it's related."
    - ZH: 雷泽诺夫： “这座建筑似乎处于关闭状态， 但是我打赌它肯定和那些半机械人脱不了干系。”
  - Trigger `01000190` ([Info] Interior Tesla Coils 1a) -> `mission:coopcyberateslas01`:
    - EN: KRUKOV: "I don't feel like taking a bolt to the face. We must shut it down."
    - ZH: 库可夫： “我可不想让这玩意的电流打到我的脸上， 我们必须关闭磁暴线圈的电源。”
  - Trigger `01000198` ([Obj 2 Completed] 03) -> `mission:coopcyberainf03`:
    - EN: They must not find out that Reznov and Krukov were here. Evacuate!
    - ZH: 决不能让他们发现在这里行动的是雷泽诺夫和库可夫。 快撤离 ！
  - Trigger `01000202` ([Lose] Krukov Dies) -> `mission:coopcyberalooseherokruk`:
    - EN: We've lost Krukov - MISSION FAILED
    - ZH: 我们失去了库可夫 - 任务失败
  - Trigger `01000204` ([Lose] Reznov Dies) -> `mission:coopcyberalooseherorezn`:
    - EN: We've lost Reznov - MISSION FAILED
    - ZH: 我们失去了雷泽诺夫 - 任务失败
  - Trigger `01000218` ([Info] Interior Tesla Coils 1b) -> `mission:coopcyberateslas01`:
    - EN: KRUKOV: "I don't feel like taking a bolt to the face. We must shut it down."
    - ZH: 库可夫： “我可不想让这玩意的电流打到我的脸上， 我们必须关闭磁暴线圈的电源。”
  - Trigger `01000324` ([Tag 03] Obj 03 Tag) -> `mission:coopcyberaobj03`:
    - EN: Objective 3: Get Reznov and Krukov to the Kamaz for evac.
    - ZH: 任务目标三： 让雷泽诺夫和库可夫进入卡玛兹并撤离
  - Trigger `01000326` ([Tag 03] Obj 03 Tag Repeat) -> `mission:coopcyberaobj03`:
    - EN: Objective 3: Get Reznov and Krukov to the Kamaz for evac.
    - ZH: 任务目标三： 让雷泽诺夫和库可夫进入卡玛兹并撤离
  - Trigger `01000442` ([Info] Reveal Cyborgs 02) -> `mission:coopcyberacyborgsee2`:
    - EN: REZNOV: "They're not operational yet. There must be a factory nearby."
    - ZH: 雷泽诺夫： “他们现在还没有完全武装， 附近一定有个生产设施。”
  - Trigger `01000495` ([Obj 3] Win 03) -> `mission:coopcyberawin01`:
    - EN: Reznov and Krukov escaped. We have data on the other facilities' locations.
    - ZH: 雷泽诺夫和库可夫已经逃出来了， 我们成功获得了其他生产设施位置的信息。
  - Trigger `01000516` ([Enemy] First Cyborg A) -> `mission:coopcyberacyb1`:
    - EN: REZNOV: "What the hell are those things.."
    - ZH: 雷泽诺夫： “那些到底是什么鬼东西...”
  - Trigger `01000518` ([Enemy] First Cyborg (Message)) -> `mission:coopcyberacyb2`:
    - EN: KRUKOV: "If not for the weird conical hats, I'd say that's.. Volkovs?"
    - ZH: 库可夫： “要不是他们有顶圆锥形的帽子， 我可能会说他们很像... 沃尔科夫？”
  - Trigger `01000520` ([Enemy] First Cyborg B) -> `mission:coopcyberacyb1`:
    - EN: REZNOV: "What the hell are those things.."
    - ZH: 雷泽诺夫： “那些到底是什么鬼东西...”
  - Trigger `01000522` ([Enemy] Cyborg Ambush A) -> `mission:coopcyberacyb3`:
    - EN: KRUKOV: "They're coming! Look! These are clearly cyborgs!"
    - ZH: 库可夫： “他们来了 ！ 看 ！ 这些绝对是货真价实的半机械人 ！”
  - Trigger `01000524` ([Enemy] Cyborg Ambush B) -> `mission:coopcyberacyb3`:
    - EN: KRUKOV: "They're coming! Look! These are clearly cyborgs!"
    - ZH: 库可夫： “他们来了 ！ 看 ！ 这些绝对是货真价实的半机械人 ！”
  - Trigger `01000552` ([Intro] 001 Convoy Enters) -> `mission:coopcyberaintro002`:
    - EN: Reznov and Krukov are investigating PsiCorps activity in China in recent years.
    - ZH: 雷泽诺夫和库可夫仍然在调查心灵军团最近几年在中国的行动痕迹。
  - Trigger `01000565` ([Info] Reveal Cyborgs 01c Kill) -> `mission:coopcyberacyb6`:
    - EN: REZNOV: "They've been disposed of! Were those faulty prototypes?"
    - ZH: 雷泽诺夫： “他们被处理掉了 ！ 难道他们是失败的原型机？”
  - Trigger `01000587` ([Easy] alternative arrow) -> `mission:coopcyberanewway`:
    - EN: REZNOV: "This way is now open! We can escape through there!"
    - ZH: 雷泽诺夫： “这条道路现在打通了 ！ 我们可以从这里逃走。”
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000111]`: `{"Max":"5","Full":"no","Name":"Krukov Arrives","Group":"-1","House":"<Player @ A>","Script":"01000112","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AW","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000109","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000114]`: `{"Max":"5","Full":"no","Name":"Reznov Arrives","Group":"-1","House":"<Player @ B>","Script":"01000113","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"AW","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000110","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"1","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000109]`: `{"0":"1,KRUKOV","Name":"Krukov Arrives","Group":"-1"}`
  - `[01000110]`: `{"0":"1,REZNOV","Name":"Reznov Arrives","Group":"-1"}`
  - `[01000112]`: `{"0":"3,252","1":"50,60","Name":"[Intro] 02 Krukov Arrives"}`
  - `[01000113]`: `{"0":"3,253","2":"50,60","Name":"[Intro] 03 Reznov Arrives"}`

#### COOP-S12 (`coop_stoxic.map`, soviet/coop, source: `MapsMO\Cooperative\coop_stoxic.map`)
- Basic Name: Soviets: Intoxicated (苏联：沉醉)
- **Map-Local INI Overrides**:
  - `[KRUKOV]`: `{"Speed":"8","Occupier":"yes","Strength":"500","OccupyWeapon":"none","EliteOccupyWeapon":"none","SelfHealing.Amount":"2"}`
  - `[REZNOV]`: `{"Speed":"8","Occupier":"yes","Strength":"500","OccupyWeapon":"none","EliteOccupyWeapon":"none","SelfHealing.Amount":"2"}`
- **SUPER-prefixed Sections**:
  - `[SuperSniper]`
- **Trigger Matches**:
  - `[01000013] [INTRO] 2. Krukov` (house=Neutral, disabled=false)
    - Event: Local is set... (36) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000012 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000015 extra=["0","0","0","0"] wp=A
  - `[01000015] [INTRO] 2b. Reznov` (house=Neutral, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport extra=["0","0","0","0"] wp=A
    - Action: Reinforcement (Team)... (7) p1=1 p2=01000011 extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000017 extra=["0","0","0","0"] wp=A
  - `[01000353] [LOSE] Lose Krukov` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["5"]
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losekrukov extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000351 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000027 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000337 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000355 extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
  - `[01000355] [LOSE] Lose Reznov` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["5"]
    - Action: Text Trigger... (11) p1=4 p2=mission:salive:losereznov extra=["0","0","0","0"] wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000351 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000027 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000337 extra=["0","0","0","0"] wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000353 extra=["0","0","0","0"] wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing extra=["0","0","0","0"] wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm extra=["0","0","0","0"] wp=A
- **Bilingual Trigger Dialogues Mentioning Reznov / Krukov**:
  - Trigger `01000017` ([INTRO] 3. Camera to Train and Text) -> `mission:sduo:intro1`:
    - EN: REZNOV: "This old Confederation base has been overrun by some dangerous foes."
    - ZH: 雷泽诺夫： “这座曾经属于拉丁同盟的要塞已经被一些危险的敌人摧毁了。”
  - Trigger `01000019` ([INTRO] 4. Camera back) -> `mission:sduo:intro2`:
    - EN: KRUKOV: "Yuri's doing. Whatever he has here will not be good news for us."
    - ZH: 库可夫： “这肯定是尤里干的。 无论他有什么计划， 对我们来说都不是啥好事。”
  - Trigger `01000339` ([TR]1) -> `mission:sduo:tr1`:
    - EN: KRUKOV: "If we leave these creatures be, Yuri might return to weaponize them."
    - ZH: 库可夫： “如果我们放任这些怪胎不管， 尤里可能会回来并把它们变成武器。”
  - Trigger `01000341` ([TR]2) -> `mission:sduo:tr2`:
    - EN: REZNOV: "We should get rid of them all. Put them to rest."
    - ZH: 雷泽诺夫： “我们得把它们全部消灭， 也算是让这些实验的受害者们解脱了。”
  - Trigger `01000343` ([TR]3) -> `mission:sduo:tr3`:
    - EN: KRUKOV: "Agreed."
    - ZH: 库可夫： “我同意。”
  - Trigger `01000345` ([WARNING] Infestation A) -> `mission:sduo:infest`:
    - EN: REZNOV: "Testing grounds for Yuri's inhuman army! He must have Cloning Vats here."
    - ZH: 雷泽诺夫： “这里是尤里非人类大军的实验中心 ！ 他在这里一定有克隆缸。”
  - Trigger `01000347` ([WARNING] Infestation B) -> `mission:sduo:infest`:
    - EN: REZNOV: "Testing grounds for Yuri's inhuman army! He must have Cloning Vats here."
    - ZH: 雷泽诺夫： “这里是尤里非人类大军的实验中心 ！ 他在这里一定有克隆缸。”
  - Trigger `01000349` ([LOL] Truck Lost) -> `mission:sduo:trucklost`:
    - EN: REZNOV: "Eh, Comrade.. Our supplies and ammunition were in there.."
    - ZH: 雷泽诺夫：“呃... 老弟啊，咱们的补给和弹药可全都在那里啊...”
  - Trigger `01000353` ([LOSE] Lose Krukov) -> `mission:salive:losekrukov`:
    - EN: Colonel Krukov has died - MISSION FAILED
    - ZH: 库可夫上校牺牲了 - 任务失败
  - Trigger `01000355` ([LOSE] Lose Reznov) -> `mission:salive:losereznov`:
    - EN: Colonel Reznov has died - MISSION FAILED
    - ZH: 雷泽诺夫上校牺牲了 - 任务失败
  - Trigger `01000357` ([WIN] Text) -> `mission:sduo:end`:
    - EN: KRUKOV: "We're done here. Let us rest somewhere safe and plan for the next step."
    - ZH: 库可夫： “这里的任务搞定了， 让我们回到安全的地方准备下一步计划吧。”
  - Trigger `01000383` ([HUNT] Warning) -> `MISSION:SDUO:AFTERUS`:
    - EN: KRUKOV: "They're after us."
    - ZH: 库可夫： “他们在追击我们 ！”
  - Trigger `01000387` ([OTHER] Careful) -> `MISSION:SDUO:CAREFUL`:
    - EN: KRUKOV: "If we destroy the Cloning Vats, Yuri's troops might chase us down."
    - ZH: 库可夫： “如果我们摧毁了克隆缸， 尤里的怪物们可能会追击我们。”
  - Trigger `01000387` ([OTHER] Careful) -> `MISSION:SDUO:CAREFUL2`:
    - EN: REZNOV: "We should eliminate as many of them as possible before we proceed."
    - ZH: 雷泽诺夫： “那或许我们应该在此之前消灭尽可能多的敌人。”
  - Trigger `01000389` ([OTHER] Bio Tank) -> `mission:sduo:biotank1`:
    - EN: REZNOV: "These cylinders look like what Morales said he's seen in Rio."
    - ZH: 雷泽诺夫： “这些罐子看起来就像莫拉莱斯同志在里约见到的一样。”
  - Trigger `01000389` ([OTHER] Bio Tank) -> `mission:sduo:biotank2`:
    - EN: KRUKOV: "These are all empty. He said they put a female soldier inside."
    - ZH: 库可夫： “不过这些是空的， 莫拉莱斯说他们在罐子里装了一名女性士兵。”
  - Trigger `01000407` ([OTHER] Leaker) -> `MISSION:SDUO:LEAKER`:
    - EN: REZNOV: "These things.. they're leaking all kinds of toxins."
    - ZH: 雷泽诺夫： “这些东西... 流的到处都是... 好像还在释放各种毒气... ”
  - Trigger `01000413` ([OTHER] Broomer 2) -> `MISSION:SDUO:BROOMER`:
    - EN: REZNOV: "These Brutes are mutated to a whole other level!"
    - ZH: 雷泽诺夫： “这些狂兽人已经突变的不成人样了 ！”
- **TeamTypes / TaskForces / ScriptTypes**:
  - `[01000011]`: `{"Max":"5","Tag":"01000356","Full":"no","Name":"Reznov","Group":"-1","House":"<Player @ A>","Script":"01000004","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"J","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000000","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000012]`: `{"Max":"5","Tag":"01000354","Full":"no","Name":"Krukov","Group":"-1","House":"<Player @ B>","Script":"01000005","Whiner":"no","Droppod":"no","Suicide":"yes","Loadable":"no","Prebuild":"no","Priority":"5","Waypoint":"J","Annoyance":"no","IonImmune":"no","Recruiter":"no","Reinforce":"no","TaskForce":"01000001","TechLevel":"0","Aggressive":"no","Autocreate":"no","GuardSlower":"no","OnTransOnly":"no","AvoidThreats":"no","LooseRecruit":"no","VeteranLevel":"3","IsBaseDefense":"no","UseTransportOrigin":"no","MindControlDecision":"0","OnlyTargetHouseEnemy":"no","TransportsReturnOnUnload":"no","AreTeamMembersRecruitable":"no"}`
  - `[01000000]`: `{"0":"1,REZNOV","Name":"Colonel Reznov","Group":"-1"}`
  - `[01000001]`: `{"0":"1,KRUKOV","Name":"Colonel Krukov","Group":"-1"}`

#### EHEAD (`EHEAD.MAP`, epsilon/act2, source: `expandmo97.mix/EHEAD.MAP`)
- Basic Name: Epsilon A2 Mission: Machinehead (厄普西隆任务20：机械首脑)
- **SUPER-prefixed Sections**:
  - `[SuperIronWeapon]`

#### EREALITY (`EREALITY.MAP`, epsilon/act2, source: `expandmo97.mix/EREALITY.MAP`)
- Basic Name: Epsilon A2 Mission: Reality Check (厄普西隆任务23：现实与真实)
- **SUPER-prefixed Sections**:
  - `[Super]`
  - `[SuperComet]`

#### EMIGDAL (`EMIGDAL.MAP`, epsilon/act2, source: `expandmo99.mix/EMIGDAL.MAP`)
- Basic Name: Epsilon A2 Mission: Babel (厄普西隆任务24：通天之塔（结局）)
- **SUPER-prefixed Sections**:
  - `[Super]`
  - `[SuperFlashSpawn]`
  - `[SuperPsiPulse]`

#### ERAGE (`ERAGE.MAP`, epsilon/specops, source: `expandmo97.mix/ERAGE.MAP`)
- Basic Name: Epsilon Special Op: Blood Rage (厄普西隆特殊行动：血怒)
- **Map-Local INI Overrides**:
  - `[ReznovSniper]`: `{"Range":"16","Damage":"1","Report":"MoralesSilencer","IsRailgun":"yes","AttachedParticleSystem":"TargetLaserSys"}`
  - `[VIRUS]`: `{"Sight":"13","Speed":"6","Strength":"450","Secondary":"ReznovSniper","SelfHealing":"yes","EliteSecondary":"ReznovSniper","ImmuneToPsionics":"yes","Cloakable.Allowed":"no","ImmuneToAbduction":"yes","SelfHealing.Amount":"2","AttachEffect.Duration":"60","AttachEffect.Animation":"VIPMARK"}`

#### FBEYOND (`FBEYOND.MAP`, foehn/origins, source: `expandmo97.mix/FBEYOND.MAP`)
- Basic Name: Foehn Origins: The Great Beyond (焚风任务04：大洋彼岸)
- **SUPER-prefixed Sections**:
  - `[SuperGehennaLauncher]`

#### FPOINT (`FPOINT.MAP`, foehn/origins, source: `expandmo97.mix/FPOINT.MAP`)
- Basic Name: Foehn Origins: Vanishing Point (焚风任务05：天涯海角)
- **SUPER-prefixed Sections**:
  - `[Super]`

#### FREMNANT (`FREMNANT.MAP`, foehn/origins, source: `expandmo97.mix/FREMNANT.MAP`)
- Basic Name: Foehn Origins: The Remnant (焚风任务06：传承者（结局）)
- **SUPER-prefixed Sections**:
  - `[Super]`
  - `[SuperGehennaLauncher]`
  - `[SuperMindControl]`

#### FCAPSULE (`FCAPSULE.MAP`, foehn/specops, source: `expandmo97.mix/FCAPSULE.MAP`)
- Basic Name: Foehn Special Op: Time Capsule (焚风特殊行动：时间胶囊)
- **Map-Local INI Overrides**:
  - `[KillDriverFixWH]`: `{"Warhead":"ReznovWH"}`
  - `[REZNOV]`: `{"Cost":"1913","Name":"Viktor Reznov","Armor":"special","UIName":"NOSTR:Viktor Reznov","Cloakable":"yes","Secondary":"none","EliteSecondary":"none"}`
  - `[ReznovSniper]`: `{"ROF":"300","Range":"145","Warhead":"ReznovWH","IsRailgun":"yes","Projectile":"SuperSniperP","RevealOnFire":"no","DecloakToFire":"no","AttachedParticleSystem":"TargetLaserSys"}`
  - `[ReznovSniperE]`: `{"ROF":"300","Range":"145","Warhead":"ReznovWHE","IsRailgun":"yes","Projectile":"SuperSniperP","RevealOnFire":"no","DecloakToFire":"no","AttachedParticleSystem":"TargetLaserSys"}`
  - `[Warheads]`: `{"114474":"LastDefefendBuffWH","114475":"WarRigDrillsWH2","114476":"ReznovWH","114477":"ReznovWHE","114478":"RedLotusSmashing","114479":"RedLotusBattering","114480":"RedLotusSmashingE","114481":"RedLotusBatteringE","114482":"MagnetSmashing","114483":"MagnetBattering","114484":"MagnetSmashingE","114485":"MagnetBatteringE","114486":"VirusBattering","114487":"VirusSmashing","114488":"VirusBatteringE","114489":"VirusSmashingE","114490":"PsyDebuffWH","114491":"RedLotusDebuffWH","114492":"VirusDebuffWH","114493":"HospitalWeaponWH","114494":"PatrolDroneWarningWH","114496":"GeneBombWH","114497":"CreateBruteWH","114498":"BossBuffWH","114499":"RageInductorWH3","114500":"RageInductorWH2","114501":"KineticBarrierWH2","114502":"WarningMarkWH","114503":"YunruHack","114504":"FakeDefendMarkWH","114505":"YunruOpenWH","114509":"RedBruteRageWH","114510":"RedBruteDefendWH","114511":"RedBruteMedicalWH","114512":"GeneBombWH2"}`
  - `[CreateBruteWH]`: `{"Verses":"100%,100%,100%,0%,0%,0%,0%,0%,0%,0%,0%","AnimList":"GENDEATH","InfDeath":"9","ShakeXhi":"1","ShakeXlo":"1","ShakeYhi":"1","ShakeYlo":"1","CellSpread":"3.6","Versus.kaos":"0%","Versus.rahn":"50%","Versus.sieg":"50%","Versus.tany":"50%","Conventional":"no","PercentAtMax":".4","Versus.libra":"50%","Versus.librc":"50%","Versus.moral":"50%","Versus.under":"50%","Versus.yunru":"50%","AffectsAllies":"no","Ripple.Radius":"90","Versus.animal":"0%","Versus.c_hero":"50%","Versus.cyborg":"0%","Versus.eureka":"50%","Versus.f_hero":"0%","Versus.krukov":"50%","Versus.n_dupl":"0%","Versus.c_hero2":"50%","Versus.n_clair":"0%","Versus.sib_ali":"50%","Versus.sib_fin":"50%","Versus.animal_b":"0%","Versus.f_mothra":"0%"}`
  - `[ReznovWH]`: `{"Verses":"0%,0%,0%,0%,0%,0%,0%,0%,0%,0%,0%","Bullets":"yes","AnimList":"PIFF","InfDeath":"1","CellSpread":".6","ProneDamage":"50%","Versus.viru":"350%"}`
  - `[ReznovWHE]`: `{"Verses":"0%,0%,0%,0%,0%,0%,0%,0%,0%,0%,0%","Bullets":"yes","AnimList":"PIFFE","InfDeath":"1","CellSpread":".6","ProneDamage":"50%","Versus.viru":"350%"}`
- **SUPER-prefixed Sections**:
  - `[SuperMindControl]`
  - `[SuperSeal]`
  - `[SuperSniperP]`
- **Placed Map Objects**:
  - Infantry #834: `type=REZNOV` house=`USSR House` pos=(202,102) tag=`01001918` raw=`USSR House,REZNOV,256,202,102,0,Harmless,128,01001918,0,-1,0,1,0`
- **Trigger Matches**:
  - `[01001917] -[EGG]Reznov Help` (house=USSR, disabled=false)
    - Event: Selected by player (33) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed extra=["0","0","0","0"] wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 extra=["0","0","0","0"] wp=VQ
    - Action: Action#83 (83) p1=0 p2=0 extra=["0","0","0","0"] wp=A

#### FOEEND (`FOEEND.MAP`, foehn/ending, source: `expandmo97.mix/FOEEND.MAP`)
- Basic Name: Foehn Epilogue 
- **SUPER-prefixed Sections**:
  - `[SuperFlashSpawn]`

### 1.4 Supplementary Check: `MapsMO/Challenge/*.map`
- **c_heroslayer.map**: [01000031] 2=1,REZNOV | [01000031] 3=1,KRUKOV
- **c_revolution.map**: [01000016] 0=1,REZNOV | [01000016] Name=P3 Reznov | [01000017] 0=1,KRUKOV | [01000017] Name=P3 Krukov | [01000019] Name=P3 Reznov | [01000020] Name=P3 Krukov | [Tags] 01000015=2,[Attack] P3 Reznov/Krukov 1,01000014 | [Triggers] 01000014=UnitedStates,<none>,[Attack] P3 Reznov/Krukov,1,1,1,1,0

---
## Part II: All 8 Foehn Maps Deep Scan & `FCAPSULE.MAP` Candidate Trigger Appendix

### FNOBODY — Foehn Origins: Nobody Home (焚风任务01：背井离乡)
- Source: `expandmo97.mix/FNOBODY.MAP`
- Stats: 199 triggers, 50 text actions, 70 secret/easter-egg candidate triggers, 48 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `Yunru_Speech,0` (set=0, clear=0, check=2)
  - Var 1: `Start_Forces,0` (set=1, clear=0, check=1)
  - Var 2: `PC_CN,0` (set=1, clear=0, check=1)
  - Var 3: `CN_PC,0` (set=1, clear=0, check=1)
  - Var 4: `Kill Ivan,0` (set=1, clear=0, check=0)
  - Var 5: `Driller Return,0` (set=0, clear=1, check=1)
  - Var 6: `Destroy Cannon,0` (set=2, clear=0, check=1)
  - Var 7: `Occupy_35-119,0` (set=0, clear=0, check=1)
  - Var 8: `Another_Ambush,0` (set=1, clear=0, check=1)
  - Var 9: `PC_WC,0` (set=1, clear=0, check=1)
  - Var 10: `CN_WC,0` (set=1, clear=0, check=1)
  - Var 11: `WC_ALL,0` (set=1, clear=0, check=1)
  - Var 12: `Yunru_Arrive,0` (set=0, clear=0, check=1)
  - Var 13: `Transport_Arrive,0` (set=0, clear=0, check=1)
  - Var 14: `GOBACK,0` (set=0, clear=0, check=1)
  - Var 15: `Complete,0` (set=0, clear=0, check=0)
  - Var 16: `Ending_Forces,0` (set=1, clear=0, check=3)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000000] /[Debug]` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
  - `[01000004] [Intro]1b.Text` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fnobodyintro01`] EN="The Soviets still believe Yunru is dead, but the PsiCorps continues to chase her." ZH="苏联相信云茹已经死了， 但心灵军团仍然在追击她。" wp=A
  - `[01000010] [Intro]4.Yunru_Arrive` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["36"]
    - Action: Move camera to waypoint... (48) p1=0 p2=2 wp=J
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000016(Yunru_Arrive) wp=I
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=J
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=318 wp=A
  - `[01000017] [Intro]4b.Yunru_Speech` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fnobodyintro04`] EN="YUNRU: \"Hopefully we have enough firepower to make it past their defense lines.\"" ZH="云茹： “希望我们的火力足以突破敌人的封锁线。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000019 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000083(Yunru10-128) wp=K
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport wp=A
  - `[01000064] [Intro]7.BattleControl` (house=Guild2, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fnobodyintro08`] EN="YUNRU: \"Time to move. Guide us, VOLKNET.\"" ZH="云茹： “是时候动身了， 引导我们行动吧， 沃克网。”" wp=A
    - Action: Unlock input (47) p1=0 p2=0 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BattleControlOnline wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000073 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000077 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000098 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000146 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000152 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000154 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000161 wp=A
    - Action: Local Set... (56) p1=0 p2=9 wp=A
    - Action: Local Set... (56) p1=0 p2=10 wp=A
    - Action: Local Set... (56) p1=0 p2=11 wp=A
  - `[01000073] [Ob1]Objective Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobodyobj01`] EN="Objective 1: Get Yunru to the Mangla Dam Lake." ZH="任务目标一： 让云茹前往曼格拉水库" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=AJ
    - Action: Enable Trigger... (53) p1=2 p2=01000075 wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
  - `[01000075] [Ob1]Objective Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["450"]
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=AJ
    - Action: Text Trigger... (11) CSF[`mission:fnobodyobj01`] EN="Objective 1: Get Yunru to the Mangla Dam Lake." ZH="任务目标一： 让云茹前往曼格拉水库" wp=A
  - `[01000077] [LOST]Yunru Lost` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU"]
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody04`] EN="Yunru has been killed - MISSION FAILED" ZH="云茹牺牲了 - 任务失败" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000081 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000308 wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
  - `[01000084] [Ob1]Yunru HP_1/4` (house=Guild2, disabled=false)
    - Event: Quarter health (combat only) (40) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fnobody03`] EN="YUNRU: \"I need some help here!\"" ZH="云茹： “我需要帮助 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=YunruFear wp=A
    - Action: Create Team... (4) Team=01000124(Yunru_Surprised) wp=A
  - `[01000086] [Intro]Radar Offline` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Action#139 (139) p1=0 p2=20 wp=A
  - `[01000092] [Intro]6b.Yunru_Speech2` (house=Guild2, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Text Trigger... (11) CSF[`mission:fnobodyintro05`] EN="YUNRU: \"More forces might join, but we are not as strong with the Centurion gone.\"" ZH="云茹： “额外的部队也会加入我们， 但失去了百夫长让我们实力大减。”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=AL
    - Action: Enable Trigger... (53) p1=2 p2=01000064 wp=A
    - Action: Create Team... (4) Team=01000097(Yunru_Speech) wp=A
  - `[01000094] [Intro]No Radar` (house=Guild1, disabled=false)
    - Event: Any Event (8) params=["0"]
    - Action: Action#139 (139) p1=0 p2=100 wp=A
  - `[01000102] [Ob1]Yunru_Speech01` (house=Guild2, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Create Team... (4) Team=01000097(Yunru_Speech) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody02`] EN="YUNRU: \"For some reason the Chinese forces here already see us as a threat.\"" ZH="云茹： “出于种种原因，这里的中国军队会把我们当成威胁的。”" wp=A
    - Attached: CellTag:173101@(101,173), CellTag:173109@(109,173), CellTag:174101@(101,174), CellTag:174102@(102,174), CellTag:174103@(103,174), CellTag:174104@(104,174), CellTag:174105@(105,174), CellTag:174106@(106,174), CellTag:174107@(107,174), CellTag:174108@(108,174), CellTag:174109@(109,174)
  - `[01000125] [Ob1]Near Tunnel` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Create Team... (4) Team=01000097(Yunru_Speech) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody09`] EN="YUNRU: \"This road is shorter, but more dangerous. We should probably fall back.\"" ZH="云茹： “这条路更短， 但也更危险， 我们也许应该先后撤。”" wp=A
    - Action: Play Anim At... (41) p1=0 p2=476 wp=HN
    - Action: Reveal around waypoint... (17) p1=0 p2=220 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000127 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000129 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=303 wp=A
    - Attached: CellTag:154105@(105,154), CellTag:154106@(106,154), CellTag:154107@(107,154), CellTag:154108@(108,154), CellTag:154109@(109,154), CellTag:154110@(110,154), CellTag:154111@(111,154), CellTag:154112@(112,154), CellTag:154113@(113,154), CellTag:154114@(114,154), CellTag:154115@(115,154), CellTag:154116@(116,154), CellTag:154117@(117,154), CellTag:154118@(118,154), CellTag:155118@(118,155)
  - `[01000127] [Ob1]Near Tunnel_Anim` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Play Anim At... (41) p1=0 p2=476 wp=HN
  - `[01000129] [Ob1]Near Tunnel_Anim Stop` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000127 wp=HN
  - `[01000131] [Ob1]Tunnel Ambush_Yunru Speech` (house=Guild2, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=40 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=317 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=AO
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=BD
    - Action: Create Team... (4) Team=01000124(Yunru_Surprised) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody05`] EN="YUNRU: \"Watch out. Our enemies are waiting by the tunnel, ready to ambush us.\"" ZH="云茹： “当心了， 我们的敌人会在隧道的另一边伏击我们 ！”" wp=A
    - Action: Local Set... (56) p1=0 p2=6 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000174 wp=A
    - Attached: CellTag:146107@(107,146), CellTag:146108@(108,146), CellTag:146109@(109,146), CellTag:146110@(110,146), CellTag:146111@(111,146), CellTag:146112@(112,146), CellTag:146113@(113,146), CellTag:147106@(106,147), CellTag:147107@(107,147), CellTag:147113@(113,147), CellTag:147114@(114,147), CellTag:148106@(106,148), CellTag:148114@(114,148)
  - `[01000144] [Forces]Yunru's Paradrop` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=CE
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000030(Paradrop_3) wp=CY
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000031(Paradrop_4) wp=HL
  - `[01000172] [Ob2]Objective Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["150"]
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=AJ
    - Action: Text Trigger... (11) CSF[`mission:fnobodyobj02`] EN="Objective 2: Protect Yunru until her transport arrives." ZH="任务目标二： 保护云茹直至其载具到达" wp=A
  - `[01000197] [Forces]Another_Ambush` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["8"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000199(Dybbuk-Evolver130-147) wp=EA
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000200(PC_Tanks148-151) wp=ES
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000201(PC_Tanks149-150) wp=ET
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000202(PC_Invader117) wp=DN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000203(PC_Invader110) wp=DG
  - `[01000255] [Ob1]Yunru_Near Bridge` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["10"]
    - Action: Enable Trigger... (53) p1=2 p2=01000257 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000655 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:FNOBODY26`] EN="We have made it to the bridges. A decision has to be made." ZH="“我们” 已经成功到达了桥梁， 但似乎 “我们” 要在这里做出选择。" wp=A
    - Attached: Infantry:SHK@(108,100), Infantry:SHK@(110,95), Infantry:FLAMER@(106,95), Infantry:E2@(104,97), Infantry:E2@(106,95), Infantry:E2@(112,99), Infantry:E2@(112,95), Infantry:FLAKT@(108,99), Infantry:DOG@(108,94), Infantry:FLAKT@(112,96), Infantry:FLAMER@(113,97), Unit:EMPR@(109,96), Unit:EMPR@(105,96), Unit:HTK@(110,99), CellTag:92099@(99,92), CellTag:92100@(100,92), CellTag:92101@(101,92), CellTag:92102@(102,92), CellTag:92103@(103,92), CellTag:92112@(112,92), CellTag:93097@(97,93), CellTag:93098@(98,93), CellTag:93099@(99,93), CellTag:93100@(100,93), CellTag:93101@(101,93), CellTag:93102@(102,93), CellTag:93103@(103,93), CellTag:93104@(104,93), CellTag:93105@(105,93), CellTag:93112@(112,93), CellTag:94097@(97,94), CellTag:94098@(98,94), CellTag:94099@(99,94), CellTag:94100@(100,94), CellTag:94101@(101,94), CellTag:94102@(102,94), CellTag:94103@(103,94), CellTag:94104@(104,94), CellTag:94105@(105,94), CellTag:94106@(106,94), CellTag:94112@(112,94), CellTag:95098@(98,95), CellTag:95099@(99,95), CellTag:95100@(100,95), CellTag:95101@(101,95), CellTag:95102@(102,95), CellTag:95103@(103,95), CellTag:95104@(104,95), CellTag:95105@(105,95), CellTag:95106@(106,95), CellTag:95107@(107,95), CellTag:95112@(112,95), CellTag:96099@(99,96), CellTag:96100@(100,96), CellTag:96101@(101,96), CellTag:96102@(102,96), CellTag:96103@(103,96), CellTag:96104@(104,96), CellTag:96105@(105,96), CellTag:96106@(106,96), CellTag:96107@(107,96), CellTag:96112@(112,96), CellTag:97100@(100,97), CellTag:97101@(101,97), CellTag:97102@(102,97), CellTag:97103@(103,97), CellTag:97104@(104,97), CellTag:97105@(105,97), CellTag:97106@(106,97), CellTag:97107@(107,97), CellTag:97112@(112,97), CellTag:98103@(103,98), CellTag:98104@(104,98), CellTag:98105@(105,98), CellTag:98106@(106,98), CellTag:98107@(107,98), CellTag:98112@(112,98), CellTag:99104@(104,99), CellTag:99105@(105,99), CellTag:99106@(106,99), CellTag:99107@(107,99), CellTag:99112@(112,99), CellTag:100105@(105,100), CellTag:100106@(106,100), CellTag:100107@(107,100), CellTag:101105@(105,101), CellTag:101106@(106,101), CellTag:101107@(107,101), CellTag:102106@(106,102), CellTag:102107@(107,102), CellTag:103107@(107,103)
  - `[01000257] [Ob1]Bridge Tips` (house=Guild2, disabled=true)
    - Event: Elapsed Time... (13) params=["36"]
    - Action: Create Team... (4) Team=01000097(Yunru_Speech) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody06`] EN="YUNRU: \"Two broken bridges, only one Engineer. We've got to make a choice.\"" ZH="云茹： “这里有两座受损的桥梁， 但只有一名工程师。 我们得做出选择。”" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=GL
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=GO
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000259 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BattleControlOffline wp=A
    - Action: Lock input (46) p1=0 p2=0 wp=A
  - `[01000259] [Ob1]Chinese_Bridge` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Enable Trigger... (53) p1=2 p2=01000261 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody11`] EN="This road seems to lead straight into the city and to the port.." ZH="这条道路似乎可以一直通往港口。" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=73 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=BV
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
  - `[01000261] [Ob1]PsiCorps_Bridge` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fnobody12`] EN="..but there are less enemy forces on this road than expected." ZH="但是这条路上的敌军比 “我们” 预期的更少。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000263 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=74 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=BW
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
  - `[01000263] [Ob1]Choose Path` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fnobody07`] EN="YUNRU: \"Choose the path for our forces to use.\"" ZH="云茹： “选择我军前进的道路。”" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=BJ
    - Action: Reveal around waypoint... (17) p1=0 p2=61 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=BI
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Reinforcement (Team)... (7) Team=01000667([Choose]Chinese Bridge) wp=BI
    - Action: Reinforcement (Team)... (7) Team=01000668([Choose]PsiCorps Bridge) wp=BJ
    - Action: Unlock input (47) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=GU
    - Action: Play speech... (21) p1=6 p2=EVA_BattleControlOnline wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=60 wp=A
  - `[01000265] [Choose]Chinese_Bridge` (house=UnitedStates, disabled=false)
    - Event: Selected by player (33) params=["0"]
    - Action: Action#119 (119) p1=0 p2=0 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody08`] EN="YUNRU: \"An Engineer will arrive to assist us with repairs.\"" ZH="云茹： “一名工程师会到达并协助我们进行维修。”" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=BF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000269(Repair57) wp=BE
    - Action: Destroy Trigger... (12) p1=2 p2=01000271 wp=A
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000363 wp=A
  - `[01000271] [Choose]PsiCorps_Bridge` (house=UnitedStates, disabled=false)
    - Event: Selected by player (33) params=["0"]
    - Action: Action#119 (119) p1=0 p2=0 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody08`] EN="YUNRU: \"An Engineer will arrive to assist us with repairs.\"" ZH="云茹： “一名工程师会到达并协助我们进行维修。”" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=BG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000270(Repair59) wp=BG
    - Action: Destroy Trigger... (12) p1=2 p2=01000265 wp=A
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000368 wp=A
  - `[01000277] [Forces]Near_Bridge` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000111(Driller A) wp=II
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000111(Driller A) wp=IJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000111(Driller A) wp=GU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000122(Dunerider Ambush) wp=IK
    - Action: Reveal around waypoint... (17) p1=0 p2=202 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=GU
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Attached: CellTag:91094@(94,91), CellTag:92094@(94,92), CellTag:93094@(94,93), CellTag:93096@(96,93), CellTag:94094@(94,94), CellTag:95093@(93,95), CellTag:95094@(94,95), CellTag:96093@(93,96), CellTag:97093@(93,97), CellTag:98092@(92,98), CellTag:98093@(93,98)
  - `[01000279] [Crates]/Easy` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=KH
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=KI
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=KJ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=GO
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=KL
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=KM
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=KS
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=11 wp=KT
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=LI
  - `[01000281] [OTHER]Yunru's House` (house=Guild2, disabled=false)
    - Event: Local is set... (36) params=["11"]
    - Action: Make Enemy... (38) p1=0 p2=6 wp=A
    - Action: Make Enemy... (38) p1=0 p2=5 wp=A
  - `[01000289] [Ob1]Yunru_Arrive` (house=Guild2, disabled=false)
    - Event: Entered by... (1) params=["10"]
    - Action: All Change House... (36) p1=0 p2=11 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000291 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000363 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000368 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000374 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000673 wp=A
    - Attached: CellTag:39095@(95,39), CellTag:39096@(96,39), CellTag:39097@(97,39), CellTag:40099@(99,40)
  - `[01000291] [Ob1]Complete` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000075 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Text Trigger... (11) CSF[`mission:objc`] EN="Objective complete." ZH="目标完成" wp=A
    - Action: Create Team... (4) Team=01000288(Yunru Move to 35) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000665 wp=A
  - `[01000293] [Ob1]Yunru_Port Speech` (house=Guild3, disabled=false)
    - Event: Local is set... (36) params=["12"]
    - Action: Create Team... (4) Team=01000295(Yunru_PortSpeech) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody13`] EN="YUNRU: \"The transport is not here yet. We'll have to hold out here for a while.\"" ZH="云茹： “载具仍未到达， 我们得在这里坚守一段时间了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000296 wp=A
  - `[01000296] [Ob2]Objective Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobodyobj02`] EN="Objective 2: Protect Yunru until her transport arrives." ZH="任务目标二： 保护云茹直至其载具到达" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=AJ
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000300 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000172 wp=A
    - Action: Play Anim At... (41) p1=0 p2=1862 wp=AJ
  - `[01000300] [Ob2]Time Countdown` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Timer Set... (27) p1=0 p2=200 wp=A
    - Action: Timer Start (23) p1=0 p2=0 wp=A
    - Action: Text Trigger (Message/CSF)... (103) CSF[`mission:fnobody00`] EN="A transport for Yunru will arrive in:" ZH="距离云茹的载具到达的时间：" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000302 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000304 wp=A
    - Action: Play music theme... (20) p1=8 p2=TheRemnant wp=A
    - Action: Local Set... (56) p1=0 p2=16 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000392 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000298 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000418 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000572 wp=A
  - `[01000327] [Ob2]Transport_Port` (house=Guild3, disabled=false)
    - Event: Local is set... (36) params=["13"]
    - Action: Create Team... (4) Team=01000295(Yunru_PortSpeech) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody15`] EN="YUNRU: \"Good job, VOLKNET. Now let's get out of here.\"" ZH="云茹： “干得好， 沃克网。 现在咱们该离开这里了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000329 wp=A
  - `[01000329] [Ob2]Yunru_Into Jackal Racer` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Create Team... (4) Team=01000344(Jackal Racer Go Back) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000077 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000336 wp=A
  - `[01000342] [WIN]Actually win` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Winner is... (1) p1=0 p2=9 wp=A
  - `[01000351] [Ob2]Transport_Leave Text` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Text Trigger... (11) CSF[`mission:fnobody16`] EN="Yunru has safely left the area. Our work here is done." ZH="云茹安全地离开了这片区域。 “我们” 的任务完成了。" wp=A
  - `[01000363] [Forces]Chinese_Bridge` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["30"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000111(Driller A) wp=IN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000111(Driller A) wp=IO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000111(Driller A) wp=IP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000122(Dunerider Ambush) wp=IQ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000122(Dunerider Ambush) wp=IR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Driller B) wp=IS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Driller B) wp=IT
  - `[01000368] [Forces]PsiCorps_Bridge` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["18"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000367(Foxtrot213) wp=DO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000373(Chinese B) wp=HF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000372(Chinese A) wp=IU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000372(Chinese A) wp=IV
  - `[01000492] [Forces_Ending]Chinese_Tanks_WAVE1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["34"]
    - Action: Play speech... (21) p1=6 p2=EVA_ArmorBattallianDetected wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000494(CN_TANKS_WAVE1/2_T1) wp=FO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000494(CN_TANKS_WAVE1/2_T1) wp=FL
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000494(CN_TANKS_WAVE1/2_T1) wp=FS
    - Action: Enable Trigger... (53) p1=2 p2=01000501 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000503 wp=A
  - `[01000501] [Forces_Ending]Chinese_Tanks_WAVE1 Attach Medium` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000495(CN_TANKS_WAVE1/2_T1M) wp=FS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000495(CN_TANKS_WAVE1/2_T1M) wp=FO
  - `[01000503] [Forces_Ending]Chinese_Tanks_WAVE1 Attach Hard` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000496(CN_TANKS_WAVE1/2_T1H) wp=FS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000496(CN_TANKS_WAVE1/2_T1H) wp=FO
  - `[01000505] [Forces_Ending]PsiCorps_Tanks_WAVE1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["27"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000497(PC_TANKS_WAVE1_T1) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000497(PC_TANKS_WAVE1_T1) wp=GQ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000497(PC_TANKS_WAVE1_T1) wp=GP
    - Action: Enable Trigger... (53) p1=2 p2=01000507 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000509 wp=A
  - `[01000507] [Forces_Ending]PsiCorps_Tanks_WAVE1 Attach Medium` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000498(PC_TANKS_WAVE1_T1M) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000498(PC_TANKS_WAVE1_T1M) wp=GP
  - `[01000509] [Forces_Ending]PsiCorps_Tanks_WAVE1 Attach Hard` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000499(PC_TANKS_WAVE1_T1H) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000499(PC_TANKS_WAVE1_T1H) wp=GP
  - `[01000521] [Forces_Ending]PsiCorps_Tanks_WAVE2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["113"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000500(PC_TANKS_WAVE2_T2) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000500(PC_TANKS_WAVE2_T2) wp=GP
    - Action: Enable Trigger... (53) p1=2 p2=01000524 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000526 wp=A
  - `[01000524] [Forces_Ending]PsiCorps_Tanks_WAVE2 Attach Medium` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000523(PC_TANKS_WAVE2_T2A) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000523(PC_TANKS_WAVE2_T2A) wp=GP
  - `[01000526] [Forces_Ending]PsiCorps_Tanks_WAVE2 Attach Hard` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000523(PC_TANKS_WAVE2_T2A) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000523(PC_TANKS_WAVE2_T2A) wp=GP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000523(PC_TANKS_WAVE2_T2A) wp=GQ
  - `[01000528] [Forces_Ending]Chinese_Tanks_WAVE2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["124"]
    - Action: Play speech... (21) p1=6 p2=EVA_ArmorBattallianDetected wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000494(CN_TANKS_WAVE1/2_T1) wp=FO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000530(CN_TANKS_WAVE2_T3) wp=FL
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000494(CN_TANKS_WAVE1/2_T1) wp=FS
    - Action: Enable Trigger... (53) p1=2 p2=01000531 wp=A
  - `[01000531] [Forces_Ending]Chinese_Tanks_WAVE2 Attach M/H` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000495(CN_TANKS_WAVE1/2_T1M) wp=FS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000494(CN_TANKS_WAVE1/2_T1) wp=FO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000496(CN_TANKS_WAVE1/2_T1H) wp=FL
  - `[01000551] [Forces_Ending]PsiCorps_Tanks_WAVE3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["173"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000554(PC_TANKS_WAVE3_T3A) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000554(PC_TANKS_WAVE3_T3A) wp=GP
    - Action: Enable Trigger... (53) p1=2 p2=01000555 wp=A
  - `[01000555] [Forces_Ending]PsiCorps_Tanks_WAVE3 Attach M/H` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000553(PC_TANKS_WAVE3_T3) wp=GQ
  - `[01000562] [Forces_Ending]Dustdevil` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Play speech... (21) p1=6 p2=EVA_EnemyAirArmadaDetected wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000560(Dustdevil121) wp=DR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000561(Dustdevil170) wp=FO
  - `[01000564] [Forces_Ending]Dustdevil 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["140"]
    - Action: Play speech... (21) p1=6 p2=EVA_EnemyAirArmadaDetected wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000560(Dustdevil121) wp=DR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000561(Dustdevil170) wp=FO
  - `[01000566] [Forces_Ending]Dustdevil Attach M/H` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["215"]
    - Action: Play speech... (21) p1=6 p2=EVA_EnemyAirArmadaDetected wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000560(Dustdevil121) wp=DR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000561(Dustdevil170) wp=FO
  - `[01000568] [Ob2_Ending]PC_LB` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Make Ally... (37) p1=0 p2=11 wp=A
  - `[01000570] [Ob2_Ending]CN_LB` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Make Ally... (37) p1=0 p2=11 wp=A
  - `[01000577] [Ob2]PsiCorps_Bridge_Though A` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01000579 wp=A
    - Attached: CellTag:89152@(152,89), CellTag:89153@(153,89), CellTag:90152@(152,90), CellTag:91150@(150,91), CellTag:91151@(151,91), CellTag:91152@(152,91), CellTag:92150@(150,92), CellTag:93150@(150,93), CellTag:94150@(150,94), CellTag:95150@(150,95), CellTag:96150@(150,96), CellTag:97150@(150,97), CellTag:98150@(150,98), CellTag:99150@(150,99), CellTag:100150@(150,100), CellTag:101150@(150,101), CellTag:101151@(151,101), CellTag:102151@(151,102), CellTag:102152@(152,102), CellTag:103152@(152,103), CellTag:104152@(152,104), CellTag:105152@(152,105), CellTag:106152@(152,106), CellTag:107152@(152,107), CellTag:108152@(152,108), CellTag:109151@(151,109), CellTag:109152@(152,109)
  - `[01000579] [Forces]PsiCorps_Bridge_Though A` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["9"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000575(1PsiCorps_Bie_CN_Paradrop/F39) wp=JV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000574(1PsiCorps_Bie_CN_Paradrop/F157) wp=JW
  - `[01000581] [Ob2]PsiCorps_Bridge_Though B` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01000583 wp=A
    - Attached: CellTag:86184@(184,86), CellTag:86185@(185,86), CellTag:87185@(185,87), CellTag:88185@(185,88), CellTag:89185@(185,89), CellTag:90185@(185,90), CellTag:91185@(185,91), CellTag:92185@(185,92), CellTag:93185@(185,93), CellTag:94167@(167,94), CellTag:94184@(184,94), CellTag:94185@(185,94), CellTag:95167@(167,95), CellTag:95168@(168,95), CellTag:95184@(184,95), CellTag:96168@(168,96), CellTag:96169@(169,96), CellTag:96184@(184,96), CellTag:97169@(169,97), CellTag:97170@(170,97), CellTag:97184@(184,97), CellTag:98170@(170,98), CellTag:98171@(171,98), CellTag:98184@(184,98), CellTag:99171@(171,99), CellTag:99172@(172,99), CellTag:99173@(173,99), CellTag:99174@(174,99), CellTag:99175@(175,99), CellTag:99176@(176,99), CellTag:99177@(177,99), CellTag:99178@(178,99), CellTag:99179@(179,99), CellTag:99180@(180,99), CellTag:99181@(181,99), CellTag:99182@(182,99), CellTag:99183@(183,99), CellTag:99184@(184,99)
  - `[01000583] [Forces]PsiCorps_Bridge_Though B` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["9"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000576(2PsiCorps_Bie_CN_Paradrop/F39) wp=JX
  - `[01000601] [Forces_Ending_P]Tankdrop` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["85"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000598(Player_Tankdrop/F286) wp=KC
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000600(Player_Tankdrop/F287) wp=KD
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=FN
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
  - `[01000640] [Crates]/Veteran` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=KQ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=KO
  - `[01000655] [Ob1]Yunru_Near Bridge_2` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01000257 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000255 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:FNOBODY26`] EN="We have made it to the bridges. A decision has to be made." ZH="“我们” 已经成功到达了桥梁， 但似乎 “我们” 要在这里做出选择。" wp=A
  - `[01000673] [EASY]/Last Crate` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=LH
  - `[01000677] [OTHER]Irradiation` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["210"]
    - Action: Add repeating Special Weapon... (34) p1=0 p2=25 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody28`] EN="We can use an Irradiation γ to make Our tanks spread radioactive materials around." ZH="使用放射性装甲伽马可以使 “我们” 的坦克周围释放出放射性物质。" wp=A
  - `[01000679] [Crates]/Eggsalad` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=8 wp=KN
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=KP
    - Attached: Structure:CACNONB@(110,35)
  - `[01000681] [OTHER]Nuclear Path` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["280"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fnobody29`] EN="The Nuclear Path gives tanks more firepower and speed, at the cost of their armor." ZH="核能奔涌可以提升 “我们” 载具的火力与速度， 但同时也会削弱它们的防御。" wp=A
    - Attached: Structure:CALCFGL@(104,211)

### FKILL — Foehn Origins: Kill the Messenger (焚风任务02：亡命之徒)
- Source: `expandmo97.mix/FKILL.MAP`
- Stats: 181 triggers, 56 text actions, 58 secret/easter-egg candidate triggers, 106 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `MCV Captured,0` (set=0, clear=0, check=1)
  - Var 1: `Sell Buildings,0` (set=1, clear=0, check=1)
  - Var 2: `PsiCorps Attacking,0` (set=1, clear=0, check=1)
  - Var 3: `Trans Back,0` (set=0, clear=1, check=1)
  - Var 4: `Capture Airfield,0` (set=1, clear=0, check=1)
  - Var 5: `Yunru Arrived,0` (set=0, clear=0, check=1)
  - Var 6: `Destroy Denfense,0` (set=1, clear=0, check=1)
  - Var 7: `Jet Leaves,0` (set=0, clear=0, check=0)
  - Var 8: `Win,0` (set=1, clear=0, check=1)
  - Var 9: `Yunru Gets in,0` (set=1, clear=0, check=0)
  - Var 10: `Retreat E2,0` (set=1, clear=0, check=1)
  - Var 11: `Retreat FlakT,0` (set=1, clear=0, check=1)
  - Var 12: `Retreat Dog,0` (set=1, clear=0, check=1)
  - Var 13: `Retreat Engi,0` (set=1, clear=0, check=1)
  - Var 14: `Retreat Pyro,0` (set=1, clear=0, check=1)
  - Var 15: `Retreat SHK,0` (set=1, clear=0, check=1)
  - Var 16: `Retreat Ivan,0` (set=1, clear=0, check=1)
  - Var 17: `Retreat DESOR,0` (set=1, clear=0, check=1)
  - Var 18: `Retreat Gyro,0` (set=1, clear=0, check=1)
  - Var 19: `Retreat HARV,0` (set=1, clear=0, check=1)
  - Var 20: `Retreat Terror,0` (set=1, clear=0, check=1)
  - Var 21: `Retreat Halftrack,0` (set=1, clear=0, check=1)
  - Var 22: `Retreat Qilin,0` (set=1, clear=0, check=1)
  - Var 23: `Retreat SDRN,0` (set=1, clear=0, check=1)
  - Var 24: `Retreat Arma,0` (set=1, clear=0, check=1)
  - Var 25: `Retreat Demo,0` (set=1, clear=0, check=1)
  - Var 26: `Retreat Nuwa,0` (set=1, clear=0, check=1)
  - Var 27: `Retreat Dragonfly,0` (set=1, clear=0, check=1)
  - Var 28: `Retreat Sentinel,0` (set=1, clear=0, check=1)
  - Var 29: `Retreat Kirov,0` (set=1, clear=0, check=1)
  - Var 30: `PCV Unloaded,0` (set=0, clear=0, check=1)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000000] /Debug` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: All Change House... (36) p1=0 p2=9 wp=A
  - `[01000010] AI PsiCorps2` (house=PsiCorpsAI, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Production Begins (3) p1=0 p2=15 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=15 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=15 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000012] AI PsiCorps` (house=PsiCorps, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Production Begins (3) p1=0 p2=6 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=6 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=6 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000023] [Intro]2a.Demo Bomb` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["9"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000022(Huntress Starting) wp=D
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000587(SDRN 7-43) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000588(SDRN 8-44) wp=A
    - Attached: Unit:DTRUCK@(68,172), Unit:DTRUCK@(71,172), Unit:DTRUCK@(74,172), Structure:CAMISC0X@(74,183), Structure:CAMISC02@(69,165), Structure:CAMISC0X@(75,181), Structure:CAMISC02@(88,181)
  - `[01000025] [Intro]1c.Text` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fcov01`] EN="The Chinese control Kazakhstan, and what We need is here, in Fort Shevchenko." ZH="哈萨克斯坦已被中国控制， 而 “我们” 所需要的东西就在这里： 舍甫琴科堡。" wp=A
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Structure:CAMISC01@(66,169), Structure:CAMISC01@(73,183)
  - `[01000034] [Intro]4b.Switch to Airfield` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Action#112 (112) p1=0 p2=0 wp=N
    - Action: Reveal around waypoint... (17) p1=0 p2=13 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000036 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov04`] EN="The Ironwing must be captured. We need to get its control codes from the Airbase." ZH="“我们” 必须拿下铁翼， 但首先需要从空军基地里获得控制码。" wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov05`] EN="The Epsilon forces are persistently following Our task force, so We must act swiftly." ZH="“我们” 得速战速决， 厄普西隆的部队仍然在追击云茹的小队。" wp=A
    - Action: Action#131 (131) p1=9 p2=AIRB_1 wp=120
    - Action: Reveal around waypoint... (17) p1=0 p2=110 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000333 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=N
  - `[01000036] [Intro]5a.Switch to IronCurtain` (house=Latin, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Turn on building (62) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=O
    - Action: Reveal around waypoint... (17) p1=0 p2=14 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000038 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov06`] EN="There is an Iron Curtain at this location. It shields everything around the Ironwing." ZH="注意这片区域内的铁幕装置， 它保护着铁翼周围的一切。" wp=A
    - Action: Action#131 (131) p1=9 p2=DUMMY_1 wp=120
    - Action: Enable Trigger... (53) p1=2 p2=01000119 wp=A
    - Action: Action#129 (129) p1=11 p2=47 wp=77
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=O
    - Action: Disable Trigger... (54) p1=2 p2=01000036 wp=A
    - Attached: Structure:DUMMY_1@(165,75)
  - `[01000038] [Intro]6a.Switch to Base` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Action#112 (112) p1=0 p2=0 wp=M
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000040 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov07`] EN="Once Yunru reaches the Ironwing, she will leave the area immediately." ZH="一旦云茹成功登上铁翼， 她就可以快速逃离这片区域。" wp=A
  - `[01000046] [OTHER]/CN Missile Mental` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Attached: Structure:CAMISL@(175,71)
  - `[01000052] [Difficulty]Hard` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:dhard`] EN="Difficulty: Mental" ZH="难度： 终结" wp=A
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Attached: Structure:CAAERO@(85,52), Structure:CAACAD@(152,57), Structure:CAHMCH@(149,103)
  - `[01000153] [Ob1]Air Power Warning` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Enable Trigger... (53) p1=2 p2=01000147 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov14`] EN="We should prepare to face Kirov Airships. More anti-air weapons will be required." ZH="我们应该做好面对基洛夫飞艇的准备， 我们需要更多的防空武器。" wp=A
  - `[01000155] [Ob1]Tech Reinforcement Pad Hint` (house=Neutral, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Reveal around waypoint... (17) p1=0 p2=47 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=AV
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov17`] EN="Capturing the Tech Reinforcement Pad will provide Us with additional forces." ZH="占领科技增援平台可以让 “我们” 定期获得一定数量的援军。" wp=A
    - Action: Action#131 (131) p1=9 p2=CATPAD wp=60
    - Attached: Structure:CATPAD@(96,152)
  - `[01000157] [Ob1]Brainwashed Russia Warning` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov18`] EN="WARNING - Russian forces incoming! They're most likely controlled by Yuri too." ZH="警告 - 苏俄部队来袭 ！ 看来他们也被尤里控制了。" wp=A
    - Action: Reinforcement (Team)... (7) Team=01000175(MWF 57) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000166(Russia Paradrop Gars) wp=A
    - Action: Change House... (14) p1=0 p2=3 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=BA
    - Action: Enable Trigger... (53) p1=2 p2=01000279 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=52 wp=A
    - Attached: Structure:CAPOWR@(21,120), Structure:CAREFN@(27,133), Structure:CAPOWR@(26,116), Structure:CAART@(33,128), Structure:CASTRF@(26,121)
  - `[01000173] AI Russia` (house=USSR, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Production Begins (3) p1=0 p2=3 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=3 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=3 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=M
  - `[01000176] [Ob1]Brainwashed Russia Barracks` (house=USSR, disabled=false)
    - Event: Building exists... (32) params=["43"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=BC
  - `[01000187] [Ob2]Capture Airfield` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Local Set... (56) p1=0 p2=4 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000189 wp=A
    - Action: Play sound effect... (19) p1=7 p2=TechAirportSelect wp=A
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=SpyUplinkOn wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000238 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov20`] EN="The Airbase has been captured. We will extract the Ironwing control codes soon." ZH="空军基地已被占领， “我们” 很快就可以获得铁翼的控制码了。" wp=A
    - Attached: Structure:AIRB_1@(116,17)
  - `[01000197] [Ob2/F]Switch to Yunru` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Action#112 (112) p1=0 p2=0 wp=AO
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000207(YUNRU TF) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov21`] EN="Yunru has now arrived with her Jackal at the location of the original base." ZH="云茹与她的豺狼突击载具已到达初始基地的所在地。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=AO
    - Action: Enable Trigger... (53) p1=2 p2=01000353 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
  - `[01000212] [WIN]ACTUALLY WIN` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Winner is... (1) p1=0 p2=9 wp=A
  - `[01000271] [TEAM]F/Nuwa Cannon A` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=AO
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Action: Reinforcement (Team)... (7) Team=01000267(EMPR 74-76) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000268(EMPR 75-77) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000275 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov23`] EN="Heavy firepower is needed. We were able to get Nuwa Cannons to this location." ZH="重型火力必不可少， “我们” 设法把一些女娲加农炮带到了这里。" wp=A
  - `[01000289] [Ob1]Chinese Nuke (obsolete)` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["180"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=81 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAMISL wp=CD
    - Action: Text Trigger... (11) CSF[`mission:fcov24`] EN="WARNING - PsiCorps has deployed an unidentified device in the field!" ZH="警告 - 心灵军团建造了一座不明建筑物 ！" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000468 wp=A
  - `[01000291] [Ob1]Nuke Missile Unlock` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["200"]
    - Action: Text Trigger... (11) CSF[`mission:fcov25`] EN="We might have to deploy a Nuclear Missile Silo of Our own to clear the path." ZH="“我们” 也需要建造一座核弹发射井去对付敌人。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000293 wp=A
  - `[01000293] [Ob1]Nuke Missile Unlock Real` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Action#106 (106) p1=9 p2=NAMISL wp=10
    - Action: Play speech... (21) p1=6 p2=EVA_NewTechnologyAcquired wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000295 wp=A
  - `[01000295] [Ob1]Nuke Missile Flash` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Action#114 (114) p1=0 p2=0 wp=A
    - Action: Action#115 (115) p1=9 p2=NAMISL wp=120
  - `[01000339] [Ob3]Yunru Arrived` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["5"]
    - Action: Action#112 (112) p1=0 p2=0 wp=N
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Create Team... (4) Team=01000332(Ironwing Ground) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov27`] EN="We are now fully in control of the Ironwing. Yunru must get inside." ZH="铁翼喷气机已经完全归 “我们” 控制了， 现在得让云茹登机。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000341 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000345 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000201 wp=A
  - `[01000341] [Ob3]Objective Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov28`] EN="Objective 4: Get Yunru on the Ironwing." ZH="任务目标四： 让云茹登上铁翼喷气机" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=N
    - Action: Enable Trigger... (53) p1=2 p2=01000343 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000347 wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
  - `[01000343] [Ob3]Objective R` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["450"]
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=N
    - Action: Text Trigger... (11) CSF[`mission:fcov28`] EN="Objective 4: Get Yunru on the Ironwing." ZH="任务目标四： 让云茹登上铁翼喷气机" wp=A
  - `[01000345] [Ob3]Stop AI` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Chem Strike At... (75) p1=0 p2=3 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=5 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=6 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=14 wp=A
  - `[01000347] [Ob3]Switch to Yunru Start` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Action#112 (112) p1=0 p2=0 wp=AO
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000349 wp=A
  - `[01000351] [LOST]Yunru Killed` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU"]
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000151 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov30`] EN="Yunru has been killed - MISSION FAILED" ZH="云茹牺牲了 - 任务失败" wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
  - `[01000359] [Ob3]Yunru Gets in` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fcov29`] EN="Yunru has safely boarded the hypersonic jet." ZH="云茹已成功登上超音速喷气机。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000357 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000343 wp=A
    - Action: Local Set... (56) p1=0 p2=9 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000236 wp=A
    - Attached: Unit:CIVP@(124,22)
  - `[01000394] [Ob1]Chinese Iron` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["120"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAIRON wp=CD
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov32`] EN="WARNING - Another Iron Curtain Device has been detected!" ZH="警告 - “我们” 侦测到了另一座铁幕装置 ！" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000396 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000468 wp=A
  - `[01000396] [Ob1]Chinese Iron_Text` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Text Trigger... (11) CSF[`mission:fcov33`] EN="It seems unrelated to Our objective's location. They must plan to use it on tanks." ZH="看来这座铁幕装置和 “我们” 的目标无关， 他们一定是打算用来保护载具。" wp=A
  - `[01000414] [Ob1]Beacon Built.....` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000060 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000422 wp=A
    - Action: Make Enemy... (38) p1=0 p2=6 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000418 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000416 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000424 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000545 wp=A
    - Action: Make Enemy... (38) p1=0 p2=3 wp=A
    - Action: Make Enemy... (38) p1=0 p2=5 wp=A
  - `[01000416] [OTHER]Beacon Destroyed` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Event: Tech type does not exist (61) params=["0","NAPSYB"]
    - Action: Text Trigger... (11) CSF[`mission:fcov19`] EN="WARNING - PsiCorps is launching an attack with its mind-controlled forces!" ZH="警告 - 心灵军团已经呼叫了由心灵控制部队组成的援军 ！" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000567 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000559 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000569 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000571 wp=A
    - Action: Timer Stop (24) p1=0 p2=0 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=EK
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=EV
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=EW
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=EX
    - Action: Destroy Trigger... (12) p1=2 p2=01000539 wp=A
  - `[01000418] [Ob1]DO NOT destroy Beacon_Text` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=EK
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=140 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov36`] EN="We can complete Our mission fast or destroy the Psychic Beacon. Intel suggests" ZH="“我们” 要么快速地完成任务， 要么摧毁那座心灵信标。 情报显示" wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov37`] EN="there are more mind-controlled forces nearby. They might interfere if We destroy it." ZH="这附近还有被心灵控制的部队， 摧毁信标也许会导致他们的袭击。" wp=A
  - `[01000420] [TEAM]RU/Additional Forces` (house=Guild1, disabled=true)
    - Event: Mission Timer Expired (14) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=AirRaidSiren wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=AO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000186(Your Finale) wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ArmorBattallianDetected wp=A
  - `[01000422] [Ob1]Cover the map` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Attached: Structure:CABANK@(206,113)
  - `[01000424] [Ob1]Beacon Built_Text` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Enable Trigger... (53) p1=2 p2=01000412 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov35`] EN="WARNING - PsiCorps has constructed a Psychic Beacon!" ZH="警告 - 心灵军团建立了一座心灵信标 ！" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
  - `[01000426] [Ob1]Build a Beacon` (house=PsiCorpsAI, disabled=false)
    - Event: Tech type exists (60) params=["1","YACNST"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPSYB wp=EK
    - Action: Enable Trigger... (53) p1=2 p2=01000434 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000046 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000442 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000287 wp=A
    - Action: Timer Set... (27) p1=0 p2=4800 wp=A
    - Action: Timer Start (23) p1=0 p2=0 wp=A
    - Action: Text Trigger (Message/CSF)... (103) CSF[`mission:fcov41`] EN="Our forces will fall to the Psychic Beacon in:" ZH="距离 “我们” 的部队受到心灵信标影响还有：" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000414 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000539 wp=A
  - `[01000432] [OTHER]PC Low Power` (house=UnitedStates, disabled=false)
    - Event: Low Power... (30) params=["6"]
    - Action: Action#146 (146) p1=11 p2=8 wp=-9999
    - Action: Disable Trigger... (54) p1=2 p2=01000432 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000460 wp=A
  - `[01000434] [OTHER]Auto Heal` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Attached: Structure:CATHOSP@(217,145)
  - `[01000448] AI Chinese` (house=Chinese, disabled=false)
    - Event: Elapsed Time... (13) params=["300"]
    - Action: Production Begins (3) p1=0 p2=5 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=5 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=5 wp=A
  - `[01000453] [TEAM]F/Engineers Airport` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=N
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000455(Player Engineers) wp=N
    - Action: Text Trigger... (11) CSF[`mission:fcov38`] EN="A team of Engineers will be paradropped right near the Airbase with control codes." ZH="一队工程师会被空降在有控制码的空军基地附近。" wp=A
  - `[01000460] [OTHER]PC Full Power` (house=UnitedStates, disabled=true)
    - Event: Built object (Ares/YR) (58) params=["6"]
    - Action: Action#146 (146) p1=11 p2=8 wp=9999
    - Action: Enable Trigger... (53) p1=2 p2=01000432 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000460 wp=A
  - `[01000466] [Ob1]Epsilon ConYard Fix_2` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Event: Entered by (unit/type)... (57) params=["54"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YACNST wp=AF
  - `[01000468] [Ob1]Dominator` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPPET wp=EQ
    - Action: Reveal around waypoint... (17) p1=0 p2=146 wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov24`] EN="WARNING - PsiCorps has deployed an unidentified device in the field!" ZH="警告 - 心灵军团建造了一座不明建筑物 ！" wp=A
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Action#146 (146) p1=11 p2=8 wp=500
    - Attached: Structure:CAAIRP@(210,97), Structure:CAPP@(212,109), Structure:CAPP@(212,106)
  - `[01000537] [Ob1]Chinese Low Power` (house=Chinese, disabled=false)
    - Event: Low Power... (30) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fcov39`] EN="They are low on power, but the Iron Curtain seems to be powered independently." ZH="中国基地已经电力不足了， 不过那台铁幕装置似乎有独立的电力供给。" wp=A
  - `[01000539] [LOST]Beacon Activated` (house=PsiCorpsAI, disabled=true)
    - Event: Mission Timer Expired (14) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000428 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000436 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000438 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000541 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fcov40`] EN="Psychic Beacon has been activated - MISSION FAILED" ZH="心灵信标启动了 - 任务失败" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000151 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000535 wp=A
  - `[01000543] [OTHER]Auto Repair` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Attached: Structure:CAMACH@(167,147)
  - `[01000545] [Ob1]Beacon 20 mins` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3600"]
    - Action: Play speech... (21) p1=6 p2=EVA_20MinutesRemaining wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000547 wp=A
  - `[01000547] [Ob1]Beacon 10 mins` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["600"]
    - Action: Play speech... (21) p1=6 p2=EVA_10MinutesRemaining wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000549 wp=A
  - `[01000549] [Ob1]Beacon 5 mins` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Action: Play speech... (21) p1=6 p2=EVA_5MinutesRemaining wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000551 wp=A
  - `[01000551] [Ob1]Beacon 4 mins` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Play speech... (21) p1=6 p2=EVA_4MinutesRemaining wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000553 wp=A
  - `[01000553] [Ob1]Beacon 3 mins` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Play speech... (21) p1=6 p2=EVA_3MinutesRemaining wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000555 wp=A
  - `[01000555] [Ob1]Beacon 2 mins` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Play speech... (21) p1=6 p2=EVA_2MinutesRemaining wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000557 wp=A
  - `[01000557] [Ob1]Beacon 1 min` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Play speech... (21) p1=6 p2=EVA_1MinuteRemaining wp=A
  - `[01000598] [OTHER]/Devil 1 Start` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000596(Red Devil) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
  - `[01000600] [OTHER]/Devil 2 Dead` (house=Guild1, disabled=true)
    - Event: Tech type does not exist (61) params=["0","CTECHM"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000600 wp=A
    - Action: Add 1-time Special Weapon... (33) p1=0 p2=48 wp=A

### FEMPIRE — Foehn Origins: Tainted Empire (焚风任务03：帝国飘摇)
- Source: `expandmo97.mix/FEMPIRE.MAP`
- Stats: 427 triggers, 90 text actions, 171 secret/easter-egg candidate triggers, 154 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `Yunru Arrive,0` (set=0, clear=0, check=1)
  - Var 1: `Arrive 77,0` (set=1, clear=0, check=1)
  - Var 2: `Yunru Team Created,0` (set=0, clear=0, check=1)
  - Var 3: `Yunru Enter,0` (set=0, clear=0, check=1)
  - Var 4: `Comm Tower 102 Capture,0` (set=1, clear=0, check=2)
  - Var 5: `Comm Tower 103 Capture,0` (set=1, clear=0, check=2)
  - Var 6: `Dome 01,0` (set=1, clear=0, check=1)
  - Var 7: `Dome 02,0` (set=1, clear=0, check=1)
  - Var 8: `Dome 03,0` (set=1, clear=0, check=1)
  - Var 9: `Dome 04,0` (set=1, clear=0, check=1)
  - Var 10: `China NR Destory 1,0` (set=1, clear=0, check=3)
  - Var 11: `China NR Destory 2,0` (set=1, clear=0, check=3)
  - Var 12: `China NR Destory 3,0` (set=1, clear=0, check=3)
  - Var 13: `PC Come Out,0` (set=0, clear=1, check=1)
  - Var 14: `Spy Arrive,0` (set=0, clear=0, check=1)
  - Var 15: `Player Enter 01,0` (set=2, clear=0, check=1)
  - Var 16: `Player Enter 02,0` (set=2, clear=0, check=1)
  - Var 17: `China_Front Destroyed,0` (set=1, clear=0, check=8)
  - Var 18: `MC3 Free,0` (set=1, clear=0, check=1)
  - Var 19: `MC2 Free,0` (set=1, clear=0, check=1)
  - Var 20: `MC1 Free,0` (set=1, clear=0, check=1)
  - Var 21: `Attack PC 01,0` (set=2, clear=0, check=1)
  - Var 22: `Attack PC 02,0` (set=2, clear=0, check=1)
  - Var 23: `Attack PC2 01,0` (set=2, clear=0, check=1)
  - Var 24: `Attack PC2 02,0` (set=2, clear=0, check=1)
  - Var 25: `S2 Domin Destroy,0` (set=1, clear=0, check=2)
  - Var 26: `S3 Domin Destroy,0` (set=1, clear=0, check=2)
  - Var 27: `PC Destroy,0` (set=1, clear=0, check=2)
  - Var 28: `PC2 Destroy,0` (set=1, clear=0, check=2)
  - Var 29: `HQ Destroy,0` (set=1, clear=0, check=2)
  - Var 30: `Lightning Start,0` (set=1, clear=0, check=1)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000000] [_DEBUG] Reveal` (house=PsiCorps2, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: Resize Player View... (40) p1=0 p2=0 wp=A
    - Action: All Change House... (36) p1=0 p2=9 wp=LQ
  - `[01000002] [Setting] Change to Chinese` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Attached: Structure:NATEK@(130,208), Structure:NAWEAP@(108,201), Structure:NAWEAP@(108,196), Structure:NACNST@(129,186), Structure:CAART@(124,178), Structure:CASAM@(148,196), Structure:CAART@(170,197), Structure:CAOILD@(178,217), Structure:CAART@(151,178), Structure:CAOILD@(180,215)
  - `[01000040] [Intro] 05` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Reveal around waypoint... (17) p1=0 p2=19 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym01`] EN="The Ironwing has made it possible for Yunru to reach Hidaka in Japan in record time." ZH="铁翼喷气机让云茹得以在短时间内到达日本的日高山脉。" wp=A
    - Action: Reinforcement (Team)... (7) Team=01000024(Kappa 6-18) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000025(Kappa 7-19) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000026(Kappa 8-17) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000027(Kappa 9-16) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=10 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=11 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=13 wp=A
  - `[01000042] [Intro] 06` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Text Trigger... (11) CSF[`mission:fasym02`] EN="All K.I. facilities here, which are secretly allied with Us, have been put on lockdown." ZH="这里所有的金川工业设施都与 “我们” 有着秘密的盟约， 但它们现在都被封锁了。" wp=A
  - `[01000044] [Intro] 07` (house=China_S, disabled=false)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Action#112 (112) p1=0 p2=0 wp=U
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Create Team... (4) Team=01000056(Qilin 24) wp=A
    - Action: Create Team... (4) Team=01000057(Qilin 25) wp=A
    - Action: Create Team... (4) Team=01000058(Nuwa 26) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym03`] EN="After the recent attacks, the Chinese have fortified their positions in occupied Japan." ZH="为了应对最近的一系列入侵， 中国加固了他们在日本占领区的据点。" wp=A
    - Action: Make Enemy... (38) p1=0 p2=24 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym04`] EN="Our connection to these labs was cut, We must retrieve the new K.I. tech ourselves." ZH="“我们” 与这些实验室的联络也被切断， 因此， “我们” 得自己来回收金川工业的实验型科技。" wp=A
  - `[01000111] [Intro] 10` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Reinforcement (Team)... (7) Team=01000102(Driller 43) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000098(Shadow to 22) wp=AN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000098(Shadow to 22) wp=AO
    - Action: Reinforcement (Team)... (7) Team=01000101(Driller 42) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000098(Shadow to 22) wp=AO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000100(Mastermind to 22) wp=AM
  - `[01000118] [Ob1] Get to Shore` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fasym13`] EN="WARNING - The front entrance is heavily guarded. We should find another way." ZH="警告 - 基地入口被严密防守着， “我们” 也许应该另寻出路。" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=56 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=BE
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Play Anim At... (41) p1=0 p2=477 wp=BE
    - Action: Enable Trigger... (53) p1=2 p2=01000147 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000151 wp=A
    - Attached: CellTag:126032@(32,126), CellTag:127032@(32,127), CellTag:128032@(32,128), CellTag:128033@(33,128), CellTag:129033@(33,129), CellTag:129034@(34,129), CellTag:130034@(34,130), CellTag:130035@(35,130), CellTag:130036@(36,130), CellTag:131036@(36,131), CellTag:132036@(36,132), CellTag:133036@(36,133), CellTag:134036@(36,134), CellTag:135036@(36,135), CellTag:135037@(37,135), CellTag:135038@(38,135), CellTag:136038@(38,136), CellTag:137038@(38,137), CellTag:138038@(38,138), CellTag:139038@(38,139), CellTag:140036@(36,140), CellTag:140037@(37,140), CellTag:140038@(38,140), CellTag:141036@(36,141), CellTag:142036@(36,142), CellTag:143036@(36,143), CellTag:144036@(36,144), CellTag:145035@(35,145), CellTag:145036@(36,145), CellTag:146035@(35,146), CellTag:147034@(34,147), CellTag:147035@(35,147)
  - `[01000119] [Intro] 13` (house=Pacific, disabled=false)
    - Event: Elapsed Time... (13) params=["38"]
    - Action: Action#112 (112) p1=0 p2=0 wp=AW
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym05`] EN="Over the last months China adapted Allied Tech Centers. We must reach this one." ZH="过去几个月， 中国改良了一些盟军的科技中心。 “我们” 必须到达这片区域的那座。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000123 wp=A
    - Action: Make Ally... (37) p1=0 p2=9 wp=A
    - Action: Make Ally... (37) p1=0 p2=21 wp=A
  - `[01000121] [Intro] 15` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["50"]
    - Action: Text Trigger... (11) CSF[`mission:fasym07`] EN="The defenses at the shore must be eliminated for Yunru to arrive." ZH="岸边的防御设施必须被清除， 以确保云茹的安全到达。" wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=4 wp=CU
    - Action: Reveal around waypoint... (17) p1=0 p2=49 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=10 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=11 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=13 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=19 wp=A
  - `[01000129] [Ob1] Clean Shore` (house=Yunru, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fasym09`] EN="The shore is clear. The Ironwing will be there soon." ZH="岸边已被肃清， 铁翼很快就会到达。" wp=A
    - Action: Reinforcement (Team)... (7) Team=01000158(China_Ob1 Para 1) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001237 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=BD
    - Action: Timer Set... (27) p1=0 p2=30 wp=A
    - Action: Timer Start (23) p1=0 p2=0 wp=A
    - Action: Text Trigger (Message/CSF)... (103) CSF[`mission:fasym66`] EN="Yunru arrives in:" ZH="距离云茹到达时间：" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000513 wp=A
    - Attached: Structure:NABNKR@(37,141), Structure:NABNKR@(37,133), Structure:NALASR@(32,134), Structure:NALASR@(32,141), Structure:NABNKRR@(30,126)
  - `[01000133] [Ob1] Yunru Arrive` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fasym10`] EN="Yunru must reach the Adapted Tech Center to retrieve the research from it." ZH="云茹必须安全到达改良科技中心并从其中回收科技。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=BD
    - Action: Play sound effect... (19) p1=7 p2=YunruSelect wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000138 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000159(China_Ob1 Para 2) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000308 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000619 wp=A
  - `[01000138] [Failed] Yunru Die` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU"]
    - Action: Text Trigger... (11) CSF[`mission:fasym11`] EN="Yunru has been killed - MISSION FAILED" ZH="云茹牺牲了 - 任务失败" wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000142 wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000304 wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
  - `[01000192] [Ob1] Reveal 77` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=77 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=BZ
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Local Set... (56) p1=0 p2=1 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000196 wp=A
    - Attached: CellTag:108063@(63,108), CellTag:108064@(64,108), CellTag:108065@(65,108)
  - `[01000202] [Ob1] China_Ob1 Reinfo` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reinforcement (Team)... (7) Team=01000200(China_Ob1 Tanks 1) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000204 wp=A
    - Attached: CellTag:112070@(70,112), CellTag:112071@(71,112), CellTag:113068@(68,113), CellTag:113069@(69,113), CellTag:113070@(70,113), CellTag:114068@(68,114), CellTag:115068@(68,115), CellTag:116068@(68,116), CellTag:117068@(68,117), CellTag:118068@(68,118)
  - `[01000214] [Ob1_C1] Yunru Arrive Base` (house=Yunru, disabled=false)
    - Event: Entered by... (1) params=["21"]
    - Action: Enable Trigger... (53) p1=2 p2=01000217 wp=A
    - Attached: CellTag:129065@(65,129), CellTag:129066@(66,129), CellTag:129067@(67,129), CellTag:129068@(68,129), CellTag:129069@(69,129), CellTag:129070@(70,129), CellTag:129071@(71,129), CellTag:129072@(72,129), CellTag:129073@(73,129), CellTag:129074@(74,129), CellTag:129075@(75,129), CellTag:130065@(65,130), CellTag:130075@(75,130), CellTag:131065@(65,131), CellTag:131075@(75,131), CellTag:131076@(76,131), CellTag:131077@(77,131), CellTag:131078@(78,131), CellTag:131079@(79,131), CellTag:131080@(80,131), CellTag:132065@(65,132), CellTag:132080@(80,132), CellTag:133065@(65,133), CellTag:133080@(80,133), CellTag:133081@(81,133), CellTag:134065@(65,134), CellTag:134081@(81,134), CellTag:135065@(65,135), CellTag:135081@(81,135), CellTag:136065@(65,136), CellTag:136081@(81,136), CellTag:137065@(65,137), CellTag:137081@(81,137), CellTag:138065@(65,138), CellTag:138080@(80,138), CellTag:138081@(81,138), CellTag:139065@(65,139), CellTag:139080@(80,139), CellTag:140065@(65,140), CellTag:140080@(80,140), CellTag:141065@(65,141), CellTag:141080@(80,141), CellTag:142065@(65,142), CellTag:142080@(80,142), CellTag:143065@(65,143), CellTag:143080@(80,143), CellTag:144064@(64,144), CellTag:144065@(65,144), CellTag:144080@(80,144), CellTag:145064@(64,145), CellTag:145080@(80,145), CellTag:146064@(64,146), CellTag:146080@(80,146), CellTag:147064@(64,147), CellTag:147080@(80,147), CellTag:148064@(64,148), CellTag:148080@(80,148), CellTag:148081@(81,148), CellTag:149060@(60,149), CellTag:149061@(61,149), CellTag:149062@(62,149), CellTag:149063@(63,149), CellTag:149064@(64,149), CellTag:149081@(81,149), CellTag:150081@(81,150), CellTag:151081@(81,151), CellTag:152081@(81,152), CellTag:153081@(81,153)
  - `[01000217] [Ob1_C1] Create Yunru Team` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Create Team... (4) Team=01000219(Yunru Enter HQ) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000217 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000367 wp=A
  - `[01000220] [Ob1_C1] Yunru has Entered` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["3"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000138 wp=A
    - Action: Fire Sale... (9) p1=0 p2=14 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000176 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000202 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000192 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000162 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000165 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000222 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000066 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000398 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000400 wp=A
  - `[01000222] [Ob1_C1] Defense` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Text Trigger... (11) CSF[`mission:fasym16`] EN="Yunru has reached the Tech Center. The defense system is now under Our control." ZH="云茹到达了科技中心， 前哨站的防御系统现在归 “我们” 控制了。" wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000233 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000224 wp=A
    - Attached: Infantry:ENGINEER@(75,141), Infantry:ENGINEER@(75,142), Infantry:ENGINEER@(75,140), Infantry:SUPR@(77,134), Infantry:SUPR@(75,134), Infantry:ENGINEER@(75,139), Unit:HOWI@(68,144), Unit:HOWI@(68,136), Unit:HOWI@(67,140), Unit:BLZZ@(68,142), Unit:BLZZ@(68,138), Unit:KTNK@(79,145), Unit:KTNK@(79,142), Unit:KTNK@(63,157), Unit:KTNK@(69,160), Unit:KTNK@(72,133), Structure:GAPOWR@(79,136), Structure:ATESLA@(79,147), Structure:ATESLA@(79,140), Structure:ATESLA@(70,130), Structure:ATESLA@(74,130), Structure:ATESLA@(66,143), Structure:ATESLA@(66,136), Structure:GAPILL@(64,143), Structure:GAPILL@(64,136), Structure:GAPILL@(81,146), Structure:GAPILL@(81,141), Structure:GAPOWR@(79,134), Structure:GAPOWR@(79,151), Structure:GAPOWR@(79,149), Structure:ATESLA@(66,159), Structure:ATESLA@(72,159), Structure:GAPILL@(67,161), Structure:GAPILL@(71,161), Structure:GAGUN@(82,149), Structure:GAGUN@(82,138), Structure:NASAM@(78,153), Structure:NASAM@(74,159), Structure:NASAM@(65,157), Structure:NASAM@(79,132), Structure:NASAM@(70,134), Structure:GAGUN@(74,128), Structure:GAGUN@(64,138), Structure:GAGUN@(64,141)
  - `[01000224] [Ob1_2] Start` (house=Pacific, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym17`] EN="The building must be protected from enemy attacks until the technology is retrieved." ZH="必须从敌军的进攻中保护科技中心， 直至科技被回收完成。" wp=A
    - Action: All to Hunt (6) p1=0 p2=14 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=AW
    - Action: Action#131 (131) p1=9 p2=GATECH wp=60
    - Action: Make Enemy... (38) p1=0 p2=14 wp=A
    - Action: Make Enemy... (38) p1=0 p2=17 wp=A
    - Action: Make Enemy... (38) p1=0 p2=5 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000235 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000237 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000239 wp=A
  - `[01000237] [Ob1_2] China_Ob1 Wave 1 End` (house=UnitedStates, disabled=true)
    - Event: Destroyed, Units, All (9) params=["14"]
    - Action: Reinforcement (Team)... (7) Team=01000255(China_Ob1 Halftrack 85) wp=CH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000242(China_Ob1 Inf to 86) wp=CJ
    - Action: Reinforcement (Team)... (7) Team=01000243(China_Ob1 Tanks to 86) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000247 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000257(China_Ob1 Para 1) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000258(China_Ob1 Para 2) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000259 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000265 wp=A
  - `[01000265] [Ob1_2] More Enemy` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["45"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000264(Gyro vs HQ) wp=CO
    - Action: Reinforcement (Team)... (7) Team=01000267(Pyro Tesla vs 86) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000270(Armadillo Attack) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000276 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000278 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000243(China_Ob1 Tanks to 86) wp=A
  - `[01000283] [Ob1_2] Final Attack` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Text Trigger... (11) CSF[`mission:fasym19`] EN="The Chinese Kirov Airships are in flight. None can reach the Tech Center." ZH="侦测到中国的基洛夫飞艇 ！ 不能让它们接近科技中心 ！" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000259 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000285(Arma vs 86) wp=CA
    - Action: Enable Trigger... (53) p1=2 p2=01001362 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000287(Nuwa 85) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000257(China_Ob1 Para 1) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000258(China_Ob1 Para 2) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000290(China_Ob1 Kirov vs HQ) wp=CH
    - Action: Enable Trigger... (53) p1=2 p2=01000291 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000286(Nuwa vs 84) wp=BY
    - Action: Enable Trigger... (53) p1=2 p2=01000293 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=LA
    - Action: Enable Trigger... (53) p1=2 p2=01001193 wp=A
  - `[01000293] [Ob1_C2] Complete` (house=UnitedStates, disabled=true)
    - Event: Destroyed, Units, All (9) params=["14"]
    - Action: Text Trigger... (11) CSF[`mission:fasym20`] EN="Objective complete. Yunru has successfully retrieved the tech from the lab." ZH="目标完成， 云茹成功回收了科技。" wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Ares/MO: Message / Banner / Custom (113) p1=0 p2=9 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000306 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000351 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000140 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000310 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001362 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000400 wp=A
  - `[01000302] [Setting] Yunru Elite` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=21 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000302 wp=A
    - Attached: Structure:CAACAD@(130,264)
  - `[01000308] [Ob1] Earthquake Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Text Trigger... (11) CSF[`mission:fasym21`] EN="This is a seismically active area, We cannot use the quake weaponry here." ZH="这里是地质活跃区域， “我们” 不能在这里使用地震武器。" wp=A
  - `[01000327] [Ob1 To Ob2] 07` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Action#112 (112) p1=0 p2=0 wp=AW
    - Action: Reinforcement (Team)... (7) Team=01000326(Yunru Leave) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym26`] EN="Yunru will leave the area once access to all K.I. buildings in the area is enabled." ZH="云茹将会离开这片区域， 这里所有的金川工业建筑现在归“我们”控制了。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000329 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Action#131 (131) p1=9 p2=GATECH wp=120
    - Action: Reinforcement (Team)... (7) Team=01000324(Ironwing Fly By) wp=A
    - Action: Play sound effect... (19) p1=7 p2=FultonMake wp=A
  - `[01000329] [Ob1 To Ob2] 08` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym27`] EN="There are several of their outposts controlled by Yuri's Psychic Beacons nearby." ZH="这片区域有一些被尤里的心灵信标控制的前哨基地。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000331 wp=A
  - `[01000337] [Ob2_PC] Low Power 1` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000339 wp=A
    - Attached: Structure:YAPOWRB@(162,41), Structure:YAPOWRB@(162,44), Structure:YAPOWRB@(159,41), Structure:YAPOWRB@(159,44), Structure:YAPOWRB@(149,50), Structure:YAPOWRB@(146,50), Structure:YAPOWRB@(143,50), Structure:YAPOWRB@(131,24), Structure:YAPOWRB@(157,25), Structure:YAPOWRB@(160,28), Structure:YAPOWRB@(131,21)
  - `[01000339] [Ob2_PC] Low Power 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:FATRAP@(227,168)
  - `[01000341] [AI] PsiCorps` (house=PsiCorps, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Production Begins (3) p1=0 p2=6 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=6 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=6 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=DC
    - Action: Enable Trigger... (53) p1=2 p2=01000709 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001081 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001075 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001065 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000343] [AI] PsiCorps2` (house=PsiCorps2, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Production Begins (3) p1=0 p2=18 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=18 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=18 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=DB
    - Action: Enable Trigger... (53) p1=2 p2=01000722 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001085 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001079 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000345] [AI] China` (house=Chinese, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Production Begins (3) p1=0 p2=5 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=5 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=5 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=DD
    - Action: Enable Trigger... (53) p1=2 p2=01000576 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000669 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000752 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000736 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000347] [AI] China_Front` (house=China_Front, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Production Begins (3) p1=0 p2=17 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=17 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001164 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=DD
    - Action: Enable Trigger... (53) p1=2 p2=01000421 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=17 wp=A
    - Action: Make Enemy... (38) p1=0 p2=25 wp=A
    - Action: Make Enemy... (38) p1=0 p2=26 wp=A
  - `[01000367] [Ob1_C1] Create Yunru Team 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Event: Local is clear... (37) params=["2"]
    - Action: Destroy Team... (5) Team=01000219(Yunru Enter HQ) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000217 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000367 wp=A
  - `[01000373] [DE_Ob1] Kill Obstacle` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Infantry:DESOR@(131,211), Unit:EMPR@(131,215), Unit:CTNK@(138,216), Unit:CTNK@(124,216), Unit:SENT@(137,207), Unit:SENT@(125,207), Unit:ARMA@(114,217), Unit:SENT@(141,223), Unit:SENT@(122,223), Unit:MIND@(242,129), Unit:MIND@(129,31), Unit:MIND@(136,28), Unit:MIND@(139,28), Unit:MIND@(146,31), Unit:MARA@(158,58), Unit:MARA@(162,58), Unit:MIND@(242,126), Unit:DEVO@(185,75), Unit:DEVO@(185,78), Unit:MARA@(228,138), Unit:MARA@(230,138), Unit:MIND@(238,136), Unit:MIND@(239,119), Unit:YAHCR@(249,128), Unit:YAHCR@(249,126), Unit:CTNK@(126,224), Unit:MIND@(168,55), Unit:SHADOW@(174,84), Unit:SHADOW@(175,91), Unit:CTNK@(137,224), Unit:MIND@(147,56), Unit:SHADOW@(175,94), Unit:SHADOW@(185,115), Unit:SHADOW@(191,113), Unit:SHADOW@(198,111), Unit:SHADOW@(218,126), Unit:SHADOW@(218,130), Unit:DEVO@(195,67), Unit:DEVO@(198,67), Unit:MIND@(174,44), Unit:MARA@(174,47), Unit:MARA@(174,41)
  - `[01000394] [Ob2] Future Tank Enable` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["40"]
    - Action: Action#106 (106) p1=9 p2=AHVYBOT wp=10
    - Action: Enable Trigger... (53) p1=2 p2=01000396 wp=A
    - Action: All to Hunt (6) p1=0 p2=23 wp=A
    - Action: All to Hunt (6) p1=0 p2=24 wp=A
  - `[01000396] [Ob2] Future Tank Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Text Trigger... (11) CSF[`mission:fasym35`] EN="This facility has blueprints for the Future Tank X-0. It can now be mass-produced." ZH="这座设施有未来坦克X-0的蓝图， “我们” 现在可以量产它了。" wp=A
    - Action: Action#114 (114) p1=0 p2=3 wp=A
    - Action: Action#115 (115) p1=9 p2=AHVYBOT wp=120
  - `[01000403] [Ob2_Beacon] Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["90"]
    - Action: Text Trigger... (11) CSF[`mission:fasym65`] EN="HINT - Destroying the Beacons will free the mind-controlled Pacific Front troops." ZH="提示 - 摧毁这些心灵信标以解救被控制的太平洋阵线部队。" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=124 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=DU
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000405 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001014 wp=A
  - `[01000405] [Ob2_Beacon] Hint 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reveal around waypoint... (17) p1=0 p2=126 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=DW
    - Action: Enable Trigger... (53) p1=2 p2=01000407 wp=A
  - `[01000407] [Ob2_Beacon] Hint 03` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reveal around waypoint... (17) p1=0 p2=125 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=DV
    - Action: Text Trigger... (11) CSF[`mission:fasym68`] EN="Epsilon has multiple Cloning Vats here, they can use them to overrun Our positions." ZH="厄普西隆在这里也有多座克隆缸， 他们可以用数量来压制 “我们”。" wp=A
  - `[01000415] [Ob2_CN_F] Lower Power` (house=China_Front, disabled=false)
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Turn on building (62) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000417 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000415 wp=A
    - Attached: Structure:FAAREN@(206,191)
  - `[01000417] [Ob2_CN_F] Power Back` (house=China_Front, disabled=true)
    - Event: Building exists... (32) params=["30"]
    - Action: Turn off building (61) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000415 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000417 wp=A
  - `[01000436] [Ob2_Domin] S2 Low Power` (house=PsiCorps_S2, disabled=true)
    - Event: Low Power... (30) params=["6"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Turn on building (62) p1=0 p2=0 wp=MG
    - Action: Enable Trigger... (53) p1=2 p2=01000451 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000436 wp=A
    - Attached: Structure:FAAREN@(245,148)
  - `[01000446] [Ob2_PC2] Low Power 1` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000474 wp=A
    - Attached: Structure:YAPOWRB@(242,120), Structure:YAPOWRB@(241,117), Structure:YAPOWRB@(232,115), Structure:YAPOWRB@(232,118), Structure:YAPOWRB@(241,135), Structure:YAPOWRB@(242,132)
  - `[01000451] [Ob2_Domin] S2 Power On` (house=PsiCorps_S2, disabled=false)
    - Event: Built object (Ares/YR) (58) params=["6"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Turn off building (61) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000436 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000451 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=344 wp=A
  - `[01000453] [Ob2_Domin] S3 Low Power` (house=PsiCorps_S3, disabled=true)
    - Event: Low Power... (30) params=["18"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Turn on building (62) p1=0 p2=0 wp=MH
    - Action: Enable Trigger... (53) p1=2 p2=01000455 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000453 wp=A
    - Attached: Structure:FAAREN@(258,136)
  - `[01000455] [Ob2_Domin] S3 Power On` (house=PsiCorps_S3, disabled=false)
    - Event: Built object (Ares/YR) (58) params=["18"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Turn off building (61) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000453 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000455 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=345 wp=A
  - `[01000461] [Other] Reveal 01` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Local Set... (56) p1=0 p2=6 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000524 wp=A
    - Attached: Structure:CADOME@(97,224)
  - `[01000463] [Other] Reveal 02` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Local Set... (56) p1=0 p2=7 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000524 wp=A
    - Attached: Structure:CADOME@(95,60)
  - `[01000465] [Other] Reveal 03` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Local Set... (56) p1=0 p2=8 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000524 wp=A
    - Attached: Structure:CADOME@(218,91)
  - `[01000467] [Other] Reveal 04` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Local Set... (56) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000524 wp=A
    - Attached: Structure:CADOME@(164,121)
  - `[01000469] [Other] Reveal Real` (house=Guild1, disabled=false)
    - Event: Local is set... (36) params=["6"]
    - Event: Local is set... (36) params=["7"]
    - Event: Local is set... (36) params=["8"]
    - Event: Local is set... (36) params=["9"]
    - Event: Tech type exists (60) params=["1","AHVYBOT2"]
    - Action: Text Trigger... (11) CSF[`mission:fasym39`] EN="We have acquired all codes to Future Tanks Alpha. They're now operational." ZH="“我们” 获得了所有未来坦克阿尔法的控制代码， 它们现在可以正常运作了。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000734 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001281 wp=A
  - `[01000474] [Ob2_PC2] Low Power 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:FATRAP@(236,159)
  - `[01000477] [Ob2_Clone] Kill Cycle` (house=HQ_Clone, disabled=false)
    - Event: Entered by (unit/type)... (57) params=["68"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000894 wp=A
  - `[01000506] [DM_Ob2_Clone] Stalker Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Disable Trigger... (54) p1=2 p2=01000968 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000970 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000972 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000974 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000976 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000978 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000980 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000982 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000984 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000506 wp=A
  - `[01000513] [Ob1] Clean Shore Alter` (house=Yunru, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fasym09`] EN="The shore is clear. The Ironwing will be there soon." ZH="岸边已被肃清， 铁翼很快就会到达。" wp=A
    - Action: Reinforcement (Team)... (7) Team=01000158(China_Ob1 Para 1) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001237 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=BD
    - Action: Timer Set... (27) p1=0 p2=30 wp=A
    - Action: Timer Start (23) p1=0 p2=0 wp=A
    - Action: Text Trigger (Message/CSF)... (103) CSF[`mission:fasym66`] EN="Yunru arrives in:" ZH="距离云茹到达时间：" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000129 wp=A
    - Attached: CellTag:120044@(44,120), CellTag:121044@(44,121), CellTag:121045@(45,121), CellTag:122045@(45,122), CellTag:122046@(46,122), CellTag:123046@(46,123), CellTag:123047@(47,123), CellTag:124047@(47,124), CellTag:124048@(48,124), CellTag:125048@(48,125), CellTag:125049@(49,125), CellTag:126049@(49,126), CellTag:127049@(49,127), CellTag:128049@(49,128), CellTag:129049@(49,129), CellTag:129050@(50,129), CellTag:130050@(50,130), CellTag:130051@(51,130), CellTag:131051@(51,131), CellTag:132051@(51,132), CellTag:133051@(51,133), CellTag:134051@(51,134), CellTag:135051@(51,135), CellTag:136051@(51,136), CellTag:137051@(51,137), CellTag:138051@(51,138), CellTag:139051@(51,139), CellTag:140051@(51,140), CellTag:141051@(51,141), CellTag:142051@(51,142), CellTag:143051@(51,143), CellTag:144051@(51,144), CellTag:144052@(52,144), CellTag:144053@(53,144), CellTag:144054@(54,144), CellTag:144055@(55,144), CellTag:144056@(56,144)
  - `[01000524] [Other] Future Alpha Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fasym70`] EN="HINT - The control codes for these new Future Tanks might be hidden somewhere." ZH="提示 - 这片地区内的某些建筑里或许有未来坦克原型机的控制代码。" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000524 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=GJ
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=GK
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=GM
    - Action: Create Radar Event... (55) p1=0 p2=5 wp=GL
  - `[01000530] [Ob2_Domin] PCS2` (house=PsiCorps_S2, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPPET wp=HQ
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=HZ
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym46`] EN="WARNING - A device identified as a Psychic Dominator has been detected!" ZH="警告 - 一座被称为心灵支配仪的装置出现在了尤里的基地内 ！" wp=A
    - Action: Text Trigger... (11) CSF[`mission:fasym47`] EN="It can take control of human forces, but also destroy bases with psionic energy." ZH="它不仅可以控制人心， 还可以用超能波摧毁建筑。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000534 wp=A
    - Action: Make Enemy... (38) p1=0 p2=17 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001063 wp=A
    - Action: Make Ally... (37) p1=0 p2=12 wp=A
  - `[01000534] [Ob2_Domin] PCS3` (house=PsiCorps_S3, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Action: Text Trigger... (11) CSF[`mission:fasym48`] EN="WARNING - Another Psychic Dominator has been detected!" ZH="警告 - 侦测到另一座心灵支配仪 ！" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=IA
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPPET wp=HR
    - Action: Make Enemy... (38) p1=0 p2=17 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001072 wp=A
    - Action: Make Ally... (37) p1=0 p2=12 wp=A
  - `[01000538] [Ob2_Domin] Retarget PCS2 01` (house=PsiCorps_S2, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Make Enemy... (38) p1=0 p2=5 wp=A
    - Action: Make Ally... (37) p1=0 p2=17 wp=JP
  - `[01000540] [Ob2_Domin] Retarget PCS3 01` (house=PsiCorps_S3, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Make Enemy... (38) p1=0 p2=5 wp=A
    - Action: Make Ally... (37) p1=0 p2=17 wp=JO
  - `[01000552] [Ob2_China] Low Power 01` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Event: Low Power... (30) params=["5"]
    - Action: Local Set... (56) p1=0 p2=10 wp=A
    - Attached: Structure:NANRCT@(155,202)
  - `[01000554] [Ob2_China] Low Power 02` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Event: Low Power... (30) params=["5"]
    - Action: Local Set... (56) p1=0 p2=11 wp=A
    - Attached: Structure:NANRCT@(166,202)
  - `[01000556] [Ob2_China] Low Power 03` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Event: Low Power... (30) params=["5"]
    - Action: Local Set... (56) p1=0 p2=12 wp=A
    - Attached: Structure:NANRCT@(159,210)
  - `[01000558] [Ob2_China] Low Power TR 12` (house=Chinese, disabled=false)
    - Event: Local is set... (36) params=["10"]
    - Event: Local is set... (36) params=["11"]
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Enable Trigger... (53) p1=2 p2=01000566 wp=A
  - `[01000560] [Ob2_China] Low Power TR 13` (house=Chinese, disabled=false)
    - Event: Local is set... (36) params=["10"]
    - Event: Local is set... (36) params=["12"]
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Enable Trigger... (53) p1=2 p2=01000566 wp=A
  - `[01000562] [Ob2_China] Low Power TR 23` (house=Chinese, disabled=false)
    - Event: Local is set... (36) params=["11"]
    - Event: Local is set... (36) params=["12"]
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Enable Trigger... (53) p1=2 p2=01000566 wp=A
  - `[01000564] [Ob2_China] Low Power 123` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["11"]
    - Event: Local is set... (36) params=["12"]
    - Event: Local is set... (36) params=["10"]
    - Action: Enable Trigger... (53) p1=2 p2=01000566 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000716 wp=A
  - `[01000566] [Ob2_China] Power Down` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000738 wp=A
    - Attached: Structure:FATRAP@(156,235), Structure:FATRAP@(167,224)
  - `[01000578] [Ob2_China] Main-vs PFMC3` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["10"]
    - Action: Reinforcement (Team)... (7) Team=01000472(China vs PCMC3 Tanks) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000578 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000584 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000586 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000588 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000595 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000599 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000601 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000605 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000609 wp=A
  - `[01000619] [Ob1] Yunru Drop Insurance` (house=Yunru, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU"]
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAFILDS wp=BD
  - `[01000683] [DMH_Ob2_HQ] Para` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000683 wp=A
    - Attached: Structure:CAAIRP@(245,150)
  - `[01000716] [Ob2_China] Low Power alternative` (house=Chinese, disabled=false)
    - Event: Entered by (unit/type)... (57) params=["42"]
    - Action: Enable Trigger... (53) p1=2 p2=01000566 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000564 wp=A
  - `[01000734] [Other] Future Alpha On` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=JZ
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000734 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Attached: Unit:AHVYBOT2@(46,174), Unit:AHVYBOT2@(44,172), Unit:AHVYBOT2@(44,174), Unit:AHVYBOT2@(46,172)
  - `[01000736] [DH_Ob2_China] Forced Power Down` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["2700"]
    - Action: Force Trigger... (22) p1=2 p2=01000566 wp=A
  - `[01000738] [Ob2_China] Power Down Text` (house=Chinese, disabled=true)
    - Event: Low Power... (30) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fasym50`] EN="The power grid in the main Chinese base has been disabled." ZH="中国主基地的电力供应已被瘫痪。" wp=A
  - `[01000764] [Setting] Change to PC` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Action: Turn on building (62) p1=0 p2=0 wp=A
    - Attached: Structure:CAMACH@(139,86), Structure:YATECH@(137,19), Structure:YAVULT@(161,38), Structure:YAWEAP@(147,45), Structure:YAWEAP@(147,39), Structure:CAOILD@(243,153), Structure:YACNST@(159,47), Structure:CASTRF@(159,55), Structure:YARIFTAI@(147,43), Structure:CAOILD@(240,154)
  - `[01000766] [Setting] Change to PC2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=18 wp=A
    - Action: Turn on building (62) p1=0 p2=0 wp=A
    - Attached: Structure:YAVULT@(236,112), Structure:YAWEAP@(223,123), Structure:YACNST@(231,126), Structure:YATECH@(236,116), Structure:YAWEAP@(223,119), Structure:YARIFTAI@(227,130), Structure:CAAERO@(207,117), Structure:CAOILD@(261,134), Structure:CAOILD@(261,136)
  - `[01000807] [Ob2_HQ] Low Power 1` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000809 wp=A
    - Attached: Structure:YAPOWRB@(190,76), Structure:YAPOWRB@(188,76), Structure:YAPOWRB@(189,74), Structure:YAPOWRB@(183,107), Structure:YAPOWRB@(182,105), Structure:YAPOWRB@(184,105)
  - `[01000809] [Ob2_HQ] Low Power 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:FATRAP@(233,162), Structure:FATRAP@(230,165)
  - `[01000886] [Ob2_Clone] Choose Brute` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["8"]
    - Action: Disable Trigger... (54) p1=2 p2=01000886 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000888 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000890 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000892 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000914 wp=A
  - `[01000888] [Ob2_Clone] Choose Bloaticks` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["8"]
    - Action: Disable Trigger... (54) p1=2 p2=01000886 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000888 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000890 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000892 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000938 wp=A
  - `[01000890] [Ob2_Clone] Choose Dunerider` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["8"]
    - Event: Building exists... (32) params=["62"]
    - Action: Disable Trigger... (54) p1=2 p2=01000886 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000888 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000890 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000892 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000962 wp=A
  - `[01000892] [DMH_Ob2_Clone] Choose Stalker` (house=Headquaters, disabled=true)
    - Event: Random delay... (51) params=["8"]
    - Event: Building exists... (32) params=["62"]
    - Action: Disable Trigger... (54) p1=2 p2=01000886 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000888 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000890 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000892 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000986 wp=A
  - `[01000894] [Ob2_Clone] Cycle` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Action: Enable Trigger... (53) p1=2 p2=01000886 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000888 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000890 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000892 wp=A
  - `[01000896] [Ob2_Clone] Brute 140 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000847(Clone 140 Brute 01) wp=A
  - `[01000898] [Ob2_Clone] Brute 140 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000848(Clone 140 Brute 02) wp=A
  - `[01000900] [Ob2_Clone] Brute 142 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000855(Clone 142 Brute 01) wp=A
  - `[01000902] [Ob2_Clone] Brute 142 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000856(Clone 142 Brute 02) wp=A
  - `[01000904] [Ob2_Clone] Brute 145` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000863(Clone 145 Brute) wp=A
  - `[01000906] [Ob2_Clone] Brute 147` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000867(Clone 147 Brute) wp=A
  - `[01000908] [Ob2_Clone] Brute 154` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000875(Clone 154 Brute) wp=A
  - `[01000910] [Ob2_Clone] Brute 152` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000871(Clone 152 Brute) wp=A
  - `[01000912] [Ob2_Clone] Brute Base` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Building exists... (32) params=["56"]
    - Action: Reinforcement (Team)... (7) Team=01000880(Base 321 Brute) wp=A
  - `[01000914] [Ob2_Clone] Brute Enabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000896 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000898 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000900 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000902 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000904 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000906 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000908 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000910 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000912 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000916 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000918 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000914 wp=A
  - `[01000916] [DEM_Ob2_Clone] Brute Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Disable Trigger... (54) p1=2 p2=01000896 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000898 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000900 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000902 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000904 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000906 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000908 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000910 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000912 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000916 wp=A
  - `[01000918] [DH_Ob2_Clone] Brute Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Disable Trigger... (54) p1=2 p2=01000896 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000898 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000900 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000902 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000904 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000906 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000908 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000910 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000912 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000918 wp=A
  - `[01000920] [Ob2_Clone] KAOS 140 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000849(Clone 140 KAOS 01) wp=A
  - `[01000922] [Ob2_Clone] KAOS 140 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000850(Clone 140 KAOS 02) wp=A
  - `[01000924] [Ob2_Clone] KAOS 142 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000857(Clone 142 KAOS 01) wp=A
  - `[01000926] [Ob2_Clone] KAOS 142 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000858(Clone 142 KAOS 02) wp=A
  - `[01000928] [Ob2_Clone] KAOS 145` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000864(Clone 145 KAOS) wp=A
  - `[01000930] [Ob2_Clone] KAOS 147` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000868(Clone 147 KAOS) wp=A
  - `[01000932] [Ob2_Clone] KAOS 152` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000872(Clone 152 KAOS) wp=A
  - `[01000934] [Ob2_Clone] KAOS 154` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01000876(Clone 154 KAOS) wp=A
  - `[01000936] [Ob2_Clone] KAOS Base` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Building exists... (32) params=["56"]
    - Action: Reinforcement (Team)... (7) Team=01000881(Base 321 KAOS) wp=A
  - `[01000938] [Ob2_Clone] KAOS Enabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000920 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000922 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000924 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000926 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000928 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000930 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000932 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000934 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000936 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000940 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000942 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000938 wp=A
  - `[01000940] [DEM_Ob2_Clone] KAOS Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Disable Trigger... (54) p1=2 p2=01000920 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000922 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000924 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000926 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000928 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000930 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000932 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000934 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000936 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000940 wp=A
  - `[01000942] [DH_Ob2_Clone] KAOS Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Disable Trigger... (54) p1=2 p2=01000920 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000922 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000924 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000926 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000928 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000930 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000932 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000934 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000936 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000942 wp=A
  - `[01000944] [Ob2_Clone] DUNE 140 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000853(Clone 140 DUNE 01) wp=A
  - `[01000946] [Ob2_Clone] DUNE 140 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000854(Clone 140 DUNE 02) wp=A
  - `[01000948] [Ob2_Clone] DUNE 142 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000861(Clone 142 DUNE 01) wp=A
  - `[01000950] [Ob2_Clone] DUNE 142 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000862(Clone 142 DUNE 02) wp=A
  - `[01000952] [Ob2_Clone] DUNE 145` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000866(Clone 145 DUNE) wp=A
  - `[01000954] [Ob2_Clone] DUNE 147` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000870(Clone 147 DUNE) wp=A
  - `[01000956] [Ob2_Clone] DUNE 152` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000874(Clone 152 DUNE) wp=A
  - `[01000958] [Ob2_Clone] DUNE 154` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000878(Clone 154 DUNE) wp=A
  - `[01000960] [Ob2_Clone] DUNE Base` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Building exists... (32) params=["56"]
    - Action: Reinforcement (Team)... (7) Team=01000883(Base 321 DUNE) wp=A
  - `[01000962] [Ob2_Clone] DUNE Enabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000944 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000946 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000948 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000950 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000952 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000954 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000956 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000958 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000960 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000964 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000966 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000962 wp=A
  - `[01000964] [DEM_Ob2_Clone] DUNE Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Disable Trigger... (54) p1=2 p2=01000944 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000946 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000948 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000950 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000952 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000954 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000956 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000958 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000960 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000964 wp=A
  - `[01000966] [DH_Ob2_Clone] DUNE Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["9"]
    - Action: Disable Trigger... (54) p1=2 p2=01000944 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000946 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000948 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000950 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000952 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000954 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000956 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000958 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000960 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000966 wp=A
  - `[01000968] [DMH_Ob2_Clone] Stalker 140 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000851(Clone 140 Stalker 01) wp=A
  - `[01000970] [DMH_Ob2_Clone] Stalker 140 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000852(Clone 140 Stalker 02) wp=A
  - `[01000972] [DMH_Ob2_Clone] Stalker 142 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000859(Clone 142 Stalker 01) wp=A
  - `[01000974] [DMH_Ob2_Clone] Stalker 142 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Event: Local is set... (36) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01000860(Clone 142 Stalker 02) wp=A
  - `[01000976] [DMH_Ob2_Clone] Stalker 145` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000865(Clone 145 Stalker) wp=A
  - `[01000978] [DMH_Ob2_Clone] Stalker 147` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000869(Clone 147 Stalker) wp=A
  - `[01000980] [DMH_Ob2_Clone] Stalker 152` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000873(Clone 152 Stalker) wp=A
  - `[01000982] [DMH_Ob2_Clone] Stalker 154` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000877(Clone 154 Stalker) wp=A
  - `[01000984] [DMH_Ob2_Clone] Stalker Base` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Event: Building exists... (32) params=["56"]
    - Action: Reinforcement (Team)... (7) Team=01000882(Base 321 Stalker) wp=A
  - `[01000986] [DMH_Ob2_Clone] Stalker Enabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000968 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000970 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000972 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000974 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000976 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000978 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000980 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000982 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000984 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000988 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000986 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000506 wp=A
  - `[01000988] [DH_Ob2_Clone] Stalker Disabler` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Disable Trigger... (54) p1=2 p2=01000968 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000970 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000972 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000974 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000976 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000978 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000980 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000982 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000984 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000988 wp=A
  - `[01000990] [Ob2_Clone Vat] 140 Destroyed` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000896 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000898 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000920 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000922 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000944 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000946 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000968 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000970 wp=A
    - Attached: Structure:NACLON@(103,151)
  - `[01000992] [Ob2_Clone Vat] 142 Destroyed` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000900 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000902 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000924 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000926 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000948 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000950 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000972 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000974 wp=A
    - Attached: Structure:NACLON@(103,143)
  - `[01000994] [Ob2_Clone Vat] 145 Destroyed` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000904 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000928 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000952 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000976 wp=A
    - Attached: Structure:NACLON@(128,89)
  - `[01000996] [Ob2_Clone Vat] 147 Destroyed` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000906 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000930 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000954 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000978 wp=A
    - Attached: Structure:NACLON@(131,89)
  - `[01000998] [Ob2_Clone Vat] 152 Destroyed` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000908 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000932 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000956 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000980 wp=A
    - Attached: Structure:NACLON@(192,160)
  - `[01001000] [Ob2_Clone Vat] 154 Destroyed` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000910 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000934 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000958 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000982 wp=A
    - Attached: Structure:NACLON@(196,160)
  - `[01001008] [Ob2_Beacon] 124 Destroyed 01` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001010 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001012 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01000990 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01000992 wp=A
    - Attached: Structure:NAPSYB@(103,147)
  - `[01001010] [Ob2_Beacon] 124 Destroyed 02` (house=Pacific_MC3, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Text Trigger... (11) CSF[`mission:fasym57`] EN="A Beacon has been destroyed. Our forces will be sent to the fortify the outpost." ZH="一座心灵信标已被摧毁， “我们” 将会派出部队来增援这座前哨站。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=DU
    - Action: Local Set... (56) p1=0 p2=18 wp=A
    - Action: All Change House... (36) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000232(CN-Inf Para 83) wp=LQ
  - `[01001012] [Ob2_Beacon] 124 Destroyed Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YARAIL@(115,134), Structure:YARAIL@(107,138), Structure:YAMPSI@(111,136), Structure:YAGGUN@(106,149), Structure:YAGGUN@(106,146)
  - `[01001014] [DE_Ob2_Beacon] 124 Pre Destroy 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) CSF[`mission:fasym58`] EN="Our agent has successfully sabotaged the nearest Psychic Beacon." ZH="“我们” 的特工成功破坏了最近的心灵信标。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001016 wp=A
  - `[01001016] [DE_Ob2_Beacon] 124 Pre Destroy 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01001008 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001016 wp=A
  - `[01001018] [Ob2_Beacon] 126 Destroyed 01` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001020 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001022 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01000994 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01000996 wp=A
    - Attached: Structure:NAPSYB@(132,77)
  - `[01001020] [Ob2_Beacon] 126 Destroyed 02` (house=Pacific_MC2, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Text Trigger... (11) CSF[`mission:fasym57`] EN="A Beacon has been destroyed. Our forces will be sent to the fortify the outpost." ZH="一座心灵信标已被摧毁， “我们” 将会派出部队来增援这座前哨站。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=DW
    - Action: All Change House... (36) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Local Set... (56) p1=0 p2=19 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001024 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000232(CN-Inf Para 83) wp=LP
  - `[01001022] [Ob2_Beacon] 126 Destroyed Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YARAIL@(128,93), Structure:YARAIL@(132,94), Structure:YAGGUN@(124,93), Structure:YAGGUN@(136,94), Structure:YAMPSI@(130,93)
  - `[01001024] [Other] Jackal Hint` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fasym59`] EN="We've retrieved additional Jackal Racers. They could be useful in the future." ZH="“我们” 回收了额外的豺狼突击载具原型机， 它们在以后应该会派上用场。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=LL
    - Action: Create Team... (4) Team=01001028(Flash Jackal) wp=A
    - Attached: Unit:JACKAL@(128,71), Unit:JACKAL@(128,70), Unit:JACKAL@(128,69), Unit:JACKAL@(130,71), Unit:JACKAL@(130,70), Unit:JACKAL@(130,69)
  - `[01001029] [Ob2_Beacon] 125 Destroyed 01` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001031 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001033 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01000998 wp=A
    - Action: Force Trigger... (22) p1=2 p2=01001000 wp=A
    - Attached: Structure:NAPSYB@(201,160)
  - `[01001031] [Ob2_Beacon] 125 Destroyed 02` (house=Pacific_MC1, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Text Trigger... (11) CSF[`mission:fasym57`] EN="A Beacon has been destroyed. Our forces will be sent to the fortify the outpost." ZH="一座心灵信标已被摧毁， “我们” 将会派出部队来增援这座前哨站。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=DV
    - Action: All Change House... (36) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Local Set... (56) p1=0 p2=20 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000232(CN-Inf Para 83) wp=LM
  - `[01001033] [Ob2_Beacon] 125 Destroyed Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YARAIL@(190,149), Structure:YARAIL@(196,149), Structure:YAGGUN@(191,147), Structure:YAGGUN@(195,147), Structure:YAMPSI@(195,165), Structure:YAGGUN@(190,161), Structure:YAGGUN@(199,161)
  - `[01001035] [Ob2_Beacon] All Destroyed 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) CSF[`mission:fasym60`] EN="The Beacons are gone. The freed forces have requested aid from the Pacific Front." ZH="心灵信标全都被摧毁了， 被解放的太平洋阵线部队为 “我们” 请求了额外的援军。" wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=BX
    - Action: Enable Trigger... (53) p1=2 p2=01001039 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=GV
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
  - `[01001037] [Ob2_Beacon] All Destroyed 01` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["18"]
    - Event: Local is set... (36) params=["19"]
    - Event: Local is set... (36) params=["20"]
    - Action: Enable Trigger... (53) p1=2 p2=01001035 wp=A
  - `[01001051] [Ob2] PF Reinfo 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01001045(Future 73) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001046(Future 74) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001049(Future 199) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001050(Future 200) wp=A
  - `[01001116] [Ob2_Clone Vat] Power Up` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=27 wp=A
    - Attached: Structure:FATRAP@(215,180)
  - `[01001214] [Ob2] Nuclear Reactor Hint 2` (house=UnitedStates, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001216 wp=A
    - Attached: Structure:NANRCT@(49,179)
  - `[01001216] [Ob2] Nuclear Reactor Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fasym75`] EN="HINT - A Nuclear Reactor with a Converter will grant Us additional support powers." ZH="提示 - 占领一座加装了核能转换器的核子反应炉可以使 “我们” 使用额外的支援技能。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=ML
  - `[01001237] [Ob1] Yunru Ready` (house=Yunru, disabled=true)
    - Event: Mission Timer Expired (14) params=["0"]
    - Action: Create Team... (4) Team=01000135(Flash Yunru) wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAFILDS wp=BD
    - Action: Enable Trigger... (53) p1=2 p2=01000619 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=55 wp=A
  - `[01001258] [Ob2_HQ] Build Hazequad` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YARIFTAI wp=LD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YARIFTAI wp=LL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YARIFTAI wp=MG
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YARIFTAI wp=MH
  - `[01001268] [Ob2_China] Build EMP` (house=China_S, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAEMPS wp=MJ
  - `[01001272] [Win] Great Para` (house=Pacific, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=LW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=LX
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=LY
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=LZ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=JK
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=CT
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=W
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001097(PF Rebel 03) wp=HB
    - Action: Make Ally... (37) p1=0 p2=5 wp=A
  - `[01001278] [Ob2_C] Full Map` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=SpyUplink wp=A
  - `[01001280] [Other] Easy Crate 1` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=EX
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=LC
  - `[01001281] [Other] Future Alpha See` (house=UnitedStates, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fasym42`] EN="These must be the newest Future Tanks. If only there was a way to activate them." ZH="这些一定是新的未来坦克原型机， 但 “我们” 缺少让它们启动的数据。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=JZ
    - Action: Disable Trigger... (54) p1=2 p2=01001281 wp=A
  - `[01001322] [Ob2_HQ] Spam 06` (house=Headquaters, disabled=true)
    - Event: Random delay... (51) params=["10"]
    - Event: Building exists... (32) params=["59"]
    - Event: Building exists... (32) params=["YATECH"]
    - Action: Create Team... (4) Team=01001301(4x Shadow vs Armor) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001312 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001314 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001316 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001318 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001320 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001322 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001324 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001326 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001328 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001330 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001332 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001334 wp=A
  - `[01001324] [Ob2_HQ] Spam 07` (house=Headquaters, disabled=true)
    - Event: Random delay... (51) params=["10"]
    - Event: Building exists... (32) params=["59"]
    - Event: Building exists... (32) params=["62"]
    - Action: Create Team... (4) Team=01001302(4x Shadow vs Inf) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001312 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001314 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001316 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001318 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001320 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001322 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001324 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001326 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001328 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001330 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001332 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001334 wp=A
  - `[01001326] [Ob2_HQ] Spam 08` (house=Headquaters, disabled=true)
    - Event: Random delay... (51) params=["10"]
    - Event: Building exists... (32) params=["59"]
    - Event: Building exists... (32) params=["62"]
    - Action: Create Team... (4) Team=01001303(4x Shadow vs Player) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001312 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001314 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001316 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001318 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001320 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001322 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001324 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001326 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001328 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001330 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001332 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001334 wp=A
  - `[01001354] [Ob2_Domin] Retarget 03 PCS2` (house=PsiCorps_S2, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Make Enemy... (38) p1=0 p2=9 wp=A
    - Action: Make Ally... (37) p1=0 p2=5 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001413(PCS2 Threat Drop 02) wp=V
  - `[01001362] [Ob1_C2] Complete 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["180"]
    - Action: Text Trigger... (11) CSF[`mission:fasym20`] EN="Objective complete. Yunru has successfully retrieved the tech from the lab." ZH="目标完成， 云茹成功回收了科技。" wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Ares/MO: Message / Banner / Custom (113) p1=0 p2=9 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000306 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000351 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000140 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000310 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000293 wp=A
    - Action: All to Hunt (6) p1=0 p2=14 wp=A
  - `[01001386] [Ob2_Domin] Retarget 03 PCS3` (house=PsiCorps_S3, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Make Enemy... (38) p1=0 p2=9 wp=A
    - Action: Make Ally... (37) p1=0 p2=5 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001414(PCS3 Threat Drop 02) wp=V
  - `[01001393] [Other] Easy Crate 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=LB
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=HH
  - `[01001405] [Other] Destroy Column` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=0 wp=LN
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Attached: Structure:CACOLM@(24,150)

### FBEYOND — Foehn Origins: The Great Beyond (焚风任务04：大洋彼岸)
- Source: `expandmo97.mix/FBEYOND.MAP`
- Stats: 635 triggers, 88 text actions, 83 secret/easter-egg candidate triggers, 187 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `Yunru Arrive,0` (set=0, clear=0, check=1)
  - Var 1: `Rashidi Arrive,0` (set=0, clear=0, check=1)
  - Var 2: `Player_CN,0` (set=1, clear=0, check=31)
  - Var 3: `Player_PF,0` (set=1, clear=0, check=31)
  - Var 4: `Russia Fist,0` (set=1, clear=0, check=3)
  - Var 5: `Latin Fist,0` (set=1, clear=0, check=3)
  - Var 6: `Russia2 Fist,0` (set=1, clear=0, check=3)
  - Var 7: `Transport Left,0` (set=0, clear=0, check=3)
  - Var 8: `Transport Mid,0` (set=0, clear=0, check=3)
  - Var 9: `Transport Right,0` (set=0, clear=0, check=3)
  - Var 10: `MCV Arrive,0` (set=0, clear=6, check=6)
  - Var 11: `Left Island,0` (set=0, clear=2, check=25)
  - Var 12: `Mid Island,0` (set=0, clear=1, check=25)
  - Var 13: `Right Island,0` (set=0, clear=3, check=25)
  - Var 14: `Seawolf,0` (set=1, clear=0, check=1)
  - Var 15: `Piranha,0` (set=1, clear=0, check=1)
  - Var 16: `Nautilus,0` (set=1, clear=0, check=1)
  - Var 17: `PC Trans 01,0` (set=0, clear=1, check=1)
  - Var 18: `PC Trans 02,0` (set=0, clear=1, check=1)
  - Var 19: `HQ Trans 01,0` (set=0, clear=1, check=1)
  - Var 20: `HQ Trans 02,0` (set=0, clear=1, check=1)
  - Var 21: `Break Left 01,0` (set=1, clear=0, check=2)
  - Var 22: `Break In,0` (set=1, clear=0, check=5)
  - Var 23: `Break Right 01,0` (set=1, clear=0, check=2)
  - Var 24: `Yunru,0` (set=0, clear=0, check=0)
  - Var 25: `Rashidi,0` (set=0, clear=0, check=0)
  - Var 26: `Transport Ready,0` (set=0, clear=0, check=3)
  - Var 27: `MCV Ready,0` (set=0, clear=0, check=3)
  - Var 28: `Choose Left,0` (set=1, clear=0, check=5)
  - Var 29: `Choose Mid,0` (set=1, clear=0, check=5)
  - Var 30: `Choose Right,0` (set=1, clear=0, check=5)
  - Var 31: `Navy Reinfo,0` (set=1, clear=0, check=1)
  - Var 32: `Shadow,0` (set=1, clear=0, check=1)
  - Var 33: `Choose an Island,0` (set=3, clear=0, check=4)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000000] [_DEBUG] Reveal` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: All Change House... (36) p1=0 p2=9 wp=A
  - `[01000007] [Intro] 02` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reveal around waypoint... (17) p1=0 p2=8 wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=2 wp=F
    - Action: Create Team... (4) Team=01000012(Seawolf 6-8) wp=A
    - Action: Create Team... (4) Team=01000013(Seawolf 7-9) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=98 wp=A
    - Action: Make Ally... (37) p1=0 p2=5 wp=A
  - `[01000022] [Intro] 04.5` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["9"]
    - Action: Create Team... (4) Team=01000027(Future Tank 21-22) wp=A
    - Action: Create Team... (4) Team=01000028(Future Tank 23-24) wp=A
    - Action: Make Ally... (37) p1=0 p2=2 wp=A
    - Action: Create Team... (4) Team=01000034(Aegis 14-10) wp=A
    - Action: Create Team... (4) Team=01000035(Destroyer 15-11) wp=A
    - Action: Create Team... (4) Team=01000036(Destroyer 13-12) wp=A
    - Action: Create Team... (4) Team=01002113(Heavy Trooper) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=10 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=26 wp=A
    - Action: Make Ally... (37) p1=0 p2=11 wp=A
  - `[01000050] [Intro] 10` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["36"]
    - Action: Reinforcement (Team)... (7) Team=01000066(Yunru Arrive) wp=A
  - `[01000070] [Intro] 11` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["38"]
    - Action: Action#112 (112) p1=0 p2=0 wp=AE
    - Action: Text Trigger... (11) CSF[`Mission:beyond04`] EN="Yunru and Rashidi have both arrived. They will now focus on further research." ZH="云茹和拉什迪都已到达， 他们现在会专注于进一步的研究。" wp=A
    - Action: Reinforcement (Team)... (7) Team=01000068(Rashidi Arrive) wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Reinforcement (Team)... (7) Team=01000064(CN MCV) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000065(PF MCV) wp=A
    - Action: Reshroud map (51) p1=0 p2=0 wp=A
  - `[01000074] [Intro] Yunru Enter` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["0"]
    - Action: Create Team... (4) Team=01000067(Yunru Enter) wp=A
  - `[01000088] [Other] Change to PC` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Action: Turn on building (62) p1=0 p2=0 wp=A
    - Attached: Structure:CASTRF@(82,165), Structure:YACNST@(30,87), Structure:YARIFTAI@(45,112), Structure:CANRCT@(21,85), Structure:YAWEAP@(72,68), Structure:YARIFTAI@(70,96), Structure:YAWEAP@(63,97), Structure:CANRCT@(83,72), Structure:YACNST@(67,50), Structure:YARIFTAI@(82,59), Structure:YAWEAP@(75,51), Structure:YARIFTAI@(73,44), Structure:CANRCT@(70,36)
  - `[01000101] [Player_CN] Infector Tank` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["314"]
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Enable Trigger... (53) p1=2 p2=01000120 wp=A
    - Action: Action#106 (106) p1=9 p2=RACC wp=10
  - `[01000115] [Ob1_Navy] Ally Last Wave` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["40"]
    - Action: Reinforcement (Team)... (7) Team=01000491(Dolphin 94 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000493(Dolphin 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000494(Dolphin 92 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000495(Dolphin 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000496(Dolphin 90 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000117 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000670(Dolphin 130 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000671(Dolphin 133 Main) wp=A
  - `[01000117] [Ob1_Navy] Ally Last Wave 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000480(Destroyer 94 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000481(Destroyer 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000482(Destroyer 92 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000483(Destroyer 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000484(Destroyer 90 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000514 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000119 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000605 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000668(Destroyer 130 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000669(Destroyer 133 Main) wp=A
  - `[01000120] [Player_CN] Infector Tank 2` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Building exists... (32) params=["37"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond08`] EN="We've taken the plans for the Infector Tank from the Chinese army in Hokkaido." ZH="“我们” 已经从北海道的中国军队那里获得了传播坦克的计划。" wp=A
    - Action: Action#114 (114) p1=0 p2=3 wp=A
    - Action: Action#115 (115) p1=9 p2=RACC wp=120
  - `[01000156] [Failed] NANANA Destroyed` (house=UnitedStates, disabled=false)
    - Event: Tech type does not exist (61) params=["0","NANANA"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond12`] EN="The Centrifuge with Yunru and Rashidi has been destroyed - MISSION FAILED" ZH="云茹和拉什迪所在的离心机已被摧毁 - 任务失败" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=AJ
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000160 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002089 wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=AJ
    - Action: Lock input (46) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000598 wp=A
  - `[01000280] [AI_CN] Enabler` (house=Chinese, disabled=true)
    - Event: Local is set... (36) params=["3"]
    - Action: Enable Trigger... (53) p1=2 p2=01000282 wp=A
    - Action: Create Team... (4) Team=01000262(Foxtrot) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000284 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000286 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000290 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=5 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000309 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000366 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000389 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000362 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000364 wp=A
    - Action: Production Begins (3) p1=0 p2=5 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=5 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=SR
    - Action: Enable Trigger... (53) p1=2 p2=01002196 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000351] [Ob1] Text of TARGETs` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond13`] EN="Once an island is clear, clicking its Beacon will summon a transport for the MCV." ZH="一旦一座岛屿被肃清， 点击其对应的信标以呼叫一艘运输艇来运输机动建设车。" wp=A
  - `[01000425] [AI_PF] 6x Robot Tank Cycle` (house=Pacific, disabled=true)
    - Event: Random delay... (51) params=["500"]
    - Action: Create Team... (4) Team=01000420(6x Robot Tank) wp=A
  - `[01000438] [AI_PF] Enabler` (house=Pacific, disabled=true)
    - Event: Local is set... (36) params=["2"]
    - Action: Enable Trigger... (53) p1=2 p2=01000401 wp=A
    - Action: Create Team... (4) Team=01000263(Black Eagle) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000440 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000403 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000405 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=2 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000407 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000415 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000395 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000421 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000423 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000425 wp=A
    - Action: Production Begins (3) p1=0 p2=2 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=SS
    - Action: Autocreate Begins (13) p1=0 p2=2 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000898 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000508] [Ob1_Navy] Ally First Wave` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond15`] EN="Our allies have sent their fleet to support Us. We must strengthen Our defenses." ZH="“我们” 的盟友派出了他们的舰队进行支援。 “我们” 需要增强防御 ！" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000514 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000483(Destroyer 91 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000510 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000481(Destroyer 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000490(Destroyer 133 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000480(Destroyer 94 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000488(Destroyer 90 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000489(Destroyer 130 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000482(Destroyer 92 Main) wp=A
  - `[01000510] [Ob1_Navy] Ally First Wave 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000484(Destroyer 90 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000483(Destroyer 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000482(Destroyer 92 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000481(Destroyer 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000480(Destroyer 94 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000560 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000668(Destroyer 130 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000669(Destroyer 133 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000672 wp=A
  - `[01000560] [Ob1_Navy] Ally Second Wave` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["40"]
    - Action: Reinforcement (Team)... (7) Team=01000491(Dolphin 94 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000493(Dolphin 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000494(Dolphin 92 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000495(Dolphin 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000496(Dolphin 90 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000562 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000602 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000119 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000670(Dolphin 130 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000671(Dolphin 133 Main) wp=A
  - `[01000562] [Ob1_Navy] Ally Second Wave 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000480(Destroyer 94 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000481(Destroyer 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000482(Destroyer 92 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000483(Destroyer 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000484(Destroyer 90 Main) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000564 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000514 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000668(Destroyer 130 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000669(Destroyer 133 Main) wp=A
  - `[01000564] [Ob1_Navy] Ally Second Wave 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000485(Destroyer 94 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000486(Destroyer 93 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000487(Destroyer 92 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000505(Aegis 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000488(Destroyer 90 Right) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000568 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000580 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000489(Destroyer 130 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000490(Destroyer 133 Right) wp=A
  - `[01000568] [Ob1_Navy] Ally Second Wave 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000485(Destroyer 94 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000481(Destroyer 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000499(Aegis 92 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000505(Aegis 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000500(Aegis 90 Right) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000574 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000490(Destroyer 133 Right) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000681 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000115 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000489(Destroyer 130 Right) wp=A
  - `[01000586] [Other] Tank Bunker` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000684(Lasher enter Bunker) wp=GE
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000684(Lasher enter Bunker) wp=GF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000685(Gatling enter Bunker) wp=GG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000685(Gatling enter Bunker) wp=GH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000685(Gatling enter Bunker) wp=GI
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000685(Gatling enter Bunker) wp=GJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000686(Stinger enter Bunker) wp=GK
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000687(Oxidizer enter Bunker) wp=GL
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000687(Oxidizer enter Bunker) wp=GM
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000687(Oxidizer enter Bunker) wp=GN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000687(Oxidizer enter Bunker) wp=GO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000685(Gatling enter Bunker) wp=GP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000685(Gatling enter Bunker) wp=GQ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000684(Lasher enter Bunker) wp=GR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000684(Lasher enter Bunker) wp=GS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000684(Lasher enter Bunker) wp=GT
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000684(Lasher enter Bunker) wp=GU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000687(Oxidizer enter Bunker) wp=IU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000687(Oxidizer enter Bunker) wp=IV
  - `[01000605] [Ob1_Navy] Ally Last Wave 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000485(Destroyer 94 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000489(Destroyer 130 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000488(Destroyer 90 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000490(Destroyer 133 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000486(Destroyer 93 Left) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000607 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000580 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000487(Destroyer 92 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000505(Aegis 91 Main) wp=A
  - `[01000607] [Ob1_Navy] Ally Last Wave 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000485(Destroyer 94 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000481(Destroyer 93 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000499(Aegis 92 Left) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000505(Aegis 91 Main) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000500(Aegis 90 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000490(Destroyer 133 Right) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000489(Destroyer 130 Right) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000615 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000514 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000594 wp=A
  - `[01000615] [Ob1_Navy] Finish` (house=UnitedStates, disabled=true)
    - Event: Destroyed, Units, All (9) params=["17"]
    - Action: Enable Trigger... (53) p1=2 p2=01000970 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000621 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000627 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000630 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000660 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000613 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000632 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000640 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000644 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000332 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000399 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000966 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001470 wp=A
  - `[01000679] [DE_Other] Kill Objects` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Infantry:YURIPR@(115,113), Infantry:YURIPR@(110,111), Infantry:YURIPR@(123,109), Infantry:YURIPR@(121,112), Infantry:YURIPR@(143,87), Infantry:YURIPR@(154,85), Infantry:YURIPR@(146,78), Infantry:YURIPR@(151,69), Unit:MIND@(143,199), Unit:MIND@(145,199), Unit:MIND@(149,157), Unit:MIND@(152,157), Unit:MIND@(179,115), Unit:MIND@(183,115), Unit:MIND@(52,81), Unit:MIND@(67,81), Unit:MARA@(58,84), Unit:MARA@(61,84), Unit:NAUT@(63,78), Unit:NAUT@(56,78), Unit:MARA@(55,96), Unit:MIND@(56,104), Unit:MIND@(62,104), Unit:MIND@(88,60), Unit:MIND@(86,52), Unit:NAUT@(78,91), Unit:NAUT@(81,88), Unit:SHADOW@(99,58), Unit:SHADOW@(110,51), Unit:MARA@(102,62), Unit:MARA@(111,63), Unit:MARA@(107,48), Unit:MARA@(98,48), Unit:SLED@(125,118), Unit:WOLF@(164,219), Unit:WOLF@(161,212), Unit:WOLF@(158,228), Unit:WOLF@(150,219), Unit:WOLF@(141,201), Unit:WOLF@(148,196), Unit:WOLF@(154,169), Unit:WOLF@(155,161), Unit:WOLF@(146,161), Unit:WOLF@(150,152), Unit:WOLF@(157,146), Unit:WOLF@(142,140), Unit:WOLF@(188,122), Unit:WOLF@(175,120), Unit:WOLF@(184,112), Unit:WOLF@(178,112), Unit:WOLF@(167,112), Unit:WOLF@(179,103), Unit:MARA@(153,74), Unit:SLED@(155,236), Unit:SLED@(165,199), Unit:NAUT@(121,198), Unit:NAUT@(161,239), Unit:NAUT@(139,185), Unit:NAUT@(139,181), Unit:SLED@(133,167), Unit:SLED@(169,141), Unit:SLED@(173,167), Unit:NAUT@(156,129), Unit:NAUT@(160,125), Unit:SLED@(157,119), Unit:SLED@(181,141), Unit:SLED@(134,58), Unit:MARA@(153,79), Unit:SLED@(94,126), Unit:SHADOW@(74,133), Unit:SHADOW@(64,138), Unit:SHADOW@(72,142), Unit:NAUT@(131,108), Unit:SLED@(110,127), Unit:NAUT@(93,118), Unit:NAUT@(113,120), Unit:NAUT@(81,133), Unit:SLED@(74,125), Unit:SLED@(77,115), Unit:SLED@(85,98), Unit:SLED@(121,76), Unit:SLED@(99,87), Unit:NAUT@(105,77), Unit:SLED@(98,72), Unit:DEVOD@(106,24), Unit:DEVOD@(99,24)
  - `[01000840] [Ob1 to Ob2] Building CN2` (house=Pacific2, disabled=true)
    - Event: Building exists... (32) params=["29"]
    - Event: Local is set... (36) params=["11"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=GY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=GZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=HA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=HB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=HC
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAAIR wp=HD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HG
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HH
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=TESLA wp=HI
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=TESLA wp=HJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NALASR wp=HK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NALASR wp=HL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASCOM wp=HM
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAYARD wp=HN
    - Action: Enable Trigger... (53) p1=2 p2=01000712 wp=A
  - `[01000842] [Ob1 to Ob2] Building PF3` (house=China2, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Local is set... (36) params=["12"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=HO
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=HP
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=HQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=HR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=HS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAAIRC wp=HT
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HU
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HV
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HW
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=HY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=HZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILL wp=IA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILL wp=IB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAGAP wp=IC
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAYARD wp=ID
    - Action: Enable Trigger... (53) p1=2 p2=01000801 wp=A
  - `[01000844] [Ob1 to Ob2] Building PF2` (house=China2, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Local is set... (36) params=["11"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=GY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=GZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=HA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=HB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=HC
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAAIRC wp=HD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HG
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=HH
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=HI
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=HJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILL wp=HK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILL wp=HL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAGAP wp=HM
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAYARD wp=HN
    - Action: Enable Trigger... (53) p1=2 p2=01000720 wp=A
  - `[01000846] [Ob1 to Ob2] Building CN3` (house=Pacific2, disabled=true)
    - Event: Building exists... (32) params=["29"]
    - Event: Local is set... (36) params=["12"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=HO
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=HP
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=HQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=HR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=HS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAAIR wp=HT
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HU
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HV
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HW
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=HX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=TESLA wp=HY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=TESLA wp=HZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NALASR wp=IA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NALASR wp=IB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASCOM wp=IC
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAYARD wp=ID
    - Action: Enable Trigger... (53) p1=2 p2=01000714 wp=A
  - `[01000848] [Ob1 to Ob2] Building CN4` (house=Pacific2, disabled=true)
    - Event: Building exists... (32) params=["29"]
    - Event: Local is set... (36) params=["13"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=IE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=IF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=IG
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=IH
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=II
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAAIR wp=IJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=IK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=IL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=IM
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAFLAK wp=IN
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=TESLA wp=IO
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=TESLA wp=IP
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NALASR wp=IQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NALASR wp=IR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASCOM wp=IS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAYARD wp=IT
    - Action: Enable Trigger... (53) p1=2 p2=01000718 wp=A
  - `[01000850] [Ob1 to Ob2] Building PF4` (house=China2, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Local is set... (36) params=["13"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=IE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=IF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=IG
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=IH
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=II
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAAIRC wp=IJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=IK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=IL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=IM
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASAM wp=IN
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=IO
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=IP
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILL wp=IQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILL wp=IR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAGAP wp=IS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAYARD wp=IT
    - Action: Enable Trigger... (53) p1=2 p2=01000803 wp=A
  - `[01000886] [Intro] 03.5` (house=Guild1, disabled=false)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reveal around waypoint... (17) p1=0 p2=49 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=53 wp=A
    - Action: Make Ally... (37) p1=0 p2=10 wp=A
  - `[01000887] [Other] PC Low Power (obsolete)` (house=PsiCorps, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YAPOWRB"]
    - Event: Entered by (unit/type)... (57) params=["853"]
    - Event: Entered by (unit/type)... (57) params=["54"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
  - `[01000890] [AI] CN Lose Power` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:FATRAP@(265,209)
  - `[01000892] [AI] PF Lose Power` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:FATRAP@(274,200)
  - `[01000894] [Other] Mobile Home` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=0 wp=TN
    - Action: Destroy Trigger... (12) p1=2 p2=01000894 wp=A
    - Attached: Structure:CAHSE06@(114,172)
  - `[01000906] [Ob2] New Tech` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond35`] EN="We must strike back before Yuri reinforces this position. Updating database.." ZH="“我们” 必须在尤里增援这里之前进行反击。 数据库正在更新..." wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000908 wp=A
  - `[01000908] [Ob2] New Tech 02` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Enable Trigger... (53) p1=2 p2=01001834 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001855 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_NewTechnologyAcquired wp=A
    - Action: Add 1-time Special Weapon... (33) p1=0 p2=56 wp=A
  - `[01000976] [Other] Bonus from Islands` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Enable Trigger... (53) p1=2 p2=01000978 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000980 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000982 wp=A
  - `[01000978] [Other] Bonus from Island Left` (house=USSR, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["43"]
    - Event: Entered by (unit/type)... (57) params=["68"]
    - Event: Entered by (unit/type)... (57) params=["817"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=FR
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JK
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JL
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=BT
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=BT
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000984 wp=A
    - Action: Fire Sale... (9) p1=0 p2=3 wp=A
  - `[01000980] [Other] Bonus from Island Mid` (house=Latin, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["43"]
    - Event: Entered by (unit/type)... (57) params=["68"]
    - Event: Entered by (unit/type)... (57) params=["817"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=FS
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JM
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JN
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JO
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=JN
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000984 wp=A
    - Action: Fire Sale... (9) p1=0 p2=4 wp=A
  - `[01000982] [Other] Bonus from Island Right` (house=USSR2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["43"]
    - Event: Entered by (unit/type)... (57) params=["68"]
    - Event: Entered by (unit/type)... (57) params=["817"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=FT
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JP
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JQ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=6 wp=JR
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=JQ
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000984 wp=A
    - Action: Fire Sale... (9) p1=0 p2=16 wp=A
  - `[01000984] [Other] Bonus from Islands Text` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond44`] EN="We have no more MCVs for expansion right now, but these supplies will be useful." ZH="“我们” 目前没有更多的机动建设车来进行扩张了， 但这些补给应该能派上用场。" wp=A
  - `[01001147] [DH_Ob2] Weishi Missile Silo` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISL wp=MF
    - Action: Action#132 (132) p1=11 p2=23 wp=9000
  - `[01001249] [DMH_Ob2_AI] Disk vs Special` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Team... (4) Team=01001189(PC Disk vs CN Refinery) wp=A
    - Action: Create Team... (4) Team=01001190(PC Disk vs PF Refinery) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001249 wp=A
  - `[01001451] [Other] DELETE Shadow` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["32"]
    - Action: Create Team... (4) Team=01001461(DELETE Shadow) wp=A
    - Action: Local Set... (56) p1=0 p2=32 wp=A
  - `[01001517] [AI_CN2] Enabler` (house=China2, disabled=true)
    - Event: Local is set... (36) params=["3"]
    - Event: Local is set... (36) params=["11"]
    - Action: Production Begins (3) p1=0 p2=14 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=14 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001497 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=ST
    - Action: Enable Trigger... (53) p1=2 p2=01001501 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001503 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001505 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001507 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001509 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001511 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001513 wp=A
    - Action: Create Team... (4) Team=01001475(CN2 Foxtrot) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001520 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001756 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=14 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001992 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002150 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002175 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002198 wp=A
  - `[01001548] [AI_PF2] 6x Robot Tank Cycle` (house=Pacific, disabled=true)
    - Event: Random delay... (51) params=["250"]
    - Action: Create Team... (4) Team=01001528(PF2 Robot Tank) wp=A
  - `[01001562] [AI_PF2] Enabler` (house=Pacific2, disabled=true)
    - Event: Local is set... (36) params=["2"]
    - Event: Local is set... (36) params=["11"]
    - Action: Enable Trigger... (53) p1=2 p2=01001543 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001546 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001548 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001550 wp=A
    - Action: Create Team... (4) Team=01001530(PF2 Black Eagle) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001552 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001554 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001558 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001560 wp=A
    - Action: Production Begins (3) p1=0 p2=15 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=15 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001633 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001762 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=15 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=ST
    - Action: Enable Trigger... (53) p1=2 p2=01002128 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002137 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002185 wp=A
  - `[01001606] [AI_CN3] Enabler` (house=China3, disabled=true)
    - Event: Local is set... (36) params=["3"]
    - Event: Local is set... (36) params=["12"]
    - Action: Production Begins (3) p1=0 p2=19 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=19 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001588 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001590 wp=A
    - Action: Create Team... (4) Team=01001571(CN3 Foxtrot) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001592 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001594 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001596 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001598 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001602 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001758 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=19 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=SU
    - Action: Enable Trigger... (53) p1=2 p2=01002060 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002152 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002177 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002200 wp=A
  - `[01001631] [AI_PF3] 6x Robot Tank Cycle` (house=Pacific, disabled=true)
    - Event: Random delay... (51) params=["250"]
    - Action: Create Team... (4) Team=01001614(PF3 Robot Tank) wp=A
  - `[01001653] [AI_PF3] Enabler` (house=Pacific3, disabled=true)
    - Event: Local is set... (36) params=["2"]
    - Event: Local is set... (36) params=["12"]
    - Action: Production Begins (3) p1=0 p2=21 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=21 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001627 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001629 wp=A
    - Action: Create Team... (4) Team=01001610(PF3 Black Eagle) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001631 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001639 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001645 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001647 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001649 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001651 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001764 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=21 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=SU
    - Action: Enable Trigger... (53) p1=2 p2=01002130 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002139 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002187 wp=A
  - `[01001704] [AI_CN4] Enabler` (house=China4, disabled=true)
    - Event: Local is set... (36) params=["3"]
    - Event: Local is set... (36) params=["13"]
    - Action: Production Begins (3) p1=0 p2=20 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=20 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001681 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=SV
    - Action: Enable Trigger... (53) p1=2 p2=01001685 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001687 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001690 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001692 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001694 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001696 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001698 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001702 wp=A
    - Action: Create Team... (4) Team=01001662(CN4 Foxtrot) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001760 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=20 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002062 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002154 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002179 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002202 wp=A
  - `[01001732] [AI_PF4] 6x Robot Tank Cycle` (house=Pacific, disabled=true)
    - Event: Random delay... (51) params=["250"]
    - Action: Create Team... (4) Team=01001709(PF4 Robot Tank) wp=A
  - `[01001751] [AI_PF4] Enabler` (house=Pacific4, disabled=true)
    - Event: Local is set... (36) params=["2"]
    - Event: Local is set... (36) params=["13"]
    - Action: Production Begins (3) p1=0 p2=22 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=22 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001726 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001728 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001743 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001732 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001734 wp=A
    - Action: Create Team... (4) Team=01001713(PF4 Black Eagle) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001736 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001738 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001745 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001740 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001766 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=22 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=SV
    - Action: Enable Trigger... (53) p1=2 p2=01002132 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002141 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002189 wp=A
  - `[01001756] [AI_CN2] Disabler` (house=China2, disabled=true)
    - Event: No Factories left (17) params=["3"]
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Fire Sale... (9) p1=0 p2=14 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=14 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001497 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=FR
    - Action: Destroy Trigger... (12) p1=2 p2=01001501 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001503 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001505 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001507 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001509 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001511 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001513 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001768 wp=A
    - Action: Local Clear... (57) p1=0 p2=11 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001992 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002150 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002175 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002198 wp=A
  - `[01001758] [AI_CN3] Disabler` (house=China3, disabled=true)
    - Event: No Factories left (17) params=["3"]
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Fire Sale... (9) p1=0 p2=19 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=19 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001588 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001590 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001602 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=FS
    - Action: Destroy Trigger... (12) p1=2 p2=01001594 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001596 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001598 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001768 wp=A
    - Action: Local Clear... (57) p1=0 p2=12 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002060 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002152 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002177 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002200 wp=A
  - `[01001760] [AI_CN4] Disabler` (house=China4, disabled=true)
    - Event: No Factories left (17) params=["3"]
    - Event: Entered by (unit/type)... (57) params=["30"]
    - Action: Fire Sale... (9) p1=0 p2=20 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=20 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001681 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001768 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001685 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001687 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001690 wp=A
    - Action: Local Clear... (57) p1=0 p2=13 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001694 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001696 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001698 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001702 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=FT
    - Action: Destroy Trigger... (12) p1=2 p2=01002062 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002154 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002179 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002202 wp=A
  - `[01001762] [AI_PF2] Disabler` (house=Pacific2, disabled=true)
    - Event: No Factories left (17) params=["2"]
    - Event: Entered by (unit/type)... (57) params=["1"]
    - Action: Destroy Trigger... (12) p1=2 p2=01001543 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001546 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001548 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001550 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001633 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=FR
    - Action: Destroy Trigger... (12) p1=2 p2=01001554 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001558 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001560 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001768 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=15 wp=A
    - Action: Fire Sale... (9) p1=0 p2=15 wp=A
    - Action: Local Clear... (57) p1=0 p2=11 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002128 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002137 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002185 wp=A
  - `[01001764] [AI_PF3] Disabler` (house=Pacific3, disabled=true)
    - Event: No Factories left (17) params=["2"]
    - Event: Entered by (unit/type)... (57) params=["1"]
    - Action: Fire Sale... (9) p1=0 p2=21 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=21 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001627 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001629 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001651 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001631 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001639 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001645 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001647 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=FS
    - Action: Enable Trigger... (53) p1=2 p2=01001768 wp=A
    - Action: Local Clear... (57) p1=0 p2=13 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002130 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002139 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002187 wp=A
  - `[01001766] [AI_PF4] Disabler` (house=Pacific4, disabled=true)
    - Event: No Factories left (17) params=["2"]
    - Event: Entered by (unit/type)... (57) params=["1"]
    - Action: Fire Sale... (9) p1=0 p2=22 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=22 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001726 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001728 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001743 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001732 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001734 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001740 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001768 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001738 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001745 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=FT
    - Action: Local Clear... (57) p1=0 p2=13 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002132 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002141 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002189 wp=A
  - `[01001808] [Ob2_Hive] Enable` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond48`] EN="WARNING - Epsilon is launching numerous Dybbuk-Interceptors from a hole" ZH="警告 - 厄普西隆正在通过一个地下洞穴发射大量的恶灵拦截机 ！" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=457 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=PE
    - Action: Turn on building (62) p1=0 p2=0 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001808 wp=A
    - Action: Text Trigger... (11) CSF[`Mission:beyond49`] EN="in the ground. We must find a way to disable it before We deploy our air force." ZH="“我们” 必须在部署空军之前找到关闭它的方法。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001818 wp=A
    - Attached: Structure:YAHIVE@(104,99)
  - `[01001814] [Intro] 13` (house=Guild3, disabled=false)
    - Event: Elapsed Time... (13) params=["50"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond51`] EN="Regarding their safety, the Centrifuge with Yunru and Rashidi must not be destroyed." ZH="为了云茹和拉什迪的安全， 这座离心机不能被摧毁。" wp=A
    - Action: Action#131 (131) p1=9 p2=NANANA wp=120
  - `[01001820] [Ob2_Hive] 443 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QB
    - Action: Reveal around waypoint... (17) p1=0 p2=443 wp=A
  - `[01001822] [Ob2_Hive] 445 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QD
    - Action: Reveal around waypoint... (17) p1=0 p2=445 wp=A
  - `[01001824] [Ob2_Hive] 447 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QF
    - Action: Reveal around waypoint... (17) p1=0 p2=447 wp=A
  - `[01001826] [Ob2_Hive] 449 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QH
    - Action: Reveal around waypoint... (17) p1=0 p2=449 wp=A
  - `[01001828] [Ob2_Hive] 451 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QJ
    - Action: Reveal around waypoint... (17) p1=0 p2=451 wp=A
  - `[01001830] [Ob2_Hive] 453 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QL
    - Action: Reveal around waypoint... (17) p1=0 p2=453 wp=A
  - `[01001832] [Ob2_Hive] 455 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QN
    - Action: Reveal around waypoint... (17) p1=0 p2=455 wp=A
  - `[01001853] [Player_PF] Hunter-Seeker 2` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Building exists... (32) params=["13"]
    - Action: Action#114 (114) p1=0 p2=3 wp=K
    - Action: Text Trigger... (11) CSF[`Mission:beyond09`] EN="A new type of drone based on a next-gen Hunter-Seeker project is now available." ZH="一种基于未完成的下一代猎杀机器人项目的新型无人机现在可以使用了。" wp=A
    - Action: Action#115 (115) p1=9 p2=DIVER wp=120
  - `[01001855] [Ob2] New Tech 03` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond36`] EN="The Pacific Front was able to finish and launch U.S. Harbingers into the sky." ZH="太平洋阵线完成了美军的先锋炮艇机计划， 他们已经让其中四架升空了。" wp=K
    - Action: Text Trigger... (11) CSF[`Mission:beyond37`] EN="They're ready to start a massive aerial bombardment, but their ammo is limited." ZH="它们已经准备好进行地毯式轰炸， 但它们的弹药有限。" wp=A
    - Action: Action#114 (114) p1=0 p2=1 wp=A
  - `[01001887] [Ob2_Hive] 458 Radar` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QQ
    - Action: Reveal around waypoint... (17) p1=0 p2=458 wp=A
  - `[01001969] [Ob2] Nuke` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["90"]
    - Action: Text Trigger... (11) CSF[`Mission:beyond55`] EN="A Tactical Nuke Silo will help Us fight back against Yuri's own superweapon." ZH="这座战术核弹发射井可以协助 “我们” 反击尤里的超级武器。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=RK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAMISL wp=RJ
    - Action: Play speech... (21) p1=6 p2=EVA_NewTechnologyAcquired wp=A
  - `[01002016] [Ob2] New Tech CN` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["570"]
    - Event: Local is set... (36) params=["2"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`Mission:beyond56`] EN="Importing additional blueprints from the subroutine base now.." ZH="正在从附属AI的基地里获取额外的蓝图..." wp=A
    - Attached: Structure:FAAREN@(251,222)
  - `[01002020] [Ob2] New Tech PF` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["570"]
    - Event: Local is set... (36) params=["3"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`Mission:beyond56`] EN="Importing additional blueprints from the subroutine base now.." ZH="正在从附属AI的基地里获取额外的蓝图..." wp=A
    - Attached: Structure:FASPIN@(249,224)
  - `[01002079] [AI] CN Conyard Enable` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["3"]
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01002079 wp=A
    - Attached: Structure:FACNST@(242,228)
  - `[01002196] [AI_CN] Dustdevil` (house=Chinese, disabled=true)
    - Event: Random delay... (51) params=["500"]
    - Event: Building exists... (32) params=["34"]
    - Action: Create Team... (4) Team=01002192(CN Dustdevil) wp=A
  - `[01002198] [AI_CN2] Dustdevil` (house=Chinese, disabled=true)
    - Event: Random delay... (51) params=["250"]
    - Event: Building exists... (32) params=["34"]
    - Action: Create Team... (4) Team=01002193(CN2 Dustdevil) wp=A
  - `[01002200] [AI_CN3] Dustdevil` (house=Chinese, disabled=true)
    - Event: Random delay... (51) params=["250"]
    - Event: Building exists... (32) params=["34"]
    - Action: Create Team... (4) Team=01002194(CN3 Dustdevil) wp=A
  - `[01002202] [AI_CN4] Dustdevil` (house=Chinese, disabled=true)
    - Event: Random delay... (51) params=["250"]
    - Event: Building exists... (32) params=["34"]
    - Action: Create Team... (4) Team=01002195(CN4 Dustdevil) wp=A

### FPOINT — Foehn Origins: Vanishing Point (焚风任务05：天涯海角)
- Source: `expandmo97.mix/FPOINT.MAP`
- Stats: 631 triggers, 78 text actions, 180 secret/easter-egg candidate triggers, 246 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `Clair In,0` (set=0, clear=0, check=1)
  - Var 1: `INIT Exist,0` (set=1, clear=0, check=1)
  - Var 2: `HARP Exist,0` (set=1, clear=0, check=1)
  - Var 3: `DUNE Exist,0` (set=1, clear=0, check=1)
  - Var 4: `Player Left,0` (set=1, clear=0, check=12)
  - Var 5: `Player Right,0` (set=1, clear=0, check=12)
  - Var 6: `Charge Left,0` (set=0, clear=0, check=1)
  - Var 7: `Charge Right,0` (set=0, clear=0, check=1)
  - Var 8: `Driller,0` (set=0, clear=1, check=1)
  - Var 9: `Left Fortress,0` (set=1, clear=0, check=1)
  - Var 10: `Right Fortress,0` (set=1, clear=0, check=1)
  - Var 11: `Left Base,0` (set=1, clear=0, check=1)
  - Var 12: `Right Base,0` (set=1, clear=0, check=1)
  - Var 13: `Vat 266,0` (set=1, clear=0, check=1)
  - Var 14: `Vat 267,0` (set=1, clear=0, check=1)
  - Var 15: `Vat 262,0` (set=1, clear=0, check=1)
  - Var 16: `Vat 263,0` (set=1, clear=0, check=1)
  - Var 17: `Vat 264,0` (set=1, clear=0, check=1)
  - Var 18: `Vat 265,0` (set=1, clear=0, check=1)
  - Var 19: `Left Base In,0` (set=1, clear=0, check=2)
  - Var 20: `Right Base In,0` (set=1, clear=0, check=2)
  - Var 21: `Vat 256,0` (set=1, clear=0, check=1)
  - Var 22: `Vat 261,0` (set=1, clear=0, check=1)
  - Var 23: `CN Build Up,0` (set=1, clear=0, check=1)
  - Var 24: `PF Build Up,0` (set=1, clear=0, check=1)
  - Var 25: `Support1Used,0` (set=1, clear=0, check=4)
  - Var 26: `MissionComplete,0` (set=1, clear=0, check=9)
  - Var 27: `Support2Used,0` (set=1, clear=0, check=4)
  - Var 28: `Support3Used,0` (set=1, clear=0, check=4)
  - Var 29: `Support4Used,0` (set=1, clear=0, check=4)
  - Var 30: `Yunru Exit,0` (set=0, clear=0, check=1)
  - Var 31: `Yunru Get On,0` (set=0, clear=0, check=2)
  - Var 32: `CN MCV,0` (set=0, clear=0, check=1)
  - Var 33: `CN2 MCV,0` (set=0, clear=0, check=1)
  - Var 34: `PF MCV,0` (set=0, clear=0, check=1)
  - Var 35: `PF2 MCV,0` (set=0, clear=0, check=1)
  - Var 36: `Egg 1,0` (set=1, clear=0, check=1)
  - Var 37: `Egg 2,0` (set=1, clear=0, check=1)
  - Var 38: `Egg 3,0` (set=1, clear=0, check=1)
  - Var 39: `Egg 4,0` (set=1, clear=0, check=1)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000002] [Intro] 02` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish01`] EN="Here it is - Point Hope, where We're going to make Our final stand." ZH="这里就是希望角， “我们” 将在这里建立最后的堡垒。" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=109 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=120 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=122 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=98 wp=A
  - `[01000010] [Intro] 03` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish02`] EN="According to the intel, it used to be one of the last great American strongholds." ZH="根据情报， 这里曾经是美军幸存的最后几座军事要塞之一。" wp=A
    - Action: Text Trigger... (11) CSF[`Mission:vanish03`] EN="Impervious to the Soviets, it too has eventually fallen to Yuri's mind control tricks." ZH="虽然它没受到苏联进攻的影响， 但它最终还是被尤里的心灵控制收服了。" wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=3 wp=B
    - Action: Reveal around waypoint... (17) p1=0 p2=302 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=299 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=300 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=301 wp=A
  - `[01000036] [Intro] 08` (house=UnitedStates, disabled=true)
    - Event: Low Power... (30) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish07`] EN="Their power is down. We should destroy as many factories as possible now." ZH="要塞的电力已被切断。 “我们” 要尽可能多地摧毁敌军的生产设施。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000038 wp=A
    - Action: Timer Set... (27) p1=0 p2=480 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000046 wp=A
    - Action: Timer Start (23) p1=0 p2=0 wp=A
    - Action: Text Trigger (Message/CSF)... (103) CSF[`Mission:vanish11`] EN="The stronghold will restore its power in:" ZH="距离要塞电力恢复还有：" wp=A
  - `[01000038] [Intro] 09` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Unlock input (47) p1=0 p2=0 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BattleControlOnline wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000040 wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=3 wp=C
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000052 wp=A
    - Attached: Structure:CAKANE03@(55,198)
  - `[01000042] [Ob1] KF and Lancer` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish09`] EN="The exoskeletons will help Our troops survive longer on the battlefield." ZH="这些外骨骼护甲会帮助 “我们” 的士兵在战场上存活的更久。" wp=A
    - Action: Text Trigger... (11) CSF[`Mission:vanish10`] EN="It is also time to deploy the first new cybernetically enhanced soldiers." ZH="现在也正是将第一批新式半机械强化士兵投入战场的最佳时机。" wp=A
  - `[01000044] [Trans] Power Back` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000044 wp=A
  - `[01000072] [Trans] Situation Assessment` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish17`] EN="We do have contact. Reassessing situation.." ZH="收到通讯信号。 正在重新评估状况..." wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000074 wp=A
    - Action: Play music theme... (20) p1=8 p2=Volkloop wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPSYB wp=SY
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
  - `[01000080] [Trans] Case 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish21`] EN="Yuri's Psychic Beacons and Amplifiers must be affected by his device in Antarctica." ZH="心灵信标和心灵控制增幅器一定是受到了尤里在南极的巨塔的影响。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000082 wp=A
  - `[01000082] [Trans] Case 5` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish22`] EN="It could explain why he begun reestablishing his psychic network around the world." ZH="这就可以解释他开始在全球重建心灵控制网络的原因。" wp=A
    - Action: Text Trigger... (11) CSF[`Mission:vanish23`] EN="The device at the South Pole must be its core, but is not at full power yet somehow." ZH="南极点的那座巨塔一定是心灵控制网络的核心， 但出于某些原因它还没有全功率运作。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000084 wp=A
  - `[01000088] [Ob2] Intro 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Play speech... (21) p1=6 p2=EVA_EstablishBattlefieldControl wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000090 wp=A
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000242 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000244 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001083 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001085 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=519 wp=A
    - Action: Resize Player View... (40) p1=0 p2=0 wp=A
    - Attached: Structure:CAKANE03@(141,322)
  - `[01000090] [Ob2] Intro 02` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish25`] EN="If We destroy the Beacon in the fortress, We can at least delay it long enough here." ZH="如果 “我们” 能摧毁要塞中的心灵信标， 那至少可以将心灵控制的波及延长足够久。" wp=A
    - Action: Action#131 (131) p1=9 p2=NAPSYB wp=120
    - Action: Enable Trigger... (53) p1=2 p2=01000092 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=A
    - Action: Make Enemy... (38) p1=0 p2=10 wp=A
    - Action: Make Enemy... (38) p1=0 p2=27 wp=A
  - `[01000103] [Intro] Power Down` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["0"]
    - Action: Change House... (14) p1=0 p2=3 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000103 wp=A
    - Attached: Structure:FATRAP@(328,139)
  - `[01000116] [Other] Tank Bunker 01` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=O
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=P
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000114(Splatter Bunker) wp=Q
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=R
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=S
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000114(Splatter Bunker) wp=T
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=U
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=V
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=W
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=X
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=Y
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=Z
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AA
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AB
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AC
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AD
  - `[01000118] [Other] Tank Bunker 02` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AE
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000114(Splatter Bunker) wp=AG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=AH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=AI
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000114(Splatter Bunker) wp=AJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AK
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AL
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AM
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=AQ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=AR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AT
  - `[01000120] [Other] Tank Bunker 03` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000115(Marauder Bunker) wp=AV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000115(Marauder Bunker) wp=AW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=AX
  - `[01000203] [Ob2] Beacon Destroyed1: Free US` (house=Headquaters, disabled=true)
    - Event: Tech type does not exist (61) params=["0","NAPSYB"]
    - Action: Play music theme... (20) p1=8 p2=DestinyCombat wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: All Change House... (36) p1=0 p2=0 wp=A
    - Action: All to Hunt (6) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000207 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001732 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001145 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001153 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001155 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001760 wp=A
    - Action: Reinforcement (Team)... (7) Team=01001822(US Para 567) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001844(US Para 568) wp=A
  - `[01000205] [Ob2] Beacon Destroyed3: If There's Remnants` (house=ScorpionCell, disabled=true)
    - Event: Any Event (8) params=["25"]
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=L
    - Action: Text Trigger... (11) CSF[`Mission:vanish56`] EN="Some members of Our initial strike force are still alive, freed from the Psychic Beacon." ZH="“我们” 先前派出的突击部队中还有一些摆脱了心灵信标控制的幸存者。" wp=A
    - Action: All Change House... (36) p1=0 p2=11 wp=A
  - `[01000207] [Ob2] Beacon Destroyed2` (house=ScorpionCell, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001095 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000205 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001259 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001436 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000893 wp=A
  - `[01000248] [Ob2] Intro Spwan 04` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000241("LC" Future 126) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000240("LC" Future 125) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000239("LC" Future 124) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000238("LC" Future 123) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000237("LC" Future 122) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000236("LC" Future 121) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000235("LC" Future 120) wp=A
  - `[01000258] [Ob2] Ready 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish29`] EN="YUNRU: \"I couldn't save my family.. I'm not sure I can save anyone.\"" ZH="云茹： “我之前没能救下我的家人... 老实说， 我也不知道我能不能救下所有人...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000260 wp=A
  - `[01000382] [Ob2_Proto] Player Left 04 Announce` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=J
    - Action: Text Trigger... (11) CSF[`Mission:vanish31`] EN="The data on Iron Dragons was lost in the Kashmir explosion. These are the last." ZH="铁龙坦克的数据资料在克什米尔核爆中全部遗失了， 这些是 “我们” 仅存的铁龙坦克了。" wp=A
  - `[01000436] [Ob2_Proto] Player Right 04 Announce` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=K
    - Action: Text Trigger... (11) CSF[`Mission:vanish31`] EN="The data on Iron Dragons was lost in the Kashmir explosion. These are the last." ZH="铁龙坦克的数据资料在克什米尔核爆中全部遗失了， 这些是 “我们” 仅存的铁龙坦克了。" wp=A
  - `[01000440] [DE_Ob2_Proto] Player Left More Future` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforcement (Team)... (7) Team=01000350(Player Future 199) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000351(Player Future 200) wp=A
  - `[01000442] [Ob2_Proto] Player Left 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000354(Player Gharial 173) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000355(Player Tarchia 174) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000356(Player Future 161) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000357(Player Future 203) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000358(Player Future 165) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000359(Player Tarchia 171) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000360(Player Gharial 172) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000444 wp=A
  - `[01000453] [Ob2_Clone] 250` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IQ
    - Action: Disable Trigger... (54) p1=2 p2=01000453 wp=A
  - `[01000456] [Ob2_Proto] AI Left 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000372(AI Gharial 173) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000373(AI Tarchia 174) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000374(AI Future 161) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000375(AI Future 203) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000376(AI Future 165) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000377(AI Tarchia 171) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000378(AI Gharial 172) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000458 wp=A
  - `[01000466] [DE_Ob2_Proto] Player Right More Future` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforcement (Team)... (7) Team=01000404(Player Future 201) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000405(Player Future 202) wp=A
  - `[01000468] [Ob2_Proto] Player Right 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000408(Player Gharial 195) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000409(Player Tarchia 193) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000410(Player Future 184) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000411(Player Future 204) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000412(Player Future 178) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000413(Player Tarchia 186) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000414(Player Gharial 190) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000470 wp=A
  - `[01000478] [Ob2_Proto] AI Right 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01000426(AI Gharial 195) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000427(AI Tarchia 193) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000428(AI Future 184) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000429(AI Future 204) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000430(AI Future 178) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000431(AI Tarchia 186) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000432(AI Gharial 190) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000480 wp=A
  - `[01000550] [Ob2_Clone] 250 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000453 wp=A
    - Attached: Structure:NACLON@(99,221)
  - `[01000552] [Ob2_Clone] 251` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IR
    - Action: Disable Trigger... (54) p1=2 p2=01000552 wp=A
  - `[01000554] [Ob2_Clone] 251 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000552 wp=A
    - Attached: Structure:NACLON@(99,225)
  - `[01000556] [Ob2_Clone] 252` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IS
    - Action: Disable Trigger... (54) p1=2 p2=01000556 wp=A
  - `[01000558] [Ob2_Clone] 252 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000556 wp=A
    - Attached: Structure:NACLON@(99,229)
  - `[01000560] [Ob2_Clone] 253` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IT
    - Action: Disable Trigger... (54) p1=2 p2=01000560 wp=A
  - `[01000562] [Ob2_Clone] 253 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000560 wp=A
    - Attached: Structure:NACLON@(103,221)
  - `[01000564] [Ob2_Clone] 254` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IU
    - Action: Disable Trigger... (54) p1=2 p2=01000564 wp=A
  - `[01000566] [Ob2_Clone] 254 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000564 wp=A
    - Attached: Structure:NACLON@(103,225)
  - `[01000568] [Ob2_Clone] 255` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IV
    - Action: Disable Trigger... (54) p1=2 p2=01000568 wp=A
  - `[01000570] [Ob2_Clone] 255 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000568 wp=A
    - Attached: Structure:NACLON@(103,229)
  - `[01000572] [Ob2_Clone] 256` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IW
    - Action: Disable Trigger... (54) p1=2 p2=01000572 wp=A
  - `[01000574] [Ob2_Clone] 256 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000572 wp=A
    - Action: Local Set... (56) p1=0 p2=21 wp=A
    - Attached: Structure:NACLON@(122,249)
  - `[01000576] [Ob2_Clone] 257` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IX
    - Action: Disable Trigger... (54) p1=2 p2=01000576 wp=A
  - `[01000578] [Ob2_Clone] 257 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000576 wp=A
    - Attached: Structure:NACLON@(96,169)
  - `[01000580] [Ob2_Clone] 258` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IY
    - Action: Disable Trigger... (54) p1=2 p2=01000580 wp=A
  - `[01000582] [Ob2_Clone] 258 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000580 wp=A
    - Attached: Structure:NACLON@(96,176)
  - `[01000584] [Ob2_Clone] 259` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=IZ
    - Action: Disable Trigger... (54) p1=2 p2=01000584 wp=A
  - `[01000586] [Ob2_Clone] 259 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000584 wp=A
    - Attached: Structure:NACLON@(103,169)
  - `[01000588] [Ob2_Clone] 260` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JA
    - Action: Disable Trigger... (54) p1=2 p2=01000588 wp=A
  - `[01000590] [Ob2_Clone] 260 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000588 wp=A
    - Attached: Structure:NACLON@(103,176)
  - `[01000592] [Ob2_Clone] 261` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JB
    - Action: Disable Trigger... (54) p1=2 p2=01000592 wp=A
  - `[01000594] [Ob2_Clone] 261 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000592 wp=A
    - Action: Local Set... (56) p1=0 p2=22 wp=A
    - Attached: Structure:NACLON@(122,150)
  - `[01000596] [Ob2_Clone] 262` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JC
    - Action: Disable Trigger... (54) p1=2 p2=01000596 wp=A
  - `[01000598] [Ob2_Clone] 262 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000596 wp=A
    - Action: Local Set... (56) p1=0 p2=15 wp=A
    - Attached: Structure:NACLON@(172,165)
  - `[01000600] [Ob2_Clone] 263` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JD
    - Action: Disable Trigger... (54) p1=2 p2=01000600 wp=A
  - `[01000602] [Ob2_Clone] 263 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000600 wp=A
    - Action: Local Set... (56) p1=0 p2=16 wp=A
    - Attached: Structure:NACLON@(172,168)
  - `[01000604] [Ob2_Clone] 264` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JE
    - Action: Disable Trigger... (54) p1=2 p2=01000604 wp=A
  - `[01000606] [Ob2_Clone] 264 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000604 wp=A
    - Action: Local Set... (56) p1=0 p2=17 wp=A
    - Attached: Structure:NACLON@(176,165)
  - `[01000608] [Ob2_Clone] 265` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JF
    - Action: Disable Trigger... (54) p1=2 p2=01000608 wp=A
  - `[01000610] [Ob2_Clone] 265 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000608 wp=A
    - Action: Local Set... (56) p1=0 p2=18 wp=A
    - Attached: Structure:NACLON@(176,168)
  - `[01000612] [Ob2_Clone] 266` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JG
    - Action: Disable Trigger... (54) p1=2 p2=01000612 wp=A
  - `[01000614] [Ob2_Clone] 266 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000612 wp=A
    - Action: Local Set... (56) p1=0 p2=13 wp=A
    - Attached: Structure:NACLON@(172,235)
  - `[01000616] [Ob2_Clone] 267` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000172(AI Brute) wp=JH
    - Action: Disable Trigger... (54) p1=2 p2=01000616 wp=A
  - `[01000618] [Ob2_Clone] 267 No` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000616 wp=A
    - Action: Local Set... (56) p1=0 p2=14 wp=A
    - Attached: Structure:NACLON@(176,235)
  - `[01000620] [DE_Ob2_Clone] Cycle` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["180"]
    - Action: Enable Trigger... (53) p1=2 p2=01000453 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000552 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000556 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000560 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000564 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000568 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000572 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000576 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000580 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000584 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000588 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000592 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000596 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000604 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000608 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000612 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000616 wp=A
  - `[01000622] [DM_Ob2_Clone] Cycle` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["150"]
    - Action: Enable Trigger... (53) p1=2 p2=01000453 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000552 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000556 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000560 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000564 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000568 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000572 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000576 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000580 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000584 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000588 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000592 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000596 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000604 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000608 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000612 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000616 wp=A
  - `[01000624] [DH_Ob2_Clone] Cycle` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["120"]
    - Action: Enable Trigger... (53) p1=2 p2=01000453 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000552 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000556 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000560 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000564 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000568 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000572 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000576 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000580 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000584 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000588 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000592 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000596 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000604 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000608 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000612 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000616 wp=A
  - `[01000674] [Ob2_Rein_298] Wave 1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000676 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000663(Future 212) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000664(Future 211) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000665(Future 210) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000666(Future 150) wp=A
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Attached: Unit:BFRT@(189,299)
  - `[01000694] [Ob2_Rein_297] Wave 2-1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000696 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000684(Future 232) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000685(Future 155) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000686(Future 231) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000687(Future 154) wp=A
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Attached: Unit:BFRT@(179,104)
  - `[01000756] [Ob2_Progress] Left 01 Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAPOWR@(161,266), Structure:YARAIL@(143,280), Structure:YAPOWR@(148,264), Structure:YAPOWR@(148,271), Structure:NATBNK@(169,262), Structure:NATBNK@(162,262), Structure:YAPOWR@(161,269)
  - `[01000760] [Ob2_Progress] Right 01 Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAPOWR@(147,124), Structure:YAPOWR@(147,136), Structure:YAPOWR@(148,128), Structure:YAGGUN@(140,121), Structure:YAGGUN@(140,129), Structure:YAPOWR@(148,132), Structure:NATBNK@(155,141), Structure:NATBNK@(164,141)
  - `[01000782] [Convert] CN1` (house=Chinese, disabled=false)
    - Event: Building exists... (32) params=["29"]
    - Action: Change House... (14) p1=0 p2=24 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000782 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000788 wp=A
    - Attached: Structure:FACNST@(285,180)
  - `[01000784] [Convert] CN3` (house=CN2, disabled=false)
    - Event: Building exists... (32) params=["29"]
    - Action: Change House... (14) p1=0 p2=26 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000784 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000790 wp=A
    - Attached: Structure:FACNST@(290,175)
  - `[01000786] [Convert] PF1` (house=Pacific, disabled=false)
    - Event: Building exists... (32) params=["0"]
    - Action: Change House... (14) p1=0 p2=27 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000786 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000792 wp=A
    - Attached: Structure:FACNST@(275,190)
  - `[01000788] [Convert] CN1 Neutral` (house=Chinese, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["29"]
    - Action: Change House... (14) p1=0 p2=12 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000788 wp=A
  - `[01000789] [Ob2_Rein_298] Wave 1-2` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["5"]
    - Action: Enable Trigger... (53) p1=2 p2=01000676 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000663(Future 212) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000664(Future 211) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000665(Future 210) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000666(Future 150) wp=A
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Attached: Unit:BFRT@(192,296)
  - `[01000790] [Convert] CN3 Neutral` (house=CN2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["29"]
    - Action: Change House... (14) p1=0 p2=12 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000790 wp=A
  - `[01000792] [Convert] PF1 Neutral` (house=Pacific, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["0"]
    - Action: Change House... (14) p1=0 p2=12 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000792 wp=A
  - `[01000793] [Ob2_Rein_297] Wave 2-1-2` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["4"]
    - Action: Enable Trigger... (53) p1=2 p2=01000696 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000684(Future 232) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000685(Future 155) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000686(Future 231) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000687(Future 154) wp=A
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Attached: Unit:BFRT@(183,108)
  - `[01000794] [Convert] PF3` (house=PF2, disabled=false)
    - Event: Building exists... (32) params=["0"]
    - Action: Change House... (14) p1=0 p2=29 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000794 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000796 wp=A
    - Attached: Structure:FACNST@(280,185)
  - `[01000796] [Convert] PF3 Neutral` (house=PF2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["0"]
    - Action: Change House... (14) p1=0 p2=12 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000796 wp=A
  - `[01000888] [Ob2_Air] Enable Foxtrot Hive 01` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Change House... (14) p1=0 p2=10 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001825 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001827 wp=A
    - Attached: Structure:NAAFOX@(187,313), Structure:NAAFOX@(191,309), Structure:NAAFOX@(176,105), Structure:NAAFOX@(180,109)
  - `[01000890] [Ob2_Air] Enable Foxtrot Hive 02` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Change House... (14) p1=0 p2=10 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001828 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001832 wp=A
    - Attached: Structure:NAAFOX@(272,201), Structure:NAAFOX@(276,205), Structure:NAAFOX@(282,218), Structure:NAAFOX@(278,222)
  - `[01000892] [Ob2_Clone] First Wave 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000620 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000622 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000624 wp=A
  - `[01000893] [Ob2] Reveal Map` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Local is clear... (37) params=["26"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish55`] EN="The American remnants have agreed to cooperate. We have the map of the fortress." ZH="美军幸存者同意与 “我们” 合作。 “我们” 现在拥有整个要塞的卫星图了。" wp=A
    - Action: Play sound effect... (19) p1=7 p2=SpyUplinkOn wp=A
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=584 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=585 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=586 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=587 wp=A
  - `[01000943] [AI] CN1` (house=Chinese, disabled=false)
    - Event: Building exists... (32) params=["29"]
    - Action: Production Begins (3) p1=0 p2=24 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=24 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=24 wp=A
    - Action: Create Team... (4) Team=01000925(CN1 Sentinel Create) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000947 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000949 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000740(CN Para 328) wp=MU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000742(PF Para 328) wp=MT
    - Action: Enable Trigger... (53) p1=2 p2=01000977 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001467 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001685 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001687 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001736 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000746 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001894 wp=A
    - Action: Add repeating Special Weapon... (34) p1=0 p2=122 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001914 wp=A
  - `[01000945] [AI] CN3` (house=CN2, disabled=false)
    - Event: Building exists... (32) params=["29"]
    - Action: Production Begins (3) p1=0 p2=26 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=26 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=26 wp=A
    - Action: Create Team... (4) Team=01000931(CN3 Sentinel Create) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000951 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000953 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000740(CN Para 328) wp=RN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000740(CN Para 328) wp=SC
    - Action: Enable Trigger... (53) p1=2 p2=01001471 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001689 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001691 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001738 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001896 wp=A
    - Action: Add repeating Special Weapon... (34) p1=0 p2=122 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001916 wp=A
  - `[01000955] [AI] PF1` (house=Pacific, disabled=false)
    - Event: Building exists... (32) params=["0"]
    - Action: Production Begins (3) p1=0 p2=27 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=27 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=27 wp=A
    - Action: Create Team... (4) Team=01000933(PF1 BFRT Create) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000957 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000959 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000741(CN Para 329) wp=KV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000743(PF Para 329) wp=KX
    - Action: Enable Trigger... (53) p1=2 p2=01000979 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001477 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001693 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001695 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001740 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000750 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001898 wp=A
    - Action: Create Team... (4) Team=01001912(Zephyr 326) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001918 wp=A
  - `[01000961] [AI] PF3` (house=PF2, disabled=false)
    - Event: Building exists... (32) params=["0"]
    - Action: Production Begins (3) p1=0 p2=29 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=29 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=29 wp=A
    - Action: Create Team... (4) Team=01000935(PF3 BFRT Create) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000963 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000965 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000743(PF Para 329) wp=RO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000743(PF Para 329) wp=SD
    - Action: Enable Trigger... (53) p1=2 p2=01001481 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001697 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001699 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001742 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001900 wp=A
    - Action: Create Team... (4) Team=01001913(Zephyr 594) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001920 wp=A
  - `[01000981] [Ob2] Harbinger` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish35`] EN="During Our previous battles, the Harbingers have been damaged, but We can still" ZH="先锋炮艇机在之前的战斗中遭受了重创， 但 “我们” 依然" wp=A
    - Action: Text Trigger... (11) CSF[`Mission:vanish36`] EN="make good use of them. They are now ready to bombard the designated positions." ZH="可以使用它们。 它们现在随时待命向指定地点进行轰炸。" wp=A
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Attached: Structure:CACOLM@(311,170)
  - `[01001005] [Outro] Reveal 444` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["31"]
    - Action: Reveal around waypoint... (17) p1=0 p2=444 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=445 wp=A
  - `[01001044] [Ob2_Rein_Sub] Wave 1-2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Enable Trigger... (53) p1=2 p2=01001046 wp=A
    - Action: Reinforcement (Team)... (7) Team=01001039(Qilin 292) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001026(Qilin 275) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001027(Qilin 276) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001028(Qilin 277) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001036(Qilin 289) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001040(Future 290) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001041(Future 291) wp=A
  - `[01001046] [Ob2_Rein_Sub] Wave 1-3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01001041(Future 291) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001040(Future 290) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001029(Nuwa 275) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001030(Nuwa 276) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001031(Nuwa 277) wp=A
  - `[01001083] [Ob2] Heavy Kamaz` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish37`] EN="These heavy Epsilon vehicles might be useful in the future. Our men will capture them." ZH="这些厄普西隆的重型载具也许在将来会对 “我们” 有所帮助。 “我们” 会设法派人占领几台。" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=QG
    - Attached: Unit:HKAMAZ@(172,212), Unit:HKAMAZ@(174,211), Unit:HKAMAZ@(177,207), Unit:HKAMAZ@(176,209), Unit:HKAMAZ@(176,211)
  - `[01001085] [Other] Tunnel` (house=UnitedStates, disabled=true)
    - Event: Entered by... (1) params=["11"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish38`] EN="RASHIDI: \"The Americans have built a vast train system for transport. It will be useful.\"" ZH="拉什迪： “当地美军在这里建立了一个巨大的铁路运输网络， 这会对我们有很大帮助的。”" wp=A
    - Attached: CellTag:179148@(148,179), CellTag:179169@(169,179), CellTag:180148@(148,180), CellTag:180169@(169,180), CellTag:181148@(148,181), CellTag:181169@(169,181), CellTag:182148@(148,182), CellTag:182169@(169,182), CellTag:183148@(148,183), CellTag:183169@(169,183), CellTag:217148@(148,217), CellTag:217169@(169,217), CellTag:218148@(148,218), CellTag:218169@(169,218), CellTag:219148@(148,219), CellTag:219169@(169,219), CellTag:220148@(148,220), CellTag:220169@(169,220), CellTag:221148@(148,221), CellTag:221169@(169,221)
  - `[01001087] [Other] Enemy Defense Ob2` (house=Ending1, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAGGUN wp=PA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAHADE wp=OZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAGGUN wp=PB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAHADE wp=OY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NATBNK wp=PK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPOWR wp=QP
    - Action: Enable Trigger... (53) p1=2 p2=01001089 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NATBNK wp=QS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NATBNK wp=QQ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001211(Opus Face 128) wp=NW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001211(Opus Face 128) wp=NX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC01 wp=TZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02B wp=UA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02 wp=UB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC01B wp=UC
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPOWR wp=UU
  - `[01001091] [Other] Tank Bunker 04 Ob2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=OT
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=OU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000114(Splatter Bunker) wp=QN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=OS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=PF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=PH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=PJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=QI
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=QU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=QT
  - `[01001093] [Other] Tank Bunker 05 Ob2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=OV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=OW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000114(Splatter Bunker) wp=QO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=OX
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=PD
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=PE
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=PI
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000113(Stinger Bunker) wp=QJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=QR
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000112(Opus Bunker) wp=QV
  - `[01001097] [Ob2] Nanocharge` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish53`] EN="With Our assistance, Yunru was able to use a batch of nanites for repair purposes." ZH="在 “我们” 的协助下， 云茹开发出了可以用来维修用的纳米机器人。" wp=A
    - Action: Text Trigger... (11) CSF[`Mission:vanish54`] EN="We will use nanites for much more, but right now this Nanocharge will aid Our tanks." ZH="“我们” 在将来会进一步使用纳米机器人， 但目前只能先用纳米回复场维修 “我们” 的载具。" wp=A
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001208 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001236 wp=A
    - Attached: Structure:CADFLY@(144,342), Structure:CADFLY@(147,78)
  - `[01001099] [Ob2_Rein_Back] 01 Wave 1` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Event: Local is clear... (37) params=["26"]
    - Action: Enable Trigger... (53) p1=2 p2=01001105 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=RG
    - Action: Reinforcement (Team)... (7) Team=01001107(Future 468) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001108(Future 469) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001109(Future 470) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001110(Future 471) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001121 wp=A
    - Attached: Structure:CAFORT@(27,205), Structure:CAFORT@(27,191), Structure:YARAIL@(28,203), Structure:YARAIL@(28,196), Structure:NATBNK@(28,210), Structure:NATBNK@(28,188)
  - `[01001145] [AI] US` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Production Begins (3) p1=0 p2=0 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=0 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001845 wp=A
  - `[01001196] [Ob2] Enter Core` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001193(Shadow Hunt) wp=RL
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001193(Shadow Hunt) wp=RM
  - `[01001218] [Ob2_Progress] Left 03-4` (house=Chinese, disabled=false)
    - Event: Credits exceed... (12) params=["5000000"]
    - Action: Reinforcement (Team)... (7) Team=01001222(CN MCV 441) wp=A
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Attached: Structure:CALCFGL@(313,168)
  - `[01001224] [Ob2_Progress] Left 03 Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Local Set... (56) p1=0 p2=19 wp=A
    - Attached: Structure:YAPOWR@(205,217), Structure:YAPOWR@(181,247), Structure:YAPOWR@(181,244), Structure:YAPOWR@(184,247), Structure:YAPOWR@(184,244), Structure:YAPOWR@(181,234), Structure:YAPOWR@(184,234), Structure:GAHPAD@(206,230), Structure:YAPOWR@(201,217)
  - `[01001232] [Ob2_Progress] Right 03-4` (house=Pacific, disabled=false)
    - Event: Credits exceed... (12) params=["5000000"]
    - Action: Reinforcement (Team)... (7) Team=01001223(PF MCV 442) wp=A
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Attached: Structure:CALCFGL@(314,167)
  - `[01001234] [Ob2_Progress] Right 03 Sell` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Local Set... (56) p1=0 p2=20 wp=A
    - Attached: Structure:GAHPAD@(206,166), Structure:YAPOWR@(182,166), Structure:YAPOWR@(181,153), Structure:YAPOWR@(181,156), Structure:YAPOWR@(184,156), Structure:YAPOWR@(184,153), Structure:YAPOWR@(182,169), Structure:YAPOWR@(201,182), Structure:YAPOWR@(205,182)
  - `[01001238] [Support] Enable 1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001238 wp=A
    - Attached: Structure:CAPARK01@(319,162)
  - `[01001240] [Support] Enable 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001240 wp=A
    - Attached: Structure:CAPARK04@(320,161)
  - `[01001242] [Support] Enable 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001242 wp=A
    - Attached: Structure:CAPARK05@(321,160)
  - `[01001244] [Support] Enable 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001244 wp=A
    - Attached: Structure:CAPARK06@(322,159)
  - `[01001257] [Convert] CN1 Neutral 2` (house=CN2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["29"]
    - Action: Change House... (14) p1=0 p2=12 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001257 wp=A
  - `[01001259] [Ob2] Sell Some Gatling` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001291 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001434 wp=A
    - Attached: Structure:YAGGUN@(162,206), Structure:YAGGUN@(162,193), Structure:NATBNK@(153,201), Structure:NATBNK@(153,197), Structure:NATBNK@(171,191), Structure:NATBNK@(171,207), Structure:NATBNK@(173,202), Structure:NATBNK@(173,196), Structure:YAGGUN@(213,159), Structure:NATBNK@(213,250), Structure:YAPOWR@(213,152), Structure:YAGGUN@(213,241), Structure:YAGGUN@(213,232), Structure:NATBNK@(212,228), Structure:YAPOWR@(213,244), Structure:YAPOWR@(213,247), Structure:YAPOWR@(213,155), Structure:YAGGUN@(216,246), Structure:YAGGUN@(216,154), Structure:NATBNK@(213,149), Structure:YAGGUN@(213,168), Structure:NATBNK@(212,170)
  - `[01001291] [Ob2] Sell Some Gatling 2` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["19"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:NATBNK@(186,258), Structure:NATBNK@(175,258), Structure:YAGGUN@(181,257), Structure:YAGGUN@(194,253), Structure:NATBNK@(192,256), Structure:NATBNK@(190,245), Structure:YAPOWR@(191,252), Structure:YAPOWR@(191,249)
  - `[01001324] [Outro] Reshroud` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Reshroud map (51) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001746 wp=A
    - Action: Resize Player View... (40) p1=0 p2=0 wp=A
  - `[01001334] [Outro] CN MCV 02` (house=CN2, disabled=false)
    - Event: Credits exceed... (12) params=["5000000"]
    - Action: Reinforcement (Team)... (7) Team=01001332(CN MCV 63) wp=A
    - Action: Change House... (14) p1=0 p2=25 wp=A
    - Attached: Structure:CALCFGL@(315,166)
  - `[01001338] [Outro] PF MCV 02` (house=PF2, disabled=false)
    - Event: Credits exceed... (12) params=["5000000"]
    - Action: Reinforcement (Team)... (7) Team=01001333(PF MCV 65) wp=A
    - Action: Change House... (14) p1=0 p2=28 wp=A
    - Attached: Structure:CALCFGL@(316,165)
  - `[01001342] [Outro] Text 03` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish49`] EN="The Beacon is gone. It's still a matter of time before everything falls to Yuri." ZH="心灵信标被摧毁了， 但全世界落入尤里的控制之中只是个时间问题。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001344 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001349 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001351 wp=A
  - `[01001344] [Outro] Text 04` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish50`] EN="YUNRU: \"It hasn't reached its full power, but soon not even here will be far enough.\"" ZH="云茹： “它的力量还并不完全， 但即使是这里距离再远， 不久后也会落入他的控制。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001775 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=OA
  - `[01001349] [Outro] Change to Ending1` (house=Ending1, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=30 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=UM
    - Attached: Infantry:KNIGHT@(193,71), Infantry:KNIGHT@(193,69), Infantry:KNIGHT@(193,70), Infantry:KNIGHT@(193,68), Infantry:KNIGHT@(195,70), Infantry:KNIGHT@(195,69), Infantry:KNIGHT@(195,71), Infantry:KNIGHT@(195,68), Infantry:FLAKT@(230,73), Infantry:FLAKT@(230,71), Infantry:SHK@(246,63), Unit:CTNK@(242,54), Unit:CTNK@(242,48), Unit:EMPR@(245,61), Unit:CTNK@(236,74), Unit:CTNK@(236,72), Unit:CTNK@(238,74), Unit:CTNK@(238,72), Unit:JACKAL@(227,52), Unit:GHTNK@(189,64), Unit:GHTNK@(201,63), Unit:SENT@(202,68), Unit:SENT@(202,74), Unit:CIVP@(233,87), Unit:CTNK@(230,89), Unit:CTNK@(230,84), Structure:NAAIR@(235,75), Structure:CAROAD@(220,82), Structure:NAHAND@(243,70), Structure:NARADR@(242,83), Structure:NAINDP@(217,86), Structure:NASPOT@(236,60), Structure:NASPOT@(236,44), Structure:GASNPR@(215,60), Structure:GASNPR@(215,44), Structure:NAPRIS@(242,78), Structure:NASPOT@(226,70), Structure:NAWEAP@(223,86), Structure:CARODS01@(223,82), Structure:CADWARB@(214,74), Structure:GASNPR@(192,56), Structure:GASNPR@(192,47), Structure:GASNPR@(199,56), Structure:GASNPR@(199,47)
  - `[01001396] [Outro] Move Camera` (house=Ending1, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Move camera to waypoint... (48) p1=0 p2=3 wp=PN
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPRIS wp=QB
  - `[01001433] [Convert] PF1 Neutral 2` (house=PF2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["0"]
    - Action: Change House... (14) p1=0 p2=12 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001433 wp=A
  - `[01001434] [Ob2] Sell Some Gatling 3` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["20"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:NATBNK@(186,141), Structure:NATBNK@(175,141), Structure:NATBNK@(190,154), Structure:NATBNK@(191,144), Structure:YAPOWR@(191,151), Structure:YAPOWR@(191,148), Structure:YAGGUN@(181,144)
  - `[01001440] [Ob2_Progress] Center Sell` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["19"]
    - Event: Local is set... (36) params=["20"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAGGUN@(194,184), Structure:YAGGUN@(194,216), Structure:YAPOWR@(190,216), Structure:YAPOWR@(182,216), Structure:YAHADE@(182,207), Structure:YAHADE@(182,192), Structure:YAGGUN@(182,203), Structure:YAGGUN@(182,197), Structure:NATBNK@(193,203), Structure:NATBNK@(193,196), Structure:YAPOWR@(176,190), Structure:YAPOWR@(176,186), Structure:YAPOWR@(172,186), Structure:YARAIL@(175,180), Structure:YARAIL@(171,184), Structure:YAGRND@(174,215), Structure:YARAIL@(171,214), Structure:YARAIL@(179,214)
  - `[01001444] [Ob2_Progress] Left Wing Sell` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["21"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAGGUN@(96,248), Structure:YAPOWR@(92,261), Structure:YAPOWR@(88,261), Structure:YAPSYT@(89,258), Structure:YAGGUN@(96,252), Structure:YAGGUN@(100,263), Structure:YAGGUN@(104,263), Structure:YARAIL@(97,263), Structure:YARAIL@(107,263)
  - `[01001448] [Ob2_Progress] Right Wing Sell` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["22"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAPOWR@(89,137), Structure:YAPOWR@(93,137), Structure:YAPSYT@(89,142), Structure:YAGGUN@(96,152), Structure:YAGGUN@(96,148), Structure:YARAIL@(107,136), Structure:YARAIL@(97,136), Structure:YAGGUN@(100,136), Structure:YAGGUN@(104,136)
  - `[01001450] [Ob2_Clone] First Wave` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000453 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000552 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000556 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000560 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000564 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000568 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000572 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000576 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000580 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000584 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000588 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000592 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000596 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000604 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000608 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000612 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000616 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000892 wp=A
  - `[01001542] [Ob2_AI] PC01 AI Shadow` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["240"]
    - Action: Create Team... (4) Team=01000522(PC01 AI Shadow) wp=A
  - `[01001572] [Ob2_AI] PC03 AI Shadow` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["480"]
    - Action: Create Team... (4) Team=01001476(PC03 AI Shadow) wp=A
  - `[01001584] [Ob2_AI] PC04 AI Tanks` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["180"]
    - Action: Enable Trigger... (53) p1=2 p2=01001586 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001588 wp=A
  - `[01001610] [Ob2_AI] PC06 AI Shadow` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["240"]
    - Action: Create Team... (4) Team=01001488(PC06 AI Shadow) wp=A
  - `[01001640] [Ob2_AI] PC08 AI Shadow` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["480"]
    - Action: Create Team... (4) Team=01001494(PC08 AI Shadow) wp=A
  - `[01001652] [Ob2_AI] PC09 AI Tanks` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["180"]
    - Action: Enable Trigger... (53) p1=2 p2=01001654 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001656 wp=A
  - `[01001685] [AI] CN1 Barracks Fuse` (house=CN1, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=TE
  - `[01001687] [AI] CN1 Factory Fuse` (house=CN1, disabled=true)
    - Event: Elapsed Time... (13) params=["120"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=TF
    - Action: Local Set... (56) p1=0 p2=23 wp=A
  - `[01001689] [AI] CN3 Barracks Fuse` (house=CN3, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=TI
  - `[01001691] [AI] CN3 Factory Fuse` (house=CN3, disabled=true)
    - Event: Elapsed Time... (13) params=["120"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=TJ
  - `[01001693] [AI] PF1 Barracks Fuse` (house=PF1, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=TG
  - `[01001695] [AI] PF1 Factory Fuse` (house=PF1, disabled=true)
    - Event: Elapsed Time... (13) params=["120"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=TH
    - Action: Local Set... (56) p1=0 p2=24 wp=A
  - `[01001697] [AI] PF3 Barracks Fuse` (house=PF3, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=TK
  - `[01001699] [AI] PF3 Factory Fuse` (house=PF3, disabled=true)
    - Event: Elapsed Time... (13) params=["120"]
    - Event: Building exists... (32) params=["694"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=TL
  - `[01001748] [Outro] 01b: Common:Spawn Paradox` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAENGN wp=UN
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_002____ wp=A
  - `[01001789] [Ob2_Rein_Sub] Wave 1-2 Right` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01001041(Future 291) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001039(Qilin 292) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001040(Future 290) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001036(Qilin 289) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001791 wp=A
  - `[01001791] [Ob2_Rein_Sub] Wave 1-3 Right` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01001041(Future 291) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001040(Future 290) wp=A
  - `[01001797] [Other] Dead End` (house=UnitedStates, disabled=true)
    - Event: Entered by... (1) params=["11"]
    - Action: Text Trigger... (11) CSF[`Mission:vanish58`] EN="This seems to be a loading bay, but the tunnel to the other side has been blocked." ZH="这里好像是一个货物装卸区， 但是通向另一边的隧道已经被堵上了。" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=557 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=UJ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=11 wp=UK
    - Attached: CellTag:198117@(117,198), CellTag:199117@(117,199), CellTag:200117@(117,200), CellTag:201117@(117,201), CellTag:202117@(117,202)
  - `[01001803] [/Debug]` (house=UnitedStates, disabled=true)
    - Event: Tech type exists (60) params=["1","PROME"]
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
  - `[01001847] [AI] CN MCV` (house=Chinese, disabled=false)
    - Event: Local is set... (36) params=["32"]
    - Event: Event#82 (82) params=["0","SMCV"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NACNST wp=UX
    - Action: Enable Trigger... (53) p1=2 p2=01001914 wp=A
  - `[01001849] [AI] CN2 MCV` (house=CN2, disabled=false)
    - Event: Local is set... (36) params=["33"]
    - Event: Event#82 (82) params=["0","SMCV"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NACNST wp=UY
    - Action: Enable Trigger... (53) p1=2 p2=01001916 wp=A
  - `[01001851] [AI] PF MCV` (house=Pacific, disabled=false)
    - Event: Local is set... (36) params=["34"]
    - Event: Event#82 (82) params=["0","AMCV"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GACNST wp=UZ
    - Action: Enable Trigger... (53) p1=2 p2=01001918 wp=A
  - `[01001853] [AI] PF2 MCV` (house=PF2, disabled=false)
    - Event: Local is set... (36) params=["35"]
    - Event: Event#82 (82) params=["0","AMCV"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GACNST wp=VA
    - Action: Enable Trigger... (53) p1=2 p2=01001920 wp=A
  - `[01001864] [Ob2] Egg 01` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Local Set... (56) p1=0 p2=36 wp=A
    - Attached: Structure:CAWELL01@(96,284)
  - `[01001866] [Ob2] Egg 02` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Local Set... (56) p1=0 p2=37 wp=A
    - Attached: Structure:CAWELL01@(212,267)
  - `[01001868] [Ob2] Egg 03` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Local Set... (56) p1=0 p2=38 wp=A
    - Attached: Structure:CAWELL01@(237,171)
  - `[01001870] [Ob2] Egg 04` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Local Set... (56) p1=0 p2=39 wp=A
    - Attached: Structure:CAWELL01@(125,98)
  - `[01001872] [Ob2] Egg On` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["36"]
    - Event: Local is set... (36) params=["37"]
    - Event: Local is set... (36) params=["38"]
    - Event: Local is set... (36) params=["39"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Text Trigger... (11) CSF[`mission:vanish60`] EN="Most unusual. We assumed it was an aurora, but a meteor storm is approaching." ZH="有点神奇， “我们” 以为这是极光， 没想到居然是正在迫近的陨石风暴。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001882 wp=A
  - `[01001874] [Ob2] Egg Off` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Action#142 (142) p1=0 p2=73 wp=A
    - Action: Action#143 (143) p1=0 p2=80 wp=A
    - Action: Action#144 (144) p1=0 p2=73 wp=A
  - `[01001876] [Ob2] Egg Highland` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Meteor Shower At... (58) p1=0 p2=3 wp=B
  - `[01001878] [Ob2] Egg Left` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Meteor Shower At... (58) p1=0 p2=3 wp=VK
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=VX
  - `[01001880] [Ob2] Egg Right` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Meteor Shower At... (58) p1=0 p2=3 wp=VL
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=VY
  - `[01001882] [Ob2] Egg On 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Enable Trigger... (53) p1=2 p2=01001880 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001878 wp=A
    - Action: Action#142 (142) p1=0 p2=50 wp=A
    - Action: Action#143 (143) p1=0 p2=125 wp=A
    - Action: Action#144 (144) p1=0 p2=100 wp=A
    - Action: Meteor Shower At... (58) p1=0 p2=3 wp=VH
    - Action: Meteor Shower At... (58) p1=0 p2=3 wp=VI
    - Action: Meteor Shower At... (58) p1=0 p2=3 wp=VJ
    - Action: Enable Trigger... (53) p1=2 p2=01001874 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001876 wp=A
  - `[01001906] [EASY] Crates Part I` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=VQ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=VR
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=WD
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=WE
  - `[01001908] [EASY] Crates Part II` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=VS
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=VT
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=VU
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=WH
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=WF
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=WI
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=WG
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=VV
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=WJ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=WK
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=WL
  - `[01001914] [AI] CN MCV Fuse` (house=Chinese, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["29"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NACNST wp=UX
  - `[01001916] [AI] CN2 MCV Fuse` (house=CN2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["29"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NACNST wp=UY
  - `[01001918] [AI] PF MCV Fuse` (house=Pacific, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["0"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GACNST wp=UZ
  - `[01001920] [AI] PF2 MCV Fuse` (house=PF2, disabled=true)
    - Event: Entered by (unit/type)... (57) params=["0"]
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GACNST wp=VA
  - `[01001926] [MEDIUM] Crates Part II` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=VS
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=VT
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=WJ
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=VV
  - `[01001941] [Ob2_Rein_Main] Charge 6` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
    - Action: Create Team... (4) Team=01001928(Future Charge) wp=A
  - `[INTRO_001____] [Outro] 01: Common: Reveal Paradox` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Play Anim At... (41) p1=0 p2=256 wp=UO
    - Action: Reveal around waypoint... (17) p1=0 p2=501 wp=A
    - Action: Action#112 (112) p1=0 p2=0 wp=SG
    - Action: Enable Trigger... (53) p1=2 p2=01001748 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ChronosphereMove wp=A
  - `[INTRO_003____] [Outro] 03: Common: Yunru approach Paradox` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Reinforcement (Team)... (7) Team=01001377(Outro Yunru 2) wp=Q
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_003B____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_004____ wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=2 wp=SK
    - Action: Reveal around waypoint... (17) p1=0 p2=505 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=504 wp=A
  - `[INTRO_004____] [Outro] 04: Common: Tanya Escorts` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Reinforcement (Team)... (7) Team=01001387(Outro Allied 507) wp=Q
    - Action: Reinforcement (Team)... (7) Team=01001388(Outro Allied 508) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_005____ wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=507 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=508 wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=3 wp=SP
    - Action: Create Team... (4) Team=01001383(Tanya !) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fvision:intro4`] EN="TANYA: \"So it's you. The Kashmiri scientist. And.. General Carville! What's all this?\"" ZH="谭雅： “原来是你啊... 那个克什米尔的中国科学家。 还有... 卡维利将军？！ 到底发生了什么？ ”" wp=A
  - `[INTRO_005____] [Outro] 05: Common: Foehn Escorts` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01001392(Outro Foehn 512) wp=Q
    - Action: Reinforcement (Team)... (7) Team=01001393(Outro Foehn 513) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fvision:intro5`] EN="YUNRU: \"It's not the time to explain everything. We're all losing, we must act quickly.\"" ZH="云茹： “我们没时间解释一切了。 我们都处于生死存亡的边缘， 我们必须加快行动的步伐。”" wp=A
    - Action: Create Team... (4) Team=01001381(Yunru *) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=510 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=511 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_003D____ wp=A
  - `[INTRO_F02____] [Outro] F02: Reveal 1 & 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_F03____ wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=404 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=405 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=427 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=428 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=401 wp=A
  - `[INTRO_F03____] [Outro] F03: Yunru Exit` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["30"]
    - Action: Reinforcement (Team)... (7) Team=01001365(Outro Yunru) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_F04____ wp=A
    - Action: Text Trigger... (11) CSF[`mission:fvision:fn_intro2`] EN="What occurred at the South Pole left her with no options, but to agree to Our strategy." ZH="南极点战场上的局势已经让他们无路可退了， 他们同意按照 “我们”的计划行事。" wp=A
  - `[INTRO_F04____] [Outro] F04: Yunru + Jackal` (house=Ending1, disabled=true)
    - Event: Local is set... (36) params=["31"]
    - Action: Create Team... (4) Team=01001368(Outro Jackal) wp=A
    - Action: Create Team... (4) Team=01001372(Outro Ironwing Leave) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001374(Outro Future 435) wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=2 wp=PP
    - Action: Reinforcement (Team)... (7) Team=01001373(Outro Future 434) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fvision:fn_intro3`] EN="The coordinates of this Alaskan base have been delivered to the Allies in the Antarctic." ZH="阿拉斯加要塞的坐标已经传输给了位于南极的盟军部队。" wp=A
  - `[INTRO_F05____] [Outro] F05: Enter Tunnel` (house=UnitedStates, disabled=true)
    - Event: Entered by... (1) params=["30"]
    - Action: Text Trigger... (11) CSF[`mission:fvision:fn_intro4`] EN="In the darkest hour, this final Chronoshift has given Us a chance to turn things around." ZH="在这个至暗时刻， 最后的超时空传送将赐予 “我们” 一个绝地逆转的机会。" wp=A
  - `[INTRO_F06____] [Outro] F06: Reshroud` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_001____ wp=A
    - Action: Reshroud map (51) p1=0 p2=0 wp=A
  - `[INTRO_003B____] [Outro] 03b: Common: Tanya -> Yunru` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Create Team... (4) Team=01001379(Tanya ?) wp=Q
    - Action: Text Trigger... (11) CSF[`mission:fvision:intro2`] EN="TANYA: \"So you've liberated our old Alaskan stronghold from Yuri. Who are you?\"" ZH="谭雅： “是你们将阿拉斯加要塞从尤里的控制中解救出来的吗？ 你们到底是什么人？”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_003C____ wp=A
  - `[INTRO_003C____] [Outro] 03c: Common: Yunru: I am my name` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Create Team... (4) Team=01001381(Yunru *) wp=Q
    - Action: Text Trigger... (11) CSF[`mission:fvision:intro3`] EN="YUNRU: \"I made the thing that made us contact you. We have a common enemy.\"" ZH="云茹： “是我制造的AI设法让咱们取得联系的， 我们有一个共同的敌人。”" wp=A
    - Action: Reinforcement (Team)... (7) Team=01001861(Carveille) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001862(Rashidi) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001863(Huntress) wp=A
  - `[INTRO_003D____] [Outro] 05b: Common: Yunru -> I saw Yuri` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fvision:intro6`] EN="YUNRU: \"Yuri's worldwide mind control is happening, your weapon can still counter it.\"" ZH="云茹： “尤里的全球心灵控制的计划注定会实现， 我们必须利用你们的武器来抵抗它。”" wp=A
    - Action: Create Team... (4) Team=01001381(Yunru *) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INTRO_003E____ wp=A
  - `[INTRO_003E____] [Outro] 05c: Common: Yunru -> Save Something else` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fvision:intro7`] EN="YUNRU: \"Your attack did buy us time, but it's not enough to stop it. It's inevitable.\"" ZH="云茹： “你们发动的袭击为我们争取了时间， 但这还不足以阻止他。 这是一场无法避免的灾难。”" wp=A
    - Action: Create Team... (4) Team=01001381(Yunru *) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001394 wp=A

### FREMNANT — Foehn Origins: The Remnant (焚风任务06：传承者（结局）)
- Source: `expandmo97.mix/FREMNANT.MAP`
- Stats: 931 triggers, 112 text actions, 118 secret/easter-egg candidate triggers, 329 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `GameOn,0` (set=1, clear=3, check=41)
  - Var 1: `AllowEpsilonSpawn,0` (set=1, clear=3, check=65)
  - Var 2: `MentalOmegaEffect,0` (set=1, clear=1, check=3)
  - Var 3: `L_WF1_Alive,1` (set=0, clear=1, check=10)
  - Var 4: `L_WF2_Alive,1` (set=0, clear=1, check=10)
  - Var 5: `L_WF3_Alive,1` (set=0, clear=1, check=10)
  - Var 6: `R_WF1_Alive,1` (set=0, clear=1, check=10)
  - Var 7: `R_WF2_Alive,1` (set=0, clear=1, check=10)
  - Var 8: `R_WF3_Alive,1` (set=0, clear=1, check=10)
  - Var 9: `L_tA_Alive,1` (set=0, clear=1, check=16)
  - Var 10: `L_tB_Alive,1` (set=0, clear=1, check=16)
  - Var 11: `L_tC_Alive,1` (set=0, clear=1, check=16)
  - Var 12: `R_tA_Alive,1` (set=0, clear=1, check=16)
  - Var 13: `R_tB_Alive,1` (set=0, clear=1, check=16)
  - Var 14: `R_tC_Alive,1` (set=0, clear=1, check=16)
  - Var 15: `L_BAY_Available,0` (set=1, clear=0, check=0)
  - Var 16: `L_WF1_Available,0` (set=5, clear=3, check=3)
  - Var 17: `L_WF2_Available,0` (set=6, clear=3, check=3)
  - Var 18: `L_WF3_Available,0` (set=6, clear=3, check=3)
  - Var 19: `R_BAY_Available,0` (set=1, clear=0, check=0)
  - Var 20: `R_WF1_Available,0` (set=5, clear=3, check=3)
  - Var 21: `R_WF2_Available,0` (set=5, clear=3, check=3)
  - Var 22: `R_WF3_Available,0` (set=5, clear=3, check=3)
  - Var 23: `L_tA_Bay,0` (set=2, clear=3, check=3)
  - Var 24: `L_tB_Bay,0` (set=2, clear=3, check=3)
  - Var 25: `L_tC_Bay,0` (set=2, clear=3, check=3)
  - Var 26: `R_tA_Bay,0` (set=2, clear=3, check=3)
  - Var 27: `R_tB_Bay,0` (set=2, clear=3, check=3)
  - Var 28: `R_tC_Bay,0` (set=2, clear=3, check=3)
  - Var 29: `L_WF1_Ready,0` (set=1, clear=6, check=3)
  - Var 30: `L_WF2_Ready,0` (set=1, clear=6, check=3)
  - Var 31: `L_WF3_Ready,0` (set=1, clear=6, check=3)
  - Var 32: `R_WF1_Ready,0` (set=1, clear=6, check=3)
  - Var 33: `R_WF2_Ready,0` (set=1, clear=6, check=3)
  - Var 34: `R_WF3_Ready,0` (set=1, clear=6, check=3)
  - Var 35: `L_tA_Loaded,0` (set=3, clear=2, check=5)
  - Var 36: `L_tB_Loaded,0` (set=3, clear=2, check=5)
  - Var 37: `L_tC_Loaded,0` (set=3, clear=2, check=5)
  - Var 38: `R_tA_Loaded,0` (set=3, clear=2, check=5)
  - Var 39: `R_tB_Loaded,0` (set=3, clear=2, check=5)
  - Var 40: `R_tC_Loaded,0` (set=3, clear=2, check=5)
  - Var 41: `TimerFieldSwitch,0` (set=1, clear=4, check=6)
  - Var 42: `PlayerIsFoehn,0` (set=0, clear=0, check=0)
  - Var 43: `PlayerIsAllied,0` (set=0, clear=0, check=0)
  - Var 44: `PlayerIsSoviet,0` (set=0, clear=0, check=0)
  - Var 45: `Truck At Tunnel,0` (set=0, clear=1, check=2)
  - Var 46: `Driller,0` (set=0, clear=1, check=1)
  - Var 47: `Breached US,0` (set=1, clear=0, check=1)
  - Var 48: `Breached CN,0` (set=1, clear=0, check=1)
  - Var 49: `Breached PF,0` (set=1, clear=0, check=1)
  - Var 50: `Breached CN 2,0` (set=1, clear=0, check=1)
  - Var 51: `Breached PF 2,0` (set=1, clear=0, check=1)
  - Var 52: `TimeFreeze,0` (set=1, clear=1, check=77)
  - Var 53: `MOre Enemy 1,0` (set=3, clear=0, check=6)
  - Var 54: `MOre Enemy 2,0` (set=2, clear=0, check=1)
  - Var 55: `MOre Enemy 3,0` (set=1, clear=0, check=1)
  - Var 56: `MOre Enemy 4,0` (set=1, clear=0, check=1)
  - Var 57: `Attack CN 1,1` (set=1, clear=1, check=1)
  - Var 58: `Attack CN 2,0` (set=1, clear=1, check=1)
  - Var 59: `Attack CN 3,0` (set=1, clear=1, check=1)
  - Var 60: `Attack PF 1,0` (set=1, clear=1, check=1)
  - Var 61: `Attack PF 2,0` (set=1, clear=1, check=1)
  - Var 62: `Attack US,0` (set=1, clear=1, check=1)
  - Var 63: `Attack CN 4,0` (set=1, clear=1, check=1)
  - Var 64: `Attack CN 5,0` (set=1, clear=1, check=1)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000018] [0_Intro] 10: Back to Engine and move leaders` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Action#112 (112) p1=0 p2=0 wp=D
    - Action: Move camera to waypoint... (48) p1=0 p2=0 wp=D
    - Action: Enable Trigger... (53) p1=2 p2=01000020 wp=A
    - Action: Create Team... (4) Team=01000007(Yunru Out) wp=A
    - Action: Create Team... (4) Team=01000185(Tanya to 38) wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Create Team... (4) Team=01000201(Generals Enter Tent 1) wp=A
    - Action: Create Team... (4) Team=01000216(Generals Enter Tent 2) wp=A
    - Action: Create Team... (4) Team=01000639(DESOR 367) wp=A
    - Action: Create Team... (4) Team=01000640(DESOR 368) wp=A
    - Action: Create Team... (4) Team=01000658(Scientist out) wp=A
  - `[01000140] [Text] Train Briefing 1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:traintimer1`] EN="RASHIDI: \"Our scientists and engineers will work on the components in all facilities.\"" ZH="拉什迪： “我们的科学家和工程师们会对所有维修设施中的元件展开工作。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000142 wp=A
  - `[01000142] [Text] Train Briefing 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:traintimer2`] EN="RASHIDI: \"We can use one train right now, but the others should be moving soon.\"" ZH="拉什迪： “我们暂时只能使用一列列车， 但其他的列车很快也将做好准备。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000144 wp=A
  - `[01000144] [Text] Train Briefing 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:traintimer3`] EN="RASHIDI: \"Once a train returns to the bay with cargo, our progress will increase.\"" ZH="拉什迪： “一旦装载货物的列车抵达那些维修站后， 我们的进度便会大大提升。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000146 wp=A
  - `[01000146] [Text] Train Briefing 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:traintimer4`] EN="RASHIDI: \"If we lose trains or facilties, we have more workload and risk our mission.\"" ZH="拉什迪： “如果敌人摧毁了列车或维修设施， 我们将会承担更多的工作量， 任务也将陷入更大的危险。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000148 wp=A
  - `[01000148] [Text] Train Briefing 5` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Event: Local is set... (36) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:traintimer5`] EN="RASHIDI: \"They must all be defended for as long as it is possible, until we are done.\"" ZH="拉什迪： “直到我们的工作完成之前， 请务必保护它们， 越久越好。”" wp=A
  - `[01000200] [Chat] Kill Generals` (house=UnitedStates, disabled=false)
    - Event: Quarter health (any source) (43) params=["CAARMY01"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=MN
    - Action: Do Explosion At... (42) p1=0 p2=63 wp=MN
    - Attached: Structure:CAARMY01@(149,174)
  - `[01000204] [Timer] Timer 2 End - Prep Timer3` (house=UnitedStates, disabled=true)
    - Event: Mission Timer Expired (14) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:timer2end`] EN="Initial repairs are done. We can already start charging the Engine to its full power." ZH="初步维修已完成。 “我们” 现在需要为装置进行全面充能。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=TM_TM_3_____ wp=A
    - Action: Local Clear... (57) p1=0 p2=41 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=TM_SW_1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=TM_SW_0_____ wp=A
  - `[01000221] [Enemy AI] PC` (house=PsiCorps, disabled=false)
    - Event: Building exists... (32) params=["54"]
    - Action: Production Begins (3) p1=0 p2=6 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=6 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=6 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000223 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OT
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000223] [Enemy AI] PC Dominator` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["54"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPPET wp=MP
  - `[01000302] [Chat] MCV 2 Give MCV` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:mcv2`] EN="We are now finally able to mass produce the Mobile Contruction Vehicles." ZH="“我们” 现在终于可以量产机动建设车了。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000304 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_NewTechnologyAcquired wp=A
    - Action: Action#106 (106) p1=9 p2=AMCV wp=7
    - Action: Action#106 (106) p1=9 p2=SMCV wp=7
    - Action: Enable Trigger... (53) p1=2 p2=01000601 wp=FY
  - `[01000304] [Chat] MCV 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:mcv3`] EN="Both the Allied and the Soviet MCVs are now available at Our War Factories." ZH="盟军和苏联的机动建设车现在都可以从战争工厂中进行生产了。" wp=A
    - Action: Create Team... (4) Team=01000368(PF MCV) wp=A
    - Action: Create Team... (4) Team=01000369(CN MCV) wp=A
    - Action: Create Team... (4) Team=01000225(US MCV) wp=A
  - `[01000316] [Chat] MO First Wave 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["14"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:mowave3`] EN="YUNRU: \"The probability of success is low, but we must fight to the last.\"" ZH="云茹： “我们成功的可能性并不是很高， 但我们必须继续战斗到底。”" wp=A
  - `[01000320] [Chat] MO Post-First Wave 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:mopwave2`] EN="It appears the Tower is still not at its full power. Its mind control is not absolute yet." ZH="看来尤里的巨塔还没有抵达全功率状态。 它的心灵控制波并不完全。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000322 wp=A
  - `[01000330] [OUTRO] 01. Yunru Protect the Paradox Engine` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Action#109 (109) p1=0 p2=0 wp=Q
    - Action: Enable Trigger... (53) p1=2 p2=01000334 wp=A
  - `[01000332] [AI] CN2 Activate` (house=Chinese2, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Production Begins (3) p1=0 p2=15 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=15 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=15 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=LU
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000334] [OUTRO] 02. The time is soon...` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Enable Trigger... (53) p1=2 p2=01000336 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fremnant:outro01`] EN="YUNRU: \"It's done. We should be able to use the Engine to protect us.\"" ZH="云茹： “完成了， 我们现在可以利用悖论引擎作为保护我们的护盾了。”" wp=A
  - `[01000340] [AI] PF2 Activate` (house=Pacific2, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Production Begins (3) p1=0 p2=16 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=16 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=16 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=LV
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[01000342] [AI] EA Activate` (house=Europeans, disabled=true)
    - Event: Elapsed Time... (13) params=["90"]
    - Action: Action#137 (137) p1=0 p2=0 wp=LW
    - Action: Production Begins (3) p1=0 p2=1 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=1 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=1 wp=A
  - `[01000355] [Enemy AI] HQ` (house=Headquaters, disabled=false)
    - Event: Building exists... (32) params=["54"]
    - Action: Production Begins (3) p1=0 p2=8 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=8 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=8 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000357 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OU
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
    - Attached: Structure:NAHAMM@(242,311), Structure:TESLA@(239,295), Structure:TESLA@(242,306), Structure:NAHAMM@(239,291), Structure:NAHAMM@(242,294), Structure:NAHAMM@(227,302), Structure:NAHAMM@(227,310), Structure:TESLA@(223,307), Structure:TESLA@(231,315), Structure:TESLA@(238,315), Structure:NAHAMM@(242,300), Structure:NALASR@(243,291), Structure:NALASR@(243,309), Structure:NALASR@(243,303), Structure:NALASR@(222,314), Structure:NALASR@(226,318)
  - `[01000357] [Enemy AI] HQ Dominator` (house=Headquaters, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["54"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPPET wp=MU
  - `[01000361] [Enemy AI] SC` (house=ScorpionCell, disabled=false)
    - Event: Building exists... (32) params=["54"]
    - Action: Production Begins (3) p1=0 p2=7 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=7 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=7 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000223 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OV
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
    - Attached: Structure:GAPOWR@(211,96), Structure:GAPOWR@(211,93), Structure:GAPOWR@(206,100), Structure:NASAM@(199,93), Structure:GAGUN@(219,85), Structure:NASAM@(200,74), Structure:NASAM@(220,96), Structure:GAGUN@(219,91), Structure:NASAM@(209,103), Structure:GAPILL@(199,85), Structure:GAPILL@(199,81), Structure:GAPOWR@(203,100), Structure:ATESLA@(198,100), Structure:ATESLA@(203,105), Structure:GAHPAD@(216,95)
  - `[01000381] [Enemy AI] SC Dominator` (house=ScorpionCell, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["54"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAPPET wp=MT
  - `[01000397] [KAMAZ] Kamaz arrive shorten time` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["0"]
    - Event: Local is set... (36) params=["45"]
    - Action: Timer Shorten... (26) p1=0 p2=1500 wp=A
    - Action: Timer Extend... (25) p1=0 p2=1 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fremnant:kamazarrive`] EN="A Heavy Kamaz has returned: Timer shortened." ZH="一辆重型卡玛兹成功送回了所需元件 - 所需的时间缩短了。" wp=A
    - Action: Local Clear... (57) p1=0 p2=45 wp=A
  - `[01000544] [Ally] PF send to US` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Create Team... (4) Team=01000540(PF BFRT to US) wp=A
    - Action: Create Team... (4) Team=01000541(PF T3 to US) wp=A
    - Action: Create Team... (4) Team=01000542(PF T2 to US) wp=A
    - Action: Create Team... (4) Team=01000543(PF T1 to US) wp=A
    - Action: Create Team... (4) Team=01000543(PF T1 to US) wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000544 wp=A
  - `[01000546] [Enemy SW] PC H` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["900"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Attached: Structure:CAPOWR2@(361,187)
  - `[01000548] [Enemy SW] SC H` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["300"]
    - Action: Change House... (14) p1=0 p2=7 wp=A
    - Attached: Structure:CAPOWR2@(365,191)
  - `[01000550] [Enemy SW] HQ MH` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["600"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Attached: Structure:CAPOWR2@(353,179)
  - `[01000552] [Enemy SW] RU` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1200"]
    - Action: Change House... (14) p1=0 p2=3 wp=A
    - Attached: Structure:CAPOWR@(357,183)
  - `[01000573] [Warning] Breached PF` (house=Pacific2, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=IC
    - Action: Text Trigger... (11) CSF[`mission:fremnant:pf_rekted`] EN="WARNING - Our subroutine AI on the eastern front is losing ground rapidly!" ZH="警告 - “我们” 的辅助AI所负责的东部防线现在濒临崩溃 ！" wp=A
    - Action: Local Set... (56) p1=0 p2=49 wp=A
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:GASCPF@(167,52), Structure:GAPOWR@(171,52), Structure:GAWEAP@(150,54), Structure:GAPOWR@(167,56), Structure:GTGCAN@(172,48), Structure:GTGCAN@(173,55), Structure:GAPOWR@(164,53)
  - `[01000593] [0_Intro] Change to Pacific` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Attached: Infantry:E1@(181,168), Infantry:E1@(181,164), Infantry:E1@(181,162), Infantry:E1@(183,162), Infantry:E1@(183,164), Infantry:E1@(183,168), Infantry:E1@(183,166), Infantry:E1@(181,166), Infantry:GGI@(181,170), Infantry:GGI@(181,172), Infantry:GHOST@(191,170), Infantry:GHOST@(191,172), Infantry:SUPR@(193,170), Infantry:SUPR@(193,172), Infantry:GGI@(183,170), Infantry:GGI@(183,172), Infantry:ENFO@(185,170), Infantry:ENFO@(185,172), Infantry:ENFO@(187,170), Infantry:ENFO@(187,172), Infantry:GHOST@(189,170), Infantry:GHOST@(189,172)
  - `[01000604] [Enemy AI] US2` (house=US2, disabled=false)
    - Event: Building exists... (32) params=["0"]
    - Action: Production Begins (3) p1=0 p2=18 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=18 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=18 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OW
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
    - Attached: Structure:GAGUN@(281,237), Structure:GAPOWR@(284,238), Structure:GAPOWR@(284,235), Structure:GAPILL@(264,197), Structure:GAPILL@(267,200), Structure:GAGUN@(267,197), Structure:GAHPAD@(281,231), Structure:GAGUN@(284,210), Structure:NASAM@(261,207), Structure:GAPOWR@(260,211), Structure:GAPOWR@(266,211), Structure:GAPOWR@(262,232), Structure:GAYARDAI@(293,245), Structure:GAPOWR@(265,232), Structure:GAPOWR@(265,227), Structure:GAHPAD@(263,205), Structure:NASAM@(264,230), Structure:GAPOWR@(284,216), Structure:GAPOWR@(284,213), Structure:ATESLA@(289,234), Structure:ATESLA@(289,218), Structure:ATESLA@(289,240), Structure:ATESLA@(289,212), Structure:GAPILL@(286,230), Structure:GAPILL@(286,222), Structure:NASAM@(287,234), Structure:NASAM@(287,218), Structure:NASAM@(287,240), Structure:NASAM@(287,212), Structure:GAPOWR@(263,214), Structure:GAPOWR@(263,211), Structure:GAYARDAI@(295,213)
  - `[01000608] [Enemy AI] RU2` (house=RU2, disabled=false)
    - Event: Building exists... (32) params=["29"]
    - Action: Production Begins (3) p1=0 p2=19 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=19 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=19 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OX
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000612 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
    - Attached: Structure:NAPOWR@(153,310), Structure:NAPOWR@(153,307), Structure:NAHAMM@(158,298), Structure:NAHAMM@(176,307), Structure:NAHAMM@(176,301), Structure:NADRON@(163,305), Structure:NALASR@(165,326), Structure:NALASR@(170,321), Structure:NAPOWR@(159,314), Structure:NAPOWR@(163,314), Structure:TESLA@(169,319), Structure:TESLA@(163,325), Structure:NAHAMM@(174,318), Structure:TESLA@(174,307), Structure:TESLA@(174,302)
  - `[01000612] [Enemy AI] RU2 Nuke` (house=RU2, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["29"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAMISL wp=MW
  - `[01000614] [Enemy AI] RU2 Nuke CD M` (house=RU2, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Action#132 (132) p1=11 p2=0 wp=18000
  - `[01000618] [Enemy AI] LC2` (house=LC2, disabled=false)
    - Event: Building exists... (32) params=["29"]
    - Action: Production Begins (3) p1=0 p2=20 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=20 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=20 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OY
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000622 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
    - Attached: Structure:NASAM@(170,55), Structure:GAPILL@(167,47), Structure:GAPILL@(165,45), Structure:GAPOWR@(151,47), Structure:GAPOWR@(154,47), Structure:GAGUN@(148,54)
  - `[01000622] [Enemy AI] LC2 Nuke` (house=LC2, disabled=true)
    - Event: Elapsed Time... (13) params=["300"]
    - Event: Building exists... (32) params=["29"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAMISL wp=MY
  - `[01000624] [Enemy AI] LC2 Nuke CD M` (house=LC2, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Action#132 (132) p1=11 p2=0 wp=18000
  - `[01000653] [0_Intro] 00: Radar` (house=Guild3, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Action#139 (139) p1=0 p2=1725 wp=A
  - `[01000655] [MENTAL OMEGA EFFECT] Radar` (house=Guild3, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["2"]
    - Event: Local is clear... (37) params=["52"]
    - Action: Action#139 (139) p1=0 p2=30 wp=A
  - `[01000666] [TIMEFREEZE] Timer ON` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=10 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000666 wp=A
    - Attached: Structure:CADFLY@(24,198)
  - `[01000669] [TIMEFREEZE] Enemy Production Disable ON` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Chem Strike At... (75) p1=0 p2=6 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=7 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=8 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=18 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=19 wp=A
    - Action: Chem Strike At... (75) p1=0 p2=20 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000669 wp=A
  - `[01000671] [TIMEFREEZE] Enemy Production Disable OFF` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Nuke Strike At... (74) p1=0 p2=6 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=7 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=8 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=18 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=19 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=20 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000671 wp=A
  - `[01000675] [TIMEFREEZE] Give` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["240"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:timefreeze1`] EN="The repairs are in the next stage. A Time Freeze can be used to test the Engine." ZH="设备的维修过程已经进入到下一阶段了， “我们” 可以发动短暂的时间静止来进行测试。" wp=A
    - Action: Text Trigger... (11) CSF[`mission:fremnant:timefreeze2`] EN="The activation might delay the recharge process. It should be a last resort." ZH="然而启动时间静止将会延长之后的充能时间。 “我们” 最好将其作为最后的应急手段。" wp=A
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000675 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: Structure:CADFLY@(20,194)
  - `[01000687] [AI] US Fuse 1` (house=UnitedStates, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000689 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=NM
  - `[01000689] [AI] US Fuse 2` (house=UnitedStates, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000691 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=NO
  - `[01000691] [AI] US Fuse 3` (house=UnitedStates, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000693 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=NN
  - `[01000693] [AI] US Fuse 4` (house=UnitedStates, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000695 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=NP
  - `[01000695] [AI] US Fuse 5` (house=UnitedStates, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAAIRC wp=NQ
  - `[01000699] [AI] PF2 Fuse 1` (house=Pacific2, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000701 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPILE wp=NR
  - `[01000701] [AI] PF2 Fuse 2` (house=Pacific2, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000703 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAWEAP wp=NS
  - `[01000703] [AI] PF2 Fuse 3` (house=Pacific2, disabled=true)
    - Event: Building exists... (32) params=["0"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAAIRC wp=NT
  - `[01000711] [AI] CN2 Fuse 1` (house=Chinese2, disabled=true)
    - Event: Building exists... (32) params=["29"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=01000713 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAHAND wp=NU
  - `[01000713] [AI] CN2 Fuse 2` (house=Chinese2, disabled=true)
    - Event: Building exists... (32) params=["29"]
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=NV
  - `[01000751] [Egg] New Tank 1` (house=Guild3, disabled=false)
    - Event: Event#81 (81) params=["1","ETNK"]
    - Event: Event#81 (81) params=["1","MTNK"]
    - Event: Event#81 (81) params=["1","KTNK"]
    - Event: Event#81 (81) params=["1","HTNK"]
    - Event: Event#81 (81) params=["1","JTNK"]
    - Event: Event#81 (81) params=["1","CTNK"]
    - Event: Event#81 (81) params=["1","LTNK"]
    - Event: Event#81 (81) params=["1","QTNK"]
    - Event: Event#81 (81) params=["1","STNK"]
    - Action: Enable Trigger... (53) p1=2 p2=01000755 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000753 wp=A
  - `[01000753] [Egg] New Tank 2` (house=Guild3, disabled=false)
    - Event: Event#81 (81) params=["1","ETNK2"]
    - Event: Event#81 (81) params=["1","MTNK"]
    - Event: Event#81 (81) params=["1","KTNK"]
    - Event: Event#81 (81) params=["1","HTNK"]
    - Event: Event#81 (81) params=["1","JTNK"]
    - Event: Event#81 (81) params=["1","CTNK"]
    - Event: Event#81 (81) params=["1","LTNK"]
    - Event: Event#81 (81) params=["1","QTNK"]
    - Event: Event#81 (81) params=["1","STNK"]
    - Action: Enable Trigger... (53) p1=2 p2=01000755 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000751 wp=A
  - `[01000755] [Egg] New Tank` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Action#106 (106) p1=9 p2=ROACH wp=2
    - Action: Text Trigger... (11) CSF[`mission:fremnant:newtank`] EN="RASHIDI: \"After acquiring data on all battle tanks, I have finished my next one.\"" ZH="拉什迪： “在收集了所有主战坦克的资料后， 我完成了一款新式的主战坦克。”" wp=A
  - `[01000765] [Egg] New Tank Hint 1` (house=Guild3, disabled=false)
    - Event: Event#81 (81) params=["1","CTNK"]
    - Event: Build Unit Type... (20) params=["4"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:egghint`] EN="It seems theoretically possible to gain access to all main battle tanks right now." ZH="理论上来说， “我们” 在这个战场上可以获得所有的主战坦克。" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000767 wp=A
  - `[01000767] [Egg] New Tank Hint 2` (house=Guild3, disabled=false)
    - Event: Event#81 (81) params=["1","KTNK"]
    - Event: Build Unit Type... (20) params=["36"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:egghint`] EN="It seems theoretically possible to gain access to all main battle tanks right now." ZH="理论上来说， “我们” 在这个战场上可以获得所有的主战坦克。" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000765 wp=A
  - `[01000779] [Enemy Air Wave] Hive E 1 on` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000779 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000791 wp=A
    - Attached: Structure:YAHIVE@(346,229)
  - `[01000781] [Enemy Air Wave] Hive E 2 on` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000781 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000792 wp=A
    - Attached: Structure:YAHIVE@(337,163)
  - `[01000783] [Enemy Air Wave] Hive M 1 on` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000783 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000793 wp=A
    - Attached: Structure:YAHIVE@(344,231)
  - `[01000785] [Enemy Air Wave] Hive M 2 on` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000785 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000794 wp=A
    - Attached: Structure:YAHIVE@(335,161)
  - `[01000787] [Enemy Air Wave] Hive H 1 on` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000787 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000795 wp=A
    - Attached: Structure:YAHIVE@(342,233)
  - `[01000789] [Enemy Air Wave] Hive H 2 on` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=8 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000789 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000796 wp=A
    - Attached: Structure:YAHIVE@(333,159)
  - `[01000851] [EASY] Quick Switch` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=10 wp=A
    - Attached: Structure:CAOILD@(236,106), Structure:CAOILD@(232,102), Structure:CASLAB@(236,101), Structure:CANRCT@(137,267), Structure:CAOILD@(133,269), Structure:CAOILD@(130,269), Structure:CAART@(212,244), Structure:CAART@(225,247), Structure:CAART@(236,248), Structure:CAOILD@(245,245), Structure:CAOILD@(245,242), Structure:CAHMCH@(248,240), Structure:CAART@(263,180), Structure:CAART@(261,166), Structure:CAART@(250,152)
  - `[AI_CN_INIT_] [AI] CN Activate` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=AI_CN_1_TM_ wp=A
    - Action: Production Begins (3) p1=0 p2=5 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=5 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=5 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=S
    - Action: Enable Trigger... (53) p1=2 p2=01000332 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[AI_FN_INIT_] [AI] FN Activate` (house=Latin, disabled=true)
    - Event: Elapsed Time... (13) params=["30"]
    - Action: Action#137 (137) p1=0 p2=0 wp=A
    - Action: Production Begins (3) p1=0 p2=4 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=4 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=4 wp=A
  - `[AI_PF_INIT_] [AI] PF Activate` (house=Pacific, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Enable Trigger... (53) p1=2 p2=AI_PF_1_TM_ wp=A
    - Action: Production Begins (3) p1=0 p2=2 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=2 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=2 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=T
    - Action: Enable Trigger... (53) p1=2 p2=01000340 wp=A
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[AI_US_INIT_] [AI] US Activate` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["90"]
    - Action: Enable Trigger... (53) p1=2 p2=AI_US_1_TM_ wp=A
    - Action: Production Begins (3) p1=0 p2=0 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=0 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=0 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=U
    - Action: Auto Base Building (30) p1=0 p2=1 wp=A
  - `[HINT_FN_01A] [Hint] Foehn 1a` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:fn_hint1a`] EN="The subroutine AIs will not be able to hold the line alone indefinitely." ZH="“我们” 的辅助AI无法独自维持防线太久。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=HINT_FN_01B wp=A
  - `[INT_F98____] [0_Intro] 98: To Base` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Move camera to waypoint... (48) p1=0 p2=4 wp=P
    - Action: Enable Trigger... (53) p1=2 p2=INT_099____ wp=A
    - Action: Text Trigger... (11) CSF[`mission:fremnant:intro11`] EN="As long as We manage to repair his weapon, Our tech will lead Us into the future." ZH="只要 “我们” 设法修好悖论引擎， 便可以获得在未来继续战斗下去的机会。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=INT_CV_LB__ wp=A
  - `[DBG_QUICK___] [_DEBUG] Train & Timer Quick Start 2` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Local Set... (56) p1=0 p2=18 wp=A
    - Action: Local Set... (56) p1=0 p2=17 wp=A
  - `[DBG_TRAIN___] [_DEBUG] Always Open Bays` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Local Set... (56) p1=0 p2=15 wp=A
    - Action: Local Set... (56) p1=0 p2=19 wp=A
  - `[INT_SPH_07__] [0_Intro] 04: Text 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fremnant:intro02`] EN="The Paradox Engine is in position. We need to use its power to survive this disaster." ZH="悖论引擎已经就位。 “我们” 需要利用它的力量从这场灾变中活下来。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000005 wp=A
  - `[T_EN_WF_____] [Train Enable] Enable all WFs` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Local Set... (56) p1=0 p2=16 wp=A
    - Action: Local Set... (56) p1=0 p2=17 wp=A
    - Action: Local Set... (56) p1=0 p2=18 wp=A
    - Action: Local Set... (56) p1=0 p2=20 wp=A
    - Action: Local Set... (56) p1=0 p2=21 wp=A
    - Action: Local Set... (56) p1=0 p2=22 wp=A
  - `[T_L_1o______] [Train] L WF1 Open` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Local Set... (56) p1=0 p2=16 wp=A
    - Attached: CellTag:233106@(106,233), CellTag:233107@(107,233)
  - `[T_L_2o______] [Train] L WF2 Open` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Local Set... (56) p1=0 p2=17 wp=A
    - Attached: CellTag:250154@(154,250), CellTag:250155@(155,250)
  - `[T_L_3o______] [Train] L WF3 Open` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Local Set... (56) p1=0 p2=18 wp=A
    - Attached: CellTag:203193@(193,203), CellTag:204193@(193,204)
  - `[T_L_A->1____] [Train] L Move Train A to WF1` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["35"]
    - Event: Local is set... (36) params=["9"]
    - Event: Local is set... (36) params=["3"]
    - Event: Local is set... (36) params=["23"]
    - Event: Local is set... (36) params=["16"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A->1____ wp=A
    - Action: Create Team... (4) Team=T_T_LA1(TRAIN_L_A->1) wp=A
    - Action: Local Clear... (57) p1=0 p2=16 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Ax1_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_A1->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_A1->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=23 wp=A
  - `[T_L_A->2____] [Train] L Move Train A to WF2` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["35"]
    - Event: Local is set... (36) params=["9"]
    - Event: Local is set... (36) params=["4"]
    - Event: Local is set... (36) params=["23"]
    - Event: Local is set... (36) params=["17"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A->2____ wp=A
    - Action: Create Team... (4) Team=T_T_LA2(TRAIN_L_A->2) wp=A
    - Action: Local Clear... (57) p1=0 p2=17 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Ax2_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_A2->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_A2->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=23 wp=A
  - `[T_L_A->3____] [Train] L Move Train A to WF3` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["35"]
    - Event: Local is set... (36) params=["9"]
    - Event: Local is set... (36) params=["5"]
    - Event: Local is set... (36) params=["23"]
    - Event: Local is set... (36) params=["18"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A->3____ wp=A
    - Action: Create Team... (4) Team=T_T_LA3(TRAIN_L_A->3) wp=A
    - Action: Local Clear... (57) p1=0 p2=18 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Ax3_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_A3->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_A3->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=23 wp=A
  - `[T_L_Ax1_____] [Train] L Train A lost enroute to WF1` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["9"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Ax1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A1->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A1->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=16 wp=A
  - `[T_L_Ax2_____] [Train] L Train A lost enroute to WF2` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["9"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Ax2_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A2->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A2->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=17 wp=A
  - `[T_L_Ax3_____] [Train] L Train A lost enroute to WF3` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["9"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Ax3_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A3->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_A3->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=18 wp=A
  - `[T_L_B->1____] [Train] L Move Train B to WF1` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["36"]
    - Event: Local is set... (36) params=["10"]
    - Event: Local is set... (36) params=["3"]
    - Event: Local is set... (36) params=["24"]
    - Event: Local is set... (36) params=["16"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B->1____ wp=A
    - Action: Create Team... (4) Team=T_T_LB1(TRAIN_L_B->1) wp=A
    - Action: Local Clear... (57) p1=0 p2=16 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Bx1_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_B1->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_B1->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=24 wp=A
  - `[T_L_B->2____] [Train] L Move Train B to WF2` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["36"]
    - Event: Local is set... (36) params=["10"]
    - Event: Local is set... (36) params=["4"]
    - Event: Local is set... (36) params=["24"]
    - Event: Local is set... (36) params=["17"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B->2____ wp=A
    - Action: Create Team... (4) Team=T_T_LB2(TRAIN_L_B->2) wp=A
    - Action: Local Clear... (57) p1=0 p2=17 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Bx2_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_B2->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_B2->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=24 wp=A
  - `[T_L_B->3____] [Train] L Move Train B to WF3` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["36"]
    - Event: Local is set... (36) params=["10"]
    - Event: Local is set... (36) params=["5"]
    - Event: Local is set... (36) params=["24"]
    - Event: Local is set... (36) params=["18"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B->3____ wp=A
    - Action: Create Team... (4) Team=T_T_LB3(TRAIN_L_B->3) wp=A
    - Action: Local Clear... (57) p1=0 p2=18 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Bx3_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_B3->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_B3->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=24 wp=A
  - `[T_L_Bx1_____] [Train] L Train B lost enroute to WF1` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["10"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Bx1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B1->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B1->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=16 wp=A
  - `[T_L_Bx2_____] [Train] L Train B lost enroute to WF2` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["10"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Bx2_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B2->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B2->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=17 wp=A
  - `[T_L_Bx3_____] [Train] L Train B lost enroute to WF3` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["10"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Bx3_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B3->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_B3->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=18 wp=A
  - `[T_L_C->1____] [Train] L Move Train C to WF1` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["37"]
    - Event: Local is set... (36) params=["11"]
    - Event: Local is set... (36) params=["3"]
    - Event: Local is set... (36) params=["25"]
    - Event: Local is set... (36) params=["16"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C->1____ wp=A
    - Action: Create Team... (4) Team=T_T_LC1(TRAIN_L_C->1) wp=A
    - Action: Local Clear... (57) p1=0 p2=16 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Cx1_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_C1->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_C1->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=25 wp=A
  - `[T_L_C->2____] [Train] L Move Train C to WF2` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["37"]
    - Event: Local is set... (36) params=["11"]
    - Event: Local is set... (36) params=["4"]
    - Event: Local is set... (36) params=["25"]
    - Event: Local is set... (36) params=["17"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C->2____ wp=A
    - Action: Create Team... (4) Team=T_T_LC2(TRAIN_L_C->2) wp=A
    - Action: Local Clear... (57) p1=0 p2=17 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Cx2_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_C2->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_C2->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=25 wp=A
  - `[T_L_C->3____] [Train] L Move Train C to WF3` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["37"]
    - Event: Local is set... (36) params=["11"]
    - Event: Local is set... (36) params=["5"]
    - Event: Local is set... (36) params=["25"]
    - Event: Local is set... (36) params=["18"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C->3____ wp=A
    - Action: Create Team... (4) Team=T_T_LC3(TRAIN_L_C->3) wp=A
    - Action: Local Clear... (57) p1=0 p2=18 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_Cx3_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_C3->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_L_C3->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=25 wp=A
  - `[T_L_Cx1_____] [Train] L Train C lost enroute to WF1` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["11"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Cx1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C1->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C1->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=16 wp=A
  - `[T_L_Cx2_____] [Train] L Train C lost enroute to WF2` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["11"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Cx2_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C2->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C2->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=17 wp=A
  - `[T_L_Cx3_____] [Train] L Train C lost enroute to WF3` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["11"]
    - Action: Disable Trigger... (54) p1=2 p2=T_L_Cx3_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C3->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_L_C3->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=18 wp=A
  - `[T_R_1o______] [Train] R WF1 Open` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Local Set... (56) p1=0 p2=20 wp=A
    - Attached: CellTag:117106@(106,117), CellTag:117107@(107,117)
  - `[T_R_2o______] [Train] R WF2 Open` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Local Set... (56) p1=0 p2=21 wp=A
    - Attached: CellTag:94155@(155,94), CellTag:94156@(156,94)
  - `[T_R_3o______] [Train] R WF3 Open` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Local Set... (56) p1=0 p2=22 wp=A
    - Attached: CellTag:149193@(193,149), CellTag:150193@(193,150)
  - `[T_R_A->1____] [Train] R Move Train A to WF1` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["38"]
    - Event: Local is set... (36) params=["12"]
    - Event: Local is set... (36) params=["6"]
    - Event: Local is set... (36) params=["26"]
    - Event: Local is set... (36) params=["20"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A->1____ wp=A
    - Action: Create Team... (4) Team=T_T_RA1(TRAIN_R_A->1) wp=A
    - Action: Local Clear... (57) p1=0 p2=20 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Ax1_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_A1->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_A1->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=26 wp=A
  - `[T_R_A->2____] [Train] R Move Train A to WF2` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["38"]
    - Event: Local is set... (36) params=["12"]
    - Event: Local is set... (36) params=["7"]
    - Event: Local is set... (36) params=["26"]
    - Event: Local is set... (36) params=["21"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A->2____ wp=A
    - Action: Create Team... (4) Team=T_T_RA2(TRAIN_R_A->2) wp=A
    - Action: Local Clear... (57) p1=0 p2=21 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Ax2_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_A2->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_A2->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=26 wp=A
  - `[T_R_A->3____] [Train] R Move Train A to WF3` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["38"]
    - Event: Local is set... (36) params=["12"]
    - Event: Local is set... (36) params=["8"]
    - Event: Local is set... (36) params=["26"]
    - Event: Local is set... (36) params=["22"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A->3____ wp=A
    - Action: Create Team... (4) Team=T_T_RA3(TRAIN_R_A->3) wp=A
    - Action: Local Clear... (57) p1=0 p2=22 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Ax3_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_A3->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_A3->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=26 wp=A
  - `[T_R_Ax1_____] [Train] R Train A lost enroute to WF1` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["12"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Ax1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A1->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A1->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=20 wp=A
  - `[T_R_Ax2_____] [Train] R Train A lost enroute to WF2` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["12"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Ax2_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A2->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A2->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=21 wp=A
  - `[T_R_Ax3_____] [Train] R Train A lost enroute to WF3` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["12"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Ax3_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A3->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_A3->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=22 wp=A
  - `[T_R_B->1____] [Train] R Move Train B to WF1` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["39"]
    - Event: Local is set... (36) params=["13"]
    - Event: Local is set... (36) params=["6"]
    - Event: Local is set... (36) params=["27"]
    - Event: Local is set... (36) params=["20"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B->1____ wp=A
    - Action: Create Team... (4) Team=T_T_RB1(TRAIN_R_B->1) wp=A
    - Action: Local Clear... (57) p1=0 p2=20 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Bx1_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_B1->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_B1->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=27 wp=A
  - `[T_R_B->2____] [Train] R Move Train B to WF2` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["39"]
    - Event: Local is set... (36) params=["13"]
    - Event: Local is set... (36) params=["7"]
    - Event: Local is set... (36) params=["27"]
    - Event: Local is set... (36) params=["21"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B->2____ wp=A
    - Action: Create Team... (4) Team=T_T_RB2(TRAIN_R_B->2) wp=A
    - Action: Local Clear... (57) p1=0 p2=21 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Bx2_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_B2->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_B2->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=27 wp=A
  - `[T_R_B->3____] [Train] R Move Train B to WF3` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["39"]
    - Event: Local is set... (36) params=["13"]
    - Event: Local is set... (36) params=["8"]
    - Event: Local is set... (36) params=["27"]
    - Event: Local is set... (36) params=["22"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B->3____ wp=A
    - Action: Create Team... (4) Team=T_T_RB3(TRAIN_R_B->3) wp=A
    - Action: Local Clear... (57) p1=0 p2=22 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Bx3_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_B3->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_B3->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=27 wp=A
  - `[T_R_Bx1_____] [Train] R Train B lost enroute to WF1` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["13"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Bx1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B1->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B1->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=20 wp=A
  - `[T_R_Bx2_____] [Train] R Train B lost enroute to WF2` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["13"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Bx2_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B2->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B2->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=21 wp=A
  - `[T_R_Bx3_____] [Train] R Train B lost enroute to WF3` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["13"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Bx3_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B3->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_B3->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=22 wp=A
  - `[T_R_C->1____] [Train] R Move Train C to WF1` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["40"]
    - Event: Local is set... (36) params=["14"]
    - Event: Local is set... (36) params=["6"]
    - Event: Local is set... (36) params=["28"]
    - Event: Local is set... (36) params=["20"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C->1____ wp=A
    - Action: Create Team... (4) Team=T_T_RC1(TRAIN_R_C->1) wp=A
    - Action: Local Clear... (57) p1=0 p2=20 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Cx1_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_C1->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_C1->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=28 wp=A
  - `[T_R_C->2____] [Train] R Move Train C to WF2` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["40"]
    - Event: Local is set... (36) params=["14"]
    - Event: Local is set... (36) params=["7"]
    - Event: Local is set... (36) params=["28"]
    - Event: Local is set... (36) params=["21"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C->2____ wp=A
    - Action: Create Team... (4) Team=T_T_RC2(TRAIN_R_C->2) wp=A
    - Action: Local Clear... (57) p1=0 p2=21 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Cx2_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_C2->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_C2->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=28 wp=A
  - `[T_R_C->3____] [Train] R Move Train C to WF3` (house=UnitedStates, disabled=false)
    - Event: Local is clear... (37) params=["40"]
    - Event: Local is set... (36) params=["14"]
    - Event: Local is set... (36) params=["8"]
    - Event: Local is set... (36) params=["28"]
    - Event: Local is set... (36) params=["22"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C->3____ wp=A
    - Action: Create Team... (4) Team=T_T_RC3(TRAIN_R_C->3) wp=A
    - Action: Local Clear... (57) p1=0 p2=22 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_Cx3_____ wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_C3->0_GD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=T_R_C3->0_NG wp=A
    - Action: Local Clear... (57) p1=0 p2=28 wp=A
  - `[T_R_Cx1_____] [Train] R Train C lost enroute to WF1` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["14"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Cx1_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C1->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C1->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=20 wp=A
  - `[T_R_Cx2_____] [Train] R Train C lost enroute to WF2` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["14"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Cx2_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C2->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C2->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=21 wp=A
  - `[T_R_Cx3_____] [Train] R Train C lost enroute to WF3` (house=UnitedStates, disabled=true)
    - Event: Local is clear... (37) params=["14"]
    - Action: Disable Trigger... (54) p1=2 p2=T_R_Cx3_____ wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C3->0_GD wp=A
    - Action: Disable Trigger... (54) p1=2 p2=T_R_C3->0_NG wp=A
    - Action: Local Set... (56) p1=0 p2=22 wp=A

### FCAPSULE — Foehn Special Op: Time Capsule (焚风特殊行动：时间胶囊)
- Source: `expandmo97.mix/FCAPSULE.MAP`
- Stats: 865 triggers, 342 text actions, 404 secret/easter-egg candidate triggers, 436 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `Kamaz unload,0` (set=0, clear=0, check=1)
  - Var 1: `Yunru locA,0` (set=1, clear=0, check=0)
  - Var 2: `Yunru locB,0` (set=1, clear=0, check=0)
  - Var 3: `Yunru locC,0` (set=1, clear=0, check=0)
  - Var 4: `Yunru locD,0` (set=1, clear=0, check=0)
  - Var 5: `Yunru locE,0` (set=1, clear=0, check=0)
  - Var 6: `yapowr a,0` (set=1, clear=0, check=1)
  - Var 7: `yapowr b,0` (set=1, clear=0, check=1)
  - Var 8: `right,0` (set=0, clear=0, check=1)
  - Var 9: `left,0` (set=0, clear=0, check=0)
  - Var 10: `yapowr c,0` (set=1, clear=0, check=1)
  - Var 11: `yapowr d,0` (set=1, clear=0, check=1)
  - Var 12: `yapowr e,0` (set=1, clear=0, check=1)
  - Var 13: `yapowr f,0` (set=1, clear=0, check=1)
  - Var 14: `SCOMA,0` (set=0, clear=0, check=0)
  - Var 15: `LastPL1,0` (set=0, clear=0, check=0)
  - Var 16: `LastPL2,0` (set=0, clear=0, check=0)
  - Var 17: `yapowr g,0` (set=1, clear=0, check=1)
  - Var 18: `yapowr h,0` (set=1, clear=0, check=1)
  - Var 19: `yapowr i,0` (set=1, clear=0, check=1)
  - Var 20: `yapowr j,0` (set=1, clear=0, check=1)
  - Var 21: `yapowr k,0` (set=1, clear=0, check=1)
  - Var 22: `yapowr l,0` (set=1, clear=0, check=1)
  - Var 23: `lastchange,0` (set=1, clear=0, check=2)
  - Var 24: `LASTSTART,0` (set=0, clear=0, check=1)
  - Var 25: `Dirl1,0` (set=0, clear=1, check=1)
  - Var 26: `Dirl2,0` (set=0, clear=1, check=1)
  - Var 27: `Dirl3,0` (set=0, clear=1, check=1)
  - Var 28: `Dirl4,0` (set=0, clear=1, check=1)
  - Var 29: `Dirl5,0` (set=0, clear=1, check=1)
  - Var 30: `Dirl6,0` (set=0, clear=1, check=1)
  - Var 31: `Dirl7,0` (set=0, clear=1, check=1)
  - Var 32: `Dirl-Boss,0` (set=0, clear=0, check=1)
  - Var 33: `EnterDirl312,0` (set=0, clear=0, check=0)
  - Var 34: `yapowr sl,0` (set=1, clear=0, check=1)
  - Var 35: `yapowr sr,0` (set=1, clear=0, check=1)
  - Var 36: `take off,0` (set=0, clear=0, check=0)
  - Var 37: `Train 1,0` (set=0, clear=0, check=0)
  - Var 38: `Train 2,0` (set=0, clear=0, check=1)
  - Var 39: `Egg,0` (set=1, clear=0, check=1)
  - Var 40: `last,0` (set=0, clear=0, check=0)
  - Var 41: `Set Yunru,0` (set=0, clear=0, check=1)
  - Var 42: `Rage,0` (set=0, clear=1, check=1)
  - Var 43: `KineBarrier,0` (set=0, clear=1, check=1)
  - Var 44: `Shadow Ring,0` (set=0, clear=1, check=1)
  - Var 45: `Wonder Drug,0` (set=0, clear=1, check=1)
  - Var 46: `Mix,0` (set=0, clear=1, check=1)
  - Var 47: `INTRUDER,0` (set=0, clear=0, check=0)
  - Var 48: `Close Pip 1,0` (set=1, clear=0, check=1)
  - Var 49: `Close Pip 2,0` (set=1, clear=0, check=1)
  - Var 50: `Close Pip 3,0` (set=1, clear=0, check=1)
  - Var 51: `Close Pip 4,0` (set=1, clear=0, check=1)
  - Var 52: `Boss Reborn,0` (set=0, clear=0, check=1)
  - Var 53: `psi boss,0` (set=0, clear=0, check=0)
  - Var 54: `gene boss,0` (set=0, clear=0, check=0)
  - Var 55: `virus boss,0` (set=0, clear=0, check=0)
  - Var 56: `Dumb Engineer,0` (set=0, clear=0, check=1)
  - Var 57: `Radar,0` (set=1, clear=0, check=1)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000000] 0.14-[Intro] 0l. Attack entrance & Lights in again` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Enable Trigger... (53) p1=2 p2=01000002 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro04`] EN="YUNRU: \"Luckily, General Xiurong Wu was quick to dispatch his elite squad.\"" ZH="云茹： “所幸武秀荣将军得知了情况， 并立刻派出他的精英突击队 - 疾风小队前来营救我。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000002 wp=A
    - Action: Set Ambient Light... (73) p1=0 p2=85 wp=A
    - Action: Set Ambient Rate... (72) p1=0 p2=0200000000 wp=A
    - Action: Set Ambient Step... (71) p1=0 p2=10100000 wp=A
    - Action: Action#112 (112) p1=0 p2=6 wp=G
    - Action: Set Ambient Step... (71) p1=0 p2=101000 wp=A
    - Action: Set Ambient Rate... (72) p1=0 p2=020000 wp=A
    - Action: Set Ambient Light... (73) p1=0 p2=85 wp=A
    - Action: Action#119 (119) p1=0 p2=1 wp=A
  - `[01000008] 0.18-[Intro] 4. Jump to 11 (Black Screen)` (house=Latin, disabled=true)
    - Event: Elapsed Time... (13) params=["28"]
    - Action: Action#112 (112) p1=0 p2=10 wp=K
    - Action: Enable Trigger... (53) p1=2 p2=01000010 wp=A
    - Action: Make Ally... (37) p1=0 p2=9 wp=A
    - Action: Action#119 (119) p1=0 p2=4 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro10`] EN="SQUAD: \"The entrance has been secured! This should lead us inside.\"" ZH="小队成员： “这里的入口有敌军把守， 我们肯定能从这里进入到内部的。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000821 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001909 wp=A
  - `[01000010] 0.19-[Intro] 5. Jump to Tunnel entrance` (house=Latin, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Action#112 (112) p1=0 p2=12 wp=M
    - Action: Resize Player View... (40) p1=0 p2=0 wp=A
    - Action: Action#119 (119) p1=0 p2=7 wp=A
    - Action: Action#121 (121) p1=0 p2=8 wp=A
    - Action: Set Ambient Step... (71) p1=0 p2=10100000 wp=A
    - Action: Set Ambient Rate... (72) p1=0 p2=020000 wp=A
    - Action: Set Ambient Light... (73) p1=0 p2=85 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000107 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000140 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000652 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro11`] EN="SQUAD: \"To think such a large facility was hidden here. Let's get going.\"" ZH="小队成员： “没想到这里居然还藏着一座大型地下设施... 好了同志们， 行动起来 ！”" wp=A
  - `[01000012] 0.05-[Intro] 0d. Lights out` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Set Ambient Step... (71) p1=0 p2=1010000000 wp=A
    - Action: Set Ambient Rate... (72) p1=0 p2=0200000000 wp=A
    - Action: Set Ambient Light... (73) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000016 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro02`] EN="YUNRU: \"While heading for our home base in Kashmir, we came under attack..\"" ZH="云茹： “在我们朝着克什米尔主基地前进的路上， 我们遭到了伏击。”" wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_EstablishBattlefieldControl wp=A
  - `[01000014] 0.10-[Intro] 0h. Tunnel destroyed & Epsilon ambush` (house=Europeans, disabled=false)
    - Event: Entered by... (1) params=["1"]
    - Action: Play Anim At... (41) p1=0 p2=186 wp=AX
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000098(HQ Driller Team x3) wp=AY
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000098(HQ Driller Team x3) wp=AZ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000096(HQ Driller Team x1) wp=BA
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000097(HQ Driller Team x2) wp=BB
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000096(HQ Driller Team x1) wp=BC
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000097(HQ Driller Team x2) wp=BD
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000096(HQ Driller Team x1) wp=BE
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000097(HQ Driller Team x2) wp=BF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000096(HQ Driller Team x1) wp=BG
    - Action: Create Team... (4) Team=01000101(HQ Tanks Attack) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000103 wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002045 wp=A
    - Attached: CellTag:234274@(274,234), CellTag:235274@(274,235), CellTag:236274@(274,236), CellTag:237274@(274,237), CellTag:238274@(274,238), CellTag:239274@(274,239), CellTag:240274@(274,240)
  - `[01000047] 0.03-[Intro] 0c. Text` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro01`] EN="YUNRU: \"Now that VOLKNET is embedded into the base, I'll tell you what we know.\"" ZH="云茹： “现在沃克网已经成功嵌入在基地内部了， 我也该告诉你们我们所知道的一切了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000684 wp=A
  - `[01000061] 0.08-[Intro] 0f. Convoy Move (Vehicles)` (house=Europeans, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Create Team... (4) Team=01000073([Convoy] Yunru1 23) wp=A
    - Action: Create Team... (4) Team=01000063([Convoy] Qilin 15) wp=A
    - Action: Create Team... (4) Team=01000070([Convoy] Qilin 17) wp=A
    - Action: Create Team... (4) Team=01000071([Convoy] Arma 19) wp=A
    - Action: Create Team... (4) Team=01000072([Convoy] Arma 21) wp=A
    - Action: Create Team... (4) Team=01000075([Convoy] Nuwa 25) wp=A
    - Action: Create Team... (4) Team=01000076([Convoy] Nuwa 27) wp=A
    - Action: Create Team... (4) Team=01000077([Convoy] Kamaz 29) wp=A
    - Action: Create Team... (4) Team=01000078([Convoy] Kamaz 31) wp=A
  - `[01000081] 0.07-[Intro] 0f. Convoy Move (Infantry)` (house=Europeans, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Create Team... (4) Team=01000083([Convoy] Pyro 33) wp=A
    - Action: Create Team... (4) Team=01000084([Convoy] Pyro 35) wp=A
    - Action: Create Team... (4) Team=01000085([Convoy] Tesla 37) wp=A
    - Action: Create Team... (4) Team=01000086([Convoy] Tesla 39) wp=A
    - Action: Create Team... (4) Team=01000087([Convoy] Tesla 41) wp=A
    - Action: Create Team... (4) Team=01000088([Convoy] Tesla 43) wp=A
    - Action: Create Team... (4) Team=01000089([Convoy] Erradicator 45) wp=A
    - Action: Create Team... (4) Team=01000090([Convoy] Erradicator 47) wp=A
    - Action: Create Team... (4) Team=01000073([Convoy] Yunru1 23) wp=A
  - `[01000105] 0.12-[Intro] 0j. Jump to 98` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro03`] EN="YUNRU: \"I was imprisoned in a secret facility I later learned to be near Bamyan.\"" ZH="云茹： “我被关押在了一座秘密设施中， 后来我了解到那座设施就在巴米扬峡谷附近。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000000 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000117 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000028([Intro]Gatling) wp=C
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000028([Intro]Gatling) wp=D
  - `[01000107] 0.20-[Intro] 6. Tesla Trooper speaks` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Create Team... (4) Team=01000110(Tesla Trooper Talk 60) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:01`] EN="SQUAD: \"General Wu wants Yunru found at once. Move out, Feng Squad!\"" ZH="小队成员： “武将军的命令是让我们马上找到云茹 ！ 疾风小队， 开始行动 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000111 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000161 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000358 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000646 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000648 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000650 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000686 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000885 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000891 wp=A
  - `[01000113] 0.27-[TAG] Obj1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj1`] EN="Objective 1: Find and rescue Yunru." ZH="任务目标一： 找到并救出云茹" wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000115 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000138 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001565 wp=A
  - `[01000115] 0.28-[TAG] Obj1 Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["450"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj1`] EN="Objective 1: Find and rescue Yunru." ZH="任务目标一： 找到并救出云茹" wp=A
  - `[01000119] 0.21-[Obj1] Enter Prison (Guards go All to Hunt Enabler)` (house=Guards, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=64 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=65 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000121 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:03`] EN="ENEMY SOLDIER: \"We've been found! Kill the intruders!\"" ZH="敌军士兵： “我们被发现了 ！ 杀死那些入侵者 ！”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000142 wp=A
    - Action: Create Team... (4) Team=01000674(INTI Exclamation 252) wp=A
    - Attached: CellTag:182220@(220,182), CellTag:183220@(220,183), CellTag:184219@(219,184), CellTag:184220@(220,184), CellTag:185219@(219,185), CellTag:185220@(220,185), CellTag:186219@(219,186), CellTag:186220@(220,186), CellTag:187220@(220,187), CellTag:188220@(220,188)
  - `[01000121] 0.23-[Obj1] Guards go All to Hunt` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: All to Hunt (6) p1=0 p2=15 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000144 wp=A
    - Action: Make Ally... (37) p1=0 p2=17 wp=A
  - `[01000123] 0.26-[Obj1] Reveal Bio Reactors` (house=PsiCorps, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Reveal around waypoint... (17) p1=0 p2=66 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=67 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:02`] EN="SQUAD: \"Look! Are they using humans to generate electricity?\"" ZH="小队成员： “快看 ！ 他们是在用人体来发电吗？”" wp=A
    - Action: Action#131 (131) p1=9 p2=YAPOWR wp=60
    - Action: Destroy Trigger... (12) p1=2 p2=01000138 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000142 wp=A
    - Action: Create Team... (4) Team=01001971(YENGINEER 68-253) wp=A
    - Action: Play sound effect... (19) p1=7 p2=EngYuriFear wp=A
    - Attached: Structure:CAROAD@(214,178), Structure:CAROAD@(213,178)
  - `[01000125] 0.25-[Obj1] Reactors A Destroyed -> Gate A Open (Enabler)` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000127 wp=A
    - Attached: Structure:YAPOWR@(212,192), Structure:YAPOWR@(208,192)
  - `[01000129] 0.04-[FIX]Intro0c1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro06`] EN="YUNRU: \"You've told me your story, so I should let you know of ours.\"" ZH="云茹： “你们都讲述了你们的故事， 我也该让你们了解一下我们的经历。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000155 wp=A
  - `[01000148] 0.34-[TOWER]DESTROY` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000146 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000151 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000157 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:05`] EN="SQUAD: \"Good. This should reduce the immediate reinforcements.\"" ZH="小队成员： “很好， 这样应该可以减少他们即刻派出的援军。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000165 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000167 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000144 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001227 wp=A
    - Attached: Structure:CARDIO@(225,185)
  - `[01000155] 0.041-[FIX]Intro0c2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro05`] EN="YUNRU: \"Okay, VOLKNET. Start the retrospective simulation now.\"" ZH="云茹： “好， 沃克网， 现在请开启全息模拟回忆系统。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000012 wp=A
  - `[01000161] 0.37-[FIX]NORMALL-TANK INTO BUNKER` (house=PsiCorps, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=BW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=BX
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=CH
    - Action: Enable Trigger... (53) p1=2 p2=01000251 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=TS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=IA
  - `[01000172] 0.40-[RANDOM]YUNRU PRISONER LOC START` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000174 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000176 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000178 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000180 wp=A
  - `[01000174] 0.41-[RANDOM]YUNRU PRISONER LOC A 61` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01000169(Real Yunru A 61) wp=BJ
    - Action: Destroy Trigger... (12) p1=2 p2=01000176 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000178 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000180 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000182 wp=A
    - Action: Local Set... (56) p1=0 p2=1 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000184 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001177 wp=A
  - `[01000176] 0.42-[RANDOM]YUNRU PRISONER LOC B 10` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01000196(Real Yunru B 10) wp=K
    - Action: Destroy Trigger... (12) p1=2 p2=01000174 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000178 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000180 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000182 wp=A
    - Action: Local Set... (56) p1=0 p2=2 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000186 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001177 wp=A
  - `[01000178] 0.43-[RANDOM]YUNRU PRISONER LOC C 80` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01000197(Real Yunru C 80) wp=CC
    - Action: Destroy Trigger... (12) p1=2 p2=01000174 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000176 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000180 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000182 wp=A
    - Action: Local Set... (56) p1=0 p2=3 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000188 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001177 wp=A
  - `[01000180] 0.44-[RANDOM]YUNRU PRISONER LOC D 62` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01000198(Real Yunru D 62) wp=BK
    - Action: Destroy Trigger... (12) p1=2 p2=01000174 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000176 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000178 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000182 wp=A
    - Action: Local Set... (56) p1=0 p2=4 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000190 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001177 wp=A
  - `[01000182] 0.45-[RANDOM]YUNRU PRISONER LOC E 63` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["5"]
    - Action: Reinforcement (Team)... (7) Team=01000199(Real Yunru E 63) wp=BL
    - Action: Destroy Trigger... (12) p1=2 p2=01000174 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000176 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000178 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000180 wp=A
    - Action: Local Set... (56) p1=0 p2=5 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000192 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001177 wp=A
  - `[01000184] 0.46-[FIND]YUNRU A` (house=RealYunru, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001745 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Reinforcement (Team)... (7) Team=01001579(Defend Mark) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=61 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:07`] EN="SQUAD: \"There she is! Quick, get her!\"" ZH="小队成员： “她在那儿 ！ 快把她救出来 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000194 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000115 wp=A
    - Action: Spawn Unit/Building At... (104) p1=5 p2=01000169 wp=0
    - Action: Play sound effect... (19) p1=7 p2=YunruSelect wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000184 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
  - `[01000186] 0.47-[FIND]YUNRU B` (house=RealYunru, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001745 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Reinforcement (Team)... (7) Team=01001579(Defend Mark) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=10 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:07`] EN="SQUAD: \"There she is! Quick, get her!\"" ZH="小队成员： “她在那儿 ！ 快把她救出来 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000194 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000115 wp=A
    - Action: Spawn Unit/Building At... (104) p1=5 p2=01000196 wp=0
    - Action: Play sound effect... (19) p1=7 p2=YunruSelect wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000186 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
  - `[01000188] 0.48-[FIND]YUNRU C` (house=RealYunru, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001745 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Reinforcement (Team)... (7) Team=01001579(Defend Mark) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=80 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:07`] EN="SQUAD: \"There she is! Quick, get her!\"" ZH="小队成员： “她在那儿 ！ 快把她救出来 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000194 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000115 wp=A
    - Action: Spawn Unit/Building At... (104) p1=5 p2=01000197 wp=0
    - Action: Play sound effect... (19) p1=7 p2=YunruSelect wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000188 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
  - `[01000190] 0.49-[FIND]YUNRU D` (house=RealYunru, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001745 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Reinforcement (Team)... (7) Team=01001579(Defend Mark) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=62 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:07`] EN="SQUAD: \"There she is! Quick, get her!\"" ZH="小队成员： “她在那儿 ！ 快把她救出来 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000194 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000115 wp=A
    - Action: Spawn Unit/Building At... (104) p1=5 p2=01000198 wp=0
    - Action: Play sound effect... (19) p1=7 p2=YunruSelect wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000190 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
  - `[01000192] 0.50-[FIND]YUNRU E` (house=RealYunru, disabled=false)
    - Event: Discovered by player (4) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001745 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Reinforcement (Team)... (7) Team=01001579(Defend Mark) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=63 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:07`] EN="SQUAD: \"There she is! Quick, get her!\"" ZH="小队成员： “她在那儿 ！ 快把她救出来 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000194 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000115 wp=A
    - Action: Spawn Unit/Building At... (104) p1=5 p2=01000199 wp=0
    - Action: Play sound effect... (19) p1=7 p2=YunruSelect wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000192 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
  - `[01000200] 0.52-[INTRO]TXT 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:09`] EN="YUNRU: \"I'm fine. I don't think they realized who I am.\"" ZH="云茹： “我没事， 看起来他们应该不知道我是谁...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000202 wp=A
  - `[01000207] 0.54-[INTRO]TXT 5` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:11`] EN="YUNRU: \"It doesn't matter. We need to investigate this facility anyway.\"" ZH="云茹： “没关系， 我们本来也需要探查这座设施。”" wp=A
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000209 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=82 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000211 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000676 wp=A
    - Attached: Structure:YAGATE_B@(198,184)
  - `[01000213] 0.57-[INTRO]TXT 7` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:13`] EN="YUNRU: \"Yes, and there's a big lab near it. We must learn what this all is.\"" ZH="云茹： “没错， 而且这附近还有一座大型实验室。 我们必须要查明这里到底都在研究什么。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000217 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000221 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000818 wp=A
  - `[01000217] 0.59-[OB2]` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj2`] EN="Objective 2: Explore the facility and find the exit." ZH="任务目标二： 探索地下设施并找到出口" wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000219 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
  - `[01000219] 0.60-[OB2] Repeat` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["300"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj2`] EN="Objective 2: Explore the facility and find the exit." ZH="任务目标二： 探索地下设施并找到出口" wp=A
  - `[01000221] 0.61-[INTRO]TURN RIGHT TO ABANDON PLACE` (house=Gate, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:14`] EN="SQUAD: \"The gate to the left is powered by a pair of Bio Reactors somewhere.\"" ZH="小队成员： “通向左边的闸门是由附近的两座生化反应室进行供电的。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000209 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=83 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001736 wp=A
    - Action: Action#131 (131) p1=9 p2=YAGATE_A wp=60
    - Action: Reveal around waypoint... (17) p1=0 p2=84 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000223 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001589 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000770 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001417 wp=A
    - Attached: CellTag:184197@(197,184), CellTag:184198@(198,184), CellTag:185197@(197,185), CellTag:185198@(198,185), CellTag:186197@(197,186), CellTag:186198@(198,186)
  - `[01000225] 0.63-[FIND]MONSTER` (house=UnitedStates, disabled=true)
    - Event: Discovered by player (4) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=86 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=89 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=88 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:15`] EN="SQUAD: \"This facility is in a really bad state.. W-what are those things?!\"" ZH="小队成员： “没想到设施内部会如此糟糕... 那些到底都是什么东西？”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000229 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000231 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000228(3 Brute Hunt) wp=CR
    - Action: Enable Trigger... (53) p1=2 p2=01000233 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000223 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=94 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BruteAttackCommand wp=A
    - Attached: Infantry:BRUTE@(174,163), Infantry:BRUTE@(195,161), Infantry:BRUTE@(200,162), Infantry:BRUTE@(189,157), Infantry:BRUTE@(186,158), Infantry:BRUTE@(174,164), Infantry:KAOS@(178,161), Infantry:KAOS@(188,157), Infantry:KAOS@(171,154), Infantry:KAOS@(175,163), Infantry:KAOS@(192,154)
  - `[01000235] 0.66-[POWERPLANT] A` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=6 wp=A
    - Attached: Structure:GAPOWR@(189,141)
  - `[01000237] 0.67-[POWERPLANT] B` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=7 wp=A
    - Attached: Structure:GAPOWR@(185,141)
  - `[01000239] 0.68-[POWERPLANT] Destroy-Sell Gate` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["6"]
    - Event: Local is set... (36) params=["7"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:24`] EN="SQUAD: \"The gates to the other side have been shut down. Let's go.\"" ZH="小队成员： “通往另一侧的闸门已经解除了， 我们走吧。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: Structure:YAGATE_A@(184,191), Structure:YAGATE_A@(189,191)
  - `[01000241] 0.69-[INTRO]TXT 9` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:17`] EN="YUNRU: \"There's more of them. Kill them before they get too close!\"" ZH="云茹： “这样的怪物还有很多， 在他们靠近我们之前解决它们 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000243 wp=A
  - `[01000245] 0.71-[INTRO]TXT 11` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:19`] EN="YUNRU: \"It's not them. There are Russian prisoners here too.\"" ZH="云茹： “这和俄国人应该没关系， 我在这里也见到了苏联的俘虏。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000247 wp=A
  - `[01000247] 0.72-[INTRO]TXT 12` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:20`] EN="YUNRU: \"These mutations must be the works of PsiCorps.\"" ZH="云茹： “我认为这些基因突变的怪物一定是心灵部门的 ‘杰作’。”" wp=A
  - `[01000251] 0.37a-[FIX]NORMALL-TANK INTO BUNKER 2` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=CT
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=CW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000435(YTNK INTO BUNKER) wp=GN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000435(YTNK INTO BUNKER) wp=GO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000435(YTNK INTO BUNKER) wp=GQ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000435(YTNK INTO BUNKER) wp=GP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=XA
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=KL
  - `[01000258] 0.74a-[WARNING]Patrol Drone ` (house=PsiCorps, disabled=false)
    - Event: Local is set... (36) params=["8"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=97 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:22`] EN="YUNRU: \"Feng Squad! Do not touch those drones!!\"" ZH="云茹： “同志们 ！ 千万不要惊动那些无人机 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000262 wp=A
    - Action: Action#131 (131) p1=9 p2=SLHYT wp=60
    - Action: Reveal around waypoint... (17) p1=0 p2=386 wp=A
  - `[01000262] 0.74b-[HINT]Patrol Drone ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:23`] EN="YUNRU: \"The Beholders activate defenses nearby if they take damage!\"" ZH="云茹： “如果这些监视者无人机受到猛烈的攻击， 它们就会自动激活周围的防御设施 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000274 wp=A
  - `[01000274] 0.74e-[HINT]DO NOT TOUCH IT` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:26`] EN="YUNRU: \"They don't have sensors. All we need to do is pass carefully!\"" ZH="云茹： “它们并没有安装传感器， 我们只需要小心行进就好。”" wp=A
  - `[01000276] 0.75-[CHOOSE]Straight or left` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:27`] EN="YUNRU: \"We must choose a path. The left path seems safer, but longer.\"" ZH="云茹： “我们现在得选择一条路。 左侧的通路看起来更为安全， 但也更长。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=108 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=109 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000278 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000280 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000282 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000353 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001617 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001593 wp=A
    - Action: Create Team... (4) Team=01001981(YENGINEER 110-519) wp=A
    - Attached: CellTag:200178@(178,200), CellTag:200179@(179,200), CellTag:201178@(178,201), CellTag:201179@(179,201), CellTag:202178@(178,202), CellTag:202179@(179,202), CellTag:203179@(179,203), CellTag:203180@(180,203), CellTag:204179@(179,204), CellTag:204180@(180,204), CellTag:205179@(179,205), CellTag:206179@(179,206), CellTag:207179@(179,207), CellTag:208179@(179,208), CellTag:209179@(179,209), CellTag:209180@(180,209), CellTag:210179@(179,210), CellTag:210180@(180,210), CellTag:211178@(178,211), CellTag:211179@(179,211), CellTag:211180@(180,211)
  - `[01000282] 0.78-[INTRO]CHOOSE MODLE` (house=PsiCorps, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000280 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=110 wp=A
    - Action: Action#131 (131) p1=9 p2=GADOME wp=60
    - Action: Action#131 (131) p1=9 p2=NADOME wp=60
    - Action: Text Trigger... (11) CSF[`mission:fzero:28`] EN="YUNRU: \"One big Control Panel for one gate. I could hack one of them..\"" ZH="云茹： “这两个大型控制面板对应着两组闸门。 我可以黑入其中的一个。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000278 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000290 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=113 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=114 wp=A
    - Attached: CellTag:200168@(168,200), CellTag:201168@(168,201), CellTag:202168@(168,202), CellTag:203168@(168,203), CellTag:204168@(168,204), CellTag:205168@(168,205), CellTag:206168@(168,206), CellTag:207168@(168,207), CellTag:208168@(168,208), CellTag:209168@(168,209), CellTag:210168@(168,210), CellTag:211167@(167,211), CellTag:211168@(168,211), CellTag:212167@(167,212), CellTag:212168@(168,212), CellTag:213166@(166,213), CellTag:213167@(167,213), CellTag:214166@(166,214), CellTag:214167@(167,214)
  - `[01000302] 0.86-[VIEW]115` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=115 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=144 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=145 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:67`] EN="YUNRU: \"This looks like another site for experiments..\"" ZH="云茹： “这看起来好像是另一个实验设施...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000877 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000879 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000282 wp=A
    - Attached: CellTag:201139@(139,201), CellTag:201161@(161,201), CellTag:202139@(139,202), CellTag:202161@(161,202), CellTag:203139@(139,203), CellTag:203161@(161,203), CellTag:204139@(139,204), CellTag:204161@(161,204), CellTag:204162@(162,204), CellTag:204163@(163,204), CellTag:204164@(164,204), CellTag:205139@(139,205), CellTag:205161@(161,205), CellTag:205162@(162,205), CellTag:205163@(163,205), CellTag:205164@(164,205), CellTag:206139@(139,206), CellTag:206161@(161,206), CellTag:206162@(162,206), CellTag:206163@(163,206), CellTag:206164@(164,206), CellTag:207139@(139,207), CellTag:207161@(161,207), CellTag:207162@(162,207), CellTag:207163@(163,207), CellTag:207164@(164,207), CellTag:208139@(139,208), CellTag:208161@(161,208), CellTag:208162@(162,208), CellTag:208163@(163,208), CellTag:208164@(164,208), CellTag:209139@(139,209), CellTag:209161@(161,209), CellTag:209162@(162,209), CellTag:209163@(163,209), CellTag:209164@(164,209), CellTag:210139@(139,210), CellTag:210161@(161,210), CellTag:211139@(139,211), CellTag:211161@(161,211), CellTag:212139@(139,212)
  - `[01000304] 0.87-[POWERPLANT] C` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=10 wp=A
    - Attached: Structure:GAPOWR@(144,220)
  - `[01000306] 0.88-[POWERPLANT] D` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=11 wp=A
    - Attached: Structure:GAPOWR@(144,217)
  - `[01000308] 0.89-[POWERPLANT] Destroy-Sell Gate 2` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["10"]
    - Event: Local is set... (36) params=["11"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=116 wp=A
    - Attached: Structure:YAGATE_B@(136,207)
  - `[01000310] 0.90-[POWERPLANT] E` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=12 wp=A
    - Attached: Structure:GAPOWR@(144,195)
  - `[01000312] 0.91-[POWERPLANT] F` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=13 wp=A
    - Attached: Structure:GAPOWR@(144,192)
  - `[01000314] 0.92-[POWERPLANT] Destroy-Sell Gate 3` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["12"]
    - Event: Local is set... (36) params=["13"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=116 wp=A
    - Attached: Structure:YAGATE_B@(136,204)
  - `[01000330] 0.96-[FIND]Caos 1` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=119 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=118 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=516 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000332 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001553 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001555 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001557 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001559 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001561 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001563 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=107 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=DO
    - Attached: CellTag:212122@(122,212), CellTag:212123@(123,212), CellTag:212124@(124,212), CellTag:212125@(125,212), CellTag:212126@(126,212), CellTag:212127@(127,212), CellTag:212128@(128,212), CellTag:212129@(129,212), CellTag:212130@(130,212), CellTag:212131@(131,212), CellTag:212132@(132,212), CellTag:212133@(133,212), CellTag:213122@(122,213), CellTag:213123@(123,213), CellTag:213124@(124,213), CellTag:213125@(125,213), CellTag:213126@(126,213), CellTag:213127@(127,213), CellTag:213128@(128,213), CellTag:213129@(129,213), CellTag:213130@(130,213), CellTag:213131@(131,213), CellTag:213132@(132,213), CellTag:213133@(133,213), CellTag:218121@(121,218), CellTag:218122@(122,218), CellTag:219121@(121,219), CellTag:219122@(122,219), CellTag:220121@(121,220), CellTag:220122@(122,220), CellTag:221121@(121,221), CellTag:221122@(122,221), CellTag:222121@(121,222), CellTag:222122@(122,222), CellTag:223121@(121,223), CellTag:223122@(122,223), CellTag:224121@(121,224), CellTag:224122@(122,224), CellTag:225121@(121,225), CellTag:225122@(122,225), CellTag:226121@(121,226), CellTag:226122@(122,226), CellTag:227121@(121,227), CellTag:227122@(122,227), CellTag:228121@(121,228), CellTag:228122@(122,228), CellTag:229121@(121,229), CellTag:229122@(122,229), CellTag:230121@(121,230), CellTag:230122@(122,230)
  - `[01000332] 0.97-[FIND]Caos 2` (house=Monster, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Create Team... (4) Team=01000329(CAOS Deploy 118) wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000335 wp=A
  - `[01000335] 0.98-[FIND]Caos 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:35`] EN="YUNRU: \"That's horrible. They're turning civilians into monsters!\"" ZH="云茹： “太可怕了... 他们把平民变成了怪物 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=CivAllFear wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001998 wp=A
  - `[01000351] 0.00-[CHANGE]Norma-Tech Cannon Change` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Attached: Structure:CATUR@(82,206), Structure:CATUR@(134,239), Structure:CATUR@(134,242), Structure:CATUR@(157,239), Structure:CATUR@(157,242), Structure:CAFHOSP@(71,185), Structure:CAMACH@(79,185), Structure:CAMACH@(79,226), Structure:CAFHOSP@(71,226)
  - `[01000365] 1.04-[HINT]Remote Road` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:38`] EN="YUNRU: \"This path looks dangerous.. Think before we move.\"" ZH="云茹： “这条路看起来有些危险， 记住， 要三思而行。”" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=133 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=134 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=135 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000341 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=120 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=125 wp=A
    - Attached: CellTag:232122@(122,232), CellTag:232123@(123,232), CellTag:232124@(124,232), CellTag:232125@(125,232), CellTag:232126@(126,232), CellTag:232127@(127,232), CellTag:232128@(128,232), CellTag:232129@(129,232), CellTag:232130@(130,232), CellTag:232131@(131,232), CellTag:232132@(132,232), CellTag:232133@(133,232), CellTag:233122@(122,233), CellTag:233123@(123,233), CellTag:233124@(124,233), CellTag:233125@(125,233), CellTag:233126@(126,233), CellTag:233127@(127,233), CellTag:233128@(128,233), CellTag:233129@(129,233), CellTag:233130@(130,233), CellTag:233131@(131,233), CellTag:233132@(132,233), CellTag:233133@(133,233), CellTag:233134@(134,233), CellTag:234166@(166,234), CellTag:235166@(166,235), CellTag:235167@(167,235), CellTag:236166@(166,236), CellTag:236167@(167,236), CellTag:237166@(166,237), CellTag:237167@(167,237), CellTag:239166@(166,239), CellTag:239167@(167,239), CellTag:240166@(166,240), CellTag:240167@(167,240), CellTag:241166@(166,241), CellTag:241167@(167,241), CellTag:242166@(166,242), CellTag:242167@(167,242), CellTag:243166@(166,243), CellTag:243167@(167,243), CellTag:245166@(166,245), CellTag:245167@(167,245), CellTag:246165@(165,246), CellTag:246166@(166,246), CellTag:246167@(167,246), CellTag:247165@(165,247), CellTag:247166@(166,247)
  - `[01000367] 1.05-[VIEW]128` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=128 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=136 wp=A
    - Action: Create Team... (4) Team=01000370(Patrol E 138) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:39`] EN="YUNRU: \"It seems we must make a choice again.\"" ZH="云茹： “看来我们必须再次做出选择了。”" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=143 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000883 wp=A
    - Attached: CellTag:217092@(92,217), CellTag:217093@(93,217), CellTag:217094@(94,217), CellTag:217095@(95,217), CellTag:217096@(96,217), CellTag:217097@(97,217), CellTag:217098@(98,217), CellTag:217099@(99,217), CellTag:217100@(100,217), CellTag:217101@(101,217), CellTag:217102@(102,217), CellTag:217103@(103,217), CellTag:218092@(92,218), CellTag:218093@(93,218), CellTag:218094@(94,218), CellTag:218095@(95,218), CellTag:218096@(96,218), CellTag:218097@(97,218), CellTag:218098@(98,218), CellTag:218099@(99,218), CellTag:218100@(100,218), CellTag:218101@(101,218), CellTag:218102@(102,218), CellTag:218103@(103,218), CellTag:218104@(104,218)
  - `[01000377] 1.08-[EGG]1 SCOMA Meet` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Move camera to waypoint... (48) p1=0 p2=4 wp=FA
    - Action: Reveal around waypoint... (17) p1=0 p2=148 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=148 wp=A
    - Action: Create Team... (4) Team=01000382(SCOMA Find) wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:40`] EN="???: \"Looks like we have an uninvited guest..\"" ZH="？？？： “看来我们有不速之客登门拜访了...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000385 wp=A
    - Attached: CellTag:204065@(65,204), CellTag:205065@(65,205), CellTag:205066@(66,205), CellTag:206065@(65,206), CellTag:206066@(66,206), CellTag:207065@(65,207), CellTag:207066@(66,207), CellTag:208065@(65,208), CellTag:208066@(66,208), CellTag:209065@(65,209)
  - `[01000385] 1.09-[EGG]1 SCOMA Meet 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:41`] EN="???: \"I've asked someone special to take care of you.\"" ZH="？？？： “我会让一些特别的朋友来招待你的。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000387 wp=A
  - `[01000387] 1.10a-[EGG]1 SCOMA Destroy First Line Bio` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=157 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=158 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=159 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=160 wp=A
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FI
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FK
    - Action: Enable Trigger... (53) p1=2 p2=01000391 wp=A
    - Attached: Structure:YABIO1@(59,193), Structure:YABIO2@(59,201), Structure:YABIO3@(59,197), Structure:YABIO3@(59,216), Structure:YABIO2@(59,220), Structure:YABIO3@(59,212)
  - `[01000391] 1.10b-[EGG]1 SCOMA Destroy Second Line Bio ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=167 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=168 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FQ
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FN
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FO
    - Action: Enable Trigger... (53) p1=2 p2=01000393 wp=A
    - Attached: Structure:YABIO1@(54,199), Structure:YABIO2@(54,195), Structure:YABIO3@(54,218), Structure:YABIO3@(54,214)
  - `[01000393] 1.10C-[EGG]1 SCOMA DestroyThird Line Bio ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=173 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=174 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=175 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=176 wp=A
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FV
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FW
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FX
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FY
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=FZ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000390(Elite Brute) wp=GA
    - Action: Enable Trigger... (53) p1=2 p2=01000395 wp=A
    - Attached: Structure:YABIO1@(49,193), Structure:YABIO2@(49,197), Structure:YABIO3@(49,201), Structure:YABIO3@(49,212), Structure:YABIO2@(49,216), Structure:YABIO3@(49,220)
  - `[01000395] 1.11-[EGG]1 SCOMA Meet 3` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:42`] EN="???: \"We might meet again.. if you survive this encounter, that is.\"" ZH="？？？： “我们或许还会再见的... 当然前提是， 你能活下来。”" wp=A
    - Action: Create Team... (4) Team=01000383(SCOMA Escape) wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=GB
    - Action: Enable Trigger... (53) p1=2 p2=01000397 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=IO
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=IN
    - Action: Enable Trigger... (53) p1=2 p2=01002170 wp=A
  - `[01000397] 1.12-[EGG]Gate Sell` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","BRUTEX"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=SellBuilding wp=A
    - Attached: Structure:YAGGUN@(54,211), Structure:YAGATE_B@(72,209), Structure:YAGATE_B@(72,202), Structure:YAGGUN@(54,202)
  - `[01000399] 1.13-[EGG] 1 ANIMATION` (house=UnitedStates, disabled=false)
    - Event: Tech type does not exist (61) params=["0","ASSN"]
    - Action: Play Anim At... (41) p1=0 p2=186 wp=EZ
  - `[01000401] 1.14-[VIEW]188` (house=PsiCorps, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=146 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=188 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:70`] EN="SQUAD: \"I think we need to find another way inside this room.\"" ZH="小队成员： “我觉得咱们应该试一试别的方法来进入这个房间。”" wp=A
    - Attached: Infantry:DUNE@(71,203), Infantry:DUNE@(71,210)
  - `[01000403] 1.15-[HINT]Last Road Gate` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=189 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:43`] EN="SQUAD: \"The way is blocked by a gate. We must destroy its power source.\"" ZH="小队成员： “这条道路被闸门封锁了， 我们必须摧毁对应的电源。 ”" wp=A
    - Attached: CellTag:196093@(93,196), CellTag:196094@(94,196), CellTag:196095@(95,196), CellTag:196096@(96,196), CellTag:196097@(97,196), CellTag:196098@(98,196), CellTag:196099@(99,196), CellTag:196100@(100,196), CellTag:196101@(101,196), CellTag:196102@(102,196), CellTag:196103@(103,196), CellTag:197092@(92,197), CellTag:197093@(93,197), CellTag:197094@(94,197), CellTag:197095@(95,197), CellTag:197096@(96,197), CellTag:197097@(97,197), CellTag:197098@(98,197), CellTag:197099@(99,197), CellTag:197100@(100,197), CellTag:197101@(101,197), CellTag:197102@(102,197), CellTag:197103@(103,197)
  - `[01000409] 1.18-[POWERPLANT]G` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=17 wp=A
    - Attached: Structure:YAPOWRB@(78,253)
  - `[01000411] 1.19-[POWERPLANT]H` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=18 wp=A
    - Attached: Structure:YAPOWRB@(82,253)
  - `[01000413] 1.20-[POWERPLANT]I` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=19 wp=A
    - Attached: Structure:YAPOWRB@(78,159)
  - `[01000415] 1.21-[POWERPLANT]J` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=20 wp=A
    - Attached: Structure:YAPOWRB@(82,159)
  - `[01000419] 1.23-[GATE]192` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["19"]
    - Event: Local is set... (36) params=["20"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:47`] EN="SQUAD: \"All power is down. There are no more gates blocking the path.\"" ZH="小队成员： “所有电源都被处理了， 应该不会再有挡住我们去路的闸门了。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000431 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000462 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000678 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=GJ
    - Attached: Structure:YAGATE_A@(120,169), Structure:YAGATE_A@(124,169)
  - `[01000421] 1.25-[POWERPLANT]K` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=21 wp=A
    - Attached: Structure:GAPOWR@(133,179)
  - `[01000423] 1.26-[POWERPLANT]L` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=22 wp=A
    - Attached: Structure:GAPOWR@(133,175)
  - `[01000433] 1.31-[INTRO]TXT 14` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:49`] EN="YUNRU: \"They're on full alert. We better hurry before they catch up.\"" ZH="云茹： “他们已经全面警戒了， 我们最好加快行动， 不要让他们跟上了。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000464 wp=A
  - `[01000468] 1.34-[LAST]CloneVats Open` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000470 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000473 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000475 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000477 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000479 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000481 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000914 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000916 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000918 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000920 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001687 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001691 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001751 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001753 wp=A
  - `[01000483] 1.36-[LAST]CloneVatsCloseL` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000470 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000473 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000475 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000914 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000918 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001413 wp=A
    - Attached: Structure:NACLON@(113,153)
  - `[01000485] 1.37-[LAST]CloneVatsCloseR` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01000477 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000479 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000481 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000916 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000920 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001415 wp=A
    - Attached: Structure:NACLON@(132,153)
  - `[01000487] 1.38-[LAST]ChangeYunruOwner` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["23"]
    - Action: Change House... (14) p1=0 p2=22 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000487 wp=A
  - `[01000488] ---DONT USE THIS---` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001642 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001644 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01000489] 1.39-[INTRO]TXT 15` (house=Neutral, disabled=true)
    - Event: Elapsed Time... (13) params=["4"]
    - Action: Reveal around waypoint... (17) p1=0 p2=228 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:50`] EN="YUNRU: \"There's the Lab. I must extract all the data that I can.\"" ZH="云茹： “实验室就在那里， 我必须要尽可能收集这里的资料。”" wp=A
    - Action: Action#131 (131) p1=9 p2=YAULAB wp=120
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000493 wp=A
  - `[01000491] 0.00-[CHANGE]Norma-Tech Cannon Change to LG` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Change House... (14) p1=0 p2=23 wp=A
    - Attached: Structure:CATUR@(120,140), Structure:CATUR@(125,140)
  - `[01000493] 1.40-[INTRO]TXT 16` (house=Neutral, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:51`] EN="YUNRU: \"But I need you to secure this area first, please.\"" ZH="云茹： “在这之前， 还请拜托你们肃清实验室周边的敌人。”" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=221 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000497 wp=A
  - `[01000497] 1.42-[OB3] ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj3`] EN="Objective 3: Secure Yuri's Lab and get Yunru inside." ZH="任务目标三： 肃清尤里的地下实验室并让云茹进入其中" wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000499 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000503 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000840 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=XR
  - `[01000499] 1.43-[OB3] Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["320"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj3`] EN="Objective 3: Secure Yuri's Lab and get Yunru inside." ZH="任务目标三： 肃清尤里的地下实验室并让云茹进入其中" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=XR
  - `[01000501] 1.46-[INTRO]TXT 17` (house=Neutral, disabled=true)
    - Event: Local is set... (36) params=["24"]
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:54`] EN="YUNRU: \"This Lab controls the exit gates too. Buy me more time.\"" ZH="云茹： “这座实验室还控制着这里的出口闸门， 再给我一点时间。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000499 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000528 wp=A
  - `[01000503] 1.44-[OB3]No Enemies` (house=LastGuard, disabled=true)
    - Event: Destroyed, All (11) params=["23"]
    - Event: Destroyed, Buildings, All (10) params=["23"]
    - Event: Local is set... (36) params=["48"]
    - Event: Local is set... (36) params=["49"]
    - Event: Local is set... (36) params=["50"]
    - Event: Local is set... (36) params=["51"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:52`] EN="SQUAD: \"All clear. You can enter the Lab now, Doctor.\"" ZH="小队成员： “威胁解除， 你现在可以安全进入实验室了， 博士。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000505 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000526 wp=A
    - Action: Local Set... (56) p1=0 p2=23 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001615 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001719 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001937 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000282 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
  - `[01000505] 1.45-[ENTER]YUNRU ENTER LAB` (house=Yunru2, disabled=true)
    - Event: Entered by... (1) params=["22"]
    - Action: Create Team... (4) Team=01000508(Yunru Enter Lab) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000501 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=HR
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000526 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000644 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001177 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002020 wp=A
    - Attached: CellTag:151121@(121,151), CellTag:151122@(122,151), CellTag:151123@(123,151), CellTag:151124@(124,151), CellTag:151125@(125,151), CellTag:152121@(121,152), CellTag:152122@(122,152), CellTag:152123@(123,152), CellTag:152124@(124,152), CellTag:152125@(125,152), CellTag:153120@(120,153), CellTag:153121@(121,153), CellTag:153125@(125,153), CellTag:153126@(126,153), CellTag:154120@(120,154), CellTag:154121@(121,154), CellTag:154125@(125,154), CellTag:154126@(126,154), CellTag:155121@(121,155), CellTag:155122@(122,155), CellTag:155123@(123,155), CellTag:155124@(124,155), CellTag:155125@(125,155), CellTag:156122@(122,156), CellTag:156123@(123,156), CellTag:156124@(124,156)
  - `[01000526] 1.44a-[ANIM]ENTER LAB` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Play Anim At... (41) p1=0 p2=1861 wp=HQ
  - `[01000528] 1.47-[TIMER]1 START` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Timer Set... (27) p1=0 p2=600 wp=A
    - Action: Timer Start (23) p1=0 p2=0 wp=A
    - Action: Text Trigger (Message/CSF)... (103) CSF[`mission:fzero:53`] EN="Data extraction will be complete in:" ZH="距离数据收集工作完成还有：" wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_TimerStarted wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000532 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000590 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000600 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000602 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000730 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001789 wp=A
  - `[01000532] 1.49-[OB4]` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj4`] EN="Objective 4: Protect the Lab as Yunru extracts its data." ZH="任务目标四： 在云茹提取数据的同时保护实验室" wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000534 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000567 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000640 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000642 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001741 wp=A
    - Action: Reinforcement (Team)... (7) Team=01001740(Duine Hunt) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001992 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002012 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002149 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002147 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=XR
  - `[01000534] 1.50-[OB4] Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["400"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj4`] EN="Objective 4: Protect the Lab as Yunru extracts its data." ZH="任务目标四： 在云茹提取数据的同时保护实验室" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=XR
  - `[01000553] 1.05a-[HINT]Secret Zone` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:56`] EN="SQUAD: \"We've found a new room, but these gates won't open..\"" ZH="小队成员： “我们找到了一个新的房间， 不过这些闸门似乎锁死了...”" wp=A
    - Attached: CellTag:230102@(102,230), CellTag:230103@(103,230), CellTag:230104@(104,230), CellTag:230105@(105,230), CellTag:230106@(106,230), CellTag:230107@(107,230), CellTag:230108@(108,230), CellTag:231102@(102,231), CellTag:231103@(103,231), CellTag:231104@(104,231), CellTag:231105@(105,231), CellTag:231106@(106,231), CellTag:231107@(107,231), CellTag:231108@(108,231)
  - `[01000567] 1.51-[WARING]CloneVats Online` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:57`] EN="YUNRU: \"A room with Cloning Vats is now fully operational! Watch out!\"" ZH="云茹： “当心， 一座布满克隆缸的房间现在开始全力运作了 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000569 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000634 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000660 wp=A
    - Action: Play music theme... (20) p1=8 p2=LLOD wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001965 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002147 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=KZ
    - Action: Enable Trigger... (53) p1=2 p2=01002224 wp=A
  - `[01000569] 1.52-[OPEN]CloneVats` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Enable Trigger... (53) p1=2 p2=01000571 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000573 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000575 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000577 wp=A
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000553 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000923 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000925 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000927 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000929 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001726 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001728 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001764 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001769 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001771 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001773 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002128 wp=A
    - Attached: Structure:YAGATE_A@(103,235), Structure:YAGATE_A@(106,235), Structure:YAGATE_A@(103,232), Structure:YAGATE_A@(106,232), Structure:CARDBK03@(103,236), Structure:CARDBK03@(104,236), Structure:CARDBK03@(105,236), Structure:CARDBK03@(106,236), Structure:CARDBK03@(107,236), Structure:CARDBK03@(108,236), Structure:CAROAD@(102,236), Structure:CAROAD@(109,236)
  - `[01000571] 1.52a-[CLONEVATS]187` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["7"]
    - Action: Reinforcement (Team)... (7) Team=01000563(Brute 187) wp=A
    - Action: Destroy Team... (5) Team=01000563(Brute 187) wp=A
  - `[01000573] 1.52b-[CLONEVATS]226` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["7"]
    - Action: Reinforcement (Team)... (7) Team=01000564(Brute 226) wp=A
    - Action: Destroy Team... (5) Team=01000564(Brute 226) wp=A
  - `[01000575] 1.52c-[CLONEVATS]227` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000565(Brute 227) wp=A
    - Action: Destroy Team... (5) Team=01000565(Brute 227) wp=A
  - `[01000577] 1.52d-[CLONEVATS]228` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["3"]
    - Action: Reinforcement (Team)... (7) Team=01000566(Brute 228) wp=A
    - Action: Destroy Team... (5) Team=01000566(Brute 228) wp=A
  - `[01000587] 1.54-[HINT]IF DESTROY CLONE VATS` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:58`] EN="SQUAD: \"These Vats must be destroyed or ther won't be an end to them!\"" ZH="小队成员： “我们得把那些克隆缸摧毁， 否则它们会无穷无尽地冲过来的 ！”" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=187 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=226 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=228 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:235102@(102,235), CellTag:235103@(103,235), CellTag:235104@(104,235), CellTag:235105@(105,235), CellTag:235106@(106,235), CellTag:235107@(107,235), CellTag:235108@(108,235), CellTag:236102@(102,236), CellTag:236103@(103,236), CellTag:236104@(104,236), CellTag:236105@(105,236), CellTag:236106@(106,236), CellTag:236107@(107,236), CellTag:236108@(108,236), CellTag:236109@(109,236)
  - `[01000600] 1.47f-[TIME]1 Stop` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["600"]
    - Event: Elapsed Time... (13) params=["300"]
    - Action: Enable Trigger... (53) p1=2 p2=01000604 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:59`] EN="YUNRU: \"Done. I'll cut them off now, while I open the exit gates for us.\"" ZH="云茹： “完成了。 我把这里的入口给关闭了， 现在我会打开出口的闸门。”" wp=A
  - `[01000602] 1.50a-[ANIM]DENFEND LAB` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Play Anim At... (41) p1=0 p2=1862 wp=XR
  - `[01000606] 1.56-[TIMER]2 Stop` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAGATE_A wp=HY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAGATE_A wp=HX
    - Action: Text Trigger... (11) CSF[`mission:fzero:60`] EN="YUNRU: \"The gates have been taken care of. Let's get out of here.\"" ZH="云茹： “这些闸门都已经失效了， 我们离开这里吧。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000608 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000602 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000534 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000610 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000616 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000618 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000931 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001903 wp=A
  - `[01000610] 1.58-[STAGE1]FINISH` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: All Change House... (36) p1=0 p2=24 wp=A
    - Action: Lock input (46) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=220 wp=HM
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000612 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
  - `[01000640] 1.60-[ENEMIES]Normal-Last Gene Quad` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["45"]
    - Action: Create Team... (4) Team=01000621(Last Gene Quad) wp=A
  - `[01000642] 1.61-[ENEMIES]Mental-Last Gene Quad & STING` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["35"]
    - Action: Create Team... (4) Team=01000621(Last Gene Quad) wp=A
    - Action: Create Team... (4) Team=01002153(STING HUNT) wp=A
  - `[01000644] 1.45a-[CHANGE]LAB to Player` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000464 wp=A
    - Attached: Structure:YAULAB@(122,152)
  - `[01000662] 1.63a-[BOSS] Brute Born-Red Brute Random` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["12"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000736 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:64`] EN="YUNRU: \"A big one's coming, and it's furious!\"" ZH="云茹： “有个大家伙来了 ！ 而且它看起来很不好惹 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000903 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000734 wp=A
  - `[01000682] 1.65c-[BOSS]RageBuffForBrute` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:69`] EN="SQUAD: \"Okay, it's really angry now. All eyes on target!\"" ZH="小队成员： “我去， 这孙子是真的炸毛了 ！ 全体队友， 对准目标开火 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BruteAttackCommand wp=A
    - Action: Reinforcement (Team)... (7) Team=01000680(RageBuff) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000682 wp=A
  - `[01000696] 1.72-[TXT]19 kill Monster` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro12`] EN="YUNRU: \"I saw just a glimpse of it. The real thing turned out much worse.\"" ZH="云茹： “我只是看到了冰山一角而已， 真实的情况大家也清楚了， 远比这更糟。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000698 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000969 wp=A
    - Action: Make Ally... (37) p1=0 p2=6 wp=A
    - Action: Action#121 (121) p1=0 p2=14 wp=A
  - `[01000698] 1.73-[TXT]20` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro13`] EN="YUNRU: \"I understood how much work they've done in such a short time.\"" ZH="云茹： “我能理解他们为何在如此短的时间内完成了如此大量的工作。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000700 wp=A
  - `[01000704] 1.76-[TXT]23` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro16`] EN="YUNRU: \"We were transporting a girl found in Xizang.. a psychic, allegedly.\"" ZH="云茹： “我们当时从西藏转移了一个... 据说是心灵能力者的女孩。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000706 wp=A
  - `[01000706] 1.76-[TXT]24` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro17`] EN="YUNRU: \"China was betrayed by Yuri, so they backed on their deal with him.\"" ZH="云茹： “尤里当初背叛了中国， 所以中国也决定要想办法来对付尤里。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000708 wp=A
  - `[01000708] 1.77-[TXT]25` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro18`] EN="YUNRU: \"Yuri saw through it. I didn't learn what happened to her back then.\"" ZH="云茹： “不过尤里早已看破了我们的对策。 我当时还不明白这个心灵能力者为什么会被尤里抓走。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000710 wp=A
  - `[01000710] 1.78-[TXT]26` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro19`] EN="YUNRU: \"Now that I know what you've seen in the Antarctic, I think I get it.\"" ZH="云茹： “但我现在知道了你们在南极遭遇的一切， 我想我已经明白这是怎么回事了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000712 wp=A
  - `[01000712] 1.79-[TXT]27` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro20`] EN="YUNRU: \"Yuri used these psychics.. to create this being all of us fought.\"" ZH="云茹： “尤里利用那些心灵能力者们... 制造出了那个我们都面对过的怪物...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000714 wp=A
  - `[01000716] 1.81-[TXT]29` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro22`] EN="TANYA: \"We thought they were all equally powerful, but we were wrong.\"" ZH="谭雅： “我们以为这些心灵能力者都是拥有相同力量的克隆体， 但我们明显大错特错了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000718 wp=A
  - `[01000718] 1.82-[TXT]30` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro23`] EN="YUNRU: \"No, just her. She came from the sky to destroy our fleet at Totoya.\"" ZH="云茹： “没错， 只有她才是最强大的。 当初她从天而降到托托亚岛上， 几乎全歼了我们的海军舰队。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000720 wp=A
  - `[01000722] 1.84-[TXT]32 ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro25`] EN="YUNRU: \"When they found the base, Yuri used your troops as a distraction..\"" ZH="云茹： “在他们发现了那座基地时， 尤里便借助你的部队作为诱饵来分散注意力...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000728 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000810 wp=A
  - `[01000726] 1.86-[START]Teleport to 255` (house=Change, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Action#128 (128) p1=0 p2=272 wp=JM
    - Action: Enable Trigger... (53) p1=2 p2=01000772 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000820(Next Yunru) wp=A
    - Action: Play music theme... (20) p1=8 p2=TheRescue wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000826 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001179 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001373 wp=A
  - `[01000730] 1.45b-[CHANGE]Barrel` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:61`] EN="SQUAD: \"We can make use of these barrels. We found about twenty.\"" ZH="小队成员： “我们找到了二十组油桶， 现在可以来布置 ‘油桶防线’ 了。 ”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000842 wp=A
    - Attached: Structure:CAINFLG@(306,266)
  - `[01000734] 1.63b-[BOSS] Brute Born-Virus Brute Random` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["12"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000662 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:64`] EN="YUNRU: \"A big one's coming, and it's furious!\"" ZH="云茹： “有个大家伙来了 ！ 而且它看起来很不好惹 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000907 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000736 wp=A
  - `[01000736] 1.63c-[BOSS] Brute Born-Psy Brute random` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["12"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000734 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:64`] EN="YUNRU: \"A big one's coming, and it's furious!\"" ZH="云茹： “有个大家伙来了 ！ 而且它看起来很不好惹 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000909 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000662 wp=A
  - `[01000746] 0.00-[SAVE] 84 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:71`] EN="PRISONER: \"Outsiders? I can't believe someone found us alive!\"" ZH="战俘： “是外边的人吗？ 真不相信还有人能找到我们 ！”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001897 wp=A
    - Attached: Infantry:FLAMER@(181,186), Infantry:IVAN@(179,184), Infantry:SHK@(181,184), Infantry:IVAN@(179,186)
  - `[01000748] 0.00-[SAVE]107 2 A` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000750 wp=A
    - Action: Play sound effect... (19) p1=7 p2=TeslaTroopSelect wp=A
    - Attached: Structure:CARDBK02@(124,243)
  - `[01000750] 0.00-[SAVE]107 2 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:72`] EN="PRISONER: \"You have no idea how happy we are to see you!\"" ZH="战俘： “你们不知道能再见到同志们亲切的面孔是多么开心的事 ！”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Attached: Infantry:FLAMER@(123,244), Infantry:SHK@(123,243)
  - `[01000752] 0.00-[SAVE]107 1 A ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000754 wp=A
    - Action: Play sound effect... (19) p1=7 p2=TeslaTroopSelect wp=A
    - Attached: Structure:CARDBK02@(124,239)
  - `[01000754] 0.00-[SAVE]107 1 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:73`] EN="PRISONER: \"They're doing terrifiying things to the captives here..\"" ZH="战俘： “他们对这里所有的战俘都做了很可怕的实验...”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Attached: Infantry:FLAMER@(123,238), Infantry:SHK@(123,239)
  - `[01000756] 0.00-[SAVE]115 A` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000758 wp=A
    - Action: Play sound effect... (19) p1=7 p2=EradicatorSelect wp=A
    - Attached: Structure:CARDBK01@(150,208), Structure:CARDBK03@(150,205)
  - `[01000758] 0.00-[SAVE]115 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:74`] EN="PRISONER: \"If you came a little bit later, we'd be dead meat.\"" ZH="战俘： “你们来的要是再晚点， 我们应该就变成肉酱了。”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Attached: Infantry:DESOR@(150,207), Infantry:DESOR@(150,206)
  - `[01000760] 0.00-[SAVE]117 1 A ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000762 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PyroMove wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:78`] EN="PRISONER: \"Please help! We don't want to stay here any longer!\"" ZH="战俘： “帮帮我们吧 ！ 我们不想在这里多呆哪怕一秒了 ！”" wp=A
    - Attached: Structure:CARDBK02@(125,191), Structure:CARDBK02@(125,192)
  - `[01000762] 0.00-[SAVE]117 1 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:SHK@(124,190), Infantry:FLAMER@(124,191)
  - `[01000764] 0.00-[SAVE]117 2 A ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000766 wp=A
    - Action: Play sound effect... (19) p1=7 p2=TeslaTroopSelect wp=A
    - Attached: Structure:CARDBK04@(131,191), Structure:CARDBK04@(131,192)
  - `[01000766] 0.00-[SAVE]117 2 B  ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:75`] EN="PRISONER: \"Many of our comrades were sent into that machine..\"" ZH="战俘： “好多同志们都被送进了那个搅拌机一样的机器里...”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Attached: Infantry:SHK@(133,190), Infantry:FLAMER@(133,191)
  - `[01000768] 0.75b-[WARNING]Shadow Tank` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:76`] EN="SQUAD: \"What was that? It appeared out of nowhere! A stealth tank!\"" ZH="小队成员： “那是什么鬼？ 隐形坦克吗？ 它刚才凭空就冒出来了 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: Unit:SHADOW@(126,208), Unit:SHADOW@(172,229)
  - `[01000770] 0.00-[MAGNET]FIRST 256` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:77`] EN="YUNRU: \"There's unusual magnetic activity here.. it comes from these nodes.\"" ZH="云茹： “这里的磁场活动似乎有些不同寻常... 它的源头好像是这些节点。”" wp=IW
    - Action: Action#131 (131) p1=9 p2=CATOTE01 wp=120
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
  - `[01000772] 1.87-[INTRO]Move View` (house=Change, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Action#112 (112) p1=0 p2=272 wp=JM
    - Action: Set Ambient Light... (73) p1=0 p2=85 wp=A
    - Action: Set Ambient Step... (71) p1=0 p2=1010000000 wp=A
    - Action: Set Ambient Rate... (72) p1=0 p2=0200000000 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=255 wp=A
    - Action: All Change House... (36) p1=0 p2=9 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=269 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=274 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=275 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:80`] EN="SQUAD: \"Doctor, the tunnels on this side are guarded by the Scorpion Cell!\"" ZH="小队成员： “博士， 隧道这一侧的入口是由天蝎组织的部队把守的 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000830 wp=A
  - `[01000818] 0.57a-[FIX]Everyone will Live` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:36`] EN="YUNRU: \"We should save the prisoners. They'll help us get out of here.\"" ZH="云茹： “我们应该把这里的战俘都救出来。 他们会帮助我们一起逃离这里的。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001386 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001388 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002215 wp=A
  - `[01000828] 1.88a-[SET]Tech Building to rebels` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Change House... (14) p1=0 p2=25 wp=A
    - Attached: Structure:CAMACH@(188,35), Structure:CASAM@(212,23), Structure:CACANN@(227,92), Structure:CACANN@(222,55), Structure:CASSAM@(205,51), Structure:CAART@(224,45), Structure:CAART@(183,62), Structure:CAHMG@(201,55), Structure:CAOILD@(179,38), Structure:CACANN@(210,71), Structure:CASSAM@(190,31), Structure:CASSAM@(179,64)
  - `[01000830] 1.89-[INTRO]RU VS Rebels` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Move camera to waypoint... (48) p1=0 p2=4 wp=JV
    - Action: Text Trigger... (11) CSF[`mission:fzero:79`] EN="YUNRU: \"The Soviets! They've engaged these forces in battle. I knew it.\"" ZH="云茹： “是苏联人 ！ 我就知道他们肯定会加入这场战斗中的。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000832 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000836 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=281 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001579(Defend Mark) wp=JK
  - `[01000842] 1.45c-[CHANGE]Heal` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:90`] EN="YUNRU: \"I've found unusual equipment in this Lab too. We can use it.\"" ZH="云茹： “我在这个实验室里还找到了一些奇特的装备， 我们可以为己所用。”" wp=A
    - Attached: Structure:CASKFGL@(308,266)
  - `[01000844] 0.00-[SAVE]289 1 A  ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000846 wp=A
    - Action: Play sound effect... (19) p1=7 p2=TeslaTroopSelect wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:91`] EN="TESLA TROOPER: \"We're saved!\"" ZH="磁暴步兵： “我们得救了 ！”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=11 wp=KI
    - Attached: Structure:CARDBK03@(101,152), Structure:CARDBK03@(102,152)
  - `[01000846] 0.00-[SAVE]289 1 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:FLAMER@(99,153), Infantry:FLAMER@(103,153), Infantry:SHK@(101,153)
  - `[01000848] 0.00-[SAVE]289 2 A  ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000850 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PyroAttackCommand wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:92`] EN="PYRO: \"It's time to fight back!\"" ZH="喷火工兵： “以牙还牙的时候到了 ！”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=KH
    - Attached: Structure:CARDBK01@(102,144), Structure:CARDBK01@(101,144)
  - `[01000850] 0.00-[SAVE]289 2 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:FLAMER@(103,143), Infantry:FLAMER@(99,143), Infantry:DESOR@(101,142)
  - `[01000852] 0.00-[SAVE]290 1 A ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000854 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PyroAttackCommand wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:93`] EN="PYRO: \"RAMPAAAGE!\"" ZH="喷火工兵： “暴 - 走 - 时 - 刻 ！”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=10 wp=KF
    - Attached: Structure:CARDBK03@(145,152), Structure:CARDBK03@(146,152)
  - `[01000854] 0.00-[SAVE]290 1 B  ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:FLAMER@(144,153), Infantry:FLAMER@(148,153), Infantry:SHK@(146,153)
  - `[01000856] 0.00-[SAVE]290 2 A ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01000858 wp=A
    - Action: Play sound effect... (19) p1=7 p2=DesolatorDeployCommand wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:94`] EN="ERADICATOR: \"Let's end this!\"" ZH="辐射根除者： “了结这一切吧 ！”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=11 wp=KG
    - Attached: Structure:CARDBK01@(145,144), Structure:CARDBK01@(146,144)
  - `[01000858] 0.00-[SAVE]290 2 B  ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:SHK@(148,142), Infantry:SHK@(143,142), Infantry:DESOR@(146,142)
  - `[01000868] 1.17a-[SET]Barrier` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:97`] EN="YUNRU: \"Look out! These troops are protected by some energy aura!\"" ZH="云茹： “快看 ！ 那些敌军士兵身上似乎有一种能量护盾 ！”" wp=A
    - Action: Reinforcement (Team)... (7) Team=01000870(KineticBarrierBuff) wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
  - `[01000885] 0.00-[SET]Kill All Virus-Easy` (house=UnitedStates, disabled=false)
    - Event: Any Event (8) params=["0"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Infantry:YURI@(150,199), Infantry:CIV3@(112,209), Infantry:CIV2@(109,204), Infantry:CIVX7@(111,203), Infantry:CIV3@(108,209), Infantry:CIV3@(114,203), Infantry:YDOG@(76,167), Infantry:YURI@(148,241), Infantry:YURI@(122,158), Infantry:YURI@(121,158), Infantry:YURI@(124,158), Infantry:YURI@(125,158), Infantry:YURI@(124,149), Infantry:YURI@(122,149), Infantry:YURI@(150,214), Infantry:YURI@(76,221), Infantry:YURI@(76,192), Infantry:YURI@(71,164), Infantry:YDOG@(98,182), Infantry:YDOG@(135,154), Infantry:YDOG@(135,153), Infantry:YDOG@(111,153), Infantry:YDOG@(111,154), Infantry:YURI@(144,241), Infantry:BRUTE@(85,246), Infantry:BRUTE@(87,248), Infantry:VIRUS@(142,186), Infantry:VIRUS@(76,205), Infantry:YURI@(71,247), Infantry:YURI@(242,186), Infantry:DUNE@(74,225), Infantry:DUNE@(78,225), Infantry:DUNE@(74,229), Infantry:DUNE@(78,229), Infantry:DUNE@(74,184), Infantry:DUNE@(78,184), Infantry:DUNE@(78,188), Infantry:DUNE@(74,188), Infantry:YURI@(123,173), Infantry:DUNE@(113,156), Infantry:DUNE@(133,156), Infantry:DUNE@(113,149), Infantry:DUNE@(133,149), Infantry:DUNE@(119,142), Infantry:DUNE@(127,142), Infantry:DUNE@(111,223), Infantry:DUNE@(111,225), Infantry:VIRUS@(146,238), Infantry:VIRUS@(146,244), Infantry:VIRUS@(102,241), Infantry:VIRUS@(109,241), Infantry:VIRUS@(102,251), Infantry:VIRUS@(109,251), Unit:STING@(126,245), Unit:STING@(126,237), Unit:YTNK@(184,174), Unit:STING@(174,242), Unit:STING@(116,139), Unit:STING@(130,139), Unit:STING@(107,224), Unit:STING@(121,173), Unit:STING@(125,173), Unit:STING@(189,202), Unit:CAOS@(115,160), Unit:CAOS@(131,160), Unit:STING@(112,141), Unit:STING@(134,141), Unit:CAOS@(83,203), Unit:CAOS@(83,210), Unit:CAOS@(91,203), Unit:CAOS@(91,210)
  - `[01000903] 1.63a2-[BOSS]Red Brute Driller` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["12"]
    - Action: Reinforcement (Team)... (7) Team=01000899(Drillr + Gene Boss 220) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000671 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000664 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001862 wp=A
  - `[01000905] 1.66a-[BOSS]Driller Back` (house=PsiCorps, disabled=false)
    - Event: Local is set... (36) params=["32"]
    - Action: Create Team... (4) Team=01000902(Drillr Boss Back 220) wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:99`] EN="YUNRU: \"They've unleashed a test specimen from behind the Lab!\"" ZH="云茹： “他们在实验室后方释放了某种实验样本 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
  - `[01000923] 1.52a1-[CLONEVATS]187-KAOS2` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["30"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000922(KAOS HUNT 2) wp=GF
  - `[01000925] 1.52c1-[CLONEVATS]227 -KAOS2` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["30"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000922(KAOS HUNT 2) wp=HT
  - `[01000927] 1.52b1-[CLONEVATS]226-KAOS2` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["30"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000922(KAOS HUNT 2) wp=HS
  - `[01000929] 1.52d1-[CLONEVATS]228-KAOS2` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["30"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000922(KAOS HUNT 2) wp=HU
  - `[01000945] -[Special]Room-Mind Hint` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m01`] EN="YUNRU: \"We must try opening the gates here to enter other rooms.\"" ZH="云茹： “我们必须设法打开这些闸门以进入其他房间。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=316 wp=A
    - Attached: CellTag:174182@(182,174), CellTag:175182@(182,175), CellTag:176182@(182,176), CellTag:177182@(182,177), CellTag:178182@(182,178)
  - `[01000947] -[Special]Room-Mind Power Plant L` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=34 wp=A
    - Attached: Structure:GAPOWR@(174,141)
  - `[01000949] -[Special]Room-Mind Power Plant R` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Local Set... (56) p1=0 p2=35 wp=A
    - Attached: Structure:GAPOWR@(200,141)
  - `[01000951] -[Special]Room-Mind Gate Open` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["34"]
    - Event: Local is set... (36) params=["35"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m06`] EN="SQUAD: \"The Bio Reactors on the sides were powering the smaller gate.\"" ZH="小队成员： “这边的生化反应室似乎是那个小型闸门的电源。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000945 wp=A
    - Attached: Structure:YAGATE_B@(181,175)
  - `[01000953] -[Special]Room-Mind Find` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=315 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=312 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=317 wp=A
    - Action: Create Team... (4) Team=01000944(YURI QUESTION) wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=4 wp=LB
    - Action: Enable Trigger... (53) p1=2 p2=01000955 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000959 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=11 wp=LG
    - Action: Text Trigger... (11) CSF[`mission:fzero:m02`] EN="ENEMY SOLDIER: \"What the.. How did these troops get in here?\"" ZH="敌军士兵： “怎么回事？ 这些敌军部队是怎么潜入进来的？”" wp=A
    - Attached: CellTag:174165@(165,174), CellTag:174166@(166,174), CellTag:175165@(165,175), CellTag:175166@(166,175), CellTag:176165@(165,176), CellTag:176166@(166,176), CellTag:177165@(165,177), CellTag:177166@(166,177), CellTag:178165@(165,178), CellTag:178166@(166,178)
  - `[01000955] -[Special]Room-Mind Engineer Escape` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Create Team... (4) Team=01000937(YENGINEER ESCAPE 312) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000957 wp=A
  - `[01000957] -[Special]Room-Mind Driler Escape` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Create Team... (4) Team=01000938(Driler Back 312) wp=A
  - `[01000959] -[Special]Room-Mind Find 2` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m03`] EN="ENEMY SOLDIER: \"Just in time! We need more subjects for tests!\"" ZH="敌军士兵： “来得正好， 我们正愁没有足够的实验对象进行测试呢 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Create Team... (4) Team=01000939(MIND Stare) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000961 wp=A
  - `[01000961] -[Special]Room-Mind Online` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000963 wp=A
    - Action: Play sound effect... (19) p1=7 p2=PowerOn wp=A
    - Attached: Structure:CAIRFGL@(304,268)
  - `[01000963] -[Special]Room-Mind Online 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Create Team... (4) Team=01000941(MIND HUNT) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000965 wp=A
  - `[01000965] -[Special]Room-Mind WTF this` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m04`] EN="SQUAD: \"A giant brain on treads! Now I've seen everything!\"" ZH="小队成员： “安装在车上的巨型大脑？ 今天我可真是开了眼了。”" wp=A
  - `[01000967] -[Special]Room-Mind Lost` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m05`] EN="YUNRU: \"A multiple mind control machine.. It's just getting worse.\"" ZH="云茹： “一个可以进行多重心灵控制的武器... 这可真是越来越糟了。”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=LD
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=11 wp=RC
    - Attached: Unit:MIND@(148,168)
  - `[01000971] -[Special]Room-Disk Enter` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:s01`] EN="SQUAD: \"Is that.. a UFO?\"" ZH="小队成员： “那是什么... 飞碟吗？！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=319 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=321 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000976 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=LM
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=10 wp=LN
    - Attached: CellTag:253165@(165,253), CellTag:253166@(166,253), CellTag:254165@(165,254), CellTag:254166@(166,254), CellTag:255165@(165,255), CellTag:255166@(166,255), CellTag:256165@(165,256), CellTag:256166@(166,256), CellTag:257165@(165,257), CellTag:257166@(166,257), CellTag:258165@(165,258), CellTag:258166@(166,258), CellTag:259165@(165,259), CellTag:259166@(166,259), CellTag:260165@(165,260), CellTag:260166@(166,260), CellTag:261165@(165,261), CellTag:261166@(166,261), CellTag:262165@(165,262), CellTag:262166@(166,262), CellTag:263165@(165,263), CellTag:263166@(166,263), CellTag:264165@(165,264), CellTag:264166@(166,264), CellTag:265165@(165,265), CellTag:265166@(166,265), CellTag:266165@(165,266), CellTag:266166@(166,266), CellTag:267165@(165,267), CellTag:267166@(166,267), CellTag:268165@(165,268), CellTag:268166@(166,268), CellTag:269165@(165,269), CellTag:269166@(166,269), CellTag:270165@(165,270), CellTag:270166@(166,270), CellTag:271165@(165,271), CellTag:271166@(166,271), CellTag:272165@(165,272), CellTag:272166@(166,272)
  - `[01000976] -[Special]Room-Disk Take Off 1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000978 wp=A
    - Attached: Structure:CACUFGL@(306,268)
  - `[01000978] -[Special]Room-Disk Take Off 2` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Create Team... (4) Team=01000975(Disk 319-320) wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:s02`] EN="SQUAD: \"The UFO took flight!\"" ZH="小队成员： “那架飞碟起飞了 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000980 wp=A
  - `[01000980] -[Special]Room-Disk Down` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000982 wp=A
    - Attached: Unit:DISK@(155,260)
  - `[01000982] -[Special]Room-Disk Hint` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:s04`] EN="SQUAD: \"Is that it? Even our Gyrocopters fly better.\"" ZH="小队成员： “就这？ 咱家那些旋翼飞行兵飞的可比这玩意儿强多了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000984 wp=A
  - `[01000984] -[Special]Room-Disk Hint 2` (house=UnitedStates, disabled=true)
    - Event: Discovered by player (4) params=["3"]
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:s03`] EN="YUNRU: \"Who designed this? So bizarre.\"" ZH="云茹： “谁设计的这种东西？ 真是诡异...”" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=322 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=323 wp=A
    - Attached: Aircraft:BLIGHT@(149,265), Aircraft:BLIGHT@(149,260), Aircraft:BLIGHT@(149,268), Aircraft:BLIGHT@(149,257)
  - `[01000989] 1.93-[INTRO]Give Radar ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000991 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001032 wp=A
    - Action: Play sound effect... (19) p1=7 p2=SpyUplinkOn wp=A
    - Action: Play sound effect... (19) p1=7 p2=RadarOn wp=A
    - Attached: Structure:CADOME@(260,66)
  - `[01000991] 1.94-[INTRO]Allies Base 1` (house=Guild3, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Action#112 (112) p1=0 p2=326 wp=LO
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:t01`] EN="SQUAD: \"General Wu has organized a rendezvous point.\"" ZH="小队成员： “武将军已经布置好了会合点。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000993 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=MT
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=14 wp=MU
    - Action: Create Team... (4) Team=01002026(LB Patrol 648-649) wp=A
  - `[01001005] 0.00-[HINT]Terranova Warning` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:35a`] EN="YUNRU: \"Avoid these mines. The gas inside mutates humans.\"" ZH="云茹： “当心那些地雷， 里面的气体可以将人类变异成怪物。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Attached: Structure:YAVNMM@(191,157), Structure:YAVNMM@(94,218), Structure:YAVNMM@(102,217), Structure:YAVNMM@(94,195), Structure:YAVNMM@(185,160), Structure:YAVNMM@(200,159), Structure:YAVNMM@(180,154)
  - `[01001016] 1.94d-[VIEW]Soviet Base 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:t04`] EN="SQUAD: \"Afterwards we'll destroy the bridges to prevent pursuit.\"" ZH="小队成员： “之后我们会把桥炸掉， 以阻止敌人的追捕。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000995 wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=4 wp=MX
    - Action: Reveal around waypoint... (17) p1=0 p2=361 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=430 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=431 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=432 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001096 wp=A
  - `[01001020] 1.99-[INTRO]Tunnerl Explodes 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:84`] EN="SQUAD: \"They blew up the tunnel up! They're trying to keep this a secret!\"" ZH="小队成员： “他们把隧道炸毁了 ！ 他们一定是不想让其他人发现地下的秘密 ！”" wp=LQ
    - Action: Enable Trigger... (53) p1=2 p2=01001022 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001031(RU PARA 341) wp=ME
  - `[01001039] -[AI]Rebels Start` (house=Rebels, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Production Begins (3) p1=0 p2=25 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=25 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=25 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=OB
    - Action: Enable Trigger... (53) p1=2 p2=01001219 wp=A
  - `[01001041] -[AI]Ru Start` (house=USSR, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Production Begins (3) p1=0 p2=3 wp=A
    - Action: Autocreate Begins (13) p1=0 p2=3 wp=A
    - Action: Nuke Strike At... (74) p1=0 p2=3 wp=A
    - Action: Action#137 (137) p1=0 p2=0 wp=MK
    - Action: Enable Trigger... (53) p1=2 p2=01001046 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001446 wp=A
  - `[01001048] 1.88b-[SET]Tech Defense to LB` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=11 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001195 wp=A
    - Attached: Structure:CASSAM@(253,70), Structure:CACANN@(273,89), Structure:CAHMG@(259,87)
  - `[01001050] 2.02-[HINT]Keep Balance 1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["25"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:t07`] EN="YUNRU: \"It's better that our enemies stay occupied with each other.\"" ZH="云茹： “让两个敌人的战斗陷入胶着是我们的最优解。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001052 wp=A
  - `[01001054] -[EGG]Lev Kravchenko Super Tank` (house=USSR, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e01`] EN="SQUAD: \"Another relic of the past. Hopefully the future is better.\"" ZH="小队成员： “又一个过去残留的遗产。 希望我们的未来或许会更好。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=12 wp=MP
    - Action: Create Radar Event... (55) p1=0 p2=353 wp=B
    - Attached: Unit:MAMU@(345,241)
  - `[01001056] 2.03-[ENTER]OB5 FINISH` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Destroy Trigger... (12) p1=2 p2=01001003 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000997 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001058 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
    - Attached: CellTag:73252@(252,73), CellTag:74252@(252,74), CellTag:74253@(253,74), CellTag:75252@(252,75), CellTag:75253@(253,75), CellTag:76252@(252,76), CellTag:76253@(253,76), CellTag:77252@(252,77), CellTag:77253@(253,77), CellTag:78252@(252,78), CellTag:79252@(252,79), CellTag:91267@(267,91), CellTag:91268@(268,91), CellTag:91269@(269,91), CellTag:91270@(270,91), CellTag:92267@(267,92), CellTag:92268@(268,92), CellTag:92269@(269,92), CellTag:92270@(270,92)
  - `[01001068] 2.07-[ENTER]Yunru Enter CAHBUNKER` (house=Yunru2, disabled=true)
    - Event: Entered by... (1) params=["22"]
    - Action: Create Team... (4) Team=01001061(YUNRU ENTER BUNKER) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001064 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001066 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001072 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001179 wp=A
    - Attached: CellTag:72260@(260,72), CellTag:72261@(261,72), CellTag:72262@(262,72), CellTag:72263@(263,72), CellTag:72264@(264,72), CellTag:72265@(265,72), CellTag:72266@(266,72), CellTag:73260@(260,73), CellTag:73261@(261,73), CellTag:73262@(262,73), CellTag:73263@(263,73), CellTag:73264@(264,73), CellTag:73265@(265,73), CellTag:73266@(266,73), CellTag:74260@(260,74), CellTag:74261@(261,74), CellTag:74265@(265,74), CellTag:74266@(266,74), CellTag:75260@(260,75), CellTag:75261@(261,75), CellTag:75265@(265,75), CellTag:75266@(266,75), CellTag:76260@(260,76), CellTag:76261@(261,76), CellTag:76265@(265,76), CellTag:76266@(266,76), CellTag:77260@(260,77), CellTag:77261@(261,77), CellTag:77262@(262,77), CellTag:77263@(263,77), CellTag:77264@(264,77), CellTag:77265@(265,77), CellTag:77266@(266,77), CellTag:78260@(260,78), CellTag:78261@(261,78), CellTag:78262@(262,78), CellTag:78263@(263,78), CellTag:78264@(264,78), CellTag:78265@(265,78), CellTag:78266@(266,78)
  - `[01001072] 2.08-[INTRO]New Armored Yunru` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["16"]
    - Action: Reinforcement (Team)... (7) Team=01001070(Armored Yunru) wp=A
    - Action: Play sound effect... (19) p1=7 p2=YunruMove wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:t11`] EN="YUNRU: \"Okay, my weapons are ready now.\"" ZH="云茹： “好了， 我的武器设备已经就绪了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001074 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001185 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001187 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001419 wp=A
  - `[01001074] 2.09-[INTRO]TXT 20` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:t12`] EN="YUNRU: \"Looks like the hard part is still ahead.\"" ZH="云茹： “行百里者半九十， 前方还有更大的威胁在等着我们。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001076 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001579(Defend Mark) wp=MU
  - `[01001080] 2.12-[OB6]` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Play speech... (21) p1=6 p2=EVA_NewMissionObjective wp=A
    - Action: Play sound effect... (19) p1=7 p2=Objective wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=LP
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj6`] EN="Objective 6: Escort Yunru to the evacuation point." ZH="任务目标六： 护送云茹抵达撤离点" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001082 wp=A
  - `[01001082] 2.13-[OB6] Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["400"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:obj6`] EN="Objective 6: Escort Yunru to the evacuation point." ZH="任务目标六： 护送云茹抵达撤离点" wp=A
    - Action: Create Radar Event... (55) p1=0 p2=2 wp=LP
  - `[01001086] 2.15-[ENTER]YUNRU Get in Last Place` (house=Yunru2, disabled=false)
    - Event: Entered by... (1) params=["22"]
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001032 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001046 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001127 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:t17`] EN="SQUAD: \"Good work, everyone. Yunru has safely crossed the bridge.\"" ZH="小队成员： “干得漂亮同志们， 云茹博士已经顺利过桥了。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001096 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ObjectiveComplete wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001082 wp=A
    - Action: Create Team... (4) Team=01001395(YUNRU LAST) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001424 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001350 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001437 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001003 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001911 wp=A
    - Action: Text Trigger... (11) CSF[`MISSION:OBJC`] EN="Objective complete." ZH="目标完成" wp=A
    - Attached: CellTag:195389@(389,195), CellTag:196389@(389,196), CellTag:197389@(389,197), CellTag:198389@(389,198), CellTag:199389@(389,199)
  - `[01001088] 2.02b-[FIX]Medical Help` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:83`] EN="YUNRU: \"These drugs from Yuri's Lab will help us get through. 10 shots.\"" ZH="云茹： “我在尤里的实验室里找到了这些药剂， 总共十剂， 这些应该可以帮我们。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001424 wp=A
    - Attached: Structure:CAFNFLG@(304,266)
  - `[01001123] 2.18-[COMING]Soviet Elite Troops First` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01001117(RU Elite 346) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001119(RU Elite 371) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001120(RU Elite 373) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001121(RU Elite Para) wp=A
    - Action: Play sound effect... (19) p1=7 p2=AirRaidSiren wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:t18`] EN="SQUAD: \"That's a lot of Soviet tanks! Blow the bridge, now!\"" ZH="小队成员： “老毛子这是把家底儿都拿出来了吧 ！ 快， 把桥炸掉 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001125 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=590 wp=A
  - `[01001127] 2.26-[FINISH]` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: All Change House... (36) p1=0 p2=1 wp=A
    - Action: Lock input (46) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001189 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BattleControlOffline wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001907 wp=A
  - `[01001137] 2.30-[INTRO]Last Chat 1` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro27`] EN="YUNRU: \"Not long after I was contacted by Malver. He had.. some questions.\"" ZH="云茹： “在这之后不久， 马尔翁联系了我。 他有一些... 疑问， 要问我。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001139 wp=A
  - `[01001139] 2.31-[INTRO]Last Chat 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro28`] EN="YUNRU: \"The Cell was used as bait to lure the Soviets away from Yuri's facilities.\"" ZH="云茹： “天蝎组织的部队就是被用来引开苏联的诱饵， 这样他们就不会发现尤里的设施。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001141 wp=A
  - `[01001141] 2.32-[INTRO]Last Chat 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro29`] EN="YUNRU: \"Back then they had no idea their men were being used for experiments.\"" ZH="云茹： “那时的他们肯定也没想到自己的兄弟和战友会被尤里当作实验对象吧...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001143 wp=A
  - `[01001143] 2.33-[INTRO]Last Chat 4` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro30`] EN="RASHIDI: \"Malver had doubts. He told me to withhold giving the bomb back to Yuri.\"" ZH="拉什迪： “马尔翁一直有他的疑虑， 他告诉过我不要把MIDAS弹头交给尤里。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001145 wp=A
  - `[01001145] 2.34-[INTRO]Last Chat 5` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro31`] EN="YUNRU: \"When I reported what I've seen to PRC Leadership, they started scheming.\"" ZH="云茹： “当我后来把我的所见所闻上报给了我们的领导人之后， 他们便开始准备新的计划。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001147 wp=A
  - `[01001147] 2.35-[INTRO]Last Chat 6` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro32`] EN="YUNRU: \"To them Yuri's betrayal was just an opportunity for revenge on the Russians.\"" ZH="云茹： “对中国来说， 尤里的背叛也正好是一个向苏俄复仇的大好机会。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001149 wp=A
  - `[01001149] 2.36-[INTRO]Last Chat 7` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro33`] EN="YUNRU: \"They had us work on new cybernetic weapons, rather than focus on Yuri.\"" ZH="云茹： “相比专注于尤里的威胁， 他们更希望我们能制造出全新的半机械武器。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001151 wp=A
  - `[01001151] 2.37-[INTRO]Last Chat 8` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro34`] EN="YUNRU: \"Wu might have saved me, but he sold me out when the Soviets arrived.\"" ZH="云茹： “武将军的确救了我一命， 但苏联进攻上海的时候， 也正是他把我出卖了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001153 wp=A
  - `[01001155] 2.39-[INTRO]Last Chat 10` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro36`] EN="YUNRU: \"We were trying to reverse engineer it, but we've failed completely..\"" ZH="云茹： “我们原本试过对MIDAS弹头进行逆向工程， 但最后无一例外全部失败了...”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001157 wp=A
  - `[01001159] 2.41-[INTRO]Last Chat 12` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro38`] EN="YUNRU: \"By the time the Soviets reached the Mainframe they were gone.\"" ZH="云茹： “苏联打到中枢计算机附近那会， 我们的部队已经十不存一了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001161 wp=A
  - `[01001171] 2.48-[INTRO]Last Chat 19` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro44`] EN="TANYA: \"The General is right. We're playing the long game.\"" ZH="谭雅： “将军说得对， 我们现在要打的可是一场漫长的持久战。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001173 wp=A
  - `[01001173] 2.49-[INTRO]Last Chat 20` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:intro45`] EN="YUNRU: \"Yes.. Let us begin then. Thank you.\"" ZH="云茹： “谢谢你们， 那就让我们全力以赴吧。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001175 wp=A
    - Action: Set Ambient Step... (71) p1=0 p2=1010000000 wp=A
    - Action: Set Ambient Rate... (72) p1=0 p2=0200000000 wp=A
    - Action: Set Ambient Light... (73) p1=0 p2=0 wp=A
  - `[01001177] -[LOST]Yunru Unarmored In Stage 1` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:fail02`] EN="Yunru has fallen - MISSION FAILED" ZH="云茹牺牲了 - 任务失败" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001183 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
  - `[01001179] -[LOST]Yunru Unarmored In Stage 2` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:fail02`] EN="Yunru has fallen - MISSION FAILED" ZH="云茹牺牲了 - 任务失败" wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001183 wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
  - `[01001181] -[LOST]NO LAB` (house=UnitedStates, disabled=false)
    - Event: Tech type does not exist (61) params=["0","YAULAB"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:fail03`] EN="The Lab has been destroyed - MISSION FAILED" ZH="实验室被摧毁了 - 任务失败" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001183 wp=A
    - Action: Lock input (46) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=222 wp=HO
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalStructureLost wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
  - `[01001185] -[LOST]NO CAHBNK` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["YAULAB"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:fail04`] EN="The Helibunker has been destroyed - MISSION FAILED" ZH="直升机碉堡被摧毁了 - 任务失败" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001183 wp=A
    - Action: Lock input (46) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=355 wp=MR
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalStructureLost wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
    - Attached: Structure:CAHBNK@(262,74)
  - `[01001187] -[LOST]Yunru armored In Stage 2` (house=UnitedStates, disabled=true)
    - Event: Tech type does not exist (61) params=["0","YUNRU1"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:fail02`] EN="Yunru has fallen - MISSION FAILED" ZH="云茹牺牲了 - 任务失败" wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_CriticalUnitLost wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001183 wp=A
    - Action: Play music theme... (20) p1=8 p2=Nothing wp=A
  - `[01001195] 1.88c-[SET]Tech Building To Ru` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Change House... (14) p1=0 p2=3 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001211 wp=A
    - Attached: Structure:CAMISL@(340,175), Structure:CAEXPS@(293,121), Structure:CAOILD@(301,112), Structure:CASAM@(309,153), Structure:CAHMCH@(355,219), Structure:NATECHR@(348,191), Structure:CAART@(278,140), Structure:CAART@(273,161), Structure:CATUR@(298,194)
  - `[01001225] 2.51----------------Easter Egg-------------------` (house=UnitedStates, disabled=true)
  - `[01001227] 2.52-[SET]Special Engineer` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["200"]
    - Action: Reinforcement (Team)... (7) Team=01001224(Egg YENGINEER) wp=A
  - `[01001233] 2.55-[CLUE3] ` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e05`] EN="SQUAD: \"Another piece of paper. It says: I SAW A UFO FROM MY TENT.\"" ZH="小队成员： “又一张纸条， 上面写着 ‘我从营帐里看到了飞碟’。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001235 wp=A
    - Attached: Structure:CATIKI07@(143,177)
  - `[01001235] 2.56-[CLUE4] ` (house=UnitedStates, disabled=true)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e06`] EN="SQUAD: \"One more piece of paper. It says: I GOT ON TOP OF A POLE.\"" ZH="小队成员： “还有一张纸条， 上面写着 ‘我爬上了一根柱状的图腾’。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001237 wp=A
    - Attached: Structure:CACTNT@(141,271)
  - `[01001237] 2.57-[CLUE5]  ` (house=UnitedStates, disabled=true)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e04`] EN="???: \"You're here. The cage wasn't comfortable enough?\"" ZH="？？？： “你来了。 看来监狱里并不舒服， 是吧？”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001239 wp=A
    - Attached: Structure:CATOTE02@(45,202), Structure:CATOTE02@(45,212)
  - `[01001239] 2.58-[ELEVATOR]1 398&399` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OI
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OJ
    - Action: Reveal around waypoint... (17) p1=0 p2=399 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=398 wp=A
    - Action: Play music theme... (20) p1=8 p2=Volkloop wp=A
  - `[01001251] 2.63-[ELEVATOR]2 402` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OM
  - `[01001253] 2.64-[ELEVATOR]3 403` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=ON
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:300134@(134,300), CellTag:300135@(135,300), CellTag:301134@(134,301), CellTag:301135@(135,301), CellTag:302134@(134,302), CellTag:303134@(134,303), CellTag:303135@(135,303)
  - `[01001255] 2.65-[ELEVATOR]4 404` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OO
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:292137@(137,292), CellTag:292138@(138,292), CellTag:293137@(137,293), CellTag:293138@(138,293)
  - `[01001257] 2.66-[ELEVATOR]5 405` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OP
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:300145@(145,300), CellTag:300146@(146,300), CellTag:301145@(145,301), CellTag:301146@(146,301)
  - `[01001259] 2.67-[ELEVATOR]6 406` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OQ
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:287145@(145,287), CellTag:287146@(146,287), CellTag:288145@(145,288), CellTag:288146@(146,288)
  - `[01001261] 2.68-[ELEVATOR]7 407` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OR
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:291155@(155,291), CellTag:291156@(156,291), CellTag:292155@(155,292), CellTag:292156@(156,292)
  - `[01001263] 2.69-[ELEVATOR]8 408` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OS
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:283163@(163,283), CellTag:283164@(164,283), CellTag:284163@(163,284), CellTag:284164@(164,284)
  - `[01001265] 2.70-[ELEVATOR]9 409` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OT
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:260186@(186,260), CellTag:260187@(187,260), CellTag:261186@(186,261), CellTag:261187@(187,261)
  - `[01001267] 2.71-[ELEVATOR]10 410` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OU
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:241191@(191,241), CellTag:241192@(192,241), CellTag:242191@(191,242), CellTag:242192@(192,242)
  - `[01001269] 2.72-[ELEVATOR]Destroy` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Action#120 (120) p1=0 p2=9 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=411 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:e10`] EN="YUNRU: \"A pyramid..? What does this mean?\"" ZH="云茹： “一座金字塔？ 这是什么意思？”" wp=A
    - Action: Action#131 (131) p1=9 p2=CAEGYP02 wp=60
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001271 wp=A
    - Attached: CellTag:219212@(212,219), CellTag:219213@(213,219), CellTag:219214@(214,219), CellTag:220210@(210,220), CellTag:220211@(211,220), CellTag:220212@(212,220), CellTag:220214@(214,220), CellTag:221210@(210,221), CellTag:221211@(211,221), CellTag:221212@(212,221), CellTag:221213@(213,221), CellTag:221214@(214,221), CellTag:222212@(212,222), CellTag:222213@(213,222), CellTag:222214@(214,222)
  - `[01001271] 2.73-[CHANGE]CARGYP` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["5"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001271 wp=A
    - Attached: Structure:CASING@(205,219)
  - `[01001273] 2.74-[ELEVATOR]11 412` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OW
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:e11`] EN="???: \"You still cannot see the simplest of things.\"" ZH="？？？： “你还是没能看破那最简单的一点。”" wp=A
  - `[01001275] 2.75-[ELEVATOR]12 413` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OX
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:204206@(206,204), CellTag:204207@(207,204), CellTag:205206@(206,205), CellTag:205207@(207,205)
  - `[01001277] 2.76-[ELEVATOR]13 414` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OY
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:213228@(228,213), CellTag:213229@(229,213), CellTag:214228@(228,214), CellTag:214229@(229,214)
  - `[01001279] 2.77-[ELEVATOR]14 415` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OZ
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:186254@(254,186), CellTag:186255@(255,186), CellTag:187254@(254,187), CellTag:187255@(255,187)
  - `[01001281] 2.78-[ELEVATOR]15 416` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=PA
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:152226@(226,152), CellTag:152227@(227,152), CellTag:153226@(226,153), CellTag:153227@(227,153)
  - `[01001283] 2.79-[ELEVATOR]16 417` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=PB
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:131200@(200,131), CellTag:131201@(201,131), CellTag:132200@(200,132), CellTag:132201@(201,132)
  - `[01001298] 2.84-[CHOOSE]Go Straight` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001300 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001304 wp=A
    - Attached: Structure:CAGRNL@(174,117)
  - `[01001300] 2.85-[CHOOSE]Turn Right` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001298 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001312 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001314 wp=A
    - Attached: Structure:CAREDL@(177,120)
  - `[01001310] 2.84d-[RANDOM]EMPA LOST` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["3"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e16`] EN="???: \"Years in the labs have made you blind.\"" ZH="？？？： “长年累月呆在实验室里， 你都无法看清真相了。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001308 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001320 wp=A
  - `[01001312] 2.85a-[RANDOM]Train Finish` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["6"]
    - Action: Reinforcement (Team)... (7) Team=01001289(STEAM-420) wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001314 wp=A
  - `[01001316] 2.85c-[INTRO]FINISH` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["37"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e18`] EN="???: \"Your home is gone. Your family is ashes.\"" ZH="？？？： “你的家园将不复存在， 你的家乡将化为尘土。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001320 wp=A
    - Attached: Unit:ROACH@(181,108)
  - `[01001320] 2.86-[ELEVATOR]421` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=PF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=PK
  - `[01001326] 2.87-[ELEVATOR]Destroy` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Action#120 (120) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:e19`] EN="YUNRU: \"Where am I?\"" ZH="云茹： “我这是在哪里？”" wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=427 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001328 wp=A
    - Attached: CellTag:101142@(142,101), CellTag:102141@(141,102), CellTag:102142@(142,102), CellTag:102143@(143,102), CellTag:102144@(144,102), CellTag:103141@(141,103), CellTag:103142@(142,103), CellTag:103143@(143,103), CellTag:103144@(144,103), CellTag:104139@(139,104), CellTag:104140@(140,104), CellTag:104141@(141,104), CellTag:104142@(142,104), CellTag:104144@(144,104), CellTag:105139@(139,105), CellTag:105140@(140,105), CellTag:105141@(141,105), CellTag:105142@(142,105), CellTag:105143@(143,105), CellTag:105144@(144,105), CellTag:106140@(140,106), CellTag:106141@(141,106), CellTag:106142@(142,106), CellTag:106143@(143,106), CellTag:106144@(144,106), CellTag:107140@(140,107), CellTag:107141@(141,107), CellTag:107142@(142,107), CellTag:107143@(143,107), CellTag:107144@(144,107), CellTag:108142@(142,108)
  - `[01001332] 2.90-[INTRO]TXT 3` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e22`] EN="YUNRU: \"I'm not dead yet! Why is my own grave here?\"" ZH="云茹： “我还没有死 ！ 为什么这里会有我的墓地 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001334 wp=A
  - `[01001338] 2.93-[INTRO]TXT 6` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e25`] EN="YUNRU: \"I'm hallucinating from all those chemicals!\"" ZH="云茹： “我肯定是受到药剂的影响产生幻觉了 ！”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001340 wp=A
  - `[01001344] 2.96-[INTRO]TXT 9` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e28`] EN="???: \"Now run. The destiny will catch up to you.\"" ZH="？？？： “跑吧， 命运终究会追上你的。”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CACOLM wp=OI
    - Action: Enable Trigger... (53) p1=2 p2=01001346 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=427 wp=A
    - Action: Action#131 (131) p1=9 p2=CAFONT wp=120
    - Attached: Structure:CAFONT@(121,104)
  - `[01001348] 2.98-[END]` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["60"]
    - Action: Action#120 (120) p1=0 p2=9 wp=A
    - Action: Local Set... (56) p1=0 p2=39 wp=A
    - Action: Action#116 (116) p1=0 p2=427 wp=PL
    - Action: Enable Trigger... (53) p1=2 p2=01002217 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002221 wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=PM
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=PN
    - Action: Enable Trigger... (53) p1=2 p2=01002178 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002180 wp=A
    - Action: Play music theme... (20) p1=8 p2=Brotherhood wp=A
  - `[01001373] -[EGG]Special` (house=UnitedStates, disabled=true)
    - Event: Local is set... (36) params=["39"]
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=10 wp=QG
  - `[01001386] 3.03-[NORMAL]Underground Base Patrol` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01001380(PATROL 109-449(normal)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001382(PATROL 234-298(normal)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001384(PATROL 450-451(normal)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001429(PATROL 472-473(normal)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001450(PATROL 480-481-482-483) wp=A
  - `[01001388] 3.04-[MENTAL]Underground Base Patrol ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01001381(PATROL 109-449(mental)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001383(PATROL 234-298(mental)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001385(PATROL 450-451(mental)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01001430(PATROL 472-473(Mental)) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001450(PATROL 480-481-482-483) wp=RQ
    - Action: Reinforcement (Team)... (7) Team=01001450(PATROL 480-481-482-483) wp=A
  - `[01001396] 2.26g-[INTRO]NEW VIEW` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Reshroud map (51) p1=0 p2=0 wp=A
    - Action: Action#112 (112) p1=0 p2=455 wp=QN
    - Action: Reveal around waypoint... (17) p1=0 p2=455 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=457 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=456 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001401 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:t24`] EN="YUNRU: \"We must part here. Thank you for saving me.\"" ZH="云茹： “感谢你们救了我， 我们必须在此分离了。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002010 wp=A
  - `[01001399] 3.05-[NORMAL]Bridge Destroy` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Apply 100 damage at... (63) p1=0 p2=462 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=463 wp=A
    - Action: Apply 100 damage at... (63) p1=0 p2=464 wp=A
  - `[01001401] 2.26i-[INTRO]Yunru Leave` (house=Chinese, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:t25`] EN="YUNRU: \"Send my regards to General Xiurong Wu.\"" ZH="云茹： “替我向武秀荣将军问好。”" wp=A
    - Action: Create Team... (4) Team=01001403(Yunru Last Real) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001129 wp=A
  - `[01001407] 3.07-[NORMAL]RU & Rebel Units Kill ` (house=RU2, disabled=false)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC01 wp=QX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02 wp=QY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC01B wp=QZ
    - Attached: Infantry:SHOCK@(276,154), Infantry:SHOCK@(276,153), Infantry:SHOCK@(276,155), Infantry:SHOCK@(279,150), Infantry:DESO@(319,178), Infantry:DESO@(319,182), Infantry:SHOCK@(280,150), Infantry:SHOCK@(281,150), Infantry:DESO@(277,154), Infantry:DESO@(280,151), Infantry:DESO@(320,146), Unit:DRON@(336,166), Unit:TTNK@(326,179), Unit:TTNK@(326,181), Unit:PLAG@(228,88), Unit:PLAG@(235,79), Unit:TTNK@(319,166), Structure:TESLA@(331,154), Structure:CAMISC02B@(332,154), Structure:CAMISC02@(331,153), Structure:NALASR@(310,164), Structure:CAMISC02B@(311,164), Structure:CAMISC01B@(309,165)
  - `[01001417] -[SET]Allied With Prisoner` (house=Guild1, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Make Ally... (37) p1=0 p2=16 wp=A
  - `[01001419] 2.09a-[SET]E.M.P Mines` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:t29`] EN="SQUAD: \"We have prepared some EMP Mines for deploy nearby.\"" ZH="小队成员： “我们手头还有一些EMP地雷， 可以把它们部署在这里。 ”" wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001437 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:t30`] EN="SQUAD: \"We can also use Irradiation on our Tesla Troopers here.\"" ZH="小队成员： “现在在户外， 我们可以为磁暴步兵施加放射性装甲了。”" wp=A
    - Attached: Structure:CADKFLG@(308,268)
  - `[01001441] 3.14-[Mental]Allowed Tesla Tank` (house=USSR, disabled=false)
    - Event: Any Event (8) params=["0"]
    - Action: Action#106 (106) p1=9 p2=TTNK wp=7
  - `[01001460] 0.00-[RM]First Hint` (house=PsiCorps, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i01`] EN="YUNRU: \"I can hack certain Control Panels to access more information.\"" ZH="云茹： “我可以黑入某些特定的控制面板来获取更多的信息。”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001470 wp=A
    - Action: Action#131 (131) p1=9 p2=CAWSTT01 wp=120
    - Action: Enable Trigger... (53) p1=2 p2=01001462 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001464 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=486 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=487 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001466 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=491 wp=A
    - Attached: CellTag:181208@(208,181), CellTag:181209@(209,181), CellTag:182208@(208,182), CellTag:182209@(209,182), CellTag:183208@(208,183), CellTag:183209@(209,183), CellTag:184208@(208,184), CellTag:184209@(209,184), CellTag:185208@(208,185), CellTag:185209@(209,185), CellTag:186208@(208,186), CellTag:186209@(209,186), CellTag:187208@(208,187), CellTag:187209@(209,187), CellTag:188208@(208,188), CellTag:188209@(209,188)
  - `[01001466] 0.00-[RM]486 a` (house=UnitedStates, disabled=true)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i02`] EN="YUNRU: \"We have an incomplete map of this facility. We're in the northeast.\"" ZH="云茹： “我拿到了一副不太完整的设施地图。 我们现在位于整个地下设施的东北角。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001468 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001462 wp=A
    - Attached: Structure:CAWSTT01@(203,187)
  - `[01001468] 0.00-[RM]486 b` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i03`] EN="YUNRU: \"The Lab is in the northern part, but the route to it goes to the left.\"" ZH="云茹： “那座地下实验室应该在我们当前位置的北部， 但通往那里的路线是向左侧走的。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002219 wp=A
  - `[01001470] 0.00-[RM]487 ` (house=UnitedStates, disabled=true)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i04`] EN="YUNRU: \"Magnetic weapons.. small fields first, then beams and.. space emitters?\"" ZH="云茹： “磁力武器... 小型磁力护盾， 磁力射线... 还有太空射线发射器？”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001464 wp=A
    - Attached: Structure:CAWSTT01@(203,183)
  - `[01001472] 0.00-[RM]488` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i05`] EN="YUNRU: \"Mutations! Enhanced physique, then focus on mind to create a perfect soldier!\"" ZH="云茹： “基因突变， 强化身体和心灵意志， 最终制造出完美的生化战士 ！”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001474 wp=A
    - Attached: Structure:CACOOL04@(183,165)
  - `[01001476] 0.00-[RM]489` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i06`] EN="YUNRU: \"A small blob of toxins on four legs.. I can't tell if it's a machine or a monster.\"" ZH="云茹： “一种盛满毒气的四腿小怪物... 我没法判别这到底是机械还是生化武器。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001478 wp=A
    - Attached: Structure:CACOOL04@(192,165)
  - `[01001480] 0.00-[RM]490` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i07`] EN="YUNRU: \"This vehicle's weapon was made from brains of fallen PsiCorps Troopers..\"" ZH="云茹： “这辆载具的武器是由死去的超能力部队的大脑打造的...”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001482 wp=A
    - Attached: Structure:CAWSTT01@(144,168)
  - `[01001484] 0.00-[RM]491` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i00`] EN="YUNRU: \"All data has been deleted.\"" ZH="云茹： “这里的数据库空空如也。”" wp=A
    - Attached: Structure:CACOOL04@(244,165)
  - `[01001486] 0.00-[RM]492` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i00`] EN="YUNRU: \"All data has been deleted.\"" ZH="云茹： “这里的数据库空空如也。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001488 wp=A
    - Attached: Structure:CACOOL04@(171,147)
  - `[01001490] 0.00-[RM]493` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i08`] EN="YUNRU: \"The aircraft are being designed to work both on Earth and in space? Why?\"" ZH="云茹： “这些飞行器的设计可以使它们在地球和太空中都可以正常运作... 为什么要这么做？”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001492 wp=A
    - Attached: Structure:CACOOL04@(155,262)
  - `[01001494] 0.00-[RM]494` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i09`] EN="YUNRU: \"A fleet of Dybbuk aircraft to be used to intercept all forms of enemy air force.\"" ZH="云茹： “恶灵系列喷气机... 这些武器的设计宗旨是用来拦截所有类型的空军部队...”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001496 wp=A
    - Attached: Structure:CACOOL04@(146,262)
  - `[01001498] 0.00-[RM]495` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i10`] EN="YUNRU: \"Long exposure to the Terminus gas might have deadly effects on the mind..\"" ZH="云茹： “长期暴露在终点气体中可能会对心灵造成致命性创伤。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001500 wp=A
    - Attached: Structure:CAWSTT01@(80,247)
  - `[01001502] 0.00-[RM]496` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i11`] EN="YUNRU: \"Certain psychics are capable of forming passive energy barriers on self.\"" ZH="云茹： “某些心灵能力者可以生成用来保护自身的能量屏障...”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001504 wp=A
    - Attached: Structure:CACOOL04@(85,160)
  - `[01001506] 0.00-[RM]497` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i00`] EN="YUNRU: \"All data has been deleted.\"" ZH="云茹： “这里的数据库空空如也。”" wp=A
    - Attached: Structure:CAWSTT01@(45,221)
  - `[01001508] 0.00-[RM]498` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i00`] EN="YUNRU: \"All data has been deleted.\"" ZH="云茹： “这里的数据库空空如也。”" wp=A
    - Attached: Structure:CAWSTT01@(45,193)
  - `[01001512] 1.33c-[GENEBURST]Warning and Open` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["16"]
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:i12`] EN="YUNRU: \"Not good! The pipes by the Lab are spewing the mutation gas!\"" ZH="云茹： “这可不好， 这座实验室周围的管道正在喷射突变毒气 ！”" wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001511(GeneBurst) wp=SG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001511(GeneBurst) wp=SH
    - Action: Enable Trigger... (53) p1=2 p2=01001514 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001532 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001534 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001536 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001538 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001961 wp=A
  - `[01001514] 1.33c0-[HINT]Close Gene Burst` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Enable Trigger... (53) p1=2 p2=01001518 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001522 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001526 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001530 wp=A
    - Action: Action#131 (131) p1=9 p2=CACOOL04 wp=150
    - Action: Text Trigger... (11) CSF[`mission:fzero:i13`] EN="YUNRU: \"I can shut them down by hacking the Control Panels nearby.\"" ZH="云茹： “我可以黑入那些控制面板， 这样就可以关闭那些管道。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001818 wp=A
  - `[01001516] 0.00-[RM]S-503` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i14`] EN="YUNRU: \"A pipe emitting the mutation gas has been closed.\"" ZH="云茹： “一条喷射毒气的管道被关闭了。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001518 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001534 wp=A
    - Action: Local Set... (56) p1=0 p2=48 wp=A
    - Attached: Structure:CACOOL04@(112,158)
  - `[01001520] 0.00-[RM]S-504` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i14`] EN="YUNRU: \"A pipe emitting the mutation gas has been closed.\"" ZH="云茹： “一条喷射毒气的管道被关闭了。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001522 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001532 wp=A
    - Action: Local Set... (56) p1=0 p2=49 wp=A
    - Attached: Structure:CACOOL04@(112,149)
  - `[01001524] 0.00-[RM]S-505` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i14`] EN="YUNRU: \"A pipe emitting the mutation gas has been closed.\"" ZH="云茹： “一条喷射毒气的管道被关闭了。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001526 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001538 wp=A
    - Action: Local Set... (56) p1=0 p2=50 wp=A
    - Attached: Structure:CACOOL04@(134,149)
  - `[01001528] 0.00-[RM]S-506` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i14`] EN="YUNRU: \"A pipe emitting the mutation gas has been closed.\"" ZH="云茹： “一条喷射毒气的管道被关闭了。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001530 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001536 wp=A
    - Action: Local Set... (56) p1=0 p2=51 wp=A
    - Attached: Structure:CACOOL04@(134,158)
  - `[01001532] 1.33c1-[GENBURST]499` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["45"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001511(GeneBurst) wp=SF
  - `[01001534] 1.33c2-[GENBURST]500` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["45"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001511(GeneBurst) wp=SG
  - `[01001536] 1.33c3-[GENBURST]501` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["45"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001511(GeneBurst) wp=SH
  - `[01001538] 1.33c4-[GENBURST]502` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["45"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001511(GeneBurst) wp=SI
  - `[01001565] -[SET]Allied With US` (house=Guild1, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Make Ally... (37) p1=0 p2=0 wp=A
  - `[01001567] 3.16-[MENTAL]Delete some bunkers` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Structure:CABUNK02@(168,206)
  - `[01001576] 0.07a-[FIX]Yunru Angry` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["41"]
    - Action: Play sound effect... (19) p1=7 p2=ExitTransport wp=A
    - Action: Reinforcement (Team)... (7) Team=01001575(Yunru Angry) wp=A
  - `[01001593] 0.75c-[HINT]Tesla Coil` (house=Tesla, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Reveal around waypoint... (17) p1=0 p2=517 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=518 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m07`] EN="YUNRU: \"I can hack the Tesla Coils, but two Tesla Troopers must charge it.\"" ZH="云茹： “我可以黑入这些磁暴线圈， 但必须有两名磁暴步兵为其充能才可以正常运作。”" wp=A
    - Action: Action#131 (131) p1=9 p2=NATCOIL wp=120
    - Action: Enable Trigger... (53) p1=2 p2=01001601 wp=A
  - `[01001601] 0.75d-[HINT]Tesla Coil2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m08`] EN="YUNRU: \"Their Engineers will try to take the Tesla Coils back. Don't let them.\"" ZH="云茹： “敌人的工程师一定会试图夺回磁暴线圈的，别让他们得逞。”" wp=A
  - `[01001630] -[EGG]Have 12 Tesla Coils A` (house=Guild1, disabled=false)
    - Event: Event#81 (81) params=["12","NATCOIL"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:e31`] EN="SQUAD: \"Incredible work, Doctor. You've hacked so many Tesla Coils!\"" ZH="小队成员： “厉害啊博士， 你一个人就黑了这么多磁暴线圈 ！”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001632 wp=A
  - `[01001632] -[EGG]Have 12 Tesla Coils B` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["7"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:e32`] EN="SQUAD: \"They've hijacked the power circuit of this base and went online!\"" ZH="小队成员： “这些线圈成功将基地内部的电路网络激活了， 它们无需电力便可以工作了 ！”" wp=A
    - Attached: Structure:CAVNFLG@(310,266)
  - `[01001636] -[TOWER]518 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001636 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001634 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001638] -[TOWER]517 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001638 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001640 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001642] -[TOWER]104 Occupy B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001642 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001644 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001648] -[TOWER]103 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001648 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001646 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001649] -[TOWER]232 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001649 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001639 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001652] -[TOWER]526 Occupy B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001652 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001650 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001656] -[TOWER]527 Occupy B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001656 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001654 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001660] -[TOWER]529 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001660 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001658 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001664] -[TOWER]530 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001664 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001662 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001665] -[TOWER]231 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001665 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001657 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001668] -[TOWER]139 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001668 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001666 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001672] -[TOWER]138 Occupy B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001672 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001670 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001673] 1.38-[LAST]ChangeYunruOwner 2` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["23"]
    - Action: Change House... (14) p1=0 p2=22 wp=A
  - `[01001676] -[TOWER]306 Occupy B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001676 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001674 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001680] -[TOWER]305 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001680 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001678 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001682] -[TOWER]266 Occupy B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001682 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001684 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001686] -[TOWER]268 Occupy B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Disable Trigger... (54) p1=2 p2=01001686 wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001688 wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_BuildingOnLine wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m09`] EN="YUNRU: \"We've captured a Tesla Coil.\"" ZH="云茹： “我们夺取了一座磁暴线圈。”" wp=A
  - `[01001693] 3.21-[MENTAL]More Powerful Gattling` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Attached: Structure:FAAREN@(205,263)
  - `[01001703] 0.61c-[ANIMATION]Delete` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Destroy Trigger... (12) p1=2 p2=01001701 wp=A
    - Attached: Structure:CABUNK03@(187,189)
  - `[01001707] 0.00-[SAVE]531 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001897 wp=A
    - Attached: Infantry:RIOT@(186,216), Infantry:RIOT@(190,216), Infantry:GHOST@(186,215), Infantry:GHOST@(188,215), Infantry:RIOT@(188,216), Infantry:RIOT@(190,215)
  - `[01001711] 0.00-[SAVE]470 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:SNIPE@(158,155), Infantry:SNIPE@(159,154), Infantry:AMEDIC@(157,154)
  - `[01001713] 0.00-[SAVE]533 A` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001715 wp=A
    - Action: Play sound effect... (19) p1=7 p2=TeslaTroopSelect wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m12`] EN="SOVIET SOLDIER: \"Chinese? It's a truce then.\"" ZH="苏联士兵： “是中国人吗？ 那就等于咱们签了君子协议了。”" wp=A
    - Attached: Structure:CARDBK01@(98,171), Structure:CARDBK01@(99,171)
  - `[01001715] 0.00-[SAVE]533 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:SHK@(96,169), Infantry:SHK@(98,169), Infantry:SHK@(100,169), Infantry:FLAMER@(96,170), Infantry:FLAMER@(98,170), Infantry:FLAMER@(100,170)
  - `[01001719] 1.45g-[FIX]Yunru Enter Lab Fix` (house=Guild1, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Create Team... (4) Team=01001718(Yunru Enter Lab Fix) wp=A
  - `[01001745] 0.45a-[FIX]Yunru Change owner Fix` (house=RealYunru, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Create Team... (4) Team=01001744(Yunru change owner fix) wp=A
    - Action: All Change House... (36) p1=0 p2=9 wp=A
  - `[01001753] 1.35K-[LAST]Shadow Ring` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["110"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001750(Fake Shadow Ring) wp=GX
  - `[01001758] 1.53g1-[SHADOWRING]` (house=UnitedStates, disabled=false)
    - Event: Local is set... (36) params=["44"]
    - Action: Local Clear... (57) p1=0 p2=44 wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001750(Fake Shadow Ring) wp=TP
  - `[01001764] 1.53g-[ATTACK]ShadowRing Brute  ` (house=Monster, disabled=true)
    - Event: Random delay... (51) params=["30"]
    - Action: Create Team... (4) Team=01001766(Brute Attack with Shadow Ring) wp=A
  - `[01001778] 0.00-[SAVE]543 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Infantry:GGI@(66,161), Infantry:GGI@(66,166), Infantry:E1@(68,165), Infantry:E1@(68,163), Infantry:RIOT@(66,164), Infantry:AMEDIC@(66,163), Infantry:GHOST@(67,162), Infantry:GHOST@(67,165)
  - `[01001782] 0.00-[SAVE]544 B  ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=PrisonBreak wp=A
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001897 wp=A
    - Attached: Infantry:FLAKT@(67,245), Infantry:IVAN@(66,247), Infantry:SHK@(67,249), Infantry:E2@(68,246), Infantry:E2@(68,248), Infantry:FLAMER@(66,245), Infantry:FLAMER@(66,249)
  - `[01001789] -[YAKAOS]First 545` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["80"]
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=TZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=TZ
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001797] -[YAKAOS]Random 546 ` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["55"]
    - Action: Disable Trigger... (54) p1=2 p2=01001797 wp=A
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=UA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=UA
    - Action: Disable Trigger... (54) p1=2 p2=01001801 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001803 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001805 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001807 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001809 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001801] -[YAKAOS]Random 545` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["55"]
    - Action: Disable Trigger... (54) p1=2 p2=01001801 wp=A
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=TZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=TZ
    - Action: Disable Trigger... (54) p1=2 p2=01001797 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001805 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001803 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001807 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001809 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001803] -[YAKAOS]Random 547` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["55"]
    - Action: Disable Trigger... (54) p1=2 p2=01001803 wp=A
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=UB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=UB
    - Action: Disable Trigger... (54) p1=2 p2=01001797 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001801 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001805 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001807 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001809 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001805] -[YAKAOS]Random 548` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["55"]
    - Action: Disable Trigger... (54) p1=2 p2=01001805 wp=A
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=UC
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=UC
    - Action: Disable Trigger... (54) p1=2 p2=01001797 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001801 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001803 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001807 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001809 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001807] -[YAKAOS]Random 549` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["55"]
    - Action: Disable Trigger... (54) p1=2 p2=01001807 wp=A
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=UD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=UD
    - Action: Disable Trigger... (54) p1=2 p2=01001797 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001801 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001803 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001805 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001809 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001809] -[YAKAOS]Random 550` (house=PsiCorps, disabled=true)
    - Event: Random delay... (51) params=["55"]
    - Action: Disable Trigger... (54) p1=2 p2=01001809 wp=A
    - Action: Play Anim At... (41) p1=0 p2=2108 wp=UE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YATUNL wp=UE
    - Action: Disable Trigger... (54) p1=2 p2=01001797 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001801 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001803 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001805 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001807 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001793 wp=A
  - `[01001813] -[HINT]Reborn Brute` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m18`] EN="SQUAD: \"Oh come on, these monsters can even regenerate!\"" ZH="小队成员： “我去不是吧， 这些怪物居然还会自我恢复吗？”" wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001815 wp=A
  - `[01001828] -[HINT]DON NOT TOUCH BIOS!` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:m20`] EN="YUNRU: \"Don't touch the Bio Tanks! I will investigate their contents.\"" ZH="云茹： “不要触碰那些生化罐， 我会对它们内部贮存的东西展开调查的。”" wp=A
    - Action: Action#131 (131) p1=9 p2=YABIO1 wp=150
    - Action: Action#131 (131) p1=9 p2=YABIO2 wp=150
    - Action: Action#131 (131) p1=9 p2=YABIO3 wp=150
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Attached: CellTag:201142@(142,201), CellTag:201143@(143,201), CellTag:201144@(144,201), CellTag:201156@(156,201), CellTag:201157@(157,201), CellTag:201158@(158,201), CellTag:201159@(159,201), CellTag:202144@(144,202), CellTag:202156@(156,202), CellTag:203144@(144,203), CellTag:203156@(156,203), CellTag:204144@(144,204), CellTag:204156@(156,204), CellTag:205144@(144,205), CellTag:205156@(156,205), CellTag:206144@(144,206), CellTag:206156@(156,206), CellTag:207144@(144,207), CellTag:207156@(156,207), CellTag:208144@(144,208), CellTag:208156@(156,208), CellTag:209144@(144,209), CellTag:209156@(156,209), CellTag:210144@(144,210), CellTag:210156@(156,210), CellTag:211144@(144,211), CellTag:211156@(156,211), CellTag:212142@(142,212), CellTag:212143@(143,212), CellTag:212144@(144,212), CellTag:212156@(156,212), CellTag:213156@(156,213), CellTag:213157@(157,213), CellTag:213158@(158,213)
  - `[01001836] 3.24a2-[REBORN]Second Animation ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Play Anim At... (41) p1=0 p2=1607 wp=HM
    - Action: Text Trigger... (11) CSF[`mission:fzero:m23`] EN="HINT - Here you can detonate Ivan Bombs and C4 manually." ZH="提示 - 在地下设施中你可以手动引爆伊文炸弹或C4炸弹。" wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001831(Gene Brute Reborn) wp=HM
    - Action: Play Anim At... (41) p1=0 p2=1377 wp=UR
    - Action: Play Anim At... (41) p1=0 p2=1377 wp=US
    - Action: Play Anim At... (41) p1=0 p2=1377 wp=UT
    - Action: Play Anim At... (41) p1=0 p2=1377 wp=UU
    - Action: Play Anim At... (41) p1=0 p2=1377 wp=UV
    - Action: Play Anim At... (41) p1=0 p2=1377 wp=UW
    - Action: Enable Trigger... (53) p1=2 p2=01001848 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001862 wp=A
  - `[01001840] 3.24b2-[REBORN]Second Animation` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Play Anim At... (41) p1=0 p2=1607 wp=HM
    - Action: Text Trigger... (11) CSF[`mission:fzero:m23`] EN="HINT - Here you can detonate Ivan Bombs and C4 manually." ZH="提示 - 在地下设施中你可以手动引爆伊文炸弹或C4炸弹。" wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001832(Virus Brute Reborn) wp=HM
    - Action: Play Anim At... (41) p1=0 p2=1077 wp=UR
    - Action: Play Anim At... (41) p1=0 p2=1077 wp=US
    - Action: Play Anim At... (41) p1=0 p2=1077 wp=UT
    - Action: Play Anim At... (41) p1=0 p2=1077 wp=UU
    - Action: Play Anim At... (41) p1=0 p2=1077 wp=UV
    - Action: Play Anim At... (41) p1=0 p2=1077 wp=UW
    - Action: Enable Trigger... (53) p1=2 p2=01001850 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001864 wp=A
  - `[01001844] 3.24c2-[REBORN]Second Animation ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Play Anim At... (41) p1=0 p2=1607 wp=HM
    - Action: Text Trigger... (11) CSF[`mission:fzero:m23`] EN="HINT - Here you can detonate Ivan Bombs and C4 manually." ZH="提示 - 在地下设施中你可以手动引爆伊文炸弹或C4炸弹。" wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01001833(Psy Brute Reborn) wp=HM
    - Action: Play Anim At... (41) p1=0 p2=1022 wp=UR
    - Action: Play Anim At... (41) p1=0 p2=1022 wp=US
    - Action: Play Anim At... (41) p1=0 p2=1022 wp=UT
    - Action: Play Anim At... (41) p1=0 p2=1022 wp=UU
    - Action: Play Anim At... (41) p1=0 p2=1022 wp=UV
    - Action: Play Anim At... (41) p1=0 p2=1022 wp=UW
    - Action: Enable Trigger... (53) p1=2 p2=01001852 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001866 wp=A
  - `[01001848] 3.26a-[BOSS]Dead-Red Again` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Tech type does not exist (61) params=["0","BRUTS"]
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m24`] EN="YUNRU: \"Is it dead..? It looks dead to me.\"" ZH="云茹： “它... 死了？ 在我看来它应该是死透了吧。”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=HR
    - Action: Disable Trigger... (54) p1=2 p2=01000667 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000669 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000682 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001862 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001862 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001878 wp=A
  - `[01001850] 3.26b-[BOSS]Dead-Virus Again ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Tech type does not exist (61) params=["0","BRUTV"]
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m24`] EN="YUNRU: \"Is it dead..? It looks dead to me.\"" ZH="云茹： “它... 死了？ 在我看来它应该是死透了吧。”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=HR
    - Action: Disable Trigger... (54) p1=2 p2=01000667 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000669 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000682 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001864 wp=A
  - `[01001852] 3.26c-[BOSS]Dead-Psy Again ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Event: Tech type does not exist (61) params=["0","BRUTM"]
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m24`] EN="YUNRU: \"Is it dead..? It looks dead to me.\"" ZH="云茹： “它... 死了？ 在我看来它应该是死透了吧。”" wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=HR
    - Action: Disable Trigger... (54) p1=2 p2=01000667 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000669 wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01000682 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001866 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01001876 wp=A
  - `[01001854] 3.27-[MENTAL]Stage 2 BOSS BUFF` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Attached: Structure:FASPIN@(207,261)
  - `[01001880] 3.31-[FIX]YAGGUN SET IN LAB L1` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001882 wp=A
    - Attached: Structure:YAGGUN@(120,158)
  - `[01001882] 3.32-[FIX]YAGGUN SET IN LAB L2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAGGUN@(120,149)
  - `[01001884] 3.33-[FIX]YAGGUN SET IN LAB R1 ` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01001886 wp=A
    - Attached: Structure:YAGGUN@(126,158)
  - `[01001886] 3.34-[FIX]YAGGUN SET IN LAB R2 ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Sell building (60) p1=0 p2=0 wp=A
    - Attached: Structure:YAGGUN@(126,149)
  - `[01001891] 0.00-[HINT]Enter Special Room` (house=UnitedStates, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reveal around waypoint... (17) p1=0 p2=579 wp=A
    - Action: Play sound effect... (19) p1=7 p2=WarningAlarm wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m21`] EN="SQUAD: \"This is heavily guarded.. How do we get through here?\"" ZH="小队成员： “这里的防守很严密... 我们得想个办法过去...”" wp=A
    - Action: Reinforcement (Team)... (7) Team=01001890(Kamaz 577-578) wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=577 wp=A
    - Attached: CellTag:243168@(168,243), CellTag:243169@(169,243), CellTag:243170@(170,243), CellTag:243171@(171,243), CellTag:243172@(172,243), CellTag:243173@(173,243), CellTag:243174@(174,243), CellTag:243175@(175,243), CellTag:243176@(176,243), CellTag:243177@(177,243), CellTag:244168@(168,244), CellTag:244169@(169,244), CellTag:244170@(170,244), CellTag:244171@(171,244), CellTag:244172@(172,244), CellTag:244173@(173,244), CellTag:244174@(174,244), CellTag:244175@(175,244), CellTag:244176@(176,244), CellTag:244177@(177,244), CellTag:245168@(168,245), CellTag:245169@(169,245), CellTag:245170@(170,245), CellTag:245171@(171,245), CellTag:245172@(172,245), CellTag:245173@(173,245), CellTag:245174@(174,245), CellTag:245175@(175,245), CellTag:245176@(176,245), CellTag:245177@(177,245), CellTag:246168@(168,246), CellTag:246169@(169,246), CellTag:246170@(170,246), CellTag:246171@(171,246), CellTag:246172@(172,246), CellTag:246173@(173,246), CellTag:246174@(174,246), CellTag:246175@(175,246), CellTag:246176@(176,246), CellTag:246177@(177,246), CellTag:247168@(168,247), CellTag:247169@(169,247), CellTag:247170@(170,247), CellTag:247171@(171,247), CellTag:247172@(172,247), CellTag:247173@(173,247), CellTag:247174@(174,247), CellTag:247175@(175,247), CellTag:247176@(176,247), CellTag:247177@(177,247), CellTag:248168@(168,248), CellTag:248169@(169,248), CellTag:249167@(167,249), CellTag:249168@(168,249)
  - `[01001893] 0.00-[HINT]Enter Special Room Kamaz Repeat` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m22`] EN="YUNRU: \"There's another Kamaz truck coming.\"" ZH="云茹： “又有一辆卡玛兹卡车开过来了。”" wp=A
    - Action: Disable Trigger... (54) p1=2 p2=01001893 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001901 wp=A
    - Action: Reinforcement (Team)... (7) Team=01001890(Kamaz 577-578) wp=A
  - `[01001895] 0.00-[HINT]Enter Special Room Kamaz Repeat Close` (house=UnitedStates, disabled=false)
    - Event: Destroyed by anything (48) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01001893 wp=A
    - Attached: Structure:YAGGUN@(171,249), Structure:YAGGUN@(173,249), Structure:YAGGUN@(173,252), Structure:YAGGUN@(171,252)
  - `[01001897] -[HINT]Detonate Time Bomb ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m23`] EN="HINT - Here you can detonate Ivan Bombs and C4 manually." ZH="提示 - 在地下设施中你可以手动引爆伊文炸弹或C4炸弹。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001899 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001923 wp=A
  - `[01001899] -[HINT]Detonate Time Bomb  Repeat` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["800"]
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m23`] EN="HINT - Here you can detonate Ivan Bombs and C4 manually." ZH="提示 - 在地下设施中你可以手动引爆伊文炸弹或C4炸弹。" wp=A
  - `[01001901] 0.00-[HINT]Enter Special Room Kamaz Repeat 2` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Disable Trigger... (54) p1=2 p2=01001901 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01001893 wp=A
  - `[01001905] 3.35-[NORMAL]More Barrels` (house=PsiCorps, disabled=false)
    - Event: Elapsed Time... (13) params=["8"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02B wp=VI
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC01 wp=VJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC01B wp=VK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02B wp=WY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02 wp=WZ
  - `[01001907] 2.26a2-[FIX]Allied with RU and Rebels` (house=Europeans, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Make Ally... (37) p1=0 p2=3 wp=A
    - Action: Make Ally... (37) p1=0 p2=27 wp=A
    - Action: Make Ally... (37) p1=0 p2=25 wp=A
  - `[01001917] -[EGG]Reznov Help` (house=USSR, disabled=false)
    - Event: Selected by player (33) params=["0"]
    - Action: Play sound effect... (19) p1=7 p2=CoreDestroyed wp=A
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=2 wp=VQ
    - Action: Action#83 (83) p1=0 p2=0 wp=A
    - Attached: Infantry:REZNOV@(202,102)
  - `[01001959] -[SET]Genomine First (Normal)` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Play Anim At... (41) p1=0 p2=719 wp=IB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMMS wp=IB
  - `[01001961] -[SET]Genomine Second` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["3"]
    - Action: Play Anim At... (41) p1=0 p2=719 wp=HZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMMS wp=HZ
  - `[01001963] -[SET]Genominet Third ` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Play Anim At... (41) p1=0 p2=719 wp=JH
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=JH
    - Action: Play Anim At... (41) p1=0 p2=719 wp=JF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=JF
    - Action: Play Anim At... (41) p1=0 p2=719 wp=VE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=VE
    - Action: Play Anim At... (41) p1=0 p2=719 wp=VD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=VD
    - Action: Enable Trigger... (53) p1=2 p2=01001976 wp=A
  - `[01001978] -[SET]Genominet Fourth` (house=PsiCorps, disabled=true)
    - Event: Elapsed Time... (13) params=["10"]
    - Action: Play Anim At... (41) p1=0 p2=719 wp=XI
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=XI
    - Action: Play Anim At... (41) p1=0 p2=719 wp=XJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=XJ
    - Action: Play Anim At... (41) p1=0 p2=719 wp=XK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=XK
    - Action: Play Anim At... (41) p1=0 p2=719 wp=XL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YAVNMM wp=XL
  - `[01001992] 3.38-[MENTAL]AI Build YAGGUN` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=6 wp=A
    - Action: Production Begins (3) p1=0 p2=6 wp=A
    - Attached: Structure:YACNST@(240,347)
  - `[01001998] 0.98g-[SET]Clone Civilian to Create Brute ` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["4"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002000 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002002 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002004 wp=A
    - Action: Action#99 (99) p1=7 p2=_Amb_LondonCivilians wp=DP
    - Attached: Structure:CABARR01@(112,201), Structure:CABARR02@(113,201)
  - `[01002000] 0.98g1-[SET]Clone Civilian to Create Brute CIV1` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["17"]
    - Action: Reinforcement (Team)... (7) Team=01001995(CIV1 Into Brute) wp=A
  - `[01002002] 0.98g2-[SET]Clone Civilian to Create Brute CIV2` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["14"]
    - Action: Reinforcement (Team)... (7) Team=01001996(CIV2 Into Brute) wp=A
  - `[01002004] 0.98g3-[SET]Clone Civilian to Create Brute CIV3` (house=UnitedStates, disabled=true)
    - Event: Random delay... (51) params=["12"]
    - Action: Reinforcement (Team)... (7) Team=01001997(CIV3 Into Brute) wp=A
  - `[01002006] 0.98g4-[SET]Clone Civilian to Create Brute Close` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01002000 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002002 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002004 wp=A
    - Action: Action#116 (116) p1=0 p2=119 wp=DP
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=DP
    - Action: Enable Trigger... (53) p1=2 p2=01002176 wp=A
    - Attached: Unit:CAOS@(112,207), Structure:NACLON@(110,196)
  - `[01002014] 0.98g5-[SET]Clone Civilian to Create Brute Close 2` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Destroy Trigger... (12) p1=2 p2=01002000 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002002 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002004 wp=A
    - Action: Action#116 (116) p1=0 p2=119 wp=DP
  - `[01002018] -[DEBUG]LAST use in 2.28` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Unlock input (47) p1=0 p2=0 wp=A
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
  - `[01002045] 0.10a-[FIX]Barrel Explodes` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Structure:CAMISC02@(267,234), Structure:CABARR01@(266,235), Structure:CAFARM02@(276,250), Structure:CABARR01@(266,239), Structure:CAMISC02B@(265,240), Structure:CAROAD@(264,239), Structure:CABARN02@(274,247), Structure:CABUBB@(268,230), Structure:CAROAD@(264,235), Structure:CAMISC01B@(266,232)
  - `[01002053] 2.61c-[GAME]Whack-A-Mole Start -First Half` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01002056 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002058 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002060 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002062 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002064 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002066 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002068 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002070 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002072 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Play music theme... (20) p1=8 p2=Treachery wp=A
    - Attached: Structure:CATIKI07@(119,302)
  - `[01002074] 2.61d-[GAME]Whack-A-Mole Finish -First Half` (house=Chess, disabled=false)
    - Event: Destroyed, Units, # (16) params=["100"]
    - Action: Destroy Trigger... (12) p1=2 p2=01002056 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002058 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002060 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002062 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002064 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002066 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002068 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002070 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002072 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:e36`] EN="???: \"Don't let this victory cloud your mind.\"" ZH="？？？： “别让这场胜利蒙蔽了你心灵的眼睛。”" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002081 wp=A
  - `[01002085] 2.61g-[GAME]Whack-A-Mole Start -Second Half ` (house=UnitedStates, disabled=true)
    - Event: Selected by player (33) params=["0"]
    - Action: Enable Trigger... (53) p1=2 p2=01002087 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002089 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002091 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002093 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002095 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002097 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002099 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002101 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002103 wp=A
    - Action: Play sound effect... (19) p1=7 p2=BeaconPlaced wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01002105 wp=A
    - Attached: Structure:CATIKI07@(129,292)
  - `[01002105] 2.61h-[GAME]Whack-A-Mole Finish -Second Half ` (house=Chess, disabled=true)
    - Event: Destroyed, Units, # (16) params=["155"]
    - Action: Destroy Trigger... (12) p1=2 p2=01002087 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002089 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002091 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002093 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002095 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002097 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002099 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002101 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002103 wp=A
    - Action: Play sound effect... (19) p1=7 p2=ObjectiveComplete wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:e39`] EN="???: \"Impressive. But not good enough.\"" ZH="？？？： “还不赖， 不过你应该可以做的更好。”" wp=A
    - Action: Action#120 (120) p1=0 p2=31 wp=A
    - Action: Play music theme... (20) p1=8 p2=Volkloop wp=A
  - `[01002117] 3.42a-[MENTAL]Stinger Bunker 185` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Reinforcement (Team)... (7) Team=01002116(STING Enter Tank Bunker) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01002116(STING Enter Tank Bunker) wp=YT
  - `[01002119] 3.42b-[NORMAL]YTNK Bunker 185 ` (house=PsiCorps, disabled=false)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000435(YTNK INTO BUNKER) wp=GD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02 wp=YS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000435(YTNK INTO BUNKER) wp=YT
  - `[01002121] 3.42c-[EASY]LTNK Bunker 185 669` (house=PsiCorps, disabled=false)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=GD
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAMISC02 wp=YS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000160(LTNK TO BUNKER) wp=YT
  - `[01002151] 3.43-[FIX]Destroy YAWEAP` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Attached: Structure:YAVULT@(101,252), Structure:YAVULT@(109,252), Structure:YAVULT@(109,239), Structure:YAVULT@(101,239), Structure:CAROAD@(100,255), Structure:CAROAD@(111,255), Structure:CAMISC02B@(100,260), Structure:CAMISC01B@(111,256)
  - `[01002154] 3.45-[FIX]YARIFT In Speical Room` (house=PsiCorps, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YARIFTAI wp=ZR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=YARIFTAI wp=ZS
    - Attached: CellTag:233103@(103,233), CellTag:233104@(104,233), CellTag:233105@(105,233), CellTag:233106@(106,233), CellTag:233107@(107,233), CellTag:234103@(103,234), CellTag:234104@(104,234), CellTag:234105@(105,234), CellTag:234106@(106,234), CellTag:234107@(107,234)
  - `[01002160] -[Crates]667 A` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002190 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:186167@(167,186)
  - `[01002162] -[Crates]696` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=9 wp=ZU
    - Attached: Unit:KAMAZ@(132,224)
  - `[01002164] -[Crates]Empty Set` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["20"]
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=ZV
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=EE
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=YR
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=ZW
    - Action: Ares/MO: Flash / Iron Curtain / Chrono (108) p1=0 p2=18 wp=ZX
  - `[01002166] -[Crates]697 A` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002192 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:185150@(150,185)
  - `[01002168] -[Crates]134 A` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002194 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:241146@(146,241)
  - `[01002170] -[Crates]247 A` (house=Guild1, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002202 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:206049@(49,206)
  - `[01002172] -[Crates]698 A` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002200 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:160089@(89,160)
  - `[01002174] -[Crates]699 A` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002198 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:253089@(89,253)
  - `[01002176] -[Crates]119 A` (house=Guild1, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002196 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:194112@(112,194)
  - `[01002178] -[Crates]428 A` (house=Guild1, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002204 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:254126@(126,254)
  - `[01002180] -[Crates]429 A` (house=Guild1, disabled=true)
    - Event: Entered by... (1) params=["9"]
    - Action: Enable Trigger... (53) p1=2 p2=01002206 wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Attached: CellTag:254130@(130,254)
  - `[01002182] -[Crates]682` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reinforcement (Team)... (7) Team=01002185(FLAKT 584) wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=VM
    - Action: Play Anim At... (41) p1=0 p2=2182 wp=VM
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Attached: CellTag:143243@(243,143)
  - `[01002188] -[Crates]678` (house=Guild1, disabled=false)
    - Event: Entered by... (1) params=["9"]
    - Action: Reinforcement (Team)... (7) Team=01002187(FLAMER 544) wp=YR
    - Action: Play sound effect... (19) p1=7 p2=CrateFreeUnit wp=A
    - Action: Create Radar Event... (55) p1=0 p2=1 wp=TY
    - Action: Play Anim At... (41) p1=0 p2=2182 wp=TY
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Attached: CellTag:111303@(303,111)
  - `[01002190] -[Crates]667 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAIFLG@(304,261)
  - `[01002192] -[Crates]697 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CANRKR@(306,261)
  - `[01002194] -[Crates]134 B  ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAUSFGL@(308,261)
  - `[01002196] -[Crates]119 B   ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAFRFGL@(310,261)
  - `[01002198] -[Crates]699 B  ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAARFGL@(312,261)
  - `[01002200] -[Crates]698 B` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAJPFLG@(312,259)
  - `[01002202] -[Crates]247 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAPOFGL@(310,259)
  - `[01002204] -[Crates]428 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CALCFGL@(308,259)
  - `[01002206] -[Crates]429 B ` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAAUFLG@(306,259)
  - `[01002210] 0.00-[RM]531` (house=UnitedStates, disabled=false)
    - Event: Ares: Attackers have weapon/etc. (62) params=["0"]
    - Action: Text Trigger... (11) CSF[`mission:fzero:i15`] EN="YUNRU: \"This computer contained information on some patrols nearby.\"" ZH="云茹： “这台电脑内含有周围敌军小队的巡逻点的数据。”" wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01002208 wp=A
    - Action: Play sound effect... (19) p1=7 p2=beaconpl wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=109 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=449 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=DF
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QH
    - Action: Reveal around waypoint... (17) p1=0 p2=451 wp=A
    - Action: Reveal around waypoint... (17) p1=0 p2=450 wp=A
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QJ
    - Action: Create Radar Event... (55) p1=0 p2=0 wp=QI
    - Attached: Structure:CAWSTT01@(182,201)
  - `[01002215] 3.04a-[CAUSAL]Underground Base Patrol ` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Reinforcement (Team)... (7) Team=01002213(PATROL 109-449(easy)) wp=A
    - Action: Reinforcement (Team)... (7) Team=01002214(PATROL 109-449(easy)) wp=A
  - `[01002217] 3.47-[FIX]AuxBuilding To Player After Eggs` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Attached: Structure:CAAEFLG@(314,266)
  - `[01002219] 3.46a-[FIX]Give Radar In Stage I FIX` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
    - Action: Local Set... (56) p1=0 p2=57 wp=A
  - `[01002221] 3.48-[FIX]Give Radar In Stage I Fix After Egg` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Event: Local is set... (36) params=["57"]
    - Action: Change House... (14) p1=0 p2=9 wp=A
  - `[01002229] 0.00-[SAVE]492` (house=UnitedStates, disabled=false)
    - Event: Destroyed, All (except structures) (29) params=["0"]
    - Action: Reinforcement (Team)... (7) Team=01002228(Ghost 492-700) wp=A
    - Action: Play speech... (21) p1=6 p2=EVA_ReinforcementsHaveArrived wp=A
    - Action: Play sound effect... (19) p1=7 p2=SealMove wp=A
    - Action: Text Trigger... (11) CSF[`mission:fzero:m14`] EN="ALLIED SOLDIER: \"Let's get out of here.\"" ZH="盟军士兵： “咱们一起逃出去吧。”" wp=A
    - Attached: Unit:SQD@(134,122)

### FOEEND — Foehn Epilogue ()
- Source: `expandmo97.mix/FOEEND.MAP`
- Stats: 69 triggers, 16 text actions, 18 secret/easter-egg candidate triggers, 76 custom INI sections
- **Local Variables (`[VariableNames]`)**:
  - Var 0: `TimeFreeze,0` (set=0, clear=0, check=9)
- **Candidate Secret / Easter Egg / Lore Triggers**:
  - `[01000010] [2] 03: View Chinese LB - Text10` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["0"]
    - Action: Action#112 (112) p1=0 p2=0 wp=BQ
    - Action: Enable Trigger... (53) p1=2 p2=01000012 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=0 wp=GL
    - Action: Reveal all map (16) p1=0 p2=0 wp=A
    - Action: Text Trigger... (11) CSF[`mission:foeend10`] EN="We don't yet fully understand the nature of this phenomenon or what truly transpired." ZH="“我们” 尚未完全了解这种现象的本质， 也不清楚到底发生了什么。" wp=A
    - Action: Change House... (14) p1=0 p2=5 wp=A
    - Action: Reinforcement (Team)... (7) Team=01000143(Fox 139) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000144(Fox 140) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000145(Fox 141) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000146(Fox 142) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000142(DESOR Patrol) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000147 wp=A
    - Attached: Structure:GACNST@(245,99)
  - `[01000012] [2] 04: View Pacific WC - Text11` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Action#112 (112) p1=0 p2=0 wp=ML
    - Action: Enable Trigger... (53) p1=2 p2=01000014 wp=A
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Move camera to waypoint... (48) p1=0 p2=0 wp=MK
    - Action: Text Trigger... (11) CSF[`mission:foeend11`] EN="We have resources to grow, but eventually We will have to step into the lost world." ZH="这里有足够的资源供 “我们” 发展， 但终有一天， “我们” 会回到那已经遗失的世界。" wp=A
    - Action: Change House... (14) p1=0 p2=2 wp=A
    - Action: Destroy Trigger... (12) p1=2 p2=01000147 wp=A
    - Action: Create Team... (4) Team=01000165(Kappa to 145) wp=A
    - Action: Create Team... (4) Team=01000166(Kappa to 146) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000167(Diver to 148) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000168(Suppressor Patrol) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000228(Diver to 238) wp=A
    - Attached: Structure:GACNST@(250,104)
  - `[01000014] [2] 05: View American HH - Text12` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["12"]
    - Action: Action#112 (112) p1=0 p2=4 wp=AN
    - Action: Move camera to waypoint... (48) p1=0 p2=0 wp=HD
    - Action: Play sound effect... (19) p1=7 p2=CameraSwitch wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000381 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000344 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000544 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000180 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000362 wp=A
    - Action: Text Trigger... (11) CSF[`mission:foeend12`] EN="With Our aid, this improbable union of nations has survived to fight another day." ZH="在 “我们” 的帮助下， 这个原本几乎不可能成立的联盟幸存了下来， 为遥远的未来而战。" wp=A
    - Action: Change House... (14) p1=0 p2=0 wp=A
    - Action: Create Team... (4) Team=01000189(Abrams to 155) wp=A
    - Action: Create Team... (4) Team=01000192(Abrams to 156) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000193(Warhawk to 157) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000194(Warhawk to 163) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000197 wp=A
    - Action: Create Team... (4) Team=01000195(Diverbee Produce) wp=A
    - Attached: Structure:GACNST@(255,109)
  - `[01000018] [1] 09. Leaders Out` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["2"]
    - Action: Reinforcement (Team)... (7) Team=01000007(Yunru) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000008(Rashidi) wp=D
    - Action: Reinforcement (Team)... (7) Team=01000009(Huntress) wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000342 wp=A
  - `[01000028] [1] 11c: Text07` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`mission:foeend07`] EN="YUNRU: \"Siegfried's notes were correct, but.. did we overdo it?\"" ZH="云茹： “西格弗里德的笔记无疑是正确的， 但是... 该不会是我们令机器超载的力度过头了吧？ ”" wp=A
  - `[01000066] [1] 02-2: Team 2` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["28"]
    - Action: Reinforcement (Team)... (7) Team=01000059(Shadow) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000058(Tyrant) wp=JF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000058(Tyrant) wp=JI
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000058(Tyrant) wp=EE
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000058(Tyrant) wp=KZ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000058(Tyrant) wp=KP
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000058(Tyrant) wp=JE
  - `[01000197] [2] 02f: Spawn structures 2` (house=Guild2, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=HS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAPOWR wp=HZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=IA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAPOWR wp=IL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NADRON wp=KQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NADRON wp=KW
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GASNPR wp=KX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GASNPR wp=JZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASPOT wp=KA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASPOT wp=KB
    - Action: Destroy attached object (32) p1=0 p2=0 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000199 wp=A
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CASOLR wp=NQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CASOLR wp=NR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CASOLR wp=NS
    - Attached: Structure:NAFLAK@(170,152), Structure:CAFORT@(150,166), Structure:NAHAMM@(165,163), Structure:NAHAMM@(172,141), Structure:NAFLAK@(167,138), Structure:NAHAMM@(165,135)
  - `[01000199] [2] 02g: Spawn structures 3` (house=Guild2, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=LZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=MX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=LF
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=MW
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=MY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=MZ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=NA
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=NL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAVENT wp=NM
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAVENT wp=NN
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAVENT wp=NO
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=CAVENT wp=NP
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=NE
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=ND
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=NT
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=ATESLA wp=NU
    - Action: Enable Trigger... (53) p1=2 p2=01000202 wp=A
  - `[01000202] [2] 02h: Spawn structures 4` (house=Guild2, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=NV
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANANA wp=OX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAP wp=OY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANANA wp=OW
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=OV
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=OU
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000204(Infector East) wp=OG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000204(Infector East) wp=OL
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000208(Future X-0 East) wp=OJ
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000208(Future X-0 East) wp=OF
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000209(Future Alpha East) wp=OH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000209(Future Alpha East) wp=OI
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=NW
  - `[01000227] [1] 08b. SC Make Allies` (house=ScorpionCell, disabled=true)
    - Event: Any Event (8) params=["3"]
    - Action: Make Ally... (37) p1=0 p2=10 wp=A
    - Action: Make Ally... (37) p1=0 p2=3 wp=A
    - Action: Make Ally... (37) p1=0 p2=1 wp=A
    - Action: Make Ally... (37) p1=0 p2=9 wp=A
  - `[01000253] [2] 06-4: Text16` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["6"]
    - Action: Text Trigger... (11) CSF[`MISSION:FOEEND16`] EN="YUNRU: \"We might be. I feel the warmer winds are yet to come..\"" ZH="云茹： “我想可能会更久， 距离 ‘焚风’ 重归大地还需要更多时间...”" wp=A
  - `[01000340] [1] 08a. PC Make Allies` (house=PsiCorps, disabled=true)
    - Event: Any Event (8) params=["3"]
    - Action: Make Ally... (37) p1=0 p2=10 wp=A
    - Action: Make Ally... (37) p1=0 p2=3 wp=A
    - Action: Make Ally... (37) p1=0 p2=1 wp=A
    - Action: Make Ally... (37) p1=0 p2=9 wp=A
  - `[01000344] [2] 02b: Spawn2` (house=Guild2, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Reinforcement (Team)... (7) Team=01000185(Tanya) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000201(Huntress P2) wp=AM
    - Action: Reinforcement (Team)... (7) Team=01000108(Yunru P2) wp=BD
    - Action: Reinforcement (Team)... (7) Team=01000109(Rashidi P2) wp=MQ
    - Action: Reinforcement (Team)... (7) Team=01000085(Mastodon North) wp=HG
    - Action: Reinforcement (Team)... (7) Team=01000170(Mastodon South) wp=AS
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000086(Gharial) wp=MH
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000086(Gharial) wp=JG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000087(Tarchia) wp=MG
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000087(Tarchia) wp=JH
    - Action: Reinforcement (Team)... (7) Team=01000210(DESOR P2) wp=OM
    - Action: Reinforcement (Team)... (7) Team=01000237(RIOT P2) wp=ON
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000212(Knight East) wp=OO
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000212(Knight East) wp=OP
    - Action: Reinforcement (Team)... (7) Team=01000238(SCRG P2) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000239(SNIPE P2) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000240(SUPR P2) wp=A
  - `[01000355] [1] 11: Move to Paradox Again - Text05` (house=UnitedStates, disabled=true)
    - Event: Elapsed Time... (13) params=["15"]
    - Action: Move camera to waypoint... (48) p1=0 p2=2 wp=YA
    - Action: Enable Trigger... (53) p1=2 p2=01000357 wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000359 wp=A
    - Action: Text Trigger... (11) CSF[`mission:foeend05`] EN="The question remains how well and how long We can maintain this effect for." ZH="问题在于， “我们” 能否让这种效果恒久存在。" wp=A
    - Action: Enable Trigger... (53) p1=2 p2=01000026 wp=A
  - `[01000362] [2] 02e: Spawn structures` (house=Guild2, disabled=true)
    - Event: Any Event (8) params=["0"]
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAPB wp=JY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAWEAPB wp=JX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GAMERC wp=LX
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=LQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=LR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=LS
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=FAPOST wp=MN
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GASCEA wp=LY
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAEMPS wp=NG
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=FK
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=FL
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NAINDP wp=FR
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=GB
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NANRCT wp=FT
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASPOT wp=GJ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GASNPR wp=HQ
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=GASNPR wp=HP
    - Action: Ares/MO: Build/Grant Tech (125) p1=10 p2=NASPOT wp=HR
  - `[01000458] [1] 06. BLUE - Text03` (house=Special, disabled=true)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: All Change House... (36) p1=0 p2=10 wp=A
    - Action: Text Trigger... (11) CSF[`mission:foeend03`] EN="YUNRU: \"All right, here it comes! Ignition!!\"" ZH="云茹： “就是现在 ！ 启动 ！”" wp=A
  - `[01000544] [2] 02c: Spawn3` (house=UnitedStates, disabled=true)
    - Event: Any Event (8) params=["10"]
    - Action: Reinforcement (Team)... (7) Team=01000216(Nuwa South) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000177(Bison North) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000178(Bison South) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000171(Cavalier North) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000172(Cavalier South) wp=A
    - Action: Reinforcement (Team)... (7) Team=TM_USA_01(Abrams North) wp=A
    - Action: Reinforcement (Team)... (7) Team=TM_USA_G58(Abrams South) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000179(Nuwa North) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000244(Carville) wp=A
    - Action: Reinforcement (Team)... (7) Team=01000250(Humvee West) wp=A
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000248(Allgen West) wp=J
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000248(Allgen West) wp=K
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000249(Sovgen West) wp=H
    - Action: Reinforce (Team) At Waypoint... (80) Team=01000249(Sovgen West) wp=I
  - `[01000626] [1] 01: Move to Atomheart` (house=UnitedStates, disabled=false)
    - Event: Elapsed Time... (13) params=["1"]
    - Action: Move camera to waypoint... (48) p1=0 p2=1 wp=V
    - Action: Enable Trigger... (53) p1=2 p2=01000332 wp=A
    - Action: Create Team... (4) Team=01000038(Cata Push Front) wp=A
    - Action: Create Team... (4) Team=01000033(Epsilon Push Front 1) wp=A
    - Action: Reveal all map (16) p1=0 p2=0 wp=A

