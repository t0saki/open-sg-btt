# Open SG BTT · 新加坡 BTT 通关宝典

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2563eb.svg)](https://t0saki.github.io/open-sg-btt/)
[![License: MIT](https://img.shields.io/badge/License-MIT-dc2626.svg)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6.svg)](./tsconfig.json)
[![Pass Standard](https://img.shields.io/badge/SG_BTT_Pass-45%2F50_(90%25)-059669.svg)](#why-open-sg-btt)

**[Live Demo](https://t0saki.github.io/open-sg-btt/)** · **[GitHub Repository](https://github.com/t0saki/open-sg-btt)** · **[简体中文文档 (README.zh-CN.md)](./README.zh-CN.md)** · **[Contributing Guide](./CONTRIBUTING.md)** · **[Verified Legal Facts Sheet](./docs/official-facts-sheet.md)**

**Open SG BTT** is an open-source, privacy-first, trilingual (**Simplified Chinese · Official English · Side-by-Side Bilingual**) web platform engineered to help **Mainland China Class C1/C2 driving licence holders** and **Singapore learners** pass the **Singapore Basic Theory Test (BTT)** (`>= 45/50 = 90%`) and convert to a **Singapore Class 3 / 3A Qualified Driving Licence (QDL)** in **2 to 5 hours** of focused study.

---

## Why Open SG BTT?

Experienced drivers from Right-Hand Traffic (RHT) jurisdictions (such as Mainland China, USA, or Europe) often fail the Singapore BTT at **42–44 / 50**—not from lack of driving experience, but because of **Left-Hand Traffic (LHT) muscle-memory inversions**, **Singapore-specific statutory numbers**, and **Commonwealth traffic terminology**:

- **No Left Turn on Red** (`12 demerit points + S$400`) unless a Green Arrow illuminates or a channelised pre-signal **Slip Road** has a *Give Way* sign.
- **U-Turns Prohibited by Default** at all junctions and median openings unless a blue **U-Turn Permitted** sign explicitly allows it.
- **Clockwise Roundabouts (`交通圈`)**: Enter left, circulate clockwise, and **give way to all traffic from your RIGHT**.
- **Full-Day Bus Lanes** (Yellow + Red continuous lines) operate **Monday–Saturday, 7:30 AM – 11:00 PM** (active all day Saturday!).
- **1-Year Probationary Period for Converted Drivers**: Newly converted QDL holders must display the fluorescent orange triangular probationary plate (top-right of front & rear windscreens viewed from outside) and face **licence revocation at `> 12` (`13+`) demerit points**!

---

## Key Features

### 1. `⚡ 3H Express Pass Bootcamp` (2–5 Hour Fast-Track Flow)
Designed specifically for experienced drivers who want >=95% pass probability in a single focused study session without grinding 700 trivial common-sense questions:
1. **Stage 1 (~25m)** — **15 Fatal CN → SG Muscle-Memory Inversions** interactive mastery cards.
2. **Stage 2 (~30m)** — **Exact Statutory Numbers Cheat Grid** + **35 High-Risk Confusable Signs & Hand Signals Sprint**.
3. **Stage 3 (~55m)** — **Golden 120 Core Archetypes**: 120 deterministically curated, zero-fluff, high-trap questions covering every distinct exam pitfall.
4. **Stage 4 (~60m)** — **2× `>= 47/50 (94%)` Mock Exam Gate + Mistake Zero Certification**.

### 2. Trio Language Switcher (`中文` | `EN` | `双语`) + `Peek CN (L)`
- Practice in **Official Singapore English** (with a 1-click/`L` shortcut to peek at the Chinese explanation and CN→SG habit warning), **Official Singapore Mandarin**, or **Side-by-Side Bilingual Mode**.

### 3. 765 Bilingual Exam-Grade Question Bank & Practice Arena
- **765 audited MCQs** (`290` Rules/Signs + `295` Driving/LHT Traps + `180` Public SPF/Candidate Exam Recalls) organized across **10 Official SPF *Basic Theory of Driving (BTD)* Syllabus Categories**.
- Dedicated filters for **Golden 120 Archetypes**, **Real-Exam Recall Edge Cases (`HYR-*`)**, **CN→SG Muscle-Memory Traps**, **Visual & Sign Questions**, **3-Star Hard Questions**, **Unseen Only**, and instant **Global Search**.
- Full keyboard navigation (`1`–`3` select option, `Enter`/`→` next, `←` previous, `B` bookmark, `L` peek Chinese).

### 4. Authentic 50Q / 50-Min BTT Mock Exam Simulator
- **Dual UI Skins**: Switch live between **CDC / BBDC / SSDC Driving Centre Touch-Screen Kiosk Mode** (50-button numbered status matrix, Flag for Review, countdown clock, zero answer leak before submit) and **Modern Clean Mode**.
- **Paper Generators**: Stratified Syllabus Random Paper, **CN-Driver Killer Trap Exam**, **Real-Exam Recall Paper**, **Adaptive Weakness Paper**, plus **10 Fixed Benchmark Standard Papers (`Paper #1` – `Paper #10`)**.
- **Post-Exam Diagnostic Report**: Category accuracy breakdown + automatic enrollment of missed questions into your **SM-2 Mistake Notebook**.

### 5. Smart Mistake Notebook & SuperMemo SM-2 Spaced Repetition
- Tracks miss frequency, SM-2 Ease Factor & review intervals, and **"3-Streak Mastery (`三连对斩题`)"** progression.

### 6. 101 Vector Road Signs, Markings & RHD Signals Encyclopedia + Flash-Drill
- Pure crisp SVG illustrations strictly adhering to **Singapore Left-Hand Traffic (LHT)** and **Right-Hand Drive (RHD)** geometry (clockwise roundabouts, vehicles on the left side of the road, driver's right arm extending from the right window).

### 7. CN → SG Licence Conversion Handbook & 4 Interactive LHT Labs
- **5-Tab Handbook**: Step-by-step SPF Foreign Licence Conversion SOP & document checklist, 25+ CN-vs-SG Inversion Matrix cards, Printable 2-Hour Pre-Exam Cram Sheet, 12-Chapter BTD Study Notes, and a 65+ Trilingual Term Glossary (`SG English` ↔ `SG Mandarin` ↔ `Mainland 科目一`).
- **4 Interactive Labs**: Top-Down LHT Junction & Roundabout Simulator, Live Bus Lane Clock & Scenario Checker, Wet/Dry 2s/4s Stopping Distance Lab, and Ishihara-Style Colour Perception + DIPS Calculator.

### 8. 100% Client-Side Privacy & JSON Data Portability
- Zero backend, zero tracking, zero sign-up. Export or restore your entire study progress as a `.json` file anytime, and deploy anywhere (including GitHub Pages subpaths via `base: './'`).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Run TypeScript check + Vitest unit & question-bank integrity tests
npm run typecheck
npm test

# 4. Build static production bundle (outputs to ./dist)
npm run build
```

---

## Project Architecture

```text
open-sg-btt/
├── docs/                        # Verified SPF / Highway Code / LTA legal reference sheets
├── public/                      # Favicon SVG & PWA manifest
├── src/
│   ├── types/schema.ts          # Canonical TypeScript data contracts
│   ├── data/                    # 10 syllabus categories & 765 bilingual BTT questions
│   ├── visuals/                 # 101 LHT/RHD vector road signs, markings, scenarios & signals
│   ├── handbook/                # CN->SG conversion SOP, cram sheets, BTD chapters & glossary
│   ├── labs/                    # 4 interactive Left-Hand Traffic visual simulators
│   ├── store/                   # localStorage state, SM-2 engine, exam generator & Golden 120 curator
│   ├── components/              # Navbar, QuestionCard, SettingsModal
│   └── pages/                   # Bootcamp, Dashboard, Practice, MockExam, Mistakes, Signs
└── tests/                       # Vitest unit & full question-bank schema/reference tests
```

---

## Disclaimer

Open SG BTT is an independent, community-built educational tool aligned with publicly available Singapore Police Force (SPF) *Basic Theory of Driving* and *Road Traffic Act / Highway Code* rules. It is not affiliated with or endorsed by SPF, LTA, CDC, BBDC, or SSDC. Always refer to `police.gov.sg` and `onemotoring.lta.gov.sg` for official statutory updates.

## License

Released under the [MIT License](./LICENSE).
