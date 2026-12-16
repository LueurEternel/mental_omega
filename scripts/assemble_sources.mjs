import fs from "node:fs";
import path from "node:path";

const PROJECT_ROOT = path.resolve(import.meta.dirname, "..");
const SOURCES_DIR = path.join(PROJECT_ROOT, "sources");
const CSF_DIR = path.join(SOURCES_DIR, "csf");
const INI_DIR = path.join(SOURCES_DIR, "ini");
const LORE_DIR = path.join(SOURCES_DIR, "lore");
const MAPS_RAW_DIR = path.join(SOURCES_DIR, "maps_raw");
const WEB_OFFICIAL_DIR = path.join(SOURCES_DIR, "web_official");
const MISSIONS_OUT_DIR = path.join(SOURCES_DIR, "missions");

const FACTIONS = ["allied", "soviet", "epsilon", "foehn"];
const FACTION_META = {
  allied: {
    index: 1,
    folder: "01_allied",
    name_en: "Allied Nations",
    name_zh: "同盟国联军",
    short_zh: "盟军",
  },
  soviet: {
    index: 2,
    folder: "02_soviet",
    name_en: "Soviet Union",
    name_zh: "苏维埃联盟",
    short_zh: "苏联",
  },
  epsilon: {
    index: 3,
    folder: "03_epsilon",
    name_en: "Epsilon Army",
    name_zh: "厄普西隆军",
    short_zh: "厄普西隆",
  },
  foehn: {
    index: 4,
    folder: "04_foehn",
    name_en: "Foehn Revolt",
    name_zh: "焚风反抗军",
    short_zh: "焚风",
  },
};

const ENDING_IDS = new Set(["ALLEND", "SOVEND", "EPSEND", "FOEEND"]);

const POST_ALIASES = {
  AHEAVENHELL: "post:aheavenandhell",
  AHAMMERFALL: "post:ahammertofall",
  AINSOMNIA: "post:ainsom",
};

const ENDING_LOCATIONS_EN = {
  ALLEND: "The South Pole, Antarctica -> Point Hope, Alaska",
  SOVEND: "Moscow (Boris's statue / Kremlin) & Snowy Cemetery, Russia",
  EPSEND: "Epsilon Headquarters, Antarctica (Mental Omega Device) & Worldwide",
  FOEEND: "Point Hope, Alaska (The Last Bastion)",
};

const ENDING_LOCATIONS_ZH = {
  ALLEND: "南极洲南极点 -> 阿拉斯加希望角",
  SOVEND: "俄罗斯莫斯科（克里姆林宫/鲍里斯雕像）与雪中墓园",
  EPSEND: "南极洲厄普西隆总部（通天之塔）与全球各地",
  FOEEND: "阿拉斯加希望角（最后堡垒）",
};

