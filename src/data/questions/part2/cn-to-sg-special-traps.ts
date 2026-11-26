import { BttQuestion } from '../../../types/schema';

export const CN_TO_SG_SPECIAL_TRAPS_QUESTIONS: BttQuestion[] = [
  {
    id: 'CNS-001',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'At 1:30 AM on an empty street in Singapore, you stop at a T-junction (with no slip road) facing a circular RED traffic light and NO green arrow. You want to turn left. What is the legal rule?',
      zh: '凌晨 1:30 在新加坡空无一人的街道丁字路口（无独立辅道），前方圆盘红灯亮起且无绿色箭头灯，你想左转。法定规则是什么？',
    },
    options: [
      {
        en: 'Stop and wait behind the stop line until the light turns GREEN — turning left on red is strictly illegal at any hour and carries 12 demerit points!',
        zh: '必须停在停止线后直到绿灯亮起 —— 新加坡全天任何时段严禁无绿箭头/无辅道红灯左转，违者按闯红灯扣 12 分！',
      },
      {
        en: 'Yield to pedestrians and turn left carefully, mirroring China’s “red light right turn” rule.',
        zh: '礼让行人后直接小心左转，就像国内圆盘红灯默认允许右转一样。',
      },
      {
        en: 'After midnight, red lights allow left turns after a 3-second full stop.',
        zh: '午夜过后只要停满 3 秒即可红灯左转。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, red means STOP for ALL movements (including left turns) 24 hours a day unless a green left-turn arrow illuminates or you took an unsignalised Give-Way slip road before the lights.',
      zh: '哪怕半夜两点马路上一辆车都没有，只要没有绿色左转箭头且没走灯前独立让路辅道，红灯左转立刻被红灯相机拍下：罚款 $400 + 记扣 12 分！',
    },
    cnDriverTrap: {
      en: 'FATAL INVERSION #1: Mainland China allows “红灯右转” on circular red; do NOT mirror that into “红灯左转” in Singapore! One illegal red-light left turn = 12 demerit points (1 point away from revoking your P-plate)!',
      zh: '【科一换证头号杀手】国内习惯“圆盘红灯可右转”，千万别在新加坡自动脑补成“圆盘红灯可左转”！闯一次红灯直接 12 分，P牌首年基本一步到悬崖边！',
    },
    btdReference: 'BTD Chapter: Traffic Light Signals — No Left Turn on Red',
    visualId: 'scenario-red-light-no-left-turn',
    difficulty: 1,
    tags: ['red-light-no-left-turn', '12-points', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-002',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How can you visually distinguish a junction where you MAY turn left while the main signal is red from one where you MUST stop?',
      zh: '在新加坡路口，如何一眼区分“主信号红灯时可以左转通过”与“主信号红灯时必须停死等待”？',
    },
    options: [
      {
        en: 'Any junction with fewer than two lanes allows turning left on red.',
        zh: '只要少于两条车道的路口都允许红灯左转。',
      },
      {
        en: 'You may proceed ONLY if there is a dedicated channelised left-turn slip road separated by a triangular island BEFORE the traffic light (with Give Way markings and no red slip-lane signal), OR a lit green left-turn arrow!',
        zh: '唯有存在由三角导流岛在主红绿灯前分流出去的独立左转辅道（配倒三角让路牌/双虚线且无辅道红灯），或者主灯杆亮起绿色左转箭头时才可左转！',
      },
      {
        en: 'Whenever there is no “No Left Turn on Red” text sign, you can turn left.',
        zh: '只要没挂“禁止红灯左转”文字牌就可以直接左转。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Unlike China (where a red-light turn is allowed UNLESS a sign forbids it), Singapore forbids red-light left turns UNLESS a green arrow or physical Give-Way slip lane provides a bypass.',
      zh: '判断逻辑完全相反：国内是“没挂禁止红灯右转牌就能转”；新加坡是“没见左转绿箭头、也没走三角岛让路辅道，就绝对不能转”！',
    },
    cnDriverTrap: {
      en: 'Flip your default mental switch from “Allowed unless forbidden” (China) to “FORBIDDEN unless green arrow or Give-Way slip road” (Singapore)!',
      zh: '把大脑底层开关从国内的“法无禁止即可转”彻底切换为新加坡的“无绿箭头、无让路辅道一律停死”！',
    },
    btdReference: 'BTD Chapter: Slip Roads vs Signalised Left Turns',
    visualId: 'scenario-slip-road-filter-left',
    difficulty: 2,
    tags: ['slip-road', 'red-light-no-left-turn', 'cn-trap'],
  },
  {
    id: 'CNS-003',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'At a signalised junction in Singapore, the GREEN right-turn arrow lights up. There is NO “No U-Turn” sign, and also NO blue “U-Turn” sign. May you make a U-turn on this green arrow?',
      zh: '在新加坡某红绿灯路口，绿色右转箭头灯亮起。现场既没有挂“禁止掉头”牌，也没有挂蓝底“U-Turn”牌。你可以趁这个右转绿箭头掉头吗？',
    },
    options: [
      {
        en: 'Yes — a green right-turn arrow automatically authorises U-turns unless a No U-Turn sign is posted.',
        zh: '可以 —— 右转绿箭头亮起且无禁掉牌，默认允许掉头。',
      },
      {
        en: 'Yes, if your car is shorter than 4.8 metres.',
        zh: '可以，只要车长不超过 4.8 米即可。',
      },
      {
        en: 'No — in Singapore, a green right-turn arrow ONLY authorises turning right unless a blue “U-Turn” sign is explicitly posted at that junction!',
        zh: '绝对不可以 —— 在新加坡，即使亮起右转绿箭头，只要路口没有明确悬挂蓝底“U-Turn”允许掉头牌，掉头就属于违法行为！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Under Singapore’s Highway Code, U-turns are prohibited at ALL junctions unless an official “U-Turn” sign explicitly permits them — a green right-turn arrow without a U-Turn sign allows right turns ONLY!',
      zh: '无数中国老司机栽跟头的细节！国内左转绿箭头只要没挂禁掉牌就能顺便掉头；在新加坡，右转绿箭头只管右转，头顶或分界堤没挂蓝底 U-Turn 牌就绝不能掉头！',
    },
    cnDriverTrap: {
      en: 'FATAL INVERSION #2: In China, “左转绿灯 + 无禁掉牌 = 可掉头”. In Singapore, “右转绿箭头 + 无蓝色 U-Turn 牌 = 严禁掉头”!',
      zh: '【科一换证二号杀手】国内“左转绿灯没挂禁掉牌=随便掉头”；新加坡“右转绿箭头没挂蓝底 U-Turn 牌=严禁掉头”！找蓝牌，不找红圈牌！',
    },
    btdReference: 'BTD Chapter: U-Turn Rules — Default Prohibition',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn-default-prohibited', 'green-arrow', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-004',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Along a divided road in Singapore, you see an unmarked gap/opening in the central concrete divider (with no signs at all). May you use that opening to make a U-turn?',
      zh: '在新加坡双程分隔道路上行驶，你看到中央水泥分界堤有一处未挂任何标志牌的缺口。你可以利用这个缺口掉头吗？',
    },
    options: [
      {
        en: 'No — unmarked divider openings without a “U-Turn” sign are for side-road cross-traffic or emergency access only; U-turning there is illegal!',
        zh: '不可以 —— 凡未竖立蓝底“U-Turn”标志的中央分界堤缺口（通常仅供支路右转出车或应急使用），一律严禁掉头！',
      },
      {
        en: 'Yes — gaps in central dividers exist specifically so anyone can U-turn.',
        zh: '可以 —— 中央隔离带留缺口就是为了让车辆随时掉头的。',
      },
      {
        en: 'Yes, provided no oncoming vehicle is within 100 metres.',
        zh: '可以，只要对向 100 米内没车即可。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Many openings in Singapore central dividers exist solely to let vehicles from a side street turn right onto the main road. Without a posted “U-Turn” sign, making a U-turn at that opening is an offence!',
      zh: '新加坡马路中间很多缺口只是给对面小巷出来的车右转用的，并没有掉头宽度；记住铁律：不见蓝底 U-Turn 牌，任何缺口都不准掉头（想调头请去前方有 U-Turn 牌的路口或顺时针绕交通圈）！',
    },
    cnDriverTrap: {
      en: 'In China, a break in the central barrier/yellow dashed line usually permits U-turns. In Singapore, NO “U-Turn” sign = NO U-turn, period!',
      zh: '国内看到中央护栏开口往往就能掉头；新加坡只要没立蓝色 U-Turn 牌，任何护栏缺口掉头统统违法！',
    },
    btdReference: 'BTD Chapter: U-Turns at Road Divider Openings',
    visualId: 'sign-no-u-turn',
    difficulty: 2,
    tags: ['u-turn-default-prohibited', 'divider-opening', 'cn-trap'],
  },
  {
    id: 'CNS-005',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Compare entering and exiting a Roundabout (交通圈) in Singapore versus Mainland China: which combination is 100% accurate for Singapore?',
      zh: '对比新加坡与中国的环岛（新加坡称“交通圈”）通行规则，下列哪组操作才是 100% 符合新加坡法规的？',
    },
    options: [
      {
        en: 'Enter right (counter-clockwise), yield to traffic from the left, and signal right to exit.',
        zh: '向右进岛（逆时针绕行），礼让左侧来车，出岛打右转向灯。',
      },
      {
        en: 'Enter left (CLOCKWISE), give way to traffic from your RIGHT, and always signal LEFT just before your exit!',
        zh: '向左进岛（顺时针绕行），礼让右侧岛内来车，且准备驶出任何出口前一律打左转向灯！',
      },
      {
        en: 'Enter left (clockwise), force island traffic to yield to you, and never signal when exiting.',
        zh: '向左进岛（顺时针），岛内车辆必须让进岛车先行，出岛无需打灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Triple roundabout inversion vs China: (1) Turn LEFT to circulate CLOCKWISE; (2) Look RIGHT and give way to vehicles from your RIGHT; (3) Signal LEFT after passing the exit before yours to leave!',
      zh: '新加坡交通圈三大反向铁律一次记牢：① 顺时针（向左进岛）；② 看右让右（岛内车从右边来）；③ 出岛必打左灯（往左切出环岛）！',
    },
    cnDriverTrap: {
      en: 'Every single aspect of a roundabout is mirrored from China: Clockwise (not counter-clockwise), Yield RIGHT (not left), Exit signal LEFT (not right)!',
      zh: '环岛三要素与国内全部镜像反转：顺时针（非逆时针）、让右边来车（非左边）、出岛打左灯（非右灯）！',
    },
    btdReference: 'BTD Chapter: Roundabout Rules Summary',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 1,
    tags: ['roundabout', 'clockwise', 'give-way-right', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-006',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Early at 6:30 AM with zero other cars visible, you exit a quiet HDB car park gantry intending to turn RIGHT onto a two-way street. Which mistake do former left-hand-drive (China) motorists make most often here?',
      zh: '清晨 6:30 街上空无一车，你从组屋停车场闸杆出来准备“右转”驶入一条双向双车道小马路。习惯左舵（国内）的司机此时最容易犯什么致命错误？',
    },
    options: [
      {
        en: 'Stopping at the car park barrier.',
        zh: '在停车场闸杆前停车缴费。',
      },
      {
        en: 'Turning too tightly into the left lane.',
        zh: '转得太小进入了左侧车道。',
      },
      {
        en: 'Looking left first instead of right, and hugging the nearest RIGHT-hand kerb after turning — which puts them driving WRONG-WAY head-on in the oncoming lane!',
        zh: '出库习惯性先看左漏看了右侧来车，且右转弯后顺手贴向右侧路缘车道——结果在空街上直接开进了逆行道！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Without traffic ahead to “follow”, LHD muscle memory kicks in hardest on quiet mornings when turning right out of a car park! Consciously chant: “Look RIGHT-LEFT-RIGHT, cross the centre line into the LEFT lane!”',
      zh: '有前车跟行时一般不会逆行，最危险的就是清早或深夜从停车场/小巷右转出来没参照车时！口诀刻进脑海：“先看右再看左，右转跨过中线进左道！”',
    },
    cnDriverTrap: {
      en: 'Most dangerous real-life moment for new converts in SG: turning RIGHT out of an empty car park or petrol station! Cross the nearer lane and aim your car into the LEFT side of the road!',
      zh: '换证新手真实上路最易逆行的瞬间：清晨空街从停车场/加油站右转出来！务必越过近端车道，对准中心线【左侧】的正向车道驶入！',
    },
    btdReference: 'BTD Chapter: Keep Left & Turning Right from Driveways',
    visualId: 'scenario-uncontrolled-t-junction',
    difficulty: 2,
    tags: ['wrong-way-risk', 'right-turn', 'keep-left', 'cn-trap'],
  },
  {
    id: 'CNS-007',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'On a four-lane Singapore expressway, how are lanes numbered and which side is the fast/overtaking lane versus the exit side?',
      zh: '在新加坡四车道快速公路上，车道是如何编号的？超车快车道与出口匝道分别在哪一侧？',
    },
    options: [
      {
        en: 'Lanes are numbered from RIGHT to LEFT: Lane 1 (extreme RIGHT) is the overtaking lane, Lane 4 (extreme LEFT) is for slower traffic, and exits branch off on the LEFT!',
        zh: '车道从右往左编号：第 1 车道（最右侧）是超车道，第 4 车道（最左侧）是慢车道，且下高速出口设在左侧！',
      },
      {
        en: 'Lanes are numbered from left to right: Lane 1 (extreme left) is the fast lane and exits are on the right.',
        zh: '车道从左往右编号：第 1 车道（最左）是快车道，出口在右侧。',
      },
      {
        en: 'Lane 1 is the middle lane and exits alternate randomly left and right.',
        zh: '第 1 车道在正中间，出口左右随机交替。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, EMAS/Traffic Police number expressway lanes from the central divider outward: Lane 1 = extreme right overtaking lane; higher numbers = left lanes; road shoulder & exits = far left!',
      zh: '电台路况广播常说“PIE 往樟宜方向 Lane 1 有事故”——指的就是紧贴中央护栏的最右侧超车道！超车往右、巡航回左、下出口靠最左，与国内完全镜像！',
    },
    cnDriverTrap: {
      en: 'Complete expressway mirror! China: Lane 1 = far LEFT, exits = far RIGHT. Singapore: Lane 1 = far RIGHT (overtaking only!), exits & shoulder = far LEFT!',
      zh: '高速格局全镜像！国内：最左1道快车、最右出匝道及应急道；新加坡：最右才是 Lane 1 超车道（不可长期霸占），最左才是下出口及应急路肩！',
    },
    btdReference: 'BTD Chapter: Expressway Lane Numbering & Discipline',
    difficulty: 1,
    tags: ['lane-1', 'expressway-lanes', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-008',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How does Singapore’s Yellow Box Junction (黄格路口) law differ from Mainland China’s yellow mesh box (网状线) rule?',
      zh: '新加坡路口的黄色方格区（Yellow Box 黄格）规则，与中国内地的“黄色网状线”规则有什么核心差异？',
    },
    options: [
      {
        en: 'They are identical — stopping on a Yellow Box is forbidden under all circumstances including right turns.',
        zh: '完全相同 —— 在任何情况下（包括右转）只要停在黄格内都违法。',
      },
      {
        en: 'In Singapore, you MAY legally enter and wait inside a Yellow Box when turning RIGHT, provided your right-hand exit road IS clear and you are delayed solely by oncoming traffic (or vehicles ahead also waiting to turn right)!',
        zh: '新加坡设有专属右转待转豁免：准备右转且右侧出口道路畅通时，若仅因礼让对向来车（或前车也在等右转）而暂停在黄格内是完全合法的！',
      },
      {
        en: 'In Singapore, Yellow Boxes allow parking after 7:00 PM.',
        zh: '在新加坡，晚 7 点后黄格内允许临时停车。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'If you applied China’s strict zero-stopping 网状线 rule at a busy Singapore junction without RAG arrows, you could never move out to turn right! Singapore explicitly exempts right-turning vehicles waiting for oncoming traffic when their right exit is clear (and non-exempt Yellow Box violations carry a $100 fine / 0 demerit points).',
      zh: '换证考生必记反差！国内网状线“任何情况禁止停车”；新加坡黄格为了提高路口通行效率，明确允许右转车辆在右侧出口畅通的前提下驶入黄格内停等对向直行车过完！（注意：直行、左转，或右侧出口本身已堵死时进黄格仍属违法，罚款 $100、扣 0 分）。',
    },
    cnDriverTrap: {
      en: 'Do NOT pick “Never enter a Yellow Box under any circumstance” in SG BTT if an option mentions the RIGHT-TURN waiting exception! Right-turn waiting (when right exit is clear) IS LEGAL in Singapore!',
      zh: '做 BTT 选择题时千万别条件反射秒选“任何情况绝不可停在黄格内”！看清选项有没有写【右转等待对向来车例外】——在新加坡这可是写进法条的标准正确答案！',
    },
    btdReference: 'BTD Chapter: Yellow Box Junction — Right-Turn Exception',
    visualId: 'scenario-yellow-box-right-turn',
    difficulty: 2,
    tags: ['yellow-box', 'right-turn-exception', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-009',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'It is Saturday at 2:00 PM (not a public holiday). Ahead on your left, the kerbside bus lane is marked with BOTH a solid yellow line AND a parallel solid red line. May you drive your private car in this bus lane?',
      zh: '今天是周六下午 2:00（非公共假期）。左前方路边的巴士专用道画有并排的一黄一红两条实线。你的私家车可以驶入这条巴士道直行吗？',
    },
    options: [
      {
        en: 'Yes — all bus lanes in Singapore are free on Saturdays and Sundays.',
        zh: '可以 —— 新加坡所有巴士道在周六、周日全天都不限行。',
      },
      {
        en: 'Yes — daytime off-peak hours (9:30 AM – 5:00 PM) are always open to private cars.',
        zh: '可以 —— 白天平峰时段（9:30–17:00）私家车随时可走。',
      },
      {
        en: 'No — a Yellow + Red line marks a Full-Day Bus Lane, which operates Monday to Saturday continuously from 7:30 AM to 11:00 PM (exempt ONLY on Sundays & Public Holidays)!',
        zh: '绝对不可以 —— “黄+红双线”代表全天巴士专用道（Full-Day Bus Lane），在周一至周六早 7:30 至晚 11:00 连续 15.5 小时生效（仅周日及公共假期开放）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'THE #1 SATURDAY FINE IN SINGAPORE! Normal Bus Lanes (yellow line only) are free on Saturdays; Full-Day Bus Lanes (yellow + red line) stay strictly active ALL SATURDAY from 7:30 AM to 11:00 PM ($130 fine + 4 demerit points)!',
      zh: '周六进市区（乌节路、桥北路等）第一大罚单收割机！单黄线普通巴士道周六全天随便走，但一旦看到地上一黄配一红双实线（全天巴士道），周六从早 7:30 到晚 11:00 全程禁入（违者罚 $130 + 扣 4 分）！',
    },
    cnDriverTrap: {
      en: 'KILLER BUS LANE TRAP: Yellow only = Mon–Fri peaks (7:30–9:30am & 5–8pm, Sat FREE). Yellow + RED = Mon–SAT 7:30am–11:00pm straight (Saturday NOT free, daytime noon NOT free)!',
      zh: '【周六必杀陷阱】看到红色内边线立刻警醒：① 平峰中午不休息（7:30am–11:00pm 连轴转）；② 周六全天照常抓拍，只有周日和法定公共假期才解禁！',
    },
    btdReference: 'BTD Chapter: Normal vs Full-Day Bus Lanes',
    visualId: 'marking-bus-lane-fullday',
    difficulty: 2,
    tags: ['full-day-bus-lane', 'saturday-trap', '4-points', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-010',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'At 6:00 PM on a Tuesday (during active bus lane hours), you need to turn left into a shopping mall driveway. Just before the driveway, the solid yellow bus-lane line changes to broken/dashed yellow lines. What may you do?',
      zh: '周二傍晚 6:00（正处于巴士专用道生效时段），你需要左转驶入路边商场入口。在临近商场入口前，巴士道的黄色实线变成了黄色虚线断口。此时你可以怎么做？',
    },
    options: [
      {
        en: 'Enter the bus lane ONLY at the dashed yellow section to turn left immediately into the driveway (yielding to buses/cyclists first) — NEVER drive straight past the junction inside the bus lane!',
        zh: '仅在到达黄色虚线断口处时看左镜与盲区礼让巴士后借道并入，并立即左转进入商场入口 —— 严禁借虚线切入后在巴士道内继续直行！',
      },
      {
        en: 'Turn left directly from the second lane across the front of a moving bus.',
        zh: '不进虚线区，直接从第二条车道横切巴士车头拐进商场。',
      },
      {
        en: 'Enter the solid yellow bus lane 300 metres earlier so you don’t miss the turn.',
        zh: '提前 300 米直接跨黄色实线开进巴士道排队。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Broken yellow (or broken yellow + red) dashes shortly before side roads allow private cars to filter safely into the left lane strictly to turn left (or merge out from a side road) — never cross the solid line early and never go straight through!',
      zh: '完美破解“巴士道生效时怎么左转”的疑惑：早跨实线违法，从二道硬拐撞巴士更违法；唯一标准操作是开到路口前黄色虚线（全天道为黄红虚线）断口处礼让巴士后并入左转！',
    },
    cnDriverTrap: {
      en: 'Just like China’s dashed bus-lane turn bays, wait for the BROKEN yellow (or yellow+red) line before filtering left — crossing the solid yellow line 50m early gets caught by bus-mounted/roadside cameras!',
      zh: '新加坡巴士车头也装有抓拍探头！生效时段内准备左转时，务必忍到黄实线变成【黄虚线】断口再变道拐弯，绝不可借虚线进入后直行过路口！',
    },
    btdReference: 'BTD Chapter: Bus Lanes — Dashed Filter Sections',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'dashed-yellow-line', 'left-turn', 'cn-trap'],
  },
  {
    id: 'CNS-011',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'What is the exact sequence of traffic signal lights at a standard junction in Singapore when changing from Red to Green and back to Red?',
      zh: '新加坡标准红绿灯路口由红变绿、再由绿变红的完整灯光切换顺序是什么？',
    },
    options: [
      {
        en: 'Red → Red & Amber together → Green → Amber → Red.',
        zh: '红灯 → 红黄同亮 → 绿灯 → 黄灯 → 红灯。',
      },
      {
        en: 'Red → Green (directly!) → Steady Amber → Red (with NO flashing green vehicle light and NO Red+Amber phase!).',
        zh: '红灯 → 直接变绿灯 → 常亮黄灯 → 红灯（既没有“红黄同亮”，也没有国内常见的“绿灯闪烁读秒”！）。',
      },
      {
        en: 'Red → Green → Flashing Green (3 times) → Amber → Red.',
        zh: '红灯 → 绿灯 → 绿灯连闪三次 → 黄灯 → 红灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Two surprises in SG traffic lights: (1) Unlike UK/HK, there is NO Red+Amber phase — Red jumps straight to Green; (2) Unlike many Mainland cities, SG vehicle green lights do NOT flash or show a digital countdown before turning Amber!',
      zh: '两大灯序考点：① 区别于英港，新加坡没有“红+黄同亮”，红灯直接跳绿灯（高频BTT原题！）；② 区别于国内，新加坡机动车红绿灯没有倒计时读秒、绿灯也不会提前闪烁，绿灯会直接跳黄灯，所以接近绿灯路口严禁超速抢冲！',
    },
    cnDriverTrap: {
      en: 'Watch out! SG vehicle traffic lights have NO countdown timer and NO flashing green warning — steady Green turns directly to Amber! Never accelerate to “beat the light” at SG junctions!',
      zh: '国内司机初到新加坡最不习惯的一点：新加坡机动车灯没有倒计时读秒，绿灯也不闪就直接变黄灯！接近路口千万收住油门稳速，严禁踩油门抢黄灯！',
    },
    btdReference: 'BTD Chapter: Traffic Light Sequence',
    difficulty: 2,
    tags: ['traffic-light-sequence', 'no-red-amber', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-012',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'At a Pelican (pedestrian-operated signalised) crossing, what does the flashing green man mean for pedestrians on the pavement and for turning motorists?',
      zh: '在按钮式行人信号灯过道（Pelican Crossing），当对岸的绿色小人灯开始闪烁（Flashing Green Man）时，对路边行人和转弯车辆分别意味着什么？',
    },
    options: [
      {
        en: 'Pedestrians still on the pavement may run onto the road to start crossing.',
        zh: '还在人行道上的行人可以赶紧跑下马路开始过街。',
      },
      {
        en: 'All vehicles get instant priority and may drive across pedestrians.',
        zh: '机动车立即获得优先权，可以穿插行人通过。',
      },
      {
        en: 'Pedestrians waiting on the pavement MUST NOT start to cross (while those already on the crossing finish briskly), and turning motorists MUST continue giving way until all pedestrians on the crossing are safely clear!',
        zh: '站在人行道上的行人不得再迈步开始过街（已在斑马线上的行人应快步走完），而转弯机动车必须继续礼让已在路上的行人全部安全过完后方可通行！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT dual-perspective question! Flashing green man = “Do NOT start crossing” for pedestrians on the kerb, while vehicles turning across that crossing must always yield until pedestrians on the road reach safety.',
      zh: 'BTT 必考双视角题！考行人视角时选：“还未踏上马路的行人严禁开始过街”；考司机视角时选：“必须礼让正在过街扫尾的行人安全走完再通过”！',
    },
    cnDriverTrap: {
      en: 'BTT loves testing BOTH sides of the “Flashing Green Man”: if the stem asks what a PEDESTRIAN on the kerb must do -> “Do NOT start to cross”! Don’t pick “Cross quickly from the kerb”!',
      zh: '审题防坑！国内很多人看到绿人闪就从路边冲出去；BTT 如果问“绿人闪烁时路边行人该怎么做”，标准答案是【严禁开始过马路（Must not start to cross）】，选“快跑过街”必错！',
    },
    btdReference: 'BTD Chapter: Signalised Pedestrian Crossings — Flashing Green Man',
    difficulty: 2,
    tags: ['pelican-crossing', 'flashing-green-man', 'pedestrian-rules', 'cn-trap'],
  },
  {
    id: 'CNS-013',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Under Singapore’s Road Traffic (Pedestrian Crossings) Rules, if a pedestrian wishes to cross a road within how many metres of a pedestrian crossing, overhead bridge, or underpass, they are legally required to use it (otherwise committing jaywalking)?',
      zh: '根据新加坡《行人过道规则》，行人在距离斑马线、行人红绿灯、行人天桥或地下通道两侧多少米以内过马路时，法律强制规定必须走该过街设施（否则构成乱穿马路 Jaywalking 违法罚款）？',
    },
    options: [
      {
        en: 'Within 50 metres on either side.',
        zh: '两侧 50 米以内！',
      },
      {
        en: 'Within 15 metres on either side.',
        zh: '两侧 15 米以内。',
      },
      {
        en: 'Within 100 metres on either side.',
        zh: '两侧 100 米以内。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact statutory BTT number: within 50 metres of either side of any zebra crossing, signalised crossing, overhead pedestrian bridge, or underpass (indicated by white arrow signs on railings/kerbs), pedestrians MUST use the facility!',
      zh: 'BTT 必考铁数字 + 在新生活常识：距离斑马线、红绿灯人行道、天桥或地下道 50 米范围内横穿马路属于违法乱穿马路（Jaywalking，交警现场开罚单）！',
    },
    cnDriverTrap: {
      en: 'Lock in the exact Singapore figure: 50 metres for mandatory pedestrian crossing/bridge use (vs 20m warning triangle, 9m bus stop, 6m junction, 3m fire hydrant)!',
      zh: '数字串记口诀：消防栓 3米、路口 6米、巴士站 9米、三角牌 20米、行人必须走天桥/斑马线 50米！五个米数一个都不能串！',
    },
    btdReference: 'BTD Chapter: Pedestrian Rules — 50-Metre Crossing Rule',
    difficulty: 1,
    tags: ['50m-pedestrian-rule', 'jaywalking', 'exact-number', 'cn-trap'],
  },
  {
    id: 'CNS-014',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'On most Japanese and Asian right-hand-drive (RHD) cars driven in Singapore (e.g. Toyota, Honda, Mazda, Hyundai, BYD RHD), where are the turn indicator stalk and windscreen wiper stalk located behind the steering wheel?',
      zh: '在新加坡绝大多数日韩及亚系右舵车（如丰田、本田、马自达、现代、比亚迪右舵版等）方向盘后方，转向灯拨杆和雨刷拨杆分别位于哪一侧？',
    },
    options: [
      {
        en: 'Indicator on the left, wiper on the right — identical to Mainland China LHD cars.',
        zh: '左转向灯、右雨刷 —— 与国内左舵车一模一样。',
      },
      {
        en: 'Turn indicator stalk on the RIGHT (outer door side) and windscreen wiper stalk on the LEFT (push UP for left turn, push DOWN for right turn)!',
        zh: '右手边是转向灯拨杆（向上拨=左转，向下拨=右转），左手边是雨刷拨杆！',
      },
      {
        en: 'Turn indicators are foot pedals on the floor.',
        zh: '转向灯是通过地板上的脚踏板控制的。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'ISO RHD layout places the indicator stalk on the door side (RIGHT hand): push UP = anticlockwise/LEFT turn; push DOWN = clockwise/RIGHT turn! Left hand operates wipers (note: some continental European cars keep left-stalk indicators).',
      zh: '每个中国老司机在新加坡第一次开车 100% 闹过的笑话：“大晴天一到转弯路口雨刷器狂刮，转向灯没亮”！亚系右舵车右手拨转向灯（上左下右）、左手拨雨刷，上路前先在车位拨两下适应！',
    },
    cnDriverTrap: {
      en: 'Every Chinese convert’s rite of passage in SG: flicking the LEFT stalk at a sunny junction and wiping the dry windscreen! Remember on Asian RHD cars: RIGHT hand = Indicator (Up = Left, Down = Right)!',
      zh: '【全网共鸣名场面】大晴天拐弯狂刮雨刷 = 刚从国内换证的新手认证！记住右舵亚系车：右手管转向灯（顺着方向盘旋转方向：往上推是左转，往下压是右转）！',
    },
    btdReference: 'BTD Chapter: RHD Vehicle Controls',
    difficulty: 1,
    tags: ['rhd-stalks', 'wipers-vs-indicators', 'cn-trap'],
  },
  {
    id: 'CNS-015',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'If your car’s electric indicators or brake lights fail in daylight in Singapore, which arm must the driver use to give manual Driver Hand Signals, and what does extending that arm straight out horizontally (palm forward) mean?',
      zh: '在新加坡白天行车若转向灯或刹车灯突发故障，驾驶员必须伸出哪只手臂做手势信号？将该手臂水平笔直伸出窗外（掌心朝前）代表什么含义？',
    },
    options: [
      {
        en: 'Left arm out the left window — meaning “I intend to turn left”.',
        zh: '左臂伸出左窗 —— 代表“我准备左转”。',
      },
      {
        en: 'Right arm out the right window — meaning “I am reversing”.',
        zh: '右臂伸出右窗 —— 代表“我正在倒车”。',
      },
      {
        en: 'RIGHT arm extended straight out the RIGHT window — meaning “I intend to move out to the right or turn right”!',
        zh: '将右臂水平笔直伸出右侧车窗外（掌心朝前）—— 代表“我准备向右变道或右转”！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In a Singapore RHD car, the driver sits on the RIGHT, so ALL driver hand signals use the RIGHT arm out the RIGHT window! Straight out horizontally = turning right / moving out to the right.',
      zh: '右舵车驾驶员坐在右边，手只能伸出右车窗！三大右臂手势必考：① 右臂水平伸直 = 右转/向右驶出；② 右臂掌心朝下上下缓摆 = 减速/停车；③ 右臂低于肩部由后向前摆动 = 让后车超越我！',
    },
    cnDriverTrap: {
      en: 'In China (LHD), drivers extend their LEFT arm out the left window. In Singapore (RHD), drivers sit on the RIGHT and extend their RIGHT arm out the right window!',
      zh: '国内左舵伸左臂；新加坡右舵坐在右边，所有驾驶员手势一律是伸出【右车窗的右臂】！',
    },
    btdReference: 'BTD Chapter: Driver Hand Signals (RHD)',
    difficulty: 1,
    tags: ['driver-hand-signals', 'rhd-right-arm', 'cn-trap'],
  },
  {
    id: 'CNS-016',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'On a single-carriageway two-way road, you are following a slow goods van whose electric indicators are faulty. Through the right window, the van driver extends their right arm below shoulder level and waves it backward and forward. Does this guarantee the oncoming lane is clear, and how must you act?',
      zh: '在单幅双向道路上，你跟在一辆转向灯故障的慢速厢式货车后方。货车司机从右侧车窗将右臂低于肩部伸出，由后向前来回挥动。这是否保证对向车道一定安全无车？你应当如何操作？',
    },
    options: [
      {
        en: 'The driver is signalling readiness to be overtaken (not slowing to stop), but it NEVER guarantees a clear oncoming road — you must still independently verify oncoming sightlines, mirrors, and your right blind spot before overtaking.',
        zh: '前车司机正打手势示意“准备让后车超越”（而非减速停车），但这绝不保证前方对向一定无车 —— 你仍须亲自确认对向视野畅通、检查后视镜与右侧盲区后才可超车。',
      },
      {
        en: 'Pull out immediately onto the right lane because the van driver assumes legal liability once waving.',
        zh: '立即向右借道超车，因为前车挥手后已替你承担观察对向来车的法律责任。',
      },
      {
        en: 'Brake hard to a stop because waving backward and forward means an emergency obstruction ahead.',
        zh: '立即急刹停车，因为由后向前挥动手臂代表前方有紧急路障。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Distinguish the RHD "ready to be overtaken" wave (below shoulder, backward and forward) from "slow down or stop" (horizontal palm down, moved up and down) — and remember that the overtaking driver alone remains legally responsible for verifying oncoming traffic is clear!',
      zh: '既要分清两个右臂动态手势（掌心向下上下摆 = 减速停车；低于肩部前后挥 = 让后车超越），更要牢记：前车让超手势绝不代表替你担保对面无车，超车安全核实义务完全由你自己承担！',
    },
    cnDriverTrap: {
      en: 'Two traps in one: (1) Mainland Subject 1 rarely tests a manual "ready to be overtaken" arm wave — do not confuse it with palm-down up-and-down braking; (2) Never blindly trust a front vehicle’s wave without checking oncoming traffic yourself!',
      zh: '一题双防坑：① 国内科一不考“右臂前后挥=让超”手势（别跟掌心向下上下摆的减速手势搞混）；② 前车挥手绝不代表替你担保对面没车，盲目跟出撞车由超车方自己担责！',
    },
    btdReference: 'BTD Chapter: Driver Hand Signals — Ready to Be Overtaken',
    difficulty: 2,
    tags: ['driver-hand-signals', 'ready-to-be-overtaken', 'cn-trap'],
  },
  {
    id: 'CNS-017',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Under Singapore’s child safety law, which passenger MUST be secured in an approved child restraint or booster seat (rather than an adult seatbelt alone), and how does this apply to Grab / Private Hire Vehicles (PHVs) versus Taxis?',
      zh: '根据新加坡儿童乘车安全法，哪类乘客必须使用合格儿童安全座椅或增高垫（Booster Seat）？该规定在乘坐 Grab 等网约私召车（PHV） 与 传统德士（Taxi） 时有何区别？',
    },
    options: [
      {
        en: 'Only babies under 4 years old; both Grab PHVs and Taxis are completely exempt.',
        zh: '仅限 4 周岁以下幼儿；Grab 网约车和传统出租车全部豁免。',
      },
      {
        en: 'Anyone under 1.35 metres in height (regardless of age!); Private Hire Cars (Grab/Gojek/TADA) are NOT exempt (must book family/booster ride or bring booster), whereas licensed Taxis are exempt ONLY if the child < 1.35m sits in the rear seat!',
        zh: '所有身高低于 1.35 米的乘客（不论几岁！）；Grab 等私召车（PHV）不享有豁免（无增高垫拒载或违章扣 3 分），唯有传统持牌德士（Taxi）允许低于 1.35 米孩童免安全椅坐于后排！',
      },
      {
        en: 'Anyone under 12 years old regardless of height, and Taxis require child seats in the front seat.',
        zh: '按年龄 12 岁以下一刀切，且传统德士允许无安全椅坐副驾。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'HUGE BTT + REAL-LIFE RULE: (1) Threshold is strictly height < 1.35 m, NOT age! (2) Private cars & PHVs (Grab/Gojek) MUST use an approved child restraint/booster (violating = 3 demerit points + $150 fine); (3) Only street-hail/licensed Taxis are exempt, and the < 1.35m child MUST sit in the rear!',
      zh: '带娃家庭在新加坡生活与考 BTT 双重必背铁律：① 只看身高 < 1.35 米不看年龄；② 自驾车与 Grab 普通网约车不豁免（带娃打普通 JustGrab 会被司机合法拒载，须打 GrabFamily 或打传统 Comfort 德士坐后排）；③ 违者罚司机 $150 + 扣 3 分！',
    },
    cnDriverTrap: {
      en: 'Double trap for parents from China: (1) Measured by HEIGHT (< 1.35 m), not age; (2) App ride-hailing PHVs (Grab/Gojek) are legally private hire cars, NOT taxis — driving a < 1.35 m child without a booster costs 3 demerit points!',
      zh: '宝爸宝妈双坑预警：① 考卷问标准认准 1.35 米身高（不是年龄）；② 新加坡网约车（PHV）法律地位不同于出租车（Taxi），不配安全椅/增高垫载 1.35m 以下儿童直接违法扣 3 分！',
    },
    btdReference: 'BTD Chapter: Seatbelts & Child Restraints (< 1.35m)',
    difficulty: 2,
    tags: ['child-restraint-1.35m', 'phv-vs-taxi', '3-points', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-018',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'A 10-year-old child is 1.30 metres tall, while their tall 8-year-old cousin is 1.38 metres tall. Travelling in a private family car in Singapore, who legally requires an approved booster seat / child restraint?',
      zh: '在新加坡乘坐私家车出行时，一名 10 岁孩童身高 1.30 米，而他个子较高的 8 岁表弟身高已达 1.38 米。从法律规定来看，谁必须使用合格增高垫（Booster Seat）？',
    },
    options: [
      {
        en: 'The 8-year-old cousin, because 8 is younger than 10.',
        zh: '8 岁的表弟必须用，因为 8 岁比 10 岁年龄小。',
      },
      {
        en: 'Both children, because everyone under 12 must use a booster seat.',
        zh: '两个孩子都必须用，因为未满 12 岁都得坐安全椅。',
      },
      {
        en: 'The 10-year-old (1.30 m < 1.35 m) MUST use an approved booster/restraint, whereas the 8-year-old (1.38 m >= 1.35 m) may legally wear the adult seatbelt properly fitted!',
        zh: '身高 1.30 米的 10 岁孩子（低于 1.35 米）必须使用增高垫/儿童约束装置；而身高 1.38 米的 8 岁表弟（已满 1.35 米）可合法规范系成人安全带！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Seatbelt geometry depends on body height (below 1.35 m, an adult diagonal belt cuts dangerously across a child’s neck instead of shoulder/collarbone), so Singapore law uses 1.35 m height rather than age!',
      zh: '非常经典的 BTT 情景应用题！安全带是否勒脖子取决于身高而非生日年龄，因此新加坡法条纯粹以 1.35 米身高划界：不到 1.35 米必用增高垫/安全椅，满 1.35 米系成人安全带！',
    },
    cnDriverTrap: {
      en: 'Don’t get tricked by age numbers (7, 8, 10, 12 years old) in BTT stems — compare the height directly against 1.35 metres!',
      zh: '考题故意拿“10岁但1.30米”对比“8岁但1.38米”下套——无视年龄干扰项，直接拿身高和 1.35 米比大小即可秒杀！',
    },
    btdReference: 'BTD Chapter: Child Restraints — Height vs Age',
    difficulty: 2,
    tags: ['child-restraint-1.35m', 'exam-trap', 'cn-trap'],
  },
  {
    id: 'CNS-019',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'You have held a Mainland China Class C1 driving licence for 8 years with zero accidents, and you just converted it to a Singapore Class 3 Qualified Driving Licence (QDL). Are you placed on Singapore’s 1-year Probationary Period?',
      zh: '你在国内已持有 C1 驾照 8 年、零事故老司机，刚刚通过 BTT 换领了新加坡 3 级正式驾照（QDL）。请问你在新加坡需要经历 1 年新手试用期（Probationary Period）吗？',
    },
    options: [
      {
        en: 'Yes — ALL newly issued Singapore QDL holders (including veteran foreign licence converts!) are placed on a mandatory 1-year probationary period: you MUST display front & rear probationary plates and face licence revocation at > 12 demerit points (13+ pts)!',
        zh: '必须经历 —— 所有新获发新加坡驾照者（包括国内十几年驾龄的换证老司机！）统一进入 1 年强制试用期：驾车必须贴前后三角试用期标志，且 1 年内累计超过 12 分（即 13 分及以上）直接吊销驾照！',
      },
      {
        en: 'No — anyone with over 3 years of foreign driving experience skips probation automatically.',
        zh: '不需要 —— 国外驾龄满 3 年以上的老司机自动免除试用期。',
      },
      {
        en: 'You have probation on points, but converted drivers do not need to stick probationary plates on the car.',
        zh: '只受扣分限制，但换证老司机不需要在车窗上贴新手三角牌。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Under Singapore’s Road Traffic (New Drivers) Rules, foreign driving seniority does NOT exempt you from the 1-year SG QDL probation! Display the probationary plates whenever you drive (even a rented GetGo/BlueSG/Tribecar!) during year 1.',
      zh: '无数换证老司机痛失驾照的血泪教训！无论国内驾龄 5 年还是 20 年，换出新加坡驾照第一年一律算新加坡新手：开自己车或开共享租车（GetGo/Tribecar）都必须贴好前后三角牌，且一年内扣满 13 分永久吊销（无法再次换证）！',
    },
    cnDriverTrap: {
      en: 'NEVER assume your 10-year PRC C1 licence skips the P-plate! Buy a pair of velcro/electrostatic triangular probationary plates on day 1 and carry them whenever renting a car in your first year!',
      zh: '千万别自诩十年老司机就不贴牌！在新加坡首年开共享汽车没贴三角牌被交警拦下：第一次罚款警告，一年内两次未贴牌直接吊销驾照！',
    },
    btdReference: 'BTD Chapter: Probationary Licence Rules (New & Converted Drivers)',
    difficulty: 2,
    tags: ['p-plate', 'conversion', '13-points-revocation', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-020',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Six months after converting your PRC licence to a Singapore QDL, you rent a GetGo car-sharing vehicle and stick a single white-and-red letter "P" decal on the driver-side front windscreen corner. If stopped by Traffic Police twice during your first year for improper probationary plates, what is the legal outcome?',
      zh: '换领新加坡正式驾照（QDL）满半年后，你租了一辆 GetGo 共享汽车，仅在前挡主驾侧贴了一张网购的白底红字“P”贴纸便上路。如果在首年试用期内两次因未按法定规格张贴试用期标志被交警查获，法律后果是什么？',
    },
    options: [
      {
        en: 'Only a verbal warning because car-sharing rentals are exempt from probationary plates.',
        zh: '仅口头提醒，因为共享租车豁免张贴新手试用期标志。',
      },
      {
        en: 'Both the design and position are illegal — you must display TWO fluorescent orange-triangle-on-yellow plates (no letter "P") at the top-right of BOTH front and rear windscreens viewed from outside; a 1st offence brings a fine, and a 2nd offence in your probationary year empowers Traffic Police to REVOKE your licence!',
        zh: '款式与位置均属违法 —— 必须在从车外看的前后挡风玻璃右上角各贴一块黄绿底荧光橙色正三角牌（无字母“P”）；首犯罚款警告，试用期内第二次违反可直接被交警吊销驾照！',
      },
      {
        en: 'A 3-demerit-point deduction per offence, up to 24 points.',
        zh: '每次扣 3 分，满 24 分才停牌。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Rental/car-sharing vehicles are NOT exempt! Under the Road Traffic (New Drivers) Rules, you must display two official fluorescent orange equilateral triangle plates on yellow-green squares (no letter "P") at the top-right of the front and rear windscreens viewed from outside (= passenger/left corner viewed from inside RHD cabin). Being caught failing to display valid plates twice revokes your QDL!',
      zh: '开共享租车绝不豁免！根据新加坡《新驾驶员规则》，必须自备两块官方黄绿方底荧光橙色等边三角牌（无字母“P”），贴在从车外看的前挡右上角（即车内副驾左上角，不挡视线）及后挡右上角；试用期内两次违规未贴合格标志可直接吊销驾照！',
    },
    cnDriverTrap: {
      en: 'Car-sharing trap in Singapore: GetGo/BlueSG/Tribecar rentals do NOT come with probationary plates pre-installed! Carry two electrostatic SG orange-triangle plates (no letter "P"); getting caught without proper plates TWICE in year 1 revokes your converted QDL!',
      zh: '共享租车高频大坑：新加坡租车不自带新手牌！务必自备一对静电吸附式新加坡黄底橙三角牌（无字母 P，从车外看贴前后挡右上角），一年内被抓两次不贴牌直接吊销驾照！',
    },
    btdReference: 'BTD Chapter: Road Traffic (New Drivers) Rules — Schedule & Placement',
    difficulty: 3,
    tags: ['p-plate-design', 'p-plate-position', 'exact-rule', 'cn-trap'],
  },
  {
    id: 'CNS-021',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How does Singapore’s Driver Improvement Points System (DIPS) work compared with Mainland China’s annual 12-point cycle?',
      zh: '新加坡的违例记分制（DIPS）在计分逻辑与清零周期上，与中国内地“每记分周期 12 分、期满清零/学法减分”有什么本质不同？',
    },
    options: [
      {
        en: 'Points reset to zero automatically every year on 1 January or your birthday.',
        zh: '每年 1 月 1 日或领证纪念日自动全部清零。',
      },
      {
        en: 'You can watch 30 minutes of mobile app videos anytime to deduct 6 points.',
        zh: '随时可以在手机交管 App 看 30 分钟视频“学法减分”抵扣 6 分。',
      },
      {
        en: 'DIPS accumulates points upward from 0: probationary drivers are REVOKED at > 12 points (13+ pts) in 12 months; non-probationary QDL drivers (no prior suspension) are SUSPENDED at 24+ points within a rolling 24-month window (points clear only after 12 consecutive offence-free months)!',
        zh: 'DIPS 从 0 分向上累加：1年试用期累计超过 12 分（13分及以上）直接吊销驾照；正式期（无停牌前科）在滚动 24 个月内累计满 24 分暂停驾照（停牌）（唯有连续 12 个月零违章才能消分）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'DIPS uses rolling 12-month / 24-month windows — points do NOT reset on your anniversary! For non-probationary drivers: 24+ pts in 24 months = 1st suspension (12 weeks); if previously suspended, threshold drops to 12+ pts in 12 months!',
      zh: '制度底层差异必懂：新加坡没有“年底清零”或“手机看视频减分”！正式驾照按滚动 24 个月满 24 分停牌（若有停牌前科，之后缩紧为 12 个月满 12 分就再次停牌）；唯有老老实实连续 12 个月零违例记分，之前的存量扣分才会一笔勾销！',
    },
    cnDriverTrap: {
      en: 'No annual birthday point reset and NO “12123 学法减分” app video points relief in Singapore! Keep 12 straight clean months to wipe existing points!',
      zh: '在新加坡千万别指望“熬过领证日自动清分”或“交管12123看视频消6分”！它是滚动 24 个月累计制，必须连续整整一年不扣分才能清零！',
    },
    btdReference: 'BTD Chapter: Driver Improvement Points System (DIPS)',
    difficulty: 2,
    tags: ['dips', '13-points', '24-points', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-022',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'While your car is moving slowly in traffic in Singapore, you pick up your mobile phone in one hand to glance at a WeChat message or adjust a navigation route. What is the statutory penalty under Singapore law?',
      zh: '在新加坡驾车缓慢跟行途中，你单手拿起手机看了一眼微信消息或顺手点了一下导航屏幕。根据新加坡法律，这一行为面临什么严厉处罚？',
    },
    options: [
      {
        en: '12 demerit points AND mandatory Court prosecution (up to S$1,000 fine and/or up to 6 months’ jail for a first offence)!',
        zh: '直接记扣 12 分，并面临法庭检控（初犯最高罚款 S$1,000 及/或监禁最高 6 个月）！',
      },
      {
        en: '3 demerit points and a S$50 administrative ticket, similar to Mainland China.',
        zh: '像国内一样扣 3 分、罚款 50 新币了事。',
      },
      {
        en: 'Legal as long as vehicle speed is below 20 km/h.',
        zh: '只要车速低于 20 km/h 就不算违法。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Holding ANY communicative device while the vehicle is in motion is treated on par with beating a red light in Singapore: 12 demerit points + court prosecution! Even mounted in a holder, BTD advises setting GPS BEFORE moving off.',
      zh: '震撼全场的严刑峻法对比！国内开车看手机记 3 分罚一两百人民币；在新加坡行驶中手里拿着手机（哪怕只是拿起来看一眼地图没打电话）直接扣 12 分 + 上法庭受审！请务必买车载支架并在起步前设好导航！',
    },
    cnDriverTrap: {
      en: 'MASSIVE PENALTY SHOCK: Holding a phone while your car is moving in SG = 12 demerit points + Court summons (NOT 3 points like China)! Never touch a unmounted phone while moving!',
      zh: '【处罚力度十倍暴击】国内手拿手机看一眼扣 3 分；新加坡车轮只要在动，手里握着手机 = 直接扣 12 分 + 上法庭传票！上车第一件事把手机架在固定支架上！',
    },
    btdReference: 'BTD Chapter: Using Mobile Phones While Driving (12 Points)',
    difficulty: 1,
    tags: ['mobile-phone', '12-points', 'court-offence', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-023',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'What are the two exact statutory drink-driving limits tested in the Singapore BTT (exceeding EITHER of which is a serious criminal offence)?',
      zh: '新加坡 BTT 必考的法定酒后驾驶（Drink Driving）两条红线数值分别是多少（超过其中任意一项即构成刑事犯罪）？',
    },
    options: [
      {
        en: '20 mg per 100 ml of blood, or 80 mg for drunk driving.',
        zh: '每 100 毫升血液 20 毫克（饮酒）及 80 毫克（醉酒）。',
      },
      {
        en: '35 micrograms (35 µg) of alcohol per 100 ml of breath, OR 80 milligrams (80 mg) of alcohol per 100 ml of blood!',
        zh: '每 100 毫升呼气含酒精 35 微克（35 µg），或每 100 毫升血液含酒精 80 毫克（80 mg）！',
      },
      {
        en: '50 micrograms per 100 ml of breath, or 100 milligrams per 100 ml of blood.',
        zh: '每 100 毫升呼气 50 微克，或每 100 毫升血液 100 毫克。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Memorise BOTH numbers and their units (µg breath vs mg blood!): 35 µg / 100 ml breath OR 80 mg / 100 ml blood! First conviction carries S$2,000–S$10,000 fine and/or up to 12 months’ jail + mandatory >= 2-year disqualification! (Even below 35/80, you can still be charged if impaired!).',
      zh: '必背精确数字 + 单位防混！呼气是 35 微克（µg）/100ml，血液是 80 毫克（mg）/100ml！而且即使吹气低于 35，只要酒精导致你驾驶不稳同样可被定罪——唯一安全准则：喝酒不开车（If you drink, do not drive）！',
    },
    cnDriverTrap: {
      en: 'Don’t write China’s “20 mg / 80 mg blood”! Singapore tests 35 µg / 100ml BREATH and 80 mg / 100ml BLOOD — watch out for trick options swapping µg and mg!',
      zh: '别背成国内的“20酒驾/80醉驾”！新加坡考两个数：呼气 35 微克（µg）、血液 80 毫克（mg），看准英文单位 micrograms vs milligrams 别被掉包！',
    },
    btdReference: 'BTD Chapter: Alcohol & Drink Driving Limits (35µg / 80mg)',
    difficulty: 2,
    tags: ['drink-driving', '35ug-80mg', 'exact-number', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-024',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Compare the permitted vehicle weight and passenger capacity of a Singapore Class 3 / Class 3A licence against Mainland China’s Class C1 (<= 4,500 kg gross weight, <= 9 seats including driver). What are the exact Singapore Class 3 / 3A limits?',
      zh: '对比国内 C1 驾照（总质量 <= 4,500 kg、含司机 <= 9 座），新加坡 Class 3 / Class 3A 驾照法定的空车重量（Unladen Weight）与载客人数上限分别是多少？',
    },
    options: [
      {
        en: 'Gross weight <= 4,500 kg and <= 9 passengers.',
        zh: '总质量不超过 4,500 公斤，且乘客不超过 9 人。',
      },
      {
        en: 'Unladen weight <= 5,000 kg and <= 12 passengers.',
        zh: '空车重量不超过 5,000 公斤，且乘客不超过 12 人。',
      },
      {
        en: 'Motor cars of unladen weight <= 3,000 kg with not more than 7 passengers (EXCLUDING the driver) (and motor tractors / non-electric LGVs <= 2,500 kg ULW)!',
        zh: '空车净重（Unladen Weight）不超过 3,000 公斤，且载客不超过 7 名乘客（不含驾驶员本人，即最多 7+1=8 座）的小型汽车（非电动轻型货车/牵引车净重 <= 2,500 kg）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Exact BTT numbers for Class 3 / 3A motor cars: Unladen Weight (ULW) <= 3,000 kg AND <= 7 passengers excluding the driver! Notice a 9-seater minivan (driver + 8 passengers) exceeds Class 3 passenger limits!',
      zh: '必背高频数字对比！国内 C1 能开 9 座车、总重 4.5 吨；新加坡 Class 3/3A 严格限定：空车净重 <= 3,000 kg，且乘客 <= 7 人（不含司机，合共最多 8 人）！',
    },
    cnDriverTrap: {
      en: 'Watch both numbers carefully: <= 3,000 kg unladen weight (not 4,500 kg!) and <= 7 passengers excluding driver (not 9 seats!).',
      zh: '两个数字全跟国内 C1 不一样：认准 3,000 kg 空车重量 + 最多 7 名乘客（不含司机）！',
    },
    btdReference: 'BTD Chapter: Driving Licence Classes — Class 3 & 3A',
    difficulty: 2,
    tags: ['class-3-limits', '3000kg', '7-passengers', 'exact-number', 'cn-trap'],
  },
  {
    id: 'CNS-025',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Along a two-way street in Singapore where curbside parallel parking is permitted (no yellow lines or restrictions), on which side and facing which direction MUST you park your vehicle?',
      zh: '在新加坡允许路边侧方停车的双向街道上（无黄线及禁停标志），你必须将车辆停靠在哪一侧、车头朝向哪个方向？',
    },
    options: [
      {
        en: 'On the LEFT side of the road facing IN THE DIRECTION OF TRAFFIC — parking on the right side facing against oncoming traffic is illegal!',
        zh: '必须顺向停靠在道路左侧（车头与该侧车流行驶方向一致）—— 跨到马路右侧逆向停放属于违法行为！',
      },
      {
        en: 'On either the left or right kerb facing whichever way had an empty space.',
        zh: '左边或右边只要有空位，正停反停都可以。',
      },
      {
        en: 'On the right side of the road facing forward like in Mainland China.',
        zh: '像国内一样顺向停在道路右侧。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Parking against the flow of traffic (crossing into the right-hand oncoming lane to slot into a kerb space facing backwards) is an offence because pulling in and pulling out forces you head-on into oncoming lanes and hides your red rear reflectors at night!',
      zh: '路边停车必须靠左顺向停放！不仅入位和出位安全，夜间你的车尾红色反光片才能朝向同向来车（若逆向停在马路右边，白色前大灯反光会令夜间对向司机误以为有车迎面开来）！',
    },
    cnDriverTrap: {
      en: 'In China you parallel-park on the RIGHT kerb; in Singapore’s two-way streets you parallel-park on the LEFT kerb facing forward — never cross right to park facing oncoming traffic!',
      zh: '国内顺向停马路右边；新加坡双向街顺向停马路【左边】，严禁图省事斜插到右边逆向停车！',
    },
    btdReference: 'BTD Chapter: Parking Rules — Direction of Traffic',
    difficulty: 1,
    tags: ['parking-direction', 'keep-left', 'cn-trap'],
  },
  {
    id: 'CNS-026',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Which exact set of prohibited parking distances (3m / 6m / 9m) under Singapore’s Highway Code is 100% accurate?',
      zh: '根据新加坡《公路法典》禁停距离规定，下列哪组关于消防栓、交叉路口、巴士站两侧严禁停车的精确米数完全正确？',
    },
    options: [
      {
        en: 'Within 5m of a fire hydrant, 10m of a junction, and 15m of a bus stop.',
        zh: '消防栓 5 米内、路口 10 米内、巴士站 15 米内。',
      },
      {
        en: 'Within 3 metres of a fire hydrant, within 6 metres of a road junction, and within 9 metres of a bus stop!',
        zh: '消防栓 3 米内、道路交叉口 6 米内、巴士站 9 米内！',
      },
      {
        en: 'Within 30m of a fire hydrant, 50m of a junction, and 30m of a bus stop (China 科目一 style).',
        zh: '消火栓 30 米内、路口 50 米内、公交站 30 米内（国内科一数字）。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Super clean 3-6-9 arithmetic progression in Singapore BTT: 3m Fire Hydrant, 6m Road Junction, 9m Bus Stop!',
      zh: '巨爽无比的 3—6—9 等差数列记忆法（千万别背成国内科一的“口五站三”30米/50米！）：新加坡是消防栓 3米、路口 6米、巴士站 9米！一秒记牢绝不丢分！',
    },
    cnDriverTrap: {
      en: 'FORGET China 科目一’s “口五站三 (50m junction / 30m bus stop / 30m hydrant)”! Singapore’s magic formula is 3 – 6 – 9: 3m Hydrant, 6m Junction, 9m Bus Stop!',
      zh: '把国内科一背得滚瓜烂熟的“口五站三（50米/30米）”暂时封印！新加坡禁停口诀是超好记的 【3消、6口、9巴士】（3米消防栓、6米路口、9米巴士站）！',
    },
    btdReference: 'BTD Chapter: Prohibited Parking Distances (3m / 6m / 9m)',
    difficulty: 1,
    tags: ['3m-6m-9m', 'parking-distances', 'exact-number', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-027',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'If you choose Simplified Chinese (华文) as your exam language at CDC, BBDC, or SSDC, what do the official Singapore Mandarin terms “交通圈”, “路隆”, and “电单车” refer to?',
      zh: '如果你在乌美（CDC）、武吉巴督（BBDC）或兀兰（SSDC）选择中文（华文）参加 BTT 机考，卷面上出现的“交通圈”、“路隆”和“电单车”分别指国内常说的什么？',
    },
    options: [
      {
        en: 'Traffic police booth, highway bridge, and electric scooter.',
        zh: '交警岗亭、高架桥、电动滑板车。',
      },
      {
        en: 'ERP zone, road tunnel, and electric car.',
        zh: '拥堵收费区、地下隧道、纯电动汽车。',
      },
      {
        en: 'Roundabout (环岛), Road hump (减速带/减速拱), and Motorcycle (两轮摩托车)!',
        zh: '环岛（Roundabout）、减速带/减速拱（Road hump），以及燃油/电动两轮摩托车（Motorcycle）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Official SG Chinese BTT uses local Singapore Mandarin vocabulary: 交通圈 = Roundabout, 路隆 = Road hump, 电单车 = Motorcycle (NOT e-bike!), 脚踏车 = Bicycle, 罗厘 = Lorry/Truck, 德士 = Taxi, 巴仙 = Percent (%)!',
      zh: '选中文考 BTT 最怕看错专有名词！特别是“电单车”在新加坡指所有两轮摩托车（大排量燃油摩托也叫电单车），绝不是国内说的“超标电瓶车”！路隆=减速带，交通圈=环岛，黄格=网状线！',
    },
    cnDriverTrap: {
      en: 'Vocabulary trap in SG Chinese BTT: “电单车” = Motorcycle (motorbikes allowed on expressways!), NOT slow electric bicycles! “脚踏车” = Bicycle; “路隆” = Speed hump!',
      zh: '华文考卷头号名词陷阱：看到“电单车能否上快速公路”，记住新加坡“电单车”= 摩托车（可以上快速公路），千万别当成国内电瓶车选禁止！',
    },
    btdReference: 'BTD Terminology: SG Mandarin vs Mainland Terms',
    visualId: 'sign-roundabout-ahead',
    difficulty: 1,
    tags: ['sg-mandarin-terms', 'terminology', 'cn-trap'],
  },
  {
    id: 'CNS-028',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In the English BTT, candidates frequently encounter British/Commonwealth road terms “Kerb”, “Slip road”, and “Brow of a hill”. What do these three terms mean?',
      zh: '在英文版 BTT 考题中高频出现的英式交通词汇 “Kerb”、“Slip road” 和 “Brow of a hill”，分别是什么意思？',
    },
    options: [
      {
        en: 'Roadside stone edge (路缘/马路牙子), Channelised filter/ramp lane (左转辅道/进出高速引道), and Crest/top of a slope (山坡坡顶)!',
        zh: '路边石/路缘（马路牙子）、导流辅道/进出匝道，以及山坡坡顶（视线盲峰）！',
      },
      {
        en: 'Steering wheel, slippery wet asphalt, and bottom of a valley.',
        zh: '方向盘、湿滑路面、山谷底部。',
      },
      {
        en: 'Car bumper, bus lane, and roadside ditch.',
        zh: '保险杠、巴士道、路边水沟。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Don’t confuse “Slip road” (a filter lane or expressway entry/exit ramp) with a “slippery road”! And “Kerb” (US: curb) is the raised pavement edge (look towards the left kerb when dazzled); “Brow of a hill” = blind hill crest (no overtaking/parking/U-turns).',
      zh: '英文考BTT三大高频易错词！特别注意 Slip road 是“辅道/引道”，千万别望文生义翻译成“湿滑的路（Slippery road）”！Kerb = 路缘石，Brow of a hill = 坡顶！',
    },
    cnDriverTrap: {
      en: 'Classic English false friend: “Slip road” = 辅道 / 匝道 (filter/entry/exit lane), NOT “路滑” (Slippery road)!',
      zh: '英文考生的经典望文生义坑：Slip road 是“左转辅道/高速引道”，不是“打滑的路”（打滑的路叫 Slippery road）！',
    },
    btdReference: 'BTD Terminology: Commonwealth English Road Terms',
    visualId: 'scenario-slip-road-filter-left',
    difficulty: 1,
    tags: ['english-terms', 'slip-road', 'kerb', 'cn-trap'],
  },
  {
    id: 'CNS-029',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'You hold an Employment Pass (EP), Dependant’s Pass, or Student’s Pass and wish to convert your PRC driving licence at Singapore Traffic Police HQ. Which English translation of your PRC driving licence is accepted by SPF?',
      zh: '你持有 EP、家属准证或学生准证，准备向新加坡交警总部（TP HQ）申请换领新加坡驾照。你的中国驾驶证（正副页）使用哪种英文翻译件才会被新加坡交警认可接收？',
    },
    options: [
      {
        en: 'A free “International Driving Permit White Booklet (国际驾照翻译认证件/小白本)” downloaded from a travel app.',
        zh: '国内旅游租车平台免费申领的“国际驾照翻译认证件（小白本）”。',
      },
      {
        en: 'An official translation issued by a Singapore-registered translation company (ACRA-registered with UEN & company stamp) or Singapore Court interpreter!',
        zh: '由新加坡本地注册翻译公司（拥有 ACRA 注册号 UEN 及公章资质）或新加坡法院认证传译员出具的正式英文翻译件！',
      },
      {
        en: 'Your own handwritten English translation signed by a friend.',
        zh: '自己手写翻译并找朋友签字作证的翻译纸。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Mainland China is NOT a party to the 1949/1968 UN Road Traffic Conventions, so commercial “IDL white booklets (小白本)” have ZERO legal validity in Singapore, and Mainland notary certificates (国内公证处) are routinely rejected by SPF — get an ACRA-registered SG translation company (~S$30–$50)!',
      zh: '换证材料第一大避坑指南！① 某宝/租车App的“小白本”在新加坡属于无效废纸（拿小白本在新加坡租车一旦出险，保险拒赔且按无证驾驶法办！）；② 国内公证处公证件常被交警退回；认准新加坡本地 ACRA 注册翻译公司盖章件最稳妥！',
    },
    cnDriverTrap: {
      en: 'WARNING: Never drive in Singapore with a Chinese travel-app “小白本 (IDL booklet)” — SPF treats that as unlicensed driving! Always carry an ACRA-registered SG company translation (first 12m) and convert before 12 months!',
      zh: '重磅避坑：国内出境自驾常用的“小白本”在新加坡不合法！抵新首12个月临时开车或办换证，都必须配一份新加坡本地注册翻译公司出具的正式英文翻译件！',
    },
    btdReference: 'SPF Foreign Driving Licence Conversion Guidelines',
    difficulty: 1,
    tags: ['conversion-translation', 'xiaobaiben-invalid', 'cn-trap'],
  },
  {
    id: 'CNS-030',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Compare the foreign driving licence conversion deadline for a Long-Term Pass holder (EP / S Pass / DP / STP) versus someone who newly becomes a Singapore Permanent Resident (PR) or Citizen (SC):',
      zh: '对比长期准证持有者（EP / S Pass / 家属准证 / 学生证）与新获批新加坡永久居民（PR）或公民（SC），两者合法继续驾车必须完成外国驾照转换的期限分别是多久？',
    },
    options: [
      {
        en: 'Both have 5 years before converting.',
        zh: '两者都有 5 年宽限期。',
      },
      {
        en: 'Long-Term Pass holders have 3 months; new PRs have 24 months.',
        zh: '长期准证只有 3 个月；新获批 PR 有 24 个月。',
      },
      {
        en: 'Long-Term Pass holders may drive with foreign licence + SG translation for up to 12 months from first entry (must convert to drive beyond 12 months); new PRs and Citizens must convert within 3 months of obtaining PR/SC status!',
        zh: '长期准证持有者自首次入境起最多可凭外国驾照+合格翻译件开 12 个月（满12个月后继续开必须换好本地驾照）；而新获批 PR 或公民必须在获批身份后 3 个月内完成换证！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Crucial residency timeline rule: 12 months from first entry for Work/Student/Dependant passes, shrinking sharply to just 3 months upon becoming a new Singapore PR or Citizen!',
      zh: '极易忽略的身份转换时间差！拿 EP/SP/学生证首年有 12 个月过渡期，但一旦获批成为新加坡 PR（永久居民），原外国驾照宽限期立刻缩短为获批起 3 个月！建议尽早提前考完 BTT（BTT 成绩终身有效）！',
    },
    cnDriverTrap: {
      en: 'Got your PR approved? Your foreign licence grace window is just 3 months from PR approval — pass your BTT early (BTT pass is valid for life)!',
      zh: '刚拿到 PR 的朋友特别注意：获批 PR 起满 3 个月还没换成新加坡 QDL 就不能再用中国驾照开车了！趁早考过 BTT（成绩终身有效）最稳！',
    },
    btdReference: 'SPF Foreign Driving Licence Conversion — Deadlines (12m vs 3m)',
    difficulty: 2,
    tags: ['conversion-deadline', '12-months-vs-3-months', 'pr-rule', 'cn-trap'],
  },
  {
    id: 'CNS-031',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'A person already working in Singapore on an Employment Pass flies back to China for a 2-week holiday, passes all PRC driving tests rapidly, and brings that brand-new PRC licence back to convert to a Singapore QDL. Will Singapore Traffic Police approve the conversion?',
      zh: '某人已在新加坡持工作准证（EP）工作，期间请假回国两周突击考出一本全新的中国驾照，回新后申请免路考直接换领新加坡驾照。新加坡交警会批准吗？',
    },
    options: [
      {
        en: 'No — if a foreign licence was obtained AFTER first Singapore pass issuance, SPF strictly requires proof of at least 6 months of continuous/cumulative physical stay within a 12-month period in that country covering the licence issue date!',
        zh: '不予批准 —— 凡在首次获发新加坡准证之后才考取的外国驾照，交警严格要求提供在发证国 12 个月内实际居住满至少 6 个月的官方出入境/在读/工作证明，“短期回国突击考证”无法转换！',
      },
      {
        en: 'Yes — any valid foreign licence obtained on holiday converts automatically.',
        zh: '批准 —— 只要驾照是真的，旅游或探亲两周考出来的都能直接换。',
      },
      {
        en: 'Yes, by paying double the S$50 QDL fee.',
        zh: '批准，只需缴纳双倍的 100 新币工本费即可。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'SPF enforces a strict anti-licence-tourism rule: licences obtained BEFORE your first SG pass convert smoothly (keep your 初次领证日期 proof if you renewed your PRC card!), whereas licences obtained AFTER arriving in SG require >= 6 months physical stay in 12 months!',
      zh: '重要政策红线！第一，来新加坡前考的老驾照若近期做过“期满换证”，务必在交管12123打印证明原始初次领证日期早于来新时间；第二，来新工作读书后回国休假短期考出的驾照不满足“12个月内住满6个月”，交警一律拒批！',
    },
    cnDriverTrap: {
      en: 'Renewed your PRC licence recently (期满换证)? Make sure the SG translator translates 初次领证日期 (Date of First Issue) clearly and bring your 国家移民管理局出入境记录 PDF!',
      zh: '老司机期满换过新证的注意：别让交警把“新证起始日期”误当成你刚回国考的新证！翻译时务必突出 初次领证日期，并提前在微信小程序下载好《中国国家移民管理局出入境记录》PDF！',
    },
    btdReference: 'SPF Foreign Licence Conversion — 6-Month Residency Proof',
    difficulty: 2,
    tags: ['6-month-stay-rule', 'conversion-eligibility', 'cn-trap'],
  },
  {
    id: 'CNS-032',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How long is a Basic Theory Test (BTT) pass valid in Singapore once you pass with at least 45/50?',
      zh: '当你在新加坡以至少 45/50（90%）的成绩通过基本驾驶理论考试（BTT）后，该 BTT 合格成绩的有效期是多久？',
    },
    options: [
      {
        en: 'Valid for 1 year only.',
        zh: '仅 1 年内有效。',
      },
      {
        en: 'Valid for life (Lifetime) — unlike the Final Theory Test (FTT), a BTT pass never expires unless your licence is later revoked!',
        zh: '终身有效（Lifetime）—— 与有效期 2 年的高级理论（FTT）不同，BTT 一旦考过终身不过期（除非日后驾照被吊销重考）！',
      },
      {
        en: 'Valid for 3 years like China’s 科目一 learning file.',
        zh: '像国内科目一学习驾驶证明一样 3 年有效。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Official BTT rule: Passing BTT is valid for life! (By contrast, for local learner drivers taking the Final Theory Test [FTT], FTT is valid for 2 years, and Provisional Driving Licence [PDL] is valid for 2 years per renewal).',
      zh: '必记考点区分：BTT（基本理论）成绩终身有效；而学车考生的 FTT（高级理论）有效期为 2 年！外籍驾照转换只需考 BTT 一门，考过即一劳永逸！',
    },
    cnDriverTrap: {
      en: 'China’s 科目一 expires after 3 years if you don’t finish practical tests; Singapore’s BTT pass is valid for LIFE (while FTT is valid for 2 years)!',
      zh: '国内科一考完 3 年有效期；新加坡 BTT 成绩终身有效（考卷若问 FTT 则是 2 年有效，别记混）！',
    },
    btdReference: 'BTD Chapter: Theory Test Validity — BTT (Lifetime) vs FTT (2 Years)',
    difficulty: 1,
    tags: ['btt-lifetime-validity', 'exam-format', 'cn-trap'],
  },
  {
    id: 'CNS-033',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'At an unsignalised Zebra Crossing in Singapore, you notice pair of tall striped poles topped with flashing yellow/amber globes (Belisha beacons) and white zig-zag lines painted on the road surface before and after the stripes. Which combined rule applies here?',
      zh: '在新加坡无红绿灯的斑马线（Zebra Crossing）两端，竖有顶部闪烁黄色圆球灯的黑白柱（Belisha Beacons），且前后路面画有白色锯齿线（曲折线）。在此区域适用什么组合铁律？',
    },
    options: [
      {
        en: 'Overtaking is allowed on white zig-zags if no pedestrian is on your lane.',
        zh: '只要自己车道上没行人，可以在白色锯齿线内超车。',
      },
      {
        en: 'Quick passenger drop-offs (< 30 seconds) are allowed on white zig-zags.',
        zh: '允许在白色锯齿线上即停即走（30 秒内上下客）。',
      },
      {
        en: 'Slow down and stop for waiting/crossing pedestrians (6 demerit points if you fail to yield!), AND within the white zig-zag zone, parking, stopping/picking up passengers, AND overtaking the leading vehicle are ALL strictly prohibited 24/7!',
        zh: '提前减速并停车礼让等候或过街的行人（不礼让扣 6 分！）；且在前后白色锯齿线范围内全天 24 小时严禁泊车、严禁临时上下客停车、严禁超越领头车辆！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'White zig-zag lines mark a strict pedestrian-crossing controlled zone: ZERO stopping/waiting (except to yield to pedestrians/turns) and ZERO overtaking at any time, keeping sightlines clear for pedestrians!',
      zh: '白色锯齿线（White Zig-Zag）是 BTT 超高频王牌考点！国内斑马线前是白色菱形预告标线；新加坡斑马线前后是长串白色折线——折线区内禁停、禁上下客、禁超车三禁合一，不礼让斑马线行人更重扣 6 分！',
    },
    cnDriverTrap: {
      en: 'China uses diamond markings (菱形预告标线) before crosswalks and deducts 3 pts for not yielding; Singapore uses white zig-zag lines (strictly NO stopping & NO overtaking!) and deducts 6 demerit points for failing to yield!',
      zh: '国内斑马线前画菱形、不礼让扣 3 分；新加坡斑马线前后画【白色曲折锯齿线】（区内严禁超车与临时上下客），不礼让斑马线行人直接扣 6 分！',
    },
    btdReference: 'BTD Chapter: Zebra Crossings & White Zig-Zag Controlled Zone',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['white-zig-zag', 'zebra-crossing', '6-points', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-034',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Distinguish Single Continuous Yellow Line, Double Continuous Yellow Lines, and Double Yellow Zig-Zag Lines along Singapore kerbsides regarding immediate passenger pick-up / drop-off:',
      zh: '精准区分新加坡路边的单黄实线、双黄实线与双黄锯齿线（曲折线）在“临时即停即走上下客”上的核心差别：',
    },
    options: [
      {
        en: 'Single Yellow (no waiting 7am–7pm Mon–Sat) and Double Yellow (no waiting 24/7) BOTH allow immediate pick-up/drop-off (unless No Stopping sign present), whereas Double Yellow Zig-Zag Lines mean NO STOPPING AT ALL TIMES (not even 1 second to drop off!).',
        zh: '单黄实线（周一至六 7am–7pm 禁等）和双黄实线（全天禁等）在无禁停牌时允许即停即走上下客；而双黄锯齿线代表全天 24 小时绝对禁止停车（连停 1 秒钟下客都违法）！',
      },
      {
        en: 'Single Yellow allows 30-minute parking at noon, while Double Yellow forbids drop-offs.',
        zh: '单黄线中午允许停放半小时，双黄线连上下客都不允许。',
      },
      {
        en: 'All yellow lines become completely free after 5:00 PM on weekdays.',
        zh: '所有黄线在工作日下午 5 点后全部免费随便停。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Crucial kerbside hierarchy in SG: “No Waiting” (Single Yellow 7am–7pm Mon–Sat / Double Yellow 24/7 / Single Yellow Zig-Zag 24/7) allows immediate alighting/boarding; “No Stopping” (Double Yellow Zig-Zag 24/7) forbids stopping even momentarily!',
      zh: '新加坡路边黄线进阶秒杀表：\n1. 单黄实线：周一至六早7-晚7禁泊车等候（可即停即下，周日/公假可停）；\n2. 双黄实线 / 单黄锯齿线：24/7禁泊车等候（可即停即下）；\n3. 双黄锯齿线：24/7 绝对禁停（No Stopping），停一秒放人下车都被摄像头秒拍罚款！',
    },
    cnDriverTrap: {
      en: 'In China, solid yellow kerb markings usually mean total no-stopping (禁止临时或长时停车). In Singapore, learn the exact difference between “No Waiting” (immediate drop-off OK) vs Double Yellow Zig-Zag “No Stopping” (zero drop-off)!',
      zh: '国内路牙涂黄实线通常一刀切禁停；新加坡则精细区分“禁等（No Waiting，可即停即走）”和“双黄折线绝对禁停（No Stopping，一秒都不能停）”，打车或放家人下车千万避开双黄锯齿线和白锯齿线！',
    },
    btdReference: 'BTD Chapter: Kerbside Yellow Line Markings',
    difficulty: 3,
    tags: ['yellow-lines', 'zig-zag-lines', 'pick-up-drop-off', 'cn-trap'],
  },
  {
    id: 'CNS-035',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'What does it signify when the broken white centre line down the middle of a Singapore road changes from short strokes with long gaps into longer white strokes with shorter gaps?',
      zh: '在新加坡道路中央，当原本“短白线、长间隔”的白色中心虚线逐渐变成“更长的白线段、更短的间隔”时，这在提醒驾驶员什么？',
    },
    options: [
      {
        en: 'You are entering an expressway high-speed overtaking zone.',
        zh: '提示你正进入快速公路高速超车区，可以加速超车。',
      },
      {
        en: 'Hazard warning line — you are approaching a hazard ahead (such as a junction, bend, pedestrian crossing, or double white lines), so hold back from overtaking and reduce speed!',
        zh: '危险预告线 —— 警示前方即将接近危险点（如交叉路口、弯道、人行横道或双白实线），切勿贸然借道超车并应提前控速！',
      },
      {
        en: 'Road-painting contractors ran out of black paint.',
        zh: '施工队铺路漆料不均匀所致，无特殊含义。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'High-frequency BTT road-marking subtlety! Normal lane divider = short dashes, wide gaps; Hazard Warning Line = longer strokes, narrower gaps warning of an upcoming junction, bend, or continuous line!',
      zh: 'BTT 超级细节原题（极易丢分）！国内很少考虚线长短渐变；新加坡路面中心虚线“线段变长、间距变密”代表危险临近警告线（Hazard Warning Line），马上就要变实线或到路口弯道了，严禁再启动超车！',
    },
    cnDriverTrap: {
      en: 'Mainland 科目一 doesn’t test stroke-to-gap ratio changes on dashed white lines — Singapore BTT DOES! Remember: Longer strokes + Shorter gaps = Hazard ahead!',
      zh: '国内科一不考虚线变长变密，新加坡 BTT 经常考！口诀：白虚线变长变密 = 前方有路口/弯道危险，收油别超车！',
    },
    btdReference: 'BTD Chapter: Road Markings — Broken White Hazard Lines',
    difficulty: 2,
    tags: ['broken-white-lines', 'hazard-line', 'exam-trap', 'cn-trap'],
  },
  {
    id: 'CNS-036',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'At a junction controlled simultaneously by working traffic lights AND a uniformed Traffic Police officer standing in the intersection giving hand signals: the traffic light facing you is RED, while the officer clearly beckons your lane forward. What must you do?',
      zh: '在某路口，红绿灯正常亮着，同时路中站有一名身穿制服的交通警察正在打手势指挥交通。此时你正前方的信号灯是红灯，但交警明确向你所在车道做出招手放行手势。你必须怎么做？',
    },
    options: [
      {
        en: 'Stay stopped until the red light turns green so the red-light camera doesn’t flash.',
        zh: '原地不动死等红灯变绿，以免被闯红灯探头拍照。',
      },
      {
        en: 'Honk twice to ask the officer whether the camera is switched off.',
        zh: '按两下喇叭问交警电子眼关没关。',
      },
      {
        en: 'Obey the uniformed Traffic Police officer’s signal and proceed with caution (checking for pedestrians/stragglers) — police officer signals override traffic lights, signs, and road markings!',
        zh: '服从现场制服交警的手势指挥，确认无行人及冲突车辆后谨慎通行 —— 交警现场指挥效力高于红绿灯、标志牌及地面标线！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Absolute legal hierarchy in Singapore (same as China, frequently tested in BTT): 1. Uniformed Police Officer > 2. Traffic Light Signals > 3. Traffic Signs > 4. Road Markings & General Rules.',
      zh: '通行优先等级铁律（中新一致，BTT必考）：现场交警手势 > 红绿灯信号 > 交通标志牌 > 地面标线与常规让行规则！',
    },
    cnDriverTrap: {
      en: 'Good news — the precedence order (交警 > 红绿灯 > 标志 > 标线) matches China! Watch carefully in SG Police Hand Signal SVGs though: SG police gestures look quite different from Chinese 交警手势!',
      zh: '效力排序跟国内一致（交警第一），但千万注意：新加坡交警手势动作与国内交警八大手势长相完全不同，切记看清警察面朝向与手臂姿态！',
    },
    btdReference: 'BTD Chapter: Precedence of Traffic Controls',
    difficulty: 1,
    tags: ['police-precedence', 'traffic-signals', 'cn-trap'],
  },
  {
    id: 'CNS-037',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'A Singapore Traffic Police officer stands in the centre of a junction with their BACK turned toward you and their left arm extended horizontally sideways (palm facing backward toward you). What does this signal command your lane to do?',
      zh: '一名新加坡交警站在路口中央，背对着你，并将他的左臂向侧面水平伸直（掌心朝后对着你的方向）。这个手势指令你所在方向的车辆做什么？',
    },
    options: [
      {
        en: 'STOP behind the stop line — traffic approaching the officer from BEHIND is being held!',
        zh: '停车（STOP）停在停止线后 —— 该手势指令从交警背后方向驶来的车辆全部停下！',
      },
      {
        en: 'Turn left immediately behind the officer’s back.',
        zh: '立即从交警背后左转通过。',
      },
      {
        en: 'Overtake on the officer’s left-hand side.',
        zh: '从交警左手边加速绕过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Memorise SG Traffic Police “STOP” palms: wherever the flat PALM faces, that stream must STOP! Facing you + right arm vertical (palm forward) = STOP front; Back to you + left arm horizontal sideways (palm backward) = STOP behind; BOTH together = STOP front AND behind!',
      zh: '一招秒杀新加坡全部交警手势（比国内八大手势还简单）：看交警的手掌心对着谁，谁就必须停车（STOP）！\n• 正面对你、右臂竖举掌心向前 = 前方来车停；\n• 背对你、左臂平伸掌心向后 = 后方来车停（本题！）；\n• 右臂竖举+左臂平伸同时做出 = 前后双向全停！',
    },
    cnDriverTrap: {
      en: 'Don’t confuse horizontal sideways arm with China’s “直行信号”! In Singapore, back toward you + left arm out sideways (palm facing you) means STOP traffic from behind!',
      zh: '【交警手势大防混】在国内交警手臂平伸常让人联想到直行手势；在新加坡，交警背对你平伸左臂（掌心朝向你）是命令背后方向车辆 STOP 停车！',
    },
    btdReference: 'BTD Chapter: Traffic Police Hand Signals — Stop Behind',
    difficulty: 2,
    tags: ['police-hand-signals', 'stop-behind', 'cn-trap'],
  },
  {
    id: 'CNS-038',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In Singapore, a driver holds a PRC Class C1 manual licence, but their Singapore work pass is a Work Permit (WP) or S Pass (rather than EP / PR). When they convert their licence without taking a commercial practical test, which Singapore licence class is issued?',
      zh: '在新加坡，若申请人持有中国 C1 手动挡驾照，但所持工作准证为 Work Permit（WP）或 S Pass（而非 EP 或 PR），在仅通过 BTT 直接换证时，获发的是哪个具体级别的新加坡驾照？',
    },
    options: [
      {
        en: 'Class 4 heavy goods licence.',
        zh: '4 级重型货车驾照。',
      },
      {
        en: 'Class 3C (or Class 3CA for auto C2) — permitting all passenger motor cars (<= 3,000 kg, <= 7 passengers), while driving light goods vans commercially requires passing Class 3!',
        zh: 'Class 3C（自动挡 C2 对应 3CA）—— 允许合法驾驶所有私家小客车（<= 3,000 kg、<= 7 名乘客），但不可直接开轻型厢式货车送货（开商用轻货须考全科 Class 3）！',
      },
      {
        en: 'Work Permit holders are completely barred from driving private cars.',
        zh: 'WP/SP 准证持有者完全禁止驾驶小轿车。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Introduced under Road Traffic reforms: EP/DP/LTVP/STP/PR/SC convert C1->Class 3 and C2->Class 3A; WP/S Pass holders convert to Class 3C / 3CA (valid for all motor cars/sedans/SUVs/MPVs <=7 pax, excluding light goods vehicles).',
      zh: '新加坡驾照分级精细知识：EP / PR 等换出来是 Class 3 / 3A；WP / S Pass 直接换出来是 Class 3C / 3CA（日常开私家轿车、SUV、7座乘客车完全一样合法，仅限制开轻型货车 LGV）。',
    },
    cnDriverTrap: {
      en: 'Know why Class 3C / 3CA exists alongside Class 3 / 3A in SG BTT licence-class questions: 3C/3CA = passenger motor cars ONLY (no light goods vans)!',
      zh: 'BTT 考到驾照准驾车型时若出现 Class 3C：记住 3 比 3C 多了“轻型货车（Light Goods Vehicle <= 2,500kg）”权限，3C 仅限载客小轿车！',
    },
    btdReference: 'BTD Chapter: Licence Classes — Class 3 vs Class 3C',
    difficulty: 2,
    tags: ['class-3c', 'licence-conversion', 'cn-trap'],
  },
  {
    id: 'CNS-039',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'While waiting at a red traffic light in Singapore on a hot afternoon, or parked waiting to pick up a family member outside an HDB block for 15 minutes, is leaving your vehicle engine idling stationary allowed?',
      zh: '在新加坡炎热的午后，把车停在组屋楼下或学校门口原地不熄火怠速开着冷气干等家人 15 分钟（非交通排队等候），这符合新加坡法规吗？',
    },
    options: [
      {
        en: 'Yes — equatorial heat exempts all cars from anti-idling laws.',
        zh: '完全合法 —— 新加坡天气炎热，允许无限时原地怠速吹空调。',
      },
      {
        en: 'Yes, as long as the driver stays inside the driver’s seat.',
        zh: '合法，只要司机本人坐在驾驶座上就不违规。',
      },
      {
        en: 'No — under NEA environmental regulations (tested in SG theory!), leaving a parked/stationary vehicle’s engine idling unnecessarily (outside normal traffic conditions) is an offence carrying a fine!',
        zh: '违法 —— 根据新加坡国家环境局（NEA）环保法规（理论考试考点！），非因正常道路交通拥堵等灯而让停驻车辆无故长时间怠速不熄火（Engine Idling）属于违法行为，可被罚款！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Under Singapore’s Environmental Protection and Management (Vehicular Emissions) Regulations, leaving an engine idling while stationary for reasons other than traffic conditions/machinery checks is an offence (fines up to S$100 / S$2,000 in court)!',
      zh: '在新加坡生活和考驾照的冷门高频坑！等红绿灯或堵车时自然不用熄火，但在路边或露天停车场停着等接人时，严禁原地怠速挂P挡开着发动机吹冷气傻等，NEA 稽查员抓到直接开罚单！',
    },
    cnDriverTrap: {
      en: 'In China everyone sits parked in summer with the AC engine idling for half an hour; in Singapore, stationary engine idling while waiting for passengers is an NEA offence!',
      zh: '国内夏天路边接人大家都习惯着车开空调等半小时；在新加坡停车等客必须熄火（Switch off the engine），无故怠速排放属于环境违法！',
    },
    btdReference: 'BTD Chapter: Environmental Care — No Engine Idling',
    difficulty: 2,
    tags: ['engine-idling', 'environmental-rule', 'cn-trap'],
  },
  {
    id: 'CNS-040',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How does Singapore’s rule on sounding the vehicle horn compare with everyday driving habits in many Mainland cities?',
      zh: '新加坡《公路法典》对于按汽车喇叭（Horn）的规定，与国内部分城市日常习惯相比有何严格限制？',
    },
    options: [
      {
        en: 'The horn may be used ONLY when strictly necessary to warn other road users of imminent danger — NEVER to scold slow drivers, hurry pedestrians, greet friends, or while stationary (unless another moving vehicle poses collision danger), and NEVER in No-Horn / Hospital / School zones!',
        zh: '喇叭仅限在存在迫切碰撞危险、必须警示其他道路使用者避险时短暂使用 —— 严禁用于催促慢车/行人、表达不满、招呼熟人，停驶状态无险情禁鸣，医院及禁鸣区更绝对禁鸣！',
      },
      {
        en: 'Drivers must honk twice before every overtake and at every blind alley.',
        zh: '每次超车前和经过每个小路口都应当按两声喇叭提示。',
      },
      {
        en: 'Horning is encouraged whenever the car ahead takes more than 1 second to move on green.',
        zh: '绿灯亮起 1 秒前车还没动，就应该长按喇叭催促。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, unnecessary or aggressive horning is an offence and socially taboo! Even in BTT, any option that says “sound your horn and accelerate/pass” at pedestrians, cyclists, or blind bends is almost always WRONG!',
      zh: '做 BTT 考题神级秒杀技巧 + 本地开车潜规则：新加坡整座城市极少听到喇叭声！在 BTT 选择题里，凡是看到选项写“按喇叭催促/边按喇叭边超车（Sound horn and proceed）”的，99% 都是错误干扰项！',
    },
    cnDriverTrap: {
      en: 'BTT Exam Cheat-Code: Unlike China 科目一 (which sometimes asks you to “交替使用远近光灯或鸣喇叭” at mountain curves), in SG BTT options saying “Sound your horn” at pedestrians/cyclists/junctions are virtually ALWAYS trap distractors!',
      zh: '【BTT 刷题黄金潜规则】国内科一弯道偶有“鸣喇叭示意”正确项；而在新加坡 BTT 里，对行人、单车、老人、路口选“按喇叭（Sound your horn）”几乎全是送命错项！选“减速礼让耐心等”稳对！',
    },
    btdReference: 'BTD Chapter: Proper Use of the Horn',
    difficulty: 1,
    tags: ['horn-rules', 'exam-strategy', 'cn-trap'],
  },
  {
    id: 'CNS-041',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In Singapore’s mandatory driving-centre Eyesight & Colour-Blindness Screening (required before sitting BTT for licence conversion), what happens if a candidate has mild red-green colour deficiency on the Ishihara number plates?',
      zh: '在报名新加坡换证 BTT 现场必测的视力与色觉筛查中，如果某考生看《石原氏色盲检测图》数字本存在轻微红绿色弱，在新加坡是否像国内早年一样直接彻底取消学车/换证资格？',
    },
    options: [
      {
        en: 'They are banned for life from holding any Singapore driving licence.',
        zh: '终身禁止考取或换领任何新加坡驾照。',
      },
      {
        en: 'Driving centres administer a practical pure Red / Amber / Green traffic-light colour recognition test — as long as the applicant can reliably distinguish actual red, amber, and green traffic signal colours (and meet visual acuity, wearing glasses if needed), they CAN pass!',
        zh: '驾校柜台会进一步进行红、黄、绿三色交通信号灯纯色辨识测试 —— 只要能准确分辨真实的红灯、黄灯与绿灯颜色（且矫正视力达标），依然可以通过审核正常考取/换领驾照！',
      },
      {
        en: 'Colour vision is never tested at Singapore driving centres.',
        zh: '新加坡驾校从不测试色觉。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Note that if you wear spectacles or contact lenses to pass the eyesight test, a condition code requiring corrective lenses while driving is recorded on your licence — driving without them is an offence!',
      zh: '贴心实用知识：① 轻度色弱者只要现场能准确认出红、黄、绿三色灯块即可过关；② 拍照与测视力若戴眼镜通过，驾照上会标注必须佩戴矫正眼镜（开车不戴眼镜或隐形眼镜上路算违例）！',
    },
    cnDriverTrap: {
      en: 'Remember too: if you pass the driving-centre eyesight screening wearing glasses/contacts, you are legally REQUIRED to wear corrective lenses whenever driving in Singapore!',
      zh: '近视党注意：在驾校测视力时如果戴了眼镜登记，日后在新加坡开车就必须戴框架眼镜或隐形眼镜，不戴眼镜裸眼开车属违反驾照附加条件！',
    },
    btdReference: 'BTD Chapter: Eyesight & Colour Vision Requirements',
    difficulty: 1,
    tags: ['eyesight-test', 'colour-blindness', 'conversion', 'cn-trap'],
  },
  {
    id: 'CNS-042',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'You are driving a Class 3A (Automatic-only, converted from China C2) licence holder’s friend’s car, which is a manual-transmission van with a clutch pedal, just to move it 200 metres to another car park lot on a public road. What is the legal consequence?',
      zh: '你持有的是由国内 C2 换领的新加坡 Class 3A（自动挡专用）驾照，帮朋友把一辆带离合器踏板的手动挡小货车在公共道路上挪车 200 米去隔壁停车场。法律后果是什么？',
    },
    options: [
      {
        en: 'Only a 2-point minor warning since both are light vehicles.',
        zh: '同属小型车，最多警告记 2 分。',
      },
      {
        en: 'Allowed if the owner sits in the front passenger seat.',
        zh: '只要车主坐在副驾驶陪同就合法。',
      },
      {
        en: 'Serious criminal offence of driving without a valid licence for that class AND driving without valid motor insurance coverage — punishable by heavy court fines, jail, and multi-year disqualification!',
        zh: '构成准驾车型不符（视同无有效驾照驾驶）且导致车辆第三方强制保险当场失效的严重刑事违法 —— 面临法庭重罚、监禁及吊销驾照数年！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A Class 3A licence strictly restricts the holder to automatic vehicles (without a clutch pedal). Driving a manual vehicle on public roads invalidates motor insurance automatically — a major court offence in Singapore!',
      zh: 'Class 3 兼容手动与自动，而 Class 3A 严格仅限自动挡（无离合器踏板）！拿 3A 碰手动挡哪怕开 200 米，在新加坡同时触犯“无有效驾照”+“无有效车险驾驶”两条重罪！',
    },
    cnDriverTrap: {
      en: 'Same strict boundary as China C2 vs C1, with an extra Singapore sting: driving outside your licence class voids mandatory third-party motor insurance, triggering mandatory disqualification!',
      zh: '国内 C2 开手动挡扣 9 分罚款；在新加坡拿 3A 开手动挡会直接触发“无保险驾驶（Driving without insurance）”强制上庭并吊销驾照至少 12 个月！',
    },
    btdReference: 'BTD Chapter: Class 3 vs Class 3A & Motor Insurance',
    difficulty: 1,
    tags: ['class-3a', 'manual-vs-auto', 'insurance', 'cn-trap'],
  },
  {
    id: 'CNS-043',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How does Singapore’s mandatory seatbelt law apply to adult passengers sitting in the rear seats of a private car, taxi, or Grab PHV?',
      zh: '新加坡强制系安全带法对于坐在私家车、德士或网约车后排座位的成年乘客是如何规定与追责的？',
    },
    options: [
      {
        en: 'Mandatory at ALL times in BOTH front and rear seats! If a rear passenger fails to buckle up, BOTH the unbuckled adult passenger faces a fine AND the driver can be penalised (3 demerit points + fine) for failing to ensure passengers are belted!',
        zh: '前排与后排全程强制必系！若后排乘客未系安全带，不仅违规成年乘客本人会被罚款，驾驶员同样面临罚款及记扣 3 分的连带重责！',
      },
      {
        en: 'Rear seatbelts are required only on expressways above 70 km/h.',
        zh: '只有上快速公路超过 70 km/h 时后排才需要系安全带。',
      },
      {
        en: 'Only the unbuckled rear passenger gets a warning; the driver never gets demerit points.',
        zh: '只口头教育后排乘客，绝不会扣司机的分。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, Traffic Police actively enforce rear-seat belt compliance! Drivers have a statutory duty to ensure EVERY passenger (front and rear) wears a seatbelt — otherwise the driver incurs 3 demerit points!',
      zh: '国内很多长辈或朋友坐后排习惯不系安全带，甚至只罚不扣司机分；在新加坡后排不系安全带，连累司机本人直接扣 3 分 + 罚款！开车起步前务必回头督促全车系好安全带！',
    },
    cnDriverTrap: {
      en: 'Protect your precious 12-point P-plate quota! If your visiting parents or friends sit in the back seat unbuckled in Singapore, YOU the driver lose 3 demerit points!',
      zh: 'P牌护分警钟：亲友来坡坐你车后排如果习惯性不系安全带，被交警骑警探头一看拦下——扣的是你司机的 3 分！全员咔哒系好再松手刹！',
    },
    btdReference: 'BTD Chapter: Seatbelt Law — Rear Passengers & Driver Liability (3 Points)',
    difficulty: 1,
    tags: ['seatbelt-law', 'rear-seat', '3-points', 'cn-trap'],
  },
  {
    id: 'CNS-044',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'After a minor fender-bender on a Singapore road where nobody is injured and no government property or foreign vehicle is damaged, what should the two drivers do instead of leaving their cars blocking live lanes waiting for Traffic Police?',
      zh: '在新加坡道路上发生轻微刮擦追尾，无人受伤且未损坏政府公物，双方司机应当如何处理，而不是像国内部分习惯那样把车一直停在主路正中间等交警来画线定责？',
    },
    options: [
      {
        en: 'Leave both cars frozen in Lane 1 for 2 hours and dial 999 demanding a Traffic Police officer come measure skid marks.',
        zh: '两辆车原封不动堵在第 1 车道两小时，打 999 要求交警必须到场拿尺子量责。',
      },
      {
        en: 'Quickly take clear photos/video of vehicle positions, licence plates, and damage, then move the vehicles immediately off the live lanes to a safe place to exchange particulars and report to insurers within 24 hours!',
        zh: '迅速用手机拍下车辆位置、车牌与受损部位清晰照片（结合行车记录仪），随后立即将车辆移开主行车道至安全处交换驾照/联系方式，并在 24 小时内向各自保险公司申报（无需报警等交警到场）！',
      },
      {
        en: 'Settle in cash only because insurers require a Police crime number for bumper scratches.',
        zh: '只能付现金私了，否则没交警回执保险一律不赔。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore, Traffic Police do NOT attend non-injury private-vehicle fender-benders! Blocking live lanes unnecessarily causes secondary crashes; photograph, move aside safely, exchange NRIC/FIN/particulars, and file your Motor Accident Report with your insurer within 24 hours! (Call 999 Police ONLY if someone is injured, government property is hit, a foreign-registered vehicle/pedestrian/cyclist is involved, or hit-and-run!).',
      zh: '在新开车必懂实操规则！新加坡无人受伤的普通两车小刮擦交警不出警定责（全靠行车记录仪+照片由双方保险公司按新加坡判例框架定责）；拍完照必须立刻挪车让道，交换身份与车险信息并在 24 小时内报保险！（唯有：有人受伤、撞坏路灯护栏政府公物、涉及外国车牌/行人/骑行者或肇事逃逸才需报警）。',
    },
    cnDriverTrap: {
      en: 'Know WHEN to call 999 Traffic Police in SG vs moving aside + reporting to insurer within 24h: non-injury local car scratch = photo + move off road + 24h GIA insurance report! Injury / govt property / foreign car / hit-and-run = Police report!',
      zh: '别傻停在快速公路主线干等交警来开“事故责任认定书”（新加坡轻微无伤事故交警根本不出警，还可能因阻碍交通罚你）！拍照 → 立即挪到安全处 → 交换信息 → 24小时内报保险中心！',
    },
    btdReference: 'BTD Chapter: Action in the Event of an Accident',
    difficulty: 2,
    tags: ['accident-sop', '24-hour-report', 'move-vehicles', 'cn-trap'],
  },
  {
    id: 'CNS-045',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In a road accident in Singapore where a person IS injured (even slightly), or government property (such as a guardrail, lamp post, or road sign) is damaged, what is the driver’s strict legal obligation?',
      zh: '如果在新加坡发生的交通事故中有人受伤（哪怕轻伤），或撞损了防撞护栏、路灯、路牌等政府公共设施，驾驶员必须履行什么法定义务？',
    },
    options: [
      {
        en: 'Drive home first and send an email next week.',
        zh: '先把车开回家，下周发封邮件说明即可。',
      },
      {
        en: 'Move the injured person roughly by dragging them into your boot to drive to a clinic.',
        zh: '强行拖拽伤者塞进后备箱自己送小诊所。',
      },
      {
        en: 'Stop immediately, render reasonable assistance / call 995 (SCDF Ambulance) & 999 (Police), do NOT move vehicles involved in an injury crash unless necessary to save life/prevent grave danger, and lodge an official Police report as soon as possible (within 24 hours)!',
        zh: '立即停车、开启双闪警示，第一时间拨打 995（救护/民防）与 999（报警）救助伤者，除抢救生命或防重大次生危险外保留人伤现场不擅自挪车，并依法在 24 小时内完成警方报案！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Contrast non-injury vs injury crashes clearly for BTT: (1) Emergency numbers in Singapore are 999 (Police) and 995 (SCDF Ambulance / Fire) — NOT 110 / 120 / 122! (2) In an injury accident, do NOT move the vehicles without Police permission unless strictly necessary to free a trapped victim or prevent fire/further crash!',
      zh: '两大必背点：① 新加坡报警是 999、叫救护车与消防车是 995（别背成国内 110/120/122！）；② 无人伤小刮擦要拍照立刻挪车，但一旦有人受伤，原则上严禁擅自移动事故车辆破坏现场，且切勿随意搬动颈椎/重伤员（除非车辆起火危及生命）！',
    },
    cnDriverTrap: {
      en: 'Memorise Singapore’s emergency numbers: 999 = Police, 995 = Ambulance / Fire (SCDF), 1800-2255-582 = LTA EMAS Expressway Recovery (forget 110 / 120 / 122)!',
      zh: '紧急电话别按成 110/122！新加坡：999 报警，995 救护车/消防车，且人伤事故现场不可随意移车！',
    },
    btdReference: 'BTD Chapter: Injury Accidents & Emergency Numbers (999 / 995)',
    difficulty: 2,
    tags: ['injury-accident', '999-995', 'do-not-move-vehicle', 'cn-trap'],
  },
  {
    id: 'CNS-046',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In Singapore, when you approach an unsignalised junction showing an inverted white triangle with a thick red border (GIVE WAY) vs a red octagonal sign (STOP), what is the exact legal difference?',
      zh: '在新加坡无红绿灯路口，遇到红边白底倒三角形标志（GIVE WAY 让路）与红底白字八角形标志（STOP 停车）时，法定动作的核心区别是什么？',
    },
    options: [
      {
        en: 'At a STOP sign (solid white stop line), you MUST bring your vehicle to a complete 0 km/h halt behind the line EVERY time even if the main road looks empty; at a GIVE WAY sign (broken double white lines), you slow down ready to stop and yield to priority traffic, proceeding cautiously if clear!',
        zh: '遇到 STOP 八角牌（配实线停止线），哪怕主路空无一车也必须百分之百完全停稳（0 km/h）观察后才能走；遇到 GIVE WAY 倒三角牌（配双虚线让路线），则提前减速备刹礼让优先车流，若完全空旷安全可缓速通过！',
      },
      {
        en: 'Both signs allow rolling through at 15 km/h if no cars are visible.',
        zh: '只要没看见来车，两种标志都可以 15 km/h 溜车不踩停通过。',
      },
      {
        en: 'Give Way requires a 5-second stop, whereas Stop only applies to lorries.',
        zh: '让路牌要求停满 5 秒，而停车牌只针对货车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Classic BTT & practical test instant-fail point! Rolling through a STOP sign at 3 km/h (“rolling stop”) without a complete wheel-halt behind the solid white stop line is an immediate failure/offence, even on a deserted street!',
      zh: '国内很多司机把“停”字牌当成“减速让行”溜车滑过去；在新加坡看到八角红牌 STOP + 地上单条粗白实线，哪怕方圆一公里没车，车轮也必须彻底静止停顿一下（Complete stop）再看右—左—右起步！',
    },
    cnDriverTrap: {
      en: 'Never do a “rolling stop (溜车不断停)” at a Singapore octagonal STOP sign! Solid white line = wheels MUST hit 0 km/h; double dashed white line = Give Way!',
      zh: '国内常把停车让行溜车带过；新加坡八角 STOP 配地上单白实线 = 车轮必须彻底刹停到 0 km/h，倒三角 GIVE WAY 配地上双白虚线 = 减速让路！',
    },
    btdReference: 'BTD Chapter: Mandatory Signs — STOP vs GIVE WAY',
    difficulty: 1,
    tags: ['stop-vs-give-way', 'complete-stop', 'cn-trap'],
  },
  {
    id: 'CNS-047',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'You are driving along a Singapore street and spot a Road Hump (路隆) ahead. Which TWO rules apply regarding road humps in Singapore BTT?',
      zh: '你在新加坡街道行驶看到前方设有一道路隆（Road Hump，即凸起减速拱）。在新加坡 BTT 中关于路隆有哪两条必考规定？',
    },
    options: [
      {
        en: 'Accelerate over road humps so suspension springs compress smoothly, and you may park on wide humps.',
        zh: '加速冲过路隆让悬挂干脆回弹，且宽平的路隆上允许停车。',
      },
      {
        en: 'Slow down BEFORE reaching the road hump (to protect suspension/control and avoid jolting passengers/loads), AND never park or leave a vehicle standing on a road hump!',
        zh: '① 到达路隆前提前减速慢行（防止底盘失控弹跳及颠伤乘客）；② 严禁在任何路隆上泊车或停放车辆！',
      },
      {
        en: 'Swerve into the oncoming right lane to go around one end of the hump.',
        zh: '借道冲进右侧对向车道绕开路隆边缘。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Singapore HDB estates and Silver/School Zones have substantial asphalt road humps (路隆) painted with white directional triangles — slow down early before your front wheels hit them, and remember Highway Code Para 91 explicitly bans parking on road humps!',
      zh: '新加坡的“路隆（Road Hump）”比国内窄橡胶减速带高大厚实得多，不提前减速以 50 km/h 冲上去真会磕穿底盘托底飞起！且《公路法典》明令路隆上严禁停车！',
    },
    cnDriverTrap: {
      en: 'SG asphalt “路隆 (Road Humps)” are tall, wide humps (not thin yellow-black rubber strips) — hit one at 50 km/h and you’ll scrape your bumper! Plus: parking ON a road hump is explicitly tested as ILLEGAL!',
      zh: '新加坡“路隆”是大号沥青拱包（不是国内那种薄橡胶条），不减速会直接托底飞跳；同时牢记考点：路隆上面绝对禁止停车！',
    },
    btdReference: 'BTD Chapter: Road Humps & Parking Prohibitions',
    difficulty: 1,
    tags: ['road-hump', 'no-parking', 'sg-mandarin-terms', 'cn-trap'],
  },
  {
    id: 'CNS-048',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In Mainland China, drivers commonly switch on hazard warning lights (双闪应急灯) while continuing to drive in heavy rain or fog. What is the strict Singapore BTT rule on using hazard warning lights?',
      zh: '在国内下大暴雨行车时，很多司机习惯一边开着双闪应急灯（Hazard Warning Lights）一边继续往前开。在新加坡 BTT 中，关于双闪灯的使用铁律是什么？',
    },
    options: [
      {
        en: 'Always switch on hazard lights whenever driving in heavy rain or inside tunnels.',
        zh: '只要下大雨或进地下隧道行驶，就必须全程开启双闪灯往前开。',
      },
      {
        en: 'Switch on hazard lights to park legally on double yellow lines while buying coffee.',
        zh: '去路边买咖啡时，只要打开双闪灯就可以合法停在双黄线上。',
      },
      {
        en: 'Use hazard lights ONLY when your vehicle is stationary due to a breakdown/emergency obstructing traffic (or briefly to warn following traffic of a sudden obstruction ahead) — do NOT drive continuously in rain with hazard lights on (use dipped headlights instead, because hazard lights disable your turn indicators)!',
        zh: '双闪灯仅用于车辆因故障/紧急情况被迫停靠阻碍交通（或短暂警示后车前方突发急停）—— 严禁在下大雨正常行驶中全程开着双闪盲开（雨天应开近光灯，开双闪会让你的左右转向灯彻底失效且令后车误以为你停着不动）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'TOP-TIER BTT TRAP FOR CHINESE DRIVERS! In Singapore BTT, driving in heavy rain = switch on DIPPED HEADLIGHTS (NOT hazard lights!). Driving with hazard lights on masks your left/right turn signals and makes following traffic think your car is stationary! Also, hazard lights NEVER legalise illegal parking!',
      zh: '【中国老司机十有八九做错的 BTT 高频神坑】国内高速暴雨天大家全开双闪跑；在新加坡 BTT 考题里，“大雨行车开双闪灯（Hazard lights）”是 100% 的错误选项！标准答案永远是开启近光灯（Dipped headlights）！因为双闪一开，变道打转向灯完全失效，后车还分不清你是停在路中还是在走！',
    },
    cnDriverTrap: {
      en: 'EXAM ALERT: In SG BTT, if a question asks what lights to turn on while driving in heavy rain -> ALWAYS pick Dipped Headlights, NEVER pick Hazard Warning Lights!',
      zh: '【必背避坑铁律】BTT 问“下大雨行车该开什么灯”→ 闭眼秒选 近光灯（Dipped Headlights），千万别按国内习惯选“双闪灯（Hazard Lights）”！双闪只给抛锚停着的车用（也不是违停免死金牌）！',
    },
    btdReference: 'BTD Chapter: Proper Use of Hazard Warning Lights vs Dipped Headlights',
    difficulty: 2,
    tags: ['hazard-lights-trap', 'heavy-rain', 'dipped-headlights', 'cn-trap', 'golden-archetype'],
  },
  {
    id: 'CNS-049',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In Singapore’s computerised BTT touch-screen exam room (at CDC, BBDC, or SSDC), what is the exact question count, option count, time limit, and passing threshold?',
      zh: '在新加坡三大驾校（CDC / BBDC / SSDC）的官方 BTT 触屏机考考场中，总题数、每题选项数、考试时长及及格分数线分别是多少？',
    },
    options: [
      {
        en: '50 Multiple-Choice Questions, 3 options per question (1 correct answer), 50 minutes, and 45 / 50 (90%) to pass (maximum 5 wrong answers allowed)!',
        zh: '50 道单选题、每题仅 3 个选项（3选1，无判断题与多选题）、限时 50 分钟、答对 45 / 50（90%）及格（最多只能错 5 题）！',
      },
      {
        en: '100 questions (4-option MCQ + True/False), 45 minutes, and 90/100 to pass.',
        zh: '100 道题（4选1单选 + 判断题）、45 分钟、90 分及格。',
      },
      {
        en: '60 questions, 4 options per question, 60 minutes, and 48/60 (80%) to pass.',
        zh: '60 道题、每题 4 个选项、60 分钟、80% 及格。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Because there are 50 questions instead of 100, EVERY single mistake costs 2%! Getting 6 questions wrong = 44/50 = 88% = FAIL! On the upside, 3 options (no multi-select, no tricky True/False word games) and 50 generous minutes give you time to read every word carefully.',
      zh: '知己知彼百战百胜！新加坡 BTT 只有 50 题（全部 3 选 1），时间充裕到 50 分钟（通常 15 分钟就做完了），但容错率极严：错 5 题及格（45分），错第 6 题（44分）当场挂科重约！千万别图快秒交卷，用足时间把标记题检查两遍！',
    },
    cnDriverTrap: {
      en: '1 question = 2% in SG BTT! Only 5 mistakes allowed out of 50 questions (6 wrong = 44/50 FAIL), and booking the next BTT slot can take weeks — double-check every flagged question before hitting Submit!',
      zh: '国内科一能错 10 题，新加坡 BTT 统共 50 题最多只能错 5 题（一题占 2 分）！挂一次不仅损失考试费，重新抢考位往往要再等好几周，交卷前务必逐题复查！',
    },
    btdReference: 'SPF Traffic Police BTT Official Format',
    difficulty: 1,
    tags: ['btt-exam-format', '45-of-50', '3-options', 'cn-trap'],
  },
  {
    id: 'CNS-050',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'You are driving into Malaysia (Johor Bahru) or renting/driving a Singapore-registered private car toward Woodlands / Tuas Checkpoint. Although not a standard junction question, what famous fuel-gauge legal rule applies to Singapore-registered petrol/CNG cars leaving Singapore (and general pre-trip checks in BTD)?',
      zh: '在新加坡《基本驾驶理论》行车前检查（POWDER / 仪表检查）及本地法规常识中，行车前检查车辆状态的核心项目包括哪些？若发现制动液液位异常偏低或刹车踏板踩到底发软绵绵（Spongy），应当怎么做？',
    },
    options: [
      {
        en: 'Drive gently on the left lane to your workplace first and check it on Sunday.',
        zh: '先靠最左车道慢悠悠开去上班，等周日有空再去修。',
      },
      {
        en: 'Do NOT drive the vehicle at all — a spongy brake pedal or low brake fluid indicates air or a hydraulic leak in the braking system that can cause total brake failure; have a qualified mechanic rectify it immediately!',
        zh: '绝对不可继续驾车上路 —— 刹车踏板发软绵或制动液异常下降意味着液压制动管路进气或漏油，随时可能彻底刹车失灵，必须立即交由专业技师检修！',
      },
      {
        en: 'Top up the brake fluid reservoir with tap water and drive on.',
        zh: '往刹车油壶里兑点自来水灌满继续开。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'High-yield BTD vehicle-check question! A “spongy” brake pedal (or pedal sinking slowly to the floor) signals air in the hydraulic brake lines or leaking brake fluid — NEVER drive the vehicle on public roads in that state!',
      zh: 'BTD 车辆机械常识高频必考题！题干只要出现刹车踏板“软绵绵（Spongy）”或踩下去发虚沉底，代表制动管路混入空气或漏刹车油 —— 标准答案永远是严禁开车上路，立即送修！',
    },
    cnDriverTrap: {
      en: 'Key English BTT mechanical keyword to recognise instantly: “Spongy brake pedal” (刹车踏板发软发虚) = hydraulic air/leak -> DO NOT DRIVE!',
      zh: '英文考卷高频机械词秒认：看到 Spongy（像海绵一样软绵绵的刹车踏板）= 刹车系统进气/漏油故障 → 直接选【Do not drive / Have it checked immediately】！',
    },
    btdReference: 'BTD Chapter: Pre-Driving Checks & Brake System Faults',
    difficulty: 2,
    tags: ['spongy-brakes', 'vehicle-checks', 'english-terms', 'cn-trap'],
  },
  {
    id: 'CNS-051',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'In English/Chinese BTT questions on clutch control and manual/general driving habits, what is wrong with “riding the clutch” (长时间半踩离合器 / 把左脚一直搭在离合踏板上) while cruising?',
      zh: '在新加坡 BTT 驾驶操作题中（即使你换 3A 自动挡，BTT 统考卷同样会考手动挡离合器基础常识！），行驶中为什么严禁“把左脚一直搭靠在离合器踏板上（Riding the clutch）”？',
    },
    options: [
      {
        en: 'It makes the car accelerate past 90 km/h.',
        zh: '会导致车速自动飙升超过 90 km/h。',
      },
      {
        en: 'It locks the steering wheel on left turns.',
        zh: '左转时会锁死方向盘。',
      },
      {
        en: 'It causes premature clutch slip and rapid wear of the clutch lining, reduces power transmission, and weakens vehicle control!',
        zh: '会导致离合器片长期处于半打滑摩擦状态，造成离合器异常磨损烧蚀（Clutch wear/slip）、动力流失及车辆控制力下降！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Important heads-up for China Class C2 (auto) holders! Everyone takes the SAME unified Basic Theory Test in Singapore — so BTT still asks 1–2 easy questions on manual gear/clutch basics (“riding the clutch” = clutch wear/slip; “coasting with clutch down” = loss of engine braking & control; steep hill = engage low gear)!',
      zh: '【C2 自动挡换 3A 考生特别提醒】新加坡 BTT 不分手动卷和自动卷（全岛同一套题库）！你只需记住关于离合器的两句口诀就能满分拿下：① 脚搭离合上（Riding the clutch）= 磨损打滑（Wear & slip）；② 踩死离合滑行（Coasting）= 丧失引擎制动与控车力（禁止！）！',
    },
    cnDriverTrap: {
      en: 'Even if converting PRC C2 -> SG Class 3A (Auto), SG BTT uses ONE unified question pool! Know two clutch facts: (1) Riding clutch = rapid clutch wear/slip; (2) Coasting with clutch depressed = dangerous loss of control!',
      zh: '哪怕你国内考的是 C2 自动挡、从未摸过离合器，新加坡 BTT 也是统考一张卷！背熟这两条离合器必考常识，白拿这 2–4 分！',
    },
    btdReference: 'BTD Chapter: Clutch Control — Riding the Clutch',
    difficulty: 2,
    tags: ['riding-the-clutch', 'c2-to-3a-tip', 'cn-trap'],
  },
  {
    id: 'CNS-052',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Look closely at how BTT words “Free-wheeling / Coasting” (空挡或踩下离合滑行) when approaching a red traffic light or turning a corner: should you depress the clutch early and coast smoothly for the last 50 metres to stop?',
      zh: '在接近红灯停车或转弯过弯时，为了平顺不顿挫，可以提前 50 米就把离合器踩到底（或推入 N 空挡）让车辆自由滑行过去吗？',
    },
    options: [
      {
        en: 'No — never coast in neutral or with the clutch held down! Keep the gear engaged so engine braking assists deceleration and tyres retain stable drivetrain control (depressing the clutch only right before the engine stalls as you stop).',
        zh: '绝对不可以 —— 严禁空挡或早踩离合长距离滑行！应保持挡位结合，利用发动机制动辅助平顺减速并维持驱动轮抓地稳定（仅在车速极低快要停车熄火前最后一刻才踩下离合）！',
      },
      {
        en: 'Yes — coasting for 50 metres saves fuel and is recommended by BTD.',
        zh: '可以 —— 提前 50 米空挡滑行省油，是官方推荐做法。',
      },
      {
        en: 'Yes, especially when rounding a wet bend.',
        zh: '可以，尤其在雨天湿滑弯道踩死离合滑行最稳。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Coasting round a corner or down to traffic lights with the clutch depressed (or in Neutral) removes engine braking, actually INCREASES rolling speed into bends, and makes skidding more likely!',
      zh: 'BTT 必考驾驶原题！过弯或减速时踩下离合器/挂空挡滑行（Coasting / Free-wheeling），失去了引擎制动牵引，雨天过弯反而极易侧滑失控，在 BTT 中一律选“危险、禁止”！',
    },
    cnDriverTrap: {
      en: 'Old-school fuel-saving folk habit in China (“空挡滑行省油”) is 100% WRONG in modern cars and strictly penalised in SG BTT & practical tests!',
      zh: '老一辈常念叨的“提前摘空挡滑行省油”在电喷车时代既不省油更极其危险，在新加坡理论与路考中沾边必错！',
    },
    btdReference: 'BTD Chapter: Coasting & Cornering Control',
    difficulty: 2,
    tags: ['no-coasting', 'clutch-control', 'cornering', 'cn-trap'],
  },
  {
    id: 'CNS-053',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'How should your hands hold and turn the steering wheel according to Singapore’s official Basic Theory of Driving (and what steering habits are marked wrong)?',
      zh: '根据新加坡官方《基本驾驶理论》规范，正常行驶与转弯时双手应当如何握持与操作方向盘（哪些习惯动作在考题中属于错误做法）？',
    },
    options: [
      {
        en: 'Grip the bottom spoke with one hand while resting your right elbow out the open window.',
        zh: '单手捏方向盘最下方，右胳膊肘搭在车窗外耍帅。',
      },
      {
        en: 'Keep BOTH hands firmly on the outside rim of the steering wheel (at roughly the 9-and-3 or 10-and-2 clock position), using smooth push-pull / controlled steering — never steer one-handed with your palm (“palming”) or hook thumbs inside the spokes!',
        zh: '双手稳握方向盘外圈两侧（约 9 点与 3 点或 10 点与 2 点钟位置）平顺推拉转向 —— 严禁单手搓盘（Palming）、严禁脱把回轮、严禁把手臂搁在窗框上开车！',
      },
      {
        en: 'Let go of the steering wheel completely after every turn so it spins back freely.',
        zh: '每次转完弯直接松开双手任由方向盘飞速自转回正。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'BTD tests proper steering posture explicitly: keep both hands on the steering wheel (except momentarily to shift gears/controls), sit at a comfortable distance with slight elbow bend, and never let the wheel spin loose unguided!',
      zh: '老司机改毛病送分题！国内很多人习惯单手揉轮、转完弯松手让方向盘自己甩回来；在新加坡 BTT 考题中，单手搓盘、撒手回正、胳膊搭窗沿全部属于明确错误项，认准“双手稳握 9点3点 / 10点2点位置”！',
    },
    cnDriverTrap: {
      en: 'Veteran driver bad habits like one-hand palming (“单手揉轮”) or letting the wheel spin back freely (“撒手自动回正”) are explicitly tested as UNSAFE in SG BTT!',
      zh: '老司机最爱的“单手一把揉盘”和“出弯撒手自动回轮”在 BTT 卷子里必判错！答题时老老实实选“双手稳握方向盘平顺转向与回正”！',
    },
    btdReference: 'BTD Chapter: Steering Posture & Control',
    difficulty: 1,
    tags: ['steering-posture', 'both-hands', 'cn-trap'],
  },
  {
    id: 'CNS-054',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'When parking your car on a downhill or uphill roadside slope next to a left kerb in Singapore, besides engaging the handbrake/parking brake firmly, what extra safety precaution is taught in BTD?',
      zh: '在新加坡靠左路缘的上坡或下坡路段侧方停好车准备离开时，除了拉紧手刹（驻车制动）外，《基本驾驶理论》还教授什么防溜车双重保险措施？',
    },
    options: [
      {
        en: 'Leave the gearbox in Neutral (N) so tow trucks can push it easily.',
        zh: '把挡位留在空挡（N挡），方便别人推车。',
      },
      {
        en: 'Leave the engine running with dipped headlights on.',
        zh: '不熄火并一直开着近光灯。',
      },
      {
        en: 'Engage Park (P) (or 1st gear uphill / Reverse gear downhill in a manual) AND angle the front wheels appropriately toward/against the left kerb so if brakes ever fail, the left kerb acts as a chock stopping the car from rolling into live traffic!',
        zh: '挂入 P 挡（手动挡上坡挂 1 挡、下坡挂倒挡 R），并将前轮适当打向利用左侧路缘石卡位阻挡——万一手刹意外松脱，左侧马路牙子能第一时间顶住车轮防止溜进主车道！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Notice how LHT flips the kerb side on slopes! Because the kerb is on your LEFT: parked downhill, turn front wheels LEFT toward the kerb; parked uphill with a kerb, turn front wheels RIGHT (away from kerb) so if the car rolls back, the back of the front-left tyre wedges straight against the left kerb!',
      zh: '高阶空间防坑题！因为新加坡靠左停在左侧路缘旁：① 下坡停车：前轮往左打（向前溜就顶住左路缘）；② 有路缘上坡停车：前轮略往右打（一旦往后溜，左前轮后沿正好立刻抵死在左侧路缘石上）！配合 P 挡（手动上1下R）万无一失！',
    },
    cnDriverTrap: {
      en: 'Spatial kerb flip on slopes! In China the curb is on the RIGHT; in Singapore the kerb is on the LEFT — Downhill = turn wheels LEFT into left kerb; Uphill with kerb = turn wheels RIGHT so rear of left front wheel catches the left kerb!',
      zh: '坡道防溜打轮方向与国内镜像！新加坡马路牙子在【左边】：下坡前轮向左打顶路缘；上坡（有路缘）前轮向右打，万一后溜左前轮屁股刚好卡死在左路缘上！',
    },
    btdReference: 'BTD Chapter: Parking on Uphill & Downhill Gradients',
    difficulty: 3,
    tags: ['parking-on-slopes', 'kerb-wheel-angle', 'lht-geometry', 'cn-trap'],
  },
  {
    id: 'CNS-055',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'What is the rule regarding tyre inflation pressure (胎压) tested in Singapore BTT — when should you check tyre pressures, and what do under-inflated vs over-inflated tyres cause?',
      zh: '新加坡 BTT 关于轮胎气压（Tyre Pressure）的高频考点是什么：应当在轮胎什么状态下测胎压？胎压过低与胎压过高分别会导致什么后果？',
    },
    options: [
      {
        en: 'Check tyre pressure when tyres are COLD (before a long drive)! Under-inflation wears both outer edges, increases fuel consumption, and causes overheating/blowouts; Over-inflation wears the centre of the tread, gives a harsh ride, and reduces grip!',
        zh: '应在冷胎状态下检查胎压！胎压过低会加剧胎肩两侧磨损、费油且易发热爆胎；胎压过高则会加剧胎面正中央磨损、颠簸并减小抓地接触面积！',
      },
      {
        en: 'Bleed air out of hot tyres right after 1 hour on the expressway.',
        zh: '跑完 1 小时高速趁热胎赶紧放掉一点气降压。',
      },
      {
        en: 'Under-inflation improves fuel economy and wet braking.',
        zh: '胎压越低越省油、雨天刹车越快。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Frequently tested BTT maintenance triplet: (1) Check pressures when tyres are cold; (2) Under-inflated = outer shoulder wear + heat build-up/blowout + higher fuel use; (3) Over-inflated = centre tread wear + smaller contact patch / reduced road grip!',
      zh: 'BTT 机械养护送分三连：① 冷胎测压（切勿热胎放气！）；② 低压磨两边 + 发热爆胎 + 费油；③ 高压磨中间 + 接地面积变小抓地力下降！',
    },
    cnDriverTrap: {
      en: 'Never pick “let air out when tyres get hot in tropical weather”! Driving heats air naturally — manufacturer psi/kPa specs are ALWAYS for cold tyres!',
      zh: '别被赤道高温忽悠去选“跑热了放点气防爆胎”！热胎放气等凉下来就变成危险的低胎压，永远在【冷胎时】按车门B柱标准值充气！',
    },
    btdReference: 'BTD Chapter: Tyre Pressure — Cold Check, Under- vs Over-Inflation',
    difficulty: 2,
    tags: ['tyre-pressure', 'cold-tyres', 'vehicle-maintenance', 'cn-trap'],
  },
  {
    id: 'CNS-056',
    category: 'cn-to-sg-special-traps',
    stem: {
      en: 'Look at the wording of Singapore BTT answer options: when comparing “MUST / MUST NOT” (必须/严禁), “SHOULD” (应当), and absolute words like “Insist on your right of way” or “Sound horn continuously”, which exam-taking rule holds across official SG Traffic Police questions?',
      zh: '总结新加坡交警 BTT 官方真题选项规律：面对包含 “Insist on your right of way（坚持自己的优先权不让）”、“Sound horn continuously（连续按喇叭）” 或 “Accelerate to clear quickly（加速抢过）” 的选项，以及法规题中的强制词，应遵循什么黄金答题铁律？',
    },
    options: [
      {
        en: 'Options advising you to accelerate past hazards or insist on right of way are usually right because they keep traffic flowing fast.',
        zh: '选“加速快速通过危险”或“坚持自己路权”通常是正确的，因为能提高道路通行效率。',
      },
      {
        en: 'In SG BTT, safety and defensive yielding ALWAYS trump speed or ego: options saying “insist on right of way”, “accelerate to beat amber/overtake at hazard”, or “honk continuously” are ALWAYS wrong, while calm hazard anticipation, MSB checks, slowing early, and yielding to vulnerable road users win 48–50/50!',
        zh: '在新加坡 BTT 中，安全防御与礼让弱者永远压倒一切：凡出现“坚持路权不让”、“加速抢黄灯/抢过路口”、“连续鸣笛催促”的选项必错；认准提前减速、镜-灯-盲区（MSB）、礼让行人/骑行者及严守中新左行反转规则，即可稳拿 48–50 高分一次通关！',
      },
      {
        en: 'Always guess Option C whenever unsure.',
        zh: '遇到不会的题一律蒙 C 选项。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Mastering the 12 China->SG Left-Hand Traffic inversions + exact statutory numbers (3/6/9/20/50m, 1.5m, 1.6mm, 1.35m, 35µg/80mg, 16 km/h, 40/50/60/70/80/90 km/h, 7pm–7am, Sat 7:30am–11pm full-day bus lane, 13/24 pts) + Defensive Driving mindset guarantees a smooth first-attempt pass!',
      zh: '通关终极心法：搞定 12 大中新左行反直觉规则反转 + 背牢 核心精确数字串 + 贯彻 防御性驾驶（绝不抢行、绝不斗气、弱者优先），哪怕只花 2–3 小时高效特训，上考场也能稳稳拿下 48–50 分一把过！',
    },
    cnDriverTrap: {
      en: 'Final 90%->98% booster: Read EVERY word of all 3 options before tapping on the driving-centre touch screen — watch out for “NOT / EXCEPT / UNLESS” (除…以外 / 除非 / 禁止) in the stem!',
      zh: '考场触屏终极叮嘱：50 分钟考 50 题时间极度宽裕，落指前务必看清题干是在问“正确（Correct）”还是“错误/禁止（Incorrect / NOT allowed / EXCEPT）”，祝一把满分拿证！',
    },
    btdReference: 'BTD Comprehensive Exam Mastery Principles',
    difficulty: 1,
    tags: ['exam-strategy', 'defensive-driving', 'cn-trap', 'golden-archetype'],
  },
];
