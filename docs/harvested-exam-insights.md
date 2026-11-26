# Harvested Singapore BTT Exam Insights, Public Question Bank Forensics & Candidate Recalls

> **Compiled by**: `btt-harvester`
> **Cross-Checked Against**: [`docs/official-facts-sheet.md`](./official-facts-sheet.md) (SPF Traffic Police `police.gov.sg`, Singapore Statutes Online `sso.agc.gov.sg`, LTA OneMotoring `onemotoring.lta.gov.sg`)
> **Downstream Question Bank**: [`src/data/questions/harvested-high-yield.ts`](../src/data/questions/harvested-high-yield.ts) (`HARVESTED_HIGH_YIELD_QUESTIONS`, IDs `HYR-001`..`HYR-180`)

---

## 1. Executive Summary

While ~85% of Singapore's **Basic Theory Test (BTT)** appears intuitive, a **90% passing bar (`45 / 50` correct, maximum 5 mistakes)** means losing just **6 marks** on subtle legal phrasing, British/Singapore English modifiers, or right-hand-traffic muscle memory results in an immediate fail at **43–44 / 50**.

To ground `open-sg-btt` in authentic real-exam edge cases rather than synthetic guesswork, we harvested and cross-referenced:
1. **Official Singapore Police Force (SPF) Online Practice Sets (`police.gov.sg` / `form.gov.sg`)** — **148 official BTT MCQs** across 8 Traffic Police topic modules, plus official English (`bt-eng-2126.pdf`) and Chinese (`bt-chi-101024.pdf`) *Basic Theory of Driving (BTD)* handbook page mappings.
2. **10 Public GitHub Repositories** covering Singapore BTT/FTT question sets, bilingual flashcards, handbook study guides, and GovTech Singapore policy benchmarks (**314 unique text-complete MCQs** + **110 diagram/sign MCQs** consolidated and deduplicated).
3. **Real Learner & Foreign-Conversion Candidate Exam Recalls** from `r/drivingsg`, `r/askSingapore`, local driving blogs, and Chinese `小红书` (`Xiaohongshu`) conversion diaries — capturing CDC/BBDC/SSDC touch-screen quirks, Ishihara colour-vision screening details, Singapore Mandarin translation traps, and the exact subtle wording traps that decide 44/50 vs 49/50.

---

## 2. Official SPF BTD Syllabus & Live `form.gov.sg` Portal Forensics

### 2.1 Official SPF *Basic Theory of Driving (BTD)* Structure
The Traffic Police curriculum (`police.gov.sg` Online Learning Portal) divides BTT knowledge into two pillars:
- **Part A — Driving Licences & Administration**:
  - Minimum age (**18 years**), visual acuity & colour perception, Classes of Driving Licences (**Class 3**: unladen weight `<= 3,000 kg` & `<= 7 passengers` excl. driver; non-electric LGVs/tractors `<= 2,500 kg` ULW; **Class 3A**: automatic without clutch pedal; **Class 3C/3CA** for Work Permit / S Pass conversions).
  - **PDL** (`L-plate`, 2-year validity, **banned on expressways**) vs **QDL** (`1-year Probationary P-plate`, **allowed on expressways**, revoked at **`> 12` demerit points (`13+` pts)** or **2nd P-plate display offence**).
  - **DIPS (Driver Improvement Points System)**: Non-probationary first suspension at **`24+` points within 24 months** (12-week suspension); subsequent suspension at **`12+` points within 12 months**; clean slate after **12 consecutive offence-free months**.
