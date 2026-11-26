import { BttQuestion } from '../../../types/schema';

export const EXPRESSWAYS_TUNNELS_SPEED_QUESTIONS: BttQuestion[] = [
  {
    id: 'ETS-001',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When you pass this rectangular Expressway sign on an entrance slip road, what regulations apply immediately?',
      zh: '当你在入口引道经过这块“快速公路起点”标志牌时，哪些规定立即生效？',
    },
    options: [
      {
        en: 'Urban 50 km/h speed limits and normal roadside parking rules continue until the first ERP gantry.',
        zh: '在到达第一个 ERP 龙门架之前，仍适用普通道路 50 km/h 限速及路边停车规则。',
      },
      {
        en: 'Expressway traffic rules take effect: no stopping, parking, reversing, or U-turns; excluded vehicles/learners are barred; and lane discipline strictly applies.',
        zh: '快速公路交通法规立即生效：严禁停车、泊车、倒车或掉头；禁行车辆及学车者不得驶入；严格执行车道纪律。',
      },
      {
        en: 'All vehicles must switch on hazard warning lights for the first 500 metres.',
        zh: '所有车辆必须在最初 500 米内开启双闪警示灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Passing the Start of Expressway sign brings full expressway rules into force immediately, prohibiting stopping, reversing, U-turns, pedestrians, cyclists, and learner drivers.',
      zh: '驶过“快速公路起点”标志即正式进入快速公路管制范围，严禁随意停车、倒车、掉头，且禁行慢速车辆及学车 L 牌车辆。',
    },
    btdReference: 'BTD Chapter: Expressway Signs & Rules',
    visualId: 'sign-expressway-start',
    difficulty: 1,
    tags: ['expressway-start', 'expressway-rules'],
  },
  {
    id: 'ETS-002',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'As you travel along the acceleration lane to join an expressway, who has right of way?',
      zh: '当你沿着左侧加速车道（Acceleration Lane）准备汇入快速公路主线时，谁拥有优先通行权？',
    },
    options: [
      {
        en: 'Your merging vehicle, because vehicles on the left always have priority.',
        zh: '正在汇入的你，因为左侧车辆永远享有优先权。',
      },
      {
        en: 'Whichever car has the higher engine capacity.',
        zh: '发动机排量更大的车辆。',
      },
      {
        en: 'Vehicles already travelling on the main expressway carriageway; you must adjust speed and give way before merging.',
        zh: '已在快速公路主线上行驶的车辆享有优先权；你必须调整车速并礼让主线车流后再安全汇入。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Traffic already on the expressway main carriageway has priority. Drivers in the acceleration lane must match the flow speed, check right mirrors and blind spot, and merge into a safe gap without forcing main-line traffic to brake.',
      zh: '快速公路主线直行车辆拥有优先路权。加速车道内的汇入车辆必须提速匹配车流、观察右后视镜与右盲区，在不迫使主线车急刹的前提下找安全空档并入。',
    },
    cnDriverTrap: {
      en: 'Direction flip! In China you merge onto highways from the RIGHT looking left; in Singapore you merge from the LEFT acceleration lane, signalling RIGHT and checking your RIGHT mirror & RIGHT shoulder blind spot!',
      zh: '方向完全镜像！国内上高速从右侧匝道往左并、看左镜；新加坡上快速公路是从【左侧加速车道往右并】、打右灯、看右镜与右肩盲区！',
    },
    btdReference: 'BTD Chapter: Joining an Expressway',
    visualId: 'scenario-expressway-acceleration-lane',
    difficulty: 1,
    tags: ['acceleration-lane', 'merging', 'right-of-way', 'cn-trap'],
  },
  {
    id: 'ETS-003',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'What is the correct technique for using the acceleration lane when joining a Singapore expressway?',
      zh: '在新加坡驶入快速公路时，正确使用“加速车道”的操作方法是什么？',
    },
    options: [
      {
        en: 'Stay in the acceleration lane to build up speed close to main-carriageway traffic, signal right, check your right mirror and right blind spot, and merge smoothly into a safe gap.',
        zh: '充分利用加速车道长度将车速提升至接近主线车流速度，打右转向灯，观察右后视镜和右肩盲区，平顺滑入安全空档。',
      },
      {
        en: 'Come to a dead stop at the very start of the acceleration lane and cut straight into Lane 3 from 0 km/h.',
        zh: '在加速车道最起点一脚停死，然后从 0 km/h 直接原地猛打方向切入主线。',
      },
      {
        en: 'Cross the solid white chevron markings early before the acceleration lane even begins.',
        zh: '还没到虚线合流段就直接碾压斜纹导流线（Chevrons）提前切入主线。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Use the full length of the acceleration lane to match expressway speed so you blend seamlessly into Lane 3 (leftmost main lane) after checking your right mirror and right blind spot.',
      zh: '加速车道的设计目的就是让你在不干扰主线的前提下把车速提起来！切忌在起点无故停死再零速硬切，也严禁压越实线导流斜纹区提前并线。',
    },
    btdReference: 'BTD Chapter: Joining an Expressway — Acceleration Lane',
    visualId: 'scenario-expressway-acceleration-lane',
    difficulty: 2,
    tags: ['acceleration-lane', 'msb', 'speed-matching'],
  },
  {
    id: 'ETS-004',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'You are cruising in the leftmost lane of an expressway and see cars in an entrance acceleration lane ahead signalling right to merge. How should a defensive driver respond?',
      zh: '你正在快速公路最左侧车道正常巡航，看到前方左侧加速车道有车辆打右转向灯准备汇入。防御性驾驶应当怎样配合？',
    },
    options: [
      {
        en: 'Speed up and hug their rear quarter so they run out of acceleration lane.',
        zh: '猛踩油门顶上去并排卡位，让对方走到加速车道尽头无路可并。',
      },
      {
        en: 'Slam your brakes sharply to 30 km/h on the main expressway.',
        zh: '在快速公路主线上突然急刹降到 30 km/h。',
      },
      {
        en: 'Either adjust your speed gently to open a safe gap, or move smoothly into the middle lane (if clear after full MSB checks) to give merging traffic room.',
        zh: '平顺微调车速留出安全并入空档，或在确认右侧中间车道安全（完成镜—灯—盲区检查）后提前变入中间车道让出合流空间。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Although main-line traffic has right of way, courteous drivers facilitate safe merging either by easing off slightly to create a gap or moving into an empty middle lane.',
      zh: '虽然主线车辆拥有优先权，但新加坡考试与实战均提倡合作式防御驾驶：微调油门留缝，或提前安全变入右侧中间道把最左道让给汇入车辆。',
    },
    btdReference: 'BTD Chapter: Expressway Courtesy at Interchanges',
    difficulty: 2,
    tags: ['expressway-courtesy', 'merging', 'defensive-driving'],
  },
  {
    id: 'ETS-005',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When preparing to leave a Singapore expressway, which lane should you move into well before reaching your exit?',
      zh: '准备驶离新加坡快速公路时，你应当在到达出口前提前并入哪条车道？',
    },
    options: [
      {
        en: 'Lane 1 (the extreme right-hand lane).',
        zh: '第 1 车道（最右侧车道）。',
      },
      {
        en: 'The leftmost lane, following advance exit directional signs (e.g. 1 km / 500 m ahead) so you can enter the deceleration lane smoothly.',
        zh: '最左侧车道——留意提前 1 公里 / 500 米的出口预告牌，尽早平稳并入最左道以便驶入减速车道。',
      },
      {
        en: 'The road shoulder 1 km before the exit.',
        zh: '提前 1 公里驶入最左侧的应急路肩行驶。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Expressway exits in Singapore branch off from the LEFT-hand side (with very rare signed interchange exceptions). Move gradually to the leftmost lane well in advance when you spot the advance exit signs.',
      zh: '新加坡快速公路出口绝大多数设在左侧！看到出口预告牌后应尽早逐道向左并入最左车道，切忌留在最右快车道临近出口才连跨三道急切！',
    },
    cnDriverTrap: {
      en: 'In China, highway exits are on the RIGHT; in Singapore, expressway exits are on the LEFT! Staying in the right lane too long leads to dangerous last-second dives leftward.',
      zh: '国内高速下匝道靠右；新加坡下快速公路出口在【左边】！临近出口前至少提前 500 米至 1 公里回到最左车道。',
    },
    btdReference: 'BTD Chapter: Leaving an Expressway',
    difficulty: 1,
    tags: ['expressway-exit', 'leftmost-lane', 'cn-trap'],
  },
  {
    id: 'ETS-006',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When leaving an expressway via a slip road, WHEN should you slow down significantly from expressway cruising speed to the lower exit-ramp speed?',
      zh: '通过出口引道驶离快速公路时，应当在“什么时候”开始显著减速至匝道安全车速？',
    },
    options: [
      {
        en: 'Signal left in good time, enter the deceleration lane first, and THEN brake progressively inside the deceleration lane.',
        zh: '提前打左转向灯，先驶入左侧“减速车道”（Deceleration Lane）之后，再在减速车道内平顺踩刹车降速。',
      },
      {
        en: 'Brake hard down to 35 km/h while still on the main expressway carriageway 300 metres before the deceleration lane.',
        zh: '还在快速公路主线上距离减速车道 300 米时，就提前重刹降到 35 km/h。',
      },
      {
        en: 'Never brake at all until reaching the red traffic light at the end of the slip road.',
        zh: '全程不减速，直到冲到辅道尽头红绿灯跟前再一脚踩死。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Slowing down drastically while still on the main expressway carriageway risks a high-speed rear-end collision. Enter the dedicated deceleration lane first, then reduce speed firmly before any exit curve.',
      zh: '减速车道（Deceleration Lane）专门用于在脱离主线车流后再安全降速！若还在主车道上就大幅急刹慢行，极易被后方 80–90 km/h 的大车追尾。',
    },
    btdReference: 'BTD Chapter: Leaving an Expressway — Deceleration Lane',
    difficulty: 2,
    tags: ['deceleration-lane', 'expressway-exit'],
  },
  {
    id: 'ETS-007',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'At the nose where an expressway exit slip road diverges from the main carriageway, diagonal white V-stripes (chevron markings) are painted inside solid white lines. May you drive across them if you realised your exit late?',
      zh: '在快速公路出口匝道与主线分岔的三角鼻端，地面画有实线包围的白色斜纹（Chevron 导流标线）。如果临近才发现要下出口，可以压过这片斜纹区切出去吗？',
    },
    options: [
      {
        en: 'Yes, chevron markings are soft buffer zones meant for late lane changes.',
        zh: '可以，斜纹导流线本来就是留给临时变道车辆压的缓冲区。',
      },
      {
        en: 'Yes, as long as no physical plastic bollards are installed on them.',
        zh: '可以，只要上面没装防撞塑料柱就能压过去。',
      },
      {
        en: 'No — driving over, crossing, or stopping on chevron markings is strictly prohibited; carry on to the next exit instead.',
        zh: '绝对不可以——严禁驶入、跨越或在斜纹分流标线（Chevrons）上停车！错过变道时机只能继续直行去下一出口。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'White chevron diverge/merge markings protect separating traffic streams and crash cushions ahead; crossing or stopping on them is dangerous and a punishable offence.',
      zh: '高速分流口白色导流斜纹区（Chevron markings）等同于实体安全岛，后面紧挨着防撞桶或护栏鼻端，严禁压线抢出或停靠！',
    },
    btdReference: 'BTD Chapter: Expressway Chevron Markings',
    difficulty: 1,
    tags: ['chevron-markings', 'expressway-exit'],
  },
  {
    id: 'ETS-008',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'You accidentally miss your intended exit on the Pan-Island Expressway (PIE) by 30 metres. What MUST you do?',
      zh: '你在泛岛快速公路（PIE）上不小心刚刚错过了目标出口 30 米。此时你必须怎么做？',
    },
    options: [
      {
        en: 'Pull onto the left road shoulder, switch on hazard lights, and reverse slowly back into the exit slip road.',
        zh: '立刻停到左侧路肩打开双闪灯，贴着边慢慢倒车退回出口匝道。',
      },
      {
        en: 'Continue driving forward safely along the expressway to the NEXT exit and reroute from there — NEVER stop or reverse!',
        zh: '继续沿快速公路安全往前开，从“下一个出口”驶离绕回——严禁在快速公路或路肩上停车、倒车！',
      },
      {
        en: 'Make a quick U-turn across an emergency maintenance gate in the central barrier.',
        zh: '利用中央护栏的紧急维修开口掉头回去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Singapore exits are typically only 1–3 km apart! Stopping or reversing on an expressway or road shoulder after missing an exit is lethal and severely penalised — always carry on to the next exit.',
      zh: '新加坡城市快速公路每隔一两公里就有下一个出口，绕回来只需几分钟！错过出口在主线或路肩急停倒车是重罪且极易酿成灭门追尾，必须直行去下一出口！',
    },
    btdReference: 'BTD Chapter: Expressway — Missing Your Exit',
    difficulty: 1,
    tags: ['missed-exit', 'no-reversing', 'expressway'],
  },
  {
    id: 'ETS-009',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'After cruising at 90 km/h on an expressway for 20 minutes, why must you consciously check your speedometer right as you exit onto a 50 km/h urban road?',
      zh: '在快速公路以 90 km/h 持续巡航 20 分钟后，刚驶出出口进入限速 50 km/h 的普通市政道路时，为什么要刻意低头核对车速表？',
    },
    options: [
      {
        en: 'Speed adaptation makes 65–70 km/h feel deceptively slow after expressway driving, leading you to approach bends, crossings, and traffic lights far too fast!',
        zh: '高速适应错觉会让你觉得 65–70 km/h 好像开得很慢，导致在不知不觉中严重超速冲向普通路口的弯道、斑马线和红绿灯！',
      },
      {
        en: 'Speedometers recalibrate automatically whenever leaving an expressway.',
        zh: '驶离快速公路时车速表会自动重新校准。',
      },
      {
        en: 'Urban roads require maintaining at least 70 km/h for the first kilometre.',
        zh: '普通市政道路要求最初一公里保持至少 70 km/h。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Known in BTT as speed adaptation: your senses get used to 90 km/h, so relying on “feel” alone leaves you travelling way too fast for sharp slip-road curves and 50 km/h streets. Trust your speedometer!',
      zh: 'BTT 经典考点“速度适应错觉”！长时间高速行驶后感官麻木，凭感觉减速往往仍高达六七十码，必须主动看一眼迈速表把车速真正降到匝道和市区限速以内。',
    },
    btdReference: 'BTD Chapter: Leaving an Expressway — Speed Judgement',
    difficulty: 2,
    tags: ['speed-adaptation', 'expressway-exit', 'speedometer'],
  },
  {
    id: 'ETS-010',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'You approach an Electronic Road Pricing (ERP) gantry on an expressway at 8:59 AM and know the ERP charge drops at 9:00 AM. What must you do?',
      zh: '早上 8:59 你在快速公路上接近一座电子道路收费（ERP）龙门架，明知 9:00 整费率就会下调。你必须怎么做？',
    },
    options: [
      {
        en: 'Pull onto the road shoulder for 60 seconds until 9:00 AM.',
        zh: '靠左停在路肩等 60 秒，到 9:00 再过门架。',
      },
      {
        en: 'Maintain your normal, safe driving speed through the gantry — NEVER slow down abruptly or wait on the carriageway/shoulder to evade ERP charges!',
        zh: '保持正常安全的车流速度直接通过龙门架——严禁为了省费在门架前急减速磨蹭或停靠路肩等候！',
      },
      {
        en: 'Accelerate to 110 km/h if ERP is about to start at 7:30 AM.',
        zh: '如果是 7:29 快开始收费时，就超速飙到 110 km/h 抢冲过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Neither crawling/stopping before an ERP gantry waiting for rates to drop, nor speeding recklessly to beat a rate hike, is tolerated — both are dangerous traffic offences captured by enforcement cameras.',
      zh: '在 ERP 龙门架前无论是为了等降价而龟速/停路肩，还是为了抢免费时段而超速狂飙，均属交警与 LTA 严厉查处的违法危险行为，必须正常匀速通过。',
    },
    btdReference: 'BTD Chapter: Electronic Road Pricing (ERP) Rules',
    difficulty: 1,
    tags: ['erp-gantry', 'expressway', 'road-shoulder'],
  },
  {
    id: 'ETS-011',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Many expressway interchange slip roads curve sharply in a tight loop. When should you complete your braking and gear selection for such a curve?',
      zh: '许多快速公路互通立交匝道呈急弯环道。通过此类急弯引道时，应当在什么时候完成制动减速与选挡？',
    },
    options: [
      {
        en: 'Mid-way through the sharpest part of the bend while turning the wheel hard.',
        zh: '冲进弯心方向盘打到最大角度时再重踩刹车。',
      },
      {
        en: 'Only after exiting the curve onto the next expressway.',
        zh: '等完全出弯进入下一条快速公路后再减速。',
      },
      {
        en: 'In a straight line BEFORE entering the bend, so your tyres have maximum grip for steering smoothly through the curve.',
        zh: '在“入弯之前的直线段”提前完成减速并挂好合适挡位，使轮胎在弯中拥有充足抓地力平顺过弯。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Braking hard while already cornering on a tight interchange loop (especially in tropical rain) overloads front tyre grip and triggers skidding. Always slow down BEFORE entering the bend.',
      zh: '遵循“入弯前直线减速、弯中稳油平顺转向”铁律！若高速冲进立交急弯再在弯心重踩刹车（尤其雨天），极易突破轮胎抓地极限导致推头或甩尾撞护栏。',
    },
    btdReference: 'BTD Chapter: Cornering & Slip-Road Curves',
    difficulty: 2,
    tags: ['cornering', 'slip-road', 'braking-before-bend'],
  },
  {
    id: 'ETS-012',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Why must a driver in Lane 1 NEVER cut diagonally across three lanes in one sudden sweep to catch an expressway exit 80 metres ahead?',
      zh: '为什么在第 1 车道（最右道）行驶的驾驶员绝不能在距离出口仅剩 80 米时一口气斜穿三条车道抢下出口？',
    },
    options: [
      {
        en: 'Drivers in Lanes 2 and 3 have massive speed differentials and blind-spot overlaps, making a multi-lane dive one of the deadliest causes of expressway pile-ups.',
        zh: '中间及左侧车道车速各异且连续跨道无法逐一确认盲区，高速“一把连切三道”极易引发连环翻车与追尾惨剧。',
      },
      {
        en: 'Exit ramps reject cars whose tyres are still warm from Lane 1.',
        zh: '出口匝道不允许刚走过第1车道的车辆进入。',
      },
      {
        en: 'Turn signals only flash three times per minute on expressways.',
        zh: '快速公路上转向灯每分钟只闪三次。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Move left gradually one lane at a time when you see the 1 km or 500 m advance exit signs. If you are still in Lane 1 right next to the exit, accept it calmly and proceed to the next exit!',
      zh: '看到 1 km / 500 m 出口预告牌就应逐道向左变更；如果到了出口跟前人还在最右第1车道，唯一保命选择是放弃该出口直行去下一出口，绝不可“神龙摆尾”连切三道！',
    },
    btdReference: 'BTD Chapter: Leaving an Expressway Safely',
    difficulty: 2,
    tags: ['expressway-exit', 'multi-lane-cut', 'safety'],
  },
  {
    id: 'ETS-013',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'What must you anticipate as soon as you pass an “End of Expressway” sign?',
      zh: '一旦驶过“快速公路终点”（End of Expressway）标志牌，你必须立即预判哪些变化？',
    },
    options: [
      {
        en: 'Speed limit increases to 100 km/h and traffic lights remain absent.',
        zh: '最高限速提高至 100 km/h 且前方不会出现红绿灯。',
      },
      {
        en: 'All lanes convert into one-way bus lanes.',
        zh: '所有车道全部变成单向巴士专用道。',
      },
      {
        en: 'Lower non-expressway speed limits apply (50 km/h unless signed otherwise), and signalised junctions, pedestrians, cyclists, and side roads may appear immediately ahead.',
        zh: '道路恢复普通公路限速（无标志默认 50 km/h），且前方随时会出现红绿灯路口、斑马线行人、骑行者及支路交汇。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Passing the End of Expressway sign means full access control ends: reduce speed to the posted or default 50 km/h limit and stay alert for traffic lights, crossings, cyclists, and turning vehicles.',
      zh: '驶出快速公路终点标志意味着全封闭高速路段结束，必须立即按标志或默认 50 km/h 降速，并高度警惕前方即将出现的红绿灯、横过马路的行人与脚踏车。',
    },
    btdReference: 'BTD Chapter: End of Expressway',
    difficulty: 1,
    tags: ['expressway-end', 'speed-limit', 'hazards'],
  },
  {
    id: 'ETS-014',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'At night, a confused driver turns into a slip road and immediately sees glaring red “NO ENTRY” signs facing them (an expressway exit ramp). What should they do immediately?',
      zh: '夜间某司机误拐入一条引道，迎面立即看到醒目的红底白横杠“禁止驶入（NO ENTRY）”标志（误入了快速公路下匝道逆行口）。此时应立即怎么做？',
    },
    options: [
      {
        en: 'Accelerate quickly onto the expressway shoulder hoping to find a gap to U-turn.',
        zh: '硬着头皮加速冲上快速公路路肩，去前面找地方掉头。',
      },
      {
        en: 'Stop immediately at the side before entering live traffic, switch on hazard lights and headlights, do NOT proceed wrong-way onto the expressway, and call Police (999) / LTA if unable to exit safely.',
        zh: '在进入主线车流前立即靠边停住，打开双闪与车灯提示来车，绝不继续逆行冲上快速公路主线，如无法安全脱困立即报警（999）求助！',
      },
      {
        en: 'Switch off all lights so oncoming cameras cannot read the licence plate.',
        zh: '关掉全车灯光以免被摄像头拍到车牌。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never continue wrong-way onto an expressway! Stop immediately on the side before entering the ramp stream, turn on hazard lights to warn exiting vehicles, and seek immediate Police assistance if trapped.',
      zh: '一旦在匝道口看见迎面的 NO ENTRY 严禁驶入牌，千钧一发之际必须立即悬崖勒马停在边侧、开双闪警示，绝不可逆向驶入高速主线！',
    },
    btdReference: 'BTD Chapter: Emergency Situations on Slip Roads',
    difficulty: 2,
    tags: ['wrong-way', 'no-entry', 'emergency'],
  },
  {
    id: 'ETS-015',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'May a learner car driver holding a Provisional Driving Licence (PDL) and displaying “L” plates practise driving on a Singapore expressway if accompanied by a licensed driving instructor?',
      zh: '持有临时学车驾照（PDL）、悬挂“L”学车牌的汽车学员，如果有持证驾校教练坐在副驾陪同，可以上新加坡快速公路练习吗？',
    },
    options: [
      {
        en: 'No — learner car drivers displaying “L” plates are STRICTLY PROHIBITED from driving on expressways at all times.',
        zh: '绝对不可以——悬挂“L”学车牌的汽车学员在任何时候都严禁驶入新加坡快速公路！',
      },
      {
        en: 'Yes, between 10:00 AM and 4:00 PM on weekdays.',
        zh: '可以，只要在工作日非高峰 10:00 至 16:00 之间即可。',
      },
      {
        en: 'Yes, as long as they stay in the leftmost lane below 70 km/h.',
        zh: '可以，只要全程待在最左车道且不超 70 km/h。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Under Singapore’s Road Traffic Rules, learner car drivers on a Provisional Driving Licence (“L” plate) are completely barred from driving on expressways even with an instructor.',
      zh: '新加坡高频必考规定：挂“L”牌的汽车学车者（PDL）一律严禁上快速公路（哪怕有专业教练陪同也不允许，须拿到正式驾照 QDL 后才能上快速公路）！',
    },
    btdReference: 'BTD Chapter: Vehicles Prohibited on Expressways',
    difficulty: 1,
    tags: ['learner-prohibited', 'l-plate', 'expressway'],
  },
  {
    id: 'ETS-016',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'You have just converted your foreign driving licence to a Singapore Class 3/3A Qualified Driving Licence (QDL) and must display triangular probationary plates (“P-plates”) for 1 year. Are you allowed to drive solo on Singapore expressways?',
      zh: '你刚将中国驾照成功转换为新加坡 3/3A 级正式驾照（QDL），处于 1 年试用期并按规定张贴橙色三角试用期标志（俗称 P 牌）。你可以独自驾车上新加坡快速公路吗？',
    },
    options: [
      {
        en: 'No — P-plate drivers must be accompanied by a driver with 3 years’ experience on expressways.',
        zh: '不可以——像国内实习期一样，必须有三年以上驾龄老司机陪同才能上快速公路。',
      },
      {
        en: 'No — P-plate drivers are banned from all expressways during their first 12 months.',
        zh: '不可以——P牌司机首年严禁驶入任何快速公路。',
      },
      {
        en: 'Yes — P-plate holders possess a full Qualified Driving Licence (QDL) and ARE legally permitted to drive solo on expressways (while displaying front & rear probationary plates).',
        zh: '完全可以——P牌持有者已具备正式合格驾照（QDL），只要规范贴好前后三角标志，完全允许独自合法驶上快速公路！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Crucial distinction! “L-plate” learners (PDL) are BANNED from expressways, whereas “P-plate” probationary drivers hold a full QDL and CAN drive solo on expressways without an accompanying veteran driver!',
      zh: '换证党必分清的核心差异！国内驾照首年实习期独自上高速违法（需3年老司机陪）；而在新加坡，严禁上快速公路的是学车 L 牌，换证拿到正式驾照贴三角 P 牌是可以合法独自上快速公路的！',
    },
    cnDriverTrap: {
      en: 'Reverse of China’s 实习期 highway rule! In China, 1st-year novice drivers need a 3+ year veteran beside them on highways. In Singapore, 1-year P-plate QDL drivers CAN drive on expressways completely alone!',
      zh: '与国内“实习期独自不可上高速”不同！新加坡禁止上快速公路的是还没拿驾照的 L 牌学员；换证成功贴三角 P 牌属于正式驾照，独自上快速公路完全合法！',
    },
    btdReference: 'BTD Chapter: Probationary Drivers vs Learner Drivers on Expressways',
    difficulty: 2,
    tags: ['p-plate', 'expressway-allowed', 'conversion', 'cn-trap'],
  },
  {
    id: 'ETS-017',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Are road cyclists or power-assisted bicycle (PAB / e-bike) riders permitted to ride along the wide paved road shoulder of a Singapore expressway?',
      zh: '公路脚踏车骑士或电动助力脚踏车（PAB）使用者，可以沿着新加坡快速公路宽敞的铺装路肩骑行吗？',
    },
    options: [
      {
        en: 'Yes, in single file wearing approved helmets and lights.',
        zh: '可以，只要戴好安全头盔、开灯并单列贴边骑行即可。',
      },
      {
        en: 'No — bicycles, PABs, PMDs, and pedestrians are STRICTLY PROHIBITED on all parts of expressways, tunnels, and expressway slip roads.',
        zh: '绝对不可以——所有脚踏车、电动助力车、个人代步工具及行人在快速公路主线、路肩、隧道及匝道上均被严格禁行！',
      },
      {
        en: 'Yes, on Sunday mornings before 8:00 AM.',
        zh: '可以，周日早上 8 点前允许骑行训练。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Bicycles, power-assisted bicycles, trishaws, PMDs, and pedestrians are strictly excluded from all expressways (including road shoulders and slip roads) at all times.',
      zh: '新加坡任何快速公路（含路肩及进出引道）全天候严禁脚踏车、电助力车及行人进入，违者面临高额罚款甚至监禁。',
    },
    btdReference: 'BTD Chapter: Road Traffic (Expressways — Excluded Vehicles) Rules',
    difficulty: 1,
    tags: ['cyclists-prohibited', 'expressway', 'excluded-vehicles'],
  },
  {
    id: 'ETS-018',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Under Singapore’s Road Traffic (Expressways — Excluded Vehicles) Rules, how does expressway eligibility apply to motorcycles?',
      zh: '根据新加坡《快速公路禁行车辆规则》，关于电单车（摩托车）能否上快速公路的规定是什么？',
    },
    options: [
      {
        en: 'Normal solo motorcycles ARE permitted on expressways, whereas motorcycles with sidecars attached (or designed max speed < 50 km/h) are prohibited.',
        zh: '普通单人两轮电单车“允许”上快速公路，而附带边斗的三轮挎子摩托（或设计最高时速低于 50 km/h 的轻便摩托）则严禁驶入。',
      },
      {
        en: 'All motorcycles below 400cc are banned from Singapore expressways.',
        zh: '排量低于 400cc 的所有摩托车一律禁止上新加坡快速公路。',
      },
      {
        en: 'All motorcycles are banned from expressways just like many cities in China.',
        zh: '像国内许多禁摩省份一样，所有摩托车一律禁止上快速公路。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, standard solo motorcycles (including Class 2B <= 200cc bikes held by QDL riders) regularly use expressways! Only sidecar motorcycles and ultra-low-speed (< 50 km/h) mopeds are excluded.',
      zh: '中新显著差异！国内大量高速公路禁摩，而新加坡普通两轮电单车（含 2B 级小排量摩托）完全合法通行快速公路，你在快速公路变道时必须时刻提防高速穿行的电单车！（仅边三轮挎子摩托与极低速车禁入）。',
    },
    cnDriverTrap: {
      en: 'Do NOT assume expressways have no motorcycles like Mainland China! Singapore expressways are full of Class 2B/2A/2 motorcycles — always check blind spots before every expressway lane change!',
      zh: '千万别按国内高速没摩托的经验答题和开车！新加坡快速公路上合法行驶的电单车极多，只有“带边斗摩托（Sidecar）”和极低速车才被禁入！',
    },
    btdReference: 'BTD Chapter: Excluded Vehicles on Expressways',
    difficulty: 2,
    tags: ['motorcycles', 'sidecar', 'excluded-vehicles', 'cn-trap'],
  },
  {
    id: 'ETS-019',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Which of the following vehicles is prohibited from using a Singapore expressway without a special LTA permit?',
      zh: '在未获得陆路交通管理局（LTA）特别准证的情况下，下列哪种车辆严禁驶上新加坡快速公路？',
    },
    options: [
      {
        en: 'A Class 3A electric hatchback driven by a P-plate holder.',
        zh: '由 P 牌新手驾驶的 3A 级纯电动两厢轿车。',
      },
      {
        en: 'A public double-decker bus operating an express service.',
        zh: '运营直达快线服务的双层公共巴士。',
      },
      {
        en: 'A farm tractor, mobile crane, forklift, road roller, or three-wheeled van.',
        zh: '拖拉机、移动式起重吊车、叉车、压路机或三轮货车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Tractors, mobile cranes, forklifts, excavators, road rollers, trishaws, three-wheeled vans, and any vehicle with a maximum speed under 50 km/h are excluded from expressways.',
      zh: '拖拉机、起重机、叉车、挖掘机、压路机、三轮车及最高允许时速低于 50 km/h 的慢速工程车辆均属快速公路法定禁行车辆。',
    },
    btdReference: 'BTD Chapter: Excluded Vehicles on Expressways',
    difficulty: 1,
    tags: ['excluded-vehicles', 'tractors', 'cranes'],
  },
  {
    id: 'ETS-020',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Vehicles reaching or exceeding what overall height are prohibited from entering expressway tunnels (and require special police/LTA escort on surface roads) in Singapore?',
      zh: '在新加坡，总高度达到或超过多少米的车辆严禁驶入快速公路隧道（且在地面道路行驶须申请护送许可）？',
    },
    options: [
      {
        en: '3.2 metres.',
        zh: '3.2 米。',
      },
      {
        en: '4.5 metres.',
        zh: '4.5 米。',
      },
      {
        en: '6.0 metres.',
        zh: '6.0 米。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Singapore’s standard statutory height limit for unescorted movement and expressway tunnel entry is 4.5 metres; over-height vehicles trigger gantry alarms before tunnel portals and must exit immediately.',
      zh: '必背法定数字：4.5 米！超高车辆严禁进入 KPE/MCE/CTE 等隧道，以防撞毁隧道顶部通风照明及消防设施。',
    },
    btdReference: 'BTD Chapter: Vehicle Height Limits & Tunnels',
    difficulty: 2,
    tags: ['height-limit-4.5m', 'tunnels', 'expressway'],
  },
  {
    id: 'ETS-021',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'On a three-lane expressway, which lane must heavy goods vehicles, buses, and vehicles towing trailers (restricted to a 60 km/h speed limit) keep to?',
      zh: '在三车道快速公路上，法定车速受限于 60 km/h 的重型货车、巴士及牵引拖挂车的车辆必须行驶在哪条车道？',
    },
    options: [
      {
        en: 'The leftmost lane (using the adjacent middle lane only briefly when overtaking an even slower vehicle, and NEVER entering Lane 1).',
        zh: '必须靠最左侧车道行驶（仅在超越更慢车辆时可短暂借用相邻中间道，严禁驶入最右侧第 1 车道）。',
      },
      {
        en: 'The middle lane continuously so merging cars have the left lane.',
        zh: '全程走中间车道，把最左道腾给汇入车辆。',
      },
      {
        en: 'Lane 1 if the vehicle has no cargo onboard.',
        zh: '空载不拉货时可以走最右侧第 1 车道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Speed-limited commercial/heavy vehicles (60 km/h) must stay in the extreme left lane on expressways and are strictly forbidden from using the extreme right overtaking lane (Lane 1).',
      zh: '限速 60 km/h 的重型商用车、巴士及拖车在快速公路上必须坚守最左侧车道，绝不允许驶入最右侧快车道（第1车道）。',
    },
    btdReference: 'BTD Chapter: Heavy Vehicles on Expressways',
    difficulty: 2,
    tags: ['heavy-vehicle', 'leftmost-lane', 'expressway'],
  },
  {
    id: 'ETS-022',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'If your car breaks down on a Singapore expressway and cannot be driven, which official LTA service dispatches recovery tow trucks to tow broken-down vehicles off the expressway to the nearest designated car park?',
      zh: '如果你的车在新加坡快速公路上抛锚无法行驶，陆交局（LTA）旗下哪项官方服务会派遣拖车免费将故障车拖离快速公路至最近的指定安全停车场？',
    },
    options: [
      {
        en: 'ERP Toll Collection Service.',
        zh: 'ERP 电子道路收费服务处。',
      },
      {
        en: 'ComfortDelGro Driving Centre Instructors.',
        zh: '康福德高驾校教练车队。',
      },
      {
        en: 'LTA EMAS (Expressway Monitoring and Advisory System) Vehicle Recovery Service.',
        zh: 'LTA 快速公路监控与提示系统（EMAS）车辆救援拖车服务。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'LTA’s EMAS (1800-2255-582) monitors all expressways 24/7 via cameras and dispatches recovery crews to tow broken-down light vehicles swiftly off hazardous expressways to a nearby safe car park.',
      zh: '新加坡快速公路全线配备 LTA 的 EMAS（Expressway Monitoring and Advisory System，热线 1800-2255-582），提供 24 小时快速救援清障服务，先把抛锚车辆免费拖离危险高速路至附近指定停车场。',
    },
    btdReference: 'BTD Chapter: Expressway Breakdown & EMAS',
    difficulty: 1,
    tags: ['emas', 'breakdown', 'towing'],
  },
  {
    id: 'ETS-023',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When a goods vehicle legally carries a long load that projects beyond the rear of the vehicle body, what warning marker must be attached to the extreme rear end of the load?',
      zh: '当货车在法定限度内装载超出车尾后方的长件货物时，必须在伸出货物的最末端悬挂什么警示标志？',
    },
    options: [
      {
        en: 'A green plastic bag.',
        zh: '一个绿色塑料袋。',
      },
      {
        en: 'A clearly visible red warning flag/cloth during daylight (and a red warning light + reflector at night).',
        zh: '白天悬挂醒目的红色警示布/红旗（夜间则须加装红色警示灯与反光标志）。',
      },
      {
        en: 'Nothing is needed if the driver switches on interior cabin lights.',
        zh: '只要打开驾驶室顶灯就无需悬挂任何标志。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Projecting loads deceive following drivers’ depth perception; a bright red cloth/flag by day and red lamp at night warn following motorists not to misjudge tail distance.',
      zh: '伸出车尾的管材或长货极易令后车误判车尾真实距离引发穿刺事故，白天必须系挂醒目红旗/红布，夜间须亮红色警示灯。',
    },
    btdReference: 'BTD Chapter: Projecting Loads',
    difficulty: 2,
    tags: ['projecting-load', 'red-flag', 'safety'],
  },
  {
    id: 'ETS-024',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Why must loose cargo or equipment on an open lorry or roof rack always be securely tied down and covered before entering an expressway?',
      zh: '在驶入快速公路前，为什么敞篷货车或车顶行李架上的货物与工具必须牢牢捆扎固定并妥善遮盖？',
    },
    options: [
      {
        en: 'At 80–90 km/h wind speeds, unsecured items can blow off and strike following motorcyclists or force cars to swerve into fatal multi-lane crashes.',
        zh: '在 80–90 km/h 的高速强风下，未绑牢的物品一旦飞落会直接砸伤后方电单车骑士，或迫使后车急打方向引发连环惨剧。',
      },
      {
        en: 'Unsecured cargo increases ERP toll deductions automatically.',
        zh: '货物没盖布会导致 ERP 自动双倍扣费。',
      },
      {
        en: 'Wind drag reverses the lorry’s speedometer reading.',
        zh: '风阻会让货车车速表倒转。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Carrying insecure loads that spill or drop onto public roads is a serious offence in Singapore because fallen debris on expressways is deadly to motorcyclists and following cars.',
      zh: '快速公路掉落物对高速跟行的电单车是致命杀手，在新加坡未稳妥捆扎货物导致散落属于严重交通违例。',
    },
    btdReference: 'BTD Chapter: Securing Loads on Expressways',
    difficulty: 1,
    tags: ['securing-loads', 'expressway-safety'],
  },
  {
    id: 'ETS-025',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Along the far-left edge of a Singapore expressway, a continuous solid white line separates the leftmost lane from the paved strip beside the guardrail. What is that paved strip?',
      zh: '在新加坡快速公路最左侧边缘，由一条连续白色实线与最左行车道隔开的护栏旁铺装带是什么区域？',
    },
    options: [
      {
        en: 'A dedicated cycling and jogging track.',
        zh: '专供脚踏车骑行和跑步的绿道。',
      },
      {
        en: 'An optional slow-cruising lane for vehicles under 60 km/h.',
        zh: '供时速低于 60 km/h 慢车日常行驶的慢车道。',
      },
      {
        en: 'The expressway road shoulder, strictly reserved for emergency breakdowns and emergency service vehicles only.',
        zh: '快速公路路肩（Road Shoulder，即应急车道），严格仅限车辆紧急故障停靠及紧急救援车辆使用！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Marked by a continuous white edge line on the left, the road shoulder is an emergency refuge and emergency-vehicle corridor — never a driving, overtaking, or casual parking lane.',
      zh: '注意位置镜像！国内应急车道在最右侧，新加坡快速公路的路肩（Road Shoulder）位于最左侧白实线外，仅限紧急抛锚避险及救护警车通行。',
    },
    cnDriverTrap: {
      en: 'Mirror-image reminder: China’s emergency lane (应急车道) is on the far RIGHT; Singapore’s expressway road shoulder is on the far LEFT!',
      zh: '位置镜像提示：国内高速应急车道在最右侧；新加坡快速公路的路肩（应急道）在【最左侧】！',
    },
    btdReference: 'BTD Chapter: Expressway Road Shoulder',
    difficulty: 1,
    tags: ['road-shoulder', 'expressway', 'cn-trap'],
  },
  {
    id: 'ETS-026',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'While driving on the Ayer Rajah Expressway (AYE), you receive an urgent work call on your phone. May you pull onto the expressway road shoulder to take the call safely?',
      zh: '在亚逸拉惹快速公路（AYE）行驶途中，手机突然收到一通紧急工作电话。你可以把车靠左停在快速公路路肩上接电话吗？',
    },
    options: [
      {
        en: 'Yes, stopping on the road shoulder is safer than holding the phone while moving.',
        zh: '可以，停在路肩接电话比边开边接更安全合法。',
      },
      {
        en: 'No — stopping on an expressway road shoulder for phone calls, map checks, or resting is illegal (4 demerit points + fine) and risks fatal rear-end collisions; exit the expressway first!',
        zh: '绝对不可以——非紧急故障在快速公路路肩停车接电话、查导航或休息均属违法（扣 4 分 + 罚款）且极易被高速追尾；应先驶出下一出口找安全车位再回电！',
      },
      {
        en: 'Yes, if the call lasts less than 2 minutes with hazard lights on.',
        zh: '可以，只要开双闪且通话不超过 2 分钟即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'BTT explicitly tests this! Phone calls, checking GPS, changing drivers, or waiting to pick up passengers near Changi Airport are NOT emergencies — stopping on the road shoulder for them is strictly illegal.',
      zh: 'BTT 必考高频陷阱题！接打电话、设导航、犯困小憩或去樟宜机场路上停路肩等航班落地均不属于紧急故障，占用快速公路路肩停靠直接扣 4 分并罚款，且极易引发惨烈追尾！',
    },
    btdReference: 'BTD Chapter: Expressway Road Shoulder Prohibitions',
    difficulty: 1,
    tags: ['road-shoulder', 'mobile-phone', '4-points'],
  },
  {
    id: 'ETS-027',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'During a sudden heavy tropical downpour on an expressway, you pass an overhead bridge displaying this blue sign (Rain Shelter for Motorcyclists). What must a car driver do?',
      zh: '在快速公路突遇热带特大暴雨时，你经过一座挂有此蓝色标志（电单车避雨处）的天桥下方。作为汽车驾驶员，你必须怎么做？',
    },
    options: [
      {
        en: 'Keep moving cautiously with dipped headlights on and NEVER stop your car under the bridge or inside the motorcyclists’ rain shelter area!',
        zh: '开启近光灯减速谨慎继续行驶，严禁将汽车停在天桥下或侵占电单车专用避雨区域！',
      },
      {
        en: 'Park alongside the motorcycles on the shoulder until the rain stops.',
        zh: '跟着电单车一起停进天桥下路肩等雨停。',
      },
      {
        en: 'Stop in the leftmost lane under the bridge with hazard lights on.',
        zh: '开着双闪直接停在天桥下方的最左行车道里避雨。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Designated rain shelters under flyovers are strictly for motorcyclists to park off the carriageway and put on raincoats safely. Cars stopping under bridges block shelter space and lanes, risking multi-vehicle crashes in poor visibility.',
      zh: '新加坡特色标志必考题！天桥下的避雨区专供骑士安全停靠穿雨衣避险；私家车有车顶挡雨，严禁在桥下违停抢占避雨位或堵塞车道！',
    },
    btdReference: 'BTD Chapter: Motorcyclist Rain Shelters',
    visualId: 'sign-rain-shelter-motorcyclists',
    difficulty: 2,
    tags: ['sign-rain-shelter-motorcyclists', 'heavy-rain', 'expressway'],
  },
  {
    id: 'ETS-028',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'While driving in the middle lane of an expressway, your engine suddenly loses power and begins failing. While the car is still rolling with momentum, what should you do first?',
      zh: '在快速公路中间车道行驶时，发动机突然失去动力发生故障。趁车辆尚有滑行余速，你第一时间应该怎么做？',
    },
    options: [
      {
        en: 'Brake immediately to a dead stop right in the middle lane.',
        zh: '趁刹车还灵，立即在中间车道一脚踩死停住。',
      },
      {
        en: 'Steer right onto the narrow central divider.',
        zh: '往右打方向贴紧最右侧超车道中央护栏停下。',
      },
      {
        en: 'Switch on hazard/left signals, check your left mirror and blind spot, and coast smoothly across onto the far-LEFT road shoulder as far away from live lanes as possible.',
        zh: '立即开启警示/左转向信号，观察左镜与左盲区，利用滑行惯性平顺移至最左侧路肩（Road Shoulder），尽量贴靠左外侧远离主车道停稳。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Use remaining rolling momentum immediately to clear live traffic lanes onto the far-left road shoulder! Stopping in a live middle or right lane exposes your car to severe rear-end impact.',
      zh: '发动机失速瞬间千万别傻踩刹车把自己停死在中间快车道！应趁车辆惯性余速打灯看镜，第一时间滑入最左侧安全路肩停靠。',
    },
    btdReference: 'BTD Chapter: Vehicle Breakdown on Expressway',
    difficulty: 2,
    tags: ['breakdown-sop', 'road-shoulder', 'expressway'],
  },
  {
    id: 'ETS-029',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Your vehicle breaks down on the expressway road shoulder at 1:00 PM on a bright, sunny afternoon. Must you switch on your hazard warning lights?',
      zh: '中午 1 点艳阳高照时，你的车因故障停靠在快速公路路肩上。此时需要打开双闪危险警示灯（Hazard Warning Lights）吗？',
    },
    options: [
      {
        en: 'No — hazard lights are only used between 7:00 PM and 7:00 AM.',
        zh: '不需要——双闪灯只在晚 7 点至早 7 点夜间使用。',
      },
      {
        en: 'Yes — switch on your hazard warning lights immediately, whether day or night (and keep sidelights/parking lights on in darkness).',
        zh: '必须立即打开——无论白天还是黑夜，车辆故障停靠都必须第一时间开启双闪危险警示灯（夜间还须保持示廓小灯开启）。',
      },
      {
        en: 'Only if your car is painted dark grey or black.',
        zh: '只有深灰或黑色车身才需要开。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Even in bright daylight, a stationary car on an expressway shoulder can be mistaken for a moving vehicle until too late — switch on hazard warning lights immediately!',
      zh: '无论晴天白昼还是夜晚，故障停靠都必须立即打开双闪灯，明确告知后方高速来车“我处于静止故障状态”。',
    },
    btdReference: 'BTD Chapter: Breakdown Procedure — Hazard Lights',
    difficulty: 1,
    tags: ['breakdown-sop', 'hazard-lights'],
  },
  {
    id: 'ETS-030',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'After pulling your broken-down car onto the expressway road shoulder and switching on hazard lights, what is the safest protocol for you and your passengers?',
      zh: '将抛锚车辆停上快速公路路肩并打开双闪灯后，你和车上所有乘客最安全的撤离与等待方式是什么？',
    },
    options: [
      {
        en: 'Everyone exits carefully via the LEFT-side doors (away from traffic) and waits well behind the roadside safety guardrail — NEVER remain seated inside the car!',
        zh: '所有人统一从远离车流的“左侧车门”小心下车，迅速撤离到路边金属防撞护栏（Guardrail）外侧安全处等待——严禁留在车内吹空调干等！',
      },
      {
        en: 'Remain buckled inside the air-conditioned cabin until the tow truck arrives.',
        zh: '全员系好安全带留在车内吹空调，等拖车到了再下车。',
      },
      {
        en: 'Stand 5 metres behind the rear boot waving a handkerchief at approaching lorries.',
        zh: '站在车尾正后方 5 米处挥手帕提醒驶来的大货车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Distracted drivers occasionally drift onto the road shoulder at 80–90 km/h! Exiting through the RIGHT driver’s door steps straight into live traffic; always climb/exit out the LEFT doors and stand behind the metal guardrail.',
      zh: '保命黄金SOP！右舵车右侧车门紧贴 90 km/h 呼啸而过的货车，严禁直接推右门下车或留在车里等死！全员应从【左侧车门】下车，跨到护栏后方安全地带再打电话叫救援！',
    },
    cnDriverTrap: {
      en: 'Door-side inversion! In China (RHT), passengers exit via RIGHT doors onto the shoulder; in Singapore (LHT), the shoulder is on the LEFT, so everyone exits via the LEFT doors!',
      zh: '下车开门方向镜像！国内坏在高速应急道是从右侧车门下车上护栏；新加坡路肩在左边，必须从【左侧车门】下车撤到左护栏外，推右门就是直接迈进高速主车道！',
    },
    btdReference: 'BTD Chapter: Expressway Breakdown — Passenger Evacuation',
    difficulty: 2,
    tags: ['breakdown-sop', 'guardrail', 'left-doors', 'cn-trap'],
  },
  {
    id: 'ETS-031',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'According to Singapore’s Basic Theory of Driving, if your vehicle breaks down on a road and you place a portable reflective red warning triangle behind it, at least how far behind your vehicle should it be placed?',
      zh: '根据新加坡《基本驾驶理论》（BTD）官方教材，车辆发生故障停靠在道路上放置便携式红色反光三角警示牌时，至少应放在车尾后方多少米处？',
    },
    options: [
      {
        en: 'At least 5 metres behind the vehicle.',
        zh: '车尾后方至少 5 米处。',
      },
      {
        en: 'At least 150 metres behind the vehicle on every street.',
        zh: '无论什么街道都必须放在 150 米处。',
      },
      {
        en: 'At least 20 metres behind the vehicle.',
        zh: '车尾后方至少 20 米处（At least 20 metres）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Official SG BTT exact number: place the reflective warning triangle AT LEAST 20 metres behind your broken-down vehicle so approaching drivers have advance notice before reaching your car.',
      zh: '必背新加坡 BTT 精确数字题！国内科目一考普通路 50–100 米、高速 150 米；而新加坡官方 BTD 教材的标准答案固定为：至少 20 米（At least 20 metres）！（且在快速公路上严禁在高速车道冒险远走，优先撤到护栏后拨打 EMAS）。',
    },
    cnDriverTrap: {
      en: 'Number difference vs China 科目一! China tests 50–100m (ordinary) / 150m (highway). Singapore BTT specifically tests “at least 20 metres” behind the vehicle!',
      zh: '数字千万别背串成国内的 50米/150米！新加坡 BTT 考题看到三角警示牌距离，认准官方标准数字：至少 20 米（20 metres）！',
    },
    btdReference: 'BTD Chapter: Breakdown — Warning Triangle (20m)',
    difficulty: 2,
    tags: ['warning-triangle', '20-metres', 'exact-number', 'cn-trap'],
  },
  {
    id: 'ETS-032',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Your front-right tyre punctures and deflates on an expressway, and you pull onto the narrow left road shoulder. Should you squat beside the right side of the car to jack it up and change the spare tyre yourself?',
      zh: '在快速公路上你的右前轮爆胎漏气，你把车停到了狭窄的左侧路肩上。此时你应该蹲在车身右侧（靠近主车道一侧）自己支千斤顶换备胎吗？',
    },
    options: [
      {
        en: 'Yes — drivers are legally required to change punctured tyres within 15 minutes.',
        zh: '应该——法律规定爆胎必须在 15 分钟内自行换好。',
      },
      {
        en: 'No — NEVER attempt DIY tyre changes or complex repairs on an expressway road shoulder! Move behind the guardrail and call EMAS (1800-2255-582) to tow the vehicle to a safe location first.',
        zh: '绝对不要——严禁在快速公路路肩自行换胎或钻车底修车！应立即撤至护栏外拨打 LTA EMAS（1800-2255-582）免费拖至安全停车场后再换胎或补胎！',
      },
      {
        en: 'Yes, if a passenger stands in Lane 3 holding an umbrella to shield you.',
        zh: '可以，只要让同伴撑把伞站在第3车道帮你挡车就行。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Changing a wheel or tinkering under the bonnet on an expressway shoulder puts your body inches away from 90 km/h lorries. Official SPF & LTA SOP: NEVER do DIY repairs on expressways — let EMAS tow you off safely!',
      zh: '在快速公路路肩蹲着换右侧轮胎，后背离 90 km/h 飞驰的重型货车不到半米，曾多次发生惨痛伤亡！新加坡官方铁律：高速抛锚/爆胎绝不自己动手修换，撤到护栏后等 EMAS 免费拖下高速再处理！',
    },
    btdReference: 'BTD Chapter: Expressway Breakdown — No DIY Repairs',
    difficulty: 1,
    tags: ['breakdown-sop', 'no-diy-repairs', 'emas'],
  },
  {
    id: 'ETS-033',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'If your vehicle breaks down abruptly in a middle lane of an expressway and cannot move at all, what must you NEVER do?',
      zh: '如果你的车辆在快速公路中间行车道突然彻底趴窝无法移动，下列哪件事是“绝对严禁”去做的？',
    },
    options: [
      {
        en: 'Never stand behind or beside the vehicle in live lanes trying to push it or wave down fast-moving traffic!',
        zh: '绝不可站在高速车流穿梭的行车道内车尾后方推车，或站在路中间挥手拦车！',
      },
      {
        en: 'Never switch on your hazard warning lights.',
        zh: '绝不可打开双闪危险警示灯。',
      },
      {
        en: 'Never call 999 Traffic Police or LTA EMAS.',
        zh: '绝不可拨打 999 交警或 EMAS 救援电话。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Standing behind a stalled car in a live expressway lane or trying to push it across fast lanes is fatal. Switch on hazard lights immediately, call 999 / EMAS at once, and evacuate behind the guardrail only when there is a completely clear, safe break.',
      zh: '车停在高速行车道中间时，站在车后推车或招手会被后车直接撞击挤压！必须第一时间开双闪、报警/呼叫 EMAS 控制车道信号（打红叉），切勿在车流中肉身挡车或推车。',
    },
    btdReference: 'BTD Chapter: Stalled Vehicle in Live Lane',
    difficulty: 2,
    tags: ['stalled-vehicle', 'expressway-emergency'],
  },
  {
    id: 'ETS-034',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When an ambulance or SCDF fire engine approaches from behind on a busy expressway with sirens wailing and red/blue lights flashing, how must drivers respond?',
      zh: '在繁忙的快速公路上，后方有救护车或民防部队（SCDF）消防车拉响警笛、闪烁警示灯驶近时，前方车辆必须如何应对？',
    },
    options: [
      {
        en: 'Slam the brakes immediately in Lane 1 so the ambulance has to weave left.',
        zh: '立即在第1车道原地急刹停死，让救护车自己往左绕。',
      },
      {
        en: 'Accelerate behind the ambulance to draft through traffic faster.',
        zh: '趁救护车开道后紧贴其车尾跟车快速冲过拥堵段。',
      },
      {
        en: 'Stay calm, check mirrors and blind spots, signal clearly, and pull safely to the left (or clear a corridor) to give unimpeded passage — never tailgate the emergency vehicle afterwards!',
        zh: '保持冷静，看镜查盲区并打转向灯，安全有序向左避让腾出通道——救护车通过后严禁尾随借道抢行！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Yield promptly and predictably by signalling and moving left out of Lane 1 (or forming an emergency corridor in jams) without erratic braking, and never tailgate an emergency vehicle.',
      zh: '听到警笛看到闪灯应提前看镜打灯向左让出快车道（拥堵时向两侧分流让出通道），动作平顺清晰切忌突然急刹，且严禁跟在救护车屁股后面蹭道！',
    },
    btdReference: 'BTD Chapter: Giving Way to Emergency Vehicles',
    difficulty: 1,
    tags: ['emergency-vehicles', 'expressway', 'give-way'],
  },
  {
    id: 'ETS-035',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Scanning well ahead on an expressway, you spot a burst tyre tread lying in the middle of your lane 150 metres ahead. Why does maintaining a proper following distance help you handle this safely?',
      zh: '在快速公路远眺前方时，你提前发现本车道前方 150 米处掉着一大块卡车爆胎胶皮。为什么平日保持充足跟车距离能帮你在此时化险为夷？',
    },
    options: [
      {
        en: 'Only cars with 10-second gaps have power steering enabled.',
        zh: '只有留出 10 秒车距的车才有转向助力。',
      },
      {
        en: 'You see the road hazard early instead of having it pop out suddenly from beneath the bumper of a car you were tailgating, giving time for MSB checks and smooth avoidance!',
        zh: '跟车不贴尾才不会被前车挡死视线，能及早发现路面障碍物并从容看镜变道或平顺降速，避免最后一秒惊慌猛打方向失控翻车！',
      },
      {
        en: 'Tyre debris evaporates before you reach it.',
        zh: '轮胎碎片会在你到达前自动蒸发。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Tailgaters only see road debris at the split second it emerges from under the car ahead, causing violent panic swerves at 90 km/h. Safe spacing gives early sightlines and calm reaction time.',
      zh: '紧贴前车行驶时，前车骑跨躲过的障碍物会在距离你车头几米处突然闪现，高速猛打方向极易失控撞栏；保持两秒/四秒距离才能提前预判从容避险。',
    },
    btdReference: 'BTD Chapter: Hazard Perception on Expressways',
    difficulty: 2,
    tags: ['debris', 'following-distance', 'hazard-perception'],
  },
  {
    id: 'ETS-036',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Overhead electronic lane-control signs on an expressway or tunnel display a glowing RED CROSS (✕) above your current lane and green downward arrows (↓) above adjacent lanes. What must you do?',
      zh: '快速公路或隧道上方的电子车道指示屏在你当前车道正上方亮起“红色叉号（✕）”，而相邻车道亮绿色下箭头（↓）。你必须怎么做？',
    },
    options: [
      {
        en: 'Check mirrors and blind spot, signal, and move safely out of the Red Cross lane into an open green-arrow lane immediately — the lane ahead is closed!',
        zh: '立即观察后视镜与盲区、打转向灯，安全变入亮绿箭头的开放车道——红叉代表本车道前方已封闭（有事故、抛锚车或抢修）！',
      },
      {
        en: 'Continue in the Red Cross lane until you physically reach cones.',
        zh: '继续在红叉车道里高速往前开，直到亲眼看见雪糕筒再变道。',
      },
      {
        en: 'Stop immediately right beneath the overhead gantry.',
        zh: '直接在电子龙门架正下方一脚急刹停死。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A Red Cross (✕) on an overhead Lane Use Sign is a mandatory prohibition indicating the lane is closed ahead (often due to a stalled car or crash crew). Vacate that lane promptly and safely!',
      zh: '头顶车道控制灯亮起红叉（✕）代表前方该车道已封闭（极可能有事故车或救援人员在正前方），严禁继续占用红叉车道硬开，须立即安全并入绿箭头车道。',
    },
    btdReference: 'BTD Chapter: Expressway & Tunnel Lane Control Signals',
    difficulty: 1,
    tags: ['red-cross-signal', 'lane-closure', 'expressway-tunnels'],
  },
  {
    id: 'ETS-037',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'At 2:00 PM on a sunny afternoon, you are about to enter the Kallang–Paya Lebar Expressway (KPE) tunnel. Which vehicle lights MUST be switched on?',
      zh: '下午 2 点晴天，你即将驶入加冷—巴耶利峇快速公路（KPE）地下隧道。进隧道时必须开启什么车灯？',
    },
    options: [
      {
        en: 'Full high-beam headlights so tunnel walls reflect brightly.',
        zh: '开启远光灯（高灯），照亮整个隧道墙壁。',
      },
      {
        en: 'Hazard warning lights throughout the entire tunnel.',
        zh: '全程开启双闪危险警示灯通过隧道。',
      },
      {
        en: 'Dipped headlights (low beam), regardless of the time of day.',
        zh: '无论白天还是夜晚，进入任何隧道都必须开启近光灯（Dipped Headlights）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Singapore tunnel rules mandate switching on dipped (low-beam) headlights BEFORE entering any tunnel, 24 hours a day. Never use high beams (dazzles others) or parking/sidelights alone, and never drive with hazard lights on!',
      zh: '隧道行车必考铁律：无论大白天还是夜间，进入隧道前必须开启近光灯（Dipped headlights）！严禁开远光灯晃眼，严禁只开示宽小灯，也严禁无故障开双闪行驶！',
    },
    btdReference: 'BTD Chapter: Tunnel Driving Rules — Headlights',
    difficulty: 1,
    tags: ['tunnel-rules', 'dipped-headlights'],
  },
  {
    id: 'ETS-038',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'You are wearing dark polarised sunglasses while driving in bright sunshine towards an expressway tunnel entrance. What should you do before entering the tunnel?',
      zh: '你在烈日下戴着深色墨镜驾车接近快速公路隧道入口。在驶入隧道前你应该做什么？',
    },
    options: [
      {
        en: 'Keep the dark sunglasses on so tunnel ceiling lamps do not bother your eyes.',
        zh: '继续戴着深色墨镜，防止隧道顶灯刺眼。',
      },
      {
        en: 'Remove your sunglasses safely before entering so your eyes adjust rapidly to the darker tunnel interior without a “black-hole” blind moment.',
        zh: '在进入隧道前安全摘下墨镜，让眼睛迅速适应较暗的隧道内部光线，避免刚进洞口瞬间“眼前一黑”看不清前车！',
      },
      {
        en: 'Close one eye for 10 seconds after entering.',
        zh: '进隧道后闭上一只眼睛坚持 10 秒。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Entering a tunnel from glaring tropical sunlight causes temporary dark-adaptation lag (“black-hole effect”); wearing dark sunglasses worsens this severely and can make you miss slowed traffic just inside the portal.',
      zh: 'BTD 隧道安全贴士！从赤道强光冲入隧道存在“黑洞效应”暗适应延迟，戴着深色墨镜进洞会导致好几秒几乎看不清洞口内缓行的车尾，进洞前应提前摘下墨镜！',
    },
    btdReference: 'BTD Chapter: Tunnel Driving — Vision Adaptation',
    difficulty: 2,
    tags: ['tunnel-rules', 'sunglasses', 'vision'],
  },
  {
    id: 'ETS-039',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Inside a road tunnel where lanes are separated by continuous white lines (or double white lines), a driver ahead is going 5 km/h below the tunnel limit. What must you do?',
      zh: '在车道之间画有白色实线（或双白实线）的地下隧道内，前车车速比隧道限速慢了 5 km/h。你必须怎么做？',
    },
    options: [
      {
        en: 'Remain patiently in your own lane at a safe following distance — crossing continuous white lines to change lanes or overtake inside tunnels is strictly prohibited!',
        zh: '耐心留在本车道并保持安全跟车距离——严禁跨越隧道内的白色实线变道或超车！',
      },
      {
        en: 'Cross the solid white line briskly to overtake before the next camera.',
        zh: '趁没到下一个探头，快速压实线变道超车。',
      },
      {
        en: 'Flash high beams and honk repeatedly inside the tunnel.',
        zh: '在隧道内连续闪远光灯并长按喇叭催促。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Tunnel collisions are catastrophic due to confined walls and fire risk; never cross continuous white lines to overtake, never tailgate, and never use high beams or unnecessary horn blasts inside tunnels.',
      zh: '封闭隧道内一旦发生刮擦追尾极易引发火灾和全洞瘫痪，隧道实线区绝对禁止变道超车（扣 4 分 + 罚款），请稳守本道保持安全车距。',
    },
    btdReference: 'BTD Chapter: Tunnel Driving — Lane Discipline',
    difficulty: 1,
    tags: ['tunnel-rules', 'no-lane-change', 'continuous-white-line'],
  },
  {
    id: 'ETS-040',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'What are the typical posted speed limits inside major Singapore expressway tunnels (such as KPE, MCE, and CTE tunnels)?',
      zh: '新加坡主要快速公路地下隧道（如 KPE、MCE、CTE 隧道）内部通常设定的最高限速是多少？',
    },
    options: [
      {
        en: '90 km/h to 110 km/h.',
        zh: '90 km/h 至 110 km/h。',
      },
      {
        en: '40 km/h at all times.',
        zh: '全天候统一 40 km/h。',
      },
      {
        en: '70 km/h or 80 km/h as indicated on static signs and overhead electronic Variable Speed Limit signs (never 90 km/h).',
        zh: '按标志牌或头顶电子可变限速屏显示，通常为 70 km/h 或 80 km/h（绝不是地面高速默认的 90 km/h）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Expressway tunnels in Singapore have lower statutory limits than open 90 km/h stretches — typically 70 km/h or 80 km/h (and enforced heavily by tunnel average/spot speed cameras!). Always obey overhead electronic speed signs.',
      zh: '实战高频扣分点！地面快速公路可能限速 90 km/h，但一进 KPE / MCE / CTE 隧道限速普遍降为 70 km/h 或 80 km/h，且隧道内测速探头极密，务必盯紧头顶电子限速圆牌！',
    },
    btdReference: 'BTD Chapter: Tunnel Speed Limits',
    difficulty: 2,
    tags: ['tunnel-speed-limit', '70-80-kmh', 'speed-cameras'],
  },
  {
    id: 'ETS-041',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Why are motorists advised to keep their car FM radio switched on when driving through long underground expressway tunnels like the KPE or MCE?',
      zh: '驶经 KPE 或 MCE 等长距离地下快速公路隧道时，为什么官方建议驾驶员开启车载 FM 收音机？',
    },
    options: [
      {
        en: 'FM radio waves boost GPS satellite reception underground.',
        zh: 'FM 广播电波能增强地下卫星导航信号。',
      },
      {
        en: 'In an emergency (such as a tunnel fire or evacuation), LTA’s tunnel operations centre can break into local FM frequencies to broadcast real-time safety instructions!',
        zh: '一旦隧道内发生火灾或重大紧急事故，LTA 隧道控制中心可切入全部本地 FM 广播频段，直接向车内播报实时逃生与调度指令！',
      },
      {
        en: 'It prevents the car battery from overcharging.',
        zh: '可以防止汽车电瓶过度充电。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Singapore’s expressway tunnels feature emergency radio re-broadcast systems capable of overriding FM channels inside the tunnel to deliver critical safety and evacuation guidance.',
      zh: '新加坡大型地下隧道装有紧急广播切入系统，紧急情况下控制中心能切断普通音乐节目，通过所有本地 FM 电台频道向隧道内全体司机喊话指挥疏散！',
    },
    btdReference: 'BTD Chapter: Tunnel Emergency Systems — Radio',
    difficulty: 2,
    tags: ['tunnel-rules', 'fm-radio', 'emergency'],
  },
  {
    id: 'ETS-042',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'A serious fire breaks out ahead inside an underground road tunnel, and overhead signs / radio broadcasts instruct all motorists to abandon their vehicles and evacuate immediately. What must you do with your vehicle before walking to the emergency exit?',
      zh: '地下公路隧道前方发生严重火灾，电子屏与广播指令全体人员立即弃车撤离逃生。在走向绿色紧急逃生门之前，你应当如何处置自己的车辆？',
    },
    options: [
      {
        en: 'Pull to the side (leaving a clear path for fire engines), switch OFF the engine, and leave the keys/fob INSIDE the unlocked vehicle so emergency responders can move it if needed.',
        zh: '靠边停放（让出中间消防通道），将发动机熄火，不锁车门并将车钥匙留在车内以便消防员必要时移车，随后迅速从最近的紧急出口撤离！',
      },
      {
        en: 'Park diagonally across two lanes, lock all doors, and carry your luggage bags out.',
        zh: '把车斜停锁死车门、拔走钥匙，再打开后备箱慢慢搬行李箱撤离。',
      },
      {
        en: 'Attempt a 3-point turn and drive backwards against queued traffic towards the tunnel entrance.',
        zh: '在隧道里原地掉头，迎着后面堵满的车队逆行往洞口冲。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Official tunnel fire evacuation protocol: pull aside leaving emergency access clear, turn OFF the engine, leave keys inside the unlocked car so SCDF crews can shift obstructing vehicles, and evacuate immediately on foot via green Emergency Exit doors.',
      zh: '隧道火灾弃车逃生标准答案：靠边留出救援通道 → 熄火 → 钥匙留车内且不锁车（方便民防消防队挪车开路）→ 不贪恋财物立即从最近的人行横通道逃生门撤离！',
    },
    btdReference: 'BTD Chapter: Tunnel Fire & Evacuation SOP',
    difficulty: 3,
    tags: ['tunnel-fire', 'evacuation-sop'],
  },
  {
    id: 'ETS-043',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Your car begins emitting thick smoke from under the bonnet while you are near the exit of a tunnel and the vehicle can still move safely. What is the best action?',
      zh: '在接近隧道出口附近时，你的引擎盖下突然冒出浓烟，但车辆目前仍能受控行驶。此时最妥当的做法是什么？',
    },
    options: [
      {
        en: 'Stop immediately inside the middle of the tunnel so rain outside won’t touch the bonnet.',
        zh: '立即停在封闭隧道正中间，免得出去淋雨。',
      },
      {
        en: 'Switch off your headlights and reverse towards the entrance.',
        zh: '关掉大灯往隧道入口方向倒车。',
      },
      {
        en: 'If possible and safe, drive the vehicle OUT of the tunnel into the open air first, pull onto the left shoulder away from traffic, switch off the engine, and evacuate!',
        zh: '只要条件允许且安全，优先尽量把冒烟车辆“驶出封闭隧道”到露天开阔处，再靠左路肩停稳熄火、全员撤离报警！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A vehicle fire in the open air is vastly less deadly than smoke filling an enclosed underground tunnel! Always drive a smoking vehicle out of the tunnel if you can safely reach the exit; if it stalls inside, pull aside, switch off engine, turn on hazard lights, and use the SOS phone/alarm.',
      zh: '封闭隧道内最怕浓烟窒息！若车辆冒烟但仍能开动且距洞口不远，第一优选是尽快把车开出隧道外露天路肩再停下熄火；若实在动不了停在洞内，则靠边熄火开双闪、按隧道火警钮撤离。',
    },
    btdReference: 'BTD Chapter: Vehicle Fire in Tunnel',
    difficulty: 2,
    tags: ['tunnel-fire', 'smoke', 'emergency'],
  },
  {
    id: 'ETS-044',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Inside a road tunnel, traffic slows down ahead. Which of the following actions is prohibited?',
      zh: '在地下公路隧道内遇到前方车流缓行时，下列哪项行为是被禁止的？',
    },
    options: [
      {
        en: 'Keeping at least a 2-second (or 4-second) gap from the vehicle in front.',
        zh: '与前车保持至少 2 秒（或 4 秒）的安全车距。',
      },
      {
        en: 'Stopping unnecessarily, reversing, making a U-turn, or sounding the horn impatiently.',
        zh: '无故停车、倒车、掉头，或不耐烦地乱按喇叭。',
      },
      {
        en: 'Keeping dipped headlights switched on while queuing.',
        zh: '排队缓行时继续保持近光灯开启。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Inside tunnels, stopping (except in genuine traffic stops or breakdowns), reversing, U-turning, and unnecessary horning (which echoes loudly and causes panic) are strictly forbidden.',
      zh: '隧道内严禁无故停车、倒车、掉头，且封闭空间回音剧烈，非紧急避险严禁乱按喇叭制造恐慌。',
    },
    btdReference: 'BTD Chapter: Tunnel Driving Prohibitions',
    difficulty: 1,
    tags: ['tunnel-rules', 'prohibitions'],
  },
  {
    id: 'ETS-045',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'What sudden environmental change must you be prepared for right as you emerge from a long underground tunnel like the KPE?',
      zh: '当你刚驶出像 KPE 这样的长距离地下隧道出口时，必须提前做好应对哪种突发环境变化的准备？',
    },
    options: [
      {
        en: 'Blinding equatorial sunlight glare OR a sudden heavy tropical rainstorm with wet, slippery asphalt right outside the portal (even when it was dry when you entered!).',
        zh: '洞口外刺眼的赤道强光眩目，或者进洞时还是晴天、出洞口却正下瓢泼大雨导致路面突然湿滑积水！',
      },
      {
        en: 'Driving direction switching from left-hand to right-hand.',
        zh: '出隧道后行车方向由靠左变成靠右。',
      },
      {
        en: 'Mandatory snow-chain checkpoints.',
        zh: '强制防滑铁链检查站。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore’s tropical weather, a 10-km tunnel like KPE can be sunny at one end and experiencing a torrential storm at the other! Never accelerate blindly at a tunnel exit — watch for glare, crosswinds, and wet roads.',
      zh: '新加坡阵雨局地性极强，进 KPE 隧道时艳阳高照、出洞口外面倾盆大雨且前车急刹排队非常常见！临近隧道出口切忌盲目猛踩油门，须防强光晃眼与突遇积水湿滑！',
    },
    btdReference: 'BTD Chapter: Exiting Tunnels Safely',
    difficulty: 2,
    tags: ['tunnel-exit', 'rain', 'glare'],
  },
  {
    id: 'ETS-046',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'What is the default maximum speed limit on built-up / unmarked roads in Singapore where NO speed limit sign is displayed?',
      zh: '在新加坡没有竖立任何限速标志牌的普通市政/建成区道路上，法定默认最高限速是多少？',
    },
    options: [
      {
        en: '60 km/h.',
        zh: '60 km/h。',
      },
      {
        en: '40 km/h.',
        zh: '40 km/h。',
      },
      {
        en: '50 km/h.',
        zh: '50 km/h。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Unless road signs indicate a higher (e.g. 60 or 70 km/h) or lower (e.g. 40 km/h) speed limit, the statutory default speed limit on all Singapore roads is 50 km/h.',
      zh: '必背基础数字！除非现场限速牌另有标明（如 60、70 或 40 km/h），新加坡所有普通道路的法定默认最高限速一律为 50 km/h！',
    },
    btdReference: 'BTD Chapter: Speed Limits — Default Built-Up Limit',
    difficulty: 1,
    tags: ['speed-limit', '50-kmh', 'exact-number'],
  },
  {
    id: 'ETS-047',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'For a passenger car, what is the default maximum speed limit on Singapore expressways unless a lower speed limit (such as 80 km/h or 70 km/h) is posted?',
      zh: '对于普通小轿车而言，在没有标明更低限速（如 80 km/h 或 70 km/h）的路段，新加坡快速公路的法定最高限速是多少？',
    },
    options: [
      {
        en: '120 km/h.',
        zh: '120 km/h。',
      },
      {
        en: '90 km/h.',
        zh: '90 km/h。',
      },
      {
        en: '110 km/h.',
        zh: '110 km/h。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The maximum speed limit on Singapore expressways is 90 km/h (and many urban stretches are signed at 80 km/h or 70 km/h) — NEVER 110 or 120 km/h!',
      zh: '中国老司机严防超速！国内高速公路默认最高 120 km/h；新加坡全境最高限速封顶就是 90 km/h（市区段如 CTE 等更常只有 80 km/h）！在新加坡开 120 km/h 已超速 30–40 km/h，直接面临高额扣分与重罚！',
    },
    cnDriverTrap: {
      en: 'Do NOT bring China’s 120 km/h highway habit to Singapore! Singapore’s highest expressway limit anywhere on the island is 90 km/h (often 80 km/h)!',
      zh: '千万别按国内高速 120 km/h 开！新加坡全岛快速公路最高只到 90 km/h（很多路段仅限 80 km/h），开到 120 属于严重超速！',
    },
    btdReference: 'BTD Chapter: Expressway Speed Limits (90 km/h)',
    visualId: 'sign-expressway-start',
    difficulty: 1,
    tags: ['expressway-speed-limit', '90-kmh', 'exact-number', 'cn-trap'],
  },
  {
    id: 'ETS-048',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When you enter a road stretch marked with this “School Zone” sign and red high-skid-resistance surfacing on the carriageway, what speed limit applies?',
      zh: '当你驶入竖有此“学校区（School Zone）”标志且路面铺设红色防滑涂层的路段时，适用的限速是多少？',
    },
    options: [
      {
        en: '40 km/h (and scheduled traffic offences committed inside carry 2 additional demerit points!).',
        zh: '40 km/h（且在学校区内犯下规定交通违例将被额外加扣 2 分！）。',
      },
      {
        en: '50 km/h except during exam week.',
        zh: '50 km/h，仅在期末考试周减速。',
      },
      {
        en: '20 km/h only when children are standing in the middle of the lane.',
        zh: '20 km/h，仅当有学童站在马路正中央时生效。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'School Zones enforce a 40 km/h speed limit (highlighted by red road surfacing and flashing amber lights on enhanced signs during peak school hours) and impose +2 extra demerit points on traffic offences.',
      zh: '新加坡学校区（School Zone）标准限速为 40 km/h，地面常涂有醒目的红色高防滑路面，且在区内超速或违例会在原扣分基础上额外多扣 2 分！',
    },
    btdReference: 'BTD Chapter: School Zones (40 km/h & +2 Demerit Points)',
    visualId: 'sign-school-zone',
    difficulty: 1,
    tags: ['school-zone', '40-kmh', 'extra-demerit-points'],
  },
  {
    id: 'ETS-049',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'What is a “Silver Zone” in Singapore residential estates, and what speed limit rule applies inside it?',
      zh: '新加坡组屋住宅区常见的“乐龄安全区（Silver Zone）”是什么，区内适用什么限速规则？',
    },
    options: [
      {
        en: 'A toll-free parking zone for silver-coloured cars with a 60 km/h limit.',
        zh: '供银色轿车免费停车的区域，限速 60 km/h。',
      },
      {
        en: 'A daytime-only restriction that reverts to 50 km/h after 7:00 PM.',
        zh: '仅限白天生效的区域，晚 7 点后恢复 50 km/h。',
      },
      {
        en: 'A senior-friendly traffic-calming zone (with chicanes & pinch points) where a reduced limit of 40 km/h (or 30 km/h where signed) applies 24/7 at ALL times!',
        zh: '专为保护年长居民设立的交通宁静区（含微弯减速道与收窄过街岛），限速 40 km/h（部分新设区标明 30 km/h），且全天 24 小时持续生效！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Silver Zones protect elderly pedestrians using narrower lanes, chicanes, and a 24/7 speed limit of 40 km/h (or 30 km/h as posted on gateway signs). Offences inside carry +2 extra demerit points!',
      zh: '乐龄安全区（Silver Zone）专为保护行动缓慢的年长行人设计，标准限速 40 km/h（部分新街区明确标示 30 km/h），全天候 24 小时有效，区内违例同样加重多扣 2 分！',
    },
    btdReference: 'BTD Chapter: Silver Zones',
    visualId: 'sign-silver-zone',
    difficulty: 2,
    tags: ['silver-zone', '40-kmh', 'elderly-safety'],
  },
  {
    id: 'ETS-050',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'A driver on a 1-year probationary licence (P-plate) beats a red light inside a School Zone or Silver Zone. Given that beating a red light normally carries 12 demerit points and School/Silver Zones add extra points, what happens?',
      zh: '一名处于 1 年试用期（贴三角 P 牌）的驾驶员在“学校区”或“乐龄安全区”内闯了一次红灯。已知普通闯红灯扣 12 分，结合该区域加重处罚规则，结果会怎样？',
    },
    options: [
      {
        en: 'They receive 12 points and keep their licence with 0 buffer left.',
        zh: '只扣 12 分，刚好卡在临界线上保住驾照。',
      },
      {
        en: 'School/Silver Zones add +2 extra demerit points, bringing that SINGLE offence to 14 points (> 12 limit) — triggering immediate REVOCATION of their probationary licence!',
        zh: '学校区/乐龄安全区会额外加扣 2 分，使这一次违章直接飙升至 14 分（超过 12 分上限）——当场触发试用期驾照吊销！',
      },
      {
        en: 'Extra points apply only on weekday mornings.',
        zh: '额外加分只在周一至周五上午生效。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Real-world P-plate killer! Scheduled offences in a School Zone or Silver Zone incur +2 additional demerit points. 12 + 2 = 14 points > 12 points -> instant revocation of your converted QDL from a single mistake!',
      zh: '换证新手必背保命算术题！普通路口闯红灯扣 12 分还能剩最后一口气，但在学校区或乐龄安全区内闯红灯直接 12 + 2 = 14 分（超过 12 分红线），一次违章直接吊销辛苦换来的新加坡驾照！',
    },
    cnDriverTrap: {
      en: 'One single mistake inside a School Zone or Silver Zone (12 + 2 = 14 pts) revokes a converted Singapore licence permanently (requiring full $3,000 learner re-test after 1 year)!',
      zh: '转换驾照首年千万敬畏红地面的学校区与乐龄安全区！区内附加 +2 分机制意味着一次红灯（14分）就直接把驾照彻底作废，无法二次换证！',
    },
    btdReference: 'BTD Chapter: Enhanced Penalties in School & Silver Zones (+2 Points)',
    visualId: 'sign-school-zone',
    difficulty: 3,
    tags: ['school-zone', 'silver-zone', 'p-plate-revocation', '14-points', 'cn-trap'],
  },
  {
    id: 'ETS-051',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'You are driving a commercial vehicle whose statutory vehicle speed limit plate reads “60 km/h” along an expressway stretch where road signs show “90 km/h”. What is the maximum speed you may legally drive?',
      zh: '你驾驶一辆车尾贴有法定限速“60 km/h”圆牌的商用货车，行驶在路牌限速“90 km/h”的快速公路上。你合法允许的最高车速是多少？',
    },
    options: [
      {
        en: '60 km/h — you must always obey whichever is LOWER between the vehicle’s speed limit and the road’s speed limit.',
        zh: '60 km/h —— 必须始终遵守“车辆本身限速”与“道路标志限速”两者中较低的那一个！',
      },
      {
        en: '90 km/h, because expressway road signs override vehicle speed plates.',
        zh: '90 km/h，因为快速公路路牌效力高于车身限速牌。',
      },
      {
        en: '75 km/h, which is the average of 60 km/h and 90 km/h.',
        zh: '75 km/h，取 60 与 90 的平均值。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'BTT golden rule for dual speed limits: ALWAYS comply with whichever limit is LOWER — the vehicle speed limit (60 km/h here) or the road speed limit.',
      zh: 'BTT 双重限速必考口诀：车限速与路限速不一致时，永远取更低值（Whichever is lower）！路限 90、车限 60，最高只能开 60 km/h。',
    },
    btdReference: 'BTD Chapter: Vehicle vs Road Speed Limits',
    difficulty: 1,
    tags: ['heavy-vehicle', '60-kmh', 'whichever-is-lower'],
  },
  {
    id: 'ETS-052',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'That same commercial goods vehicle (fitted with a “60 km/h” vehicle speed limit label) turns off into a School Zone posted at “40 km/h”. What is its maximum legal speed now?',
      zh: '同一辆贴有“60 km/h”车身限速牌的商用货车，拐进了一段标示限速“40 km/h”的学校区道路。此时它的最高合法车速是多少？',
    },
    options: [
      {
        en: '60 km/h, matching the label on the back of the lorry.',
        zh: '60 km/h，以货车车尾贴的限速牌为准。',
      },
      {
        en: '50 km/h.',
        zh: '50 km/h。',
      },
      {
        en: '40 km/h — because the road limit (40 km/h) is lower than the vehicle limit (60 km/h).',
        zh: '40 km/h —— 因为此时道路限速（40 km/h）低于车辆限速（60 km/h），仍须遵守较低值！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A 60 km/h vehicle speed label is a ceiling, never an entitlement to exceed lower road limits such as a 40 km/h School Zone or 50 km/h built-up street.',
      zh: '车身 60 km/h 只是该车在任何高等级公路上的封顶上限；进入限速 50 km/h 街道或 40 km/h 学校区时，自然必须服从更低的 40 km/h 道路限速！',
    },
    btdReference: 'BTD Chapter: Vehicle vs Road Speed Limits',
    difficulty: 1,
    tags: ['heavy-vehicle', 'school-zone', 'whichever-is-lower'],
  },
  {
    id: 'ETS-053',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'An expressway stretch displays an “80 km/h” speed limit sign, but heavy rain has reduced visibility to 40 metres and water is pooling on the surface. How should you interpret the 80 km/h sign?',
      zh: '某段快速公路竖有“80 km/h”限速标志，但此时暴雨倾盆，能见度不足 40 米且路面有明显积水。你应如何理解这块 80 km/h 标志？',
    },
    options: [
      {
        en: 'You must maintain 80 km/h so you do not fail for driving slowly.',
        zh: '必须硬着头皮保持 80 km/h，否则算低速违章。',
      },
      {
        en: '80 km/h is the legal MAXIMUM under ideal dry conditions, NOT a target speed — you must reduce speed well below 80 km/h to match visibility and wet grip!',
        zh: '80 km/h 仅是理想良好路况下的“最高法定上限”，绝非强制目标速度——暴雨路滑能见度低时必须主动大幅降速！',
      },
      {
        en: 'Switch on high-beam headlights so you can keep doing 80 km/h through heavy rain.',
        zh: '打开远光灯穿透雨幕，继续以 80 km/h 飞驰。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Posted speed limits represent the upper legal ceiling, never a guaranteed safe speed in adverse weather, poor visibility, sharp curves, or dense traffic.',
      zh: '限速标志代表任何情况不可逾越的“天花板”，绝不是恶劣天气下的安全承诺！大雨积水时仍贴着 80 km/h 开极易触发水滑失控（Waterplaning）。',
    },
    btdReference: 'BTD Chapter: Adjusting Speed to Conditions',
    visualId: 'sign-slippery-road',
    difficulty: 1,
    tags: ['speed-limit-meaning', 'wet-weather', 'defensive-driving'],
  },
  {
    id: 'ETS-054',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'In Singapore, does exceeding the posted speed limit by a margin of up to 20 km/h (e.g., driving at 65 km/h in a 50 km/h zone) carry demerit points, or is there a “10–20% points-free buffer” like in Mainland China?',
      zh: '在新加坡，超速在 20 km/h 以内（例如在限速 50 km/h 路段开到 65 km/h）会被记违例扣分吗？还是像国内一样有“超速未达 10%–20% 不记分”的免扣分缓冲？',
    },
    options: [
      {
        en: 'There is NO points-free buffer tier in DIPS: exceeding the speed limit by 1–20 km/h carries 4 demerit points plus a composition fine!',
        zh: '新加坡违例记分制（DIPS）没有“超速 20% 内免记分”福利：超速 1–20 km/h 档位直接记扣 4 分并处以罚款！',
      },
      {
        en: 'Exceeding the speed limit by less than 20% only receives an SMS reminder with 0 points.',
        zh: '像国内一样，超速不到 20% 只发警告短信、扣 0 分不罚款。',
      },
      {
        en: 'Demerit points only start when you exceed the limit by more than 40 km/h.',
        zh: '只有超速超过 40 km/h 以上才开始扣分。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Under Singapore’s DIPS schedule, the very first speeding band (1 to 20 km/h above limit) already carries 4 demerit points + $150 fine (21–30 km/h = 6 pts; 31–40 km/h = 8 pts; 41–50 km/h = 12 pts)!',
      zh: '中国老司机极易吃亏的制度差异！国内近年对普通超速 10%–20% 内往往免予记分；新加坡 DIPS 第一档（超速 1–20 km/h）起手就是 4 分 + 罚款（学校/乐龄区更是 6 分）！千万别习惯性“压着限速加10%开”！',
    },
    cnDriverTrap: {
      en: 'Break the Mainland “限速+10%不扣分” habit! In Singapore, even the lowest speeding tier (1–20 km/h over) costs 4 demerit points + $150 fine (+2 extra pts in School/Silver Zones)!',
      zh: '彻底戒掉国内“限速加 10% 不扣分”的习惯！新加坡超速第一档（1–20 km/h）直接扣 4 分罚 $150，橙色测速箱与交警激光枪极准！',
    },
    btdReference: 'BTD Chapter: DIPS Speeding Demerit Points',
    difficulty: 2,
    tags: ['speeding-points', 'dips', '4-points', 'cn-trap'],
  },
  {
    id: 'ETS-055',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'Why is driving unusually slowly (for instance, 35 km/h in the middle lane of a clear 90 km/h expressway with no mechanical fault) dangerous and discouraged?',
      zh: '在畅通无阻、限速 90 km/h 的快速公路中间车道无故以 35 km/h 极低速龟速行驶，为什么非常危险且不合规？',
    },
    options: [
      {
        en: 'Low speeds polish the asphalt too smoothly.',
        zh: '低速行驶会把沥青路面磨得太光滑。',
      },
      {
        en: 'Engines overheat whenever driven below 50 km/h.',
        zh: '车速低于 50 km/h 发动机就会开锅高温。',
      },
      {
        en: 'Extreme speed differentials surprise approaching traffic, trigger sudden braking chains, and provoke risky last-second swerves and overtaking.',
        zh: '巨大的速度差会让后方高速接近的车辆猝不及防，引发连环急刹、追尾及频繁危险变道避让。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Moving far below the normal flow of an expressway creates a rolling roadblock hazard; if your vehicle cannot maintain reasonable expressway speed, keep strictly left and exit onto normal roads.',
      zh: '在快速公路上无故极低速行驶如同一块移动路障，巨大速差极易酿成惨烈追尾；若车况或状态无法适应高速车流，应靠最左道从最近出口驶离改走普通道路。',
    },
    btdReference: 'BTD Chapter: Expressway Flow & Speed Differentials',
    difficulty: 1,
    tags: ['slow-driving-hazard', 'expressway'],
  },
  {
    id: 'ETS-056',
    category: 'expressways-tunnels-speed',
    stem: {
      en: 'When driving down a long expressway slope or flyover ramp, why must you NEVER shift into Neutral (N) or hold the clutch pedal down to coast (“free-wheeling”)?',
      zh: '在快速公路长下坡或高架桥下匝道行驶时，为什么严禁挂入空挡（N挡）或长时间踩死离合器踏板空挡滑行？',
    },
    options: [
      {
        en: 'Neutral disables the air-conditioning compressor.',
        zh: '挂空挡会关掉车内冷气压缩机。',
      },
      {
        en: 'Coasting eliminates engine braking, causes vehicle speed to build up uncontrollably downhill, overworks the footbrakes, and reduces steering/traction stability.',
        zh: '空挡滑行会完全丧失发动机制动（Engine Braking），导致下坡车速失控越溜越快、脚刹过热衰退，并大幅削弱车辆转向与抓地稳定性！',
      },
      {
        en: 'Automatic gearboxes lock all four wheels instantly in Neutral.',
        zh: '自动变速箱一推入空挡四个车轮就会瞬间抱死。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Coasting in Neutral or with the clutch depressed removes engine braking and drivetrain control, making the car accelerate downhill and overloading the brakes. Always stay in an appropriate gear!',
      zh: '无论手动挡踩死离合滑行还是自动挡切 N 挡滑行，在 BTT 中都是严格禁止的危险动作——失去引擎牵制会让下坡车速失控并烧毁刹车片！',
    },
    btdReference: 'BTD Chapter: Coasting & Engine Braking',
    visualId: 'sign-steep-descent',
    difficulty: 2,
    tags: ['no-coasting', 'engine-braking', 'steep-descent'],
  },
];
