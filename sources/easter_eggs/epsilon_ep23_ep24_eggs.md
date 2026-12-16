# Epsilon & EP23/EP24 Deep-Trigger Easter-Egg Forensic Report

> **Scanner:** `scripts/scan_eggs_epsilon.mjs` | **Structured Data:** `sources/easter_eggs/epsilon_ep23_ep24_eggs.json`  
> **Scope:** All **43 Epsilon `.MAP` files** (`12 Act I` + `12 Act II` + `6 SpecOps` + `12 Co-Op` + `EPSEND.MAP`), unpacked directly from `D:\Mental Omega\expandmo95..99.mix` and `D:\Mental Omega\MapsMO\Cooperative\`, cross-referenced with EN/ZH CSF string tables (`en_ra2md`, `en_stringtable00/01`, `zh_ra2md`, `zh_stringtable09..11`), `rulesmo.ini`, and `moapyr.fandom.com` lore/trivia.

---

## 1. Executive Summary & Forensic Metrics

In *Mental Omega* (3.3.5–3.3.6), every playable campaign, Special Operations, and Co-Op mission embeds at least one hidden **Easter egg** marked by the canonical audio signature `Action 19: PlaySound("CoreDestroyed")`. Deep-scanning the raw INI/trigger graphs of all **43 Epsilon maps** confirms:

| Metric | Count | Notes |
| --- | ---: | --- |
| Total Epsilon `.MAP` files scanned | **43** | 12 Act I, 12 Act II, 6 SpecOps, 12 Co-Op, 1 Ending (`EPSEND.MAP`) |
| Playable missions with verified `CoreDestroyed` Easter eggs | **42 / 42** | 100% coverage (`EPSEND.MAP` is a non-interactive epilogue cutscene) |
| Total `CoreDestroyed` jingle triggers | **75** | Highest density in `EREALITY` (9) and `EMIGDAL` (6) |
| Total `Action 108` (`Spawn Crate`) triggers | **181** | Hidden & milestone supply/tech/money/veterancy crates |
| Total keyword-matched secret/puzzle/egg triggers | **956** | Dominated by `EREALITY` (462) and `EMIGDAL` (144) |
| Disabled / unreachable orphan text triggers | **10** | Mostly debug/scrapped objectives (`ESPLIT`, `EFIELDS`, `EGODSEND`, etc.) |
| Unused mission-prefixed CSF strings | **86** | Includes cut dialogue, alternate victory/failure lines, & `ESHIP`'s 41 scrapped `battleship*` strings |

---

## 2. Surgical Deep Inspection I: `EREALITY.MAP` (EP23 — *Reality Check*)

`EREALITY.MAP` (`expandmo97.mix`, 2,183,342 bytes, 2,787 triggers, 77 local variables, 150 TaskForces, 723 TeamTypes) is the psychological crucible of Libra's apotheosis. Beneath the surface narrative of escaping Antarctica and slaughtering her 20 captured clones ("Sisters"), the map conceals an elaborate web of ciphers, sensory illusions, Moon-callback anomalies, and a full 10-wave *Touhou Project* bullet-hell duel against the **Stalker Commando**.

### 2.1 The 7-Crate Cipher & Exact 4-Warpshop Destruction Sequence
- **Triggers:** `01001513` (`[Crate] Pick 601 Egg`), `01001515` (`602`), `01001517` (`603`), `01001519` (`604`), `01001521` (`605`), `01001523` (`606`), `01001897` (`610`), `01001883..01001895` (`Warpshop 1..4`), `01001899` (`[Crate] Pick All`).
- **Exact CellTag Coordinates (Phase 1):**
  1. `601` at `(241, 87)`
  2. `602` at `(263, 142)`
  3. `603` at `(271, 131)`
  4. `604` at `(133, 179)`
  5. `605` at `(79, 133)`
  6. `606` at `(175, 47)`
  7. `610` spawned at Waypoint `WM` `(156, 203)` only after destroying the 4 Experimental Warpshops in exact order!
- **Warpshop Order Chain (Trigger `Action 53` / `12` state machine):**
  - Initially enabled: **`01001887` (`Warpshop 3`, lower-left)** -> enables `01001885` (`Warpshop 2`, upper-right) -> enables `01001883` (`Warpshop 1`, upper-left) -> enables `01001889` (`Warpshop 4`, lower-right).
  - Any wrong-order destruction fires `01001891`/`1893`/`1895` (`Warpshop * no`), permanently disabling all four Warpshop triggers and locking out the 7th crate.
  - Correct sequence (`3 -> 2 -> 1 -> 4`) fires `01001889`: spawns crate type `18` at Waypoint `WM`, sends Radar Event at `WM`, and enables `01001897` (`[Crate] Pick 610 Egg`).
- **Mechanism & Cryptic Line:** Each of the 7 egg crates plays `CoreDestroyed` and spawns 1 invisible `MDUMMY1` (`TeamType 01001512`). When `MDUMMY1 == 7`, trigger `01001899` (`[Crate] Pick All`) sets `Var 38 (Extra Stage) = 1` and displays `mission:erealityEX:01`:
  > *"7 crates, 7 words, one sentence. Libra has read it out loud through the radio.."*  
  > （ZH：*“7个工具箱，7个词，1句话。天秤通过无线电将它大声念了出来……”*）

### 2.2 The 10-Wave Stalker Commando Bullet-Hell Trial (`EX-00`..`EX-10`)
- **Trigger Chain:** `01003589` (`EX-00 Intro 00`) through `01004403` (`EX End 3`), plus `01004505..01004507`.
- **Arena & Engine Hacks:**
  - `01003591` spawns 16 `FAPOST` perimeter posts (`OT..OZ, YV..ZE`); `01003593` spawns **Stalker Commando** (`TeamType 01001937`, House `Extra1`) and shifts map ambient lighting (`Action 142/143/144` = `92 / 100 / 125` — an eerie crimson-violet twilight); `01003606` switches BGM to **`Relativity`**.
  - **Custom Danmaku Units:** `BULLET1` (`Bullet Slow`, Speed 10, `AttachEffect.Animation=STAKNERF`) and `BULLET2` (`Bullet Fast`, Speed 20, `AttachEffect.Animation=STAKFIRE`), using `SP_BlimpBomb` / `AircraftDeathWeapon`.
  - **Touhou Mechanics Rebuilt in RA2 Triggers:**
    - *Focus / Slow Mode (`Var 57`):* Deploying Libra (`LIBRA4`) slows her movement speed while accelerating the wave countdown timer when she attacks Stalker (`mission:erealityEX:06`).
    - *Spell Card Timer (`mission:erealityEX:11`):* `"This wave will end in:"`
    - *Life Stock (3 default, max 4 via `01003637..3643`)* & *Domination ("Bomb") Stock (`01003647..3684`, `01004505..4507`)*, visually represented by spawned tokens (`TeamType 01003627 -> 01003634`, `01003629 -> 01003636`).
    - *Extend / Spell Card Bonus (`01003645` `[EX Card-Get]`):* Plays `Bonus` sound; clearing 3 waves with no hit and no Domination awards an extra Hit Point (`EX Life Fragment 1..4`); clearing 1 wave perfectly awards an extra Domination (`EX Bomb Fragment 1..2`).
    - *Wave 9 (`01004305` `EX-09 Init`):* Stalker turns invisible/untargetable (`"WARNING - Stalker Commando has hidden himself! You can only avoid the bullets."`) while firing `D_TE_001..080` patterns.
    - *Wave 10 (`01004393` `EX-10 Init` -> `01004395..4403` `EX End 1..3`):* Surviving all 10 waves **maximizes all 10 Power and Mental Boosts** (`Full Talent`, `Var 73`) and prompts Stalker's rare praise:
      - `EX-00 Intro 04/05`: `???: "You have summoned me, but is now truly the best time for that?"` / `"Fine then. Perhaps this challenge is what you need to evolve."`
      - `EX End 1..3`: `STALKER: "You have perfect control over this body. You are truly Yuri's best."` / `"Soon the world will be at your fingertips."` / `"Now go."`
    - **Unused CSF "No-Miss No-Bomb (1cc)" Line:** `mission:erealityex:35` exists in CSF (`en_stringtable01.json`) but is unreferenced by any trigger:
      > *"You've completed this challenge with no damage or Domination used. Remarkable."*

### 2.3 Destroying Yuri's Busts (`[Crate] Statue 1..3` & Sight/Range Ascension)
- **Triggers:** `01004920..4926` (`Statue 1/2 Destroy`), `01004891..4893` (`Statue 3 Destroy`), `01004883/4885/4895` (`Statue 1..3 Crate Pick` at cells `246,110`, `154,128`, `180,83`), `01004901/4903/4905` (`Statue Sight 1..3`).
- **Mechanism:** Destroying three abandoned **Yuri's Busts** (`Action 32`) drops special drug crates (`BeaconPlaced`). Picking them up transforms Libra sequentially (`LIBRA1 -> LIBRA6 -> LIBRA7`), permanently expanding both her **Sight** and **Attack Range**:
  - `mission:erealityP1:71`: *"With the special drug from this crate, Libra's sight has been increased."*
  - `mission:erealityP1:72`: *"With her sight maximized, Libra's range has now also become greater."*

### 2.4 Phase 2 & Phase 3 Hidden Anomalies (Moon Gravity, Subterranean Wormholes, Thor Drones)
- **Moon Gravity Anomaly (`01004419` `2-1 Egg Gravity Enable`):**
  - Destroying all 8 invisible `MDUMMY3` (`Gravity Dummy`, `Armor=sp_grav2`, `AttachEffect.Animation=CHRONOWELL`) placed inside Phase 2 wreckage fields triggers `CoreDestroyed`, alters gravity physics, and reveals a curious neutral **`CABRFLG` (Brazilian Flag)** at `(235, 167)`!
  - `mission:erealityP2:23`: *"Looks like Libra's powers have altered the gravity here, just like on the Moon."* (Direct callback to EP12 *Moonlight*!)
- **Subterranean Rock Wormholes (`01004704` `3-Egg Enable` & `01004706` `3-Egg 692-693`):**
  - Destroying a cluster of 10 `CARCK01..06` rocks at `(130..133, 311..313)` and `(207..209, 235..237)` triggers `CoreDestroyed`, spawns wormhole portals at Waypoints `ZQ` and `ZR` on a **120-second cooldown** (`"Wormholes will reopen in:"`), and reads `mission:erealityp3:29`:
    > *"It appears there are some sort of wormholes under these rocks. Very bizarre."*
- **Salvaged Thor Drones (`01004811` `2-Bolt Text`):**
  - `mission:erealityP2:54`: *"LIBRA: 'It seems some of the drones from these Thors can still be used.'"*

### 2.5 Ascetic / Pacifist & Orphaned Conditionals
- **No-Crates Run (`01004855` `4-0 No Crates` & `01004857` `4-0 No Crates no`):**
  - If Libra finishes Phase 3 without picking up any supply crates (`01004857` never disables `01004855`), Phase 4 triggers `mission:erealityP3:34`:
    > *"There was plenty of supplies to gather there. How unusual you picked none."*
- **Orphaned / Broken "No-Talent" Run Trigger (`01004423` `4-0 No Talent`):**
  - Trigger `01004423` checks `Var 6 (Talent Left 1) == 0` and `Var 11 (Talent Right 1) == 0` at Phase 4 start and fires `mission:erealityT:24` — which is **MISSING** from CSF! However, `en_stringtable01.json` contains the orphaned key `mission:erealityt:notalent`:
    > *"Most curious. Thanks to you Libra has finished her path without boosting her powers."*
  - **Forensic Conclusion:** The trigger key `mission:erealityT:24` was renamed to `mission:erealityt:notalent` in CSF during localization without updating the `.MAP` trigger, leaving a real, playable-in-spirit ascetic Easter egg stranded in the code!

### 2.6 Psychological Horror, Dune Echoes, & Local Rule Dissection
- **Allied Panic Choir (`1-Panic 91..224`, `1-Panic Final 1..2`):** As Libra slaughters her clones in Phase 1, Allied SEALs, Siege Cadres, Riot Troopers, and Suppressors broadcast escalating panic:
  - `mission:erealityP1:53`: *"NAVY SEAL: 'She's here! Don't come any closer, you freak of nature!'"*
  - `mission:erealityP1:61`: *"NAVY SEAL: 'I can't tell if it's blood or if the sky is turning red! This is a nightmare!'"*
  - `mission:erealityP1:62`: *"SUPPRESSOR: 'Do our bullets even graze her? We need the chrono weapons!'"*
- **Dune Intertextuality (`1-2 Intro 02` & `3-1 Obj Complete Text1`):**
  - Libra quotes Frank Herbert's *Litany Against Fear* verbatim (`mission:erealityP1:22`): *"Fear is the mind-killer. They must all go, so only I will remain."*
  - Upon slaying Norio Tomokawa (`mission:erealityP3:19`), she echoes *Dune* again: *"You could have joined us, warrior, and yet you chose the little-death."*
- **Local Rule Templates (`LIBRA1..8`, `LIBRC`, `LIBRD`, `PENTCLEG`, `CIVPX1..7`):**
  - Libra cycles through **10 distinct unit entries** (`LIBRA1..8`, `LIBRD`, `LIBRC`) to represent Phase 1 Hover (`LIBRA1`), Phase 2 Chrono Backpack (`LIBRA2`), Rage (`LIBRA3`), Danmaku Focus (`LIBRA4`), Sight Upgrades (`LIBRA6`, `LIBRA7`), and `5` Phase-1 crate powerups (`C_BARRIER1/2`, `C_DRUGS1/2`, `C_RING1/2`, `C_RAGE`, `SP_BFRT` Battle Tortoise, `SP_MARA` Marauder, `SP_HOWI` Zephyr Artillery).
  - The teleporting Allied Commander (`PENTCLEG`, `UIName=Name:PENTGENX`) carries `InhibitorRange=1`, `Teleporter=yes`, `Locomotor={4A582747-...}`, and `TARGETMARK` AttachEffect.

---

## 3. Surgical Deep Inspection II: `EMIGDAL.MAP` (EP24 — *Babel*)

`EMIGDAL.MAP` (`expandmo99.mix`, 2,966 triggers, 89 local variables, 426 TaskForces, 1,044 TeamTypes) is the grand finale of Epsilon Act II, running simultaneously with Allied Mission 24 (*Hamartia*). Originally titled *Migdal Bavel* (Hebrew: מִגְדַּל בָּבֶל, "Tower of Babel"), it divides into **7 Stages** (`mission:babels01..07`: *The Chase*, *The Defense*, *The Nexus*, *The Stalemate*, *The Weapon*, *The Giant*, *The Truth*) and hides a **5-egg meta-progression** that rewards elite **Salamanders** in Stage VII, plus an entire labyrinthine **Pocket Dimension** inside the Paradox Engine.

### 3.1 The 5 Meta-Eggs & 4 Elite Salamanders (`01004397..01004403`)
Solving **Egg #5** (`Var 62: Egg - [PE Phase] GET`, behind the 15-tile color gate in Stage V) acts as the **master key**; for each of Eggs #1–#4 also earned, Stage VII (`01004397..01004403`) deploys an elite computer-controlled **Salamander** (`SALA`, `Armor=sp_basil`, `EMP.Threshold=no`, TeamTypes `01004332..01004335`) and fires `01004460` (`CoreDestroyed` + `mission:babel099`: *"Your previous discovery has made us stronger in this final moment."*):

| # | Variable | Trigger(s) | Exact Condition & Reward | Exact CSF Line |
| --- | --- | --- | --- | --- |
| **1** | `Var 58` (`Egg - [Never Use] GET`) | `01003138` -> `01003140` | Reach the Tower (`Var 8`) in Stage I/II with `Var 35 (Never use Omega Storm) == 1`, `Var 36 (Never use Omega Blast) == 1`, and `Var 87 (Never use Anti Gravity) == 1`. Unlocks **Salamander #1**. | `mission:babel062`: *"You've managed to get Libra to the Tower without using her skills. Commendable."* |
| **2** | `Var 60` (`Egg - [Bear Battery] GET`) | `01003455` -> `01003457` -> `01003459` -> `01003461` | In Stage II/III, destroy `CAFORT` at `(235, 182)`, spawning 3 anomalous Polar Bears (`POLARB`, TeamType `01003454`) at Waypoints `NW, NX, NY` (marked by abnormal red tiles). Selecting one prints `babel085`; killing all 3 grants **`+666` Power** (`Action 146: 11, 6, 666`) & unlocks **Salamander #3**. | `babel085`: *"Did this polar bear arrive here with the Allies? There's no other explanation.."* / `babel086`: *"Something is very off about these polar bears. Eliminate them just in case."* |
| **3** | `Var 78` (`EGG - [Single Star] GET`) | `01000398` (`[Ob4-LVPR1] EGG - All Eliminated before PE Left`) | In Stage IV (`Var 23`), eliminate **every** `ATHOR` (Thor Gunship), `ACRYO` (Cryocopter), and `ACOMA` (Comanche) escorting the Paradox Engine before it retreats. Unlocks **Salamander #4**. | `mission:babel087`: *"Now the Paradox Engine is only the army of one. Continue the pursuit!"* |
| **4** | `Var 59` (`Egg - [7 Speeder] GET`) | `01003114..3128` -> `01003130` -> `01003132` | In Stage V (`Var 22`), control/maintain `3 YATECH` (Pandora Hubs), `4 YAAIRF` (Aeroflots/Airpads), `2 YAMREF` (Refineries), and `6 YAWEAP` (War Factories) (`Base Mixtures 1..4`). Spawns **7 elite Speeder Trikes** (`01003107..01003113`) & unlocks **Salamander #2**. | `mission:babel062b`: *"You've proven yourself. These 7 elite Speeder Trikes will answer to you directly."* |
| **5** | `Var 62` (`Egg - [PE Phase] GET`) | `Z_R/G/B/Y/C/P/W____` -> `Z_END_W` -> `01003517` (`[Ob6-3] Egg Get`) | Solve the **15-Tile Color Gate** in Stage V's pocket dimension and step inside the secret chamber (cellTag `01003518`, 6 cells) containing **captured Epsilon Bio Tanks**! Required master key for Salamanders #1–#4. | `mission:babelb:31`: *"INFILTRATOR: 'This place is playing tricks on my mind. Are those our Bio Tanks?'"* |

### 3.2 Stage V: The Paradox Engine's Pocket Dimension (`Ob6-1`..`Ob6-3`)
Inside the Paradox Engine's folded spatial pocket, the mission temporarily transforms into a multi-stage stealth & logic puzzle using up to 3 Infiltrators (each equipped with a one-time Shadow Ring):

1. **Warp Circuit Symmetry & Linked-Grid Puzzles (`S_WIN_1` & `C_W____`):**
   - Left chamber (`Ob6-1`/`Ob6-2`): Rotate two energy arrows (`mission:babelb:39..42`) and mirror two Warp Circuit grids into bilateral symmetry (`mission:babelb:14..16`).
   - Right chamber (`Ob6-2`): Shut down a linked-toggle lights-out grid where altering one node flips adjacent nodes (`mission:babelb:18..20`).
   - *Cryo-tank Sabotage Distraction (`01003551..3561`):* Plant a C4 charge on cryotanks and detonate it (`mission:babelb:35`) to lure patrolling Robot Tanks away.
2. **4-Key Arrow QTE (`QTE_U/D/L/R_Special`):**
   - Implemented via **4 custom HunterSeeker SuperWeapons** (`SidebarPCX=arruicon.pcx`, etc.) targeting `CACRSS2` at `(157, 78)`. When `Q_ON___` fires, the player must click the matching arrow superweapon as panels flash; on Mental/Hard difficulty the interval tightens (`Q_END_1`: *"The time interval has decreased! It might be a security system. Be careful."*). Mistakes summon Robot Tanks (`mission:babelq:07..08`).
3. **10-Digit Randomized Pocket Dimension Password (`Pass_O` & `Pass_I`):**
   - Infiltrating the Assembly (`01003495`) starts `P_O_BEG`, decoding a **10-digit randomized code** (`mission:babelpw:21`: *"Decoding has begun - the password consists of 10 digits."*) digit by digit (`mission:babelpw:01..10`: `"Next digit: 0..9"`). Leaving the Assembly pauses decoding (`Var 75`, `01004128`).
   - Inputting uses **10 numeric HunterSeeker SuperWeapons** (`P_01_Special..P_10_Special`, `SidebarPCX=no01icon.pcx..no10icon.pcx`) targeting `CACRSS1` at `(151, 72)`. Each input spawns `P_P_01..10` and compares against the generated `P_T_01..10` unit counters (`P_I_00E..99S`). Any wrong digit sets `Var 76 (Wrong Password) = 1`, prints `"The password is wrong!"`, and alerts Robot Tanks (`mission:babelpw:23..26`).
4. **The 15-Tile Color Gate (`Z_*` — *"1 + 2 = 3?"*):**
   - Guarded by 7 colored beacons (`SP_GAPOST1..7`: Red `Z_R____`, Green `Z_G____`, Blue `Z_B____`, Yellow `Z_Y____`, Cyan `Z_C____`, Purple `Z_P____`, White `Z_W____`).
   - Trigger `01003507..3511` (`[Ob6-3] Egg Hint 1..3`) hints:
     - *"Another gate, an unusual one - it requires a sequence of 15 inputs."*
     - *"There are color coded Panels nearby. I've seen colors here before.."*
     - *"Something's written. 1 + 2 = 3? What? Such advanced science."*
   - Reaching `Z_CNT == 15` (`Z_END_W`) opens the gate (`"This vexatious gate has finally opened! Let's see what's behind it.."`), revealing **Epsilon Bio Tanks** trapped inside the Allies' pocket dimension (`01003517` `CoreDestroyed` + `Var 62 = 1`).
5. **Hidden Stage V Skip Node:**
   - Unused/alternate CSF keys `mission:babelb:50` & `53` allow an optional skip where the Infiltrators proceed autonomously (`"If you wish the Infiltrators go on their own and skip this stage, activate this node."` / `"Are you sure you want to let the Infiltrators go? Access the Panel again to confirm."`).

### 3.3 Stage VI/VII Hidden Events, Climax Voice & Hivemind Choir
- **`LOG1` Counter (`01004599` `[Ob7-Paradox] 13+++. Used 30 Times`):**
  - Counts `LOG1 >= 30` (`Armor=special, Image=dummy`, spawned via `HunterSeeker.Type=LOG1`) and sets `Var 86 (Used 30 Times) = 1`, which is required alongside `Var 85 (Paradox Critical)` to fire `01004602` (`[Ob7-Paradox] 14. Ending`).
- **Hidden 18-Minute Defensive Delay & Bad Ending (`01004892..4902`):**
  - If Stage II's defensive warfare drags past `1,080s` (18 minutes), `[Hidden Events] Defensive Warfare > 18min` accelerates the Paradox Engine's arrival (`Action 146` timer shift `23333`) and can trigger `[Hidden Events] Bad Ending` (`mission:babel130c`: *"It's impossible for us to repel the Engine's attack again - MISSION FAILED"*).
- **The Phantom Voice (`01004581` `[Ob7-Paradox] 12++. The End Enable`):**
  - As Libra reaches the Mental Omega Device (`LIBRAE`: *"Libra (Ascension)"*) to unleash her final psionic burst, an unnamed voice speaks (`mission:babel118`):
    > **`???: "Do it now. Unleash all of your psionic power on our enemies!"`**
  - Whether Yuri's psychic echo across the global Beacon network from Moscow, or the Proselyte's own telepathic command, the attribution `???` deliberately blurs Yuri's presence at the instant of his death in `SOVEND`/`MO`.
- **The 8-Unit Hivemind Choir (`E_T_1..8` `mission:babelend:11..18`):**
  - During `Final Stage: The Truth`, 8 Epsilon archetypes speak in unison as Libra ascends (`STALKER`, `VIRUS`, `EPSILON ELITE` x3, `ENGINEER`, `REPULSOR`, `INITIATE`), culminating in Libra's exchange with the **silent Proselyte** (`E_P_2..7`):
    - `THE PROSELYTE: "..."` (`mission:babelend:22`)
    - `LIBRA: "Maybe he believed the truth of the Hivemind would bring him back."`
    - `LIBRA: "But if it doesn't.. we will shape the world according to his vision."`

---

## 4. Surgical Deep Inspection III: `EPSEND.MAP` (Epsilon Ending)

`EPSEND.MAP` (`expandmo97.mix`, 86 triggers, 0 `CoreDestroyed` eggs) stages a **7-vignette world panopticon** (`A` London Parliament, `B` Istanbul, `C` Sydney, `D` Argentina, `E` China, `F` New York City, `G` Desert) accompanied by theme `GodsendB`.
- **Symbolic Props:** 4 `NACLON` Cloning Vats at `(115..119, 93..101)`, 2 `DISK` Floating Discs at `(222,153)` & `(229,166)`, and **4 `STALKER` Commandos** standing vigil at `(132..149, 161..167)`.
- **The Final Secret (`01000243` `Y-Final Text`, `mission:epsend16`):** After the Proselyte celebrates inheriting Yuri's global Hivemind (*"Everything has gone as Yuri has foreseen. His legacy is now all yours to continue."*), a quiet, unattributed final whisper — **Libra** (or the dying residue of her individuality inside the Tower) — breaks the triumph:
  > **`"No.. I'm sorry, Proselyte.. but this.. is too much. I need to rest. I must finally rest..."`**

---

## 5. Complete 40-Map Epsilon Easter-Egg Ledger (Act I, Act II, SpecOps, Co-Op)

Every remaining playable Epsilon mission (`40` maps outside `EREALITY`/`EMIGDAL`) has been verified with raw `.MAP` trigger evidence:

### 5.1 Epsilon Act I (12 Missions)
| Order | ID | Name | Verified `CoreDestroyed` Trigger(s) & Key Hidden Content |
| ---: | :--- | :--- | :--- |
| 1 | `EPEACE` | Peacekeeper | `[Other] Orange Quest Fin` (cell trigger) + unused CSF `mission:epeace:wut` (*"An Allied Engineer has taken out our communications..."*) + `unit:TRASH@(105,183)` |
| 2 | `EACCEL` | Accelerant | `[OTHER]/Wandering Cows` (60 cells -> crate) & **`[OTHER]/Ripper Roo`** (2 crates; *Crash Bandicoot* nod) |
| 3 | `ESCRAP` | Scrapyard | `[OTHER]/Hyenas End` (`HYENA` destroyed -> 3 crates) + 2 `CALUNR02` Lunar Flags |
| 4 | `ESHIP` | Shipwrecked | `[OTHER]/Big Palm Docks` (`CADOCK@92,183` -> crate) + Secret Lab `CASLAB@104,17` + **41 scrapped `mission:battleship01..40` strings** (an early Allied/Co-Op Bordeaux Trident mission draft) |
| 5 | `EHUMAN` | Human Shield | `[OTHER]/Hot Dogs Dead` (`CAMSC01@67,143` hot dog stand destroyed) |
| 6 | `ELAND` | Landlocked | `[OTHER]/Flag Splatter` (`CALUNR02 == 0`, 5 Lunar Flags destroyed) + unused `mission:abadappleland` |
| 7 | `ETHINK` | Think Different | `[OTHER]/mobilEGG` (1 `MGG` Mobile Gap Generator -> 2 crates + foreshadowing line: *"There is still potential in an idea of a mobile jammer. We should explore it in the future."*) |
| 8 | `ELORD` | Warranty Void | **`[OTHER]/Are you here for the girl 3`** (*BioShock Infinite* nod -> crate) + orphan `[TAG]/Objective 1` |
| 9 | `EFIELDS` | Killing Fields | **`[OTHER]Five Guys`** (5 `CAFRMB` restaurants -> *"Really? Now? Five of them out? We don't have infinite troops here, you know."*) |
| 10 | `EFOCUS` | Focus Shift | `[Other] Slave Yes` (3 `SLAV` Slaves -> 2 crates) + unused `mission:efocus:barrackslost` |
| 11 | `ESING` | Singularity | `[Other]/Crate Secret` (`CAMSC15 == 0` -> 4 crates) + **11 scrapped `mission:esing:ob3..5*` strings** (cut Malver/Virus/PsiCorps Trooper transport-lure sequence) |
| 12 | `EMOON` | Moonlight | `[Other]Old Demo Truck` (1 `OTRK` -> crate) + **8 `COW`s placed on the Moon** + 8 unused `mission:emoon:*` strings |

### 5.2 Epsilon Act II (10 Missions prior to EP23/EP24)
| Order | ID | Name | Verified `CoreDestroyed` Trigger(s) & Key Hidden Content |
| ---: | :--- | :--- | :--- |
| 13 | `EDILEMMA` | The Conqueror | `[EasterEgg]Wolf 280` (`CAHERT@158,229` -> *"Something is coming out from there! For time's sake take it down, Proselyte!"* + 2 crates) |
| 14 | `EHUEHUE` | Huehuecoyotl | `[Gge]EggoEgg` (8 cells -> 2 crates) |
| 15 | `EBREED` | Memory Dealer | `[Control] - Bloaticks`, `[Egg]/Crypts 1` (`CATRAN01/02`), **`[Egg]/MyM`** (`CACHUR09` + `FIAT@37,90`: **`???: "Zoinks!"`** — *Scooby-Doo* Mystery Machine!) |
| 16 | `EDIVER` | Divergence | `[OTHER]/Demo Takeover` (`NADOME@129,195` -> invulnerable Demo Trucks: *"We've managed to hack both the Iron Curtain and the Demo Trucks with this."*) + `COW@94,182` |
| 17 | `EGODSEND` | Godsend | **`[OTHER]/Not Such Big Ben`** (`CALOND05@61,77` destroyed -> 2 crates) + orphan `[OUTRO]/1.Final Shield Command` |
| 18 | `ELIZARD` | Lizard Brain | `[OTHER]/Beacon and Eggs` (`NAPSYB@171,131` -> 2 crates) + `CAEAST02` Easter Island Moai statues |
| 19 | `EBLOOD` | Dance of Blood | `[Egg] Crate Left` & `[Egg] Crate Right` (`CAGARD` gardens -> 4 crates) + 4 `CAEAST02` Moai statues |
| 20 | `EHEAD` | Machinehead | `[Egg] Crates` (`CABUDD@131,275` Buddha statue -> 2 crates) & `[Egg] Boats` (`FBOAT == 0`) |
| 21 | `ESANDS` | Obsidian Sands | `[OTHER]/Rad Revenge 2` (`MUMY == 0` Mummy) + `Grinder Crate 1..4` |
| 22 | `ETOTAL` | Unthinkable | `[EGG_1]Give a Nuke` (`CABALL@60,87` -> Nuclear strike!) & `[EGG_2]Destroyed the Ship and Give you the Special units` (`CRUISE@152,240`) |

### 5.3 Epsilon Special Operations (6 Missions)
| Order | ID | Name | Verified `CoreDestroyed` Trigger(s) & Key Hidden Content |
| ---: | :--- | :--- | :--- |
| 25 | `ETACI` | Taciturn | `[Crates] Wtfmoney 2` (61 cells) & `[Other] Special Tesla` (22 cells) |
| 26 | `EASHES` | Fallen Ashes | `[Other]Rik's Place` (2 crates), `[Other]Dead Cruiser` (`CRUISE@125,159` -> 3 crates), `[Other]Kamaz Revealer` (3 `HKAMAZ`: *"These three Heavy Kamaz Trucks contained pieces of the full map of the city."*) |
| 27 | `ERAGE` | Blood Rage | `1-Malver Was found` (`???: "Who's that?"` -> crate), `1-Radar Crate-Destroy`, `1-Radar Crate-Capture`, `1-Reinforcements-Hijacker` (30 cells) + 6 `COW`s |
| 28 | `ESPLIT` | Split Seconds | `[Egg] X Killed Alligators` (`ALL == 0` -> *"Proselyte, we're here to kill our enemies. The alligators are not our enemies."*), `[Egg] 2 Capture Temple` (`CAJAPA01`), `[Egg] 7 Super Brute Out` (**Spin Brute**!) + 4 `DEBUG T1..T3` orphans |
| 29 | `ENIGHT` | Nightcrawler | `[Crates] Shadow` (`SHADOWF@103,38` -> *"A Shadow Tank in the Allied ranks! Thief! Fiend! Traitor!"* + 3 crates) |
| 30 | `ESURV` | Survivors | `[Hardcore] 5.Woo Power UP 1` (`MDUMMY1 == 5` -> unlocks **WooLion Trap** support power via Mine Shaft Engineer sequence) |