- **Part B — Signs, Signals, Traffic Rules & Code of Conduct**:
  1. *Traffic Signs*: Mandatory (blue circles, plus red octagon `STOP` & inverted red-bordered triangle `GIVE WAY`), Prohibitory (red circles), Warning (red upward triangles), Regulatory/Information/Directional rectangles, Tunnel & Pedal-Cycle signs, EMAS signs.
  2. *Road Markings & Signals*: Centre white lines (broken hazard-lengthening strokes vs double continuous white barrier), Yellow kerbside parking lines (`Single`, `Double`, `Single Zig-Zag`, `Double Zig-Zag`), **White Zig-Zag Crossing Zones**, **Yellow Box Junctions**, **Normal vs Full-Day Bus Lanes**, Traffic Lights (`Green -> Amber -> Red -> Green`), **Police Officer Hand Signals** (highest priority!), and **RHD Driver Right-Arm Signals**.
  3. *Traffic Rules & Defensive Code of Conduct*: Keep-Left rule, overtaking & road hogging, junction right-of-way & clockwise roundabouts, expressways & tunnels, stopping/parking distances (`3 m` hydrant, `6 m` junction, `9 m` bus stop), `50 m` pedestrian crossing rule, `2-second` / `4-second` following gap, aquaplaning/skidding/wet-brake recovery, drink driving (`35 µg/100ml` breath, `80 mg/100ml` blood), headlights (`7:00 PM – 7:00 AM`), and Special Zones (**School Zones** & **Silver Zones** at `40 km/h` + `+2` extra demerit points).

### 2.2 Official SPF Practice Portal (`form.gov.sg`) Breakdown
Singapore Police Force hosts its official public BTT self-test via **FormSG** (`form.gov.sg` main index `67317e882e2ffcb14032e4a2`), organized into **8 official sets (148 unique 3-option MCQs)**:
1. `Blind Spots / Road Safety / BTT-General`
2. `Ambulance / Bus Lane / Zig Zag lines`
3. `Right Lane / Traffic Lights`
4. `Lane Discipline / Overtaking`
5. `Rules and Regulations`
6. `Alcohol / Road Safety`
7. `Seat belt / 2 second rule`
8. `Flood / Headlights`

---

## 3. Public Open-Source GitHub Repositories Survey & Audit

