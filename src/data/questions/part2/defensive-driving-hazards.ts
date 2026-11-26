import { BttQuestion } from '../../../types/schema';

export const DEFENSIVE_DRIVING_HAZARDS_QUESTIONS: BttQuestion[] = [
  {
    id: 'DDH-001',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Under normal, dry road conditions with good visibility, what is the minimum safe following time gap recommended by the “Two-Second Rule”?',
      zh: '在干燥路面及良好能见度的正常条件下，“两秒法则（Two-Second Rule）”规定的最小安全跟车时间间隔是多少？',
    },
    options: [
      {
        en: 'At least 2 seconds behind the vehicle directly ahead.',
        zh: '与正前方车辆保持至少 2 秒的时间间隔。',
      },
      {
        en: '0.5 seconds if your car has four-wheel disc brakes.',
        zh: '只要配有四轮碟刹，0.5 秒就足够。',
      },
      {
        en: '1 second at speeds up to 90 km/h.',
        zh: '时速 90 km/h 以内保持 1 秒即可。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Under good dry conditions, keep at least a 2-second time gap behind the vehicle ahead so you have adequate reaction and braking margin if they stop suddenly.',
      zh: '晴好干燥路况下，跟车距离至少须满足“两秒法则”（2 秒以上时间差），为突发急刹留足反应与制动余量。',
    },
    btdReference: 'BTD Chapter: Safe Following Distance — Two-Second Rule',
    visualId: 'scenario-2-second-following',
    difficulty: 1,
    tags: ['two-second-rule', 'following-distance'],
  },
  {
    id: 'DDH-002',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'How do you practically check the Two-Second Rule while driving behind another vehicle?',
      zh: '在日常跟车行驶中，应当如何通过实操方法来检验是否达到了“两秒法则”？',
    },
    options: [
      {
        en: 'Tap your brake pedal twice every two seconds.',
        zh: '每隔两秒钟轻点两次刹车踏板。',
      },
      {
        en: 'Look down at your wristwatch stopwatch for two full seconds.',
        zh: '低头盯着手表秒针看足整整两秒钟。',
      },
      {
        en: 'Watch the rear of the vehicle ahead pass a fixed roadside object (e.g. a lamp post or sign) and say “one thousand and one, one thousand and two” — your front bumper must not pass that object before you finish!',
        zh: '当前车车尾刚越过路边某一固定参照物（如路灯杆或路牌）时，默念“一千零一、一千零二”——若念完前你的车头尚未越过该参照物，车距才达标！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Picking a stationary landmark (lamp post, overhead bridge shadow, road sign) and counting “one thousand and one, one thousand and two” (~2 seconds) measures your true time gap accurately at any speed.',
      zh: 'BTD 标准口诀：选定路边固定参照物（灯柱、桥影或路牌），前车车尾过点时开始数“one thousand and one, one thousand and two”，没数完车头就到了说明跟太近，须松油拉大距离！',
    },
    btdReference: 'BTD Chapter: Applying the Two-Second Rule',
    visualId: 'scenario-2-second-following',
    difficulty: 1,
    tags: ['two-second-rule', 'landmark-count'],
  },
  {
    id: 'DDH-003',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Why is the time-based Two-Second Rule particularly effective whether you are driving at 40 km/h in town or 90 km/h on an expressway?',
      zh: '为什么无论在市区开 40 km/h 还是在快速公路开 90 km/h，按时间计算的“两秒法则”都非常科学实用？',
    },
    options: [
      {
        en: 'Because 2 seconds always equals exactly 10 metres regardless of speed.',
        zh: '因为无论什么车速，2 秒钟永远固定等于 10 米。',
      },
      {
        en: 'Because a fixed 2-second time gap automatically increases your physical distance in metres as your speed rises!',
        zh: '因为在固定 2 秒时间间隔下，车速越快，换算出的实际纵向米数就会自动成比例拉长！',
      },
      {
        en: 'Because reaction time drops to zero above 80 km/h.',
        zh: '因为时速超过 80 km/h 后人的反应时间会降为零。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Estimating raw metres at high speed is notoriously difficult; counting 2 seconds automatically gives ~22 metres at 40 km/h and ~50 metres at 90 km/h!',
      zh: '肉眼在高速下很难准确估算“50米有多远”，而按 2 秒时间读秒：40 km/h 时约为 22 米，90 km/h 时自动拉长到 50 米，完美适配速度变化。',
    },
    btdReference: 'BTD Chapter: Safe Following Distance',
    difficulty: 2,
    tags: ['two-second-rule', 'physics'],
  },
  {
    id: 'DDH-004',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'When driving in heavy rain or on a wet, slippery road surface, what minimum following time gap must you maintain behind the vehicle ahead?',
      zh: '在雨天或湿滑路面上跟车行驶时，你与前车之间至少应当保持几秒的安全跟车时间间隔？',
    },
    options: [
      {
        en: 'At least 4 seconds (the “Four-Second Rule” — double the normal dry gap).',
        zh: '至少 4 秒（“四秒法则”——比干燥路面翻倍）。',
      },
      {
        en: 'Still 2 seconds as long as your wipers are on fast.',
        zh: '只要雨刷开到最快挡，维持 2 秒就够了。',
      },
      {
        en: '1 second so you can clearly see the dim tail-lights ahead.',
        zh: '缩短到 1 秒，以便在雨雾中看清前车尾灯。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Wet roads roughly double your braking distance and spray reduces visibility, so BTT requires doubling your following gap from 2 seconds to AT LEAST 4 seconds!',
      zh: '必背高频数字！湿滑路面刹车距离翻倍，因此雨天跟车必须执行四秒法则（Four-Second Rule，至少 4 秒）！千万别为了看清尾灯反而贴近前车。',
    },
    btdReference: 'BTD Chapter: Wet Weather Following Distance — Four-Second Rule',
    visualId: 'sign-slippery-road',
    difficulty: 1,
    tags: ['four-second-rule', 'wet-road', 'exact-number'],
  },
  {
    id: 'DDH-005',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Besides the Two-Second Rule, Singapore’s Basic Theory of Driving teaches a distance rule of thumb based on car lengths: on a dry road, allow at least ONE car length for every:',
      zh: '除了两秒法则外，新加坡《基本驾驶理论》还教授一套按“车身长度”估算干燥路面跟车距离的口诀：车速每增加多少，至少须留出 1 个车身长度？',
    },
    options: [
      {
        en: '30 km/h of your speed.',
        zh: '每 30 km/h 留 1 个车身长度。',
      },
      {
        en: '25 km/h of your speed.',
        zh: '每 25 km/h 留 1 个车身长度。',
      },
      {
        en: '16 km/h (approx. 10 mph) of your speed.',
        zh: '每 16 km/h 留至少 1 个车身长度！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Official SG BTT car-length rule (derived from Commonwealth 1 car length per 10 mph): allow at least 1 car length for every 16 km/h of travelling speed!',
      zh: '新加坡 BTT 独有必背精准数字（源自英联邦每 10 英里/小时换算为公制 16 km/h）：每 16 km/h 至少留 1 个车身长度！考场极爱直接考计算！',
    },
    cnDriverTrap: {
      en: 'Memorise the exact number “16 km/h”! Mainland China never uses “16 km/h per car length” (China uses 50m/100m highway markers). Expect arithmetic questions like 48/64/80 km/h!',
      zh: '国内科一从不考“16 km/h 一个车身”这个英制换算数字！在新加坡 BTT 里请把 16 的倍数刻进DNA：32→2车身、48→3车身、64→4车身、80→5车身、96→6车身！',
    },
    btdReference: 'BTD Chapter: Following Distance — 1 Car Length per 16 km/h',
    visualId: 'scenario-2-second-following',
    difficulty: 2,
    tags: ['16-kmh-rule', 'car-length-rule', 'exact-number', 'cn-trap'],
  },
  {
    id: 'DDH-006',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Using the BTT “1 car length per 16 km/h” rule, what is the minimum safe gap in car lengths when cruising at 80 km/h on a dry expressway?',
      zh: '按照 BTT“每 16 km/h 留 1 个车身长度”法则，在干燥快速公路上以 80 km/h 巡航时，至少应保持几个车身长度的跟车距离？',
    },
    options: [
      {
        en: '3 car lengths.',
        zh: '3 个车身长度。',
      },
      {
        en: '5 car lengths (80 ÷ 16 = 5).',
        zh: '5 个车身长度（80 ÷ 16 = 5）。',
      },
      {
        en: '8 car lengths.',
        zh: '8 个车身长度。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'At 80 km/h on a dry road, divide 80 by 16 = 5 car lengths minimum (and double to at least 10 car lengths on a wet road!).',
      zh: '直接套公式：80 ÷ 16 = 5，干燥路面 80 km/h 至少保持 5 个车身长度（若遇雨天湿滑路面则至少翻倍至 10 个车身）。',
    },
    btdReference: 'BTD Chapter: Car-Length Following Calculation',
    difficulty: 2,
    tags: ['16-kmh-rule', '80-kmh', 'calculation'],
  },
  {
    id: 'DDH-007',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You are driving at about 64 km/h along a major arterial road in dry weather. Roughly how many car lengths should you keep behind the car in front?',
      zh: '晴朗干燥天气下，你在主干道上以约 64 km/h 的速度行驶，与前车至少应保持约几个车身长度的距离？',
    },
    options: [
      {
        en: 'At least 4 car lengths (64 ÷ 16 = 4).',
        zh: '至少 4 个车身长度（64 ÷ 16 = 4）。',
      },
      {
        en: 'At least 2 car lengths.',
        zh: '至少 2 个车身长度。',
      },
      {
        en: '1 car length is enough below 70 km/h.',
        zh: '低于 70 km/h 留 1 个车身就够了。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: '64 km/h divided by 16 km/h = 4 car lengths minimum in good dry conditions.',
      zh: '64 ÷ 16 = 4，在干燥良好路况下以 64 km/h 行驶至少须留出 4 个车身长度的安全间距。',
    },
    btdReference: 'BTD Chapter: Car-Length Following Calculation',
    difficulty: 2,
    tags: ['16-kmh-rule', '64-kmh', 'calculation'],
  },
  {
    id: 'DDH-008',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'In Basic Theory of Driving, what two components add together to equal your vehicle’s Total Stopping Distance?',
      zh: '在《基本驾驶理论》中，车辆的“总停车距离（Total Stopping Distance）”是由哪两部分相加组成的？',
    },
    options: [
      {
        en: 'Wheelbase Length + Skidding Distance.',
        zh: '车辆轴距长度 + 侧滑距离。',
      },
      {
        en: 'Acceleration Distance + Following Distance.',
        zh: '加速距离 + 跟车距离。',
      },
      {
        en: 'Reaction (Thinking) Distance + Braking Distance.',
        zh: '反应（思考）距离（Reaction Distance） + 制动（刹车）距离（Braking Distance）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'From the moment a hazard appears until your car stops completely, Total Stopping Distance = Reaction Distance (distance travelled before your foot hits the brake) + Braking Distance (distance travelled while brakes slow the car to 0).',
      zh: '总停车距离 = 反应距离（大脑发现危险到右脚踩下刹车期间车辆继续冲出的距离） + 制动距离（踩下刹车到车辆完全停稳滑过的距离）。',
    },
    btdReference: 'BTD Chapter: Stopping Distance Components',
    difficulty: 1,
    tags: ['stopping-distance', 'reaction-distance', 'braking-distance'],
  },
  {
    id: 'DDH-009',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Which of the following factors directly lengthens your Reaction (Thinking) Distance rather than mechanical tyre friction?',
      zh: '下列哪项因素会直接延长你的“反应距离（Reaction Distance）”，而非仅仅影响轮胎摩擦系数？',
    },
    options: [
      {
        en: 'Shallow tyre tread depth of 1.2 mm.',
        zh: '轮胎花纹磨损至仅剩 1.2 毫米。',
      },
      {
        en: 'Driver fatigue, alcohol, drowsiness-inducing medication, or glancing at a mobile phone.',
        zh: '驾驶员疲劳犯困、饮酒、服用嗜睡感冒药或低头看手机分心。',
      },
      {
        en: 'Rainwater on the road surface.',
        zh: '路面上的雨水积水。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Exam wording distinction! Driver condition (fatigue, alcohol, drugs, distraction) delays human reaction time and therefore increases Reaction Distance; road wetness and bald tyres increase Braking Distance!',
      zh: 'BTT 精细概念辨析题！疲倦、喝酒、吃感冒药、看手机影响的是“人的大脑与神经”，会拉长反应距离；而雨水、光头胎、刹车片老化影响的是“车与地”，会拉长制动距离！',
    },
    btdReference: 'BTD Chapter: Reaction Distance vs Braking Distance',
    difficulty: 2,
    tags: ['reaction-distance', 'fatigue', 'distraction'],
  },
  {
    id: 'DDH-010',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'If you DOUBLE your driving speed (for example, from 40 km/h to 80 km/h) on the same dry road, how does your Braking Distance change?',
      zh: '在同一条干燥道路上，如果你的车速提高一倍（例如从 40 km/h 翻倍到 80 km/h），你的“制动距离（Braking Distance）”会发生怎样的变化？',
    },
    options: [
      {
        en: 'It increases approximately FOURFOLD (4 times longer) because kinetic energy grows with the square of speed!',
        zh: '制动距离会增至约原来的 4 倍（因为车辆动能与速度的平方成正比）！',
      },
      {
        en: 'It increases by only 20%.',
        zh: '只增加 20% 左右。',
      },
      {
        en: 'It doubles (2 times longer), identical to reaction distance.',
        zh: '只增加到原来的 2 倍，与反应距离完全一样。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Physics law tested in BTT: doubling speed (2x) doubles Reaction Distance (2x), but QUADRUPPLES Braking Distance (2² = 4x) — making high-speed speeding disproportionately lethal!',
      zh: '超经典物理考点！车速翻 2 倍，反应距离翻 2 倍，但动能翻 4 倍（v²），所以踩下刹车后的制动距离会暴增至约 4 倍！',
    },
    btdReference: 'BTD Chapter: Speed & Braking Distance',
    difficulty: 3,
    tags: ['braking-distance', 'kinetic-energy', 'speed-doubling'],
  },
  {
    id: 'DDH-011',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Compared with a dry road at the same speed, how does a wet road surface affect your vehicle’s Braking Distance?',
      zh: '在相同车速下，与干燥路面相比，湿滑路面对车辆的“制动距离”有什么影响？',
    },
    options: [
      {
        en: 'Wet roads cool the brake discs and shorten braking distance.',
        zh: '雨水给刹车盘降温，反而缩短制动距离。',
      },
      {
        en: 'Braking distance stays unchanged if tyres are new.',
        zh: '只要换了新轮胎，湿地制动距离与干地完全相同。',
      },
      {
        en: 'Braking distance on a wet road is approximately DOUBLED (at least twice as long — and much longer if tyres are worn or oil is present).',
        zh: '湿滑路面上的制动距离大约会延长一倍（变为干地的 2 倍甚至更长）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Water acts as a lubricant between rubber and asphalt, cutting tyre friction so that braking distance on wet roads is roughly double that on dry roads.',
      zh: '雨水显著降低了轮胎橡胶与沥青之间的附着力，BTD 明确指出湿地制动距离约为干地的 2 倍（若遇初雨油膜或磨损胎更会成倍延长）。',
    },
    btdReference: 'BTD Chapter: Braking Distance on Wet Roads',
    visualId: 'sign-slippery-road',
    difficulty: 1,
    tags: ['wet-road', 'braking-distance', '2x'],
  },
  {
    id: 'DDH-012',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'When coming to a stop behind another stationary vehicle in a traffic queue, how much space should you leave in front of your bonnet?',
      zh: '在红绿灯排队跟停在前车后方时，车头前方应当留出多大的安全停靠间距？',
    },
    options: [
      {
        en: 'Stop 20 centimetres from their rear bumper to squeeze one extra car through the junction.',
        zh: '紧贴到距离前车保险杠仅 20 厘米，多塞一辆车过路口。',
      },
      {
        en: 'Leave enough gap that you can clearly see the rear tyres of the vehicle ahead touching the road tarmac (“Tyres and Tarmac”).',
        zh: '留出从驾驶座越过引擎盖仍能清晰看到“前车后轮胎接地面及一小截柏油路面”的距离（Tyres and Tarmac 原则）。',
      },
      {
        en: 'Leave five full car lengths when completely stationary at every urban red light.',
        zh: '哪怕完全停稳等红灯也必须空出五个车身长度。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Stopping where you can see the tyres of the vehicle ahead touching tarmac leaves room to steer around them if they stall, absorbs slight roll-back on slopes, and prevents a domino collision if you are rear-ended.',
      zh: '黄金停车口诀“看得见前车后轮接地（Tyres and Tarmac）”：既防止前车坡起溜车蹭到你，前车抛锚时你不用倒车就能一把打方向绕出去，被后车追尾时也不易连环顶撞前车！',
    },
    btdReference: 'BTD Chapter: Stopping Behind Vehicles in Traffic',
    difficulty: 2,
    tags: ['tyres-and-tarmac', 'stationary-gap', 'defensive-driving'],
  },
  {
    id: 'DDH-013',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'What happens to your vehicle during waterplaning (aquaplaning) in heavy rain?',
      zh: '大雨高速行车发生“水滑现象 / 水漂（Waterplaning / Aquaplaning）”时，车辆处于什么物理状态？',
    },
    options: [
      {
        en: 'A film/wedge of water builds up beneath the tyres, lifting them off the road surface so steering and braking temporarily lose road contact.',
        zh: '轮胎下方形成一层无法及时排开的水膜水楔，将轮胎彻底托离柏油路面，导致转向和制动瞬间丧失抓地作用！',
      },
      {
        en: 'Rainwater enters the air filter and boosts engine horsepower.',
        zh: '雨水进入空气滤芯导致发动机马力暴增。',
      },
      {
        en: 'All four tyres stick more tightly to wet bitumen.',
        zh: '四个轮胎更牢地吸附在湿沥青上。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Waterplaning occurs when speed and water depth overwhelm tyre tread drainage, causing the tyres to skim atop a layer of water like water-skis with near-zero grip.',
      zh: '新加坡多热带暴雨，水滑现象（Waterplaning）是 BTT 极高频考点：车速过快或胎纹过浅导致排水不及，轮胎像滑水板一样浮在水膜上打滑失控。',
    },
    btdReference: 'BTD Chapter: Waterplaning (Aquaplaning)',
    visualId: 'sign-slippery-road',
    difficulty: 1,
    tags: ['waterplaning', 'aquaplaning', 'heavy-rain'],
  },
  {
    id: 'DDH-014',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'While driving in heavy rain, your steering suddenly feels light and unresponsive because your car has begun waterplaning (aquaplaning). What is the ONLY correct recovery action?',
      zh: '大雨行车中方向盘突然变得轻飘无手感，车辆已发生“水滑现象（Waterplaning）”。此时唯一正确的保命应对操作是什么？',
    },
    options: [
      {
        en: 'Slam the brake pedal hard to press the front tyres through the water.',
        zh: '猛力一脚把刹车踩死，试图把前轮压穿水层。',
      },
      {
        en: 'Turn the steering wheel sharply left and right to shake off water.',
        zh: '左右大幅猛打方向盘甩掉轮胎积水。',
      },
      {
        en: 'Ease off the accelerator pedal gently and hold the steering wheel firm and straight until the tyres slow down and regain contact with the road!',
        zh: '轻柔平顺地松开油门踏板，双手稳稳握直方向盘，等车速自然下降、轮胎重新恢复抓地力！（切忌急刹或猛打方向！）',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'MUST-MEMORISE BTT QUESTION: During waterplaning, NEVER slam the brakes (locks wheels and spins you when grip returns) and NEVER yank the steering wheel! Ease off the accelerator and hold the wheel straight.',
      zh: '每套 BTT 几乎必考的送分/送命关键题！发生水滑（Waterplaning）时：严禁急踩刹车、严禁猛打方向盘！正确做法只有十二个字：轻轻松开油门，双手稳握直行！',
    },
    btdReference: 'BTD Chapter: Recovering from Waterplaning',
    visualId: 'sign-slippery-road',
    difficulty: 1,
    tags: ['waterplaning-recovery', 'no-hard-braking', 'high-yield'],
  },
  {
    id: 'DDH-015',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Why are Singapore roads often at their MOST slippery right during the first few minutes of light rain after several hot dry days?',
      zh: '在连续晴热多日后刚下起毛毛小雨的最初十几分钟内，为什么新加坡路面往往反而是最滑、最危险的时候？',
    },
    options: [
      {
        en: 'Tyre rubber freezes below 28°C.',
        zh: '气温降到 28°C 以下会让轮胎橡胶冻硬。',
      },
      {
        en: 'Accumulated dust, tyre rubber residue, and oil/grease drippings mix with light rain to form a slick, soapy film before heavy rain washes it into drains!',
        zh: '晴天积攒在路面上的灰尘、轮胎胶粉及滴漏油污与初雨混合，形成一层像肥皂水一样极滑的油泥膜（尚未被大雨冲刷干净）！',
      },
      {
        en: 'Streetlights reflect off clouds during light drizzle.',
        zh: '小雨天路灯反射云层光线所致。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'BTT classic question! Light initial rain after dry weather lifts oil and dust into a greasy emulsion on top of the bitumen — much slicker than a road already washed clean by prolonged heavy rain.',
      zh: 'BTT 必考细节反常识题！很多人以为雨越大路越滑，实则久旱初雨（刚下小雨前十几分钟）路面浮油灰尘混合成的油膜最滑，千万别掉以轻心！',
    },
    btdReference: 'BTD Chapter: Wet Roads — Initial Rain Hazard',
    visualId: 'sign-slippery-road',
    difficulty: 2,
    tags: ['initial-rain', 'oil-film', 'slippery-road'],
  },
  {
    id: 'DDH-016',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'What is the minimum legal tyre tread depth in Singapore, and why are tyres worn below this limit especially dangerous in tropical rainstorms?',
      zh: '新加坡法定的轮胎花纹最小沟槽深度是多少？为什么磨损低于该标准的轮胎在热带暴雨中极其危险？',
    },
    options: [
      {
        en: '1.6 mm minimum — worn grooves cannot channel water away from beneath the tyre, triggering waterplaning and skidding at much lower speeds.',
        zh: '最低 1.6 毫米 —— 磨平的花纹沟槽无法将轮胎底部的积水排走，在较低车速下就会引发水滑（Waterplaning）与制动失控。',
      },
      {
        en: '0.5 mm minimum — tread depth only affects fuel consumption.',
        zh: '最低 0.5 毫米 —— 花纹深度只影响油耗。',
      },
      {
        en: '5.0 mm minimum — required only on rear wheels.',
        zh: '最低 5.0 毫米 —— 仅对后轮有要求。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Singapore law requires at least 1.6 mm of tread depth across the tyre circumference. Driving on bald tyres (< 1.6 mm) is an offence and drastically raises aquaplaning and blowout risk.',
      zh: '必记法定数字：轮胎最小花纹深度 1.6 mm！花纹沟槽就是轮胎的“排水渠”，低于 1.6 mm 不仅违法，雨天极易打滑漂移。',
    },
    btdReference: 'BTD Chapter: Tyre Maintenance — 1.6mm Tread Limit',
    difficulty: 1,
    tags: ['tyre-tread-1.6mm', 'waterplaning', 'exact-number'],
  },
  {
    id: 'DDH-017',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'After a flash downpour, you encounter a shallow stretch of water across a road that is confirmed shallow enough to pass safely (below kerb/exhaust height). How should you drive through it?',
      zh: '突降大雨后前方路面有一小段确认深度很浅、可安全通过的积水（低于路缘及排气管高度）。应当采用什么方法涉水通过？',
    },
    options: [
      {
        en: 'Charge through in top gear at 60 km/h to splash a path open.',
        zh: '挂最高挡以 60 km/h 猛冲过去劈开水花。',
      },
      {
        en: 'Coast through in Neutral (N) with your foot completely off the accelerator.',
        zh: '挂空挡（N挡）、完全松开油门靠惯性溜过去。',
      },
      {
        en: 'Engage a low gear (1st or 2nd gear) and drive through slowly at a steady, continuous engine speed without creating a large bow wave.',
        zh: '挂入低速挡（1挡或2挡），稳住油门保持发动机一定转速、低速匀速缓慢通过，避免激起大浪涌入进气口或倒灌排气管。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'If floodwater is deep, NEVER enter — turn around! When shallow and safe to cross, use 1st/2nd low gear at slow crawl speed while keeping steady moderate engine revs so water cannot stall the exhaust or splash into the air intake.',
      zh: '涉水行车铁律：水深不明或漫过路缘绝不硬闯！确认浅水可过时，挂低速挡（1/2挡）稳住油门慢速匀速通过，中途切忌收油换挡以防积水倒灌熄火，更不可高速冲水导致发动机进水顶缸！',
    },
    btdReference: 'BTD Chapter: Driving Through Flooded Roads',
    difficulty: 2,
    tags: ['floodwater', 'low-gear', 'wet-driving'],
  },
  {
    id: 'DDH-018',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Immediately AFTER driving safely out of a flooded stretch or deep puddle onto dry ground, what crucial check and action MUST you perform?',
      zh: '安全驶出积水路段回到干燥路面之后，你必须立即执行什么关键检查与操作？',
    },
    options: [
      {
        en: 'Accelerate immediately to 80 km/h so wind dries the radiator.',
        zh: '立即加速到 80 km/h 用迎面风吹干水箱。',
      },
      {
        en: 'Check your mirrors first, then test and dry your wet brakes by pumping/applying the brake pedal lightly several times at low speed!',
        zh: '先观察后视镜确认后方安全，然后在低速行驶中轻踩/点踩几次刹车踏板测试制动，利用摩擦生热烘干潮湿的刹车片！',
      },
      {
        en: 'Pull up the handbrake while moving to scrape mud off the drums.',
        zh: '在行驶中拉起手刹刮掉泥水。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Soaked brake discs/drums lose much of their stopping bite! After leaving water, check behind you and apply the footbrake lightly at low speed until normal firm braking feel returns.',
      zh: 'BTT 超高频原题考点！涉水后刹车盘/鼓泡水会导致制动力大幅衰减甚至跑偏，出积水后务必先看后视镜，再低速轻点几次脚刹（Pump/apply brakes lightly）摩擦发热烘干刹车！',
    },
    btdReference: 'BTD Chapter: Drying Wet Brakes After Floodwater',
    difficulty: 2,
    tags: ['wet-brakes', 'floodwater', 'high-yield'],
  },
  {
    id: 'DDH-019',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'According to Basic Theory of Driving, what is the primary root cause of most vehicle skids?',
      zh: '根据《基本驾驶理论》，导致大多数汽车发生侧滑（Skidding）的最根本原因是什么？',
    },
    options: [
      {
        en: 'The driver — driving too fast for road conditions coupled with harsh braking, sudden steering, or fierce acceleration.',
        zh: '驾驶员自身操作不当 —— 车速相对于路况过快，并伴随急踩刹车、猛打方向盘或猛踩油门！',
      },
      {
        en: 'Purely unpredictable bad luck on asphalt roads.',
        zh: '纯粹是无法预防的运气不好。',
      },
      {
        en: 'Keeping both hands at the 9-and-3 position on the steering wheel.',
        zh: '双手握在方向盘 9 点和 3 点位置。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'BTD emphasises that slippery roads alone do not make a car skid — drivers cause skids by demanding more braking, cornering, or acceleration force than the road grip can support.',
      zh: 'BTD 原书核心观点：路滑只是诱因，造成侧滑的真正主因是驾驶员（车速过快 + 急刹/急打轮/急加速超出了轮胎抓地极限）！平顺控速就能预防绝大多数侧滑。',
    },
    btdReference: 'BTD Chapter: Causes of Skidding',
    visualId: 'sign-slippery-road',
    difficulty: 2,
    tags: ['skidding-causes', 'driver-error'],
  },
  {
    id: 'DDH-020',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'On a slippery corner, the REAR end of your car suddenly skids sideways towards the LEFT. How should you correct the skid?',
      zh: '在湿滑弯道上，你车辆的“车尾”突然向左侧横向甩尾侧滑。你应当如何救车修正？',
    },
    options: [
      {
        en: 'Slam the footbrake as hard as possible and steer sharply right.',
        zh: '死命踩死脚刹，同时大幅向右猛打方向盘。',
      },
      {
        en: 'Pull up the handbrake and let go of the steering wheel.',
        zh: '拉起手刹并松开双手任由方向盘自转。',
      },
      {
        en: 'Ease off the accelerator (do NOT slam the brakes) and steer smoothly TO THE LEFT (into the direction of the skid) to straighten the vehicle.',
        zh: '松开油门（切忌急踩刹车抱死），顺着车尾侧滑的方向平顺向左修方向盘（Steer into the direction of the skid），待车身回正后再回轮。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT skid rule: ease off the accelerator, avoid slamming the brakes, and steer INTO the direction the rear is skidding (rear slides left -> steer left; rear slides right -> steer right).',
      zh: 'BTT 侧滑救车必背口诀：车尾往哪边甩，方向盘就平顺往哪边打（Steer in the direction of the skid）！车尾向左滑就向左打方向，同时收油、切忌猛踩刹车！',
    },
    btdReference: 'BTD Chapter: Correcting a Rear-Wheel Skid',
    visualId: 'sign-slippery-road',
    difficulty: 2,
    tags: ['skid-recovery', 'steer-into-skid', 'high-yield'],
  },
  {
    id: 'DDH-021',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'In an emergency requiring maximum stopping power in a modern car equipped with an Anti-lock Braking System (ABS), how must you operate the brake pedal?',
      zh: '驾驶配备防抱死制动系统（ABS）的现代汽车遇到突发险情需要紧急制动时，应当怎样操作刹车踏板？',
    },
    options: [
      {
        en: 'Pump the brake pedal rapidly up and down with your foot.',
        zh: '用脚高频率一踩一松人工点刹。',
      },
      {
        en: 'Press the brake pedal FIRMLY and CONTINUOUSLY without lifting off (even when the pedal pulsates/vibrates rapidly), while steering around the hazard if necessary.',
        zh: '果断用力一脚踩到底并持续踩住不松脚（即使脚底感觉到踏板高频弹脚震动也绝不松开），同时握稳方向盘避开障碍物！',
      },
      {
        en: 'Release the footbrake as soon as you hear clicking noises.',
        zh: '一听到咔哒声震动就吓得立刻把脚抬起来。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'ABS electronically modulates brake pressure many times per second; pumping the pedal manually defeats ABS! Stomp firmly, hold steady pressure through pedal pulsation, and steer where you need to go.',
      zh: 'ABS 车型紧急制动铁律：用力踩死持续不松（Firm and continuous pressure）！踏板剧烈弹脚震动正是 ABS 正常工作防止车轮锁死的标志，千万别人工点刹或吓得松脚！',
    },
    btdReference: 'BTD Chapter: Anti-lock Braking System (ABS)',
    difficulty: 2,
    tags: ['abs-braking', 'emergency-stop'],
  },
  {
    id: 'DDH-022',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'What is the main safety advantage provided by an Anti-lock Braking System (ABS) during emergency braking?',
      zh: '在紧急刹车过程中，防抱死制动系统（ABS）最核心的安全作用是什么？',
    },
    options: [
      {
        en: 'It prevents the wheels from locking up into a skid, allowing the driver to retain steering control while braking hard.',
        zh: '防止车轮完全抱死拖滑，使驾驶员在全力重刹的同时依然保有转向避让控制能力。',
      },
      {
        en: 'It eliminates the need for the Four-Second Rule in rain.',
        zh: '有了它雨天就不再需要遵守四秒跟车法则。',
      },
      {
        en: 'It cuts braking distance to half on loose gravel or oil.',
        zh: '在松散砂石或油污路面上能把刹车距离缩短一半。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Locked wheels slide straight ahead regardless of how much you turn the steering wheel; ABS prevents lock-up so you can steer around an obstacle while braking — though physics limits still apply!',
      zh: '车轮一旦抱死，打满方向盘车也会笔直撞上去；ABS 的最大价值是“重刹时仍能打方向绕开障碍”，但它无法违背物理极限（湿路或砂石路仍需充足安全车距）。',
    },
    btdReference: 'BTD Chapter: Understanding ABS',
    difficulty: 2,
    tags: ['abs-braking', 'steering-control'],
  },
  {
    id: 'DDH-023',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'While cruising at 80 km/h, you hear a loud bang and feel the car pull strongly as a tyre blows out (bursts). What must you do immediately?',
      zh: '以 80 km/h 行驶途中突然听到“砰”的一声巨响，车身猛烈向一侧跑偏拽动——发生高速爆胎（Tyre Blowout）！此时你第一时间必须怎么做？',
    },
    options: [
      {
        en: 'Stomp on the footbrake with maximum force to stop as fast as possible.',
        zh: '第一时间全力一脚踩死刹车，尽快把车停下来。',
      },
      {
        en: 'Turn the ignition key off immediately to lock the steering column.',
        zh: '立即拧钥匙熄火锁住转向柱。',
      },
      {
        en: 'Grip the steering wheel firmly with BOTH hands to keep moving in a straight line, ease off the accelerator gradually, let the car slow down, and brake gently ONLY when speed is low and under control!',
        zh: '双手死死稳握方向盘修正跑偏保持直线，平顺松开油门让车自然降速，等车速降得很低、完全受控后再轻踩刹车靠左安全停下！（严禁急踩刹车！）',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Slamming the brakes during a high-speed blowout throws weight violently onto the shredded rim, causing instant spin-out or rollover! Grip steering firmly with both hands, keep straight, ease off gas, and brake gently only at low speed.',
      zh: '高速爆胎保命必考题！爆胎瞬间谁重踩刹车谁翻车！唯一正确动作：双手紧握方向盘稳住直线 → 松油门利用发动机制动自然降速 → 速度彻底慢下来后再轻点刹车打左灯靠边！',
    },
    btdReference: 'BTD Chapter: Tyre Blowout Recovery',
    difficulty: 2,
    tags: ['tyre-blowout', 'no-hard-braking', 'emergency-control'],
  },
  {
    id: 'DDH-024',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'How does the handling symptom of a front tyre blowout typically differ from a rear tyre blowout?',
      zh: '在行驶感受上，“前轮爆胎”与“后轮爆胎”通常有什么典型区别？',
    },
    options: [
      {
        en: 'Front blowouts make no noise, whereas rear blowouts shatter the windscreen.',
        zh: '前轮爆胎毫无声响，后轮爆胎会震碎前挡风玻璃。',
      },
      {
        en: 'A front blowout pulls the steering strongly towards the side of the burst tyre, whereas a rear blowout causes the back of the car to sway/fishtail from side to side.',
        zh: '前轮爆胎会产生强烈的单侧拖拽感将车头拉向爆胎一侧；后轮爆胎则会使车尾左右摇摆晃动（甩尾感）。',
      },
      {
        en: 'Front blowouts require hard braking, while rear blowouts require full acceleration.',
        zh: '前轮爆胎要猛踩刹车，后轮爆胎要猛踩油门。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A burst front tyre creates heavy drag pulling steering toward that side; a burst rear tyre destabilises the rear axle causing swaying. Both require firm two-handed steering control, easing off the gas, and NO hard braking.',
      zh: 'BTD 细节考点：前轮爆胎表现为方向盘猛向爆胎侧抢轮跑偏，后轮爆胎表现为车尾左右摇摆不稳；无论前后轮爆胎，处置口诀一致：紧握方向控直线、缓收油门忌急刹！',
    },
    btdReference: 'BTD Chapter: Front vs Rear Tyre Blowout',
    difficulty: 3,
    tags: ['tyre-blowout', 'front-vs-rear'],
  },
  {
    id: 'DDH-025',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'When you see this “Steep Descent” warning sign ahead of a long downhill road (e.g. Vigilante Drive / Mount Faber / multi-storey car park ramp), what must you do BEFORE starting down the slope?',
      zh: '在长距离陡下坡路段前看到这块“陡坡下行（Steep Descent）”警告标志时，在开始下坡之前你必须做什么？',
    },
    options: [
      {
        en: 'Slow down and engage a LOWER gear (even in an automatic car using L / 2 / M mode) to utilise engine braking, preventing the footbrakes from overheating (“brake fade”).',
        zh: '提前减速并挂入低速挡（自动挡也应切入 L / 2 / 手动低挡模式）借助发动机制动控速，防止长时间踩脚刹导致过热失灵（制动热衰退 Brake Fade）！',
      },
      {
        en: 'Shift into Neutral (N) to save fuel while riding the footbrake continuously.',
        zh: '推入空挡（N挡）省油，全程一直踩着脚刹往下溜。',
      },
      {
        en: 'Switch off the engine so the gearbox locks at 30 km/h.',
        zh: '把发动机熄火以锁住变速箱速度。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Riding the footbrake continuously down a steep hill overheats the brake pads/fluid until they lose friction completely (brake fade). Always engage a lower gear BEFORE descending!',
      zh: '陡下坡必考黄金铁律！严禁光靠一直踩脚刹下长坡，高温会导致刹车片与刹车油热衰退彻底失灵（Brake Fade）；下坡前必须提前换入低速挡（Low Gear）利用引擎牵制力控速！',
    },
    btdReference: 'BTD Chapter: Steep Descents & Brake Fade',
    visualId: 'sign-steep-descent',
    difficulty: 1,
    tags: ['steep-descent', 'low-gear', 'brake-fade'],
  },
  {
    id: 'DDH-026',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'In the rare mechanical emergency where your accelerator pedal jams stuck open and the engine keeps revving while moving, what should you do immediately?',
      zh: '若行驶中遇到罕见的油门踏板卡滞无法回弹、发动机持续轰油门加速的机械故障，你应当立即怎样处理？',
    },
    options: [
      {
        en: 'Bend down beneath the dashboard to pry the pedal up with your hands while driving at 70 km/h.',
        zh: '保持 70 km/h 行驶的同时，把头钻进仪表台底下用手去掰油门踏板。',
      },
      {
        en: 'Turn the ignition key completely off and pull it out while still cornering at speed.',
        zh: '还在高速过弯时直接拧灭钥匙拔出来。',
      },
      {
        en: 'Shift into Neutral (N) or fully depress the clutch pedal immediately to disconnect engine drive from the wheels, apply firm steady brakes, pull safely onto the left shoulder, and THEN switch off the engine!',
        zh: '立即推入空挡（N挡）或踩死离合器切断发动机向车轮的动力传输，同时稳健有力踩刹车打左灯靠边停稳，停稳后再将发动机熄火！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Never duck under the dash while moving or turn off the ignition key mid-corner (which locks the steering wheel and kills power brake assist!). Shift to Neutral / depress clutch, brake firmly to a safe stop on the left, then switch off.',
      zh: '油门卡死千万不能在高速行驶中直接拧钥匙断电（会导致方向盘机械锁死且丧失真空刹车助力）！正确步骤：果断挂 N 挡（或踩到底离合）切断动力 → 稳踩刹车靠左停稳 → 停车后再熄火！',
    },
    btdReference: 'BTD Chapter: Mechanical Emergencies — Jammed Accelerator',
    difficulty: 3,
    tags: ['jammed-accelerator', 'emergency-procedure'],
  },
  {
    id: 'DDH-027',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'After heavy rain, a wide puddle of water sits along the left kerb right beside a bus stop crowded with commuters. What should you do as you approach?',
      zh: '大雨过后，挤满候车乘客的巴士站路缘旁积了一大片雨水坑。当你驾车接近该处时应该怎么做？',
    },
    options: [
      {
        en: 'Maintain 50 km/h — pedestrians are responsible for bringing umbrellas.',
        zh: '保持 50 km/h 原速冲过——路人没打伞是他们自己的问题。',
      },
      {
        en: 'Check mirrors early and slow right down (or steer smoothly clear if adjacent space is safe) so your tyres do NOT splash dirty road water onto pedestrians!',
        zh: '提前看后视镜主动减速慢行（或在确认右侧安全的前提下平顺避开水坑），绝不让车轮把污水溅到候车行人身上！',
      },
      {
        en: 'Sound your horn three times so commuters jump backwards.',
        zh: '连按三声喇叭让等车的人自己往后跳开。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Driving through puddles at speed and splashing pedestrians is inconsiderate driving (punishable under Singapore’s Road Traffic Act) and also hides deep potholes beneath the water.',
      zh: '在新加坡高速冲过积水溅湿路边行人属于“不顾及他人驾驶（Inconsiderate driving）”可被追责处罚，且水坑下可能藏有深坑伤胎，务必提前减速慢行。',
    },
    btdReference: 'BTD Chapter: Consideration for Pedestrians in Wet Weather',
    difficulty: 1,
    tags: ['puddles', 'pedestrians', 'courtesy'],
  },
  {
    id: 'DDH-028',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'During what official statutory hours (“hours of darkness”) MUST all moving motor vehicles on Singapore roads have their dipped headlights and rear tail-lights switched on?',
      zh: '在新加坡法定的夜间照明时段，所有道路上行驶的机动车必须在每天几点至几点之间开启近光前大灯及尾灯？',
    },
    options: [
      {
        en: 'From 7:00 PM to 7:00 AM.',
        zh: '晚上 7:00 PM 至次日早上 7:00 AM。',
      },
      {
        en: 'From 8:00 PM to 6:00 AM.',
        zh: '晚上 8:00 PM 至次日早上 6:00 AM。',
      },
      {
        en: 'Only after 7:30 PM if streetlights are broken.',
        zh: '只有在 7:30 PM 以后且路灯损坏时才需要开。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact statutory BTT number: headlights (dipped beam) + tail-lights + number-plate light must be switched ON from 7:00 PM to 7:00 AM every day (plus anytime daytime visibility is poor or inside tunnels).',
      zh: '必背送分铁数字：新加坡法定开灯时间为每晚 7:00 PM 至次日早 7:00 AM（赤道全年日出日落时间稳定在 7 点左右，特别好记：“晚七到早七”！）。',
    },
    btdReference: 'BTD Chapter: Night Driving — Headlight Hours (7 PM – 7 AM)',
    difficulty: 1,
    tags: ['headlight-hours', '7pm-7am', 'exact-number'],
  },
  {
    id: 'DDH-029',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'At 8:30 PM on a brightly street-lit urban road in Singapore, is it legal to drive using ONLY your small front parking/side lights (or Daytime Running Lights alone without headlights/tail-lights)?',
      zh: '晚上 8:30 在路灯非常明亮的新加坡市区街道行驶时，可以只开前示廓小灯（或仅凭日间行车灯 DRL 而未开启近光大灯与尾灯）上路吗？',
    },
    options: [
      {
        en: 'Yes, street lighting makes dipped headlights optional in town.',
        zh: '可以，市区路灯够亮就不需要开近光大灯。',
      },
      {
        en: 'Yes, using small lights saves alternator fuel.',
        zh: '可以，只开小灯更省电省油。',
      },
      {
        en: 'No — driving on side/parking lights (or DRLs without tail-lights) between 7:00 PM and 7:00 AM is strictly ILLEGAL; dipped headlights and tail-lights must be on!',
        zh: '绝对违法 —— 在 7:00 PM 至 7:00 AM 期间严禁只开示宽小灯（或只亮车头 DRL 而车尾全黑）行驶，必须完整开启近光大灯与红色尾灯！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Modern dashboards glow brightly even when headlights are off (on DRLs only, leaving rear tail-lights completely dark!). Between 7 PM and 7 AM, driving without dipped headlights and tail-lights is a dangerous offence.',
      zh: '高频考题 + 租车党常见坑！很多现代车仪表盘常亮且车头有日行灯，导致司机忘了拧开近光大灯（车尾完全漆黑隐身）！在 7PM–7AM 只开小灯不开近光大灯在新加坡属明确违例！',
    },
    btdReference: 'BTD Chapter: Night Driving — Side Lights Prohibition',
    difficulty: 2,
    tags: ['sidelights-illegal', 'dipped-headlights', 'night-driving'],
  },
  {
    id: 'DDH-030',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You are driving with main/high-beam headlights on an unlit rural road at night. In which TWO situations MUST you switch down to dipped (low-beam) headlights?',
      zh: '夜间在无路灯照明的偏僻路段开启远光灯（高灯）行驶时，遇到哪两种情况你必须立即切换回近光灯？',
    },
    options: [
      {
        en: 'Only when passing police cars, or when stopped at ERP gantries.',
        zh: '只有经过警车，或者通过 ERP 龙门架时。',
      },
      {
        en: 'Whenever an oncoming vehicle approaches from ahead, AND whenever you are following behind another vehicle (so your high beams do not blind them through their mirrors!).',
        zh: '① 对向有来车接近时（会车）；以及 ② 跟在另一辆车后方尾随行驶时（防止远光灯通过后视镜把前车司机晃瞎）！',
      },
      {
        en: 'Never — high beams must stay on continuously on unlit roads.',
        zh: '从不需要切换——无路灯道路必须全程保持远光灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'High beams dazzle both oncoming drivers head-on AND drivers ahead of you via their interior and wing mirrors! Always dip headlights within ~150 metres of oncoming or preceding vehicles (and on all street-lit roads).',
      zh: '远光灯两大禁用铁律：①对向会车必变近光；②跟在别人车后行驶必变近光（远光打在前车三块后视镜上会让前车司机彻底致盲）！新加坡市区几乎全线有路灯，日常基本全程只用近光灯。',
    },
    btdReference: 'BTD Chapter: Dipping Headlights',
    difficulty: 1,
    tags: ['high-beam', 'dipped-headlights', 'night-driving'],
  },
  {
    id: 'DDH-031',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'On a dark two-way road at night, you see the glow of another vehicle’s headlights approaching from around a bend before the car itself comes into view. When should you dip your high beams?',
      zh: '夜间在漆黑的双向弯道上，还没看到对向车身，你已经提前看到弯角处透出对向车灯的光晕。你应当在什么时候切回近光灯？',
    },
    options: [
      {
        en: 'Dip your headlights BEFORE the two vehicles come into direct line of sight around the bend, preventing sudden glare mid-corner.',
        zh: '在两车转出弯角正面照面之前就提前切换为近光灯，避免两车在弯心瞬间互相强光致盲。',
      },
      {
        en: 'Wait until the oncoming driver flashes you twice first.',
        zh: '死等对方先闪你两下之后再切换。',
      },
      {
        en: 'Keep high beams on through the bend so you can see inside their cabin.',
        zh: '过弯全程保持远光灯，以便看清对方车内。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Dipping just before rounding a curve prevents blinding the oncoming driver right at the critical moment both cars are steering along a narrow bend (and lets you spot their headlight beam clearly too).',
      zh: '弯道会车时若等转出来面对面再变光，双方在弯道中已有数秒强光致盲极易冲出路外；看到对向光柱扫来时提前切回近光才是最稳妥的防御性操作。',
    },
    btdReference: 'BTD Chapter: Night Driving on Bends',
    difficulty: 2,
    tags: ['night-driving', 'bends', 'dipping-headlights'],
  },
  {
    id: 'DDH-032',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'At night, an oncoming vehicle fails to dip its glaring high-beam headlights and dazzles your eyes. What is the exact official BTT response?',
      zh: '夜间会车时，对向来车未关远光灯，刺眼强光晃得你睁不开眼（Dazzled）。BTT 官方规定的唯一标准应对动作是什么？',
    },
    options: [
      {
        en: 'Switch your own headlights onto full high beam to teach them a lesson.',
        zh: '立刻打开自己的远光灯对射回去教育对方。',
      },
      {
        en: 'Stare straight into their headlights to track how wide their car is.',
        zh: '死死盯着对方的远光灯灯泡看，以判断对方车身宽度。',
      },
      {
        en: 'Slow down (stopping safely on the left if completely blinded) and look towards the LEFT-hand kerb / left edge of your lane until your vision recovers!',
        zh: '立即减速（若彻底看不清则靠左安全停下），并将视线移向道路左侧路缘（Left Kerb / 左侧车道边线）引导方向，切勿直视强光或开远光对射！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'CORE LHT NIGHT TRAP! Never retaliate with high beams (now TWO blind drivers are hurtling at each other!). Slow down and glance toward the LEFT kerb/edge of your lane (NOT the right edge like in China!).',
      zh: '中新方向必考反直觉细节！在国内被远光晃眼是看“右侧路缘”；在新加坡因为靠左行驶，左边才是路边石（Left Kerb），右边是对向车头！所以新加坡标准答案是：减速，视线看【左侧路缘】，严禁开远光互晃！',
    },
    cnDriverTrap: {
      en: 'Left vs Right edge flip! In China you look toward the RIGHT road edge when dazzled; in Singapore’s left-hand traffic, you MUST look toward the LEFT kerb/road edge!',
      zh: '方向细节陷阱！国内被远光灯晃眼看右边线；新加坡靠左行驶，被晃眼必须看【左侧路缘（Left side / Left kerb）】，看右边就直视对向远光灯了！',
    },
    btdReference: 'BTD Chapter: Night Driving — Dazzled by Oncoming Headlights',
    difficulty: 2,
    tags: ['dazzle', 'look-left-kerb', 'night-driving', 'cn-trap'],
  },
  {
    id: 'DDH-033',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'During a torrential night rainstorm or dense haze, why should you use dipped (low-beam) headlights rather than high-beam headlights?',
      zh: '在夜间特大暴雨或浓重烟霾（Haze）天气行车时，为什么必须使用近光灯而绝不能开远光灯？',
    },
    options: [
      {
        en: 'High-beam bulbs crack when raindrops hit the headlamp lens.',
        zh: '雨水打在大灯玻璃上会让远光灯泡爆裂。',
      },
      {
        en: 'High beams shine upwards into raindrops and haze particles, reflecting a blinding white sheet of glare straight back into your own eyes!',
        zh: '远光灯平射向上照亮密集雨滴与烟雾颗粒，会产生剧烈的漫反射形成“白茫茫一片光幕”直接晃瞎你自己的眼睛！',
      },
      {
        en: 'High beams attract lightning strikes.',
        zh: '远光灯容易招引雷击。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In heavy rain, fog, or haze, high beams scatter off airborne droplets and reduce forward visibility to a glaring white wall; dipped headlights angle downward onto the road surface cleanly.',
      zh: '暴雨、薄雾或烟霾天开远光灯会产生强烈的丁达尔背向散射，眼前白茫茫一片反而什么都看不见；必须使用向下照射路面的近光灯！',
    },
    btdReference: 'BTD Chapter: Driving in Heavy Rain & Poor Visibility',
    difficulty: 2,
    tags: ['heavy-rain', 'haze', 'dipped-headlights'],
  },
  {
    id: 'DDH-034',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'What is the golden speed rule when driving at night (“not over-driving your headlights”)?',
      zh: '夜间行车控制车速的黄金安全准则（“切勿超出大灯视距驾驶”）是什么？',
    },
    options: [
      {
        en: 'Always drive at a speed that enables you to stop well within the distance you can see to be completely clear in your headlight beam!',
        zh: '车速必须确保你的“总停车距离”始终小于前大灯所能清晰照亮的可见安全距离（能在灯光照亮范围内稳稳刹停）！',
      },
      {
        en: 'Always match the daytime posted speed limit regardless of darkness.',
        zh: '无论多黑都必须开足白天的最高限速。',
      },
      {
        en: 'Follow 10 metres behind a fast car and let their headlights guide you.',
        zh: '紧贴前车 10 米利用前车灯光探路飞驰。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Dipped headlights illuminate only ~45–60 metres ahead. If your total stopping distance exceeds your lit sight distance, an unlit fallen branch, dark-clad pedestrian, or stalled vehicle will be impossible to avoid in time!',
      zh: '近光灯有效照明距离通常仅几十米。如果夜间车速过快导致总停车距离大于灯光可视距离（俗称“盲开超视距”），一旦照出深色衣服行人或掉落物已根本刹不住！',
    },
    btdReference: 'BTD Chapter: Night Driving — Speed & Headlight Range',
    difficulty: 2,
    tags: ['night-driving', 'headlight-range', 'stopping-distance'],
  },
  {
    id: 'DDH-035',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'At night, a SUV following behind you has dazzling headlights shining brightly into your eyes via your interior rear-view mirror. What is the safest thing to do?',
      zh: '夜间行车时，后方紧跟的一辆高底盘 SUV 车灯通过车内中央后视镜反射刺痛你的眼睛。最安全合理的处理方式是什么？',
    },
    options: [
      {
        en: 'Slam your brakes sharply to force the SUV to back off.',
        zh: '猛踩一脚急刹逼迫后车离远点。',
      },
      {
        en: 'Twist your interior mirror sideways toward the roof so you have no rear view at all.',
        zh: '把车内后视镜掰向车顶彻底放弃观察后方。',
      },
      {
        en: 'Flip the anti-dazzle tab (or auto-dimming mode) on your interior rear-view mirror, maintain calm speed, and let the vehicle overtake safely if appropriate.',
        zh: '拨动车内后视镜下方的防眩目拨片（或启用自动防眩目），保持平稳驾驶，必要时在安全处靠左让其先行超越。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Using the interior mirror’s anti-dazzle night setting cuts glare immediately while preserving rear awareness; never brake-check or engage in conflict.',
      zh: '拨下车内后视镜底部的光学防眩目小拨片，既能瞬间消除刺眼眩光又能继续看清后车轮廓；切勿斗气点刹！',
    },
    btdReference: 'BTD Chapter: Night Driving — Rear Mirror Glare',
    difficulty: 1,
    tags: ['anti-dazzle-mirror', 'night-driving'],
  },
  {
    id: 'DDH-036',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'During a late-night drive, you start yawning repeatedly, your eyelids feel heavy, and your car drifts slightly toward the lane line. What should you do?',
      zh: '深夜驾车途中你开始频繁打哈欠、眼皮发沉，且车身轻微偏离车道线。此时唯一真正有效的安全措施是什么？',
    },
    options: [
      {
        en: 'Turn the air-conditioner to maximum cold and blast loud rock music to push through the final 20 km.',
        zh: '把冷气调到最冰、音响开到最大声硬撑开完最后 20 公里。',
      },
      {
        en: 'Leave the road/expressway at the next safe exit or car park immediately to rest/nap (or hand over to a well-rested licensed driver) — NEVER stop on an expressway road shoulder to sleep!',
        zh: '立即从最近出口驶离并进入安全停车场停车休息小睡（或换精力充沛的持证同伴驾驶）——严禁停在快速公路路肩上睡觉！',
      },
      {
        en: 'Drive faster so you reach home before falling asleep.',
        zh: '赶紧踩油门开快点，赶在睡着前到家。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Cold air, open windows, or loud music CANNOT prevent involuntary “microsleeps” (lasting 2–5 seconds = 100+ metres blind at 80 km/h!). Exit safely to a proper car park to rest — never park on an expressway shoulder to sleep.',
      zh: '双重考点：第一，吹冷风、开窗、听嗨歌都防不住瞬间断片的“微睡眠（Microsleep）”，必须停车休息；第二，严禁停在快速公路路肩睡觉，必须下出口进正规停车场！',
    },
    btdReference: 'BTD Chapter: Driver Fatigue & Drowsiness',
    difficulty: 2,
    tags: ['fatigue', 'microsleep', 'road-shoulder'],
  },
  {
    id: 'DDH-037',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You catch a flu and take cold/antihistamine tablets whose label warns “May cause drowsiness”. Are you fit to drive if you feel fine right after swallowing them?',
      zh: '你患了感冒，服用了包装上印有“可能引起嗜睡（May cause drowsiness）”的感冒药或抗过敏药。刚吃完药感觉还不困，可以开车出门吗？',
    },
    options: [
      {
        en: 'No — do NOT drive! Drowsiness-inducing medication impairs alertness, judgement, and reaction time mid-journey much like alcohol.',
        zh: '不可以开车！此类药物在旅途中药效发作时会严重迟钝反应速度与判断力（危害堪比酒驾），服药期间应改乘公共交通或打车！',
      },
      {
        en: 'Yes, if you drink a cup of sweet tea alongside the pills.',
        zh: '可以，配一杯甜茶喝就能抵消药效。',
      },
      {
        en: 'Yes, prescription and pharmacy medicines are exempt from impaired-driving laws.',
        zh: '可以，吃药犯困不受安全驾驶法规约束。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Driving while impaired by medication/drugs is both dangerous and punishable. Medication drowsiness sets in gradually while you are already on the road — never drive after taking sedating medicine.',
      zh: '感冒药、止咳水、抗组胺过敏药在服下 20–40 分钟后才迎来嗜睡高峰，正开车上高速时突然困倦极易引发重特大事故，BTT 明确规定服此类药物绝不可驾车！',
    },
    btdReference: 'BTD Chapter: Fitness to Drive — Medication & Illness',
    difficulty: 1,
    tags: ['medication', 'drowsiness', 'fitness-to-drive'],
  },
  {
    id: 'DDH-038',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Approaching a central pedestrian refuge island (pinch point) on a single-lane road, you catch up to a cyclist ahead. Between the cyclist and the concrete island kerb on your right, only about 0.8 metres of lateral space remains. What must you do?',
      zh: '在单车道道路接近一处中央行人安全岛（道路收窄瓶颈处）时，你追上了前方骑行的脚踏车。此时脚踏车与右侧水泥安全岛路缘之间仅剩约 0.8 米横向宽度。你必须怎么做？',
    },
    options: [
      {
        en: 'Squeeze through the 0.8-metre gap briskly before the cyclist reaches the island.',
        zh: '趁脚踏车还没到安全岛正中，加速从 0.8 米窄缝硬挤过去。',
      },
      {
        en: 'Sound your horn briefly so the cyclist rides onto the left footpath.',
        zh: '轻按喇叭示意脚踏车骑士骑上左侧人行道给你让路。',
      },
      {
        en: 'Ease off and follow patiently behind the cyclist without sounding your horn until past the pinch point, overtaking only where you can provide at least 1.5 metres of lateral passing clearance.',
        zh: '收油减速、不按喇叭，耐心地跟在脚踏车后方通过收窄瓶颈，直到驶过安全岛、路面宽度足以留出至少 1.5 米横向安全间距时再超车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Central refuge islands and Silver Zone pinch points deliberately narrow the lane so cars cannot safely overtake cyclists there. Because Singapore requires at least 1.5 metres of lateral clearance when passing a cyclist, you must hold back behind the cyclist until the lane widens.',
      zh: '中央安全岛与乐龄安全区收窄点无法满足新加坡超越脚踏车至少 1.5 米横向安全间距的硬性要求！遇到此类窄口必须耐心减速跟在骑行者后方（严禁鸣笛催促或贴身硬挤），驶过瓶颈恢复宽阔路面后再安全超车。',
    },
    btdReference: 'BTD Chapter: Sharing Roads with Cyclists (1.5m Clearance)',
    difficulty: 2,
    tags: ['cyclists', '1.5m-clearance', 'exact-number'],
  },
  {
    id: 'DDH-039',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Why must you anticipate that a cyclist riding near the left kerb might suddenly wobble or swerve slightly toward the centre of your lane?',
      zh: '为什么跟在靠左路缘骑行的脚踏车后方时，必须时刻预判骑行者可能突然向车道中间偏摆半米到一米？',
    },
    options: [
      {
        en: 'Bicycle handlebars lock up every 100 metres.',
        zh: '脚踏车车把每骑 100 米就会锁死一次。',
      },
      {
        en: 'Roadside metal drain gratings, potholes, fallen branches, puddles, gusts of wind, or a parked car’s door opening can force a cyclist to swerve right abruptly!',
        zh: '路边排水铁篦子缝隙、坑洼、枯枝落石、横风，或路边停放车辆突然推开车门，都会迫使窄胎脚踏车瞬间向右闪避！',
      },
      {
        en: 'Cyclists are required to ride down the white centre line.',
        zh: '法规要求脚踏车骑在马路中心白线上。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Slim road-bike tyres get trapped easily in kerbside drain grates or broken tarmac, forcing cyclists to steer out around hazards. That is precisely why the 1.5-metre passing buffer is essential!',
      zh: '新加坡路边沿线每隔几米就有雨水井盖与铁栅栏排水沟，细胎公路车一旦卡进去就会摔飞，骑行者绕行井盖或防路边开门时必然向右借道，这就是留足 1.5 米缓冲带的原因！',
    },
    btdReference: 'BTD Chapter: Cyclist Hazards — Drain Gratings & Swerving',
    difficulty: 2,
    tags: ['cyclists', 'hazard-anticipation'],
  },
  {
    id: 'DDH-040',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'After parallel-parking along the left side of a street, you (sitting on the right driver’s seat) are about to open your right-side door onto the live traffic side. What must you do first?',
      zh: '沿街靠左侧侧方停好车后，坐在右侧驾驶座的你准备推开右车门下车（右侧正紧邻机动车道）。拉门把手前必须先做什么？',
    },
    options: [
      {
        en: 'Check your right wing mirror AND turn your head over your right shoulder (ideally reaching across with your LEFT hand — the “Dutch Reach”) to ensure no cyclist, motorcyclist, or car is approaching!',
        zh: '先看右外后视镜并扭头向后查看右侧盲区（推荐用左手去拉右侧门把手的“荷式开门法”强制身体微转），确认无脚踏车、电单车或汽车驶近再缓推车门！',
      },
      {
        en: 'Fling the door wide open quickly so approaching traffic sees the door reflector.',
        zh: '动作越快越好一把推到最大，让后车看清车门反光条。',
      },
      {
        en: 'Check only the front windscreen.',
        zh: '只看一眼前挡风玻璃即可开门。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Opening a car door into the path of an oncoming cyclist or motorcyclist (“dooring”) causes severe injuries and is an offence! In RHD Singapore, kerbside parking puts the driver’s door directly on the traffic side!',
      zh: '右舵车下车防“开门杀”重点！国内靠右停车时左驾车门对着车流；新加坡靠左路边停车时，恰恰是你的右侧主驾车门直接对着飞驰的电单车和脚踏车！开门前必看右镜 + 回头看右后！',
    },
    cnDriverTrap: {
      en: 'RHD “开门杀” reminder: parked on the left kerb in Singapore, the DRIVER’s RIGHT door opens into traffic, while passengers’ LEFT doors open onto the pavement!',
      zh: '右舵防“开门杀”：在新加坡靠左路边停车，主驾【右车门】正对车流（极易撞飞电单车/单车），副驾和后排从【左车门】上人行道才最安全！',
    },
    btdReference: 'BTD Chapter: Opening Vehicle Doors Safely',
    difficulty: 2,
    tags: ['dooring', 'cyclists', 'motorcyclists', 'rhd-adaptation', 'cn-trap'],
  },
  {
    id: 'DDH-041',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You intend to turn LEFT into a side street 25 metres ahead, and there is a cyclist riding straight ahead near the left kerb just ahead of you. What MUST you do?',
      zh: '你准备在前方仅 25 米处的支路路口“左转”，而左前方路缘旁正好有一名脚踏车骑士正在直行。你必须怎么做？',
    },
    options: [
      {
        en: 'Accelerate hard to overtake the cyclist and whip left across their front wheel before the corner.',
        zh: '猛踩油门在路口前抢超脚踏车，然后一把向左切过他的前轮拐进支路。',
      },
      {
        en: 'Drive side by side with the cyclist and squeeze left gradually.',
        zh: '与脚踏车并排行驶，慢慢往左边挤迫使他刹停。',
      },
      {
        en: 'Do NOT overtake the cyclist right before turning left! Stay safely behind the cyclist at their pace, signal left, and make your left turn only AFTER the cyclist has safely cleared the junction!',
        zh: '绝不在临近左转前抢超脚踏车！应减速跟在骑行者后方保持安全距离、打左转向灯，等骑行者安全直行通过路口之后你再左转！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Overtaking a cyclist and immediately turning left across their path (“left-hook collision”) is one of the most common urban cycling crashes because cyclists travel faster than drivers think (~25–35 km/h)!',
      zh: '城市最高发涉骑行事故（俗称 Left-Hook 左钩拳碰撞）！公路车时速可达 30 km/h，超到一半猛向左拐会把直行骑士直接别翻卷入后轮，离路口很近时务必跟在后面等他先过！',
    },
    btdReference: 'BTD Chapter: Turning Left Near Cyclists',
    difficulty: 2,
    tags: ['cyclists', 'left-hook', 'turning-left'],
  },
  {
    id: 'DDH-042',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Why must car drivers look TWICE specifically for approaching motorcyclists before emerging from a side road or turning right across oncoming lanes?',
      zh: '在从支路驶出或横跨对向车道右转之前，为什么汽车驾驶员必须专门多看第二眼来确认是否有电单车（摩托车）驶近？',
    },
    options: [
      {
        en: 'Motorcycles are banned from turning on headlights during daytime.',
        zh: '电单车白天被禁止开启车头大灯。',
      },
      {
        en: 'A motorcycle’s narrow front silhouette is easily hidden behind your windscreen A-pillar or larger cars, and its small size makes drivers underestimate how fast it is closing in!',
        zh: '电单车正面轮廓极窄，极易刚好被你汽车的挡风玻璃 A 柱或大车挡住，且人眼视觉错觉常把体积小的物体误判为“离得远、开得慢”！',
      },
      {
        en: 'Motorcycles are legally allowed only in the extreme right lane.',
        zh: '因为电单车只能在最右侧车道行驶。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Optical size-speed illusion + A-pillar blind zone: a fast-approaching motorcycle easily hides behind a car’s thick front pillar. Move your head slightly side-to-side around the A-pillar and look twice at every junction!',
      zh: '新加坡每天都有大量新马通勤电单车！电单车体窄速快，汽车粗壮的挡风玻璃 A 柱刚好能彻底挡住一辆疾驰而来的摩托；路口观察时头稍微晃动一下错开 A 柱死角能救人一命！',
    },
    btdReference: 'BTD Chapter: Looking Out for Motorcyclists at Junctions',
    difficulty: 2,
    tags: ['motorcyclists', 'a-pillar', 'junctions'],
  },
  {
    id: 'DDH-043',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You are driving behind a motorcyclist in wet weather along a street with metal manhole covers, steel roadworks plates, and thick painted arrows. Why should you leave an EXTRA-large following gap?',
      zh: '雨天在铺有金属井盖、施工钢板及厚漆标线的街道跟在一辆电单车后面行驶时，为什么要特意拉大到比平时更宽的跟车距离？',
    },
    options: [
      {
        en: 'Wet metal plates and painted markings are ice-slick for two-wheeled motorcycles — if the rider slips or brakes cautiously, an extra buffer ensures you can stop well short of a fallen rider!',
        zh: '湿滑的金属钢板、井盖和标线对两轮电单车而言滑如冰面——一旦骑士压上打滑摔车或提前减速绕行，超大安全车距才能确保你绝不二次碾压倒地骑士！',
      },
      {
        en: 'Motorcycles splash more water upwards than container trucks.',
        zh: '电单车溅起的水花比集装箱大卡车更高。',
      },
      {
        en: 'Motorcycle tyres magnetise to steel roadworks plates.',
        zh: '电单车轮胎会被施工钢板磁化吸住。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A car has four tyres for stability over slick manhole covers; a two-wheeled motorcycle can lose traction instantly on wet steel or paint. Giving riders extra following distance protects their lives if they wobble or fall.',
      zh: '四轮汽车碾过湿井盖或施工钢板毫无感觉，但两轮电单车在湿钢板上极易瞬间侧滑摔倒！雨天跟在电单车后面多留两秒余量，是新加坡合格司机的顶级修养与保命底线。',
    },
    btdReference: 'BTD Chapter: Wet Hazards for Motorcyclists',
    difficulty: 2,
    tags: ['motorcyclists', 'wet-road', 'following-distance'],
  },
  {
    id: 'DDH-044',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Along an urban road, a public bus stopped inside a left-side bus bay switches on its right turn indicator to pull back out into the traffic lane (especially at bus bays marked with the red-and-yellow “Give Way to Buses” box). What should you do?',
      zh: '在城市道路上，停靠在左侧港湾式巴士站（特别是画有“Give Way to Buses 让路给巴士”标线的站湾）内的一辆公共巴士打起右转向灯准备驶出。左道后方接近的你应当怎么做？',
    },
    options: [
      {
        en: 'Accelerate hard and honk so the bus stays trapped inside the bay.',
        zh: '猛踩油门并按喇叭把巴士顶回站湾里不让它出来。',
      },
      {
        en: 'Swerve blindly into the right lane without checking mirrors.',
        zh: '不看后视镜猛向右打方向盘闪避。',
      },
      {
        en: 'Slow down smoothly (when at a safe braking distance) and give way so the public bus can merge safely back into the traffic lane!',
        zh: '在安全制动距离内主动平顺减速让行，让满载乘客的公共巴士安全顺畅地汇回行车道！（在强制让巴士区不让行更属违法扣分！）',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Singapore prioritises public transport: always slow down and give way when safe to buses signalling right from bus bays — and at Mandatory Give Way to Buses bays, failing to yield behind the give-way line is a traffic offence!',
      zh: '新加坡设有大量“Mandatory Give Way to Buses（强制让路给巴士）”站湾，看到巴士站内巴士打右灯准备出站且你处于可控减速距离时，必须减速停在让路线后让巴士先出！',
    },
    btdReference: 'BTD Chapter: Giving Way to Public Buses',
    difficulty: 2,
    tags: ['public-bus', 'give-way-to-buses', 'bus-bay'],
  },
  {
    id: 'DDH-045',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'As you pass slowly alongside a stationary school bus or public bus that has just let passengers off at a bus stop, what classic hidden danger must you watch for?',
      zh: '当你减速缓缓经过一辆刚在站点下完客、仍停在路边的校车或公共巴士旁时，必须高度警惕哪种经典的“鬼探头”隐患？',
    },
    options: [
      {
        en: 'The bus reversing at 40 km/h.',
        zh: '巴士突然以 40 km/h 高速倒车。',
      },
      {
        en: 'Schoolchildren or alighting passengers stepping or running impulsively across the road from directly in FRONT of the stationary bus where your view is screened!',
        zh: '刚下车的学童或乘客从停靠巴士的车头正前方盲区突然小跑横穿马路冲进你的车道！',
      },
      {
        en: 'Bus tyres exploding spontaneously when parked.',
        zh: '巴士停着的时候轮胎自爆。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A tall bus completely screens anyone crossing in front of its nose! Scan beneath the front bumper of the bus for shadows/feet, cover the brake pedal, and pass slowly with wide lateral clearance.',
      zh: '经典的公交站“鬼探头”！高大的巴士或校车车头完全挡住了刚下车急着奔向马路对面的小孩与行人；经过停靠巴士旁时必须减速、右脚备刹，并可扫视巴士车底缝隙观察是否有脚步移动！',
    },
    btdReference: 'BTD Chapter: Passing Stationary Buses & Schoolchildren',
    difficulty: 1,
    tags: ['stationary-bus', 'screened-pedestrian', 'children'],
  },
  {
    id: 'DDH-046',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You are driving behind a large container truck or box lorry and cannot see either of the lorry’s side-view mirrors from your driver’s seat. What does this tell you?',
      zh: '你跟在一辆大型集装箱卡车或厢式货车正后方行驶，从你的驾驶座完全看不到货车左右两侧的外后视镜。这说明了什么？',
    },
    options: [
      {
        en: 'You are sitting completely inside the lorry’s rear blind spot — the lorry driver CANNOT see your car at all! Drop back immediately to a safe distance.',
        zh: '你正完全处于大货车的车尾盲区死角内 —— 货车司机在镜子里根本看不见你的存在！必须立即松油拉大跟车距离！',
      },
      {
        en: 'You are in the optimal slipstream fuel-saving pocket.',
        zh: '你正处于最省油的尾流负压区，应该继续贴着开。',
      },
      {
        en: 'The lorry is narrower than your car.',
        zh: '说明这辆大货车比你的小轿车还要窄。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Golden rule around heavy vehicles: “If you can’t see their mirrors, they can’t see you!” Moreover, tailgating a box lorry blinds YOU to traffic lights, lane closures, and obstacles ahead.',
      zh: '大车盲区保命金句：“你看不见大车的后视镜，大车司机就看不见你！” 同时贴得太近还会彻底挡死你自己看前方红绿灯和路牌的视线，务必拉开距离！',
    },
    btdReference: 'BTD Chapter: Heavy Vehicle Blind Spots',
    difficulty: 1,
    tags: ['heavy-vehicle', 'blind-spot', 'mirrors'],
  },
  {
    id: 'DDH-047',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Why must you leave extra stopping distance behind a heavily laden lorry or cement mixer stopped ahead of you on an uphill slope at traffic lights?',
      zh: '在上坡路段的红绿灯前排队跟停在满载重型罗厘（货车）或水泥罐车后方时，为什么要比平路多留出更大一段车头间距？',
    },
    options: [
      {
        en: 'Heavy trucks emit cold air from their exhaust pipes uphill.',
        zh: '重卡上坡时排气管会喷出冷气。',
      },
      {
        en: 'Uphill road markings move backwards.',
        zh: '上坡路面的标线会向后移动。',
      },
      {
        en: 'When the light turns green, a heavy manual vehicle may roll backwards slightly before its clutch engages power to climb!',
        zh: '绿灯亮起坡道起步瞬间，沉重的手动挡大货车在松手刹找离合半联动时很可能会向后溜车一小段！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Heavy vehicles starting on an incline can roll back half a metre to a metre before pulling away; stopping right under their tailboard guarantees a crushed bonnet.',
      zh: '坡道跟停大货车切忌贴近！重载货车坡起时极易后溜半米到一米，留足充足缓冲距离才能避免车头被大车防撞梁顶瘪。',
    },
    btdReference: 'BTD Chapter: Stopping Behind Heavy Vehicles on Slopes',
    difficulty: 1,
    tags: ['uphill-stop', 'heavy-vehicle', 'rollback'],
  },
  {
    id: 'DDH-048',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'At a tight urban junction, a long 40-foot trailer ahead signals RIGHT to turn right, yet initially steers slightly toward the LEFT lane. How should you react?',
      zh: '在狭窄的城市路口，前方一辆 40 英尺加长货柜车打着“右转向灯”准备右转，起步时车头却先往左侧车道微借了一点空间。你应当如何应对？',
    },
    options: [
      {
        en: 'Squeeze briskly past on its right side since a gap opened up on the right.',
        zh: '趁它往左借道腾出了右边空隙，赶紧一脚油门从它右侧钻过去。',
      },
      {
        en: 'Stay well behind its rear bumper and wait patiently — long vehicles swing out opposite first to accommodate rear trailer off-tracking, and will sweep back across to turn right!',
        zh: '老老实实停在它车尾后方安全距离耐心等待——加长挂车右转前常需先向左外摆借幅，随即就会大幅向右横扫转弯，钻入右侧必遭夹击！',
      },
      {
        en: 'Overtake on the left footpath.',
        zh: '借左侧人行道超过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Whether turning left or turning right, long articulated vehicles require a wide swept path and often swing slightly opposite before turning. Never squeeze alongside either flank of a turning long vehicle!',
      zh: '无论加长车左转还是右转，由于恐怖的“内轮差”与车尾扫掠弧度，永远记住一句话：在大车转弯时绝不与它并排抢任何一侧空隙，退在车尾后面等它转完最安全！',
    },
    btdReference: 'BTD Chapter: Long Vehicles Turning — Wide Swing',
    difficulty: 2,
    tags: ['long-vehicle', 'wide-swing', 'blind-spot'],
  },
  {
    id: 'DDH-049',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'On a busy dual carriageway, you wish to overtake a long articulated container truck in the left lane, while traffic ahead in the left lane is congested just in front of the truck. When should you begin overtaking?',
      zh: '在繁忙的双程干道上，你想借右道超越左道的一辆加长集装箱货柜车，但发现货柜车正前方的左道车流也很密集、几乎没有并回空档。此时你应该什么时候开始超车？',
    },
    options: [
      {
        en: 'Hold back behind the truck until you see a clear, safe gap ahead of it (or until your overtaking lane runs freely clear past it) so you do NOT get trapped driving continuously inside its side blind spot!',
        zh: '先跟在货柜车后方等待，直到确认超过它之后前方有充足安全空间（不至于被迫长时间并排夹在大车侧面盲区里）再果断一次性完成超车！',
      },
      {
        en: 'Pull alongside the middle of the trailer wheels and cruise next to them for two kilometres.',
        zh: '先开到货柜车腰部大轮胎旁边，并排伴行两公里慢慢等机会。',
      },
      {
        en: 'Drive half a metre in front of the truck’s cab and slam the brakes.',
        zh: '强行贴着货柜车车头半米硬塞进去再踩刹车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Never linger alongside the long flank of a heavy truck (its side blind spot and tyre-blowout zone!), and never cut sharply right across a heavy truck’s front bumper because heavy loads require much longer braking distances.',
      zh: '超大型货柜车两大忌讳：①忌并排伴行滞留在它侧面盲区与爆胎杀伤区；②忌刚超半个身位就贴着它车头急切（满载重卡刹不住车）！必须留够空间干净利落一次超过。',
    },
    btdReference: 'BTD Chapter: Overtaking Long Heavy Vehicles Safely',
    difficulty: 2,
    tags: ['long-vehicle', 'overtaking', 'side-blind-spot'],
  },
  {
    id: 'DDH-050',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'As you approach an unsignalised Zebra Crossing marked by black-and-white stripes and flashing yellow Belisha beacons, you see a pedestrian standing on the kerb facing the crossing waiting to step across. What must you do?',
      zh: '当你接近一条没有红绿灯、设有一对闪烁黄球灯柱（Belisha Beacons）的斑马线行人过道（Zebra Crossing）时，看到有行人站在路边正准备迈步过街。你必须怎么做？',
    },
    options: [
      {
        en: 'Keep going because pedestrians only get priority AFTER they reach the middle of the road.',
        zh: '继续开过去，因为行人只有走到马路正中间才享有优先权。',
      },
      {
        en: 'Flash your high beams to tell the pedestrian to wait for cars.',
        zh: '闪远光灯示意行人站在路边等车先走完。',
      },
      {
        en: 'Ease off early on approach, slow down, and STOP behind the stop/give-way line so the pedestrian can cross safely!',
        zh: '接近斑马线时提前收油减速，稳稳停在停止/让路线后方礼让行人安全过马路！（不礼让斑马线行人直接扣 6 分！）',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore, unsignalised Zebra Crossings (with yellow Belisha beacons) command strict driver respect: slow down whenever approaching one and stop behind the line for waiting/crossing pedestrians (failing to yield = 6 demerit points!).',
      zh: '新加坡斑马线铁律：看到两侧闪着黄色圆球灯（Belisha beacon）的无红绿灯斑马线，无论路人刚站在路缘想过还是已踏上斑马线，都必须提前减速停在线后礼让！不让行扣 6 分！',
    },
    btdReference: 'BTD Chapter: Zebra Crossings & Belisha Beacons',
    visualId: 'scenario-zebra-belisha-beacon',
    difficulty: 1,
    tags: ['zebra-crossing', 'belisha-beacon', '6-points', 'pedestrian-priority'],
  },
  {
    id: 'DDH-051',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'A wide Zebra Crossing across a dual carriageway is split in the middle by a raised central pedestrian refuge island. What must you watch out for when approaching?',
      zh: '某双程干道上的宽阔斑马线中间由一座凸起的中央行人安全岛（Refuge Island）分隔成左右两段。接近该斑马线时你必须注意什么？',
    },
    options: [
      {
        en: 'Pedestrians standing on the central island never cross the second half.',
        zh: '站在中央安全岛上的行人不会继续过下半段马路。',
      },
      {
        en: 'Watch BOTH your left kerb AND the central refuge island on your right — pedestrians who just finished crossing the opposite carriageway often walk straight off the island onto your half!',
        zh: '同时盯紧“左侧路缘”和“右侧中央安全岛”两端 —— 刚跨过对向马路走上中央岛的行人，随时会紧接着迈步踏上你这一侧的斑马线！',
      },
      {
        en: 'Central islands disable zebra crossing priority.',
        zh: '有了中央安全岛后斑马线就不再需要让行人了。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Remember LHT geometry! On a divided road in Singapore, the central island is on your RIGHT — pedestrians crossing from the far side step off that island directly in front of your right-hand lane!',
      zh: '靠左通行几何细节！双幅路中央安全岛在你的右手边，从对向走过来的行人踏下中央岛的第一步就进了你的快车道，接近时左右两端都必须扫视确认！',
    },
    btdReference: 'BTD Chapter: Zebra Crossings with Central Islands',
    visualId: 'scenario-zebra-belisha-beacon',
    difficulty: 2,
    tags: ['zebra-crossing', 'refuge-island', 'pedestrian-safety'],
  },
  {
    id: 'DDH-052',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'While you are stopped at a pedestrian crossing, an elderly pedestrian with a walking frame is taking a long time to finish crossing. Which driver action is strictly prohibited?',
      zh: '你在人行横道前停车礼让时，一位推着助行架的年长老人走得很慢。此时下列哪种驾驶员行为是被严格禁止的？',
    },
    options: [
      {
        en: 'Revving your engine impatiently, creeping the car forward towards them, or sounding the horn to hurry them.',
        zh: '不耐烦地轰空油门、一点点往前顶车逼迫，或按喇叭催促老人快走。',
      },
      {
        en: 'Keeping your foot firmly on the brake (or handbrake applied) until they reach the kerb safely.',
        zh: '稳稳踩住刹车（或拉好手刹）耐心等老人完全走上路缘安全地带。',
      },
      {
        en: 'Checking your mirrors before moving off once the crossing is completely clear.',
        zh: '等横道完全清空后，先看一眼后视镜防电单车再平稳起步。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Never harass, rev at, edge toward, or honk at pedestrians on a crossing — startling frail seniors can cause dangerous falls right on the roadway!',
      zh: 'BTD 明令禁止在斑马线前轰油门、往前寸顶或按喇叭催促行人！惊吓行动不便的老人极易导致老人慌乱跌倒骨折，必须完全停稳等到老人彻底上岸！',
    },
    btdReference: 'BTD Chapter: Courtesy Toward Pedestrians & Seniors',
    difficulty: 1,
    tags: ['elderly-pedestrians', 'no-horning', 'zebra-crossing'],
  },
  {
    id: 'DDH-053',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You notice a pedestrian waiting at or crossing the road carrying a white cane (or led by a guide dog in harness). What must you understand and NOT do?',
      zh: '你看到路边有一位手持白色手杖（White Cane）（或由穿戴导盲鞍的导盲犬引导）的行人正在或准备过马路。你应当明白什么，且绝对不能做什么？',
    },
    options: [
      {
        en: 'Wave your hand vigorously from inside the windscreen so they see you giving way.',
        zh: '隔着挡风玻璃在车里用力挥手示意让他先走。',
      },
      {
        en: 'Sound two loud blasts of your horn to let them know you have stopped.',
        zh: '按两声响亮的喇叭告诉他你已经停下来了。',
      },
      {
        en: 'Recognise the pedestrian is blind/visually impaired: stop completely to give full priority, NEVER wave hand signals (which they cannot see), and NEVER sound your horn or rev your engine (which startles them and confuses guide dogs)!',
        zh: '识别出这是视障/盲人行人：提前完全停稳让行，既不要做挥手手势（对方看不见），更严禁按喇叭或轰油门（会严重惊吓视障者并干扰导盲犬判断）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT vulnerable-pedestrian question! A white cane identifies a visually impaired pedestrian who relies on quiet acoustic cues; horning or revving disorients them, and hand waves are invisible to them.',
      zh: 'BTT 温情高频必考题！手持白色盲杖代表视障人士，他们靠听觉辨别安全——按喇叭或轰油门会令他们惊慌失措，挥手示意他们也看不见；唯一正确做法是安静稳稳停住耐心等待！',
    },
    btdReference: 'BTD Chapter: Blind & Visually Impaired Pedestrians (White Cane)',
    difficulty: 1,
    tags: ['blind-pedestrian', 'white-cane', 'no-horning'],
  },
  {
    id: 'DDH-054',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Driving down a narrow residential street lined continuously with parked cars and vans on the left, what specific hazard must you actively scan for?',
      zh: '沿着左侧连续停满私家车与货车的狭窄住宅区街道行驶时，你必须重点扫视提防什么突发危险？',
    },
    options: [
      {
        en: 'ERP gantries hidden between parked cars.',
        zh: '藏在停放车辆之间的 ERP 龙门架。',
      },
      {
        en: 'Young children (whose heads are lower than car roofs) darting suddenly out from between parked vehicles, or car doors opening / cars pulling out!',
        zh: '身高比车顶还矮的幼童突然从两辆停放车的缝隙间冲出马路，以及停放车突然推开车门或起步驶出！',
      },
      {
        en: 'Speed limits automatically rising to 80 km/h.',
        zh: '限速自动提高至 80 km/h。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Small children are completely screened behind parked sedans and SUVs until they step into your path. Drive slowly, keep ~1m door-width buffer from parked cars if safe, and scan beneath/between bumpers for feet!',
      zh: '幼童身高矮于停放的轿车与 SUV，在跑出车缝前完全处于视线盲区；经过路边排满停车的街区必须主动降速、与停放车列留出约一扇车门宽的横向余量，右脚随时备刹！',
    },
    btdReference: 'BTD Chapter: Children & Parked Vehicles',
    difficulty: 1,
    tags: ['children', 'parked-cars', 'residential-streets'],
  },
  {
    id: 'DDH-055',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'While driving through a housing estate, a soccer ball bounces out from between two parked vans onto the road right ahead of you. What must you do immediately?',
      zh: '在组屋住宅区街道行驶时，一个足球突然从路边两辆停放的货车缝隙间滚到你正前方的马路上。你第一时间必须怎么做？',
    },
    options: [
      {
        en: 'Check mirrors and brake immediately to slow/stop — expect a child to come running straight out onto the road chasing the ball without looking at traffic!',
        zh: '立即观察并果断踩刹车减速/停车 —— 滚动的皮球后面极大概率紧跟着一个只顾追球、完全不看车而猛冲出来的孩子！',
      },
      {
        en: 'Swerve sharply into the opposing right lane without slowing down to dodge the rubber ball.',
        zh: '不减速直接猛打方向冲入对向右侧车道躲避皮球。',
      },
      {
        en: 'Accelerate past before anyone comes to pick up the ball.',
        zh: '赶在有人出来捡球前猛踩油门抢冲过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Textbook hazard-perception cue worldwide and in BTT: a ball rolling onto the street is almost always followed moments later by an impulsive child!',
      zh: '世界通用防御驾驶经典预判：路边滚出一个球 = 下一秒必有一个低头追球冲出来的小孩！切不可加速抢过，必须立即制动备停！',
    },
    btdReference: 'BTD Chapter: Anticipating Child Behaviour',
    difficulty: 1,
    tags: ['children', 'rolling-ball', 'hazard-perception'],
  },
  {
    id: 'DDH-056',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Why do elderly pedestrians frequently misjudge approaching traffic even when looking straight toward your car before crossing?',
      zh: '为什么年长行人在过马路前明明已经扭头朝你的车看了一眼，却仍经常误判车距而慢悠悠迈入马路？',
    },
    options: [
      {
        en: 'Elderly pedestrians wear reflective shoes.',
        zh: '年长行人穿着反光鞋。',
      },
      {
        en: 'Traffic rules give seniors immunity on expressways.',
        zh: '法规赋予老人在快速公路行走豁免权。',
      },
      {
        en: 'Age-related declines in visual depth perception, hearing (especially with quiet EVs/hybrids), and walking pace make approaching vehicles reach them faster than they expect!',
        zh: '随着年龄增长，长者的动态距离感、听力（尤其面对安静的新能源/混动车）及迈步速度均下降，导致来车实际抵达时间远快于他们的心理预期！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Never assume “that uncle/auntie looked at me so they will definitely wait on the kerb”! Slow down early around markets, HDB void decks, and Silver Zones.',
      zh: 'BTD 特别提醒：千万别以为“大爷大妈已经看到我的车了，肯定不会下马路”！长者测速能力减弱且腿脚慢，经过巴刹（菜场）、组屋楼下与乐龄安全区务必提前松油备刹！',
    },
    btdReference: 'BTD Chapter: Elderly Pedestrians',
    visualId: 'sign-silver-zone',
    difficulty: 2,
    tags: ['elderly-pedestrians', 'silver-zone', 'hazard-perception'],
  },
  {
    id: 'DDH-057',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'You are first in line stopped behind the stop line at a RED traffic light while heavy cross-traffic flows fast across the junction. An ambulance with sirens wailing comes up directly behind you. What should you do?',
      zh: '你排在第一位停在红灯停止线后，横向马路正有密集快车高速穿梭。此时一辆拉响警笛的救护车紧跟在你正后方。你应当怎么做？',
    },
    options: [
      {
        en: 'Accelerate blindly straight across the red light into 60 km/h cross-traffic.',
        zh: '闭着眼直接踩油门闯红灯冲进横向 60 km/h 的车流里。',
      },
      {
        en: 'Stay calm: pull safely aside to the left/angled within available clear space if possible WITHOUT driving into dangerous conflicting cross-traffic or hitting pedestrians on the crossing!',
        zh: '保持冷静：在安全且不撞上过街行人、绝不盲目冲入横向高速车流引发二次车祸的前提下，尽量向侧边腾挪让出空间（或待信号/交警引导安全让道）！',
      },
      {
        en: 'Get out of your car and walk back to explain to the paramedic.',
        zh: '拉手刹下车走到后面跟救护车司机解释。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Giving way to emergency vehicles must always be done safely without endangering pedestrians or causing a serious T-bone collision in live cross-traffic!',
      zh: '礼让紧急车辆的核心底线是“安全让行、不制造二次伤亡事故”：能在安全空间内斜靠让道尽量让，但绝不可撞向斑马线行人或盲目冲进横向疾驰车流！',
    },
    btdReference: 'BTD Chapter: Emergency Vehicles at Red Lights',
    difficulty: 2,
    tags: ['emergency-vehicles', 'red-light', 'safety'],
  },
  {
    id: 'DDH-058',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Which statement best captures the core principle of Defensive Driving taught in Singapore’s Basic Theory of Driving?',
      zh: '下列哪句话最准确地概括了新加坡《基本驾驶理论》所倡导的防御性驾驶（Defensive Driving）核心精神？',
    },
    options: [
      {
        en: 'Anticipating potential hazards and other road users’ mistakes early, and being willing to yield your right of way whenever doing so prevents an accident!',
        zh: '提前预判潜在风险及他人的可能失误，只要能避免事故发生，即便自己拥有优先通行权也主动谦让避险！',
      },
      {
        en: 'Always insisting firmly on your legal right of way so rule-breakers learn their lesson.',
        zh: '只要自己有合法路权就寸步不让顶上去，给违规者一点教训。',
      },
      {
        en: 'Driving 25 km/h below the speed limit in the middle lane everywhere.',
        zh: '在任何道路中间车道都比限速慢 25 km/h 龟速行驶。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Official BTD maxim: “Never insist on your right of way if yielding can prevent a collision.” Defensive drivers leave space cushions, scan far ahead, and compensate calmly for others’ errors.',
      zh: 'BTT 必背价值观题！任何带有“坚持路权寸步不让（Insist on your right of way）”字眼的选项在 BTT 里 100% 是错的！主动预判他人犯错、宁让三分预防碰撞才是标准答案！',
    },
    btdReference: 'BTD Chapter: Principles of Defensive Driving',
    difficulty: 1,
    tags: ['defensive-driving-philosophy', 'right-of-way'],
  },
  {
    id: 'DDH-059',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'An impatient driver cuts sharply in front of your car without signalling, forcing you to brake. How must you handle your emotions and driving afterwards?',
      zh: '一辆急躁的汽车没打转向灯突然强行加塞别到你车头前方，迫使你踩了一脚刹车。事后你应当如何管理情绪与驾驶行为？',
    },
    options: [
      {
        en: 'Chase after them, overtake, and slam your brakes in front of them.',
        zh: '一脚油门追上去反超，然后在他车头前面急踩刹车报复。',
      },
      {
        en: 'Tailgate 1 metre behind their bumper while flashing high beams and honking.',
        zh: '紧贴他后保险杠 1 米闪远光灯加长按喇叭狂催。',
      },
      {
        en: 'Stay calm, take a breath, ease off the accelerator to re-establish a safe 2-second following gap, and NEVER retaliate or engage in road rage!',
        zh: '保持冷静深呼吸，主动松一点油门重新拉开 2 秒安全跟车距离，绝不开斗气车或报复（Road Rage 在新加坡属刑事重罪）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Road rage / retaliatory brake-checking in Singapore is prosecuted severely (dangerous/rash driving -> court fines, imprisonment, and multi-year disqualification!). Keep cool and restore your safety cushion.',
      zh: '新加坡法制极其严厉，“路怒斗气别车/追逐急刹”直接按危险驾驶或鲁莽行为刑事起诉（可判坐牢 + 吊销驾照数年）！遇人加塞松脚油重留两秒车距即可（有行车记录仪事后可上网提交交警举报，绝不当场斗气）。',
    },
    btdReference: 'BTD Chapter: Controlling Emotions & Avoiding Road Rage',
    difficulty: 1,
    tags: ['road-rage', 'emotional-control', 'defensive-driving'],
  },
  {
    id: 'DDH-060',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'When driving an Electric Vehicle (EV) or petrol-electric hybrid silently at low speed through an HDB car park or shared residential lane, what extra hazard must you remember?',
      zh: '驾驶纯电动汽车（EV）或混动车在组屋停车场或窄巷低速静谧行驶时，你必须特别记住什么额外风险？',
    },
    options: [
      {
        en: 'Electric motors lose power whenever reversing.',
        zh: '电机倒车时会失去动力。',
      },
      {
        en: 'Because EVs/hybrids make almost no engine noise at low speed, pedestrians walking ahead (especially seniors, children, or people wearing earbuds) may be completely unaware a car is right behind them!',
        zh: '由于电车/混动车低速几乎没有发动机轰鸣声，背对你的行人（尤其是老人、孩童或戴耳机者）往往完全察觉不到身后有车接近！',
      },
      {
        en: 'EV tyres are immune to wet concrete.',
        zh: '电动车轮胎在湿水泥地上绝不打滑。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Singapore now has high EV/hybrid adoption; near-silent low-speed operation means pedestrians may step sideways right in front of you without looking. Creep patiently at walking pace — never startle them with a loud horn blast from 1 metre behind!',
      zh: '新加坡满街都是混动德士与新能源车，低速纯电行驶极其安静，行人背身走在车库通道时很容易突然横移一步；应保持步行慢速留足距离，切忌贴到身后一米突然猛按喇叭吓摔老人！',
    },
    btdReference: 'BTD Chapter: Quiet Vehicles & Car Park Safety',
    difficulty: 2,
    tags: ['ev-hybrid', 'car-park-safety', 'pedestrians'],
  },
  {
    id: 'DDH-061',
    category: 'defensive-driving-hazards',
    stem: {
      en: 'Approaching a temporary roadworks zone lined with orange cones and flashing amber lamps, what hazards should you anticipate?',
      zh: '接近摆放着橙色锥桶和闪烁黄灯的临时道路施工区时，你应当提前预判并防范哪些风险？',
    },
    options: [
      {
        en: 'Sudden lane narrowing, uneven milled road surfaces, loose gravel/sand reducing grip, and workers or slow construction lorries emerging — slow down early and obey temporary signs!',
        zh: '车道突然收窄变向、铣刨高低不平路面、松散砂石降低抓地力，以及施工人员或慢速工程车出入 —— 必须提前减速并服从临时标志与指挥员指示！',
      },
      {
        en: 'Temporary speed limit signs at roadworks are purely advisory suggestions.',
        zh: '施工区的临时限速牌只是参考建议，无需遵守。',
      },
      {
        en: 'Cones mean you should accelerate to clear the bottleneck faster.',
        zh: '看到锥桶应加速抢在收窄前冲过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Roadworks zones combine narrowed geometry, temporary lane shifts, loose grit, and vulnerable workers feet away from traffic. Slow down well in advance and never overtake inside the coned zone.',
      zh: '道路施工区往往伴随临时改道线、台阶接缝、散落沙石及近在咫尺的修路工人，必须提前降速、拉大车距、严禁在锥桶收窄区内抢超！',
    },
    btdReference: 'BTD Chapter: Driving Past Roadworks',
    difficulty: 1,
    tags: ['roadworks', 'hazard-perception', 'temporary-signs'],
  },
];