### 5.4 Epsilon Co-Op Missions (12 Missions)
| Order | ID | Name | Verified `CoreDestroyed` Trigger(s) & Key Hidden Content |
| ---: | :--- | :--- | :--- |
| 31 | `COOP-E01` | Television Lies | `[EGG]/ConYard 2` -> crate |
| 32 | `COOP-E02` | Retaliation | `[EGG]/01` & `[EGG]/02` (`CASHSE01` x 2 -> 4 crates) |
| 33 | `COOP-E03` | Rainmaker | `[EGG]/Destroy` (`GARGAP@92,96` -> 2 crates) |
| 34 | `COOP-E04` | Brain Reset | `[Egg]Destroy` (`CACHUR09@113,126` -> 2 crates) |
| 35 | `COOP-E05` | Rush Tactics | `[Egg]01` (`CAMINE@76,139`) & `[Egg]02` (`CAMINEB@166,79`) -> *"Another Mine Entrance, but it looks like this one is sealed shut."* / *"No luck, Proselytes..."* |
| 36 | `COOP-E06` | The Cardinal | `[Egg] Destroy 2` -> *"This Borillo pilot looked like he was having fun. Too bad it didn't last long."* |
| 37 | `COOP-E07` | Mind Over Matter | `[Egg] Slave P1` & `[Egg] Slave P2` |
| 38 | `COOP-E08` | Monochromatic | `[EGG]/2` (`CABILL08A@120,229` billboard -> 4 crates) |
| 39 | `COOP-E09` | Metaphor | `[Egg] Capture` (`CAKANE02@104,16` **Kane's Pyramid/Temple**!) + Secret Lab `CASLAB@55,87` |
| 40 | `COOP-E10` | Research Stroke | `[EGG]` (30 cells at bottom-right corner -> 2 crates) |
| 41 | `COOP-E11` | Neuromancers | `[Easter Egg] Mummy Get` (`CAEGYP02@75,149` -> spawns `MUMY` -> crate) |
| 42 | `COOP-E12` | Backbitten | `[Egg] 220 P1/P2` & `[Egg] 221 P1/P2` (2 outhouses -> 4 crates) + Secret Lab `CASLAB@122,97` + **Siegfried cameo (`infantry:SIEG@54,114`)** |

---

## 6. Deep Literary & Thematic Dissection Hooks for Novel Integration

The Easter eggs in EP23 (*Reality Check*), EP24 (*Babel*), and `EPSEND` are unusually rich in **diegetic subtext** rather than mere fourth-wall gags. Below are concrete narrative hooks to enrich `chapters/03_epsilon/41_EREALITY.md`, `42_EMIGDAL.md`, and `43_EPSEND.md`:

1. **The 7-Word Radio Whisper & *Dune*'s Litany (`EREALITY`):**
   - *Evidence:* `"7 crates, 7 words, one sentence. Libra has read it out loud through the radio.."` alongside `"Fear is the mind-killer"` and `"you chose the little-death"`.
   - *Narrative Hook:* Frame the 7 crates as fragmented mnemonic caches hidden around the Antarctic research perimeter—each bearing a single word of a compressed psychic mantra. When Libra stitches them together over open comms, the Proselyte hears it not as a game puzzle, but as the moment Libra's fractured mind locks onto a coherent self-concept, purging the terror of her Sisters' deaths.
2. **Stalker Commando's Crimson Trial (`EX-00..EX-10`):**
   - *Evidence:* Ambient lighting shifts to crimson-violet (`92/100/125`), `Relativity` plays, Stalker vanishes in Wave 9, and praises her: *"You have perfect control over this body. You are truly Yuri's best."*
   - *Narrative Hook:* Before Libra marches into Babel, Epsilon's supreme shadow-operative intercepts her in an abandoned test yard—not to betray her, but to force a sensory-overload live-fire crucible. Every incoming projectile ("bullets" slow and fast) tests whether she can suppress panic ("Focus / Slow Mode") and split her awareness without shattering into Rage. Surviving it explains *how* she later endures the Paradox Engine's Time Freeze in EP24.
3. **Shattering Yuri's Busts (`[Crate] Statue 1..3`) & Ascetic Restraint (`No Talent` / `No Crates` / `Never Use`):**
   - *Evidence:* Smashing abandoned statues of Yuri yields sight-and-range-enhancing drugs; skipping crates/boosts/skills earns surprised commentary (`"Most curious..."`, `"Commendable."`).
   - *Narrative Hook:* There is deep Oedipal irony in Libra growing sharper-sighted only when she shatters stone effigies of her "Father." Meanwhile, the ascetic triggers (`No Crates`, orphaned `No Talent`, and Babel's `Never Use`) mirror a cold, surgical discipline—Libra proving she is not merely an addict of Terminus gas and borrowed implants, foreshadowing her final words in `RCKVID`: *"I don't need this anymore."*
4. **Moon Gravity, Rock Wormholes, & Polar Bears (`+666` Power):**
   - *Evidence:* `2-1 Egg Gravity Enable` (`"just like on the Moon"`), `3-Egg Enable` (`"wormholes under these rocks"`), and `Polar Battery` (`+666` Power from 3 anomalous polar bears).
   - *Narrative Hook:* As the Paradox Engine's chronosphere distortions collide with the Mental Omega Device's psionic field over Antarctica, local physics fray at the seams—briefly recreating lunar gravity (echoing EP12 *Moonlight*), tearing micro-wormholes beneath shattered basalt, and displacing three Arctic bears (`POLARB`) across the globe onto crimson-stained ice—a sinister `666` omen of the unnatural apocalypse unfolding at Migdal Bavel.
5. **The Pocket Dimension's Hypocrisy (`1 + 2 = 3` & Captured Bio Tanks):**
   - *Evidence:* Behind the 15-tile Fibonacci/spectral gate (`Z_END_W`) inside the Paradox Engine's pocket dimension (`EMIGDAL` Stage V), Epsilon Infiltrators find their own **captured Bio Tanks** (`"This place is playing tricks on my mind. Are those our Bio Tanks?"`), alongside a **Bank** (`"They stick to their capitalist dreams to the very last."`) and the rebuilt **Chronosphere**.
   - *Narrative Hook:* The Paradox Engine's "pocket dimension" is not a sterile sanctuary—it is a hoarder's vault of stolen war crimes and Allied hubris. Discovering Epsilon's own Bio Tanks weaponized inside the Allies' temporal ark gives the Infiltrators (and the Proselyte) bitter moral fuel—unlocking the 4 elite **Salamanders** (`01004460`) for the final battle.
6. **Yuri's Nameless Echo vs. Libra's Exhausted Silence (`EMIGDAL` Climax -> `EPSEND`):**
   - *Evidence:* `01004581` (`???: "Do it now. Unleash all of your psionic power on our enemies!"`), `E_P_5__` (`THE PROSELYTE: "..."`), and `EPSEND` (`01000243`: *"No.. I'm sorry, Proselyte.. but this.. is too much. I need to rest. I must finally rest..."*).
   - *Narrative Hook:* At the apex of Babel, the command comes from `???`—leaving ambiguous whether Yuri projected his dying will from Moscow's Kremlin or whether the Proselyte/Tower itself spoke in his cadence. And in `EPSEND`, beneath the triumphant tour of a pacified Earth, that hidden closing whisper reveals the tragic price of victory: Libra's mind, forced to carry seven billion enslaved thoughts, quietly collapses into exhaustion.