| Repository | GitHub License | Content & Technical Structure | Audit & Usage Notes |
| :--- | :--- | :--- | :--- |
| [`jiaweing/sg-theory-prep`](https://github.com/jiaweing/sg-theory-prep) | **MIT** | `src/btt/bank.json` (148 official SPF FormSG BTT questions), `tools/fetch_banks.py`, `src/btt/sheet.part.html` (empirical answer-pattern & handbook-diff cheatsheet), LHT SVG diagrams. | **Gold-standard MIT reference**. Documents exact statistical frequencies of official distractors and handbook-vs-portal discrepancies. |
| [`govtech-responsibleai/experiment_knowornot`](https://github.com/govtech-responsibleai/experiment_knowornot) | Public GovTech Research | `PolicyBench` benchmark scripts (`create_BTT_questions.py`) evaluating LLM statutory precision on Singapore Traffic Police BTD policy rules. | Confirms high-ambiguity statutory clauses tested in Singapore public policy benchmarks. |
| [`sathuvigan/sathu_vigan_btt_master`](https://github.com/sathuvigan/sathu_vigan_btt_master) | **MIT** | Lightweight Singapore BTT learning app scaffold. | Clean MIT license; minimal standalone question payload. |
| [`Sped0n/btt`](https://github.com/Sped0n/btt) | Unspecified (Public Study Repo) | `quiz/deck.json` (425 deduplicated BTT cards) + `quiz/explanations.json` (269 bilingual `en` / `zh-Hans` rule explanations citing exact page numbers in SPF `bt-eng-2126.pdf` and `bt-chi-101024.pdf`). | Actively flags & updates 20 legacy questions (`-r2` cards) where older recordings conflicted with current 2024/2026 SPF handbooks (`1.35 m` child restraint, Saturday Full-Day Bus Lane). |
| [`Derggggg/sg-btt-mock`](https://github.com/Derggggg/sg-btt-mock) | Unspecified (Public Study Repo) | `data/bank.json` — 6 full 50-question BTT mock papers (`299` questions: `175` text-only, `124` visual) with complete English & Simplified Chinese stems, options, and explanations. | High-value bilingual alignment showing how English stems map into natural Chinese study aids. |
| [`handsomejj12/btt-ftt-quiz`](https://github.com/handsomejj12/btt-ftt-quiz) | Unspecified (Public Study Repo) | `data/verified/b01.json`..`b15.json` (`300` BTT questions across Papers 1–6) + `data/notes.txt` documenting exact touch-screen typos and text descriptions of all `125` sign/diagram images. | `picture` metadata enables exact verification of which canonical road signs & junction layouts appear on real papers without bundling raster screenshots. |
| [`Sin991114/BTT`](https://github.com/Sin991114/BTT) | Unspecified (Public Study Repo) | `questions.json` + `answers.json` (`429` 3-option BTT MCQs). | Useful cross-validation corpus confirming answer keys across overlapping public questions. |
| [`PriyeshT/btt-portal`](https://github.com/PriyeshT/btt-portal) | Unspecified (Public Study Repo) | Next.js study portal (`src/data/rules.ts`, `signs.ts`, `markings.ts`) structuring signs, markings, and rules into learning paths. | Clean topic taxonomy reference. |
| [`pwaaron/sg-basic-theory-driving`](https://github.com/pwaaron/sg-basic-theory-driving) | Unspecified (Personal Study Copy) | Native HTML reading copy (`handbook.html`, `road-sense.html`) of the Singapore *Basic Theory of Driving* curriculum. | Confirms exact chapter headings and official Singapore English terminology. |
| [`zweihan/cdc-camper`](https://github.com/zweihan/cdc-camper) | Unspecified | Automation utility for CDC slot booking (BTT / RTT / PT / practical). | Reflects real-world CDC Ubi BTT slot scarcity (why foreign converters must book BTT months before their 12-month deadline!). |

> **Repository Engineering & Data Hygiene Note**: In `open-sg-btt`, we never bundle external raster `.png`/`.webp` screenshots (all visuals use our own 100% original left-hand-traffic React/SVG `VISUAL_CATALOG` in `src/visuals/`), and every harvested question in `HARVESTED_HIGH_YIELD_QUESTIONS` is verified against **current 2025/2026 Singapore statutes** in `docs/official-facts-sheet.md` with rich bilingual explanations and `cnDriverTrap` warnings.

---

## 4. Empirical Answer-Pattern Forensics (Official SPF Question Analysis)

Statistical analysis of the official Traffic Police BTT question pool (`jiaweing/sg-theory-prep` audit) reveals striking regularities in how TP constructs distractors vs correct answers:

| Phrase / Keyword in Option | Frequency Correct in Official Pool | Exact Exception(s) You Must Memorize! |
| :--- | :--- | :--- |
| **`"Maintain your speed"` / `"Keep normal speed"` / `"Carry on"` / `"Ignore"`** | **0 out of 21 (`0%`)** | **NEVER correct!** Even when approaching a **Green** traffic light, the official BTT answer is **"Slow down and be ready to stop"** — never "maintain your speed"! |
| **`"Improves"` / `"Better vision"` / `"Faster reaction"` / `"More alert"`** | **0 out of 15 (`0%`)** | **NEVER correct!** Used in alcohol, interior-light, and high-beam traps (e.g., switching on interior cabin lights at night **reduces** visibility outside). |
| **`"Switch on high beam"` / `"Engage higher gear"`** | **0 out of 9 (`0%`)** | **NEVER correct** on bends, steep slopes, floods, rain, or dazzle scenarios! Steep descents, steep ascents, and passable floods ALL require a **LOW gear (`1st/2nd gear`)**. |
| **`"Stop immediately"`** (when hearing an ambulance/police siren) | **0 (`0%`)** | **TRAP!** Stopping dead in your lane blocks the emergency vehicle! Correct answer: **Pull safely to the left/side (left or right on a one-way street) and stop *if necessary***. |
| **`"Accelerate"` / `"Quickly"` / `"Speed up"`** | **1 out of 40 (`2.5%`)** | **SOLE EXCEPTION**: Once you have **already moved out to overtake** another vehicle, you should **accelerate and complete the overtaking manoeuvre quickly** without exceeding the speed limit! Everywhere else, "speed up" is wrong. |
| **`"Sound your horn"`** | **1 out of 12 (`8.3%`)** | **SOLE EXCEPTION**: When a vehicle you are currently overtaking **drifts sideways toward your car**, sound your horn to warn the driver! Never horn at pedestrians, cyclists, buses pulling out, or slow learners. |
| **`"Only"`** | **1 out of 16 (`6.3%`)** | **SOLE EXCEPTION**: At a **flashing amber** traffic signal, *"Slow down and proceed across the junction **only** when it is safe to do so."* Options like `"slow speed only"`, `"driver only"`, `"fine only"` are traps! |
| **`"Rear-view mirror"` vs `"Wing mirror"` vs `"Over your shoulder"`** | Context-specific trap | Checking **blind spots** = **ALWAYS turn your head and look over your shoulder** (mirrors NEVER show blind spots!). Returning to the left lane **after overtaking** = wait until the overtaken car appears in your **interior rear-view mirror** (NOT left wing mirror!). Normal driving mirror scan = every **5 to 10 seconds**. |

---

## 5. Critical Discrepancies Between Official Handbook Editions & Legacy Practice Screens

Candidates who fail at 44/50 often get caught between an updated handbook edition and legacy question phrasing:

1. **`Two-Second Rule` vs `Three-Second Rule` (Dry Following Gap)**:
   - **What happened**: Legacy official Traffic Police practice sets (`form.gov.sg`), Chinese BTD editions (`bt-chi-101024.pdf`), and nearly all BTT exam papers test the **`Two-second rule`** (dry/good conditions, applicable at **all speeds**) and **`More than 2 seconds` / `Four-second rule`** on wet roads. However, the newest English *Basic Theory of Driving* PDF (`bt-eng-2126.pdf`) updated prose guidance to a "three-second rule".
   - **Exam Strategy**: Look at the 3 options! Official BTT MCQs never pit `"Two-second rule"` directly against `"Three-second rule"` as competing valid rules — they pit `"Two-second rule"` against `"Two metre rule"` or `"One car's length"`. Remember: **Follow = `2s` (dry) / `4s` (`>2s` wet); Signal = `3s` in advance; Check mirror = every `5–10s`!**
2. **Child Restraint Height (`< 1.35 m`) vs Obsolete Pre-2012 FormSG Questions (`1.5 m` / `< 8 years`)**:
   - **Current Law (`sso.agc.gov.sg`)**: Any passenger **below `1.35 metres` in height** (regardless of age) **must** use an approved child restraint or booster seat (rear-seat exemption applies **only to Taxis**, **NOT** Grab/Private Hire Cars).
   - **Audit Action**: Two un-updated pre-2012 questions (`1.5 m` seat-belt exemption and `< 8 years` age threshold) still linger on the public FormSG page; in `HARVESTED_HIGH_YIELD_QUESTIONS`, we enforce the current statutory **`< 1.35 m`** standard and explicitly flag the legacy wording in explanations.
3. **Normal Bus Lane Option Wording (`7:30–9:30 AM` Single Window vs Full Dual Window)**:
   - **Statutory Rule**: Normal (solid yellow) bus lanes operate **Monday to Friday, `7:30 AM – 9:30 AM` AND `5:00 PM – 8:00 PM`** (excluding Saturdays, Sundays, and Public Holidays).
   - **Real-Exam Quirk**: One real BTT question asks *"You are not allowed to drive into a bus lane on Monday to Friday from ___"* and lists only morning ranges (`7:30 a.m. to 9:30 a.m.` vs `7:00 a.m. to 9:30 a.m.` vs `7:15 a.m. to 10:00 a.m.`). Pick **`7:30 a.m. to 9:30 a.m.`**! Meanwhile, **Full-Day Bus Lanes (yellow + red double line)** operate **Monday to Saturday, `7:30 AM – 11:00 PM`** — the **Saturday `7:30 AM – 11:00 PM`** question is one of the highest-frequency traps in the entire exam!
4. **Authentic TP Screen Wording Quirks (`data/notes.txt` Forensics)**:
   - Real test items occasionally use slightly unpolished Singapore administrative English: e.g., *"alternative vehicles"* when describing **alternate (zipper) merging** where two lanes merge into one (`one vehicle from each lane alternately`), *"right most lane"*, *"two car's length"*, or *"through flood"*. Do not overthink grammar — focus on the underlying traffic rule!

---

## 6. Candidate Exam Recalls: Top 25 "43–44/50 Fail" Wording Traps & Test-Centre Reality

Synthesized from `r/drivingsg`, `r/askSingapore`, and Chinese `小红书` (`Xiaohongshu`) conversion recalls:

### 6.1 Test-Room, Touch-Screen & Eyesight Screening Quirks (CDC / BBDC / SSDC)
1. **Language Is Locked When Booking**: You choose **English** or **Chinese (`华文`)** when booking your BTT slot — you **cannot** toggle languages mid-exam on the official Traffic Police terminal!
   - *Why `open-sg-btt`'s Bilingual + Peek Mode is crucial*: Candidates who book English get tripped up by terms like `kerb`, `verge`, `cul-de-sac`, `brow of a hill`, `unladen weight`, `aquaplaning`, `carriageway`, `chevron`. Candidates who book Chinese get shocked by Singapore Mandarin terms (`交通圈` = 环岛, `路隆` = 减速带, `黄格` = 网状线, `让路` = 让行, `快速公路` = 高速公路, `回转` = 掉头, `死角` = 盲区, `踏下离合器` = 踩离合).
2. **Touch-Screen Terminal Behaviour**:
   - Terminals at CDC (Ubi), BBDC (Bukit Batok), and SSDC (Woodlands) use classic kiosk touch panels with a numbered grid, `Previous` / `Next`, and colour-coded review flags. Tap firmly **once** and verify your selected option row highlights clearly before pressing `Next` so an accidental double-tap doesn't skip or change an option.
   - Some hazard-perception questions display a scene frame from a short road clip (e.g., red bus stopped at a yellow bus bay with alighting passengers, or red car stopped before white zig-zags at a zebra crossing). **Golden Rule**: Always inspect road signs and road markings in the image **before** reading the story in the prompt!
3. **Eyesight & Ishihara Colour-Blindness Test Trap**:
   - Conducted at the driving centre counter before/during account registration.
   - **Visual Acuity (`6/12` / 25m)**: If you wear glasses or contact lenses, **bring and wear them**! Passing with corrective lenses encodes a mandatory corrective-lens condition on your Singapore QDL (driving without glasses afterwards is an offence).
   - **Ishihara Plates**: Staff flip through dotted colour plates quickly. Mild red-green colour-deficient (`色弱`) candidates who fail Ishihara plates are usually given a practical **Traffic Signal Colour Spot-Check** (identifying pure **Red, Amber, and Green** LED lights); only candidates unable to distinguish traffic light colours are rejected.

### 6.2 Top 20 Subtle Real-Exam Edge Cases Covered in `HARVESTED_HIGH_YIELD_QUESTIONS`
1. **Stopping Manual Car at Red Light**: *"Brake firmly and depress the clutch pedal **just before** the car comes to a complete stop"* — NEVER *"depress brake and clutch simultaneously"* or *"shift to neutral and coast"*!
2. **Flood Depth Unknown vs Passable Flood**: If **unsure** whether floodwater is passable -> **Take an alternative route**! If confirmed **passable** -> drive slowly in **1st gear (low gear)** keeping steady engine speed; **after** emerging -> **pump/apply footbrake lightly at low speed** to dry wet brake linings!
3. **Heavy Rain Lighting Trap**: Switch on **dipped headlights and tail-lights** during daytime heavy rain — NEVER drive with **hazard warning lights** switched on while moving (a super-common Mainland China habit)!
4. **Returning to Left Lane After Overtaking**: Return only when you can see the overtaken vehicle in your **interior rear-view mirror** (NOT left wing mirror!).
5. **Being Overtaken**: **Slow down** (do NOT even "maintain speed" if options offer "slow down and keep left", and NEVER accelerate!). If the vehicle you are overtaking speeds up -> **slow down and drop back behind it**.
6. **Overtaking on the Left**: Permitted when the vehicle ahead **signals an intention to turn right** (or in slow-moving queues / one-way streets) — NOT merely because the vehicle ahead is a heavy lorry!
7. **Unauthorised Person Waving You On**: If a pedestrian, passenger, or lorry attendant waves you out at a junction, **do NOT rely on their signal** — check traffic yourself and proceed only when safe. Only **uniformed Police Officers** (and authorised traffic wardens/marshals in statutory zones) override signals.
8. **Below-Limit Drink Driving Prosecution**: Even if your breath/blood alcohol is **below** `35 µg/100ml` or `80 mg/100ml`, if you lose proper control of the vehicle after drinking, you can **still be charged with drink driving** (`Road Traffic Act s.67`)!
9. **Dazzled by Oncoming High-Beam at Night**: Slow down and look toward the **LEFT kerb / road edge** (Mainland China `科目一` teaches looking right — instant fail if not flipped!).
10. **Sharp Left Bend at Night**: **Flash headlights (dip/main)** before the blind bend to warn unseen oncoming road users; **dip headlights** when rounding a bend behind or facing traffic.
11. **Yellow Box Right-Turn Exception**: Even on a **Green** light, never enter a Yellow Box if your straight exit is blocked — **EXCEPT** when turning **right** and prevented from leaving solely by oncoming traffic or other vehicles waiting to turn right.
12. **White Zig-Zag vs Single/Double Yellow Zig-Zag**: White zig-zags at pedestrian crossings forbid **BOTH overtaking AND stopping/parking** at all times (even for 1-second passenger drop-off!).
13. **Emergency Vehicle Siren on One-Way vs Two-Way Road**: Two-way road -> pull to the **left**; **One-way street** -> pull to **either the left OR right** side to clear a central path!
14. **Parking Gear on Steep Slope**: Facing **uphill** -> engage **1st gear** + handbrake; facing **downhill** -> engage **Reverse gear** + handbrake + turn front wheels toward the **left kerb**.
15. **Lateral Passing Gaps**: At least **`1.5 m`** when passing a **cyclist** or a pedestrian walking **with their back to you**; at least **`1.0 m`** when passing a pedestrian walking **facing you**.
16. **Motorcyclist Rain Shelters Under Flyovers**: Designated by `sign-rain-shelter-motorcyclists` strictly for **motorcyclists** in heavy rain — stopping on expressway road shoulders or slip roads under flyovers without an emergency is an offence (**4 demerit points**).
17. **Towing & Breakdown Rules**: Place reflective warning triangle **`>= 20 m`** behind vehicle on ordinary roads (expressway: pull to left shoulder, hazard lights on, evacuate via **left** doors behind guardrail, call EMAS `1800-2255-582`). Maximum tow rope/bar distance between vehicles must not exceed **`4.5 m`** (with visible warning flag/cloth if `> 1.8 m`).
18. **Tyre Inflation Trap**: **Over-inflation** wears out the **centre** of the tread and reduces road grip; **under-inflation** wears out **both outer edges (shoulders)** and increases fuel consumption/heat blowout risk!
19. **Bending Before Braking**: Always reduce speed and select the appropriate gear **before** entering a bend — never brake hard or depress the clutch **while** cornering!
20. **Foreign Licence Conversion Probationary Plate & 13-Point Trap**: Newly converted Class 3/3A drivers serve a mandatory **1-year probationary period**, must display the prescribed **probationary plate** (a **fluorescent orange equilateral triangle on a fluorescent yellow/yellow-green square plate, with NO letter `"P"` printed on it**) at the **top-right portion of BOTH the front and rear windscreens as viewed from outside the vehicle**, lose their licence on a **2nd probationary-plate offence**, and suffer **permanent QDL revocation** at **`13+` demerit points (`> 12` points)** within 12 months!
