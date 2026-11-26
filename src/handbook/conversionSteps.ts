import type { ConversionStep, DrivingCentreInfo } from './types';

export const DRIVING_CENTRES: DrivingCentreInfo[] = [
  {
    code: 'CDC',
    name: {
      en: 'ComfortDelGro Driving Centre (CDC — Ubi)',
      zh: '康福德高驾校 CDC（东部乌美 Ubi）',
    },
    region: { en: 'East / Central-East', zh: '东部（紧邻交警总部 TP HQ）' },
    address: '205 Ubi Avenue 4, Singapore 408805',
    nearestMrt: {
      en: 'Ubi MRT (DT27, ~8 min walk) / MacPherson MRT (CC10/DT26)',
      zh: '滨海市区线 Ubi 乌美站（DT27，步行约 8 分钟）',
    },
    accountOpening: {
      en: 'Enrol online/app under "Foreign Driving Licence Conversion (BTT Only)" (~S$50–S$75), then attend brief counter appointment for ID verification.',
      zh: '官网或 App 选择“Foreign Licence Conversion (BTT Only)”纯理论账户（约 S$50–S$75，切勿误报几千新币的全套实操学车班！），按预约到场核验证件。',
    },
    eyesightAndPhoto: {
      en: 'On-site visual acuity & Ishihara colour-blindness screening + mandatory digital photo (wear dark collared top for white background).',
      zh: '现场测视力（可戴眼镜）+ 石原氏色盲图谱筛查 + 拍摄电子驾照底片（白底，建议穿深色有领上衣、露眉露耳）。',
    },
    bttFee: 'S$6.50 TP test fee (S$7.20 from 13 Mar 2026) + ~S$2.94 admin',
    bookingTip: {
      en: 'Located right next door to Traffic Police HQ (10 Ubi Ave 3)! Check if your CDC account requires clearing 1 internal e-Trial/Evaluation or unlocks TP BTT directly; refresh mornings/late nights for cancelled BTT slots.',
      zh: '地理位置神仙级——就在乌美交警总部（10 Ubi Ave 3）隔壁街！注意看账户内是否需先完成一次内部模拟测验或直接解锁预约 TP BTT；考位紧张时早晚刷退考释放名额最快。',
    },
    officialUrl: 'https://www.cdc.com.sg',
  },
  {
    code: 'BBDC',
    name: {
      en: 'Bukit Batok Driving Centre (BBDC — Bukit Batok)',
      zh: '武吉巴督驾校 BBDC（西部 Bukit Batok）',
    },
    region: { en: 'West', zh: '西部（裕廊 / 武吉巴督 / 国大南大首选）' },
    address: '815 Bukit Batok West Avenue 5, Singapore 659085',
    nearestMrt: {
      en: 'Bukit Gombak MRT (NS3, ~10 min walk or 1 bus stop)',
      zh: '南北线红线 Bukit Gombak 武吉甘柏站（NS3，步行约 10 分钟）',
    },
    accountOpening: {
      en: 'Register online via Singpass for Foreign Conversion BTT-only package (~S$55–S$90), book counter slot for eyesight & photo.',
      zh: '使用 Singpass 在线注册外国驾照转换 BTT 专项账户（约 S$55–S$90），预约线下柜台核验。',
    },
    eyesightAndPhoto: {
      en: 'Counter eyesight & colour-perception check + photo capture synced directly to Traffic Police database.',
      zh: '柜台完成视力、红黄绿色觉检测与拍照，数据实时直连新加坡交警系统。',
    },
    bttFee: 'S$6.50 TP test fee (S$7.20 from 13 Mar 2026) + ~S$2.94 admin',
    bookingTip: {
      en: 'Clean booking portal and friendly counter flow for Western SG residents (Jurong, Clementi, Buona Vista). Top up account via PayNow.',
      zh: '住西部（裕廊、金文泰、波那维斯达、NUS/NTU）首选，支持 PayNow 充值预约考试语言（英文/华文均可自由选）。',
    },
    officialUrl: 'https://info.bbdc.sg',
  },
  {
    code: 'SSDC',
    name: {
      en: 'Singapore Safety Driving Centre (SSDC — Woodlands)',
      zh: '新加坡安全驾驶中心 SSDC（北部兀兰 Woodlands）',
    },
    region: { en: 'North', zh: '北部（兀兰 / 义顺 / 盛港榜鹅常去捡漏）' },
    address: '2 Woodlands Industrial Park E4, Singapore 757387',
    nearestMrt: {
      en: 'Admiralty MRT (NS10, take Bus 913 from interchange)',
      zh: '南北线红线 Admiralty 海军部站（NS10，换乘 913 路巴士直达）',
    },
    accountOpening: {
      en: 'Book Foreign Licence Conversion BTT registration appointment online (~S$60–S$108 total initial package); bring FIN/NRIC & passport.',
      zh: '在线预约 Foreign Licence Conversion BTT 注册号（开户含管理费约 S$60–S$108），携带准证与护照现场办理。',
    },
    eyesightAndPhoto: {
      en: 'Same-day eyesight test, colour-blindness check, photo booth, and immediate BTT booking access.',
      zh: '现场一站式做完视力色觉检测、拍证件照，当场即可在柜台或网端锁定最近一场 BTT 考位！',
    },
    bttFee: 'S$6.50 TP test fee (S$7.20 from 13 Mar 2026) + ~S$2.94 admin',
    bookingTip: {
      en: 'Often has earlier BTT test dates than CDC when East slots are full — any driving centre’s BTT pass is 100% valid nationwide at TP HQ!',
      zh: '换证救命秘籍：三大驾校考出的 BTT 成绩全岛交警通用且【终身有效】！如果 CDC 排队太久，去 SSDC 或 BBDC 抢近期考位完全合法通用！',
    },
    officialUrl: 'https://ssdcl.com.sg',
  },
];

