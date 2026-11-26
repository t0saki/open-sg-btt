import { BttQuestion } from '../../../types/schema';

export const LICENCES_DIPS_LAWS_QUESTIONS: BttQuestion[] = [
  {
    id: 'LDL-001',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the minimum legal age to apply for a Class 3 or Class 3A motorcar driving licence in Singapore, and how long does a Basic Theory Test (BTT) pass remain valid?',
      zh: '在新加坡申领3号或3A号小汽车驾驶执照的最低法定年龄是多少岁？基础理论考试（BTT）及格成绩的有效期是多久？',
    },
    options: [
      {
        en: 'Minimum age 18 years; a BTT pass is valid for life (lifetime validity).',
        zh: '年满18周岁；BTT及格成绩终身有效（Lifetime validity）。',
      },
      {
        en: 'Minimum age 16 years; a BTT pass expires after 2 years.',
        zh: '年满16周岁；BTT及格成绩2年后过期。',
      },
      {
        en: 'Minimum age 21 years; a BTT pass expires after 1 year.',
        zh: '年满21周岁；BTT及格成绩1年后过期。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, applicants for a Class 3 / 3A / 2B licence must be at least 18 years old. Once you pass the BTT (scoring >= 45/50), the BTT result is valid for life (unlike the Final Theory Test [FTT], which expires after 2 years).',
      zh: '新加坡考取或转换3号/3A号驾照须年满18周岁；BTT考试（50题答对至少45题，90%及格）一旦通过终身有效（注意：新学员考的高级理论FTT有效期才是2年）。',
    },
    btdReference: 'BTD Licensing — Minimum Age (18) & BTT Lifetime Validity',
    difficulty: 1,
    tags: ['licensing', 'btt-validity', 'minimum-age'],
  },
  {
    id: 'LDL-002',
    category: 'licences-dips-laws',
    stem: {
      en: 'Before a learner driver may practise driving a motorcar on public roads in Singapore, what must they hold and display?',
      zh: '新学员在新加坡公共道路上练车前，依法必须持有什么证件并在车上悬挂什么标志？',
    },
    options: [
      {
        en: 'Only a BTT booking receipt; no plates are needed if driving slowly.',
        zh: '只需持有BTT报名收据；低速行驶无需挂牌。',
      },
      {
        en: 'A valid Provisional Driving Licence (PDL, valid for 2 years), accompanied by a licensed driving instructor, with red-on-white "L" plates displayed on both the front and rear of the vehicle.',
        zh: '持有有效的临时驾驶执照（PDL，有效期2年），由持牌驾驶教练随车指导，并在车辆前部和后部同时悬挂白底红字“L”学车牌。',
      },
      {
        en: 'A triangular probationary plate displayed on the rear windscreen only.',
        zh: '仅在后挡风玻璃张贴三角形实习牌。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Passing BTT alone does NOT let a learner drive! They must obtain a Provisional Driving Licence (PDL, valid for 2 years), display two "L" plates (front & rear), and be accompanied at all times by a certified school or licensed private driving instructor.',
      zh: '仅考过BTT还不能上路学车，必须申领有效期2年的临时学车证（PDL），由持牌教练同车指导，并在车头和车尾醒目位置各挂一块白底红字“L”牌。',
    },
    btdReference: 'BTD Licensing — Provisional Driving Licence (PDL) & L-Plates',
    difficulty: 1,
    tags: ['pdl', 'l-plate', 'learner-rules'],
  },
  {
    id: 'LDL-003',
    category: 'licences-dips-laws',
    stem: {
      en: 'Compare an "L-plate" learner (PDL holder) and a "P-plate" probationary driver (1st-year QDL holder, including newly converted foreign licence holders) regarding expressways in Singapore. Which statement is TRUE?',
      zh: '对比新加坡挂“L牌”的学车学员（PDL持有人）与贴“三角实习P牌”的新手正式驾照持有人（含刚换证的外籍司机），关于能否驶上快速公路（Expressway），哪项说法正确？',
    },
    options: [
      {
        en: 'Both L-plate learners and P-plate probationary drivers are banned from expressways.',
        zh: 'L牌学员车和P牌实习期司机都严禁驶上快速公路。',
      },
      {
        en: 'L-plate car learners may drive on expressways during off-peak hours, whereas P-plate drivers cannot.',
        zh: 'L牌学车可在平峰期上快速公路，而P牌司机不能上。',
      },
      {
        en: 'L-plate learner cars are STRICTLY PROHIBITED on expressways, whereas P-plate probationary QDL holders ARE ALLOWED to drive on expressways!',
        zh: '挂L牌的学车严禁驶入快速公路；而持有正式驾照（QDL）处于1年试用期的三角P牌司机完全允许合法驶上快速公路！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Huge relief and key BTT distinction for China licence converters! In China, 1st-year probationary drivers cannot drive solo on highways (实习期不得独自上高速); in Singapore, once you get your QDL + P-plate, you CAN drive solo on any expressway! Only L-plate learners are banned from expressways.',
      zh: '中国换证司机必知重大区别！国内驾照第一年实习期不能独自上高速；新加坡换出QDL正式驾照贴上三角实习牌（P-plate）后，当天就能合法独自上任何快速公路（Expressway）！被禁止上快速公路的只是挂“L”牌的驾校学员车！',
    },
    cnDriverTrap: {
      en: 'Do NOT confuse Mainland China’s "实习期不能独自上高速" with Singapore! In Singapore: L-plate (PDL learner) = BANNED from expressways; P-plate (Probationary QDL) = ALLOWED on expressways!',
      zh: '千万别把国内“实习期禁止独自上高速”套到新加坡考题里！新加坡禁上高速的是【L牌学车】，贴【三角P牌】的正式驾照新手完全可以独自上快速公路！',
    },
    btdReference: 'BTD Expressway Rules — L-Plate Prohibited vs P-Plate Permitted',
    difficulty: 2,
    tags: ['pdl', 'qdl', 'p-plate', 'expressway', 'cn-trap'],
  },
  {
    id: 'LDL-004',
    category: 'licences-dips-laws',
    stem: {
      en: 'What motorcar weight and passenger limits define a Singapore Class 3 / Class 3A Qualified Driving Licence?',
      zh: '新加坡3号（Class 3）及3A号（Class 3A）合格驾驶执照准驾小汽车的“空车重量”与“载客人数”上限分别是多少？',
    },
    options: [
      {
        en: 'Unladen weight NOT exceeding 3,000 kg, constructed to carry NOT more than 7 passengers (exclusive of the driver).',
        zh: '空车净重（Unladen weight）不超过3,000公斤，且核定载客不超过7名乘客（不含驾驶员本人，即最多7+1=8座车）。',
      },
      {
        en: 'Gross laden weight up to 4,500 kg and up to 9 passengers excluding the driver.',
        zh: '满载总重不超过4,500公斤，且不超过9名乘客（不含司机）。',
      },
      {
        en: 'Unladen weight up to 2,000 kg and up to 5 passengers including the driver.',
        zh: '空车净重不超过2,000公斤，且含司机在内不超过5人。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact statutory figures tested on nearly every BTT paper! Class 3 / 3A motor cars = Unladen weight (ULW) <= 3,000 kg AND <= 7 passengers EXCLUSIVE of the driver (meaning a standard 7-seater or 8-seater MPV = driver + 7 passengers is legal!). (Note: for non-electric light goods vans/tractors under Class 3, ULW limit is <= 2,500 kg.)',
      zh: 'BTT逢考必出的黄金数字！Class 3 / 3A 准驾乘用车标准：空车重量（ULW）≤ 3,000 kg，且载客人数 ≤ 7名乘客（不含司机本人，即1名司机+7名乘客共8人）！（注：传统燃油轻型货车/拖拉机归入Class 3时，空重上限为 ≤ 2,500 kg）。',
    },
    cnDriverTrap: {
      en: 'Compare carefully with China C1/C2 (total mass <= 4,500kg, <= 9 seats incl. driver): Singapore Class 3/3A uses UNLADEN weight <= 3,000 kg and <= 7 passengers EXCLUDING driver (= 8 seats max total)!',
      zh: '对比国内C1/C2（总质量≤4.5吨、核载≤9人含司机）：新加坡看的是【空车重量 ≤ 3,000公斤】+【乘客 ≤ 7人（不含司机，合计最多8座）】，9座商务车在新加坡要Class 4才能开！',
    },
    btdReference: 'BTD Classes of Driving Licences — Class 3 & Class 3A (3,000 kg / 7 Passengers)',
    difficulty: 2,
    tags: ['class-3', 'class-3a', '3000kg', '7-passengers', 'cn-trap'],
  },
  {
    id: 'LDL-005',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the exact difference in transmission entitlement between a Singapore Class 3 licence and a Class 3A licence?',
      zh: '新加坡3号驾照（Class 3）与3A号驾照（Class 3A）在准驾变速箱类型上的准确区别是什么？',
    },
    options: [
      {
        en: 'Class 3A allows driving manual cars on weekends, whereas Class 3 allows it daily.',
        zh: '3A驾照周末可以开手动挡，3号驾照每天都可以开。',
      },
      {
        en: 'Class 3 permits driving BOTH manual and automatic Class 3 vehicles, whereas Class 3A restricts the holder strictly to AUTOMATIC transmission vehicles (without a clutch pedal).',
        zh: 'Class 3可驾驶手动挡与自动挡两类准驾车辆（对应中国C1换证）；Class 3A严格仅限驾驶无离合器踏板的自动挡汽车（对应中国C2换证）。',
      },
      {
        en: 'Class 3A covers motorcycles up to 200 cc in addition to cars.',
        zh: '3A驾照除汽车外还可驾驶200cc以下摩托车。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'China Class C1 converts to Singapore Class 3 (manual + auto, or Class 3C for WP/S Pass); China Class C2 converts to Singapore Class 3A (auto only, no clutch pedal). Neither Class 3 nor 3A allows riding motorcycles in Singapore (Class 2B required)!',
      zh: '中国C1驾照换新加坡Class 3（手动自动通吃；WP/SP准证对应3C）；中国C2驾照换新加坡Class 3A（仅限无离合器踏板的自动挡）。注意：汽车驾照在新加坡不能骑任何摩托车！',
    },
    btdReference: 'BTD Licensing — Class 3 vs Class 3A',
    difficulty: 1,
    tags: ['class-3', 'class-3a', 'manual-vs-auto', 'conversion'],
  },
  {
    id: 'LDL-006',
    category: 'licences-dips-laws',
    stem: {
      en: 'A holder of a Long-Term Pass in Singapore (such as an Employment Pass, S Pass, Dependant’s Pass, or Student’s Pass) holds a valid foreign driving licence obtained before coming to Singapore. How long may they drive before converting to a Singapore QDL becomes mandatory, and what about a new Singapore PR or Citizen?',
      zh: '持有赴新前取得的合法外国驾照（配新加坡认可英文翻译件）的长期准证持有人（EP/SP/DP/学生证），最长可在入境后多长时间内使用外籍驾照驾驶？而刚获批的新加坡永久居民（PR）或新公民必须在多久内完成换证？',
    },
    options: [
      {
        en: 'Long-Term Pass holders: 5 years; new PRs/Citizens: 2 years.',
        zh: '长期准证：5年；新PR/新公民：2年。',
      },
      {
        en: 'Long-Term Pass holders: 1 month; new PRs/Citizens: 12 months.',
        zh: '长期准证：1个月；新PR/新公民：12个月。',
      },
      {
        en: 'Long-Term Pass holders may drive up to 12 months from first entry (must convert to SG QDL after 12 months); new PRs and new Citizens must convert within 3 months of obtaining PR/Citizenship status.',
        zh: '长期准证持有人自首次入境起满12个月后继续驾车必须换成新加坡驾照；新获批PR及新公民则必须在获批身份后的【3个月内】完成换证！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Verified SPF conversion deadlines: Long-Term Pass holders must convert after 12 months in Singapore to keep driving; newly granted PRs and Citizens must convert within 3 months of status grant! Also note: Chinese online "小白本 / IDL booklets" are NOT valid — use an ACRA-registered Singapore translation company!',
      zh: '新加坡交警官方换证时限铁律：① 工作/家属/学生等长期准证入境超过12个月后必须持新加坡本地QDL才能开车；② 拿到PR或公民身份后必须在【3个月内】换好本地驾照！且国内旅游平台“小白本”在新加坡无效，须配新加坡注册翻译公司出具的英文翻译件！',
    },
    cnDriverTrap: {
      en: 'Two real-world traps: (1) China is NOT in the UN 1949/1968 IDP convention, so Alipay/rental "国际驾照翻译认证件小白本" is ILLEGAL in SG — get an official SG-registered company English translation! (2) Just got PR? Your 3-month clock starts immediately!',
      zh: '两大现实踩坑王：① 某宝/租车平台免费办的“国际驾照认证件小白本”在新加坡不被交警和保险承认（出事按无证驾驶拒赔！），必须用新加坡本地ACRA注册翻译公司翻译件；② 刚批下PR后只有3个月缓冲期！',
    },
    btdReference: 'SPF Foreign Driving Licence Conversion Rules — 12-Month & 3-Month Deadlines',
    difficulty: 2,
    tags: ['foreign-conversion', '12-month-rule', 'pr-3-month-rule', 'cn-trap'],
  },
  {
    id: 'LDL-007',
    category: 'licences-dips-laws',
    stem: {
      en: 'When you convert your foreign (e.g., PRC Class C1/C2) driving licence to a Singapore Qualified Driving Licence (QDL), are you subject to Singapore’s 1-year Probationary Period and Probationary Plate ("triangle P-plate") rules?',
      zh: '当你将中国C1/C2驾照成功转换为新加坡正式驾照（QDL）后，是否仍须遵守为期1年的新手试用期（Probationary Period）及张贴三角实习标志的规定？',
    },
    options: [
      {
        en: 'Yes — ALL newly converted Singapore QDL holders serve a mandatory 1-year probationary period from their SG QDL issue date, must display probationary triangle plates front and rear, and face licence revocation at more than 12 demerit points (13+ points).',
        zh: '是的——所有新换领新加坡驾照者无论国内驾龄多长，自新加坡驾照签发日起一律进入1年试用期，必须前后张贴三角实习牌，且1年内累积超过12分（满13分）直接吊销驾照！',
      },
      {
        en: 'No — if you held your Chinese licence for over 3 years, you skip probation completely.',
        zh: '不需要——只要国内驾龄满3年以上即可直接豁免试用期。',
      },
      {
        en: 'You serve probation for 3 months only and do not need to display any plate.',
        zh: '只需3个月试用期，且无需张贴任何标志。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Even if you drove for 20 years in China, under Singapore’s Road Traffic (New Drivers) Rules you are a NEW Singapore QDL holder for your first 12 months: mandatory front & rear probationary triangle plates + >12 points (13+ pts) revocation!',
      zh: '哪怕你在国内有20年老驾龄，换出新加坡驾照的第一年依法视同本地新司机：必须贴满整整12个月的荧光橙三角实习牌，且第一年内违章超过12分（即达到13分）驾照直接作废吊销，无法再次换证只能花三千新币从头考路考！',
    },
    cnDriverTrap: {
      en: 'Countless veteran Chinese drivers get fined right after converting because they assumed 10 years of PRC driving exempted them from Singapore’s 1-year triangle plate!',
      zh: '无数国内十年老司机换证后第一周就吃罚单——误以为老驾龄换证不用贴实习牌！新加坡认的是你拿新加坡本地驾照的年限，换证首年100%必贴三角牌！',
    },
    btdReference: 'Road Traffic (New Drivers) Rules — Converted Drivers 1-Year Probation',
    difficulty: 2,
    tags: ['foreign-conversion', 'probationary-period', 'p-plate', 'cn-trap'],
  },
  {
    id: 'LDL-008',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Singapore’s Road Traffic (New Drivers) Rules, what does the official Singapore Probationary Plate (colloquially called the "P-plate") actually look like, and where MUST it be displayed on a car?',
      zh: '根据新加坡《新驾驶员交通规则》，官方规定的新手试用期标志（俗称“P牌/三角牌”）真实外观是什么样，且必须张贴在汽车挡风玻璃的什么准确位置？',
    },
    options: [
      {
        en: 'A white square plate with a red letter "P", stuck at the bottom-left corner of the rear bumper only.',
        zh: '白底印红色字母“P”的方牌，仅贴在后保险杠左下角。',
      },
      {
        en: 'A fluorescent orange equilateral triangle on a fluorescent yellow / yellow-green square plate (with NO letter "P" printed on it), displayed at the TOP-RIGHT portion of BOTH the front windscreen and rear windscreen as viewed from OUTSIDE the vehicle.',
        zh: '印有荧光橙色等边三角形的荧光黄/黄绿色方牌（上面并没有字母“P”！），张贴在从【车外看去】前挡风玻璃的右上角以及后挡风玻璃的右上角。',
      },
      {
        en: 'A circular yellow sticker reading "实习", pasted in the middle of the rear window.',
        zh: '印有“实习”字样的圆形黄贴，贴在后窗正中央。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Exact statutory specification (Rule 5 & Schedule, Road Traffic (New Drivers) Rules): Singapore’s probationary plate has NO letter "P" — it is a fluorescent orange triangle on a yellow/yellow-green square plate! And "top-right as viewed from OUTSIDE the vehicle" means on the front windscreen it sits on the passenger (left) side from inside an RHD cabin so it does not block the driver’s view!',
      zh: 'BTT与实车上路满分细节！① 新加坡俗称的“P牌”上面根本没有字母P，而是黄绿底方牌配【荧光橙色正三角形】！② 法定位置是从【车外正面看过去】前挡风玻璃右上角（即右舵车副驾头顶一侧，不挡司机视线）+ 后挡风玻璃右上角，前后两块缺一不可！',
    },
    cnDriverTrap: {
      en: 'Two traps in one: (1) Don’t buy UK/Malaysia red-"P" plates online — Singapore uses the fluorescent orange TRIANGLE plate! (2) Put ONE on the front AND ONE on the back (top-right viewed from outside)!',
      zh: '网购防买错提醒：别买成马来西亚/英国那种红字“P”贴纸，新加坡交警只认【黄底荧光橙三角牌】，而且不像国内只贴车尾，新加坡车头车尾共两张必须同时贴！',
    },
    btdReference: 'Road Traffic (New Drivers) Rules Rule 5 & Schedule — Probationary Plate',
    difficulty: 3,
    tags: ['p-plate', 'triangle-plate', 'windscreen-position', 'cn-trap'],
  },
  {
    id: 'LDL-009',
    category: 'licences-dips-laws',
    stem: {
      en: 'What happens if a probationary driver is caught TWICE within their 1-year probationary period failing to display the required probationary triangle plates?',
      zh: '如果一名处于1年试用期的新手司机在试用期内【两次】因未按规定张贴三角实习标志被抓获，会面临什么严重后果？',
    },
    options: [
      {
        en: 'Only a $20 parking coupon surcharge.',
        zh: '仅需补缴$20停车固本附加费。',
      },
      {
        en: 'Probation is shortened by 3 months.',
        zh: '试用期缩短3个月。',
      },
      {
        en: 'Their Qualified Driving Licence is liable to be REVOKED by the Traffic Police!',
        zh: '其合格驾驶执照（QDL）可被新加坡交通警察直接【吊销（Revoked）】！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'High-yield BTT shocker! Even with ZERO demerit-point moving offences, failing to display the probationary triangle plates TWICE during your 1-year probation empowers Traffic Police to REVOKE your driving licence!',
      zh: 'BTT高频冷门杀手题！即使你开车0违章扣分，只要在1年试用期内【累计2次】没贴三角实习牌被抓（比如开共享汽车GetGo/BlueSG或朋友车忘了带静电贴三角牌），交警有权直接吊销你的驾照！',
    },
    cnDriverTrap: {
      en: 'Driving car-sharing (GetGo / TribeCar / BlueSG) during your first year after conversion? Carry a pair of suction-cup/electrostatic SG triangle plates in your bag — 2 offences without plates = licence REVOKED!',
      zh: '换证首年开GetGo/BlueSG共享汽车的华人同胞务必随身备一对静电贴三角牌！在新加坡两次忘贴三角牌不是罚几十块了事，而是直接吊销驾照！',
    },
    btdReference: 'Road Traffic (New Drivers) Rules — Revocation on 2nd Plate Offence',
    difficulty: 3,
    tags: ['p-plate', 'revocation', 'two-strikes', 'cn-trap'],
  },
  {
    id: 'LDL-010',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Singapore’s Driver Improvement Points System (DIPS), accumulating how many demerit points within the 1-year probationary period causes a probationary driver’s licence to be REVOKED?',
      zh: '根据新加坡违例记分制（DIPS），处于1年试用期的新手司机在12个月内累积多少违例分会被直接【吊销（Revoke）】驾驶执照？',
    },
    options: [
      {
        en: 'More than 12 demerit points (i.e., 13 or more demerit points) within the 1-year probationary period.',
        zh: '在1年试用期内累积【超过12分（即达到13分及以上）】。',
      },
      {
        en: '24 or more demerit points within 24 months.',
        zh: '24个月内累积24分及以上。',
      },
      {
        en: '6 demerit points within 12 months.',
        zh: '12个月内累积6分。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Official BTT rule: Accumulating more than 12 demerit points (13+ points) within the 12-month probationary period revokes a probationary QDL! (At 6+ points, TP sends an advisory warning letter. Beating 1 red light [12 pts] + 1 seatbelt offence [3 pts] = 15 pts -> instant revocation!)',
      zh: 'BTT核心必背数字：试用期1年内累积 超过12分（More than 12 points，即13分或以上） 立即吊销驾照！（注：满6分会收到交警书面警告信；闯一次红灯12分+没系安全带3分=15分，直接爆表吊销！）。',
    },
    cnDriverTrap: {
      en: 'Notice exact English phrasing: "MORE THAN 12 demerit points" = 13 points or more! In China 12 points triggers Subject 1 study/extension; in Singapore 13+ points on probation DESTROYS your QDL completely (no re-conversion allowed — must retake full practical test after 1 year)!',
      zh: '看清英文原题措辞：“More than 12 demerit points（超过12分 = 13分起）”！而且在新加坡一旦试用期被Revoke（吊销），你的中国驾照再也不能用来二次换证，停牌1年后必须老老实实报名驾校全套学车路考！',
    },
    btdReference: 'BTD DIPS — Probationary Revocation (>12 Points / 13+ Points)',
    difficulty: 1,
    tags: ['dips', 'probationary-revocation', '13-points', 'cn-trap'],
  },
  {
    id: 'LDL-011',
    category: 'licences-dips-laws',
    stem: {
      en: 'For a regular NON-probationary QDL holder with NO prior suspension record, what is the DIPS demerit point threshold and time window that triggers their FIRST licence suspension?',
      zh: '对于已过试用期且无过往停牌记录的普通正式驾照持有人，触发【第一次暂停驾照（1st Suspension）】的DIPS违例记分上限和时间窗口是多少？',
    },
    options: [
      {
        en: '12 or more demerit points within 12 months.',
        zh: '12个月内累积12分及以上。',
      },
      {
        en: '24 or more demerit points within 24 months (resulting in a 12-week first suspension).',
        zh: '在【24个月内累积满24分及以上】（触发首次停牌，通常为期12周）。',
      },
      {
        en: '36 or more demerit points within 36 months.',
        zh: '36个月内累积36分及以上。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Easy symmetry to remember for non-probationary drivers with a clean suspension history: 24 or more demerit points within 24 months -> 1st Suspension (12 weeks, reducible via the DIPS Retraining / Safe Driving Course).',
      zh: '普通老司机首次停牌对称口诀：【24个月内满24分】 → 触发第1次暂停驾照（停牌12周；参加并通过DIPS安全驾驶重训课程可大幅缩短停牌期）。',
    },
    cnDriverTrap: {
      en: 'China resets 12 points every single 12-month scoring cycle (记分周期1年清零). Singapore DIPS looks across a rolling 24-MONTH window for regular drivers (unless you stay 100% offence-free for 12 straight months)!',
      zh: '计分周期差异巨大！国内是每年固定记分周期12分清零；新加坡老司机看的是滚动【24个月满24分】停牌（除非你连续12个月零违章才能把旧分清零）！',
    },
    btdReference: 'BTD DIPS — First Suspension (24 Points in 24 Months)',
    difficulty: 1,
    tags: ['dips', '24-points', 'first-suspension', 'cn-trap'],
  },
  {
    id: 'LDL-012',
    category: 'licences-dips-laws',
    stem: {
      en: 'If a non-probationary driver has ALREADY been suspended once before under DIPS, how many demerit points and within what period will trigger a SUBSEQUENT (2nd) licence suspension?',
      zh: '如果一名非试用期司机此前已经受过一次DIPS停牌处罚（有停牌案底），再次在多长时间内累积多少分就会触发【第二次暂停驾照（2nd Suspension）】？',
    },
    options: [
      {
        en: '24 points within 24 months.',
        zh: '24个月内满24分。',
      },
      {
        en: '18 points within 24 months.',
        zh: '24个月内满18分。',
      },
      {
        en: '12 or more demerit points within 12 months (resulting in a longer 24-week second suspension).',
        zh: '在【12个月内累积满12分及以上】（触发第二次停牌，停牌期加倍至24周）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Complete the 3-tier DIPS ladder: (1) Probationary = >12 pts (13+) in 12 months -> REVOKED; (2) Regular 1st suspension = 24+ pts in 24 months -> 12-week suspension; (3) Regular 2nd/subsequent suspension = 12+ pts in 12 months -> 24-week suspension (and any suspension >= 1 year revokes the licence!).',
      zh: '三行表背穿整个DIPS体系：① 试用期新手 = 12个月超12分(13分) → 吊销；② 普通司机首犯停牌 = 24个月满24分 → 停12周；③ 有停牌前科再犯 = 12个月满12分 → 二次停牌24周（若后续累犯停牌达1年及以上则直接作废驾照重考）！',
    },
    btdReference: 'BTD DIPS — Subsequent Suspension (12 Points in 12 Months)',
    difficulty: 2,
    tags: ['dips', 'second-suspension', '12-points'],
  },
  {
    id: 'LDL-013',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under DIPS incentive rules, how can a driver have their existing accumulated demerit points wiped clean from their active tally?',
      zh: '根据DIPS奖励清零机制，名下已有违例记分的驾驶者如何才能将已累积的违例分数清零？',
    },
    options: [
      {
        en: 'By maintaining a completely clean driving record with ZERO demerit-point offences for 12 consecutive months from the date of the last offence.',
        zh: '自最后一次违例之日起，连续【12个月】保持零违章记分的清白驾驶记录，此前累积的分数即告清零。',
      },
      {
        en: 'Points reset automatically at midnight every 1st of January.',
        zh: '每年1月1日午夜自动清零。',
      },
      {
        en: 'By paying double the composition fine at an AXS station.',
        zh: '在AXS自助机缴纳双倍罚款买分清零。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'If a non-suspended driver commits NO scheduled traffic offence for 12 consecutive months from the date of their last offence, all previously accumulated demerit points are erased! (Clearing a prior suspension record requires 24 offence-free months.)',
      zh: '新加坡没有“每年固定清零日”，更严禁花钱买分销分！从最后一次扣分违章算起，只要老老实实连续12个月0违章，之前攒的分数就会全部一笔勾销！（消除过往停牌前科记录则需连续24个月0违章）。',
    },
    btdReference: 'BTD DIPS — 12-Month Offence-Free Point Erasure',
    difficulty: 2,
    tags: ['dips', 'clean-record', '12-months'],
  },
  {
    id: 'LDL-014',
    category: 'licences-dips-laws',
    stem: {
      en: 'How many DIPS demerit points are imposed for BEATING A RED TRAFFIC LIGHT OR HOLDING AND USING A MOBILE PHONE WHILE DRIVING?',
      zh: '在新加坡，“闯红灯”或“开车行驶途中手持使用手机”，单项违例分别会被记多少违例分？',
    },
    options: [
      {
        en: '6 demerit points each.',
        zh: '各记6分。',
      },
      {
        en: '12 demerit points each (and beating a red light inside a School Zone or Silver Zone carries 14 demerit points!).',
        zh: '各重记【12分】（若在学校区或乐龄安全区内闯红灯，再加罚2分高达14分，P牌一次直接吊销！）。',
      },
      {
        en: '3 demerit points each.',
        zh: '各记3分。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Both Beating a Red Light and Using a Handheld Mobile Communicative Device While Driving carry a massive 12 demerit points! Inside a School Zone or Silver Zone (+2 extra points), a single red-light violation hits 14 points — instantly revoking a 1st-year probationary licence!',
      zh: '两大12分重罪必背：① 闯红灯（含无辅道红灯左转） = 12分；② 车辆行驶中手拿手机通话/看消息 = 12分（且可能被控上法庭）！若在学校区或乐龄区闯红灯直接12+2=14分，一单直接干废换证新手P牌！',
    },
    cnDriverTrap: {
      en: 'In China holding a phone while driving is 3 points; in Singapore holding/using a mobile phone while the vehicle is in motion is 12 DEMERIT POINTS + court prosecution! Mount your phone securely before setting off and NEVER hold it while moving!',
      zh: '对比极震撼：国内开车看手机扣3分；新加坡车辆移动中手拿手机直接扣【12分】且初犯就可能上法庭罚最高$1,000！导航务必提前架在支架上设好，行驶中手绝不碰手机！',
    },
    btdReference: 'DIPS Schedule — Red Light (12 pts) & Mobile Phone While Driving (12 pts)',
    difficulty: 2,
    tags: ['dips', '12-points', 'red-light', 'mobile-phone', 'cn-trap'],
  },
  {
    id: 'LDL-015',
    category: 'licences-dips-laws',
    stem: {
      en: 'If a driver commits a scheduled traffic offence (such as speeding, beating a red light, or failing to give way to pedestrians) inside a designated School Zone or Silver Zone, what extra DIPS penalty applies?',
      zh: '如果驾驶者在学校安全区（School Zone）或乐龄安全区（Silver Zone）内触犯记分交通违例（如超速、闯红灯或不让行人），会受到什么额外记分处罚？',
    },
    options: [
      {
        en: 'No extra demerit points, only a warning letter.',
        zh: '不额外加分，仅发警告信。',
      },
      {
        en: '1 extra demerit point on weekends only.',
        zh: '仅在周末额外加记1分。',
      },
      {
        en: 'An additional 2 demerit points (+2 points) on top of the standard demerit points for that offence (plus higher composition fines).',
        zh: '在该违例原有扣分基础上【额外加记2分（+2 demerit points）】，并提高罚款额。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'To protect young schoolchildren and senior citizens, Singapore imposes +2 additional demerit points (and S$100 higher composition fines) on scheduled traffic offences committed inside School Zones and Silver Zones!',
      zh: '为严厉保护学童与年长行人，凡在School Zone或Silver Zone区域内发生超速、闯红灯、斑马线不让行人等记分违章，一律在原扣分基础上额外追加记2分并加罚$100！',
    },
    btdReference: 'BTD School Zones & Silver Zones — Enhanced +2 Demerit Points',
    visualId: 'sign-silver-zone',
    difficulty: 2,
    tags: ['dips', 'school-zone', 'silver-zone', 'extra-2-points'],
  },
  {
    id: 'LDL-016',
    category: 'licences-dips-laws',
    stem: {
      en: 'What are the two statutory legal alcohol limits for drink driving in Singapore under the Road Traffic Act?',
      zh: '根据新加坡《道路交通法》，判定酒后驾驶（Drink Driving）的两项法定酒精浓度红线分别是多少？',
    },
    options: [
      {
        en: '35 micrograms (µg) of alcohol per 100 ml of breath, OR 80 milligrams (mg) of alcohol per 100 ml of blood.',
        zh: '每100毫升呼气酒精含量【35微克（35 µg/100ml breath）】，或每100毫升血液酒精含量【80毫克（80 mg/100ml blood）】。',
      },
      {
        en: '20 micrograms per 100 ml of breath, OR 20 milligrams per 100 ml of blood.',
        zh: '每100毫升呼气20微克，或每100毫升血液20毫克。',
      },
      {
        en: '80 micrograms per 100 ml of breath, OR 35 milligrams per 100 ml of blood.',
        zh: '每100毫升呼气80微克，或每100毫升血液35毫克。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Lock BOTH exact numbers and their units into memory so you don’t swap them! Breath = 35 µg / 100 ml; Blood = 80 mg / 100 ml! First conviction carries $2,000–$10,000 fine and/or up to 12 months jail + mandatory >= 2 years disqualification!',
      zh: '死锁这两个数字和单位（考题最爱把35和80对调挖坑）！呼气（Breath）= 35 微克(µg)/100ml；血液（Blood）= 80 毫克(mg)/100ml！（国内酒驾醉驾线是血液20mg/80mg，新加坡血液线正是80mg/100ml，一旦超标初犯即坐牢/最高罚1万新币+吊销驾照至少2年！）。',
    },
    cnDriverTrap: {
      en: 'Watch unit-swap distractors in BTT! 35 goes with BREATH (µg/100ml); 80 goes with BLOOD (mg/100ml)!',
      zh: 'BTT经典调包陷阱：选项常把80配给呼气、35配给血液！口诀：“呼气35微克，抽血80毫克”！',
    },
    btdReference: 'Road Traffic Act s.67 — Drink Driving Limits (35 µg Breath / 80 mg Blood)',
    difficulty: 1,
    tags: ['drink-driving', 'alcohol-limit', '35ug-breath', '80mg-blood', 'cn-trap'],
  },
  {
    id: 'LDL-017',
    category: 'licences-dips-laws',
    stem: {
      en: 'After drinking one glass of beer, a driver’s breathalyser reading is 25 µg per 100 ml of breath (BELOW the 35 µg statutory limit), yet the driver weaves erratically and lacks proper control of the vehicle. Can the driver still be prosecuted for drink driving?',
      zh: '某司机喝了一杯啤酒后呼气酒精测试为25微克/100毫升（低于35微克法定上限），但其驾车走S线摇晃、明显丧失对车辆的正常控制能力。他还会被控以酒驾罪名吗？',
    },
    options: [
      {
        en: 'No — anyone below 35 µg/100ml breath has complete legal immunity.',
        zh: '不会——只要低于35微克/100毫升呼气就享有绝对法律豁免。',
      },
      {
        en: 'Yes — under Section 67 of the Road Traffic Act, driving while unfit to drive through drink (unable to exercise proper control) is a criminal drink-driving offence EVEN IF below 35 µg breath / 80 mg blood!',
        zh: '会！——根据《道路交通法》第67条，即使酒精读数低于法定上限，只要饮酒后受酒精影响无法正常安全操控车辆，照样构成刑事酒驾罪！',
      },
      {
        en: 'Only if driving above 90 km/h on an expressway.',
        zh: '只有在快速公路超速开过90公里/小时才算违法。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'High-yield official SPF BTT trap! Section 67(1)(a) prosecutes anyone unfit to drive through drink to such an extent as to be incapable of having proper control — regardless of whether they stayed under 35 µg / 80 mg! Official rule: If you drink, DO NOT drive!',
      zh: 'SPF官方题库高频真题陷阱！千万别选“低于35微克就合法没事”——只要喝了酒导致控车不稳，即便吹气未到35微克，交警依然可以按“酒后失控无能力安全驾驶”直接检控酒驾入刑！BTT唯一安全准则：喝酒不开车！',
    },
    btdReference: 'Road Traffic Act s.67(1)(a) — Unfit to Drive Even Below Alcohol Limit',
    difficulty: 3,
    tags: ['drink-driving', 'below-limit-trap', 'exam-recall'],
  },
  {
    id: 'LDL-018',
    category: 'licences-dips-laws',
    stem: {
      en: 'How does consuming alcohol affect a driver’s physical and mental performance on the road?',
      zh: '饮酒会对驾驶者的生理反应与心理判断造成什么影响？',
    },
    options: [
      {
        en: 'Small amounts of alcohol sharpen reflexes and improve night vision.',
        zh: '少量饮酒能使神经反应更敏捷并改善夜间视力。',
      },
      {
        en: 'Drinking black coffee or taking a cold shower immediately eliminates alcohol from the bloodstream.',
        zh: '喝浓黑咖啡或冲冷水澡能立刻清除血液中的酒精。',
      },
      {
        en: 'Even small amounts slow down reaction time, impair coordination and distance judgement, narrow vision, and create a dangerous false sense of overconfidence.',
        zh: '哪怕少量酒精也会延长反应时间（增加思考距离）、削弱手脚协调与距离判断力、窄化视野，并产生盲目自信的危险错觉！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'BTT tests both myths: (1) Alcohol NEVER improves reflexes/alertness — it slows reaction time while tricking the brain into feeling overconfident; (2) Coffee, water, or cold showers CANNOT speed up how fast the liver metabolises blood alcohol!',
      zh: 'BTT酒驾生理题两大必考常识：① 酒精是中枢神经抑制剂，延长反应时间却让人产生“我特清醒”的致命盲目自信；② 喝浓茶、黑咖啡或洗冷水澡都无法加速肝脏分解血液酒精！',
    },
    btdReference: 'BTD Alcohol & Driving — Effects on Reaction & Judgement',
    difficulty: 1,
    tags: ['drink-driving', 'reaction-time', 'alcohol-myths'],
  },
  {
    id: 'LDL-019',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Singapore’s Road Traffic (Motor Vehicles, Wearing of Seat Belts) Rules, below what height MUST a passenger be secured in an approved child restraint or booster seat?',
      zh: '根据新加坡《安全带与儿童安全座椅规则》，身高低于多少米的乘客（无论年龄大小）依法必须使用经核准的儿童安全约束装置或增高垫（Booster seat）？',
    },
    options: [
      {
        en: 'Below 1.35 metres (< 1.35 m) in height.',
        zh: '身高低于【1.35米（< 1.35 m）】的任何人。',
      },
      {
        en: 'Below 1.20 metres (< 1.20 m) in height.',
        zh: '身高低于1.20米。',
      },
      {
        en: 'Below 1.50 metres (< 1.50 m) in height.',
        zh: '身高低于1.50米。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact statutory height threshold: Below 1.35 metres (< 1.35 m), regardless of age! Adult seatbelts cut dangerously across the neck/abdomen of anyone shorter than 1.35 m without an approved child seat or booster cushion (violation = $150 fine + 3 demerit points on the driver).',
      zh: '必背精准数字：【身高低于1.35米（< 1.35m）】！新加坡不看几周岁，只看身高是否满1.35米——未满1.35米的儿童直接系成人安全带在急刹时会勒伤颈部，必须使用合规安全座椅或增高坐垫（违者罚司机$150+记3分）！',
    },
    cnDriverTrap: {
      en: 'Don’t confuse with China’s 1.4m train ticket / child rules or older 1.5m myths — in Singapore law it is strictly 1.35 metres!',
      zh: '别记成国内常见的1.2米或1.4米！新加坡法定安全座椅/增高垫身高分界线精确到小数点后两位：1.35米！',
    },
    btdReference: 'Road Traffic (Wearing of Seat Belts) Rules — 1.35m Child Restraint Rule',
    difficulty: 1,
    tags: ['child-restraint', '1.35m', 'seatbelt', 'exact-number', 'cn-trap'],
  },
  {
    id: 'LDL-020',
    category: 'licences-dips-laws',
    stem: {
      en: 'A family with a 5-year-old child (height 1.10 m) needs a ride in Singapore without their own child seat. Compare taking a licensed street-hail/app TAXI versus a standard Private Hire Car (PHV, such as standard GrabCar). Which is legal?',
      zh: '带着一名身高1.10米的5岁幼童在新加坡打车（未自备安全座椅），对比乘坐持牌公共“德士（Taxi）”与普通“网约私召车（PHV，如普通GrabCar）”，哪项符合新加坡法律？',
    },
    options: [
      {
        en: 'Both Taxis and standard Private Hire Cars are exempt from child restraint laws.',
        zh: '德士和普通网约私召车都豁免儿童安全座椅规定。',
      },
      {
        en: 'Licensed Taxis ARE exempt (provided the child < 1.35 m travels in the REAR seat), whereas Private Hire Cars (Grab/Gojek) are NOT exempt and MUST have an approved child restraint/booster (e.g. GrabFamily)!',
        zh: '持牌公共德士（Taxi）享有法定豁免（未满1.35米儿童须坐后排）；而网约私召车（PHV，如普通GrabCar）不享有豁免，无儿童座椅/增高垫拒载完全合法（须叫带座椅的GrabFamily）！',
      },
      {
        en: 'Children < 1.35 m may sit on an adult’s lap in the front passenger seat of either vehicle.',
        zh: '未满1.35米儿童可由大人抱坐在前排副驾驶座上。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Every parent moving from China to Singapore runs into this on Day 1! Taxis = statutory public-transport exemption (child < 1.35 m sits in rear seat). Private Hire Cars (PHVs like standard JustGrab) = legally private cars, so carrying a child < 1.35 m without a child seat/booster costs the PHV driver $150 + 3 demerit points!',
      zh: '带娃赴新家庭落地第一天必遇常识（也是高频考点）！公共德士（Taxi）法律豁免安全座椅（娃坐后排即可）；但普通Grab网约车（PHV）在法律上算私家车，没安全座椅拉1.35米以下小孩会害司机被扣3分罚$150，打网约车必须选GrabFamily或打ComfortDelGro出租车！',
    },
    cnDriverTrap: {
      en: 'Never hold a baby/child on your lap with one seatbelt around both of you, and remember why standard Grab drivers decline passengers with toddlers < 1.35m — book a Taxi or GrabFamily!',
      zh: '切忌大人怀抱儿童共用一根安全带（碰撞时大人体重会把孩子压成重伤），且牢记Taxi豁免（坐后排） vs 私家车/普通Grab绝不豁免！',
    },
    btdReference: 'BTD Seat Belts & Child Restraints — Taxi Exemption vs PHV/Private Car Rule',
    difficulty: 2,
    tags: ['child-restraint', 'taxi-vs-phv', '1.35m', 'cn-trap'],
  },
  {
    id: 'LDL-021',
    category: 'licences-dips-laws',
    stem: {
      en: 'Regarding seatbelts for adult passengers in the REAR seats of a motorcar in Singapore, what is the law?',
      zh: '关于新加坡小汽车【后排座位】成年乘客系安全带的法律规定，下列哪项正确？',
    },
    options: [
      {
        en: 'Rear seatbelts are optional on urban roads below 50 km/h.',
        zh: '在时速50公里以下的城市道路上，后排可选择不系安全带。',
      },
      {
        en: 'Only the driver and front passenger are required by law to wear seatbelts.',
        zh: '法律仅要求驾驶员和前排副驾驶系安全带。',
      },
      {
        en: 'Wearing seatbelts is mandatory for the driver AND ALL front and rear passengers at all times — and if a passenger fails to wear one, the driver can also be penalised (3 demerit points) for failing to ensure compliance!',
        zh: '无论前排还是后排，车上全员全程必须系好安全带——若有乘客未系安全带，不仅乘客受罚，司机也会因未尽督促义务被记3分罚款！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Rear-seat passengers thrown forward in a crash can fatally crush front-seat occupants! In Singapore, BOTH front and rear seatbelts are strictly compulsory on all roads, and the driver bears legal responsibility (3 demerit points) to ensure every passenger buckles up.',
      zh: '在新加坡，无论市区还是高速，后排乘客不系安全带抓得极严！一旦被抓，未系安全带的成年乘客本人罚款，开车司机还会连带被扣3分违例分+罚款，发车前务必检查后排咔哒扣好！',
    },
    cnDriverTrap: {
      en: 'In Singapore, if your friend in the back seat doesn’t buckle up, YOU the driver get 3 DIPS demerit points! Always verify rear seatbelts before moving off.',
      zh: '连坐扣分警告！朋友坐你车后排没系安全带被交警拦下，扣的是你司机的3分（P牌更是伤不起），上车第一句话必喊全车系安全带！',
    },
    btdReference: 'BTD Seat Belt Law — Mandatory Front & Rear + Driver Liability (3 Points)',
    difficulty: 1,
    tags: ['seatbelt', 'rear-passengers', '3-points', 'cn-trap'],
  },
  {
    id: 'LDL-022',
    category: 'licences-dips-laws',
    stem: {
      en: 'During which exact statutory hours ("hours of darkness") MUST every motor vehicle driven on a public road in Singapore have its headlights and rear tail-lights switched ON?',
      zh: '在新加坡公共道路上行驶的机动车辆，每天法定必须开启前大灯（近光灯）及后尾灯的准确起止时间段是什么？',
    },
    options: [
      {
        en: 'From 7:00 PM to 7:00 AM (as well as inside all road tunnels and during daytime heavy rain or poor visibility).',
        zh: '晚上7:00至次日早上7:00（7:00 PM – 7:00 AM），以及全天任何时候驶入隧道或遇暴雨视线不良时。',
      },
      {
        en: 'From 7:30 PM to 6:30 AM.',
        zh: '晚上7:30至次日早上6:30。',
      },
      {
        en: 'From 8:00 PM to 6:00 AM, and optional on well-lit streets.',
        zh: '晚上8:00至次日早上6:00，且在路灯明亮街道可不开。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Memorise 7:00 PM to 7:00 AM cold! Even on brightly lit city roads (and even at 6:45 AM when dawn is breaking), driving between 7:00 PM and 7:00 AM without dipped headlights and tail-lights switched ON is an offence!',
      zh: '死记硬背必考整点：【晚上7:00 PM 至 次日早上7:00 AM】！哪怕新加坡赤道早上6:45天已蒙蒙亮或乌节路路灯通明，只要在7pm–7am之间没开近光大灯（比如只开了日行灯DRL车尾不亮），被交警看到直接开罚单！',
    },
    cnDriverTrap: {
      en: 'Daytime Running Lights (DRLs) trap: Many modern cars light up front LED strips while rear tail-lights stay DARK if the light switch isn’t on "AUTO/Headlights" — between 7:00 PM and 7:00 AM, full dipped headlights + tail-lights are mandatory!',
      zh: '现代新车日间行车灯（DRL）大坑：别看车头LED亮着就以为开了大灯（此时车尾灯是全黑的）！新加坡7:00 PM – 7:00 AM必须真正开启近光大灯（Dipped headlights）+ 尾灯！',
    },
    btdReference: 'BTD Headlight Rules — 7:00 PM to 7:00 AM Mandatory Hours',
    difficulty: 1,
    tags: ['headlights', '7pm-to-7am', 'exact-number', 'cn-trap'],
  },
  {
    id: 'LDL-023',
    category: 'licences-dips-laws',
    stem: {
      en: 'On a brightly illuminated urban street at 9:00 PM, is it legal to drive using ONLY your small side lights / parking lights instead of dipped headlights?',
      zh: '晚上9:00在路灯非常明亮的市区街道行驶时，可以只开小灯/示宽灯（Side lights / Parking lights）而不开近光大灯吗？',
    },
    options: [
      {
        en: 'Yes, side lights are sufficient wherever street lamps are spaced less than 50 metres apart.',
        zh: '可以，只要路灯间距小于50米开小灯就够了。',
      },
      {
        en: 'No — driving with only side/parking lights at night (7:00 PM – 7:00 AM) is strictly illegal; you MUST use dipped headlights!',
        zh: '绝对不可以——夜间（7:00 PM – 7:00 AM）仅开小灯/示宽灯行车属违法行为，必须开启近光大灯（Dipped headlights）！',
      },
      {
        en: 'Yes, to save alternator battery charge.',
        zh: '可以，有助于节省电瓶电量。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Official BTD rule: Side lights (parking lights) are dim position markers, NOT driving lamps! Between 7:00 PM and 7:00 AM, every moving motor vehicle must have dipped headlights switched on even on well-lit streets.',
      zh: 'BTT经典考题！示宽小灯（Side lights）不能代替近光行车大灯；无论街道照明多亮，晚7点至早7点行车一律必须开启近光大灯（Dipped headlights）。',
    },
    btdReference: 'BTD Headlight Rules — Side Lights Alone Illegal at Night',
    difficulty: 2,
    tags: ['headlights', 'side-lights', 'night-driving'],
  },
  {
    id: 'LDL-024',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the minimum legal tyre tread depth required across at least three-quarters of the tread width around the entire circumference of a motorcar tyre in Singapore?',
      zh: '在新加坡，小汽车轮胎胎面圆周至少四分之三宽度范围内的【最低法定胎纹深度】是多少毫米？',
    },
    options: [
      {
        en: '1.0 mm.',
        zh: '1.0毫米。',
      },
      {
        en: '2.5 mm.',
        zh: '2.5毫米。',
      },
      {
        en: '1.6 mm.',
        zh: '【1.6毫米（1.6 mm）】。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Exact statutory figure: 1.6 mm minimum tyre tread depth! Driving on bald tyres (< 1.6 mm) cannot channel rainwater away, drastically increasing braking distance, skidding, and waterplaning (水滑现象) in tropical storms.',
      zh: 'BTT必背精确数字：轮胎最低法定花纹深度为 【1.6 mm】（与国内乘用车轮胎磨损极限1.6毫米完全相同！）。花纹磨平的光头胎在新加坡热带暴雨中无法排水，极易引发水滑失控和爆胎，上路属违法！',
    },
    btdReference: 'BTD Vehicle Safety — Minimum Tyre Tread Depth (1.6 mm)',
    difficulty: 1,
    tags: ['tyres', '1.6mm', 'tread-depth', 'exact-number'],
  },
  {
    id: 'LDL-025',
    category: 'licences-dips-laws',
    stem: {
      en: 'How do OVER-inflated tyres versus UNDER-inflated tyres affect tyre wear and vehicle safety?',
      zh: '轮胎“充气气压过高（Over-inflated）”与“充气气压不足（Under-inflated）”分别会导致怎样的磨损特征与安全隐患？',
    },
    options: [
      {
        en: 'Over-inflation wears out the CENTRE of the tread and reduces road grip; under-inflation wears out BOTH OUTER EDGES (shoulders), increases fuel consumption, and risks overheating blowouts.',
        zh: '胎压过高会加速磨损胎面【正中央】并缩小接地面积降低抓地力；胎压过低会加速磨损胎面【两侧边缘】，增加滚动阻力与油耗，且高速易发热爆胎！',
      },
      {
        en: 'Over-inflation wears out the outer edges and improves wet braking grip.',
        zh: '胎压过高磨损两侧边缘并能提升湿地刹车抓地力。',
      },
      {
        en: 'Under-inflation wears out the centre of the tread and saves fuel.',
        zh: '胎压过低磨损胎面正中央且更省油。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Real BTT exam favourite! Picture the tyre ballooning: Over-inflated = bulges in the MIDDLE -> wears centre & shrinks contact patch (less grip!). Under-inflated = sags in the middle -> wears BOTH SHOULDERS, heavy steering, wastes fuel, and flexes sidewalls until blowout! Check tyre pressures when tyres are COLD.',
      zh: 'BTT高频车辆常识真题！想象轮胎截面形状：气打太足鼓肚子 → 只磨【中间】且触地变窄抓地变差；缺气瘪肚子 → 猛磨【两边胎肩】、方向变沉、费油且胎壁反复折曲极易高温爆胎！（且胎压应在冷胎状态下测量）。',
    },
    btdReference: 'BTD Vehicle Maintenance — Over-Inflation vs Under-Inflation',
    difficulty: 2,
    tags: ['tyres', 'tyre-pressure', 'exam-recall'],
  },
  {
    id: 'LDL-026',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Paragraph 91 of the Singapore Highway Code, within what exact minimum distance on either side of a FIRE HYDRANT is parking strictly prohibited?',
      zh: '根据《新加坡公路法典》第91段，距离路边“消防栓（Fire Hydrant）”两侧各多少米以内严禁泊车？',
    },
    options: [
      {
        en: 'Within 6 metres.',
        zh: '6米以内。',
      },
      {
        en: 'Within 3 metres on either side of a fire hydrant.',
        zh: '消防栓两侧各【3米（3 metres）】以内。',
      },
      {
        en: 'Within 9 metres.',
        zh: '9米以内。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Memorise Singapore’s famous 3 – 6 – 9 Arithmetic Progression for prohibited parking distances: 3 metres = Fire Hydrant; 6 metres = Road Junction / Intersection; 9 metres = Bus Stop!',
      zh: '3秒钟背熟新加坡禁停距离黄金等差数列 【3 – 6 – 9 口诀】：消防栓（Fire hydrant）= 3米；交叉路口（Junction）= 6米；巴士站（Bus stop）= 9米！跟国内“口五站三”完全不同，千万别背串！',
    },
    cnDriverTrap: {
      en: 'UNLEARN China’s "口五站三" (junction 50m, bus/hydrant 30m)! In Singapore’s compact urban roads, it is the 3 – 6 – 9 Rule: Hydrant = 3m, Junction = 6m, Bus Stop = 9m!',
      zh: '彻底清掉国内科目一“口五站三（50米/30米）”记忆！新加坡寸土寸金，禁停距离是超好记的3的倍数：消火栓 3米、路口 6米、巴士站 9米！',
    },
    btdReference: 'Singapore Highway Code Paragraph 91 — 3m Fire Hydrant Rule',
    difficulty: 1,
    tags: ['parking-distances', 'fire-hydrant', '3m-rule', '3-6-9-rule', 'cn-trap'],
  },
  {
    id: 'LDL-027',
    category: 'licences-dips-laws',
    stem: {
      en: 'Within what minimum distance of any ROAD JUNCTION (intersection) is parking a vehicle prohibited under the Singapore Highway Code?',
      zh: '根据《新加坡公路法典》，距离任何“道路交叉路口（Road Junction / Intersection）”多少米以内禁止停放车辆？',
    },
    options: [
      {
        en: 'Within 3 metres.',
        zh: '3米以内。',
      },
      {
        en: 'Within 15 metres.',
        zh: '15米以内。',
      },
      {
        en: 'Within 6 metres of a road junction.',
        zh: '距离道路交叉路口【6米（6 metres）】以内。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Part 2 of the 3 – 6 – 9 Rule: Never park within 6 metres of any road junction/intersection, as parked vehicles near corners block sightlines for emerging drivers and crossing pedestrians.',
      zh: '【3 – 6 – 9 口诀】第二项：距离交叉路口 【6米】 以内严禁泊车，以免遮挡转弯及支路汇入车辆的视线。',
    },
    cnDriverTrap: {
      en: 'China = 50m from junction; Singapore = 6 metres from junction! Lock in 3m (Hydrant) / 6m (Junction) / 9m (Bus Stop).',
      zh: '国内交叉路口50米禁停，新加坡交叉路口是【6米】禁停！牢记 3栓、6口、9站！',
    },
    btdReference: 'Singapore Highway Code Paragraph 91 — 6m Junction Rule',
    difficulty: 1,
    tags: ['parking-distances', 'junction', '6m-rule', '3-6-9-rule', 'cn-trap'],
  },
  {
    id: 'LDL-028',
    category: 'licences-dips-laws',
    stem: {
      en: 'Within what minimum distance on either side of a BUS STOP (measured from the demarcated bus bay/box or sign) is parking prohibited in Singapore?',
      zh: '在新加坡，距离“公共巴士站（Bus Stop）”标线框或站牌两侧各多少米以内严禁泊车？',
    },
    options: [
      {
        en: 'Within 9 metres on either side of a bus stop.',
        zh: '巴士站两侧各【9米（9 metres）】以内。',
      },
      {
        en: 'Within 3 metres.',
        zh: '3米以内。',
      },
      {
        en: 'Within 30 metres.',
        zh: '30米以内（不要误选30英尺换算前的数字30米！）。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Part 3 of the 3 – 6 – 9 Rule: Parking is strictly prohibited within 9 metres (historically 30 feet) on either side of a bus stop so buses have clear room to pull into and out of the bay smoothly.',
      zh: '【3 – 6 – 9 口诀】第三项：距离巴士站前后 【9米】 以内严禁泊车（确保加长双层巴士有充足空间进出港湾）！千万别选成国内的30米！',
    },
    cnDriverTrap: {
      en: 'Watch the "30 metres" distractor! China is 30m from a bus stop; Singapore is 9 metres (which came from 30 Imperial feet = 9m)!',
      zh: '防坑必看！国内公交站是30米禁停，新加坡是【9米】（源自英制30英尺≈9米），看到30米干扰项千万别手滑选错！',
    },
    btdReference: 'Singapore Highway Code Paragraph 91 — 9m Bus Stop Rule',
    visualId: 'sign-bus-stop',
    difficulty: 1,
    tags: ['parking-distances', 'bus-stop', '9m-rule', '3-6-9-rule', 'cn-trap'],
  },
  {
    id: 'LDL-029',
    category: 'licences-dips-laws',
    stem: {
      en: 'In addition to the 3m/6m/9m distances, at which of the following places is parking ALWAYS illegal under the Singapore Highway Code even if no yellow line is painted?',
      zh: '除了3米/6米/9米规定外，根据《新加坡公路法典》，即便地面没有画黄线，在下列哪些地点泊车也一律属于违法？',
    },
    options: [
      {
        en: 'Inside marked HDB coupon/EPS parking lots.',
        zh: '在组屋划定的正规停车格内。',
      },
      {
        en: 'On a road hump (路隆), on a bend or brow of a hill, on a bridge/flyover/tunnel/slip road, opposite another parked vehicle, or blocking a vehicle driveway.',
        zh: '在路隆（减速带）上、弯道或坡顶、桥梁/高架/隧道/辅道（Slip road）上、与对面已停车辆并排相对处，或堵在建筑物车辆出入口正前方。',
      },
      {
        en: 'Along the left side of a wide quiet road more than 20 metres from any junction.',
        zh: '远离路口20米以上、无禁停线宽敞支路的左侧。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Highway Code Paragraph 91 lists all absolute no-parking zones: bends, hill crests, road humps, pedestrian crossings, bridges, tunnels, flyovers, slip roads, expressways/shoulders, grass verges/footpaths, in front of driveways, opposite continuous white lines, and opposite another parked vehicle!',
      zh: '《公路法典》第91段绝对禁停清单全覆盖：弯道、坡顶、路隆、人行横道、桥隧高架及辅道、草坪/人行道、堵别人车库大门、连续白实线旁、以及马路对面已有停放车辆（两侧同时停会卡死通道）的位置！',
    },
    btdReference: 'Singapore Highway Code Paragraph 91 — Absolute No-Parking Locations',
    difficulty: 2,
    tags: ['parking-prohibitions', 'road-hump', 'slip-road', 'driveway'],
  },
  {
    id: 'LDL-030',
    category: 'licences-dips-laws',
    stem: {
      en: 'When parking a manual-transmission car on a STEEP DOWNHILL slope beside a raised left kerb, how should you secure the vehicle before leaving it?',
      zh: '将手动挡汽车停放在有左侧路缘石的【陡下坡（Downhill）】路边时，离车前应如何正确做足防溜车安全措施？',
    },
    options: [
      {
        en: 'Leave the gearbox in Neutral ("N"), apply the handbrake lightly, and keep the wheels straight.',
        zh: '挂空挡（N挡），轻拉手刹，前轮保持回正。',
      },
      {
        en: 'Engage 5th gear and turn the front wheels to the right toward the centre of the road.',
        zh: '挂入5挡，并将前轮向右打向马路中央。',
      },
      {
        en: 'Pull the handbrake firmly, engage REVERSE gear, and turn the front wheels towards the LEFT kerb (on an uphill slope: engage 1st gear!).',
        zh: '拉紧手刹，挂入【倒车挡（Reverse gear）】，并将前轮向左打向【左侧路缘石】（注：若是陡上坡则挂1挡）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT slope-parking physics! Downhill = Handbrake + Reverse gear + turn front wheels left toward the kerb (so the kerb chocks the front tyre if brakes slip). Uphill = Handbrake + 1st gear! (In an automatic car: engage "P" Park + handbrake + turn wheels appropriately.)',
      zh: 'BTT坡道驻车防溜必考题！① 朝下坡停：拉紧手刹 + 挂【倒挡（Reverse）】 + 前轮向左打向【左侧路缘石】顶住；② 朝上坡停：拉紧手刹 + 挂【1挡（First gear）】（自动挡车型则挂入P挡+拉紧手刹）！注意路缘在左边！',
    },
    cnDriverTrap: {
      en: 'Kerb side flip! In China the kerb is on your right so downhill wheels turn right; in Singapore the kerb is on your LEFT so downhill wheels turn LEFT toward the kerb!',
      zh: '方向细节反转！因为新加坡顺向停车路牙子在【左边】，下坡防溜车要把前轮往【左】打向路缘石，这样万一溜车前轮第一时间被路牙挡住，不会溜进路中央！',
    },
    btdReference: 'BTD Parking on Gradients — Uphill (1st Gear) vs Downhill (Reverse + Left Kerb)',
    difficulty: 3,
    tags: ['slope-parking', 'reverse-gear', 'left-kerb', 'exam-recall', 'cn-trap'],
  },
  {
    id: 'LDL-031',
    category: 'licences-dips-laws',
    stem: {
      en: 'If your car breaks down on an ordinary (non-expressway) road in Singapore, how far behind your vehicle should you place a portable red reflective warning triangle?',
      zh: '如果你的车辆在新加坡普通道路（非快速公路）上突发抛锚故障，除了立即开启双闪警示灯外，应在车后至少多少米处放置红色反光三角警示牌？',
    },
    options: [
      {
        en: 'At least 20 metres (>= 20 m) behind the broken-down vehicle.',
        zh: '在故障车正后方【至少20米（At least 20 metres）】处。',
      },
      {
        en: '1 metre directly behind the rear bumper.',
        zh: '紧贴后保险杠后方1米处。',
      },
      {
        en: '150 metres ahead of the front bumper.',
        zh: '车头前方150米处。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact official Singapore BTD number: Switch on hazard warning lights immediately (day or night) and place the red reflective warning triangle at least 20 metres behind the broken-down vehicle so approaching traffic has time to react and steer around safely.',
      zh: '死记新加坡BTD教材精准数字：普通道路车辆抛锚，立即打开双闪灯，并在车后 【至少20米（At least 20m）】 处摆放反光三角警示牌！（国内普通路是50–100米、高速150米；新加坡BTT标准答案固定考 20 metres！）。',
    },
    cnDriverTrap: {
      en: 'Exact number difference from China! China 科目一 tests 50–100m (ordinary) / 150m (highway). Singapore BTT tests at least 20 metres behind the vehicle (and on expressways, evacuate behind the guardrail and call EMAS 1800-2255-582 instead of walking down live lanes)!',
      zh: '中新数字差异必记！国内科目一考50–100米/150米；新加坡BTT考题标准数字是车后 【至少20米（at least 20 metres）】！而在快速公路上抛锚，交警要求人立刻从左门撤到护栏外打EMAS免费拖车电话，切勿在高速车流里冒险走远摆牌或修车！',
    },
    btdReference: 'BTD Vehicle Breakdown — Warning Triangle Distance (>= 20 m)',
    difficulty: 2,
    tags: ['breakdown', 'warning-triangle', '20m-rule', 'exact-number', 'cn-trap'],
  },
  {
    id: 'LDL-032',
    category: 'licences-dips-laws',
    stem: {
      en: 'Your car suffers an engine breakdown or flat tyre on a Singapore EXPRESSWAY. What is the correct official emergency SOP?',
      zh: '你的汽车在新加坡【快速公路（Expressway）】上突发抛锚或爆胎。官方规定的标准保命应急处置流程是什么？',
    },
    options: [
      {
        en: 'Stop in Lane 1 (the rightmost fast lane) and jack up the car yourself to change the right tyre.',
        zh: '停在最右侧超车道（Lane 1）上，自己拿千斤顶蹲在路中间换右轮。',
      },
      {
        en: 'Pull onto the LEFT road shoulder, switch on hazard lights, have everyone exit via the LEFT doors and stand well BEHIND the safety guardrail, then call LTA EMAS (1800-2255-582) — NEVER attempt DIY tyre/engine repairs on the expressway!',
        zh: '设法滑行停靠至最【左侧路肩】，打开双闪灯，全车人员从【左侧车门】下车撤离到防撞护栏外侧安全地带，拨打陆交局EMAS免费救援热线（1800-2255-582）——严禁在快速公路上自行换胎修车！',
      },
      {
        en: 'Sit inside the car on the road shoulder with seatbelts unbuckled waiting for rain to stop.',
        zh: '解开安全带一直坐在路肩的车厢里等拖车。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Vital Singapore expressway rule! (1) Coast to LEFT road shoulder; (2) Hazard lights ON (+ headlights at night); (3) Exit via LEFT doors (away from speeding traffic!) and move everyone BEHIND the metal guardrail; (4) NEVER do DIY repairs/tyre changes on an expressway — LTA EMAS recovery crews tow you off the expressway to a safe spot!',
      zh: '新加坡快速公路保命四步曲：① 靠最【左】路肩停稳；② 开双闪（夜间加开大灯）；③ 全员从远离车流的【左侧车门】下车，跨到护栏外等待（绝不坐车里等被追尾，也绝不站车前车后）；④ 严禁在高速路肩自己换备胎修车，打EMAS（1800-2255-582）享受官方免费拖离高速服务！',
    },
    btdReference: 'BTD Expressway Breakdown SOP & LTA EMAS Recovery',
    difficulty: 2,
    tags: ['expressway-breakdown', 'left-shoulder', 'emas', 'no-diy-repair'],
  },
  {
    id: 'LDL-033',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Singapore towing regulations, when one motor vehicle tows a broken-down vehicle using a tow rope or chain on an ordinary road, what is the MAXIMUM legal distance allowed between the two vehicles?',
      zh: '根据新加坡拖车法规，在普通道路上用拖车绳牵引故障车辆时，两车之间的间距【最长不得超过】多少米？',
    },
    options: [
      {
        en: '10 metres.',
        zh: '10米。',
      },
      {
        en: '8 metres.',
        zh: '8米。',
      },
      {
        en: '4.5 metres (and if the distance exceeds 1.8 metres, the rope/chain must be made clearly visible with a red warning flag/cloth; an "ON TOW" sign must also be displayed at the rear).',
        zh: '【不超过4.5米】（若间距超过1.8米，必须在绳索中央系挂醒目红色警示旗布，且被拖车辆尾部须悬挂“ON TOW”标志）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Exact statutory towing numbers tested in BTT: Maximum tow rope length = 4.5 metres; warning cloth required if gap > 1.8 metres; qualified driver must steer/brake the towed car; learner "L" drivers must NEVER tow or be towed!',
      zh: 'BTT拖车精确数字考点：两车软连接牵引间距 不得超过 4.5 米；若绳长超过 1.8 米 必须在绳中间绑红布条警示（防行人或摩托误穿两车之间），被拖车后方挂“ON TOW”牌且须由持正式驾照者操控方向刹车！',
    },
    btdReference: 'Road Traffic Rules — Towing Distance (<= 4.5 m & > 1.8 m Flag)',
    difficulty: 3,
    tags: ['towing', '4.5m-rule', 'on-tow', 'exact-number'],
  },
  {
    id: 'LDL-034',
    category: 'licences-dips-laws',
    stem: {
      en: 'When overtaking a cyclist riding along the left side of the road in Singapore, what is the minimum safe lateral passing clearance you should leave between your vehicle and the cyclist?',
      zh: '在新加坡道路上超越靠左骑行的脚踏车（自行车）骑士时，你的车身与骑行者之间应保持至少多少米的横向安全间距？',
    },
    options: [
      {
        en: 'At least 1.5 metres (>= 1.5 m).',
        zh: '至少【1.5米（At least 1.5 metres）】。',
      },
      {
        en: '0.5 metres.',
        zh: '0.5米。',
      },
      {
        en: '0.3 metres if you sound your horn loudly right behind them.',
        zh: '0.3米，只要贴近他身后大声按喇叭即可。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Official LTA & Traffic Police rule: Always give cyclists at least 1.5 metres of lateral passing clearance when overtaking (painted blue-and-orange roadside signs remind motorists of 1.5m!). If oncoming or adjacent traffic prevents leaving 1.5m, stay patiently behind the cyclist until safe — and NEVER blast your horn close behind a cyclist!',
      zh: '新加坡陆交局与交警重点考数字：超越脚踏车骑士必须留出 【至少1.5米】 的横向安全侧距（因两轮车遇坑洼或侧风随时会左右摇摆）！若旁道有车不够1.5米空间，必须减速跟在后面耐心等安全空档再超，严禁贴身猛按喇叭惊吓骑行者！',
    },
    btdReference: 'BTD Sharing the Road with Cyclists — 1.5m Minimum Passing Clearance',
    difficulty: 1,
    tags: ['cyclists', '1.5m-clearance', 'overtaking', 'exact-number'],
  },
  {
    id: 'LDL-035',
    category: 'licences-dips-laws',
    stem: {
      en: 'Before opening the RIGHT-HAND driver’s door after parking at the left kerb in Singapore, why must you check your right wing mirror AND look back over your right shoulder (or use the "Dutch Reach" with your left hand)?',
      zh: '在新加坡靠左路边停稳车后，推开【右侧驾驶室车门】下车前，为什么必须先看右后视镜并扭头向后观察（或用左手拉右门把手转身看后方）？',
    },
    options: [
      {
        en: 'To check if parking coupons fell onto the pavement.',
        zh: '检查停车固本是否掉到了人行道上。',
      },
      {
        en: 'Because your right door swings directly into the live traffic lane, where opening a door carelessly into an approaching cyclist, motorcyclist, or car is a serious offence!',
        zh: '因为右舵车的右侧驾驶门直接朝向机动车主行车道打开！盲目推门极易撞飞后方驶来的脚踏车或摩托车骑士，在新加坡属于直接违章甚至刑事疏忽罪！',
      },
      {
        en: 'Because doors lock automatically if you do not turn your head.',
        zh: '因为不扭头车门会自动上锁。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under Singapore law, opening any vehicle door so as to cause injury or danger to any person/traffic on the road is an offence! In RHD cars parked on the left kerb, the driver’s RIGHT door opens straight into moving traffic, while passengers should alight onto the LEFT footpath.',
      zh: '左右镜像细节提醒：新加坡靠左停车，司机坐在右边，推【右门】就是直接往车流飞驰的马路中间开门（副驾和后排乘客则应优先从【左门】安全下到人行道上）！开门杀在新加坡严惩不贷，务必看镜+回头确认无摩托/单车再微开车门！',
    },
    cnDriverTrap: {
      en: 'In Singapore: Driver exits RIGHT (into traffic — check right mirror + shoulder!); Rear passengers should always exit via the LEFT door onto the safe pavement!',
      zh: '上下车习惯切换：在新加坡提醒家人小孩永远从【左边车门】上下车（直接上人行道最安全）；司机自己推【右边车门】下车时务必回头防“开门杀”！',
    },
    btdReference: 'BTD Alighting Safely — Opening Doors & Passenger Left-Side Exit',
    difficulty: 1,
    tags: ['opening-doors', 'dutch-reach', 'cyclists', 'rhd', 'cn-trap'],
  },
  {
    id: 'LDL-036',
    category: 'licences-dips-laws',
    stem: {
      en: 'If you are involved in a road traffic accident in Singapore resulting in injury to any person (or damage to government property/animals/vehicles), what MUST you do immediately?',
      zh: '在新加坡驾车若不幸发生涉及人员受伤（或损坏政府公共设施、他人财物）的交通事故，驾驶者依法必须立即怎么做？',
    },
    options: [
      {
        en: 'Drive home first and ask your insurance agent to call the other party next week.',
        zh: '先直接把车开回家，下周再让保险经纪联系对方。',
      },
      {
        en: 'Argue over cash compensation in the middle of the expressway lane.',
        zh: '站在快速公路车道正中央争吵协商现金私了。',
      },
      {
        en: 'Stop immediately, switch on hazard lights, render reasonable assistance to the injured, call SCDF Ambulance (995) and Police (999), exchange particulars, and DO NOT move vehicles unnecessarily if death or serious injury occurred!',
        zh: '立即停车并开启双闪灯，在能力范围内救助伤者，拨打救护车（995）及报警电话（999），交换双方资料，且若涉及人员重伤或死亡，未经警方许可严禁擅自移动事故车辆破坏现场！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Memorise Singapore’s emergency numbers and accident rules: Police = 999, Ambulance / Fire (SCDF) = 995 (non-emergency ambulance = 1777). Hit-and-run (failing to stop and render assistance) is a serious crime; if fatal/serious injury occurs, do NOT move the vehicles before Traffic Police arrive! Report to your motor insurer within 24 hours.',
      zh: '新加坡报警急救号码与事故铁律必背：警察 = 999，救护车/消防（SCDF）= 995（跟国内110/120不同）！肇事不停车属刑事重罪；轻微擦碰拍照交换身份证/驾照/车牌后移至安全处并在24小时内报保险，但凡涉及重伤或死亡严禁擅动车辆现场！',
    },
    cnDriverTrap: {
      en: 'Emergency numbers in Singapore: 999 = Police, 995 = SCDF Ambulance & Fire! Never dial 110/120/122 in Singapore!',
      zh: '紧急电话别拨成110/122！新加坡报警是 【999】，叫救护车和消防车是 【995】！',
    },
    btdReference: 'Road Traffic Act s.84 — Duty to Stop in Case of Accident (999 / 995)',
    difficulty: 1,
    tags: ['accident-sop', '999-police', '995-ambulance', 'cn-trap'],
  },
  {
    id: 'LDL-037',
    category: 'licences-dips-laws',
    stem: {
      en: 'In Singapore, driving a motor vehicle on a public road WITHOUT valid third-party bodily injury motor insurance covering THAT specific driver (e.g., borrowing a friend’s car whose policy covers "Named Drivers Only" or excludes drivers under a certain age/experience) is:',
      zh: '在新加坡，在没有覆盖你本人的有效机动车第三方人身伤亡保险的情况下开车上路（例如借开朋友的车，但该车保单限定“仅限指定具名司机Named Driver”或限制年龄/驾龄），属于什么性质？',
    },
    options: [
      {
        en: 'A serious criminal offence resulting in fine, possible imprisonment, AND mandatory disqualification from holding/obtaining a driving licence (typically at least 12 months)!',
        zh: '严重刑事犯罪（无有效保险驾驶），面临重额罚款、可能监禁，以及【强制吊销/禁止申领驾照（通常至少12个月）】！',
      },
      {
        en: 'Completely legal as long as the car itself has paid road tax.',
        zh: '只要车辆本身缴清了路税（Road Tax）就完全合法。',
      },
      {
        en: 'Only a civil matter between you and your friend.',
        zh: '仅属于你与朋友之间的私人经济纠纷。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Motor Vehicles (Third-Party Risks and Compensation) Act: Before EVER borrowing someone’s car in Singapore, check their insurance certificate! Many SG policies are "Named Driver Only" or exclude probationary (<1 yr SG licence) or young (<26/27 yrs) drivers — if excluded, you are legally driving UNINSURED, carrying mandatory court disqualification!',
      zh: '换证华人借朋友车必看法律红线！国内交强险跟车不跟人；新加坡很多车险为了省保费买的是“仅限车主本人/指定司机（Named Driver Only）”或“不保P牌新手”——一旦保单条款把你排除在外，你借来开上路就等同于刑事无保险驾驶，被查或出险直接上法庭吊销驾照！',
    },
    cnDriverTrap: {
      en: 'Never casually borrow a friend’s car in Singapore without checking if their policy allows "Any Authorised Driver" INCLUDING 1st-year Probationary (P-plate) drivers!',
      zh: '国内随便借朋友车开没问题；在新加坡借车前第一件事必须看清对方保单是否包含“Any Driver”且不排斥P牌新手（Probationary driver），否则出事倾家荡产外加吊销驾照！',
    },
    btdReference: 'Motor Vehicles (Third-Party Risks) Act — Mandatory Insurance Coverage',
    difficulty: 2,
    tags: ['motor-insurance', 'third-party-risks', 'disqualification', 'cn-trap'],
  },
  {
    id: 'LDL-038',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the rule regarding projecting loads carried on a vehicle that overhang beyond the rear of the vehicle body?',
      zh: '关于车辆装载超长物品向车尾后方伸出悬挑（Rear Overhang），新加坡交通法规有何警示与限度规定？',
    },
    options: [
      {
        en: 'Loads may project up to 5 metres behind the car without any marker.',
        zh: '货物可向车尾后方伸出5米而无需任何标志。',
      },
      {
        en: 'Rear overhang must remain within statutory limits (not exceeding 1.8 m or 40% of vehicle length) and MUST carry a clearly visible RED warning flag/cloth at the extreme rear end by day (and a red light + reflector at night)!',
        zh: '后悬伸出长度不得超过法定上限（不超过1.8米或车身长度40%），且白天必须在货物最末端悬挂醒目【红旗/红布】，夜间则必须加挂红色警示灯与反光片！',
      },
      {
        en: 'Hang a white plastic bag from the exhaust pipe.',
        zh: '在排气管上挂一个白色塑料袋即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Projecting loads must be securely fastened, must never drag on the road or obscure licence plates/lights, must stay within statutory rear overhang limits (<= 1.8 m / 40% vehicle length), and must display a red flag in daylight and red lamp at night.',
      zh: '装载伸出车尾的货物必须捆扎牢靠、不得遮挡号牌与尾灯、不得超过法定后悬上限（≤1.8米或车长40%），且最末端白天挂红布旗、夜间亮红灯警示后车防追尾穿刺。',
    },
    btdReference: 'BTD Vehicle Loading Rules — Rear Overhang & Red Warning Flag',
    difficulty: 2,
    tags: ['vehicle-loading', 'rear-overhang', 'red-flag'],
  },
  {
    id: 'LDL-039',
    category: 'licences-dips-laws',
    stem: {
      en: 'During the driving centre eyesight and colour-perception screening, you wear prescription spectacles (glasses) or contact lenses in order to pass the visual acuity test. What legal condition then applies when you drive?',
      zh: '在驾校报名中心进行视力筛查时，你是佩戴近视眼镜（或隐形眼镜）通过视力测试的。拿到新加坡驾照后开车时适用什么法律条件？',
    },
    options: [
      {
        en: 'Wearing glasses while driving afterwards is purely optional during daytime.',
        zh: '之后白天开车戴不戴眼镜纯属自愿。',
      },
      {
        en: 'You may only wear sunglasses instead of prescription lenses.',
        zh: '只需戴普通无度数墨镜代替即可。',
      },
      {
        en: 'A corrective-lenses condition is endorsed on your driving licence — you MUST wear your corrective spectacles or contact lenses whenever driving on public roads!',
        zh: '你的驾驶执照上会签注“须佩戴矫正镜片”限制条件——此后每次开车上路都依法【必须】佩戴合格度数的眼镜或隐形眼镜！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'If you require spectacles or contact lenses to meet Traffic Police’s visual acuity standard (6/12 / reading a number plate at 25m), wearing them whenever you drive is a binding legal condition of your licence.',
      zh: '凡需借助近视眼镜或隐形眼镜才能达到新加坡交警视力标准者，驾照档案中均会记录须佩戴矫正视力镜片条件；不戴眼镜裸眼开车属违反驾照附带条件违章！',
    },
    btdReference: 'BTD Licensing — Visual Acuity & Corrective Lenses Condition',
    difficulty: 1,
    tags: ['eyesight-test', 'corrective-lenses', 'licensing'],
  },
  {
    id: 'LDL-040',
    category: 'licences-dips-laws',
    stem: {
      en: 'How many DIPS demerit points are imposed for FAILING TO GIVE WAY TO PEDESTRIANS at a Zebra Crossing or signalised pedestrian crossing?',
      zh: '在斑马线或人行横道处“未按规定向过街行人让路（Failing to give way to pedestrians）”，在DIPS记分制下会被记多少违例分？',
    },
    options: [
      {
        en: '6 demerit points (and 8 demerit points if committed inside a School Zone or Silver Zone!).',
        zh: '记【6分】（若发生在学校区或乐龄安全区内则加罚2分，共记8分！）。',
      },
      {
        en: '0 demerit points, $50 fine only.',
        zh: '记0分，仅罚款$50。',
      },
      {
        en: '2 demerit points.',
        zh: '记2分。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Failing to yield to pedestrians at a pedestrian crossing carries 6 demerit points (+ composition fine), rising to 8 demerit points inside a School Zone or Silver Zone!',
      zh: '在新加坡斑马线或人行过道不礼让行人一次直接扣 【6分】（对比国内扣3分重了一倍！如果在学校区或乐龄区更是扣8分），开车见斑马线行人务必百分百停让！',
    },
    cnDriverTrap: {
      en: 'In China failing to yield at a crosswalk is 3 points; in Singapore it is 6 points (8 pts in School/Silver Zone)! Two zebra violations + 1 minor mistake = P-plate revoked!',
      zh: '国内人行横道不礼让行人扣3分；新加坡重扣【6分】（学校/乐龄区8分）！两次不让行人对于换证新手P牌就是灭顶之灾！',
    },
    btdReference: 'DIPS Schedule — Failing to Give Way at Pedestrian Crossing (6 Points)',
    difficulty: 2,
    tags: ['dips', '6-points', 'pedestrian-crossing', 'cn-trap'],
  },
  {
    id: 'LDL-041',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Singapore’s DIPS speeding tiers, how many demerit points are imposed on a motorist caught exceeding the speed limit by: (a) 1 to 20 km/h, (b) 21 to 30 km/h, (c) 31 to 40 km/h, and (d) 41 to 50 km/h?',
      zh: '根据新加坡DIPS超速分级记分表，超速（a）1–20 km/h、（b）21–30 km/h、（c）31–40 km/h、（d）41–50 km/h，分别会被记多少违例分？',
    },
    options: [
      {
        en: '(a) 0 pts, (b) 3 pts, (c) 6 pts, (d) 9 pts.',
        zh: '（a）0分、（b）3分、（c）6分、（d）9分。',
      },
      {
        en: '(a) 4 pts, (b) 6 pts, (c) 8 pts, (d) 12 pts (while 51–60 km/h = 18 pts + court, and >60 km/h = 24 pts + court!).',
        zh: '依次记 【4分、6分、8分、12分】（超速51–60 km/h记18分控上法庭，超速60 km/h以上直接记满24分控上法庭！）。',
      },
      {
        en: '12 points flat regardless of how much the limit was exceeded.',
        zh: '无论超速多少公里一律记12分。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Super clean progression to memorise: 1–20 km/h = 4 pts | 21–30 km/h = 6 pts | 31–40 km/h = 8 pts | 41–50 km/h = 12 pts | 51–60 km/h = 18 pts (Court) | >60 km/h = 24 pts (Court)! Notice even 1–20 km/h over gets 4 demerit points!',
      zh: '阶梯极其工整好背：超1–20 = 4分 | 超21–30 = 6分 | 超31–40 = 8分 | 超41–50 = 12分 | 超51–60 = 18分(上庭) | 超60以上 = 24分(上庭)！注意：新加坡按绝对公里数算，不按百分比算，超速10多公里也是实打实扣4分！',
    },
    cnDriverTrap: {
      en: 'China calculates speeding by percentage (超速10%/20%/50%); Singapore calculates speeding by ABSOLUTE km/h over the limit (1–20, 21–30, 31–40, 41–50)!',
      zh: '计罚逻辑完全不同：国内按超速“百分比（20%/50%）”算分；新加坡按超出限速的“绝对公里数（km/h）”分档扣4/6/8/12/18/24分！在40限速的学校区开到62 km/h就是超速22 km/h = 6+2 = 8分！',
    },
    btdReference: 'DIPS Schedule — Speeding Demerit Point Tiers',
    difficulty: 2,
    tags: ['dips', 'speeding-points', 'exact-number', 'cn-trap'],
  },
  {
    id: 'LDL-042',
    category: 'licences-dips-laws',
    stem: {
      en: 'What does "Road Hogging" mean under Singapore traffic law, and what penalty does it carry?',
      zh: '在新加坡交通法规中，“霸占快车道（Road Hogging）”指什么行为，会受到什么处罚？',
    },
    options: [
      {
        en: 'Driving a wide SUV in a residential carpark; no penalty.',
        zh: '在住宅停车场驾驶宽体SUV；无处罚。',
      },
      {
        en: 'Driving at the exact speed limit in the leftmost lane.',
        zh: '在最左侧慢车道按限速行驶。',
      },
      {
        en: 'Driving at a slow speed in the outer right-hand lane (Lane 1) of an expressway or multi-lane road when the left lane is clear, obstructing faster overtaking traffic — punishable by fine AND 4 demerit points!',
        zh: '在左侧车道空闲时，仍低速长时间占用最右侧超车道（Lane 1）阻碍后方正常超车车流——属于违法行为，罚款并记【4分违例分】！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore, Lane 1 (the extreme RIGHT lane) is strictly for overtaking! Once you finish overtaking, return promptly to the left/middle lane — lingering slowly in Lane 1 is "Road Hogging" (4 DIPS demerit points + fine).',
      zh: '新加坡最右道（Lane 1）是纯粹的超车道（Overtaking lane）！超完车后左道有空位就必须打左灯回左/中道，慢吞吞赖在最右道压车叫“Road Hogging”，交警抓到罚$150+记4分！',
    },
    btdReference: 'BTD Keep-Left Rule & DIPS — Road Hogging (4 Points)',
    difficulty: 1,
    tags: ['road-hogging', 'lane-1', '4-points', 'keep-left'],
  },
  {
    id: 'LDL-043',
    category: 'licences-dips-laws',
    stem: {
      en: 'Which official digital credential on a smartphone is recognised by the Singapore Police Force as legal proof of holding a valid Singapore Qualified Driving Licence (QDL)?',
      zh: '在新加坡，智能手机上的哪一项官方电子凭证被新加坡警方正式承认为持有合法新加坡驾照（QDL）的法定证明？',
    },
    options: [
      {
        en: 'The official Digital Driving Licence (Digital DL) inside the government Singpass App.',
        zh: '新加坡政府官方 Singpass App 内的电子驾驶执照（Digital Driving Licence）。',
      },
      {
        en: 'A cropped WhatsApp photo of a paper receipt.',
        zh: '手机相册里裁剪过的纸质收据照片。',
      },
      {
        en: 'A screenshot of Mainland China’s 交管12123 app alone after 2 years in Singapore.',
        zh: '来新加坡满2年后仅出示国内“交管12123”截图。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Since 2022, Singapore’s Traffic Police issues the Singpass Digital Driving Licence displaying your photo, licence classes, issue date, probation status, and live demerit points — legally recognised across Singapore without needing to carry a plastic card!',
      zh: '自2022年起，新加坡交警全面推行 Singpass 电子驾照（Digital DL），实时显示准驾车型、签发日与当前违例记分，在新加坡境内与实体卡具有完全同等法律效力！',
    },
    btdReference: 'SPF Licensing — Singpass Digital Driving Licence',
    difficulty: 1,
    tags: ['singpass', 'digital-licence', 'qdl'],
  },
  {
    id: 'LDL-044',
    category: 'licences-dips-laws',
    stem: {
      en: 'Suppose a Work Pass holder ALREADY living and working in Singapore flies back to China on a 2-week annual leave, obtains a brand-new PRC driving licence during that holiday, and flies back to Singapore. Can they convert that holiday licence into a Singapore QDL?',
      zh: '假设一名已在新加坡工作生活的准证持有人，利用2周带薪年假飞回国内突击考出一本全新中国驾照再回新加坡，他能把这本假期考出的驾照直接换成新加坡驾照吗？',
    },
    options: [
      {
        en: 'Yes, any foreign licence obtained anywhere during a short holiday can be converted.',
        zh: '可以，只要是真驾照，去哪国旅游两周考出来的都能换。',
      },
      {
        en: 'No — if a foreign licence is obtained AFTER your first Singapore pass/entry, SPF strictly requires documentary proof of at least 6 months of physical stay within a 12-month period in that country covering the licence issue date!',
        zh: '不可以——凡在首次获批新加坡准证/入境【之后】才考取的外国驾照，新加坡交警严格要求提交在发证国【12个月内累计实际居住满至少6个月】的官方出入境及在读/在职铁证，短期回国突击考证一律不予转换！',
      },
      {
        en: 'Yes, by paying an extra $100 conversion fee at Traffic Police HQ.',
        zh: '可以，去乌美交警总部多交$100加急费即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'SPF’s strict anti-licence-tourism rule: A foreign licence obtained BEFORE moving to Singapore converts smoothly; one obtained AFTER getting a Singapore pass requires proving >= 6 months physical stay in a 12-month period in the issuing country! (Tip: if you merely renewed an old PRC licence (期满换证), bring your 交管12123 record proving your original 初次领证日期 predated SG!)',
      zh: '换证资格生死线！① 来新加坡拿首张准证【之前】考出的国内驾照：丝滑转换！（注意：若因期满换证导致新证起始日变晚，务必打印交管12123记录证明【初次领证日期】在来新之前！）；② 来新拿准证【之后】才短期回国考的证：凑不够回国连续/累计住满6个月铁证100%拒批！',
    },
    cnDriverTrap: {
      en: 'Renewed your 6-year / 10-year PRC licence recently? Make sure your SG translator clearly translates "初次领证日期 (Date of First Issue)" and attach your PRC Exit-Entry record + 12123 driver record so TP sees you got it BEFORE coming to SG!',
      zh: '国内驾照满6年刚“期满换证”的老司机特别注意：副页/主页上的有效起始日会变成最近年份，做英文翻译和交网申时，务必突出翻译【初次领证日期】并附上国家移民局出入境记录！',
    },
    btdReference: 'SPF Foreign Driving Licence Conversion — 6-Month Residency Proof Rule',
    difficulty: 2,
    tags: ['foreign-conversion', '6-month-stay-rule', 'renewal-caveat', 'cn-trap'],
  },
  {
    id: 'LDL-045',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the rule in Singapore regarding leaving your vehicle engine idling while the vehicle is stationary (other than in traffic queues or traffic lights)?',
      zh: '在新加坡，当车辆停靠静止时（非道路堵车排队或等红绿灯），长时间不熄火让引擎空转吹空调（Engine Idling）是否合法？',
    },
    options: [
      {
        en: 'Completely legal everywhere in Singapore so passengers stay cool.',
        zh: '在新加坡任何地方都完全合法，因为天气热需要吹冷气。',
      },
      {
        en: 'Legal up to 45 minutes outside schools.',
        zh: '在学校门外只要不超过45分钟即合法。',
      },
      {
        en: 'It is an environmental offence under NEA regulations (Environmental Protection and Management [Vehicular Emissions] Regulations) to leave a stationary vehicle’s engine idling unnecessarily — switch off the engine when parked/waiting!',
        zh: '违反新加坡国家环境局（NEA）《车辆尾气排放条例》——驻车等候时无故不熄火空转引擎属于违法行为（会被罚款），停车等人应立即熄火！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Under Singapore’s NEA Vehicular Emissions Regulations (also taught in eco/safe driving sections of BTD), leaving an engine idling while stationary for reasons other than traffic conditions or machinery testing is an offence carrying fines.',
      zh: '新加坡环保执法（NEA）与BTD绿色驾驶均规定：除在车流中等红灯/堵车外，路边或停车场等人时不熄火开着引擎吹空调属于违例行为（常见于学校门口或公寓楼下被举报罚款），驻车应熄火！',
    },
    btdReference: 'BTD Eco-Driving & NEA Anti-Idling Law',
    difficulty: 1,
    tags: ['engine-idling', 'environmental-law', 'parking'],
  },
  {
    id: 'LDL-046',
    category: 'licences-dips-laws',
    stem: {
      en: 'Which of the following vehicles are STRICTLY PROHIBITED from being driven or ridden on Singapore expressways?',
      zh: '下列哪一组车辆或道路使用者在新加坡法律下【严禁进入快速公路（Expressways）】？',
    },
    options: [
      {
        en: 'Learner vehicles ("L" plate), pedal bicycles, Personal Mobility Devices (PMDs)/power-assisted bicycles (PABs), pedestrians, tractors/forklifts/mobile cranes, trishaws, and motorcycles with sidecars.',
        zh: '挂“L”牌学员车、脚踏车、个人代步工具（PMD）/电动助力车（PAB）、行人、拖拉机/叉车/移动吊车、三轮车及带边斗摩托车。',
      },
      {
        en: '1st-year Probationary ("P" plate) Class 3A cars and electric saloon cars.',
        zh: '处于首年试用期贴三角P牌的3A自动挡私家车及纯电动轿车。',
      },
      {
        en: 'Licensed public double-decker buses and Class 2B motorcycles (ridden by QDL holders).',
        zh: '持牌双层公共巴士及正式驾照骑士驾驶的2B级（≤200cc）两轮摩托车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Watch Option C carefully too! In Singapore, QDL holders riding registered Class 2B two-wheeled motorcycles (typically 125–200cc) ARE allowed on expressways — whereas L-plate learners, sidecar/3-wheelers, bicycles, PABs/PMDs, pedestrians, and slow industrial tractors/cranes are strictly BANNED!',
      zh: '两个易混点一次理清：① 严禁上快速公路的包括：L牌学车、自行车、电单车/滑板车、行人、叉车/拖拉机/吊车、边三轮摩托；② 贴三角P牌的正式小汽车以及正式驾照骑的两轮2B级摩托车在新加坡是可以合法上快速公路的！',
    },
    btdReference: 'Road Traffic (Expressway Traffic) Rules — Prohibited Vehicles',
    visualId: 'sign-expressway-start',
    difficulty: 2,
    tags: ['expressway-prohibitions', 'l-plate', 'bicycles'],
  },
  {
    id: 'LDL-047',
    category: 'licences-dips-laws',
    stem: {
      en: 'If a non-probationary driver reaches 24 demerit points and becomes liable for their 1st DIPS suspension (12 weeks), what rehabilitative option does Traffic Police offer to reduce the suspension duration?',
      zh: '当一名非试用期司机在24个月内满24分面临首次停牌（12周）时，新加坡交警提供什么改过自新途径可大幅缩短停牌期限？',
    },
    options: [
      {
        en: 'Writing an apology letter on social media.',
        zh: '在社交媒体上发表公开道歉信。',
      },
      {
        en: 'Enrolling in and passing the approved DIPS Retraining / Safe Driving Course (theory & practical sessions + assessments at an authorised driving centre), which significantly shortens the suspension period.',
        zh: '报名参加并通过指定驾校开办的【DIPS安全驾驶重训课程（含理论与实操培训及考核）】，通过后可将12周停牌期大幅缩减（如缩至4周甚至1周）。',
      },
      {
        en: 'Transferring 12 demerit points to a family member’s Singpass account.',
        zh: '把12分转扣到家里亲戚的Singpass驾照名下。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Completing the DIPS Retraining Course reduces a 12-week 1st suspension down to 4 weeks (or 1 week if non-accident). Also note: taking the voluntary Safe Driving Course (SDC) BEFORE hitting 24 points (e.g. between 8 and 23 points) can deduct 4 demerit points! (WARNING: falsely naming a relative to take your demerit points is a serious criminal offence leading to jail in Singapore!)',
      zh: 'DIPS人性化与高压红线并存：① 正道减刑：参加驾校DIPS重训课程可将首次12周停牌大减至4周/1周（未满24分前主动上Safe Driving Course还可消减3–4分）；② 刑事红线：在新加坡找亲友“顶包代扣分”属妨碍司法公正刑事罪，双方直接坐牢！',
    },
    cnDriverTrap: {
      en: 'NEVER EVER ask a relative or friend to "help deduct points (代扣分)" in Singapore! Traffic Police prosecute point-swapping under criminal law with mandatory IMPRISONMENT!',
      zh: '千万警告！绝对不要动国内以前“拿老婆/丈母娘驾照消分”的念头！在新加坡顶包代扣分属于刑事重罪（妨碍司法公正），一旦电眼照片核对穿帮，顶包者和车主双双判刑坐牢！',
    },
    btdReference: 'BTD DIPS — Retraining Course & Criminal Liability for False Driver Nomination',
    difficulty: 2,
    tags: ['dips', 'retraining-course', 'point-swapping-crime', 'cn-trap'],
  },
  {
    id: 'LDL-048',
    category: 'licences-dips-laws',
    stem: {
      en: 'What happens under DIPS if a repeat offender’s licence is suspended for a period of ONE YEAR (12 months) or longer?',
      zh: '根据DIPS规则，如果一名累犯司机的驾照被处以【长达1年（12个月）或更长时间】的停牌处罚，其原驾照状态会怎样？',
    },
    options: [
      {
        en: 'The licence is automatically returned by mail on day 366.',
        zh: '第366天自动邮寄发还驾照，直接恢复开车。',
      },
      {
        en: 'They only need to pay a $50 renewal fee.',
        zh: '只需补交$50续期费即可恢复。',
      },
      {
        en: 'The driving licence ceases to have effect (is REVOKED / cancelled) — after serving the ban, the person must pass the theory and practical driving tests all over again to obtain a new licence!',
        zh: '该驾驶执照直接失效作废（Revoked）——停牌期满后，当事人必须从头重新考过理论与实际路考才能重新取得驾照！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Important BTT rule: Short suspensions (< 1 year, such as 12 weeks or 24 weeks) temporarily suspend your licence; ANY suspension or court disqualification of 12 months (1 year) or longer nullifies/revokes the licence completely, requiring full re-testing!',
      zh: 'BTT“停牌 vs 作废”黄金分界线：短于1年的停牌（如首次12周、二次24周）期满恢复驾照；但凡停牌或法庭吊销期达到 【1年（12个月）及以上】，原驾照彻底作废清零，期满后必须重考全套理论+路考！',
    },
    btdReference: 'BTD DIPS & Disqualification — Suspension >= 1 Year Nullifies Licence',
    difficulty: 3,
    tags: ['dips', '1-year-suspension', 'revocation'],
  },
  {
    id: 'LDL-049',
    category: 'licences-dips-laws',
    stem: {
      en: 'Your vehicle is stopped stationary at a red traffic light (with the car NOT in motion). What is the safest rule regarding mobile phones, and when is the 12-point Road Traffic Act s.65B offence triggered?',
      zh: '关于驾驶过程中使用手机的规定，什么行为直接触发记12分及控上法庭的重罪，最稳妥合规的做法是什么？',
    },
    options: [
      {
        en: 'Holding a mobile phone while the vehicle is IN MOTION while driving is a strict criminal offence (12 demerit points + up to $1,000 fine / 6 months jail); even hands-free calls distract attention, so pull over in a legal parking place and stop before using your phone!',
        zh: '在车辆【移动行驶中（In motion）】手持并使用手机属严重刑事交通罪（记12分+最高罚$1,000或监禁6个月）；即便免提通话也会分散注意力，最安全做法是将车合法停妥在停车位后再使用手机！',
      },
      {
        en: 'Holding a phone in your left hand while steering with your right hand at 60 km/h is legal.',
        zh: '时速60公里时右手扶方向盘、左手拿手机发信息完全合法。',
      },
      {
        en: 'Watching videos on a handheld tablet while driving in Lane 3 is permitted.',
        zh: '在慢车道边开车边手捧平板电脑看视频是允许的。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Road Traffic Act s.65B criminalises holding any communicative device in your hand and operating any of its functions while the vehicle stays in motion (12 demerit points + court!). In BTT, also remember that even hands-free conversations increase reaction time — pull into a safe legal parking spot to make calls!',
      zh: '《道路交通法》第65B条严打车辆移动中手持操作手机（哪怕只是低头按一下切歌或看导航，只要手握着手机且车轮在动即扣12分上庭）！且BTT理论题强调：免提电话同样分散大脑注意力，需要打电话应找合法泊车处停妥再打！',
    },
    btdReference: 'Road Traffic Act s.65B & BTD — Mobile Phones While Driving',
    difficulty: 1,
    tags: ['mobile-phone', '12-points', 'distracted-driving'],
  },
  {
    id: 'LDL-050',
    category: 'licences-dips-laws',
    stem: {
      en: 'While driving at night, you are dazzled by the bright high-beam headlights of an oncoming vehicle that failed to dip its lights. What MUST you do?',
      zh: '夜间行车时，对向来车未切换近光灯，刺眼的远光灯照得你眼前发白眩目（Dazzled）。此时你必须怎么做？',
    },
    options: [
      {
        en: 'Switch on your own high-beam headlights to retaliate and stare into their lights.',
        zh: '立即打开自己的远光灯对射报复，并紧盯对方车灯判断位置。',
      },
      {
        en: 'Slow down (stop safely if necessary) and glance towards the LEFT kerb / left road edge until your vision recovers — NEVER retaliate with high beams!',
        zh: '立即减速（必要时安全靠左停车），将视线移向道路【左侧路缘（Left kerb）】引导行车轨迹，绝不可开远光灯对射报复！',
      },
      {
        en: 'Look towards the right road edge and speed up past the oncoming car.',
        zh: '把视线看向右侧路边并加速冲过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'KILLER LEFT/RIGHT FLIP! In China (科目一) you look toward the RIGHT road edge when dazzled; in Singapore (left-hand traffic!), your kerb edge is on the LEFT, so looking right stares straight into oncoming headlights! Always slow down and look towards the LEFT kerb!',
      zh: '科目一肌肉记忆反转必杀题！国内考题教“被远光灯晃眼看右侧路边”；新加坡靠左行驶，右边就是对向强光车头！在新加坡被远光晃眼，标准答案永远是：减速并看向【左侧路缘（Left edge / Left kerb）】，严禁开远光对射！',
    },
    cnDriverTrap: {
      en: 'Instant-fail trap if you pick "Right edge" out of Chinese habit! In Singapore, kerb = LEFT -> look toward the LEFT road edge when dazzled at night!',
      zh: '条件反射选“看右边”直接丢分！在新加坡你的慢车路牙在【左边】，夜间会车防炫目必须看【左边路缘（Left kerb）】！',
    },
    btdReference: 'BTD Night Driving — Anti-Dazzle Rule (Look Towards Left Kerb)',
    difficulty: 2,
    tags: ['night-driving', 'dazzle', 'left-kerb', 'lht', 'cn-trap'],
  },
  {
    id: 'LDL-051',
    category: 'licences-dips-laws',
    stem: {
      en: 'When driving behind another vehicle at night on any road or expressway, how must your headlights be set?',
      zh: '夜间在任何道路或快速公路上跟在其他车辆后方行驶时，你的前大灯必须处于什么状态？',
    },
    options: [
      {
        en: 'On full high beam so you illuminate both cars’ path.',
        zh: '开启远光灯（High beam），把前车前方的路一起照亮。',
      },
      {
        en: 'Switched completely off, leaving only side lights on.',
        zh: '完全关闭前大灯，只留示宽小灯。',
      },
      {
        en: 'Switched to DIPPED headlights — high beams behind another vehicle dazzle the driver ahead through their rear-view and wing mirrors!',
        zh: '必须使用【近光灯（Dipped headlights）】——跟车开远光灯会通过前车的内后视镜和左右外后视镜严重炫目致盲前车司机！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'You must dip your headlights BOTH when approaching oncoming traffic AND when following behind another vehicle so your beam does not blind the preceding driver via their mirrors.',
      zh: '不仅会车时要切近光灯，夜间跟在任何车辆（包括摩托车）后方行驶时也严禁开远光灯，否则强光经前车三面后视镜反射会让前车司机瞬间致盲！',
    },
    btdReference: 'BTD Night Driving — Dip Headlights When Following Another Vehicle',
    difficulty: 1,
    tags: ['headlights', 'dipped-headlights', 'following-traffic'],
  },
  {
    id: 'LDL-052',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the maximum vehicle speed limit imposed on heavy goods vehicles, public/heavy buses, and vehicles towing trailers in Singapore (even when driving on a 90 km/h expressway)?',
      zh: '在新加坡，重型货车、重型巴士及拖挂车本身的法定最高车辆限速通常是多少（即使行驶在标示90 km/h的快速公路上也不得超过）？',
    },
    options: [
      {
        en: '60 km/h (displayed on a speed-limit disc at the rear of the vehicle; light goods vans typically 70 km/h) — and they must stay out of the extreme right overtaking lane on expressways!',
        zh: '【60公里/小时】（车尾贴有60 km/h限速圆贴；部分轻型货车为70 km/h）——且在快速公路上严禁占用最右侧超车道（Lane 1）！',
      },
      {
        en: '90 km/h, matching private saloon cars.',
        zh: '90公里/小时，与私家小轿车相同。',
      },
      {
        en: '100 km/h when unladen.',
        zh: '空车时可达100公里/小时。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Heavy vehicles in Singapore carry circular speed-limit discs (60 km/h, or 70 km/h for light goods vans), are fitted with speed limiters, must keep to the left lane, and are banned from Lane 1 (the rightmost lane) on expressways!',
      zh: '新加坡重型货车/大巴车尾都贴有“60 km/h”（轻型商用面包车贴“70 km/h”）车辆限速牌：即使在90 km/h的快速公路上，它们也只能靠左开60/70 km/h，且严禁驶入最右道（Lane 1）！',
    },
    btdReference: 'BTD Speed Limits — Heavy Vehicle Speed Limit (60 km/h) & Lane Restriction',
    difficulty: 2,
    tags: ['heavy-vehicles', '60kmh', 'vehicle-speed-limit', 'expressway'],
  },
  {
    id: 'LDL-053',
    category: 'licences-dips-laws',
    stem: {
      en: 'Under Singapore’s Road Traffic rules, if your home residential address changes after obtaining your Provisional or Qualified Driving Licence, within how many days must you update your official address?',
      zh: '取得新加坡临时驾照（PDL）或正式驾照（QDL）后，如果你的住址发生变更，依法必须在多少天内向当局申报更新住址（以便接收交通通知与信函）？',
    },
    options: [
      {
        en: 'Within 6 months.',
        zh: '6个月以内。',
      },
      {
        en: 'Within 28 days of changing your residential address.',
        zh: '搬家变更住址后的【28天以内】。',
      },
      {
        en: 'Only when you turn 65 years old.',
        zh: '只需在年满65岁换证时更新。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Official BTD Administration chapter fact! Licence holders must report any change of residential address within 28 days (for NRIC/FIN holders, updating your official ICA/MOM address updates OneMotoring/SPF records; verify via Singpass!).',
      zh: 'BTD第一章驾照管理必考细节数字！搬家换住址后必须在 【28天内】 完成官方地址变更登记，以免漏收交警罚单或传票导致逾期上庭！',
    },
    btdReference: 'BTD Licensing Administration — 28-Day Address Update Rule',
    difficulty: 2,
    tags: ['licensing-admin', '28-days', 'address-change', 'exact-number'],
  },
  {
    id: 'LDL-054',
    category: 'licences-dips-laws',
    stem: {
      en: 'For a Singapore Citizen or Permanent Resident holding a Class 3 / Class 3A Qualified Driving Licence, up to what age does the QDL remain valid without periodic medical renewal, and what is required from age 65 onwards?',
      zh: '新加坡公民或永久居民（PR）持有的3号/3A号正式驾照在多少岁之前长期有效无需定期体检续证，年满该年龄后又有什么规定？',
    },
    options: [
      {
        en: 'Must renew every 6 years starting at age 18.',
        zh: '从18岁起每6年换证体检一次。',
      },
      {
        en: 'Valid forever until age 90 with zero medical checks.',
        zh: '到90岁前完全无需任何医疗检查。',
      },
      {
        en: 'Valid until age 65; once reaching age 65 (and every 3 years thereafter for Class 3/3A), the driver must pass a certified medical fitness examination to continue holding the licence.',
        zh: '在【65周岁之前】长期有效无需换证；年满65周岁时（及此后每3年一次），须通过注册医生驾驶健康体检合格方可继续持证驾驶。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'SC/PR Class 3/3A QDLs do not need 6-year/10-year renewals until age 65, from which point a medical examination is required every 3 years! (Note: Foreign Work Pass / Student Pass / LTVP holders’ Singapore QDLs are issued for 5-year renewable terms!)',
      zh: 'BTD驾照有效期双轨制常识：① 公民/PR的3号/3A驾照直通【65岁】，满65岁起每3年体检一次即可；② 外国人（EP/SP/DP/学生证等FIN持有人）换出的新加坡QDL有效期为【每5年一续】（到期前在交警网申续期即可，无需重考BTT）！',
    },
    btdReference: 'BTD Licensing — Age 65 Medical Exam & 5-Year Foreigner QDL Renewal',
    difficulty: 2,
    tags: ['qdl-validity', 'age-65-medical', '5-year-renewal'],
  },
  {
    id: 'LDL-055',
    category: 'licences-dips-laws',
    stem: {
      en: 'What is the rule regarding tinted window films or sunshades / curtains on a private car’s front windscreen and front side windows in Singapore?',
      zh: '关于新加坡私家车前挡风玻璃及前排左右侧车窗贴膜透光率或悬挂遮阳窗帘，陆交局（LTA）法规有何严格限制？',
    },
    options: [
      {
        en: 'Front windscreen and front side windows must maintain high visible light transmission (>= 70% VLT) with NO curtains, blinds, or opaque sunshades obstructing the driver’s clear view while driving!',
        zh: '前挡风玻璃和前排左右侧窗必须保持高透光率（透光率≥70%），且行车时严禁吸附遮阳帘、百叶帘或深色挡板遮挡驾驶员观察左右后视镜与盲点的视线！',
      },
      {
        en: '100% mirror-black tint and curtains are legal on all front windows.',
        zh: '前排所有车窗贴全黑反光膜或拉上窗帘开车均合法。',
      },
      {
        en: 'Posters may be pasted across the middle of the front windscreen.',
        zh: '可以在前挡风玻璃正中央张贴大幅宣传海报。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'LTA strictly enforces clear visibility through the front windscreen and two front side windows (>= 70% light transmission, >= 25% rear windows) and bans driving with window shades/curtains drawn on front windows.',
      zh: '新加坡赤道阳光毒辣，很多华人买车后习惯在前排车窗吸一块黑网遮阳挡边开边挡太阳——注意这在新加坡如果遮挡前排侧窗视线会被LTA交警拦下罚款！前挡与前排侧窗透光率须≥70%且行车时不得挂遮阳帘。',
    },
    btdReference: 'LTA Vehicle Visibility Rules — Clear Windscreen & Front Side Windows',
    difficulty: 2,
    tags: ['vehicle-rules', 'visibility', 'window-tint'],
  },
  {
    id: 'LDL-056',
    category: 'licences-dips-laws',
    stem: {
      en: 'When walking or driving past pedestrians on a narrow road WITHOUT a raised footpath/pavement, what lateral clearance rules are taught in Singapore’s BTD handbook?',
      zh: '在没有凸起人行道的狭窄道路上开车超越路边步行的行人时，新加坡《基本驾驶理论》规定的安全横向间距是多少？',
    },
    options: [
      {
        en: '0.2 metres regardless of which way the pedestrian faces.',
        zh: '无论行人朝向哪边，只需留0.2米。',
      },
      {
        en: 'Leave at least 1.5 metres when passing a pedestrian walking WITH THEIR BACK to you, and at least 1.0 metre when passing a pedestrian walking FACING towards you (even wider in wet weather!).',
        zh: '超越【背对你同向行走】的行人至少留出 1.5米 横向间距；经过【迎面朝你走来】的行人至少留出 1.0米 横向间距（雨天还应进一步加大）！',
      },
      {
        en: 'Splash through kerbside puddles quickly so you pass faster.',
        zh: '加速冲过路边水坑以便更快超越行人。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Authentic SPF BTD handbook precision! A pedestrian with their back to you cannot see your car approaching -> >= 1.5 m gap (same as overtaking a cyclist!). A pedestrian facing oncoming traffic can see you -> >= 1.0 m gap!',
      zh: 'SPF官方教材超精细高分考点！① 行人背对着你走（看不见身后你的车）→ 至少留 【1.5米】（跟超自行车一样！）；② 行人迎面走来（能看见你的车）→ 至少留 【1.0米】！此外压水坑溅湿路边行人在新加坡也是可被投诉违例的不文明驾驶行为！',
    },
    btdReference: 'BTD Pedestrian Clearance — 1.5m (Back to Traffic) vs 1.0m (Facing Traffic)',
    difficulty: 3,
    tags: ['pedestrian-clearance', '1.5m-rule', '1.0m-rule', 'exam-recall'],
  },
  {
    id: 'LDL-057',
    category: 'licences-dips-laws',
    stem: {
      en: 'How often should an alert driver scan their interior rear-view mirror while driving normally along a road?',
      zh: '正常驾车在道路上行驶期间，警觉的驾驶者应当每隔大约多长时间扫视一次车内后视镜（Rear-view mirror）以掌握后方交通动态？',
    },
    options: [
      {
        en: 'Only once every 5 minutes.',
        zh: '每5分钟看一次即可。',
      },
      {
        en: 'Stare into the rear-view mirror continuously for 10 seconds at a time.',
        zh: '每次连续盯着后视镜看10秒钟。',
      },
      {
        en: 'Every 5 to 10 seconds (quick glances, plus before any braking, signalling, lane change, or turn).',
        zh: '每隔【5至10秒（Every 5 to 10 seconds）】快速扫视一眼（此外在任何减速刹车、打灯、变道或转弯前都必须先看后视镜）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Official BTD timing rule: Scan your mirrors every 5 to 10 seconds during normal driving so you always know if a motorcycle, tailgater, or emergency vehicle has entered the space behind you!',
      zh: 'BTT经典秒数题完美闭环：跟车【2秒（雨4秒）】、提前打灯【3秒】、平时扫后视镜【每5至10秒（5 to 10 seconds）】！新加坡摩托车极多且允许在拥堵缓行车流间穿行（Lane splitting），养成5–10秒扫一眼后视镜习惯至关重要！',
    },
    btdReference: 'BTD Mirror Observation — Check Every 5 to 10 Seconds',
    difficulty: 1,
    tags: ['mirrors', '5-to-10-seconds', 'observation', 'exam-recall'],
  },
  {
    id: 'LDL-058',
    category: 'licences-dips-laws',
    stem: {
      en: 'Which driver condition is legally and physiologically comparable to drink driving in slowing reaction time and causing fatal lane-drift crashes, and what is the ONLY real cure if you feel drowsy while driving?',
      zh: '哪种驾驶状态在延长反应时间、引发偏离车道恶性车祸方面与酒驾同样致命？如果在驾驶途中感到犯困打瞌睡，唯一真正有效的安全措施是什么？',
    },
    options: [
      {
        en: 'Fatigue / drowsy driving (or driving after taking drowsiness-inducing medication) — pull off the road into a safe legal parking place/rest area to rest or nap; rolling down the window or turning up loud music is NOT a safe substitute!',
        zh: '疲劳犯困驾驶（或服用了引起嗜睡的感冒/过敏药物后开车）——必须尽早驶入安全合法的停车场停车休息小睡；开窗吹风或调大音响音量绝不能消除疲劳微睡眠风险！',
      },
      {
        en: 'Driving faster so the journey finishes before you fall asleep.',
        zh: '猛踩油门开快点，争取在睡着之前赶到目的地。',
      },
      {
        en: 'Stopping on the expressway road shoulder to sleep inside the car.',
        zh: '把车停在快速公路路肩上在车里睡觉。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Notice Option C’s trap too! NEVER stop on an expressway road shoulder to sleep/rest (4 demerit points + lethal rear-end crash risk) — exit the expressway into a proper carpark/petrol kiosk! Also never drive after taking medication (like antihistamines/flu tablets) marked "May cause drowsiness".',
      zh: '两处高频考点结合：① 感冒药/抗过敏药含嗜睡成分严禁开车；② 犯困开窗听歌开快车全错，必须进正规停车场休息——千万别选“停在快速公路路肩（Road shoulder）睡觉”，路肩仅限车辆抛锚故障，在高速路肩停车睡觉直接违法扣4分且极危险！',
    },
    btdReference: 'BTD Fitness to Drive — Fatigue, Medication & Safe Rest',
    difficulty: 2,
    tags: ['fatigue', 'medication', 'road-shoulder-trap'],
  },
  {
    id: 'LDL-059',
    category: 'licences-dips-laws',
    stem: {
      en: 'A holder of a Class 3A (Automatic-only) driving licence drives a friend’s manual-transmission Class 3 car (fitted with a clutch pedal) on a public road. What is the legal consequence?',
      zh: '一名仅持有新加坡3A号（自动挡专用）驾照的驾驶者，在公共道路上开朋友的手动挡（带离合器踏板）小汽车，在法律上属于什么后果？',
    },
    options: [
      {
        en: 'Legal as long as the car’s unladen weight is under 3,000 kg.',
        zh: '只要车辆空重不超过3,000公斤即完全合法。',
      },
      {
        en: 'Illegal — driving a manual car with only a Class 3A licence constitutes driving WITHOUT a valid class of driving licence (which ALSO invalidates motor insurance coverage), a serious criminal offence!',
        zh: '严重违法——持3A自动挡驾照开手动挡汽车等同于【准驾不符/无有效类别驾照驾驶】，同时会导致车险拒赔失效，属严重刑事交通犯罪！',
      },
      {
        en: 'Permitted if an "L" plate is taped to the boot.',
        zh: '只要在车尾贴一块L牌就允许开。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Just like driving a C1 manual car with a C2 licence in China ("准驾不符"), driving a manual vehicle on a Class 3A licence in Singapore means you are unlicensed AND uninsured for that vehicle class — carrying court prosecution, heavy fines, jail risk, and mandatory disqualification!',
      zh: '与国内持C2开手动挡按“准驾车型不符”严惩一样，在新加坡持Class 3A开手动挡车直接构成“无有效准驾驾照驾驶 + 无有效保险驾驶”双罪并罚，必上法庭吊销驾照！',
    },
    btdReference: 'Road Traffic Act s.35 — Driving Without Valid Class of Licence (Class 3A Restriction)',
    difficulty: 1,
    tags: ['class-3a', 'unlicensed-driving', 'clutch-pedal'],
  },
  {
    id: 'LDL-060',
    category: 'licences-dips-laws',
    stem: {
      en: 'Reviewing the key statutory numbers for your BTT exam: Which row below has EVERY single Singapore BTT figure 100% accurate?',
      zh: '考前终极法定数字核对：下列哪一行的所有新加坡BTT核心法定数值全部100%准确无误？',
    },
    options: [
      {
        en: 'Hydrant 5m | Junction 10m | Bus stop 15m | Child < 1.20m | Tyre 1.0mm | Breath 20µg.',
        zh: '消防栓5米 | 路口10米 | 巴士站15米 | 儿童<1.20米 | 胎纹1.0毫米 | 呼气20微克。',
      },
      {
        en: 'Hydrant 3m | Junction 9m | Bus stop 6m | Child < 1.50m | Tyre 2.0mm | Headlights 8pm–6am.',
        zh: '消防栓3米 | 路口9米 | 巴士站6米 | 儿童<1.50米 | 胎纹2.0毫米 | 大灯晚8至早6。',
      },
      {
        en: 'Hydrant 3m | Junction 6m | Bus stop 9m | Crossing rule 50m | Child < 1.35m | Tyre >= 1.6mm | Cyclist >= 1.5m | Headlights 7pm–7am | Breath 35µg / Blood 80mg.',
        zh: '消防栓3米 | 路口6米 | 巴士站9米 | 过街设施50米 | 儿童座椅<1.35米 | 胎纹≥1.6毫米 | 超单车≥1.5米 | 大灯晚7至早7 | 呼气35微克/血液80毫克。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Bookmark this master strip before stepping into CDC/BBDC/SSDC! 3m hydrant, 6m junction, 9m bus stop, 20m warning triangle, 50m pedestrian crossing, <1.35m child restraint, 1.6mm tyre tread, 1.5m cyclist clearance, 7pm–7am headlights, 35µg/100ml breath / 80mg/100ml blood, >12 pts (13+) P-plate revocation, 24 pts/24m regular suspension!',
      zh: '进考场前最后扫一眼这串满分通关密码：3米消防栓、6米路口、9米巴士站、20米三角牌、50米行人天桥/斑马线、1.35米儿童增高垫、1.6毫米胎纹、1.5米超脚踏车、晚7早7开大灯、35微克呼气/80毫克血液酒驾线、P牌超12分(13分)吊销、老司机24个月24分停牌！',
    },
    cnDriverTrap: {
      en: 'One single flashcard question locking in 10 high-frequency BTT numbers that differ from China’s Subject 1!',
      zh: '一题锁死10个与国内科目一容易混淆的新加坡BTT核心必考数字！',
    },
    btdReference: 'BTD Master Statutory Figures Summary',
    difficulty: 2,
    tags: ['master-numbers', 'cram-summary', 'exact-number', 'cn-trap'],
  },
];