// ---------------------------------------------------------------------------
// Canonical Chronological Order (43 Allied + 43 Soviet + 43 Epsilon + 8 Foehn)
// Grounded strictly in global_timeline.json and *_timeline.md / *_official.json
// ---------------------------------------------------------------------------
const CANONICAL_TIMELINE_SLOTS = {
  allied: [
    { id: "AREDDAWN", category: "Act1", era: "Third Great War (Act One)", date: "1982-03-08 — Initial Offensive", anchor: "Concurrent with Bleed Red (S01), Golden Gate (S02), Accelerant (E02); right after Peacekeeper (E01)." },
    { id: "AEAGLESFLY", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Retakes Colorado Springs AFB and Stormchild blueprints." },
    { id: "AROADTRIP", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Repels Latin Confederation Jaguar Tank push at Texas border." },
    { id: "COOP-A01", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Immediately after Road Trippin' (A03); concurrent with Heaven and Hell (A04)." },
    { id: "AHEAVENHELL", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Concurrent with Low Rider (COOP-A01); retakes Mayport Naval Yards." },
    { id: "COOP-A02", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "After Low Rider (COOP-A01) and Happy Birthday (S03); before Bad Apple (A05)." },
    { id: "ABADAPPLE", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "NYC recon uncovers Soviet Psychic Beacon." },
    { id: "ABMIND", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "Concurrent with Peace Treaty (S05); Chicago Psychic Amplifier destroyed before MIDAS obliterates Chicago." },
    { id: "COOP-A03", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "After Good Old Times (COOP-A02); European escalation in Athens requested by Nikos Stavros." },
    { id: "COOP-A04", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "After Impersonal War (COOP-A03) and Landlocked (E06); Tunisia." },
    { id: "AHAMMERFALL", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "Tanya & Pacific Front intel hit Sakhalin uranium enrichment plant." },
    { id: "AWRONGSIDE", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "Euro Alliance destroys Topol-M launchers at Gelendzhik; Paradox Project revealed." },
    { id: "COOP-A05", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "After Wrong Side (A08) and Enforcers (COOP-A04); strikes Chinese Atomhearts in Poland." },
    { id: "COOP-A06", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Summer) — Conflict Outside Europe", anchor: "After Role Reversal (COOP-S03) and Technologic (COOP-A05); Spain." },
    { id: "AZEROSIGNAL", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "Siegfried debuts; Jizera Mountains radar domes restore PF comms." },
    { id: "AGARDENER", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "Concurrent with Ego Ergo Hax (COOP-S07); chronoshifts KI scientists from Kyoto." },
    { id: "APANIC", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "Concurrent with Road to Nowhere (S09); Black Forest evacuation before MIDAS." },
    { id: "COOP-A07", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "Immediately after Panic Cycle (A11) and Attack on Buggy (COOP-A06); Tanya captured after Berlin evacuation." },
    { id: "COOP-A08", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "After Blut Royale (COOP-A07) and Repentance (COOP-S08); Masuria." },
    { id: "COOP-A09", category: "CoOp", era: "Third Great War (Act One)", date: "1982-09 — Last Stand of Freedom", anchor: "Concurrent with Sunlight (A12); French rearguard in Normandy delays Soviet Channel crossing." },
    { id: "ASUNLIGHT", category: "Act1", era: "Third Great War (Act One)", date: "1982-09 — Act I Finale", anchor: "English Channel defense via Gladius Defense System; ends Third Great War." },
    { id: "ADEMON", category: "SpecOps", era: "Third Great War (Act One Aftermath)", date: "1982 (Late) — Yuri's Separation", anchor: "After Singularity (E11), Rush Tactics (COOP-E05), and Moonlight (E12); Norio evacuates PF loyalists to Australia." },
    { id: "COOP-A10", category: "CoOp", era: "Second Interbellum", date: "1984 (Pre-Sept) — Interbellum", anchor: "Chronoshift counter-raid in Bordeaux prior to 1 September 1984." },
    { id: "COOP-A11", category: "CoOp", era: "Second Interbellum", date: "1984 (Pre-Sept) — Interbellum", anchor: "Immediately after Balance of Power (COOP-A10); Paladin field test in Bordeaux suburb." },
    { id: "ASIREN", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984-09-05 — Epsilon Rising", anchor: "4 days after Sept 1 outbreaks; Siegfried rescues Tanya from Warsaw." },
    { id: "APUPPET", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Follows The Cardinal (COOP-E06); destroys Rome Psychic Amplifier." },
    { id: "ASTONE", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Concurrent with Divergence (E16) and Obstinate (AOBST); Norway Barracuda schematics." },
    { id: "AOBST", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Concurrent with Stone Cold Crazy (A15); before Ghost Hunt (A16); Cannes." },
    { id: "AGHOST", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Concurrent with Godsend (E17); Morocco decoy falls as London Fortress is attacked." },
    { id: "ABOTTLE", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Allied Counter-Operations", anchor: "Chrono Legion debuts in Isles of Scilly so Paradox Engine escapes." },
    { id: "AHYST", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Allied Counter-Operations", anchor: "Concurrent with Lizard Brain (E18); Tenerife Bio Reactors recharge Paradox Engine." },
    { id: "ACONV", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1984 Late / 1985 Early — Allied Offensive", anchor: "After Hysteria (A18) and Australia evacuation; clears Panama Canal for Norio's fleet." },
    { id: "ASTORM", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Allied Offensive", anchor: "Several weeks after Tenerife; Siegfried & Norio defend Weather Control Device in Virgin Islands." },
    { id: "COOP-A12", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1985 — Allied Offensive", anchor: "Immediately after Stormbringer (A19); PF evacuates San Juan US troops before Gridlock (AGRID)." },
    { id: "APARA", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Allied Offensive", anchor: "Tanya & Norio dismantle Amazon nuclear silos & Psychic Amplifier." },
    { id: "AFULL", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Allied Offensive", anchor: "Concurrent with Paranoia (A20); after Obsidian Sands (E21); Angola oil operation." },
    { id: "AGRID", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Allied Offensive", anchor: "After Paranoia (A20) and Hypothermia (COOP-A12); before Relentless (A21); São Luís, Brazil." },
    { id: "ARELE", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Allied Offensive", anchor: "Concurrent with Backbitten (COOP-E12); Cape Town reveals Antarctica HQ." },
    { id: "AINSOMNIA", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Battle of Antarctica", anchor: "Paradox Engine breaches Weddell Sea coastal defenses." },
    { id: "ASOMNIA", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Battle of Antarctica", anchor: "After Insomnia (A22), before Withershins (A23); overlaps Unthinkable (E22) & triggers Reality Check (E23)." },
    { id: "AWITHER", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Battle of Antarctica", anchor: "Surface Mental Dynamos destroyed; encrypted SOS received from Point Hope." },
    { id: "AHAMARTIA", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Alpha and Omega", anchor: "Synchronized with Babel (E24) & Vanishing Point (F05); Allied Commander crashes Paradox Engine into Tower." },
    { id: "ALLEND", category: "Ending", era: "Third Interbellum (MO 3.3.6 Endpoint)", date: "1985 — Allied Epilogue", anchor: "Immediately after Hamartia (A24); Siegfried chronoshifts Paradox Engine Wreckage & survivors to Point Hope and falls to Rahn." },
  ],
  soviet: [
    { id: "SARCHE", category: "SpecOps", era: "First Interbellum (Pre-War Flashback)", date: "1972-05-12 — Pre-War Prologue", anchor: "Earliest Soviet mission (10 years before Third Great War); Boris & Morales recover Volkov & Chitzkoi in Eastern Ukraine." },
    { id: "SBLEED", category: "Act1", era: "Third Great War (Act One)", date: "1982-03-08 — Initial Offensive", anchor: "Concurrent with Red Dawn Rising (A01); NYC captured, Boris poisoned by Yuri." },
    { id: "SGGATE", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "San Francisco captured; Alcatraz cleared for PsiCorps." },
    { id: "COOP-S01", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Immediately after Golden Gate (S02); Latin Confederation takes Seattle." },
    { id: "SHBD", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Morales assassinates President Dugan at the Alamo, Texas." },
    { id: "SSIDE", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Pacific Front surprise landing at Vladivostok repelled." },
    { id: "COOP-S02", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Concurrent with Side Effect (S04); Russian Pyros purge Dalnegorsk." },
    { id: "SPEACE", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "St. Louis Psychic Beacon activated; concurrent with Beautiful Mind (A06) & Chicago MIDAS." },
    { id: "COOP-S03", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "Prior to Recharger (S06); Latin Confederation lands at Muros, Spain." },
    { id: "SRECH", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "Volkov & Chitzkoi supercharge Eiffel Tower in Paris." },
    { id: "COOP-S04", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "After Recharger (S06) and Role Reversal (COOP-S03); Copenhagen naval raid." },
    { id: "SIDLE", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — Fractured Alliance", anchor: "Devon Island raid exposes Europe & PF hijacking Mercury Network." },
    { id: "COOP-S05", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "After Idle Gossip (S07); destroys 1st SteinsTech target in Rosendal, Norway." },
    { id: "COOP-S06", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "After Lights Out (COOP-S05); concurrent with Rainmaker (COOP-E03); Sweden." },
    { id: "SDEATH", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "Morales destroys PF Mercury Network Uplink in Hawaii." },
    { id: "SECLIPSE", category: "SpecOps", era: "Third Great War (Act One)", date: "1982 (Mid) — Fractured Alliance", anchor: "Follows Think Different (E07) in Kagoshima; China seizes Miyazaki Future Tank facility & launches Great Rewrite Plan under Yunru before Ego Ergo Hax (COOP-S07)." },
    { id: "COOP-S07", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "Concurrent with The Gardener (A10); Yunru hacks SteinsTech Chronosphere in Black Forest." },
    { id: "SROAD", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "Concurrent with Panic Cycle (A11); MIDAS obliterates Black Forest." },
    { id: "COOP-S08", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Last Stand of Freedom", anchor: "After Road to Nowhere (S09); before Channel push; Amsterdam shipyards destroyed." },
    { id: "SOPEN", category: "Act1", era: "Third Great War (Act One)", date: "1982-09 — Red on Red", anchor: "Concurrent with Sunlight (A12); destroys PsiCorps-planted Beacon in Xizang, straining Sino-Soviet ties." },
    { id: "SMACHINE", category: "Act1", era: "Third Great War (Act One)", date: "1982-09 — Red on Red", anchor: "Concurrent with Focus Shift (E10) aftermath; Okawa Falls exposes China–PF traitor pact; directly precedes Dragonstorm (S12)." },
    { id: "SDRAGON", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late) — Act I Finale", anchor: "Sino-Soviet War in Primorsky Krai; concurrent with Brain Reset (COOP-E04)." },
    { id: "STROPH", category: "SpecOps", era: "Third Great War (Act One Aftermath)", date: "1982 (Late) — Red on Red Aftermath", anchor: "Directly follows Dragonstorm (S12); Chinese expeditionary force evacuates Santander, Spain." },
    { id: "COOP-S09", category: "CoOp", era: "Second Interbellum", date: "1983 — Interbellum", anchor: "Morales recovers napalm/white phosphorus stores in Montpellier, France." },
    { id: "COOP-S10", category: "CoOp", era: "Second Interbellum", date: "1983 — Interbellum", anchor: "After Combustion (COOP-S09); LC raids Rabat, Morocco ore facility." },
    { id: "SRAVEN", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984-09-01 — Epsilon Rising", anchor: "Concurrent with The Conqueror (E13) and Fallen Ashes (EASHES); Carville's Stalington uprising & Epsilon ambush." },
    { id: "SAWAKE", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984-09 — Epsilon Rising", anchor: "Reznov & Krukov rescue Soviet General from Epsilon detention in Stalington." },
    { id: "SEXIST", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Morales extracted from Rio de Janeiro; destroys Cloning Vats (triggering Libra's origin trauma)." },
    { id: "SFIRE", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Confederation captures Chicago Psychic Amplifier to evacuate North America; before Mind Over Matter (COOP-E07)." },
    { id: "SNOISE", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "After Firewalking (S16), directly precedes Juggernaut (S17); Sino-Soviet POW exchange." },
    { id: "SJUGGER", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Congress of Singapore peace talks collapse." },
    { id: "COOP-S11", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Between Juggernaut (S17) and Heartwork (S18); Reznov & Krukov uncover Xinjiang cyborg labs." },
    { id: "SHEART", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Directly follows Cyberanatomy (COOP-S11); destroys Chinese Nanocentrifuges." },
    { id: "SRED", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "After Dance of Blood (E19); Soviets seize Shanghai Military HQ." },
    { id: "STHREAD", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — The Revolt Arises", anchor: "Kashmir Home Mainframe; Morales killed by MIDAS as Yunru escapes to launch Revolt (FNOBODY)." },
    { id: "COOP-S12", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1985 — Soviet Counterattack", anchor: "Late Act II prior to Meltdown/Brothers in Arms; Reznov & Krukov purge Zaragoza Cloning Vats." },
    { id: "SMELT", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Soviet Counterattack", anchor: "After Godsend (E17) & Thread of Dread (S20); seizes Epsilon spaceport in Lappland, Sweden." },
    { id: "SEARTH", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Soviet Counterattack", anchor: "Concurrent with Unthinkable (E22); Chitzkoi & Soviets destroy Yuri's Moonbase." },
    { id: "SDAWN", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Soviet Counterattack", anchor: "Concurrent with Earthrise (S22) and Brothers in Arms (SARMS), precedes Fatal Impact (S23); Ural Mountains." },
    { id: "SARMS", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Soviet Counterattack / Alpha and Omega", anchor: "Concurrent with Dawnbreaker (SDAWN), precedes Fatal Impact (S23); Stalingrad liberated while Moonbase finishes orbital-strike preparations." },
    { id: "SFATAL", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Alpha and Omega", anchor: "Follows Brothers in Arms (SARMS) & Dawnbreaker (SDAWN); executes orbital strike on Kremlin Psychic Amplifier, outer Moscow Spatha defenses destroyed; Volkov paralyzed and captured." },
    { id: "SHAND", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Soviet Finale", anchor: "Kremlin breached, Volkov put down by Chitzkoi, Yuri killed in Moscow." },
    { id: "SOVEND", category: "Ending", era: "Third Interbellum (MO 3.3.6 Endpoint)", date: "1985 (2 days after Death's Hand) — Soviet Epilogue", anchor: "Soviet General elected Premier before Mental Omega wave hits Moscow; Moonbase warned; Chitzkoi guards Volkov." },
  ],
  epsilon: [
    { id: "COOP-E01", category: "CoOp", era: "First Interbellum (Prologue)", date: "1977-01-13 — Allied Occupation of Russia", anchor: "Follows Archetype (SARCHE); precedes Peacekeeper (E01); smuggles ICBM hardware onto TV satellite." },
    { id: "EPEACE", category: "Act1", era: "Third Great War (Act One)", date: "1982-03-07 — Eve of War", anchor: "Day before Third Great War outbreak; disables Peacekeeper silos at Vandenberg AFB." },
    { id: "EACCEL", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Precedes Eagle Fly Free (A02); opens Verecke Pass corridor for Russian tanks." },
    { id: "ESCRAP", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Cairo suburb; formalizes PsiCorps–Scorpion Cell alliance." },
    { id: "ESHIP", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Spring) — Initial Offensive", anchor: "Between Heaven and Hell (A04) and Bad Apple (A05); destroys US carrier fleet in Bahamas." },
    { id: "COOP-E02", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "Follows Scrapyard (E03); resolves US pursuit of Rashidi's MCV prototype in Tiaret, Algeria before Human Shield (E05) & Landlocked (E06)." },
    { id: "EHUMAN", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — The MIDAS Threat", anchor: "Follows Retaliation (COOP-E02); Primorsk, Russia; steals Lasher Tank tech and frames Allies before Landlocked (E06)." },
    { id: "ELAND", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "Follows Retaliation (COOP-E02) & Human Shield (E05); before Enforcers (COOP-A04); Todgha Gorge, Morocco." },
    { id: "COOP-E03", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Mid) — Conflict Outside Europe", anchor: "Concurrent with Thunder God (COOP-S06); destroys Weather Crystals in Allenbach, Germany." },
    { id: "ETHINK", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Mid) — Fractured Alliance", anchor: "Concurrent with Eclipse (SECLIPSE) era; trades Psychic Beacon to China for Kagoshima Shadow Tank data." },
    { id: "ELORD", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late Summer) — Red on Red", anchor: "Xizang, China; subverts Psychic Beacon to spark Sino-Soviet friction before The Lunatic (S10)." },
    { id: "EFIELDS", category: "Act1", era: "Third Great War (Act One)", date: "1982-09 — Red on Red", anchor: "Follows Sunlight (A12) & The Lunatic (S10); precedes Unshakeable (S11); extracts Rashidi from Guantanamo." },
    { id: "EFOCUS", category: "Act1", era: "Third Great War (Act One)", date: "1982-09 — Yuri's Separation", anchor: "Follows Unshakeable (S11); Yuri flees Kremlin with Topol-M escort." },
    { id: "COOP-E04", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Late) — Yuri's Separation", anchor: "Follows Focus Shift (E10); concurrent with Dragonstorm (S12); purges PsiCorps records in Primorsky Krai." },
    { id: "ESING", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late) — Yuri's Separation", anchor: "Follows Dragonstorm (S12); Korean DMZ false flag shatters China–PF pact." },
    { id: "COOP-E05", category: "CoOp", era: "Third Great War (Act One)", date: "1982 (Late) — Yuri's Separation", anchor: "Follows Singularity (E11); precedes Digital Demon (ADEMON); Gangwon, South Korea." },
    { id: "EMOON", category: "Act1", era: "Third Great War (Act One)", date: "1982 (Late) — Act I Finale", anchor: "Leninsk Cosmodrome seized; Epsilon Army proclaimed and Moon program begins." },
    { id: "ETACI", category: "SpecOps", era: "Second Interbellum", date: "1983 — Interbellum", anchor: "Between Moonlight (E12) and The Conqueror (E13); Altayskiy Krai; conceals Russia's MIDAS bluff." },
    { id: "EDILEMMA", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984-09-01 — Epsilon Rising", anchor: "Concurrent with The Raven (S13) & Fallen Ashes (EASHES); Moscow parade attacked, Romanov assassinated." },
    { id: "EASHES", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1984-09-01 — Epsilon Rising", anchor: "Concurrent with The Conqueror (E13) & The Raven (S13); Scorpion Cell hits Casablanca." },
    { id: "EHUEHUE", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Sept) — A Game of Chess", anchor: "Zaragoza Cloning Vats reclaimed by Rahn." },
    { id: "EBREED", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Bran, Romania; Pandora Hub & Masterminds recovered." },
    { id: "COOP-E06", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Follows Memory Dealer (E15); precedes Puppet Master (A14); builds Rome Psychic Amplifier bait." },
    { id: "EDIVER", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Concurrent with Stone Cold Crazy (A15); Rahn & Malver seize original Chronosphere at Bodensee." },
    { id: "EGODSEND", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Concurrent with Ghost Hunt (A16); Aerial Fortress Irkalla teleports into London Fortress." },
    { id: "ELIZARD", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — A Game of Chess", anchor: "Follows Bottleneck (A17); precedes/concurrent with Hysteria (A18); Todgha Gorge." },
    { id: "COOP-E07", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Follows Firewalking (S16); stabilizes Detroit Psychic Beacon." },
    { id: "COOP-E08", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Follows Mind Over Matter (COOP-E07); defends Boston Psychic Dominator prototype." },
    { id: "COOP-E09", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Follows Juggernaut (S17); precedes Dance of Blood (E19); Leyte Gulf intel raid." },
    { id: "EBLOOD", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — Fractured Union", anchor: "Follows Metaphor (COOP-E09); precedes Power Hunger (S19); Libra descends to Totoya Island." },
    { id: "EHEAD", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 (Late) — The Revolt Arises", anchor: "Follows Thread of Dread (S20); Kashmir; Libra destroys Centurion, goes berserk, exposes Rashidi." },
    { id: "ERAGE", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1984 (Late) — The Revolt Arises", anchor: "Follows Machinehead (E20); precedes Nobody Home (F01), Split Seconds (ESPLIT), Obsidian Sands (E21)." },
    { id: "ESPLIT", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1984 Late / 1985 Early — Epsilon Stratagems", anchor: "Concurrent with Research Stroke (COOP-E10); Libra dispatched to punish Rashidi in Bissau (E21); Shizuoka, Japan." },
    { id: "COOP-E10", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1984 Late / 1985 Early — Epsilon Stratagems", anchor: "Concurrent with Split Seconds (ESPLIT); strikes Guangzhou KI assembly prior to Obsidian Sands (E21)." },
    { id: "ESANDS", category: "Act2", era: "Mental Omega War (Act Two)", date: "1984 Late / 1985 Early — Epsilon Stratagems", anchor: "Follows Split Seconds (ESPLIT) & Research Stroke (COOP-E10); precedes Neuromancers (COOP-E11); Bissau palace destroyed." },
    { id: "COOP-E11", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1985 — Epsilon Stratagems", anchor: "Follows Obsidian Sands (E21); destroys Scorpion Cell Neurotoxin Plants in Giza prior to Nightcrawler (ENIGHT) & Survivors (ESURV)." },
    { id: "ENIGHT", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Epsilon Stratagems", anchor: "Follows Neuromancers (COOP-E11); Rahn subdues Scorpion Cell rebels and reactivates Zaire Psychic Amplifier prior to Survivors (ESURV)." },
    { id: "ESURV", category: "SpecOps", era: "Mental Omega War (Act Two)", date: "1985 — Epsilon Stratagems", anchor: "Follows Nightcrawler (ENIGHT) & Neuromancers (COOP-E11); Malver & Scorpion Cell dissidents recover neurotoxin in Libya." },
    { id: "COOP-E12", category: "CoOp", era: "Mental Omega War (Act Two)", date: "1985 — Epsilon Stratagems", anchor: "Concurrent with Relentless (A21); destroys spare Paradox Battery on Ascension Island." },
    { id: "ETOTAL", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Battle of Antarctica", anchor: "Follows Parasomnia (ASOMNIA) early phase; concurrent with Earthrise (S22); Yuri teleports to Moscow." },
    { id: "EREALITY", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Battle of Antarctica", anchor: "Concurrent with Withershins (A23) & Death's Hand (S24); Libra slays clones, hears RCKVID, kills Norio." },
    { id: "EMIGDAL", category: "Act2", era: "Mental Omega War (Act Two)", date: "1985 — Alpha and Omega (Finale)", anchor: "Synchronized with Hamartia (A24) & Vanishing Point (F05); Mental Omega Device activates." },
    { id: "EPSEND", category: "Ending", era: "Third Interbellum (MO 3.3.6 Endpoint)", date: "1985 — Epsilon Epilogue", anchor: "Follows Babel (E24); world united under one mind, Proselyte ascends; bridges to The Remnant (F06)." },
  ],
  foehn: [
    { id: "FCAPSULE", category: "SpecOps", era: "Second Interbellum (Pre-Origins Prologue)", date: "1983 (Second Interbellum Flashback Core) — Pre-Origins Prologue", anchor: "Core playable events occur in 1983 (Second Interbellum) in Bamiyan Valley, Afghanistan: Yunru's convoy ambush, Feng Squad rescue, PsiCorps lab discoveries, and Malver–Rashidi contact prior to Nobody Home (F01)." },
    { id: "FNOBODY", category: "Origins", era: "Mental Omega War (Foehn Origins)", date: "1984 (Late) — Days after Machinehead", anchor: "Follows Thread of Dread (S20) & Machinehead (E20); VOLKNET escorts Yunru out of Kashmir." },
    { id: "FKILL", category: "Origins", era: "Mental Omega War (Foehn Origins)", date: "1985 — 1 week after Kashmir escape", anchor: "VOLKNET hijacks Kanegawa Ironwing in Fort Shevchenko, Kazakhstan." },
    { id: "FEMPIRE", category: "Origins", era: "Mental Omega War (Foehn Origins)", date: "1985 — Days after Ironwing recovery", anchor: "Hokkaido; intercepts Epsilon comms revealing Insomnia (A22)." },
    { id: "FBEYOND", category: "Origins", era: "Mental Omega War (Foehn Origins)", date: "1985 — 3 weeks after Tainted Empire", anchor: "Bering Sea meeting with Rashidi; Epsilon scuttles rocket pad, forcing retreat to Alaska." },
    { id: "FPOINT", category: "Origins", era: "Mental Omega War (Foehn Origins)", date: "1985 — 2 weeks after Bering Sea", anchor: "Synchronized with Hamartia (A24) & Babel (E24); Point Hope freed, receives Allied survivors." },
    { id: "FREMNANT", category: "Origins", era: "Mental Omega War (Foehn Origins)", date: "1985 — 24 hours after chronoshift", anchor: "Defends Point Hope and repairs Paradox Engine Wreckage to activate Foehn Theory." },
    { id: "FOEEND", category: "Ending", era: "Third Interbellum (MO 3.3.6 Endpoint)", date: "1985 — Foehn Epilogue", anchor: "True Foehn chronological endpoint: Foehn Theory Time Freeze seals Point Hope out-of-sync; Foehn Revolt formed and first Foehn MCV rolls out." },
  ],
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function writeJson(filePath, obj) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2) + "\n", "utf8");
}

function loadCsfLookup(filesWithLabels) {
  const map = new Map(); // lowercase_key -> { key, text, source }
  for (const { file, label } of filesWithLabels) {
    const obj = readJson(file);
    for (const [k, v] of Object.entries(obj)) {
      const lk = k.toLowerCase();
      if (!map.has(lk)) {
        map.set(lk, { key: k, text: v, source: label });
      }
    }
  }
  return map;
}

function cleanCoopBriefingZh(raw) {
  if (!raw) return null;
  let s = raw.replace(/\r\n/g, "\n");
  // Strip header line ("军事行动：...-地点：...@@") so briefing_zh focuses on body+objectives,
  // while keeping full cleaned version in coop_briefing_zh.
  s = s.replace(/@@/g, "\n\n").replace(/@/g, "");
  // Ensure "任务目标" lines have clean newline separation
  s = s.replace(/(任务目标[一二三四五六七八九十0-9]+[：:])/g, "\n$1").replace(/\n{3,}/g, "\n\n").trim();
  return s;
}

function stripUiTitlePrefixEn(uiName) {
  if (!uiName) return null;
  // e.g. "Allied 01: Red Dawn Rising", "Soviet Op: Archetype", "Foehn 01: Nobody Home", "Allies: Low Rider"
  const idx = uiName.indexOf(":");
  if (idx !== -1 && idx < 30) {
    return uiName.slice(idx + 1).trim();
  }
  return uiName.trim();
}

function stripUiTitlePrefixZh(uiName) {
  if (!uiName) return null;
  // e.g. "盟军01：赤色黎明", "盟军特殊行动：数码守护神", "盟军：流浪车手", "盟军结局"
  const m = uiName.match(/^(?:盟军|苏联|厄普西隆|焚风)(?:\d+|特殊行动)?[：:]\s*(.+)$/);
  if (m) return m[1].trim();
  return uiName.trim();
}

function parseLoadMsgLocationEn(loadMsg) {
  if (!loadMsg) return null;
  const m = loadMsg.match(/Location:\s*(.+)$/i);
  return m ? m[1].trim() : null;
}

function parseLoadMsgLocationZh(loadMsg) {
  if (!loadMsg) return null;
  const m = loadMsg.match(/地点[：:]\s*(.+)$/);
  return m ? m[1].trim() : null;
}

function parseCoopHeaderLocationZh(rawBriefing) {
  if (!rawBriefing) return null;
  const firstPart = rawBriefing.split("@@")[0] || "";
  const m = firstPart.match(/地点[：:]\s*(.+)$/);
  return m ? m[1].replace(/@/g, "").trim() : null;
}

function extractCsfNumericSuffix(csfKey) {
  if (!csfKey) return null;
  const m = String(csfKey).trim().match(/(\d+)$/);
  return m ? Number(m[1]) : null;
}

function normalizeTriggerMapAndLinks(raw, faction) {
  // Returns { triggersById, triggerOrder, eventsById, enableEdges }
  const triggersById = new Map();
  const triggerOrder = [];
  const eventsById = new Map();
  const enableEdges = [];

  if (faction === "allied") {
    for (const [id, t] of Object.entries(raw.Triggers || {})) {
      triggersById.set(id, {
        id,
        disabled_initially: Boolean(t.disabled_initially),
        difficulty: t.difficulty || { easy: true, medium: true, hard: true },
        name: t.name ?? null,
      });
      triggerOrder.push(id);
    }
    for (const [id, ev] of Object.entries(raw.Events || {})) {
      const items = ev?.items || [];
      let hint = Number.MAX_SAFE_INTEGER;
      for (const it of items) {
        if (it.type === 13) {
          const val = parseInt(it.param2, 10);
          if (!Number.isNaN(val)) {
            hint = val;
            break;
          }
        }
      }
      eventsById.set(id, hint);
    }
    // allied already has precomputed order_meta on raw.text_actions_ordered
    return { triggersById, triggerOrder, eventsById, enableEdges, precomputed: true };
  }

  if (faction === "soviet") {
    const trigs = Array.isArray(raw.triggers) ? raw.triggers : Object.values(raw.triggers || {});
    for (const t of trigs) {
      triggersById.set(t.id, {
        id: t.id,
        disabled_initially: Boolean(t.disabled),
        difficulty: { easy: Boolean(t.easy), medium: Boolean(t.medium), hard: Boolean(t.hard) },
        name: t.name ?? null,
      });
      triggerOrder.push(t.id);
    }
    for (const [id, evList] of Object.entries(raw.events || {})) {
      const items = Array.isArray(evList) ? evList : [];
      let hint = Number.MAX_SAFE_INTEGER;
      for (const it of items) {
        if (it.event_type === 13) {
          const p = it.params || [];
          const val = parseInt(p[p.length - 1], 10);
          if (!Number.isNaN(val)) {
            hint = val;
            break;
          }
        }
      }
      eventsById.set(id, hint);
    }
    for (const link of raw.trigger_links || []) {
      enableEdges.push({
        source_trigger_id: link.source_trigger_id,
        target_trigger_id: link.target_trigger_id,
        action_index: link.action_index ?? 0,
      });
    }
    return { triggersById, triggerOrder, eventsById, enableEdges, precomputed: false };
  }

  // epsilon & foehn
  for (const [id, t] of Object.entries(raw.triggers || {})) {
    triggersById.set(id, {
      id,
      disabled_initially: Boolean(t.disabled),
      difficulty: { easy: Boolean(t.easy), medium: Boolean(t.medium), hard: Boolean(t.hard) },
      name: t.name ?? null,
    });
    triggerOrder.push(id);
  }
  for (const [id, evObj] of Object.entries(raw.events || {})) {
    const items = evObj?.items || [];
    let hint = Number.MAX_SAFE_INTEGER;
    for (const it of items) {
      if (it.type === 13) {
        const p = it.params || [];
        const val = parseInt(p[p.length - 1], 10);
        if (!Number.isNaN(val)) {
          hint = val;
          break;
        }
      }
    }
    eventsById.set(id, hint);
  }
  for (const link of raw.action53Links || []) {
    enableEdges.push({
      source_trigger_id: link.sourceTriggerId,
      target_trigger_id: link.targetTriggerId,
      action_index: link.actionIndex ?? 0,
    });
  }
  return { triggersById, triggerOrder, eventsById, enableEdges, precomputed: false };
}

function buildOrderedInMissionTexts(raw, faction, enCsf, zhCsf) {
  const { triggersById, triggerOrder, eventsById, enableEdges, precomputed } = normalizeTriggerMapAndLinks(raw, faction);

  let rawActions = [];
  if (precomputed) {
    rawActions = (raw.text_actions_ordered || raw.text_actions || []).map((a) => ({
      trigger_id: a.trigger_id,
      trigger_name: a.trigger_name ?? triggersById.get(a.trigger_id)?.name ?? null,
      action_index: a.action_index ?? 0,
      action_type: a.action_type,
      csf_key: a.csf_key,
      chain_sequence: a.order_meta?.chain_sequence ?? Number.MAX_SAFE_INTEGER,
      chain_depth: a.order_meta?.chain_depth ?? null,
      trigger_disabled_initially: a.order_meta?.trigger_disabled_initially ?? triggersById.get(a.trigger_id)?.disabled_initially ?? null,
      elapsed_time_hint: a.order_meta?.elapsed_time_hint ?? null,
      difficulty: a.order_meta?.difficulty ?? triggersById.get(a.trigger_id)?.difficulty ?? null,
    }));
  } else {
    // Compute Action 53 BFS depth and DFS pre-order sequence identically to allied
    const enablesMap = new Map();
    for (const e of enableEdges) {
      if (!enablesMap.has(e.source_trigger_id)) enablesMap.set(e.source_trigger_id, []);
      enablesMap.get(e.source_trigger_id).push(e.target_trigger_id);
    }

    const chainDepth = new Map();
    const queue = [];
    for (const id of triggerOrder) {
      const t = triggersById.get(id);
      if (t && !t.disabled_initially) {
        chainDepth.set(id, 0);
        queue.push(id);
      }
    }
    let head = 0;
    while (head < queue.length) {
      const curr = queue[head++];
      const d = chainDepth.get(curr);
      for (const nextId of enablesMap.get(curr) || []) {
        if (!triggersById.has(nextId)) continue;
        if (!chainDepth.has(nextId)) {
          chainDepth.set(nextId, d + 1);
          queue.push(nextId);
        }
      }
    }

    const triggerSeqOrder = new Map();
    let seqCounter = 0;
    const visited = new Set();
    const indexMap = new Map(triggerOrder.map((id, idx) => [id, idx]));

    function dfs(id) {
      if (visited.has(id)) return;
      visited.add(id);
      triggerSeqOrder.set(id, seqCounter++);
      for (const nextId of enablesMap.get(id) || []) {
        if (triggersById.has(nextId)) dfs(nextId);
      }
    }

    const roots = triggerOrder
      .filter((id) => {
        const t = triggersById.get(id);
        return t && !t.disabled_initially;
      })
      .sort((a, b) => {
        const ha = eventsById.get(a) ?? Number.MAX_SAFE_INTEGER;
        const hb = eventsById.get(b) ?? Number.MAX_SAFE_INTEGER;
        if (ha !== hb) return ha - hb;
        return (indexMap.get(a) ?? 0) - (indexMap.get(b) ?? 0);
      });

    for (const r of roots) dfs(r);
    for (const id of triggerOrder) {
      if (!visited.has(id)) dfs(id);
    }

    const sourceArr = faction === "soviet" ? (raw.csf_actions || []) : (raw.textActions || []);
    rawActions = sourceArr.map((a) => {
      const tid = a.trigger_id ?? a.triggerId;
      const trig = triggersById.get(tid);
      const hint = eventsById.get(tid);
      return {
        trigger_id: tid,
        trigger_name: a.trigger_name ?? a.triggerName ?? trig?.name ?? null,
        action_index: a.action_index ?? a.actionIndex ?? 0,
        action_type: a.action_type ?? a.actionType,
        csf_key: a.csf_key ?? a.csfKey ?? "",
        chain_sequence: triggerSeqOrder.get(tid) ?? Number.MAX_SAFE_INTEGER,
        chain_depth: chainDepth.has(tid) ? chainDepth.get(tid) : null,
        trigger_disabled_initially: trig ? trig.disabled_initially : null,
        elapsed_time_hint: hint !== undefined && hint !== Number.MAX_SAFE_INTEGER ? hint : null,
        difficulty: trig?.difficulty ?? null,
      };
    });

    rawActions.sort((a, b) => {
      if (a.chain_sequence !== b.chain_sequence) return a.chain_sequence - b.chain_sequence;
      return a.action_index - b.action_index;
    });
  }

  let nostrCount = 0;
  let resolvedEn = 0;
  let resolvedZh = 0;
  const missingEnKeys = [];
  const missingZhKeys = [];
  let action11Count = 0;
  let action103Count = 0;

  const items = rawActions.map((a, idx) => {
    const key = String(a.csf_key || "").trim();
    const isNostr = !key || key.toUpperCase().startsWith("NOSTR:");
    if (a.action_type === 11) action11Count++;
    else if (a.action_type === 103) action103Count++;

    let textEn = null;
    let textZh = null;
    let enSource = null;
    let zhSource = null;

    if (isNostr) {
      nostrCount++;
    } else {
      const lk = key.toLowerCase();
      const enHit = enCsf.get(lk);
      const zhHit = zhCsf.get(lk);
      if (enHit) {
        textEn = enHit.text;
        enSource = enHit.source;
        resolvedEn++;
      } else {
        missingEnKeys.push(key);
      }
      if (zhHit) {
        textZh = zhHit.text;
        zhSource = zhHit.source;
        resolvedZh++;
      } else {
        missingZhKeys.push(key);
      }
    }

    return {
      order_index: idx + 1,
      trigger_id: a.trigger_id,
      trigger_name: a.trigger_name,
      action_index: a.action_index,
      action_type: a.action_type,
      csf_key: key,
      csf_numeric_suffix: extractCsfNumericSuffix(key),
      chain_sequence: a.chain_sequence,
      chain_depth: a.chain_depth,
      trigger_disabled_initially: a.trigger_disabled_initially,
      elapsed_time_hint: a.elapsed_time_hint,
      difficulty: a.difficulty,
      is_nostr: isNostr,
      text_en: textEn,
      text_zh: textZh,
      en_source: enSource,
      zh_source: zhSource,
    };
  });

  return {
    items,
    stats: {
      in_mission_texts_total: items.length,
      action_11_count: action11Count,
      action_103_count: action103Count,
      nostr_count: nostrCount,
      non_nostr_count: items.length - nostrCount,
      resolved_en_count: resolvedEn,
      resolved_zh_count: resolvedZh,
      missing_en_keys: missingEnKeys,
      missing_zh_keys: missingZhKeys,
    },
  };
}

function buildOfficialLoreIndex(alliedOff, sovietOff, epsilonOff, foehnOff) {
  const byId = new Map();

  // Allied
  const alliedByCode = new Map();
  for (const m of [...alliedOff.missions.act_one, ...alliedOff.missions.act_two, ...alliedOff.missions.special_operations, ...alliedOff.missions.cooperative]) {
    alliedByCode.set(m.code, m);
  }
  const alliedUrlsById = {
    AREDDAWN: alliedByCode.get("A01"),
    AEAGLESFLY: alliedByCode.get("A02"),
    AROADTRIP: alliedByCode.get("A03"),
    AHEAVENHELL: alliedByCode.get("A04"),
    ABADAPPLE: alliedByCode.get("A05"),
    ABMIND: alliedByCode.get("A06"),
    AHAMMERFALL: alliedByCode.get("A07"),
    AWRONGSIDE: alliedByCode.get("A08"),
    AZEROSIGNAL: alliedByCode.get("A09"),
    AGARDENER: alliedByCode.get("A10"),
    APANIC: alliedByCode.get("A11"),
    ASUNLIGHT: alliedByCode.get("A12"),
    ASIREN: alliedByCode.get("A13"),
    APUPPET: alliedByCode.get("A14"),
    ASTONE: alliedByCode.get("A15"),
    AGHOST: alliedByCode.get("A16"),
    ABOTTLE: alliedByCode.get("A17"),
    AHYST: alliedByCode.get("A18"),
    ASTORM: alliedByCode.get("A19"),
    APARA: alliedByCode.get("A20"),
    ARELE: alliedByCode.get("A21"),
    AINSOMNIA: alliedByCode.get("A22"),
    AWITHER: alliedByCode.get("A23"),
    AHAMARTIA: alliedByCode.get("A24"),
    ALLEND: alliedOff.missions.finale_and_epilogue.allend_epilogue,
  };
  for (const [id, entry] of Object.entries(alliedUrlsById)) {
    byId.set(id, entry);
  }
  for (const m of [...alliedOff.missions.special_operations, ...alliedOff.missions.cooperative]) {
    byId.set(m.code, m);
  }

  // Soviet
  for (const m of [...sovietOff.missions.act_one, ...sovietOff.missions.act_two]) {
    byId.set(m.internal_id, m);
  }
  for (const m of [...sovietOff.missions.special_operations, ...sovietOff.missions.coop]) {
    byId.set(m.code, m);
  }
  byId.set("SOVEND", sovietOff.missions.finale_and_epilogue.sovend_epilogue);

  // Epsilon
  for (const m of [...epsilonOff.act1_missions, ...epsilonOff.act2_missions, ...epsilonOff.special_operations, ...epsilonOff.coop_missions]) {
    byId.set(m.code, m);
  }
  byId.set("EPSEND", epsilonOff.key_cutscenes_and_transcripts.EPSEND);

  // Foehn
  for (const m of foehnOff.origins_campaign_missions) {
    byId.set(m.map_code, m);
  }
  byId.set("FCAPSULE", foehnOff.time_capsule);
  byId.set("FOEEND", foehnOff.foehn_epilogue);

  return byId;
}

function buildFactionsAndHeroesCanon(zhTerm, rawRules, officialByFaction) {
  const antiDriftLookup = {};
  const addCanonEntry = (en, zh, category, extra = {}) => {
    if (!en || !zh) return;
    antiDriftLookup[en] = { en, zh, category, ...extra };
  };

  for (const f of zhTerm.factions_and_subfactions.factions) {
    addCanonEntry(f.en, f.zh, "faction", { en_short: f.en_short, zh_short: f.zh_short, sources: f.sources });
    if (f.en_short && f.zh_short) addCanonEntry(f.en_short, f.zh_short, "faction_short", { sources: f.sources });
  }
  for (const sf of zhTerm.factions_and_subfactions.subfactions) {
    addCanonEntry(sf.en, sf.zh, "subfaction", { parent_faction_zh: sf.parent_faction_zh, sources: sf.sources });
  }
  for (const h of zhTerm.heroes) {
    addCanonEntry(h.en, h.zh, "hero", { faction_zh: h.faction_zh, subfaction_zh: h.subfaction_zh, csf_key: h.csf_key, sources: h.sources });
  }
  for (const c of zhTerm.commanders_characters_and_ai) {
    addCanonEntry(c.en, c.zh, "character", { role_zh: c.role_zh, sources: c.sources });
  }
  for (const org of zhTerm.organizations) {
    addCanonEntry(org.en, org.zh, "organization", { sources: org.sources });
  }
  for (const sw of zhTerm.superweapons_and_lore_devices) {
    addCanonEntry(sw.en, sw.zh, "superweapon_or_device", { sources: sw.sources });
  }
  for (const eu of zhTerm.epic_and_special_units) {
    addCanonEntry(eu.en, eu.zh, "epic_or_special_unit", { sources: eu.sources });
  }
  for (const tech of zhTerm.technologies_and_structures) {
    addCanonEntry(tech.en, tech.zh, "technology_or_structure", { sources: tech.sources });
  }
  for (const loc of zhTerm.locations) {
    addCanonEntry(loc.en, loc.zh, "location", { sources: loc.sources });
  }

  // Merge raw_rules_units heroes with canonical zh overrides from zh_terminology_official
  const zhHeroOverridesByName = new Map(zhTerm.heroes.map((h) => [h.en.toLowerCase(), h]));
  const mergedRulesHeroes = rawRules.heroes.map((rh) => {
    const canon = zhHeroOverridesByName.get((rh.nameEn || "").toLowerCase());
    return {
      id: rh.id,
      kind: rh.kind,
      name_en: rh.nameEn,
      name_zh: canon ? canon.zh : rh.nameZh,
      raw_rules_zh: rh.nameZh,
      canonical_override_applied: Boolean(canon && canon.zh !== rh.nameZh),
      owner: rh.owner,
      category: rh.category,
      cost: rh.cost,
      tech_level: rh.techLevel,
    };
  });

  // Merge countries
  const countries = Object.values(rawRules.countries).map((c) => ({
    id: c.id,
    side: c.side,
    name_en: c.nameEn,
    name_zh: c.nameZh,
    special_name_en: c.specialNameEn,
    special_name_zh: c.specialNameZh,
  }));

  // Extract official hero biographies/statuses from *_official.json
  const officialCharacterBioEn = {
    allied: officialByFaction.allied.characters,
    soviet: officialByFaction.soviet.characters,
    epsilon: officialByFaction.epsilon.heroes_and_commanders,
    foehn: officialByFaction.foehn.heroes,
  };

  const officialFactionOverviewsEn = {
    allied: officialByFaction.allied.factions,
    soviet: officialByFaction.soviet.factions,
    epsilon: officialByFaction.epsilon.faction_and_subfactions,
    foehn: { overview: officialByFaction.foehn.faction_overview, subfactions: officialByFaction.foehn.subfactions },
  };

  // Compact unit catalog EN/ZH index across infantry, vehicles, aircraft, buildings, superweapons
  const unitCatalogEnZh = {};
  for (const [group, list] of Object.entries(rawRules.catalog || {})) {
    unitCatalogEnZh[group] = list.map((u) => ({
      id: u.id,
      name_en: u.nameEn,
      name_zh: u.nameZh,
      raw_name: u.rawName,
      owner: u.owner,
      tech_level: u.techLevel,
      cost: u.cost,
    }));
  }

  return {
    metadata: {
      title: "Mental Omega 3.3.6 Canonical Factions, Heroes & Terminology Reference",
      version: "3.3.6",
      policy: "Single canonical Simplified Chinese & English reference for all 15 novelists. Zero unofficial nicknames or translation drift.",
      sources: [
        "sources/web_official/zh_terminology_official.json",
        "sources/lore/raw_rules_units.json",
        "sources/web_official/allied_official.json",
        "sources/web_official/soviet_official.json",
        "sources/web_official/epsilon_official.json",
        "sources/web_official/foehn_official.json",
      ],
    },
    anti_drift_warnings: zhTerm.metadata.anti_drift_warnings,
    canonical_name_lookup: antiDriftLookup,
    factions_and_subfactions_zh: zhTerm.factions_and_subfactions,
    factions_and_subfactions_en: officialFactionOverviewsEn,
    countries_rules: countries,
    heroes_zh: zhTerm.heroes,
    heroes_rules_merged: mergedRulesHeroes,
    commanders_characters_and_ai_zh: zhTerm.commanders_characters_and_ai,
    official_characters_en: officialCharacterBioEn,
    organizations_zh: zhTerm.organizations,
    superweapons_and_lore_devices_zh: zhTerm.superweapons_and_lore_devices,
    epic_and_special_units_zh: zhTerm.epic_and_special_units,
    technologies_and_structures_zh: zhTerm.technologies_and_structures,
    locations_zh: zhTerm.locations,
    campaign_acts_and_difficulties_zh: zhTerm.campaign_acts_and_difficulties,
    unit_catalog_en_zh: unitCatalogEnZh,
  };
}

// ---------------------------------------------------------------------------
// Main Assembly
// ---------------------------------------------------------------------------
function main() {
  console.log("Loading CSF string tables...");
  const enCsf = loadCsfLookup([
    { file: path.join(CSF_DIR, "en_stringtable01.json"), label: "en_stringtable01.json" },
    { file: path.join(CSF_DIR, "en_stringtable00.json"), label: "en_stringtable00.json" },
    { file: path.join(CSF_DIR, "en_ra2md.json"), label: "en_ra2md.json" },
  ]);
  const zhCsf = loadCsfLookup([
    { file: path.join(CSF_DIR, "zh_stringtable11.json"), label: "zh_stringtable11.json" },
    { file: path.join(CSF_DIR, "zh_stringtable09.json"), label: "zh_stringtable09.json" },
    { file: path.join(CSF_DIR, "zh_stringtable10.json"), label: "zh_stringtable10.json" },
    { file: path.join(CSF_DIR, "zh_ra2md.json"), label: "zh_ra2md.json" },
  ]);

  console.log("Loading INI, lore, and web_official sources...");
  const battleClient = readJson(path.join(INI_DIR, "BattleClient.json")).missions;
  const missionmo = readJson(path.join(INI_DIR, "missionmo.json")).entries;
  const mentalOmegaMaps = readJson(path.join(INI_DIR, "MentalOmegaMaps.json")).coopEntries;
  const rckvidSubtitles = readJson(path.join(LORE_DIR, "rckvid_subtitles.json"));
  const rawRules = readJson(path.join(LORE_DIR, "raw_rules_units.json"));
  const globalTimeline = readJson(path.join(WEB_OFFICIAL_DIR, "global_timeline.json"));
  const zhTerm = readJson(path.join(WEB_OFFICIAL_DIR, "zh_terminology_official.json"));

  const officialByFaction = {
    allied: readJson(path.join(WEB_OFFICIAL_DIR, "allied_official.json")),
    soviet: readJson(path.join(WEB_OFFICIAL_DIR, "soviet_official.json")),
    epsilon: readJson(path.join(WEB_OFFICIAL_DIR, "epsilon_official.json")),
    foehn: readJson(path.join(WEB_OFFICIAL_DIR, "foehn_official.json")),
  };

  const officialLoreById = buildOfficialLoreIndex(
    officialByFaction.allied,
    officialByFaction.soviet,
    officialByFaction.epsilon,
    officialByFaction.foehn
  );

  // Build lookup of MentalOmegaMaps coop entries by Description and by map file basename
  const coopEntryByDesc = new Map();
  const coopEntryByBasename = new Map();
  for (const [sec, entry] of Object.entries(mentalOmegaMaps)) {
    if (entry.Description) coopEntryByDesc.set(entry.Description, entry);
    const base = path.basename(sec).toLowerCase();
    coopEntryByBasename.set(base, entry);
  }

  // Load all 137 raw map JSONs
  const rawMapsById = new Map();
  const rawFactionById = new Map();
  for (const fac of FACTIONS) {
    const dir = path.join(MAPS_RAW_DIR, fac);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "_summary.json");
    for (const file of files) {
      const raw = readJson(path.join(dir, file));
      const id = raw.mission_id || raw.missionId;
      if (rawMapsById.has(id)) {
        throw new Error(`Duplicate mission_id detected: ${id}`);
      }
      rawMapsById.set(id, raw);
      rawFactionById.set(id, fac);
    }
  }

  // Verify 100% alignment between rawMapsById (137) and CANONICAL_TIMELINE_SLOTS
  const slotById = new Map();
  for (const fac of FACTIONS) {
    const slots = CANONICAL_TIMELINE_SLOTS[fac];
    slots.forEach((slot, idx) => {
      if (!rawMapsById.has(slot.id)) {
        throw new Error(`Timeline slot ${slot.id} (${fac}) missing from maps_raw!`);
      }
      if (rawFactionById.get(slot.id) !== fac) {
        throw new Error(`Timeline slot ${slot.id} faction mismatch!`);
      }
      slotById.set(slot.id, { ...slot, faction: fac, chronological_index: idx + 1 });
    });
  }
  if (slotById.size !== rawMapsById.size) {
    const missing = [...rawMapsById.keys()].filter((id) => !slotById.has(id));
    throw new Error(`Unscheduled missions in maps_raw: ${missing.join(", ")}`);
  }

  // Assemble all 137 mission dossiers
  const stats = {
    total_missions: 0,
    by_faction: { allied: 0, soviet: 0, epsilon: 0, foehn: 0 },
    by_category: { Act1: 0, Act2: 0, Origins: 0, SpecOps: 0, CoOp: 0, Ending: 0 },
    sp_playable_count: 0,
    sp_brief_en_resolved: 0,
    sp_brief_zh_resolved: 0,
    sp_brief_both_resolved: 0,
    sp_post_en_resolved: 0,
    sp_post_zh_resolved: 0,
    sp_post_both_resolved: 0,
    sp_load_brief_both_resolved: 0,
    coop_count: 0,
    coop_en_resolved: 0,
    coop_zh_resolved: 0,
    coop_both_resolved: 0,
    ending_count: 0,
    total_in_mission_texts: 0,
    total_action_11: 0,
    total_action_103: 0,
    total_nostr: 0,
    total_non_nostr: 0,
    total_text_en_resolved: 0,
    total_text_zh_resolved: 0,
    missing_en_in_mission: [],
    missing_zh_in_mission: [],
  };

  const timelineMaster = {
    metadata: {
      game: globalTimeline.metadata.game,
      canon_principle: globalTimeline.metadata.canon_principle,
      canon_boundary: globalTimeline.metadata.canon_boundary,
      total_chapters: 137,
      breakdown_by_faction: { allied: 43, soviet: 43, epsilon: 43, foehn: 8 },
      primary_sources: globalTimeline.metadata.primary_sources,
    },
    global_eras: globalTimeline.eras,
    act_two_convergence_and_divergence: globalTimeline.act_two_convergence_and_divergence,
    factions: {
      allied: [],
      soviet: [],
      epsilon: [],
      foehn: [],
    },
  };
  const manifestMissions = [];

  // Clear stale mission JSONs in sources/missions if any
  fs.mkdirSync(MISSIONS_OUT_DIR, { recursive: true });

  for (const fac of FACTIONS) {
    const fMeta = FACTION_META[fac];
    for (const slot of CANONICAL_TIMELINE_SLOTS[fac]) {
      const id = slot.id;
      const raw = rawMapsById.get(id);
      const slotInfo = slotById.get(id);
      const isEnding = ENDING_IDS.has(id);
      const isCoop = id.startsWith("COOP-");
      const isSpPlayable = !isEnding && !isCoop;

      const scenario = raw.scenario || raw.map_file || raw.mapFile || `${id}.MAP`;
      const mapKey = scenario.toUpperCase();
      const mo = missionmo[mapKey] || {};
      const bc = battleClient[id] || {};
      const offLore = officialLoreById.get(id) || null;

      // Resolve official_urls
      const urlSet = new Set();
      if (offLore?.source_urls) {
        for (const u of offLore.source_urls) urlSet.add(u);
      }
      urlSet.add("https://mentalomega.com/campaign");
      urlSet.add("https://mentalomega.com/story");
      const officialUrls = [...urlSet];

      // Titles, locations, briefings, load_brief, post
      let uiNameEn = null;
      let uiNameZh = null;
      let titleEn = null;
      let titleZh = null;
      let locationEn = null;
      let locationZh = null;
      let briefingEn = null;
      let briefingZh = null;
      let coopBriefingZh = null;
      let coopBriefingZhRaw = null;
      let loadBriefEn = null;
      let loadBriefZh = null;
      let loadMsgEn = null;
      let loadMsgZh = null;
      let postEn = null;
      let postZh = null;
      let clientDescZh = null;
      let clientLongDescZh = null;

      if (isCoop) {
        const desc =
          raw.client_meta?.description ||
          raw.coop_meta?.Description ||
          raw.metadata?.description ||
          null;
        const momEntry =
          (desc && coopEntryByDesc.get(desc)) ||
          coopEntryByBasename.get(path.basename(scenario, ".map").toLowerCase()) ||
          null;

        uiNameEn = offLore?.full_client_name || (offLore?.title ? `${fMeta.name_en}: ${offLore.title}` : null);
        uiNameZh = momEntry?.Description || desc;
        titleEn = offLore?.title || null;
        titleZh = stripUiTitlePrefixZh(uiNameZh);
        locationEn = offLore?.location || null;
        locationZh = parseCoopHeaderLocationZh(momEntry?.Briefing || raw.client_meta?.briefing || raw.coop_meta?.Briefing);

        briefingEn = offLore?.briefing || offLore?.official_description_and_briefing || offLore?.official_description || null;
        coopBriefingZhRaw = momEntry?.Briefing || raw.client_meta?.briefing || raw.coop_meta?.Briefing || raw.metadata?.longDescription || null;
        coopBriefingZh = cleanCoopBriefingZh(coopBriefingZhRaw);
        briefingZh = coopBriefingZh;
        clientDescZh = momEntry?.Description || desc;
        clientLongDescZh = coopBriefingZhRaw;
      } else {
        const uiKey = (mo.UIName || raw.missionmo_meta?.ui_name_csf_key || raw.missionmo_meta?.UIName || raw.metadata?.uiNameKey || "").toLowerCase();
        const lmKey = (mo.LSLoadMessage || raw.missionmo_meta?.load_message_csf_key || raw.missionmo_meta?.LSLoadMessage || raw.metadata?.loadMessageKey || "").toLowerCase();
        const lbKey = (mo.LSLoadBriefing || raw.missionmo_meta?.load_briefing_csf_key || raw.missionmo_meta?.LSLoadBriefing || raw.metadata?.loadBriefingKey || "").toLowerCase();
        const brKey = (mo.Briefing || raw.missionmo_meta?.briefing_csf_key || raw.missionmo_meta?.Briefing || raw.metadata?.briefingKey || "").toLowerCase();

        uiNameEn = enCsf.get(uiKey)?.text?.trim() || null;
        uiNameZh = zhCsf.get(uiKey)?.text?.trim() || null;
        titleEn = offLore?.title || stripUiTitlePrefixEn(uiNameEn);
        titleZh = stripUiTitlePrefixZh(uiNameZh);

        loadMsgEn = enCsf.get(lmKey)?.text?.trim() || null;
        loadMsgZh = zhCsf.get(lmKey)?.text?.trim() || null;

        if (isEnding) {
          locationEn = offLore?.location || ENDING_LOCATIONS_EN[id] || null;
          locationZh = ENDING_LOCATIONS_ZH[id] || null;
          briefingEn = null;
          briefingZh = null;
          loadBriefEn = null;
          loadBriefZh = null;
          postEn = null;
          postZh = null;
        } else {
          locationEn = parseLoadMsgLocationEn(loadMsgEn) || offLore?.location || null;
          locationZh = parseLoadMsgLocationZh(loadMsgZh) || null;
          briefingEn = enCsf.get(brKey)?.text?.trim() || null;
          briefingZh = zhCsf.get(brKey)?.text?.trim() || null;
          loadBriefEn = enCsf.get(lbKey)?.text?.trim() || null;
          loadBriefZh = zhCsf.get(lbKey)?.text?.trim() || null;

          const postKey = (POST_ALIASES[id] || `post:${id}`).toLowerCase();
          postEn = enCsf.get(postKey)?.text?.trim() || null;
          postZh = zhCsf.get(postKey)?.text?.trim() || null;
        }

        clientDescZh = bc.Description || raw.client_meta?.description || null;
        clientLongDescZh = bc.LongDescription || raw.client_meta?.long_description || null;
      }

      // Build chapter metadata
      const chapterNumber = String(slotInfo.chronological_index).padStart(2, "0");
      const chapterTitle = titleZh || titleEn || id;
      const chapterFile = `chapters/${fMeta.folder}/${chapterNumber}_${id}.md`;

      // Evidence sources
      const evidenceSources = [
        `sources/maps_raw/${fac}/${id}.json`,
        ...officialUrls,
      ];
      if (!isCoop) evidenceSources.push("sources/ini/missionmo.json");
      if (isSpPlayable) evidenceSources.push("sources/ini/BattleClient.json");
      if (isCoop) evidenceSources.push("sources/ini/MentalOmegaMaps.json");
      if (id === "EPSEND" || id === "EREALITY") evidenceSources.push("sources/lore/rckvid_subtitles.json");

      // In-mission texts
      const { items: inMissionTexts, stats: textStats } = buildOrderedInMissionTexts(raw, fac, enCsf, zhCsf);

      const dossier = {
        mission_id: id,
        mission_code: offLore?.code || (isCoop || isEnding ? id : id),
        faction: fac,
        faction_en: fMeta.name_en,
        faction_zh: fMeta.name_zh,
        category: slotInfo.category,
        act: raw.act ?? (bc.Act ? Number(bc.Act) : null),
        chronological_index: slotInfo.chronological_index,
        chapter_number: chapterNumber,
        chapter_title: chapterTitle,
        chapter_file: chapterFile,
        era_or_anchor: slotInfo.era,
        date_or_phase: slotInfo.date,
        chronological_anchor_note: slotInfo.anchor,
        evidence_sources: evidenceSources,
        scenario,
        resolved_from: raw.resolved_from || raw.sourceArchive || raw.source || null,
        official_urls: officialUrls,
        title_en: titleEn,
        title_zh: titleZh,
        ui_name_en: uiNameEn,
        ui_name_zh: uiNameZh,
        location_en: locationEn,
        location_zh: locationZh,
        briefing_en: briefingEn,
        briefing_zh: briefingZh,
        coop_briefing_zh: coopBriefingZh,
        coop_briefing_zh_raw: coopBriefingZhRaw,
        load_brief_en: loadBriefEn,
        load_brief_zh: loadBriefZh,
        load_message_en: loadMsgEn,
        load_message_zh: loadMsgZh,
        post_en: postEn,
        post_zh: postZh,
        client_description_zh: clientDescZh,
        client_long_description_zh: clientLongDescZh,
        basic: raw.Basic || raw.basic || null,
        official_lore: offLore,
        rckvid_subtitles: (id === "EPSEND" || id === "EREALITY") ? rckvidSubtitles : null,
        in_mission_texts: inMissionTexts,
        stats: textStats,
      };

      writeJson(path.join(MISSIONS_OUT_DIR, `${id}.json`), dossier);

      // Update timeline_master entry
      timelineMaster.factions[fac].push({
        chronological_index: slotInfo.chronological_index,
        chapter_number: chapterNumber,
        chapter_title: chapterTitle,
        chapter_file: chapterFile,
        mission_id: id,
        mission_code: offLore?.code || id,
        title_en: titleEn,
        title_zh: titleZh,
        category: slotInfo.category,
        era_or_anchor: slotInfo.era,
        date_or_phase: slotInfo.date,
        chronological_anchor_note: slotInfo.anchor,
        location_en: locationEn,
        location_zh: locationZh,
        dossier_file: `sources/missions/${id}.json`,
        evidence_sources: evidenceSources,
        official_urls: officialUrls,
      });

      const resolvedFrom = dossier.resolved_from;
      manifestMissions.push({
        mission_id: id,
        mission_code: offLore?.code || id,
        faction: fac,
        category: slotInfo.category,
        chronological_index: slotInfo.chronological_index,
        chapter_number: chapterNumber,
        chapter_title: chapterTitle,
        chapter_file: chapterFile,
        dossier_file: `sources/missions/${id}.json`,
        scenario,
        source_mix: resolvedFrom && resolvedFrom.toLowerCase().endsWith(".mix") ? resolvedFrom : null,
        source_map: resolvedFrom && !resolvedFrom.toLowerCase().endsWith(".mix") ? resolvedFrom : scenario,
      });

      // Update global stats
      stats.total_missions++;
      stats.by_faction[fac]++;
      stats.by_category[slotInfo.category]++;

      if (isSpPlayable) {
        stats.sp_playable_count++;
        if (briefingEn) stats.sp_brief_en_resolved++;
        if (briefingZh) stats.sp_brief_zh_resolved++;
        if (briefingEn && briefingZh) stats.sp_brief_both_resolved++;
        if (postEn) stats.sp_post_en_resolved++;
        if (postZh) stats.sp_post_zh_resolved++;
        if (postEn && postZh) stats.sp_post_both_resolved++;
        if (loadBriefEn && loadBriefZh) stats.sp_load_brief_both_resolved++;
      } else if (isCoop) {
        stats.coop_count++;
        if (briefingEn) stats.coop_en_resolved++;
        if (coopBriefingZh) stats.coop_zh_resolved++;
        if (briefingEn && coopBriefingZh) stats.coop_both_resolved++;
      } else if (isEnding) {
        stats.ending_count++;
      }

      stats.total_in_mission_texts += textStats.in_mission_texts_total;
      stats.total_action_11 += textStats.action_11_count;
      stats.total_action_103 += textStats.action_103_count;
      stats.total_nostr += textStats.nostr_count;
      stats.total_non_nostr += textStats.non_nostr_count;
      stats.total_text_en_resolved += textStats.resolved_en_count;
      stats.total_text_zh_resolved += textStats.resolved_zh_count;
      for (const mk of textStats.missing_en_keys) {
        stats.missing_en_in_mission.push({ mission_id: id, csf_key: mk });
      }
      for (const mk of textStats.missing_zh_keys) {
        stats.missing_zh_in_mission.push({ mission_id: id, csf_key: mk });
      }
    }
  }

  // Write timeline_master.json
  writeJson(path.join(SOURCES_DIR, "timeline_master.json"), timelineMaster);

  // Write factions_and_heroes_canon.json
  const canonTable = buildFactionsAndHeroesCanon(zhTerm, rawRules, officialByFaction);
  writeJson(path.join(LORE_DIR, "factions_and_heroes_canon.json"), canonTable);

  // Write sources_manifest.json
  const manifest = {
    generated_at: new Date().toISOString(),
    generator: "scripts/assemble_sources.mjs",
    game_version: "Mental Omega 3.3.6",
    coverage: stats,
    csf_counts: {
      en_total_unique_keys: enCsf.size,
      zh_total_unique_keys: zhCsf.size,
    },
    post_aliases_applied: POST_ALIASES,
    rckvid_attached_to: ["EPSEND", "EREALITY"],
    outputs: {
      mission_dossiers_dir: "sources/missions/",
      mission_dossier_count: stats.total_missions,
      timeline_master: "sources/timeline_master.json",
      factions_and_heroes_canon: "sources/lore/factions_and_heroes_canon.json",
      sources_index: "sources/SOURCES_INDEX.md",
    },
    missions: manifestMissions,
  };
  writeJson(path.join(SOURCES_DIR, "sources_manifest.json"), manifest);

  // Write SOURCES_INDEX.md
  const mdLines = [
    "# Mental Omega 3.3.6 — Assembled Sources Index",
    "",
    `- **Generated by:** \`scripts/assemble_sources.mjs\``,
    `- **Total Dossiers:** **${stats.total_missions}** (\`${stats.sp_playable_count}\` playable SP + \`${stats.coop_count}\` Co-Op + \`${stats.ending_count}\` Endings: \`ALLEND\`, \`SOVEND\`, \`EPSEND\`, \`FOEEND\`)`,
    `- **Faction Counts:** Allied \`${stats.by_faction.allied}\` · Soviet \`${stats.by_faction.soviet}\` · Epsilon \`${stats.by_faction.epsilon}\` · Foehn \`${stats.by_faction.foehn}\``,
    `- **SP Briefings (\`Brief:*\`) EN & ZH Resolved:** \`${stats.sp_brief_both_resolved}/${stats.sp_playable_count}\``,
    `- **SP Post-Mission (\`post:*\` incl. 3 explicit aliases) EN & ZH Resolved:** \`${stats.sp_post_both_resolved}/${stats.sp_playable_count}\``,
    `- **SP Load Briefings (\`LoadBrief:*\`) EN & ZH Resolved:** \`${stats.sp_load_brief_both_resolved}/${stats.sp_playable_count}\``,
    `- **Co-Op Briefings EN & ZH Paired:** \`${stats.coop_both_resolved}/${stats.coop_count}\``,
    `- **In-Mission Text Actions (Action 11 + Action 103):** \`${stats.total_in_mission_texts}\` total (\`${stats.total_action_11}\` Action 11 + \`${stats.total_action_103}\` Action 103; \`${stats.total_nostr}\` \`NOSTR:\` sentinels; EN resolved \`${stats.total_text_en_resolved}/${stats.total_non_nostr}\`, ZH resolved \`${stats.total_text_zh_resolved}/${stats.total_non_nostr}\`)`,
    `- **CSF Key Pool:** EN \`${enCsf.size}\` unique keys · ZH \`${zhCsf.size}\` unique keys`,
    `- **Special Cutscene Subtitles:** \`RCKVID\` (${rckvidSubtitles.lines.length} EN/ZH lines) attached to \`EREALITY.json\` and \`EPSEND.json\``,
    "",
    "## Key Deliverable Artifacts",
    "",
    "| Artifact | Purpose |",
    "| :--- | :--- |",
    "| `sources/missions/<MISSION_ID>.json` | 137 complete per-mission dossiers (EN/ZH titles, locations, briefings, post-mission texts, ordered in-mission dialogues, official lore & URLs) |",
    "| `sources/timeline_master.json` | Immutable canonical chapter numbering (`01`–`43` / `01`–`08`), `chapter_file` paths, eras, dates, and cross-faction anchors |",
    "| `sources/lore/factions_and_heroes_canon.json` | Unified canonical ZH/EN terminology table merging `zh_terminology_official.json`, `raw_rules_units.json`, and `*_official.json` |",
    "| `sources/sources_manifest.json` | Machine-readable extraction & verification manifest |",
    "",
    "## Canonical Chapter Index by Faction",
    "",
  ];

  for (const fac of FACTIONS) {
    const fm = FACTION_META[fac];
    mdLines.push(`### ${fm.index}. ${fm.name_en} (${fm.name_zh}) — ${timelineMaster.factions[fac].length} Chapters`);
    mdLines.push("");
    mdLines.push("| # | Code / ID | Category | Chapter Title (ZH) | English Title | Date / Phase | Chapter File |");
    mdLines.push("| :---: | :--- | :--- | :--- | :--- | :--- | :--- |");
    for (const ch of timelineMaster.factions[fac]) {
      mdLines.push(
        `| ${ch.chapter_number} | \`${ch.mission_id}\` | ${ch.category} | ${ch.chapter_title} | ${ch.title_en} | ${ch.date_or_phase} | \`${ch.chapter_file}\` |`
      );
    }
    mdLines.push("");
  }

  fs.writeFileSync(path.join(SOURCES_DIR, "SOURCES_INDEX.md"), mdLines.join("\n"), "utf8");

  console.log("Assembly complete!");
  console.log(JSON.stringify(stats, null, 2));
}

main();