export const CONVERSION_STEPS: ConversionStep[] = [
  {
    id: 'step-01-eligibility',
    stepNumber: 1,
    phaseBadge: { en: 'Phase 1 · Pre-Audit', zh: '第 1 步 · 资格与红线自查' },
    title: {
      en: 'Eligibility Self-Audit & Conversion Deadlines (Avoid Unconvertible Traps!)',
      zh: '换证资格硬核自查与法定时间窗（避开“假期待考无法换证”死穴）',
    },
    estimatedTime: { en: '15 mins self-check', zh: '15 分钟核对材料' },
    costEstimate: 'S$0',
    summary: {
      en: 'Verify that your Chinese C1/C2 licence meets SPF Traffic Police anti-licence-tourism and residency rules BEFORE spending money.',
      zh: '在交钱报名之前，先逐条核对你的中国 C1/C2 驾照是否满足新加坡交警（SPF）的领证时间线、居留证明与换证期限规定。',
    },
    keyPoints: [
      {
        en: 'Class Mapping: PRC Class C1 (小型汽车) -> SG Class 3 (or 3C for WP/S Pass); PRC Class C2 (小型自动挡汽车) -> SG Class 3A (or 3CA).',
        zh: '准驾车型对应：中国 C1 换新加坡 Class 3（手动+自动通开；WP/S Pass 对应 3C）；中国 C2 换新加坡 Class 3A（仅自动挡；WP/S Pass 对应 3CA）。',
      },
      {
        en: 'Deadlines to Convert: Work/Student/LTVP/DP holders may drive up to 12 months from first entry with valid PRC licence + SG-registered English translation, and MUST convert before 12 months to keep driving. New PRs & Citizens must convert within 3 MONTHS of PR/SC grant!',
        zh: '法定换证期限：EP / S Pass / WP / DP / LTVP / 学生证持有人入境首 12 个月内可凭中国驾照原件 + 新加坡合规英文翻译件驾车，满 12 个月后必须换领新加坡驾照；新获批 PR 或新公民须在获批后【3 个月内】完成换证！',
      },
      {
        en: 'Licence Obtained BEFORE vs AFTER First SG Pass: If `初次领证日期` is BEFORE your first SG pass/arrival, approval is straightforward. If obtained AFTER getting an SG pass/PR, you MUST prove >= 6 months of physical stay in China within a 12-month period covering the licence issue date!',
        zh: '核心铁律（防突击考证）：若中国驾照【初次领证日期】早于首次获批新加坡准证/入境，正常丝滑通过；若在拿到新加坡准证/PR【之后】才回国考取，必须提供考证当年在华【12 个月内实际居住满 6 个月】的铁证（出入境记录+在职/在读证明），请年假回国两周考的驾照 100% 拒批！',
      },
      {
        en: 'Renewed Licence (`期满换证`) Tip: Ensure your PRC physical licence (`正页+副页`) is unexpired and past its 1-year initial probation. Download official PRC Exit-Entry PDF via WeChat/Alipay `国家移民管理局` mini-program + `交管12123` driver record if recently renewed.',
        zh: '期满换证补救：若国内驾照刚期满换过新证，新证上的起始日期较近，务必在“交管12123”导出驾驶人安全信用/基本信息截图佐证最早的【初次领证日期】，并在微信“移民局12367”小程序导出带公章的【出入境记录 PDF】（因樟宜机场自助通关无实体印章）。',
      },
    ],
    pitfallWarning: {
      en: 'Mainland China is NOT a UN IDP signatory — online "国际驾照翻译认证件 / 小白本" sold on travel apps are ILLEGAL for driving or converting in Singapore!',
      zh: '高危避坑：中国大陆未加入联合国道路交通公约，某宝/租车平台送的“国际驾照认证件（小白本）”以及国内公证处公证书在新加坡交警换证处【均不认可】！',
    },
    checklistItems: [
      {
        id: 'chk-1-physical-card',
        label: {
          en: 'Valid physical PRC Driving Licence (both Main 正页 & Sub 副页 originals in hand)',
          zh: '持有有效期内中国实体驾驶证原件（正页 + 副页齐全，仅凭交管12123电子证不可换证）',
        },
        detail: {
          en: 'Must not be expired, suspended, or still inside China’s 1-year novice period.',
          zh: '驾照须真实有效、未过期且已满国内首年实习期。',
        },
      },
      {
        id: 'chk-1-issue-date',
        label: {
          en: 'Verified 初次领证日期 predates 1st SG Pass (or have >=6-month China stay proof)',
          zh: '确认“初次领证日期”早于首次获批新加坡准证（或备齐在华住满 6 个月证明）',
        },
        detail: {
          en: 'Prepare MOM IPA/Notification letter showing 1st pass issue date + old/new passports.',
          zh: '准备好首张准证 IPA 信或准证签发记录及新旧护照备查。',
        },
      },
      {
        id: 'chk-1-exit-entry-pdf',
        label: {
          en: 'Downloaded official PRC Exit-Entry Record PDF (国家移民管理局出入境记录)',
          zh: '已在“国家移民管理局 / 12367”小程序导出官方电子签章《出入境记录查询结果》PDF',
        },
        detail: {
          en: 'Proves exact entry/exit dates since Singapore e-gates no longer stamp passports.',
          zh: '完美解决新加坡自助通关护照无入境章的举证难题。',
        },
      },
    ],
    officialLinkLabel: { en: 'SPF Foreign Licence Conversion Rules', zh: '新加坡警察部队外国驾照转换官方说明' },
    officialUrl: 'https://www.police.gov.sg/e-Services/Apply-for-Foreign-Driving-Licence-Conversion',
  },
  {
    id: 'step-02-translation',
    stepNumber: 2,
    phaseBadge: { en: 'Phase 2 · Translation & Photo', zh: '第 2 步 · 官方认证英文翻译件' },
    title: {
      en: 'Get an SPF-Accepted Official English Translation & Matte ID Photo',
      zh: '办理新加坡交警认可的本地注册翻译件 & 35×45mm 白底哑光证件照',
    },
    estimatedTime: { en: '1–2 working days (can run parallel with Step 3)', zh: '1–2 个工作日（可与考 BTT 同步办理）' },
    costEstimate: 'S$35 – S$60',
    summary: {
      en: 'Translate your PRC licence via an ACRA Singapore-registered translation company or Singapore Court interpreter — never rely on domestic Chinese notary booklets.',
      zh: '找新加坡 ACRA 注册的正规翻译公司出具盖章英文翻译件（PRC 大使馆不直接办驾照翻译且指引找本地注册翻译机构）。',
    },
    keyPoints: [
      {
        en: 'Accepted Translators: (1) Singapore ACRA-registered translation company (with UEN registration number, official stamp & translator signature — easiest, ~S$30–S$50); (2) Singapore Supreme/State Courts certified interpreter.',
        zh: '交警唯一稳过渠道：① 新加坡 ACRA 注册翻译公司出具的认证翻译件（带公司 UEN 编号、公章与译员签字，约 S$30–S$50，线上发照片次日可取原件）；② 新加坡法院认证译员。',
      },
      {
        en: 'Double-Check Every Character on the Translation: Full English name (exact match to Passport), PRC Licence No. (= ID number), Date of Birth, `初次领证日期` (Date of First Issue!), Validity Period, Issuing Traffic Police Detachment red seal, and C1/C2 definition ("Manual and automatic cars" vs "Automatic cars").',
        zh: '拿到翻译件当场核对 5 处细节：英文姓名拼写与护照一致、证号无误、【初次领证日期 Date of First Issue】切勿漏翻成换证日期、红章发证机关全称、以及 C1/C2 准驾车型说明（C1 务必写清含手动与自动轿车，否则可能被误降级为 3A！）。',
      },
      {
        en: 'Prepare 1 Physical Colour Photo: 35mm x 45mm, plain white background, matte/semi-matte finish, taken within last 3 months.',
        zh: '顺手洗一版实体白底哑光小二寸证件照（35mm × 45mm，近 3 个月内拍摄，穿深色衣服对比白底），乌美交警总部现场递交要用。',
      },
    ],
    pitfallWarning: {
      en: 'If you hold C1, verify your translation explicitly translates C1 as permitting BOTH manual and automatic small passenger cars (<=9 seats / SG Class 3 equivalent)!',
      zh: 'C1 车主特别提醒：务必确认翻译件把 C1 译为包含手动挡（Manual）与自动挡小型载客汽车，避免因翻译含糊被发成仅限自动挡的 Class 3A！',
    },
    checklistItems: [
      {
        id: 'chk-2-sg-translation',
        label: {
          en: 'Obtained stamped original English translation from SG-registered company (with UEN)',
          zh: '已取得新加坡本地注册翻译公司盖章签字英文翻译原件（含 UEN 注册号）',
        },
        detail: {
          en: 'Keep both the physical stamped hardcopy and a clean colour PDF scan.',
          zh: '同时保留纸质盖章原件（去 TP HQ 验原件）与高清彩色扫描件（网申上传）。',
        },
      },
      {
        id: 'chk-2-photo',
        label: {
          en: 'Prepared recent 35mm × 45mm white-background matte passport photo',
          zh: '已备好近 3 个月内 35mm × 45mm 白底哑光彩色证件照',
        },
        detail: {
          en: 'Ears and eyebrows clearly visible, no heavy glare on glasses.',
          zh: '露出双耳与眉毛，眼镜镜片不可反光遮挡瞳孔。',
        },
      },
    ],
  },
  {
    id: 'step-03-driving-centre',
    stepNumber: 3,
    phaseBadge: { en: 'Phase 3 · Enrol & Book BTT', zh: '第 3 步 · 驾校开户视力测试与约考' },
    title: {
      en: 'Open Foreign Conversion BTT Account at CDC / BBDC / SSDC & Book BTT',
      zh: '任选三大驾校（CDC / BBDC / SSDC）开通纯 BTT 换证账户并预约考位',
    },
    estimatedTime: { en: '30 mins counter visit + wait for slot', zh: '现场开户 30 分钟 + 预约考期' },
    costEstimate: 'S$50 – S$108 account + ~S$9.50 BTT fee',
    summary: {
      en: 'Register under "Foreign Driving Licence Conversion (BTT Only)", pass the 2-minute eyesight & Ishihara colour check, and book your BTT in English or Chinese.',
      zh: '在乌美 CDC、武吉巴督 BBDC 或兀兰 SSDC 任选一家开通“外国驾照转换仅考 BTT”账户，完成视力色觉检测后预约机考。',
    },
    keyPoints: [
      {
        en: 'Any Driving Centre Works: Passing BTT at CDC, BBDC, or SSDC is equally accepted by Traffic Police HQ and valid FOR LIFE!',
        zh: '全岛通用终身有效：不管住哪，在 CDC、BBDC、SSDC 任意一家考过的 BTT 成绩在交警系统完全等价，且一经通过终身不过期！哪家考位早约哪家！',
      },
      {
        en: 'Language Choice (English vs SG Mandarin): Choose the language when booking your BTT slot! If your English reading is decent, English BTT avoids unfamiliar SG Mandarin translations (`路隆`, `交通圈`, `电单车`); if choosing Chinese BTT, spend 15 mins scanning our Trilingual Glossary first!',
        zh: '报考语言怎么选？预约考位时选定英文（English）或华文（Chinese），进考场后不可临时切换！英文阅读尚可者推荐考英文（用词极度标准化）；习惯中文母语秒读者选华文，但考前务必花 15 分钟把本宝典《三语术语词典》里的“路隆、交通圈、黄格、水滑”过一遍！',
      },
      {
        en: 'Eyesight & Colour-Blindness Test: Wear your usual glasses/contact lenses! If you have partial red-green colour deficiency on Ishihara plates, they will test whether you can accurately distinguish actual RED, AMBER, and GREEN traffic signal lights — passing the traffic-light colour test still qualifies you!',
        zh: '近视与色弱贴士：近视请直接戴眼镜测试（未来驾照会标注开车须配镜）。石原氏色盲本如果读不出数字别慌——只要能通过现场红、黄、绿三色交通信号灯实灯辨色测试，依然允许正常考证换证！',
      },
    ],
    checklistItems: [
      {
        id: 'chk-3-account-open',
        label: {
          en: 'Opened "Foreign Licence Conversion (BTT Only)" account & passed eyesight/colour test',
          zh: '已开通“Foreign Conversion (BTT Only)”账户并通过现场视力、色觉测试与拍照',
        },
        detail: {
          en: 'Do NOT accidentally enrol as a Class 3/3A practical learner!',
          zh: '确认账单仅收几十新币理论开户费，而非实操课程学费。',
        },
      },
      {
        id: 'chk-3-slot-booked',
        label: {
          en: 'Booked official Traffic Police BTT date, session time & exam language',
          zh: '已锁定正式交警 BTT 考试日期、场次与考试语言（英文 / 华文）',
        },
        detail: {
          en: 'Save your booking confirmation screenshot showing Test Room number.',
          zh: '截图保存考场房间号与报到时间（迟到直接作废不退费！）。',
        },
      },
    ],
  },
  {
    id: 'step-04-btt-exam-day',
    stepNumber: 4,
    phaseBadge: { en: 'Phase 4 · BTT Exam Day', zh: '第 4 步 · BTT 实机通关日（45/50）' },
    title: {
      en: 'Ace the 50-Question Touch-Screen BTT (Pass >= 45/50 = 90%)',
      zh: '考场实机 50 题三选一通关指南（50 分钟答对 45 题当场出分！）',
    },
    estimatedTime: { en: 'Arrive 30 mins early · 15–30 mins to finish', zh: '提前 30 分钟到场 · 实测 15–25 分钟做完' },
    costEstimate: 'Included in Step 3',
    summary: {
      en: 'Bring physical NRIC/FIN/Passport, survive the freezing air-con, double-check all 50 three-option questions, and get your instant PASS screen!',
      zh: '带齐实体证件原件，用我们的《考前 2 小时速记表》+《全真模拟考场》刷到稳定 48+ 分再去，当场点击交卷秒出 PASS！',
    },
    keyPoints: [
      {
        en: 'Mandatory ID Check: Bring your physical NRIC / FIN card (or Singpass / SGWorkPass + physical Passport as required by centre). Latecomers are barred from entering the test room!',
        zh: '必带证件与准时红线：提前 30 分钟抵达考场候考室核验身份（带实体准证/NRIC + 护照原件）。开考后迟到一分钟也不准入场！手机与智能手表入座前必须彻底关机（响铃按作弊处理）。',
      },
      {
        en: 'Touch-Screen Exam Strategy: 50 MCQs, 3 options each, 50 minutes total. Most experienced drivers finish the first pass in 15 minutes — DO NOT rush submit! Use Flag/Bookmark on any "NOT / EXCEPT / MUST / MAY" wording question and review twice!',
        zh: '考场触屏实战技巧：一共 50 道三选一，给足 50 分钟！做完一轮通常只需约 15 分钟，切勿仓促交卷！重点复查所有带“NOT / EXCEPT / 不正确 / 除…之外”的反选题，以及红绿灯左转、交通圈让右、周六全天巴士道！',
      },
      {
        en: 'Instant Result Sync: The moment you tap Submit/End Test, your exact score (e.g. `49 / 50 — PASS`) flashes on screen and automatically syncs to SPF Traffic Police!',
        zh: '秒出成绩自动联网：点击结束交卷瞬间屏幕直接弹出分数（>=45 即 PASS），成绩自动同步至新加坡交警后台，无需打印纸质成绩单即可网申换证！',
      },
    ],
    pitfallWarning: {
      en: 'Test rooms at CDC/BBDC/SSDC have notoriously strong ~18°C air-conditioning and strict dress codes (no slippers / overly revealing attire — wear covered shoes & bring a light jacket)!',
      zh: '考场穿衣潜规则：三大驾校考场严禁穿拖鞋入内（必须穿包趾鞋 + 有袖上衣/长裤或过膝裙），且空调冷气极猛，务必带件薄外套！',
    },
    checklistItems: [
      {
        id: 'chk-4-mock-48',
        label: {
          en: 'Scored >= 48/50 twice in a row on Open SG BTT Mock Exam Simulator',
          zh: '已在本站《全真模拟考场》连续两次考出 48/50 以上稳过成绩',
        },
        detail: {
          en: 'Leaves a comfortable safety cushion above the 45/50 cutoff.',
          zh: '留足容错空间，绝不卡 44 分饮恨重约。',
        },
      },
      {
        id: 'chk-4-btt-passed',
        label: {
          en: 'Passed official BTT (>= 45/50)!',
          zh: '正式通过新加坡 BTT 基础理论考试（>= 45/50）！',
        },
        detail: {
          en: 'Lifetime pass unlocked — ready for SPF conversion e-Service!',
          zh: '终身有效成绩已入库，立即进入线上换证预审！',
        },
      },
    ],
  },
  {
    id: 'step-05-spf-eservice',
    stepNumber: 5,
    phaseBadge: { en: 'Phase 5 · SPF Online Pre-Assessment', zh: '第 5 步 · 交警官网网申预审与约号' },
    title: {
      en: 'Submit SPF Foreign Driving Licence Conversion Online Pre-Assessment',
      zh: '提交新加坡交警（SPF）线上换证预审并预约乌美总部柜台号',
    },
    estimatedTime: { en: '20 mins upload · 1–3 weeks SPF review', zh: '填表 20 分钟 · 等审批邮件约 1–3 周' },
    costEstimate: 'S$0 online submission',
    summary: {
      en: 'Traffic Police HQ strictly does NOT accept walk-ins! Submit scans via official SPF e-Service / FormSG first to receive your booking link.',
      zh: '乌美交警总部严禁无预约直接上门（No Walk-ins）！必须先在线上传材料通过初审，收到交警邮件专属链接后预约现场递交时间。',
    },
    keyPoints: [
      {
        en: 'Official Portal: Log in via Singpass on `police.gov.sg` Foreign Driving Licence Conversion e-Service (official FormSG pre-assessment) and upload clear colour PDF/JPG scans of both sides of PRC licence (`正页+副页`), SG-registered translation, Passport biodata + entry records, and NRIC/Pass + IPA.',
        zh: '网申材料清单：使用 Singpass 登录交警外国驾照转换预审系统，清晰上传：中国驾照正副页正反面、新加坡注册翻译件、护照首页及出入境记录 PDF、新加坡准证正反面（或 SGWorkPass 截图 + 首张准证 IPA）。',
      },
      {
        en: 'Watch Your Email Inbox (and Spam Folder!): Within ~7–15 working days, SPF Traffic Police emails your pre-assessment outcome and a personalised appointment booking link for Traffic Police Headquarters (`10 Ubi Avenue 3`).',
        zh: '盯紧邮箱（含垃圾邮件夹）：通常 1–3 周内会收到交警发来的预审通过邮件及专属柜台预约链接，第一时间点进去抢最早的 Ubi 现场核验号！',
      },
    ],
    checklistItems: [
      {
        id: 'chk-5-submitted',
        label: {
          en: 'Submitted online SPF Foreign Driving Licence Conversion application',
          zh: '已完成交警官网线上预审材料上传并保存提交回执编号',
        },
        detail: {
          en: 'Keep all original documents organized in one clear folder.',
          zh: '将所有上传文件的纸质原件与复印件装入同一个透明文件袋。',
        },
      },
      {
        id: 'chk-5-tp-appt',
        label: {
          en: 'Received SPF approval email & booked TP HQ (10 Ubi Ave 3) counter slot',
          zh: '已收到交警初审通过邮件并成功预约 10 Ubi Ave 3 现场办理时段',
        },
        detail: {
          en: 'Nearest MRT to TP HQ: Ubi MRT (DT27, Exit B, ~5 min walk).',
          zh: '交警总部位于 Ubi 地铁站 B 口步行约 5 分钟处。',
        },
      },
    ],
    officialLinkLabel: { en: 'SPF Conversion e-Service Portal', zh: 'SPF 交警换证网申入口' },
    officialUrl: 'https://www.police.gov.sg/e-Services/Apply-for-Foreign-Driving-Licence-Conversion',
  },
  {
    id: 'step-06-tp-hq-qdl',
    stepNumber: 6,
    phaseBadge: { en: 'Phase 6 · TP HQ & S$50 QDL', zh: '第 6 步 · 乌美交警总部验原件缴费领证' },
    title: {
      en: 'Verify Originals at TP HQ, Pay S$50 & Activate Singpass Digital Licence',
      zh: '赴乌美交警总部核验原件、刷卡缴 S$50 并激活 Singpass 电子驾照',
    },
    estimatedTime: { en: '30–60 mins at counter', zh: '现场约 30–60 分钟办结' },
    costEstimate: 'S$50.00 (Cashless ONLY)',
    summary: {
      en: 'Present ALL physical originals + 1 set of photocopies at 10 Ubi Ave 3, pay S$50 cashless, keep your PRC licence intact, and walk out legally licensed!',
      zh: '新加坡换证【不收走、不剪角】你的中国驾照原件！核验无误刷 S$50 规费，当场领临时回执，次日/数日内 Singpass 自动浮现正式新加坡驾照！',
    },
    keyPoints: [
      {
        en: 'Keep Your PRC Licence: Unlike some countries that confiscate foreign licences upon conversion, Singapore Traffic Police ONLY inspects your physical PRC licence (`正页+副页`) and returns it to you immediately!',
        zh: '好消息：新加坡交警只当场查验中国驾照原件真伪，验完原封不动归还给你，中美两开花互不影响！',
      },
      {
        en: 'Bring Photocopies + Cashless Payment: Bring originals AND 1 set of A4 photocopies of every document + your 35×45mm matte photo. Payment of S$50 is strictly CASHLESS (Visa/Mastercard, NETS, or PayNow SGQR).',
        zh: '现场必备：所有原件 + 一套完整 A4 复印件 + 白底哑光证件照 + 银行卡/PayNow（现场严禁收现金！）。办完当场拿到纸质临时准驾回执，当天起即可合法按新规驾车！',
      },
      {
        en: 'Singpass Digital Driving Licence: Open your Singpass app -> swipe cards on home screen to view your official Singapore Digital QDL (shows Class 3/3A, issue date, and real-time demerit points). Note: Foreigners need to renew QDL every 5 years; PRs/Citizens hold lifetime QDL until age 65!',
        zh: 'Singpass 电子驾照：审批落库后打开 Singpass App 首页卡包即可调出官方电子驾照（本地开车遇临检直接出示 Singpass 即可，无需实体卡；若计划去欧美澳自驾租车，可额外了解申领实体卡或 IDP）。注：工作/长期准证持有人 QDL 每 5 年续期一次，PR/公民有效期直达 65 岁！',
      },
    ],
    checklistItems: [
      {
        id: 'chk-6-paid-50',
        label: {
          en: 'Completed TP HQ counter verification & paid S$50 QDL fee',
          zh: '已完成乌美交警总部现场原件核验并支付 S$50 正式驾照费',
        },
        detail: {
          en: 'Verify class printed on receipt is Class 3 (for C1) or Class 3A (for C2).',
          zh: '离开柜台前核对回执准驾等级（C1 应为 3/3C，C2 为 3A/3CA）。',
        },
      },
      {
        id: 'chk-6-singpass-dl',
        label: {
          en: 'Confirmed Digital Driving Licence appears inside Singpass App',
          zh: '已在 Singpass App 卡包内刷出新加坡电子驾驶执照（Digital DL）',
        },
        detail: {
          en: 'Tap card menu in Singpass to refresh credentials if newly issued.',
          zh: '如未立即显示可在 Singpass 卡包点刷新，通常 1–3 个工作日内同步。',
        },
      },
    ],
  },
  {
    id: 'step-07-probation-survival',
    stepNumber: 7,
    phaseBadge: { en: 'Phase 7 · Year-1 Survival', zh: '第 7 步 · 换证首年 P 牌与保证铁律' },
    title: {
      en: 'Post-Conversion 1-Year Probationary P-Plate & 13-Point Revocation Survival',
      zh: '极其重要！换证后首年【必须贴三角 P 牌】且满 13 分直接作废重考！',
    },
    estimatedTime: { en: 'First 12 months from SG QDL issue date', zh: '自新加坡 QDL 签发日起整整 12 个月' },
    costEstimate: '~S$5 – S$10 for electrostatic P-plates',
    summary: {
      en: 'Even if you have years of driving experience in China, Singapore law treats a newly converted QDL holder as a 1st-year Probationary Driver! Do NOT lose your converted licence due to an avoidable oversight!',
      zh: '许多换证驾驶人容易忽略这最后一步：即便在国内已有多年驾龄，刚换出的新加坡驾照首年依法仍属于【1 年试用期（Probationary Period）】！',
    },
    keyPoints: [
      {
        en: 'Mandatory Triangular Probationary Plates: Buy a pair of LTA-compliant probationary triangle plates (fluorescent orange triangle on a yellow/yellow-green square plate — colloquially called "P-plates", though there is NO letter "P" on them; ~S$5 at petrol stations/Shopee/driving centres) and display at the TOP-RIGHT of the front windscreen AND TOP-RIGHT of the rear windscreen as viewed from OUTSIDE the vehicle (= passenger/left side from inside) whenever you drive (including GetGo/BlueSG/Tribecar!).',
        zh: '上车必贴试用期三角牌：去加油站、驾校小卖部或 Shopee 买一对新加坡法定静电贴试用期三角牌（黄/黄绿方底上的荧光橙色三角形，俗称 P 牌但牌上并无字母 P！尤其开 GetGo / BlueSG 共享汽车随身带、下车揭走！），贴在【前挡风玻璃右上角及后挡风玻璃右上角（从车外看；前窗即副驾侧）】。试用期内【两次被抓未贴牌】可直接吊销驾照！',
      },
      {
        en: '13-Point Death Line (`> 12 Demerit Points`): Beating 1 red light (or making 1 China-style red-light left turn!) = 12 pts (+2 = 14 pts inside a School/Silver Zone = INSTANT REVOCATION on 1 offence!). Holding your phone at a slow roll = 12 pts! Once revoked (`13+ pts` in 12 months; tightening to `12 pts` from Jan 2027), you CANNOT convert your PRC licence ever again — you must wait 1 year and spend ~S$3,000 retaking full practical school!',
        zh: '13 分一票否决红线：试用期 12 个月内扣满【13 分（即超过 12 分）】驾照直接吊销作废（注：2027年1月起将进一步收紧至 12 分）！算笔恐怖账：习惯性红灯左转一次 = 闯红灯扣 12 分（若在学校区/乐龄区直接 12+2=14 分当场吊销！）；开车手里拿一下手机 = 12 分！一旦吊销，【终身不可再用中国驾照二次换证】，必须禁驾一年后花三千新币重头学车考路考！',
      },
      {
        en: 'Expressway Access & Car Rental Note: Good news — `P-plate` drivers ARE legally allowed on all Singapore expressways (`L-plate` learners are banned). Check rental/car-sharing T&Cs for "P-plate insurance surcharge / eligibility" before booking.',
        zh: '快速公路与租车提示：法律上 P 牌完全允许正常驶入所有快速公路（Expressway）；但在新加坡租车或注册共享汽车平台时，务必勾选“Probationary / P-plate driver”购买对应新手保险免责，切勿隐瞒以防出险拒赔！',
      },
    ],
    pitfallWarning: {
      en: '1 Red-Light Left Turn in a Silver/School Zone = 14 Demerit Points = Instant Permanent Loss of Converted Licence!',
      zh: '血泪警钟：在学校区或乐龄区闯一次红灯（含红灯直接左转）= 12 + 2 = 14 分，一次违章直接把刚换好的新加坡驾照干报废！',
    },
    checklistItems: [
      {
        id: 'chk-7-p-plates-ready',
        label: {
          en: 'Bought removable fluorescent orange-on-yellow triangular probationary plates for front & rear windscreens',
          zh: '已备好一对合规黄底荧光橙三角静电贴试用期标志牌（开共享车/租车/私家车随车必贴）',
        },
        detail: {
          en: 'Keep them in your bag whenever driving car-sharing vehicles.',
          zh: '开共享汽车切记上车贴好、还车带走。',
        },
      },
      {
        id: 'chk-7-lht-lab-drilled',
        label: {
          en: 'Completed all 8 scenarios in our Left-Hand Traffic Simulator Lab before hitting the road',
          zh: '正式开车上路前已通关本站《左行路口交互实验室》全部 8 大高频场景',
        },
        detail: {
          en: 'Build rock-solid clockwise roundabout & right-turn yield reflexes first!',
          zh: '先把顺时针交通圈、红灯禁左转、右转跨线让直行练成条件反射再摸方向盘！',
        },
      },
    ],
  },
];
