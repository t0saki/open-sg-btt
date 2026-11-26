# Public & Official Sources for Singapore BTT & Foreign Licence Conversion

This document catalogs the authoritative statutory portals, official government learning materials, open-source datasets/benchmarks, and public reference ecosystems verified for **Open SG BTT (`open-sg-btt`)**, along with our clean-room licensing compliance guidelines.

---

## 1. Official Singapore Government Primary Authorities

1. **Singapore Police Force (SPF) — Traffic Police (`police.gov.sg`)**
   - **Basic Theory of Driving (BTD) Official Handbook**: Published by Singapore Traffic Police in 4 official languages (**English, Chinese `《基本驾驶理论》`, Malay, Tamil**) via the SPF Online Learning Portal (`police.gov.sg` -> *Advisories / Traffic / Online Learning Portal*). Covers traffic signs, road markings, signals, defensive driving, Highway Code rules, and Driver Improvement Points System (DIPS).
   - **SPF Driving / Riding Theory Test Mock Practice Portal**: Official online sample practice interface hosted on `police.gov.sg` demonstrating the 3-option MCQ touch-screen format.
   - **Foreign Driving Licence Conversion e-Service**: Official Traffic Police conversion requirements, accepted translation criteria, digital driving licence details, and online pre-assessment application (`go.gov.sg/foreign-driving-licence-conversion` / `police.gov.sg/e-Services`).
   - **Driver Improvement Points System (DIPS)**: Official demerit point schedules, probationary revocation rules (`> 12` points in 12 months, plus announced Jan 2027 DIPS adjustments), and suspension frameworks.

2. **Singapore Statutes Online — Attorney-General's Chambers (`sso.agc.gov.sg`)**
   - **Road Traffic Act 1961**: Primary legislation governing driver licensing, drink-driving limits (`35 µg / 100 ml` breath; `80 mg / 100 ml` blood), speed limits, and dangerous/careless driving offences.
   - **Highway Code (Cap. 276, R 11)**: Statutory code specifying Keep-Left rules, overtaking rules, junction & roundabout priority, Paragraph 91 prohibited parking distances (`3 m` fire hydrant, `6 m` junction, `9 m` bus stop), lighting rules, and police/driver hand signals.
   - **Road Traffic (New Drivers) Rules**: Statutory framework governing the 1-year probationary period, mandatory front and rear triangular `P-plate` display, 6-point warning notices, and `13+` demerit point licence revocation.
   - **Road Traffic (Pedestrian Crossings) Rules**: Statutory rules establishing the **50-metre** mandatory crossing rule (Rule 3), Belisha beacons, Zebra-controlled white zig-zag areas, No-Stopping (Rule 10), and No-Overtaking (Rule 11).
   - **Road Traffic (Expressway Traffic) Rules** & **Excluded Vehicles Rules**: Expressways access rules, `L`-plate learner prohibition (Rule 10), emergency road shoulder rules (Rule 6), and tunnel height restrictions (`4.5 m`).
   - **Road Traffic (Motor Vehicles, Wearing of Seat Belts) Rules**: Mandatory front/rear seatbelts, `< 1.35 m` approved child restraint rule (Rule 8), and rear-seat taxi exemption (`Rule 8(2)(a)`).
   - **Road Traffic (Driver Improvement Points System) Rules (`RTA1976-R25`)**: Complete statutory Schedule of demerit point values across traffic offences.

3. **Land Transport Authority (LTA) — OneMotoring (`onemotoring.lta.gov.sg`)**
   - Official visual specifications and motorist guides for **Normal vs Full-Day Bus Lanes** (operating hours & dashed turn markings), **Yellow Box Junctions**, **Silver Zones (`40 km/h` / `30 km/h`)**, **Enhanced School Zones (`40 km/h`)**, **ERP (Electronic Road Pricing)** gantries, expressway tunnels & **EMAS (`1800-2255-582`)** recovery procedures, and kerbside parking line markings.

---

## 2. Approved Singapore Driving Centres (BTT Registration & Testing)

| Driving Centre | Region | Official Website | Role in Foreign Licence Conversion |
| :--- | :--- | :--- | :--- |
| **ComfortDelGro Driving Centre (CDC)** | East / Central (`205 Ubi Ave 4`) | `https://www.cdc.com.sg` | Foreign Conversion BTT-only enrolment, eyesight & colour-blindness test, digital photo, and computerised BTT exam hall (adjacent to Traffic Police HQ at `10 Ubi Ave 3`). |
| **Bukit Batok Driving Centre (BBDC)** | West (`815 Bukit Batok West Ave 5`) | `https://info.bbdc.sg` | Foreign Conversion BTT-only enrolment, eyesight & colour-blindness screening, digital photo, and computerised BTT testing. |
| **Singapore Safety Driving Centre (SSDC)** | North (`2 Woodlands Industrial Park E4`) | `https://ssdcl.com.sg` | Foreign Conversion BTT-only enrolment, eyesight & colour-blindness screening, digital photo, and computerised BTT testing. |

---

## 3. Open-Source Repositories, Benchmarks & Community Ecosystems Surveyed

1. **GovTech Singapore Responsible AI — `experiment_knowornot` / `PolicyBench`**
   - GitHub: `https://github.com/govtech-responsibleai/experiment_knowornot`
   - Hugging Face: `govtech/PolicyBench`
   - *Relevance*: Public research repository by GovTech Singapore evaluating LLM accuracy on Singapore public policy documents, including scripts (`create_BTT_questions.py`) structured around official *Basic Theory of Driving* rules and statutory Q&A evaluation.
2. **Public BTT Study & Mock Portals (Ecosystem Survey)**
   - Community study sites (`btt.sg`, `sgdriving.sg`, `basictheorytestsg.com`, `finaltheorytest.org`, etc.) confirm learner demand for:
     - Authentic **3-option MCQ** mock exam simulation (`50 questions / 50 minutes / 45 pass`),
     - High-clarity **vector Singapore road signs & Left-Hand Traffic junction diagrams**, and
     - **Bilingual English <-> Chinese explanations** plus **Mainland China (`科目一`) cognitive-flip guidance** — a major gap in existing public tools, which are overwhelmingly English-only and aimed at teenage first-time learners rather than experienced right-hand-traffic licence converters.

---

## 4. Clean-Room Open-Source Content & Copyright Policy (`MIT License`)

- **Facts & Traffic Laws Are Public Domain Facts**: Statutory speed limits, distances, operating hours, demerit points, and traffic sign semantics originate from public Singapore legislation and safety rules.
- **100% Original Question Text & Bilingual Explanations**: Every question stem, 3-option distractor set, bilingual explanation, and `cnDriverTrap` warning in `open-sg-btt` is authored from scratch in clean-room style grounded in verified statutory rules — **no proprietary driving school mock questions or copyrighted handbook paragraphs are copied verbatim**.
- **100% Original Vector SVG Artwork**: All 101 road signs, road markings, Left-Hand Traffic junction scenarios, and RHD hand signal illustrations in `src/visuals/` and `src/labs/` are original React/SVG vector components following standard Vienna/Commonwealth/LTA geometric conventions.
