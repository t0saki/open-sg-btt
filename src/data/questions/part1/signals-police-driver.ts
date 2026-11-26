import { BttQuestion } from '../../../types/schema';

export const SIGNALS_POLICE_DRIVER_QUESTIONS: BttQuestion[] = [
  {
    id: 'SPD-001',
    category: 'signals-police-driver',
    stem: {
      en: 'What is the exact sequence of standard three-colour traffic light signals in Singapore starting from Green?',
      zh: '在新加坡，标准三色红绿灯从“绿灯”开始的完整变换顺序是什么？',
    },
    options: [
      {
        en: 'Green -> Amber -> Red -> Green (directly from Red to Green, with NO Red+Amber phase).',
        zh: '绿灯 -> 黄灯（琥珀色） -> 红灯 -> 绿灯（由红灯直接变绿灯，中间没有“红+黄同亮”阶段）。',
      },
      {
        en: 'Green -> Amber -> Red -> Red and Amber together -> Green.',
        zh: '绿灯 -> 黄灯 -> 红灯 -> 红黄灯同时亮 -> 绿灯。',
      },
      {
        en: 'Green -> Flashing Green -> Amber -> Red -> Green.',
        zh: '绿灯 -> 绿灯闪烁 -> 黄灯 -> 红灯 -> 绿灯。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'High-frequency BTT classic! Singapore traffic lights cycle strictly: GREEN -> AMBER -> RED -> GREEN. Unlike the UK or Hong Kong, there is NO "Red + Amber" phase before Green, and unlike parts of Mainland China, car green lights do NOT flash before turning Amber!',
      zh: 'BTT必考送分/防坑题！新加坡机动车红绿灯严格按“绿 → 黄 → 红 → 绿”直接跳变：① 没有英国/香港那种变绿前的“红黄同亮”；② 也没有国内很多城市的“绿灯倒计时闪烁”，绿灯会直接切黄灯！',
    },
    cnDriverTrap: {
      en: 'Two surprises for China drivers: (1) No countdown timer or flashing green car light in Singapore — green turns straight to amber, so always slow down approaching junctions! (2) Never select the UK "Red + Amber" distractor in BTT!',
      zh: '两大差异必记：① 新加坡机动车绿灯没有读秒倒计时也不会绿闪，说变黄就变黄，过路口严禁加速抢绿灯尾；② 考试千万别误选英式“红黄同亮（Red + Amber）”干扰项！',
    },
    btdReference: 'BTD Traffic Light Signals — Sequence',
    difficulty: 1,
    tags: ['traffic-lights', 'light-sequence', 'cn-trap'],
  },
  {
    id: 'SPD-002',
    category: 'signals-police-driver',
    stem: {
      en: 'What does a steady AMBER traffic light signal mean when you are approaching a junction?',
      zh: '当你驶近路口看到常亮的琥珀色“黄灯（Amber Light）”时，它的法定含义是什么？',
    },
    options: [
      {
        en: 'Accelerate briskly to clear the intersection before the red light appears.',
        zh: '迅速踩油门加速，抢在红灯亮起前冲过路口。',
      },
      {
        en: 'STOP behind the stop line — you may proceed ONLY if your vehicle has already crossed the stop line or is so close to it that stopping suddenly might cause an accident.',
        zh: '在停止线后停车——仅当车辆已越过停止线，或黄灯亮起时距停止线太近以致急刹可能引发追尾事故时，方可继续安全通过。',
      },
      {
        en: 'Give way to traffic on the right and turn left freely.',
        zh: '礼让右侧来车并可自由左转。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore law, a steady Amber light means STOP behind the stop line — NOT "speed up"! The sole exception is when you are already so close to the stop line when amber illuminates that harsh braking would endanger safety.',
      zh: '在新加坡交规中，常亮黄灯的法定本义就是“在停止线后停车（STOP）”！唯一允许通过的例外是变黄瞬间车已过线或紧贴停止线、急刹会导致危险追尾；绝不允许老远看到黄灯反而踩油门“抢黄灯”！',
    },
    cnDriverTrap: {
      en: 'Singapore red-light cameras sit at almost every major junction with high-speed sensors — pressing the accelerator when amber lights up is the #1 way drivers collect a 12-point red-light ticket!',
      zh: '新加坡几乎每个主干道大路口都装有高灵敏度闯红灯抓拍电眼——看到黄灯还习惯性补一脚油门冲线，十有八九会在进线前0.1秒切红灯直接被扣12分！',
    },
    btdReference: 'BTD Traffic Light Signals — Steady Amber Light',
    difficulty: 1,
    tags: ['traffic-lights', 'amber-light', 'stop-line'],
  },
  {
    id: 'SPD-003',
    category: 'signals-police-driver',
    stem: {
      en: 'You are approaching a traffic-light junction and the signal in your favour has been GREEN for some time. How should you approach the junction?',
      zh: '你正驶近一个红绿灯路口，你方向的绿灯已经亮了一段时间。你应当如何驶近该路口？',
    },
    options: [
      {
        en: 'Maintain your maximum speed limit since green guarantees clear passage.',
        zh: '保持最高限速原速冲过，因为绿灯保证绝对畅通。',
      },
      {
        en: 'Accelerate slightly so you make it across before the light changes to amber.',
        zh: '稍微加速，争取在变黄灯之前冲过停止线。',
      },
      {
        en: 'Ease off / slow down slightly, check mirrors, and be prepared to stop safely in case the light changes to amber or a hazard appears.',
        zh: '适当收油减速、扫视后视镜并做好备刹准备，以防绿灯随时变黄或路口突发险情。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT wording trap ("44/50 killer")! Even when approaching a GREEN traffic light, the official BTD answer is ALWAYS "slow down / ease off and be ready to stop" — NEVER "maintain speed" or "accelerate"!',
      zh: 'BTT头号“44分惜败”高频原题陷阱！哪怕前方是绿灯，标准答案也永远是“减速并随时准备安全停车（Slow down and be ready to stop）”，选“保持车速（Maintain speed）”或“加速通过”必错！',
    },
    cnDriverTrap: {
      en: 'Because Singapore has NO countdown numbers on car traffic lights, a "stale green" light can turn amber at any instant — BTT strictly tests slowing down even on green!',
      zh: '正因为新加坡绿灯不读秒不闪烁，“亮了很久的绿灯”随时会秒切黄灯，所以新加坡BTT铁律：见绿灯路口也要收油减速备刹！',
    },
    btdReference: 'BTD Approaching Green Traffic Lights',
    difficulty: 2,
    tags: ['traffic-lights', 'green-light-trap', 'exam-recall', 'cn-trap'],
  },
  {
    id: 'SPD-004',
    category: 'signals-police-driver',
    stem: {
      en: 'At a standard signalised junction in Singapore WITHOUT a separate channelised slip road or green left-turn arrow, your traffic light is RED. May you turn LEFT after yielding to pedestrians and cross-traffic?',
      zh: '在新加坡普通红绿灯路口（既无导流岛隔开的专用左转辅道，也未亮起左转绿箭头），当前红灯亮着。你可以在礼让行人和横向来车后直接左转吗？',
    },
    options: [
      {
        en: 'No — turning left on a red light is strictly illegal in Singapore and counts as beating a red light (12 demerit points).',
        zh: '绝对不可以——在新加坡红灯直接左转属于严重违法，按闯红灯严惩（记12分违例分并重罚$400）。',
      },
      {
        en: 'Yes, left turns on red are permitted by default just like right turns on red in China.',
        zh: '可以，就像中国红灯默认允许右转一样，新加坡红灯默认允许左转。',
      },
      {
        en: 'Yes, between 11:00 PM and 6:00 AM when roads are quiet.',
        zh: '可以，在晚11:00至早6:00车少时段允许红灯左转。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'NEVER turn left on a red light in Singapore! Unless there is an illuminated Green Left-Turn Arrow or a pre-signalised left-turn Slip Road governed by a Give Way sign, turning left on red is beating a red light (12 demerit points — one more tiny offence revokes a P-plate!).',
      zh: '刻进骨子里的保命铁律：新加坡【红灯严禁左转】！没有左转绿箭头、也没有分流岛辅道（Slip road）时，红灯左转直接按闯红灯扣12分罚$400（换证新手P牌一年满13分直接吊销驾照）！',
    },
    cnDriverTrap: {
      en: 'NUMBER-ONE MUSCLE-MEMORY TRAP FOR CHINESE DRIVERS! In China near-side turn on red (红灯右转) is legal by default; in Singapore near-side turn on red (红灯左转) is STRICTLY ILLEGAL!',
      zh: '中国老司机赴新第一大扣12分重灾区！国内靠右行“红灯默认可右转”；新加坡靠左行“红灯绝对禁止直接左转”，千万管住脚！',
    },
    btdReference: 'BTD Traffic Light Signals — Red Light Prohibition (12 DIPS Points)',
    difficulty: 2,
    tags: ['red-light', 'no-left-turn-on-red', '12-points', 'cn-trap'],
  },
  {
    id: 'SPD-005',
    category: 'signals-police-driver',
    stem: {
      en: 'The main circular traffic light at a junction is RED, while a GREEN RIGHT-TURN ARROW is illuminated simultaneously. Which vehicles may move?',
      zh: '路口主圆形信号灯为红灯，但同时亮起了“绿色右转箭头灯”。此时哪些车辆可以通行？',
    },
    options: [
      {
        en: 'All vehicles in every lane may move slowly across the junction.',
        zh: '所有车道的车辆均可缓慢通过路口。',
      },
      {
        en: 'Only vehicles positioned in the right-turning lane(s) may proceed to turn right (watching out for any pedestrians/vehicles clearing the junction); straight and left-turning traffic must remain stopped.',
        zh: '仅位于右转专用车道内的车辆可按箭头指示右转（仍须留意尚在清空路口的行人或车辆）；直行及左转车辆必须继续停在停止线后。',
      },
      {
        en: 'Right-turning vehicles may also make a U-turn even without a U-Turn sign.',
        zh: '右转车道车辆无需U-Turn标志也可顺便直接掉头。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A green directional arrow authorises movement ONLY in the specific direction of that arrow. Remember also that a right-turn green arrow does NOT authorise a U-turn unless a blue "U-Turn" sign is posted!',
      zh: '绿色方向箭头仅放行该箭头所指方向的车道车辆；其余受红灯控制的直行/左转车道必须原地停车。同时切记：没有蓝底“U-Turn”允许掉头牌时，亮右转绿箭头也严禁掉头！',
    },
    cnDriverTrap: {
      en: 'Look out for Option C’s trap! In China a turn-arrow green light usually allows U-turns too; in Singapore a right-turn green arrow ONLY allows turning right unless U-Turn sign is posted!',
      zh: '当心选项C潜藏的中新差异：国内亮左转绿箭头默认也能掉头；新加坡亮右转绿箭头只准右转，没挂蓝底U-Turn牌绝对不准顺便掉头！',
    },
    btdReference: 'BTD Traffic Light Signals — Green Directional Arrows',
    difficulty: 1,
    tags: ['green-arrow', 'traffic-lights', 'right-turn'],
  },
  {
    id: 'SPD-006',
    category: 'signals-police-driver',
    stem: {
      en: 'At a junction fitted with Red-Amber-Green (RAG) right-turn arrow signals, the main circular light is GREEN for straight traffic, while the right-turn arrow signal is RED (or extinguished where RAG arrows control the turn). May you creep out to make a discretionary right turn?',
      zh: '在装有独立“红-黄-绿右转箭头灯（RAG）”的新加坡路口，直行圆绿灯亮着，但右转箭头灯显示为红色（红右箭头）。你可以探头出去伺机右转吗？',
    },
    options: [
      {
        en: 'Yes, if there is a long gap in oncoming straight traffic.',
        zh: '可以，只要对向直行车流出现较大空隙即可转过去。',
      },
      {
        en: 'Yes, circular green always overrides a red arrow.',
        zh: '可以，圆形绿灯永远优先于红色箭头灯。',
      },
      {
        en: 'No — when a red right-turn arrow is lit, right-turning vehicles MUST remain stopped behind the stop line until the green right-turn arrow illuminates.',
        zh: '绝对不可以——当红色右转箭头亮起时，右转车辆必须严格停在停止线后，耐心等到绿色右转箭头亮起方可右转。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'LTA has upgraded most junctions across Singapore with Red-Amber-Green (RAG) right-turn arrows to eliminate right-turn crashes: never cross the stop line to turn right against a red arrow — only turn when the green right arrow lights up!',
      zh: '新加坡陆交局已在绝大部分路口普及独立红黄绿右转箭头灯（RAG），亮红箭头时越线右转等同闯红灯（扣12分），必须死等绿色右转箭头亮起才能动！',
    },
    cnDriverTrap: {
      en: 'In Singapore, RIGHT turn is the big cross-traffic turn (equivalent to China’s left turn), so RAG right-turn arrows strictly lock right turns until the green right arrow appears!',
      zh: '方向映射提醒：新加坡的“右转”等于国内横穿对向车道的“大左转”，因此箭头灯重点管控右转，亮红右箭头时半个轮子都不能越过停止线！',
    },
    btdReference: 'BTD Traffic Light Signals — Red-Amber-Green (RAG) Right-Turn Arrows',
    difficulty: 2,
    tags: ['rag-arrows', 'right-turn', 'red-arrow'],
  },
  {
    id: 'SPD-007',
    category: 'signals-police-driver',
    stem: {
      en: 'When the traffic signal at an intersection displays a FLASHING AMBER light (for example, during a signal fault or late-night caution mode), how must you proceed?',
      zh: '当交叉路口的交通信号灯显示为“闪烁琥珀色黄灯（Flashing Amber Signal）”（如信号灯故障保护模式）时，驾驶者必须如何通行？',
    },
    options: [
      {
        en: 'Slow down, exercise extreme caution, give way to pedestrians and vehicles approaching from your RIGHT, and proceed across the junction ONLY when it is safe to do so.',
        zh: '减速慢行、高度警惕，礼让行人以及来自你右侧（右手边）的车辆，仅在确认绝对安全时方可通过路口。',
      },
      {
        en: 'Maintain normal 50 km/h speed if you are on the wider road.',
        zh: '只要你在较宽的道路上，就可以保持50公里/小时原速通过。',
      },
      {
        en: 'Come to a permanent halt and refuse to cross until a police officer arrives.',
        zh: '一直停死在原地拒绝通过，直到交警到场。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Exact official BTT wording! At a flashing amber signal (or blacked-out traffic lights), treat the junction with extreme caution as an uncontrolled intersection: slow down, give way to traffic from your RIGHT (and pedestrians), and proceed ONLY when safe.',
      zh: 'BTT原题金句必背！遇到路口黄灯持续闪烁（或红绿灯全灭故障），视同无管制危险路口：必须减速，严格执行“让右原则（Give way to vehicles on the right）”并礼让行人，仅在安全时谨慎通过！',
    },
    cnDriverTrap: {
      en: 'In BTT, this is the famous sole exception where an option containing the word "ONLY" ("proceed across the junction ONLY when it is safe to do so") IS the right answer!',
      zh: 'BTT刷题技巧：英文卷里带“only”的选项90%是绝对化陷阱，但这道黄闪题里的“proceed ONLY when it is safe to do so”是官方满分标准原话！',
    },
    btdReference: 'BTD Traffic Light Signals — Flashing Amber Signal',
    visualId: 'sign-amber-beacon',
    difficulty: 2,
    tags: ['flashing-amber', 'give-way-right', 'exam-recall'],
  },
  {
    id: 'SPD-008',
    category: 'signals-police-driver',
    stem: {
      en: 'At a Pelican (push-button signalised) pedestrian crossing, what does the FLASHING GREEN MAN signal mean to pedestrians?',
      zh: '在按钮式行人过街信号灯（Pelican Crossing）处，“闪烁的绿人（Flashing Green Man）”对行人意味着什么？',
    },
    options: [
      {
        en: 'Pedestrians waiting on the kerb should run onto the crossing immediately.',
        zh: '站在路缘等候的行人应立即跑上斑马线抢先过街。',
      },
      {
        en: 'Pedestrians still on the pavement MUST NOT start to cross, while those already on the crossing should briskly finish crossing to the footpath or central island.',
        zh: '仍在人行道上的行人不得再踏入车行道开始过街；已在过道上的行人应加快脚步安全走完至对面人行道或安全岛。',
      },
      {
        en: 'Pedestrians must turn around and walk back to where they started.',
        zh: '已走到路中间的行人必须掉头退回起点。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'BTT tests the Flashing Green Man rule frequently! When the green man flashes (often with countdown seconds), pedestrians on the kerb MUST NOT start crossing; those already on the carriageway complete their crossing promptly.',
      zh: 'BTT高频行人信号题！“绿人闪烁”表示过街时间即将结束：尚未下路缘的行人严禁再起步过街；已踏上过道的行人应尽快安全走完。',
    },
    cnDriverTrap: {
      en: 'English BTT term: "Pelican crossing" = PEdestrian LIght CONtrolled crossing (按钮式红绿灯人行横道)! Don’t be puzzled by the bird name "Pelican" in the exam!',
      zh: '英文卷高频词破译：看到“Pelican crossing”别翻译成鹈鹕鸟过街！它是英国/新加坡对“行人按钮控制红绿灯过街设施”的专称！',
    },
    btdReference: 'BTD Pelican Crossings — Flashing Green Man',
    difficulty: 1,
    tags: ['pelican-crossing', 'flashing-green-man', 'pedestrians'],
  },
  {
    id: 'SPD-009',
    category: 'signals-police-driver',
    stem: {
      en: 'At a signalised pedestrian crossing, your vehicle traffic light has just turned GREEN, but a slow pedestrian who started crossing earlier is still walking across your lane. What must you do?',
      zh: '在信号灯人行横道前，你方向的机动车灯刚刚变成绿灯，但一名此前已开始过街的行人行动较慢仍在你的车道上行走。你必须怎么做？',
    },
    options: [
      {
        en: 'Move off slowly while sounding your horn to assert your green light.',
        zh: '一边按喇叭提醒自己已是绿灯，一边缓慢起步逼近。',
      },
      {
        en: 'Weave into the adjacent lane to drive close behind the pedestrian’s heels.',
        zh: '变道贴着行人脚后跟绕过去。',
      },
      {
        en: 'Remain stationary and give way patiently without honking until the pedestrian has completely cleared the crossing.',
        zh: '继续原地停车耐心等待、绝不鸣笛催促，直到行人完全安全离开过道后再起步。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A green light means you may proceed ONLY if the way is clear! Pedestrians still finishing their crossing ALWAYS have priority over vehicles waiting to move off on green.',
      zh: '绿灯仅代表“在前方清空安全的前提下准许通行”，绝不是撞人或吓人的许可证！对尚未走完人行横道的行人必须无条件静候礼让。',
    },
    btdReference: 'BTD Signalised Crossings — Priority to Pedestrians Still Crossing',
    difficulty: 1,
    tags: ['pelican-crossing', 'green-light', 'pedestrian-priority'],
  },
  {
    id: 'SPD-010',
    category: 'signals-police-driver',
    stem: {
      en: 'What is the unmistakable roadside feature of an unsignalised Zebra Crossing in Singapore (Belisha beacons), and what is the driver’s obligation there?',
      zh: '新加坡无红绿灯斑马线（Zebra Crossing）两侧最显著的标志灯柱是什么，驾驶者在此负有什么法定义务？',
    },
    options: [
      {
        en: 'Striped black-and-white posts topped with flashing yellow/amber globe beacons — drivers must slow down on approach and stop behind the line whenever a pedestrian steps onto or waits to cross.',
        zh: '顶端装有闪烁黄色圆球灯（Belisha beacons）的黑白条纹灯柱——只要有行人踏上斑马线或在路缘等候过街，驾驶者必须提前减速并在标线后完全停车礼让。',
      },
      {
        en: 'Flashing blue police strobes — drivers must stop only if a school warden holds a sign.',
        zh: '闪烁蓝光警示柱——只有学校护导员举牌时才需停车。',
      },
      {
        en: 'Push-button red/green man lights — drivers stop only when a red traffic light shines.',
        zh: '带按钮的红绿小人灯——司机只需在亮红灯时停车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Zebra Crossings have NO red/green vehicle traffic lights; instead they have black-and-white stripes, white zig-zag approach lines, and flashing yellow globe Belisha beacons. Pedestrians have priority (failing to yield = 6 demerit points)!',
      zh: '区分“Zebra Crossing（斑马线：配闪烁黄圆球灯Belisha beacon+白锯齿线，无红绿灯，见人必停让）”与“Pelican Crossing（按钮式红绿灯人行过道：看红绿灯号誌）”是BTT必考题！斑马线不让行人重扣6分！',
    },
    cnDriverTrap: {
      en: 'English BTT vocabulary note: "Belisha beacon" = the flashing yellow globe on a black-and-white pole at a Zebra Crossing! Whenever you see those yellow globes ahead, cover the brake!',
      zh: '英文考题专有名词：看到“Belisha beacon”就是斑马线两头一闪一闪的大黄圆球灯！新加坡行人默认斑马线车一定会停，老远看到黄球灯务必提前收油备刹！',
    },
    btdReference: 'BTD Zebra Crossings & Belisha Beacons (6 DIPS Points)',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['zebra-crossing', 'belisha-beacon', 'pedestrians', 'cn-trap'],
  },
  {
    id: 'SPD-011',
    category: 'signals-police-driver',
    stem: {
      en: 'Under Singapore’s Pedestrian Crossing Rules, if a pedestrian is within what distance of a Zebra crossing, signalised crossing, overhead pedestrian bridge, or underpass, MUST they use that facility instead of jaywalking?',
      zh: '根据新加坡《人行横道规则》，行人在距离斑马线、人行红绿灯、行人天桥或地下通道多少米范围内过马路时，依法必须使用该过街设施（否则属乱穿马路违例）？',
    },
    options: [
      {
        en: 'Within 20 metres.',
        zh: '20米以内。',
      },
      {
        en: 'Within 50 metres (marked by yellow "Pedestrians Use Crossing / Bridge" arrows).',
        zh: '50米以内（路边通常设有黄牌箭头提示）。',
      },
      {
        en: 'Within 100 metres.',
        zh: '100米以内。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Exact statutory figure tested in BTT: Any pedestrian within 50 metres on either side of a pedestrian crossing, overhead bridge, or underpass MUST use it to cross the road!',
      zh: 'BTT精确数字必考题：距离人行横道、天桥（Overhead bridge）或地下道两侧【50米】以内的行人必须走过街设施，50米内横穿车行道属违法乱穿马路（Jaywalking）！',
    },
    cnDriverTrap: {
      en: 'Memorise 50 metres! Both as a pedestrian and on your BTT exam, jaywalking within 50m of a crossing or overhead bridge in Singapore carries an on-the-spot fine!',
      zh: '牢记50米红线！在新加坡天桥或斑马线两侧50米内横穿马路会被抓拍或开乱穿马路罚单，这也是BTT必考精确数字！',
    },
    btdReference: 'Road Traffic (Pedestrian Crossings) Rules Rule 3 — 50-Metre Rule',
    difficulty: 1,
    tags: ['50m-rule', 'pedestrians', 'jaywalking', 'exact-number'],
  },
  {
    id: 'SPD-012',
    category: 'signals-police-driver',
    stem: {
      en: 'At a busy intersection, the traffic light facing you is GREEN, but a uniformed Traffic Police officer standing in the centre of the junction raises his hand signalling you to STOP. What MUST you do?',
      zh: '在繁忙十字路口，尽管你正前方的交通灯亮着“绿灯”，但站在路口中央指挥的制服交通警察向你举手示意“停车”。你必须怎么做？',
    },
    options: [
      {
        en: 'Proceed slowly because automated electronic traffic lights override manual hand signals.',
        zh: '缓慢继续前进，因为电子红绿灯优先于人工手势。',
      },
      {
        en: 'Sound your horn to point out that your light is green.',
        zh: '按喇叭提醒交警你这侧是绿灯。',
      },
      {
        en: 'Obey the Traffic Police officer immediately and STOP behind the stop line — police signals take absolute legal precedence over traffic lights, signs, and road markings!',
        zh: '立即服从交通警察指挥在停止线后停车——交警手势的法律效力高于一切红绿灯、交通标志和地面标线！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Golden Priority Hierarchy (Highway Code Rule 115): 1. Police Officer Signals > 2. Traffic Light Signals > 3. Road Signs > 4. Road Markings. Always obey the uniformed police officer!',
      zh: '《公路法典》第115条最高优先级铁律：制服交警指挥 > 交通信号灯 > 道路交通标志 > 地面交通标线。交警让你停，绿灯也得停；交警招手让你走，红灯确认安全也跟着走！',
    },
    cnDriverTrap: {
      en: 'Same priority hierarchy as China’s 交警 > 信号灯 > 标志 > 标线, EXCEPT Singapore Traffic Police hand gestures themselves differ subtly from Chinese 科目一交警八大手势 — check each palm direction carefully!',
      zh: '效力排序与国内“交警＞红绿灯＞标志＞标线”完全一致，但新加坡英联邦式交警手势动作与国内科目一“交警八大手势”略有差异，务必看清掌心朝向！',
    },
    btdReference: 'BTD Highway Code Rule 115 — Precedence of Police Signals',
    visualId: 'signal-police-stop-front',
    difficulty: 1,
    tags: ['police-signals', 'precedence', 'green-light'],
  },
  {
    id: 'SPD-013',
    category: 'signals-police-driver',
    stem: {
      en: 'Look at this Traffic Police hand signal: the officer faces you with his right arm raised vertically and open palm facing forward. Which stream of traffic must STOP?',
      zh: '请看这个交警手势：交警正面对着你，右臂垂直高举、掌心朝前。哪个方向的来车必须停车？',
    },
    options: [
      {
        en: 'Vehicles approaching the police officer from the FRONT.',
        zh: '从交警正前方迎面驶来的车辆必须停车。',
      },
      {
        en: 'Vehicles approaching the police officer from BEHIND only.',
        zh: '仅从交警背后驶来的车辆必须停车。',
      },
      {
        en: 'Vehicles approaching from the officer’s left and right sides.',
        zh: '从交警左右两侧横向驶来的车辆。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Right arm raised vertically with open palm facing forward = STOP for traffic approaching the officer from the FRONT!',
      zh: '掌心朝哪边就是拦哪边的车！右臂高举、手掌心正对着交警正前方 = 指示【正前方驶来的车辆（Approaching from the front）】停车！',
    },
    btdReference: 'BTD Police Hand Signals — Stop Front',
    visualId: 'signal-police-stop-front',
    difficulty: 1,
    tags: ['police-signals', 'stop-front'],
  },
  {
    id: 'SPD-014',
    category: 'signals-police-driver',
    stem: {
      en: 'A Traffic Police officer stands in the junction extending his LEFT arm horizontally at shoulder height with the palm facing BACKWARDS. Which vehicles are being ordered to STOP?',
      zh: '路口中央的交警将左臂向左侧水平伸直（齐肩高），且手掌心朝向其背后方向。这一手势命令哪个方向的车辆停车？',
    },
    options: [
      {
        en: 'Vehicles approaching from the officer’s front only.',
        zh: '仅从交警正前方驶来的车辆。',
      },
      {
        en: 'Vehicles approaching the police officer from BEHIND.',
        zh: '从交警背后方向（Approaching from behind）驶来的车辆必须停车。',
      },
      {
        en: 'Vehicles turning right from the side road.',
        zh: '从侧面支路右转的车辆。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Left arm extended horizontally sideways with palm facing towards the officer’s back = STOP for all traffic approaching from BEHIND the officer!',
      zh: '左臂水平侧伸且手掌心朝向交警后背（如果你正对着交警后背开过去，会直接看到他左掌心对着你）= 命令【从交警背后驶来的车辆】立即停车！',
    },
    cnDriverTrap: {
      en: 'Memory hack for Singapore Police Stop Signals: Right hand UP (palm forward) = Stop FRONT; Left arm OUT horizontally (palm backward) = Stop BEHIND!',
      zh: '一秒记牢新加坡交警三大停牌手势：右手举起掌朝前 = 停【前】；左手平伸掌朝后 = 停【后】；两手一起做 = 【前后全停】！',
    },
    btdReference: 'BTD Police Hand Signals — Stop Behind',
    visualId: 'signal-police-stop-behind',
    difficulty: 2,
    tags: ['police-signals', 'stop-behind', 'cn-trap'],
  },
  {
    id: 'SPD-015',
    category: 'signals-police-driver',
    stem: {
      en: 'What does this combined Traffic Police hand signal mean — right arm raised vertically (palm forward) AND left arm extended horizontally (palm backward)?',
      zh: '当交警同时做出“右臂高举掌心向前 + 左臂水平侧伸掌心向后”的组合手势时，代表什么意思？',
    },
    options: [
      {
        en: 'Traffic approaching from the front and behind may accelerate straight through.',
        zh: '交警正前方与正后方的车辆可加速直行通过。',
      },
      {
        en: 'All four directions at the crossroads are free to turn simultaneously.',
        zh: '十字路口四个方向的车辆可同时自由转弯。',
      },
      {
        en: 'Vehicles approaching from BOTH the FRONT and BEHIND the officer must STOP.',
        zh: '从交警【正前方和正后方】双向驶来的所有车辆都必须停车（以便横向侧方车流通行）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Combining "Stop Front" (right arm raised) + "Stop Behind" (left arm horizontal, palm back) stops traffic from BOTH front and behind simultaneously while cross-traffic flows across the officer’s sides.',
      zh: '组合加法题：右臂高举（停正面来车）+ 左臂平伸（停背后方向来车）= 交警【正前方与正后方双向来车同时停车】！',
    },
    btdReference: 'BTD Police Hand Signals — Stop Front and Behind',
    visualId: 'signal-police-stop-front-and-behind',
    difficulty: 1,
    tags: ['police-signals', 'stop-front-and-behind'],
  },
  {
    id: 'SPD-016',
    category: 'signals-police-driver',
    stem: {
      en: 'A Traffic Police officer turns towards his right side and sweeps his right forearm across his chest in a beckoning motion. Which vehicles are being signalled to PROCEED?',
      zh: '交警转头面向其右手边车道，并用右前臂向胸前方向挥动招手。这是示意哪个方向的车辆通行？',
    },
    options: [
      {
        en: 'Vehicles approaching from the officer’s RIGHT side may proceed.',
        zh: '从交警【右侧（右手边）】方向驶来的车辆可以通行。',
      },
      {
        en: 'Vehicles approaching from the officer’s LEFT side may proceed.',
        zh: '从交警左侧方向驶来的车辆可以通行。',
      },
      {
        en: 'Vehicles behind the officer must reverse.',
        zh: '交警背后的车辆必须倒车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When the officer reaches out with his RIGHT arm and sweeps/beckons inward across his chest, he is beckoning traffic approaching from HIS RIGHT side to move forward.',
      zh: '注意参照系是“交警本人的左右手”！交警看向自己右手边并用右臂往胸前招手（Beckon），即放行来自【交警右侧】的车辆通行。',
    },
    btdReference: 'BTD Police Hand Signals — Beckon Right',
    visualId: 'signal-police-beckon-right',
    difficulty: 2,
    tags: ['police-signals', 'beckon-right'],
  },
  {
    id: 'SPD-017',
    category: 'signals-police-driver',
    stem: {
      en: 'What does it mean when a Traffic Police officer looks to his left and sweeps his LEFT forearm inward across his chest?',
      zh: '当交警看向自己的左手边，并将左前臂向胸前挥动招手时，代表什么指令？',
    },
    options: [
      {
        en: 'Traffic from the officer’s left must come to an emergency stop.',
        zh: '交警左侧方向的来车必须紧急刹停。',
      },
      {
        en: 'Vehicles approaching from the officer’s LEFT side are beckoned to proceed.',
        zh: '招手放行来自交警【左侧（左手边）】方向的车辆通行。',
      },
      {
        en: 'Only motorcycles may make a U-turn.',
        zh: '仅允许摩托车掉头。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Sweeping the LEFT arm inward across the chest beckons traffic approaching from the officer’s LEFT side to proceed.',
      zh: '左臂伸向交警左侧并向胸前摆动招手 = 示意来自【交警左侧方向】的车辆安全通行。',
    },
    btdReference: 'BTD Police Hand Signals — Beckon Left',
    visualId: 'signal-police-beckon-left',
    difficulty: 2,
    tags: ['police-signals', 'beckon-left'],
  },
  {
    id: 'SPD-018',
    category: 'signals-police-driver',
    stem: {
      en: 'At a congested junction where the traffic light facing you is RED, a uniformed Traffic Police officer explicitly beckons your lane forward across the junction. How should you act?',
      zh: '在拥堵路口，你前方的红灯亮着，但路口中央执勤的制服交通警察明确向你的车道招手示意前进。你应当怎么做？',
    },
    options: [
      {
        en: 'Refuse to cross the stop line because red-light cameras cannot be overridden.',
        zh: '拒绝越过停止线，因为任何人都不能违背红灯。',
      },
      {
        en: 'Accelerate blindly at 60 km/h without looking left or right.',
        zh: '不看左右盲目加速到60公里/小时冲过路口。',
      },
      {
        en: 'Check carefully for pedestrians and stray cross-traffic, then proceed cautiously as directed by the police officer.',
        zh: '先仔细观察确认无过街行人及未清空的横向车辆后，服从交警手势谨慎驶过路口。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A uniformed police officer’s direction overrides a red traffic light, so you must obey and move forward — while still checking carefully for pedestrians or vehicles clearing the intersection.',
      zh: '交警手势高于红绿灯，因此红灯下交警招手放行应当遵命通行，但驾驶者仍负有基本安全观察义务，须确认斑马线与路口内无碰撞风险后平顺驶过。',
    },
    btdReference: 'BTD Police Signals Override Traffic Lights Safely',
    visualId: 'signal-police-beckon-right',
    difficulty: 2,
    tags: ['police-signals', 'red-light-override', 'safety'],
  },
  {
    id: 'SPD-019',
    category: 'signals-police-driver',
    stem: {
      en: 'You are waiting at a side road to emerge onto a busy main road. A friendly lorry attendant (or pedestrian bystander) stands on the pavement and waves you out. What should you do?',
      zh: '你正停在支路口等待汇入繁忙主干道。此时路边一名热心的货车跟车员（或路人）向你挥手示意“没车快出来”。你应该怎么做？',
    },
    options: [
      {
        en: 'Do NOT rely on an unauthorised person’s signal — check both directions thoroughly yourself and move out ONLY when you personally confirm it is safe.',
        zh: '切勿盲目听信非执法人员的手势——必须亲自观察左右两侧路况，仅在你本人确认绝对安全时方可驶出。',
      },
      {
        en: 'Pull out immediately because the bystander assumes legal liability if a crash happens.',
        zh: '立即冲出去，因为万一撞车由挥手示意的路人承担法律责任。',
      },
      {
        en: 'Sound your horn and accelerate out without checking your right mirror.',
        zh: '按喇叭并不看右侧直接加速驶出。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Real BTT exam recall classic! Civilian bystanders, passengers, or lorry attendants have ZERO authority to direct public road traffic, and YOU remain 100% legally responsible if a collision occurs!',
      zh: 'BTT经典高频真题！路人、乘客或货车助手不是交通警察，其挥手不具任何法律效力；一旦盲信冲出去撞车，100%由你自己承担事故与违章责任！',
    },
    btdReference: 'BTD Unauthorised Signals — Driver Remains Responsible',
    difficulty: 2,
    tags: ['unauthorised-signal', 'exam-recall', 'defensive-driving'],
  },
  {
    id: 'SPD-020',
    category: 'signals-police-driver',
    stem: {
      en: 'Why do car drivers in Singapore give manual hand signals using their RIGHT arm out of the RIGHT window?',
      zh: '为什么在新加坡，小汽车驾驶员打人工手势信号时统一是将“右手臂”伸出“右侧车窗”？',
    },
    options: [
      {
        en: 'Because the left window of Singapore cars does not roll down.',
        zh: '因为新加坡汽车的左车窗无法摇下。',
      },
      {
        en: 'Because Singapore uses Right-Hand-Drive (RHD) vehicles where the driver sits on the RIGHT side next to the outer overtaking traffic lane.',
        zh: '因为新加坡采用右舵驾驶（RHD，驾驶座在车厢右侧），司机紧邻右侧车窗且正对右侧超车方向车流，只有伸右臂最清晰可见。',
      },
      {
        en: 'Because passengers sitting on the left give left-turn hand signals for the driver.',
        zh: '因为左侧转向手势由坐在副驾的乘客代劳伸左手打出。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore’s Right-Hand-Drive (RHD) cars, the driver sits on the right! Therefore ALL driver arm signals use the driver’s RIGHT arm out the RIGHT window — and passengers are strictly forbidden from giving hand signals out the left window!',
      zh: '新加坡是左行右舵（驾驶座在右边）！因此驾驶员手势全部由司机用【右手臂】伸出【右车窗】完成；副驾乘客和儿童严禁把左手伸出左窗打手势以免误导他车！',
    },
    cnDriverTrap: {
      en: 'Physical posture flip from China: in China (LHD) driver arm signals go out the LEFT window; in Singapore (RHD) driver arm signals ALWAYS go out the RIGHT window!',
      zh: '驾驶舱镜像反转：国内左舵车伸左手出左窗；新加坡右舵车永远是司机伸【右手】出【右窗】！',
    },
    btdReference: 'BTD Driver Hand Signals — Right-Hand-Drive Principle',
    visualId: 'signal-driver-turn-right',
    difficulty: 1,
    tags: ['driver-signals', 'rhd', 'right-arm', 'cn-trap'],
  },
  {
    id: 'SPD-021',
    category: 'signals-police-driver',
    stem: {
      en: 'Look at this driver hand signal: the driver extends his RIGHT arm horizontally straight out of the right window with palm facing forward. What does the driver intend to do?',
      zh: '请看这个驾驶员手势：前方汽车司机将右手臂从右侧车窗水平笔直伸出，掌心朝前。该司机打算做什么？',
    },
    options: [
      {
        en: 'Park on the left kerb immediately.',
        zh: '立即靠左侧路缘停车。',
      },
      {
        en: 'Allow following vehicles to overtake on the right.',
        zh: '示意后方车辆从右侧超车。',
      },
      {
        en: 'Move out to the right, change to a right-hand lane, or turn RIGHT.',
        zh: '准备向右起步驶出、向右变道或向右转弯。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Right arm extended straight out horizontally (palm facing forward) = "I intend to move out to the right or turn right." Do NOT try to overtake that car on its right!',
      zh: '右臂水平笔直伸向右侧、掌心朝前不动 = “我准备向右驶出/变道或右转弯”！后车看到此手势千万别再从它右侧强超！',
    },
    cnDriverTrap: {
      en: 'In China left arm straight out = turning left; in Singapore RIGHT arm straight out = turning RIGHT (across oncoming traffic / into overtaking lane)!',
      zh: '国内左舵伸左臂平直=左转；新加坡右舵伸右臂平直=右转（正往右侧快车道/对向车道方向变）！',
    },
    btdReference: 'BTD Driver Hand Signals — Move Out / Turn Right',
    visualId: 'signal-driver-turn-right',
    difficulty: 1,
    tags: ['driver-signals', 'turn-right', 'rhd', 'cn-trap'],
  },
  {
    id: 'SPD-022',
    category: 'signals-police-driver',
    stem: {
      en: 'Look at this driver hand signal: the driver extends his RIGHT arm out of the right window with palm facing DOWNWARDS and moves the arm slowly UP and DOWN. What does this signal mean?',
      zh: '请看这个驾驶员手势：前车司机将右臂伸出右窗，掌心朝下，缓慢上下摆动。这代表什么意思？',
    },
    options: [
      {
        en: '"I intend to slow down or stop."',
        zh: '“我准备减速或停车（I intend to slow down or stop）。”',
      },
      {
        en: '"I intend to accelerate and overtake."',
        zh: '“我准备加速超车。”',
      },
      {
        en: '"My right window glass is stuck."',
        zh: '“我的右车窗玻璃卡住了。”',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Right arm extended out horizontally, palm facing down, moved slowly up and down ("patting motion") = "I intend to slow down or stop." Increase your following distance and prepare to brake!',
      zh: '右臂伸出右窗、掌心向下做缓慢“上下拍水式摆动” = “我准备减速或停车”！常见于刹车灯故障或在烈日强光下加强提醒后车减速防追尾。',
    },
    cnDriverTrap: {
      en: 'Do NOT confuse palm-DOWN up-and-down patting ("slow down / stop") with waving backward-and-forward ("ready to be overtaken")!',
      zh: '动作精细辨析：掌心朝下【上下拍压】= 我要减速或停车；臂低于肩【由后向前挥动】= 我让路准备好被超越！',
    },
    btdReference: 'BTD Driver Hand Signals — Slow Down or Stop',
    visualId: 'signal-driver-slow-down-stop',
    difficulty: 1,
    tags: ['driver-signals', 'slow-down-stop', 'rhd', 'cn-trap'],
  },
  {
    id: 'SPD-023',
    category: 'signals-police-driver',
    stem: {
      en: 'Look at this driver hand signal: the driver extends his RIGHT arm out of the right window below shoulder level and waves it backward and forward (from rear toward front). What does it indicate?',
      zh: '请看这个驾驶员手势：前车司机将右臂从右侧车窗低于肩部伸出，由后向前来回挥动（Backward and forward）。它表示什么意思？',
    },
    options: [
      {
        en: '"I intend to make an immediate U-turn across the road."',
        zh: '“我准备立即横跨道路急掉头。”',
      },
      {
        en: '"I am ready to be overtaken" (indicating that the driver is keeping left and ready to let following vehicles pass safely).',
        zh: '“我已准备好让后车超越（I am ready to be overtaken）”（表示本车靠左让行，示意后车在确认前方安全时可超车）。',
      },
      {
        en: '"I am reversing backwards."',
        zh: '“我正在向后倒车。”',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Per the Singapore Highway Code, extending the right arm below shoulder level and waving it backward and forward means "I am ready to be overtaken." (Note: rotating the right arm in an anti-clockwise circular motion is the separate Commonwealth signal for turning/moving left.)',
      zh: '根据《新加坡公路法典》，右臂低于肩部伸出右窗并由后向前来回挥动代表“我已准备好被超越（Ready to be overtaken）”。（注意区分：右臂逆时针画圈旋转才是示意左转/靠左的手势）。',
    },
    cnDriverTrap: {
      en: 'China’s Subject 1 has NO official "ready to be overtaken" driver hand signal — memorise: Right arm below shoulder waved backward & forward = Ready to be overtaken!',
      zh: '国内科目一没有“示意后车超越”这一法定驾驶员手势，务必单独特记：右臂低于肩部由后向前挥动 = Ready to be overtaken！',
    },
    btdReference: 'BTD Driver Hand Signals — Ready to Be Overtaken',
    visualId: 'signal-driver-ready-to-be-overtaken',
    difficulty: 2,
    tags: ['driver-signals', 'ready-to-be-overtaken', 'rhd', 'cn-trap'],
  },
  {
    id: 'SPD-024',
    category: 'signals-police-driver',
    stem: {
      en: 'If the driver of a large lorry ahead waves his right arm forward as if inviting you to overtake on a two-way road, should you immediately pull out and overtake?',
      zh: '在双向单车道上，前方大货车司机伸出右臂向前挥动似乎示意你可以超车。你应该立即借对向车道超车吗？',
    },
    options: [
      {
        en: 'Yes, the lorry driver sits higher and guarantees the road is clear.',
        zh: '应该，大货车坐姿高看得远，他挥手就保证绝对没车。',
      },
      {
        en: 'Yes, refusing to overtake immediately is impolite.',
        zh: '应该，不立刻超车是不礼貌的行为。',
      },
      {
        en: 'No — NEVER rely blindly on another driver’s hand gesture; overtake ONLY after you personally verify that the road ahead and behind is completely clear and safe.',
        zh: '绝不可以——切勿盲目依赖前车司机的手势；必须由你亲自观察确认前方对向及后方完全无车、无禁超标志且绝对安全后，方可超车！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Critical BTT safety principle: Another driver’s wave could actually be a left-turn arm signal, a casual gesture, or mistaken judgement! The overtaking driver bears sole legal responsibility for ensuring overtaking is safe.',
      zh: 'BTT高频防御性驾驶考点！前车挥手既可能是“准备左转”手势被你误读，也可能对方漏看了弯道来车；超车安全100%由超车者本人负责，绝不可盲信前车手势贸然借道！',
    },
    btdReference: 'BTD Overtaking Safety & Hand Signal Caution',
    visualId: 'signal-driver-ready-to-be-overtaken',
    difficulty: 2,
    tags: ['driver-signals', 'overtaking-caution', 'defensive-driving'],
  },
  {
    id: 'SPD-025',
    category: 'signals-police-driver',
    stem: {
      en: 'Why does the Singapore Highway Code strictly prohibit passengers (especially children) from putting their arms out of vehicle windows or making hand gestures?',
      zh: '为什么《新加坡公路法典》严禁车内乘客（尤其是儿童）将手臂伸出车窗外或向窗外比划手势？',
    },
    options: [
      {
        en: 'Other road users can easily mistake passenger arm movements for official driver hand signals, AND extended arms risk severe injury from passing vehicles.',
        zh: '其他道路使用者极易将乘客伸出的手臂误认为驾驶员转向/停车手势引发事故，且手臂伸出窗外极易被旁车刮撞致残。',
      },
      {
        en: 'It increases aerodynamic drag above 50 km/h.',
        zh: '车速超过50公里/小时后会增加风阻油耗。',
      },
      {
        en: 'It interferes with ERP gantry signal detection.',
        zh: '会干扰ERP电子收费龙门架感应。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Highway Code explicitly bans passengers from giving hand signals or dangling limbs out of windows — both to prevent fatal misinterpretation of signals and to protect limbs from passing motorcycles/vehicles.',
      zh: '《公路法典》明文规定：严禁乘客向窗外打手势或将手脚头伸出窗外，一防后车误判转向信号导致车祸，二防贴身驶过的摩托车或大车削伤肢体。',
    },
    btdReference: 'BTD Highway Code — Passengers Must Not Give Hand Signals',
    difficulty: 1,
    tags: ['hand-signals', 'passenger-safety', 'highway-code'],
  },
  {
    id: 'SPD-026',
    category: 'signals-police-driver',
    stem: {
      en: 'When are driver hand signals particularly necessary or helpful even on modern motorcars?',
      zh: '即便在现代汽车上，什么情况下掌握并使用驾驶员手势信号仍然十分必要？',
    },
    options: [
      {
        en: 'Inside pitch-dark unlit tunnels at midnight instead of headlights.',
        zh: '半夜在漆黑无灯的隧道内代替车头大灯使用。',
      },
      {
        en: 'When your vehicle’s electric direction indicators or brake lights fail, or in bright tropical sunlight where lamps may be harder to see.',
        zh: '当车辆电动转向灯或刹车灯突发故障失灵时，或在强烈热带阳光直射下灯光不够醒目需辅助加强提示时。',
      },
      {
        en: 'While cornering with both hands off the steering wheel.',
        zh: '双手脱离方向盘正在急转弯时。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'If an indicator bulb or brake light fuse blows mid-journey (or under intense glare), clear Highway Code right-arm hand signals allow you to communicate safely until repaired.',
      zh: '当途中转向灯或刹车灯突然损坏，或在烈日强炫光下后车不易看清灯罩闪烁时，规范的右臂手势能有效传达减速或转向意图，避免追尾与擦碰。',
    },
    btdReference: 'BTD Driver Hand Signals — When Used',
    difficulty: 1,
    tags: ['driver-signals', 'indicator-failure'],
  },
  {
    id: 'SPD-027',
    category: 'signals-police-driver',
    stem: {
      en: 'Before changing lanes, pulling out from the kerb, or turning at a junction, how many seconds in advance should you switch on your vehicle’s direction indicator?',
      zh: '在变道、从路边起步驶出或路口转弯前，你应当提前至少几秒开启转向指示灯？',
    },
    options: [
      {
        en: 'Simultaneously as you turn the steering wheel.',
        zh: '转动方向盘的同一瞬间再打灯。',
      },
      {
        en: 'At least 15 seconds in advance regardless of side roads in between.',
        zh: '无论中间隔了几个支路口，一律提前15秒打灯。',
      },
      {
        en: 'At least 3 seconds in advance (in good time, without signalling so early that you mislead traffic at an earlier side road).',
        zh: '至少提前3秒（留出充足提前量，但若前方紧邻其他小支路口则注意别打太早以免误导他车以为你要进前一个口）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Official BTD timing trio to remember cold: Follow = 2 seconds (dry) / 4 seconds (wet); Signal = at least 3 seconds before manoeuvring; Check mirrors = every 5 to 10 seconds!',
      zh: 'BTT三大黄金秒数口诀一次记清：跟车 = 干2秒/湿4秒；打转向灯 = 至少提前【3秒】；正常行车扫视后视镜 = 每隔5至10秒！同时注意不可在前一个支路口前过早打灯误导支路车冲出。',
    },
    btdReference: 'BTD Signalling Rules — 3-Second Advance Signal',
    difficulty: 1,
    tags: ['direction-indicators', '3-second-signal', 'msb-routine'],
  },
  {
    id: 'SPD-028',
    category: 'signals-police-driver',
    stem: {
      en: 'Does switching on your right or left turn indicator give you the legal right of way to change lanes immediately?',
      zh: '开启左转向灯或右转向灯后，是否就自动赋予你立即变道并线的优先通行权（Right of way）？',
    },
    options: [
      {
        en: 'No — an indicator only expresses your intention; you must still check mirrors and shoulder blind spots and wait for a safe gap without forcing adjacent vehicles to brake or swerve.',
        zh: '绝对不会——转向灯仅表达你的意图，绝不代表拥有优先路权；你仍必须查后视镜与肩部盲点，等待安全空档再变道，不得逼停旁道正常行驶车辆！',
      },
      {
        en: 'Yes, after flashing 3 times, cars in the target lane must brake to let you in.',
        zh: '是的，闪满3下后目标车道的车就必须踩刹车让你。',
      },
      {
        en: 'Yes, if your car is ahead by half a bonnet length.',
        zh: '是的，只要你的车头比旁车领先半个引擎盖就享有路权。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Core BTT principle: Signalling NEVER grants right of way! Always follow the M-S-B (Mirrors -> Signal -> Blind spot) routine and yield to traffic already established in the target lane.',
      zh: 'BTT铁律：打转向灯只代表“我想变道”，绝不产生任何强行并线的优先权！必须严格执行“后视镜(Mirror) → 打灯(Signal) → 扭头查盲点(Blind spot)”流程，确认不影响原车道车辆后再动方向盘。',
    },
    btdReference: 'BTD Signalling — Signal Does Not Confer Right of Way',
    difficulty: 1,
    tags: ['direction-indicators', 'right-of-way', 'msb-routine'],
  },
  {
    id: 'SPD-029',
    category: 'signals-police-driver',
    stem: {
      en: 'Why must you verify that your direction indicator has cancelled after completing a gentle lane change or shallow bend?',
      zh: '在完成平缓变道或微弯转出后，为什么必须确认转向指示灯已经自动回位熄灭（若未回位须手动拨回）？',
    },
    options: [
      {
        en: 'Leaving an indicator blinking drains engine coolant.',
        zh: '转向灯一直闪会消耗发动机冷却液。',
      },
      {
        en: 'A forgotten blinking indicator misleads waiting drivers at upcoming side roads or behind you into pulling out or overtaking into a collision.',
        zh: '忘记关闭持续闪烁的转向灯会严重误导前方支路待转车或后车（以为你要拐进支路而提前冲出），极易酿成碰撞事故！',
      },
      {
        en: 'It causes the speedometer to read 10 km/h lower.',
        zh: '会导致车速表读数偏低10公里/小时。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Shallow steering angles (such as lane changes or slip-road merges) often do not trigger the self-cancelling stalk mechanism. Leaving a left signal blinking can trick a driver at the next T-junction into pulling out right in front of you!',
      zh: '轻微打方向变道时转向灯拨杆往往不会自动弹回关闭；一直亮着左转向灯直行，会让下一个丁字路口的车误以为你要左转进支路而直接冲出来撞上你！',
    },
    cnDriverTrap: {
      en: 'RHD stalk muscle-memory bonus tip: On Japanese/Asian cars in Singapore (Toyota/Honda/Mazda/Hyundai), the INDICATOR stalk is on the RIGHT of the steering column and WIPERS are on the LEFT — opposite to Mainland China cars!',
      zh: '右舵实车肌肉记忆预警：新加坡主流日韩系车（驾校考车/租车90%如此）右手拨杆才是转向灯，左手拨杆是雨刷！刚换证上路前三天最容易“想打转向灯结果刮了两下雨刷”，切记留意！',
    },
    btdReference: 'BTD Signalling — Cancel Indicator After Manoeuvre',
    difficulty: 1,
    tags: ['direction-indicators', 'cancel-signal', 'rhd-stalk', 'cn-trap'],
  },
  {
    id: 'SPD-030',
    category: 'signals-police-driver',
    stem: {
      en: 'When is it proper and legal to use your vehicle’s triangular red Hazard Warning Lights (all four indicators flashing simultaneously) in Singapore?',
      zh: '在新加坡，什么情况下开启车辆“危险警示双闪灯（Hazard Warning Lights）”才是合法且正确的？',
    },
    options: [
      {
        en: 'While driving continuously along an expressway during heavy daytime rain.',
        zh: '白天暴雨时一边在快速公路上正常行驶一边全程开着双闪灯。',
      },
      {
        en: 'Whenever parking briefly on double yellow lines outside a coffeeshop.',
        zh: '在咖啡店门外双黄实线上临时违停买东西时。',
      },
      {
        en: 'When your vehicle is stationary due to a breakdown/emergency causing temporary obstruction (or briefly to warn following traffic of a sudden severe obstruction ahead on a high-speed road).',
        zh: '当车辆因突发故障/紧急事故抛锚停下造成临时阻碍时（或在高速路段前方突发严重堵死时短暂闪灯警示后车防追尾）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Crucial BTT trap! Hazard warning lights are for breakdowns/emergencies — NEVER drive continuously in heavy rain with hazard lights on (doing so disables your left/right turn indicators and makes following cars think you are stationary!), and they NEVER legalise illegal parking!',
      zh: 'BTT必考大坑！在新加坡，双闪灯仅供故障抛锚等紧急警示使用：① 暴雨行车应开【近光大灯+尾灯】，严禁边开边打双闪（双闪会废掉左右变道转向灯且让后车误判你停在路中！）；② 开双闪违停照样贴罚单！',
    },
    cnDriverTrap: {
      en: 'Huge Mainland China habit to unlearn! In China heavy rain on highways = turn on 双闪; in Singapore BTT, choosing "switch on hazard lights while driving in heavy rain" is 100% WRONG — always choose "switch on dipped headlights"!',
      zh: '中国司机头号错误习惯纠正！国内高速大雨常教开双闪继续开；在新加坡BTT考卷里，雨天行车选“开启双闪（Hazard lights）”100%判错，标准答案永远是“开启近光大灯（Switch on headlights）”！',
    },
    btdReference: 'BTD Hazard Warning Lights — Proper Use vs Misuse',
    difficulty: 2,
    tags: ['hazard-lights', 'heavy-rain-trap', 'breakdown', 'cn-trap'],
  },
  {
    id: 'SPD-031',
    category: 'signals-police-driver',
    stem: {
      en: 'You are driving behind another vehicle and notice TWO bright white lights illuminate at the rear of that car. What do those white lights signal?',
      zh: '你跟在一辆车后面，看到前车车尾亮起了白色灯光（Reversing lights）。这向你发出什么信号？',
    },
    options: [
      {
        en: 'The vehicle has Reverse gear engaged and is about to reverse (or is reversing) towards you.',
        zh: '前车已挂入倒车挡（R挡），正准备或正在向后倒车。',
      },
      {
        en: 'The driver is applying the footbrake gently.',
        zh: '前车司机正在轻踩脚刹。',
      },
      {
        en: 'The driver has switched on rear fog lamps.',
        zh: '前车开启了后雾灯。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'White lamps at the rear of a vehicle are reversing lights (engaged automatically in "R" gear). Red lamps at the rear are tail-lights / brighter red brake lights / rear fog lamps.',
      zh: '车尾亮起白灯 = 倒车灯（已挂入R挡准备倒车，后车应立即保持距离警惕）；车尾亮起高亮红灯 = 刹车灯（Brake lights）。',
    },
    btdReference: 'BTD Vehicle Light Signals — White Reversing Lights',
    difficulty: 1,
    tags: ['reversing-lights', 'vehicle-signals'],
  },
  {
    id: 'SPD-032',
    category: 'signals-police-driver',
    stem: {
      en: 'How can a motorist gently warn a tailgating vehicle following dangerously close behind that they intend to slow down?',
      zh: '如果后车跟车过近（Tailgating），前车司机除了逐步拉开与更前车的距离外，可以通过什么温和灯光信号提前警示后车自己即将减速？',
    },
    options: [
      {
        en: 'Slam the brakes hard ("brake-check") to scare the tailgater back.',
        zh: '猛踩一脚急刹（“点刹别车”）把后车吓退。',
      },
      {
        en: 'Tap the footbrake pedal lightly once or twice early so your red brake lights illuminate before decelerating smoothly.',
        zh: '提前轻轻点触刹车踏板一两次点亮车尾红色刹车灯提醒后车，随后再平缓减速。',
      },
      {
        en: 'Engage reverse gear briefly while moving forward.',
        zh: '向前行驶中挂一下倒挡亮倒车灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never "brake-check" a tailgater (which causes rear-end collisions)! Ease off speed gradually to increase your own front buffer, and tap the brake pedal lightly in good time to flash your brake lights as an early warning.',
      zh: '遇到后车紧贴尾随（Tailgating）时，绝对严禁斗气急刹！正确做法是：主动加大你与前车的跟车距离，需要减速前提早轻点刹车踏板亮起刹车灯提醒后车，平缓线性减速（高速上也可在安全时让出右道让对方先过）。',
    },
    btdReference: 'BTD Defensive Signalling — Brake Light Early Warning',
    difficulty: 2,
    tags: ['brake-lights', 'tailgating', 'defensive-driving'],
  },
  {
    id: 'SPD-033',
    category: 'signals-police-driver',
    stem: {
      en: 'At night, before rounding a sharp blind bend where visibility is completely obstructed, how may you use your headlights as a silent warning signal?',
      zh: '夜间驶近视线完全被遮挡的盲区急弯前，除了提前减速靠左外，你还可以如何合理使用前大灯发出无声警示？',
    },
    options: [
      {
        en: 'Switch off all headlights so oncoming cars can see stars.',
        zh: '关掉所有前大灯。',
      },
      {
        en: 'Keep full high-beam shining straight into oncoming drivers’ eyes throughout the entire corner.',
        zh: '全程一直开着刺眼远光灯直射弯内对向司机眼睛。',
      },
      {
        en: 'Briefly flash your headlights (dip/main beam) BEFORE the blind corner to alert unseen road users of your approach, then keep headlights dipped if traffic appears.',
        zh: '在入弯前短暂交替闪一下远近光灯（Flash headlights），利用弯道反射光提前提醒弯后盲区的行人或来车，一旦发现对向有车则立即保持近光灯。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Flashing headlights briefly before a blind bend at night sends a beam round the corner to warn unseen pedestrians, cyclists, or oncoming cars without making late-night horn noise — and immediately dip headlights once any road user appears!',
      zh: '与国内科目一“夜间通过急弯、坡路交替使用远近光灯示意”完全相通！在入盲弯前闪一下远近光灯既安静又能提前穿透弯角提醒对面，会车时则务必切回近光灯防炫目。',
    },
    btdReference: 'BTD Night Signals — Flashing Headlights at Blind Bends',
    difficulty: 2,
    tags: ['headlight-flash', 'blind-bend', 'night-driving'],
  },
  {
    id: 'SPD-034',
    category: 'signals-police-driver',
    stem: {
      en: 'If an oncoming driver briefly flashes their headlights at you at a junction, may you assume they are giving up their right of way for you to turn right across their path?',
      zh: '如果在路口对向驶来的司机闪了一下远光灯，你可以直接默认对方是在“礼让你先右转”并立刻加速横穿过去吗？',
    },
    options: [
      {
        en: 'No — under the Highway Code, flashing headlights officially means ONLY "I am here" (warning of presence), NOT "go ahead"! Proceed only when you are sure of the vehicle’s actual speed and safe gap.',
        zh: '绝不可以——根据《公路法典》，闪大灯的法定含义仅仅是“提醒你注意我的存在（Warning of presence）”，绝不代表让权！实际上很多司机闪灯恰恰是警告你“别抢行，我要直行过来了”！',
      },
      {
        en: 'Yes, two headlight flashes legally transfer right of way.',
        zh: '可以，闪两下大灯在法律上代表转让优先通行权。',
      },
      {
        en: 'Yes, oncoming traffic must always stop after flashing lights.',
        zh: '可以，闪过灯的车有义务立刻刹停。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Textbook Commonwealth/SG Highway Code trap! Headlight flashing has ONLY one official meaning: alerting other road users of your presence (just like a silent horn). Misreading an oncoming car’s warning flash as "please turn in front of me" causes catastrophic T-bone crashes!',
      zh: '极其重要的交规+现实保命常识！《公路法典》规定闪大灯唯一法定意思是“我在这儿，注意危险”！华人/本地不少急性子司机闪大灯其实是警告你“我速度快别抢我道”，误当成“礼让你先转”冲出去必出大事！',
    },
    cnDriverTrap: {
      en: 'Just like driving in China where 闪大灯 often means "Don’t cut me off, I’m coming through!", Singapore’s Highway Code strictly defines headlight flashing as a WARNING OF PRESENCE, never an invitation!',
      zh: '跟国内老司机闪大灯常代表“别动让我先过”一样，新加坡交规明文定性闪大灯=警示存在（而非让行），考试凡是选“闪灯代表让对方先行”一律判错！',
    },
    btdReference: 'BTD Highway Code — Meaning of Headlight Flashing',
    difficulty: 2,
    tags: ['headlight-flash', 'right-of-way-trap', 'cn-trap'],
  },
  {
    id: 'SPD-035',
    category: 'signals-police-driver',
    stem: {
      en: 'When driving a manual-transmission car (Class 3) and approaching a RED traffic light to stop smoothly, what is the correct pedal sequence taught in Singapore’s BTD?',
      zh: '驾驶手动挡汽车（Class 3）驶近红灯准备平稳停车时，新加坡《基本驾驶理论（BTD）》规定的标准刹车与离合器配合顺序是什么？',
    },
    options: [
      {
        en: 'Depress the clutch pedal fully first while still 100 metres away, then coast on the footbrake.',
        zh: '在距离100米远时就先把离合器踩到底，然后一路滑行踩刹车。',
      },
      {
        en: 'Check rear-view mirror, apply the footbrake progressively first to slow down (keeping engine braking engaged), and depress the clutch pedal JUST BEFORE the car comes to a complete stop so the engine does not stall.',
        zh: '先看内后视镜，先平稳踩下脚刹减速（保留发动机制动辅助），在车辆即将完全停稳前的最后一刻再踩下离合器踏板防止熄火。',
      },
      {
        en: 'Pull up the handbrake first before touching the footbrake.',
        zh: '先拉手刹减速，再踩脚刹。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Exact real-exam recall question! Always check mirror -> brake progressively FIRST -> depress clutch JUST BEFORE coming to a halt. Depressing clutch early ("coasting") eliminates engine braking and reduces control!',
      zh: 'BTT经典必考原题（考场超多人选错“同时踩”或“先踩离合”）！标准顺序：看后视镜 → 先踩脚刹减速（利用引擎牵阻稳住车身） → 车快停死前瞬间再踩下离合器防熄火！早踩离合滑行在新加坡算Coasting（扣分大忌）！',
    },
    cnDriverTrap: {
      en: 'Many manual drivers in China habitually step on clutch + brake together from high speed. In Singapore BTT & Class 3 test, always select: "Apply footbrake first, then depress clutch just before stopping"!',
      zh: '国内很多C1老司机习惯高速就“离合刹车一起踩到底”；在新加坡BTT考题和3号路考中，必须选“先踩脚刹减速，快停稳前再踩下离合器（just before stopping）”！',
    },
    btdReference: 'BTD Stopping at Traffic Signals — Footbrake Before Clutch',
    difficulty: 3,
    tags: ['stopping-technique', 'clutch-control', 'red-light', 'exam-recall', 'cn-trap'],
  },
  {
    id: 'SPD-036',
    category: 'signals-police-driver',
    stem: {
      en: 'At a junction where traffic lights have completely failed (all lamps dark) AND there is no police officer or priority sign present, how must all approaching drivers behave?',
      zh: '当某个路口的红绿灯因停电全部熄灭不亮，且现场既无交警指挥也无STOP/让路牌时，所有驶近路口的司机必须如何做？',
    },
    options: [
      {
        en: 'Drivers on the wider road may speed through without slowing down.',
        zh: '较宽道路上的司机无需减速可直接高速冲过。',
      },
      {
        en: 'Sound horns continuously and race to enter the centre of the junction first.',
        zh: '连续按喇叭比赛谁先抢进路口中央。',
      },
      {
        en: 'Slow down, treat it as an uncontrolled junction with extreme caution, watch for pedestrians, and give way to traffic approaching from your RIGHT.',
        zh: '提前减速，按无管制路口高度谨慎对待，注意礼让过街行人，并严格向来自【右侧（Right）】的车辆让路。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Blacked-out traffic signals revert the junction to uncontrolled priority rules: approach slowly, watch out for confused road users and pedestrians, and yield to vehicles on your RIGHT!',
      zh: '红绿灯完全断电熄灭且无交警/优先牌时，自动退回无管制路口规则：必须大幅减速防备盲冲车辆与行人，并严格遵守“让右原则（Give way to the right）”！',
    },
    btdReference: 'BTD Malfunctioning Traffic Lights — Uncontrolled Rule',
    difficulty: 2,
    tags: ['traffic-light-outage', 'give-way-right', 'junction'],
  },
  {
    id: 'SPD-037',
    category: 'signals-police-driver',
    stem: {
      en: 'You are stopped first in line behind the stop line at a RED traffic light. Just behind you, a fire engine or ambulance approaches with sirens blaring and beacons flashing, and there is space only by pulling carefully aside without entering cross-traffic. What rule applies to red lights?',
      zh: '你排第一辆停在红灯停止线后，后方消防车或救护车鸣笛闪灯赶到。关于在红灯路口礼让紧急车辆，下列哪项原则是正确的？',
    },
    options: [
      {
        en: 'Pull safely toward the left/kerb within available space if safe without crossing into live cross-traffic or endangering pedestrians — never blindly charge across a red-light intersection into fast oncoming/cross traffic!',
        zh: '在停止线附近可用安全空间内尽量向左/侧方斜让腾出通道，但绝不可不顾横向高速车流和过街行人盲目闯入红灯路口制造二次惨烈车祸！',
      },
      {
        en: 'Accelerate blindly straight across the red light at 70 km/h regardless of cross-traffic.',
        zh: '不管横向有没有车，直接加速到70公里/小时横冲直闯红灯过路口。',
      },
      {
        en: 'Refuse to budge an inch even if you have 3 metres of empty kerb space on your left.',
        zh: '哪怕左侧有3米空地也纹丝不动堵在路正中。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'While motorists must make every safe effort to clear a path for emergency vehicles, you must NEVER endanger pedestrians or collide with cross-traffic by surging blindly across a live red-light junction.',
      zh: '礼让救护车/消防车的前提永远是“确保安全、不制造新事故”：可在前方与左侧安全余量内靠边斜让，但绝不可盲目冲入横向绿灯车流或撞向斑马线行人！',
    },
    btdReference: 'BTD Emergency Vehicles at Red Lights — Safe Yielding',
    difficulty: 2,
    tags: ['emergency-vehicles', 'red-light', 'safety'],
  },
  {
    id: 'SPD-038',
    category: 'signals-police-driver',
    stem: {
      en: 'On a ONE-WAY multi-lane street, you hear the siren of an approaching ambulance or police car from behind. To which side of the road should vehicles pull over to clear a path?',
      zh: '在多车道的【单行道（One-Way Street）】上听到后方救护车或警车警笛靠近时，道路上的车辆应当往哪一侧靠边让道？',
    },
    options: [
      {
        en: 'Every vehicle must squeeze exclusively onto the left pavement.',
        zh: '所有车道的车都必须全部挤上左侧人行道。',
      },
      {
        en: 'Pull safely to EITHER the left side OR the right side of the one-way street (leaving a clear corridor through the middle) and stop if necessary.',
        zh: '根据所在车道就近安全向单行道的【左侧或右侧】靠让（在路中间腾出畅通救援走廊），必要时停车让行。',
      },
      {
        en: 'Stop dead immediately right in the middle lane where you are.',
        zh: '直接在路正中间原地刹死不动。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Subtle BTT distinction! On a TWO-WAY road -> pull to the LEFT. On a ONE-WAY street -> pull to EITHER the LEFT OR RIGHT side to open a clear path, and NEVER just "stop immediately" in the middle of the lane!',
      zh: 'BTT超经典区分真题！① 双向道路遇救护车 → 统一靠【左】让；② 单行道（One-way street）无对向车 → 左道车靠左、右道车靠右（向【左侧或右侧】分列让出中间通道）！注意千万别选“原地立即刹停（Stop immediately）”挡路！',
    },
    btdReference: 'BTD Emergency Vehicles — Two-Way vs One-Way Street Yielding',
    difficulty: 3,
    tags: ['emergency-vehicles', 'one-way-street', 'exam-recall'],
  },
  {
    id: 'SPD-039',
    category: 'signals-police-driver',
    stem: {
      en: 'While overtaking a vehicle on a multi-lane road, the vehicle on your left suddenly begins drifting sideways toward your car without signalling. What signal should you give immediately?',
      zh: '当你正在右侧车道超越左前方车辆时，左侧那辆车突然未打灯向你所在车道偏离挤过来。此时你应立即发出什么警示信号？',
    },
    options: [
      {
        en: 'Switch on your interior cabin light.',
        zh: '打开车厢内部阅读灯。',
      },
      {
        en: 'Wave your right arm out the window.',
        zh: '把右手伸出右车窗挥舞。',
      },
      {
        en: 'Sound your horn immediately to warn the drifting driver of your presence in their blind spot (and adjust speed/position safely).',
        zh: '立即鸣喇叭警示对方你正处于其右侧盲区内（同时稳控刹车与方向避险）！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In empirical analysis of the official Traffic Police BTT pool, this is the #1 textbook case where "Sound your horn" IS the correct answer — warning a drifting vehicle of an imminent side-swipe collision!',
      zh: '官方BTT题库里“应该按喇叭（Sound your horn）”的唯一教科书标准场景！旁车没看右盲点往你身上挤、即将发生刮撞险情时，必须果断短促鸣笛警示对方回正！',
    },
    btdReference: 'BTD Horn as Warning of Imminent Danger — Overtaking Drift',
    difficulty: 2,
    tags: ['horn', 'overtaking', 'blind-spot', 'exam-recall'],
  },
  {
    id: 'SPD-040',
    category: 'signals-police-driver',
    stem: {
      en: 'How does a CYCLIST or MOTORCYCLIST signal an intention to turn LEFT using manual hand signals in Singapore?',
      zh: '在新加坡，脚踏车骑行者（或转向灯故障的摩托车骑士）用人工手势表示“准备左转”时，会做出什么动作？',
    },
    options: [
      {
        en: 'Extends their LEFT arm straight out horizontally to the left.',
        zh: '将【左手臂】向左侧水平笔直伸出。',
      },
      {
        en: 'Extends both arms straight above their helmet.',
        zh: '双手同时举过头顶。',
      },
      {
        en: 'Points downwards at the rear wheel with their right foot.',
        zh: '用右脚指向后轮。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Unlike enclosed RHD car drivers (whose left arm is inside the cabin), cyclists and motorcyclists sit astride open handlebars and simply extend their LEFT arm horizontally straight out to signal a left turn (and RIGHT arm horizontally straight out for a right turn)!',
      zh: '注意区分！汽车右舵司机够不着左窗，只能伸右手画圈；但骑在车座上的【脚踏车和摩托车骑士】左右无遮挡，左转直接水平平伸【左手臂】，右转水平平伸【右手臂】，开车跟在骑行者后面务必看懂！',
    },
    btdReference: 'BTD Hand Signals by Cyclists & Motorcyclists',
    difficulty: 2,
    tags: ['cyclist-signals', 'left-turn', 'hand-signals'],
  },
  {
    id: 'SPD-041',
    category: 'signals-police-driver',
    stem: {
      en: 'At a roundabout in Singapore, which indicator signal must EVERY driver give just before leaving the roundabout at their chosen exit?',
      zh: '在新加坡驶离交通圈（环岛）出口前，每一名驾驶者都必须开启哪一侧的转向指示灯？',
    },
    options: [
      {
        en: 'Right indicator, because roundabouts turn clockwise.',
        zh: '右转向灯，因为交通圈是顺时针转的。',
      },
      {
        en: 'LEFT indicator — switched on right after passing the exit immediately before yours, signalling clearly that you are exiting to the left.',
        zh: '【左转向灯】——在驶过你要出的那个出口的前一个路口后立即打左灯，清晰提示环内外车辆你即将向左驶出交通圈。',
      },
      {
        en: 'Hazard warning lights.',
        zh: '双闪危险警示灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Because Singapore roundabouts circulate CLOCKWISE, every exit branches off to the LEFT! Therefore, no matter whether you entered to go left, straight, or right (3rd exit), you ALWAYS signal LEFT just before exiting!',
      zh: '由于新加坡交通圈顺时针绕行，所有驶离环岛的出口都在外圈【左侧】！因此无论你是第几个出口出环，在越过前一个出口准备出环时，一律打【左转向灯】（与国内出环岛打右灯正好相反）！',
    },
    cnDriverTrap: {
      en: 'Mirror flip from China! In China exiting a roundabout = RIGHT indicator (出环岛打右灯); in Singapore exiting a roundabout = LEFT indicator (出交通圈永远打左灯)!',
      zh: '出环岛转向灯180度反转！国内口诀“出环打右灯”；新加坡口诀“出交通圈永远打【左转向灯】”！',
    },
    btdReference: 'BTD Roundabout Signalling — Signal Left to Exit',
    visualId: 'sign-roundabout-ahead',
    difficulty: 2,
    tags: ['roundabout-signals', 'left-indicator', 'clockwise', 'cn-trap'],
  },
  {
    id: 'SPD-042',
    category: 'signals-police-driver',
    stem: {
      en: 'When you intend to turn RIGHT (3rd exit / ~270° clockwise) at a two-lane roundabout in Singapore, how should you signal on approach AND on exit?',
      zh: '在新加坡双车道交通圈准备“右转”（即顺时针走第三个出口）时，入环前与出环前的正确转向灯打法是什么？',
    },
    options: [
      {
        en: 'Signal left on approach and signal right on exit.',
        zh: '入环前打左灯，出环前打右灯。',
      },
      {
        en: 'Do not signal at all on approach; flash high beams on exit.',
        zh: '入环不打灯，出环闪远光灯。',
      },
      {
        en: 'Approach in the right-hand lane signalling RIGHT, keep right inside the roundabout until passing the exit before yours, then signal LEFT (checking left mirror & blind spot) to exit.',
        zh: '入环前走右侧车道并打【右转向灯】，顺时针绕过前两个出口后，改打【左转向灯】（观察左后视镜与左盲点）安全驶出。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Textbook Singapore BTD roundabout signalling: Turning left (1st exit) = Left lane + Left signal throughout. Going straight (2nd exit) = No signal on approach, then Left signal after 1st exit. Turning right (3rd exit) / U-turn = Right lane + Right signal on approach, then Left signal after passing the exit before yours!',
      zh: '一次打通新加坡交通圈全套打灯法则：① 左转（第1出口）：走左道全程打左灯；② 直行（第2出口）：入环不打灯，过第1出口后打左灯出环；③ 右转（第3出口）或掉头：走右道打【右灯】入环，过目标前一个出口后改打【左灯】出环！',
    },
    cnDriverTrap: {
      en: 'Complete left-right inversion from China’s roundabout signals: in China turning left at a roundabout = left lane + left signal -> right signal out; in SG turning right (3rd exit) = RIGHT lane + RIGHT signal in -> LEFT signal out!',
      zh: '环岛大弯打灯全反转：国内环岛大弯是左道打左灯进、打右灯出；新加坡交通圈大弯（右转第3出口）是【右道打右灯进、打左灯出】！',
    },
    btdReference: 'BTD Roundabout Approach & Exit Signalling',
    visualId: 'sign-roundabout-ahead',
    difficulty: 3,
    tags: ['roundabout-signals', 'right-turn-roundabout', 'lht'],
  },
  {
    id: 'SPD-043',
    category: 'signals-police-driver',
    stem: {
      en: 'Look at the Traffic Police officer’s posture: BOTH arms are raised or held out stopping your lane while an ambulance crosses, even though your traffic light just turned green. If you disobey the police officer’s signal, what is the legal position?',
      zh: '当交警用手势命令你的车道停车以放行救援车队，而你借口“我的信号灯是绿灯”强行冲过，法律上如何定性？',
    },
    options: [
      {
        en: 'It is a serious statutory offence under the Road Traffic Act (failing to obey directions of a police officer regulating traffic, carrying demerit points and fines).',
        zh: '违反《道路交通法》“不服从执勤交警交通指挥”法定罪名，面临罚款及违例记分严惩。',
      },
      {
        en: 'No offence is committed whenever a green bulb is lit.',
        zh: '只要绿灯泡亮着就不构成任何违章。',
      },
      {
        en: 'Only commercial drivers are legally bound by police hand signals.',
        zh: '只有营运车辆司机才受交警手势约束。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Section 120 of the Road Traffic Act and Rule 115 of the Highway Code make disobeying a uniformed police officer directing traffic a statutory offence regardless of what automated lights or signs display.',
      zh: '《道路交通法》第120条明文规定：任何道路使用者拒不服从制服警员现场交通指挥手势均属直接违法，绿灯绝不能成为抗命抢行的借口。',
    },
    btdReference: 'Road Traffic Act s.120 & Highway Code Rule 115',
    visualId: 'signal-police-stop-front-and-behind',
    difficulty: 1,
    tags: ['police-signals', 'road-traffic-act', 'offence'],
  },
  {
    id: 'SPD-044',
    category: 'signals-police-driver',
    stem: {
      en: 'At a signalised cross-junction, your circular green light is lit (no red/green turn arrows installed), and you turn LEFT into the side road where pedestrians have a GREEN MAN to cross that side road. Who has right of way?',
      zh: '在未装设独立转弯箭头灯的普通圆绿灯路口，你驾车左转拐入横街，而横街口的人行横道此时正好亮着“绿人（Green Man）”供行人过街。谁享有优先通行权？',
    },
    options: [
      {
        en: 'Your turning car has priority because your traffic light is green.',
        zh: '你的左转车享有优先权，因为你的机动车灯是绿灯。',
      },
      {
        en: 'The pedestrians crossing on the Green Man have absolute priority — turning vehicles MUST stop before the crossing and give way to all pedestrians!',
        zh: '按绿人信号过街的行人享有绝对优先通行权——转弯车辆必须在横道前停下，礼让所有行人安全通过！',
      },
      {
        en: 'Larger SUVs have priority over solo pedestrians.',
        zh: '大型SUV优先于单人行人。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore, permissive left turns on a circular green light run concurrently with the side-street pedestrian Green Man! Always look left across the crosswalk and give 100% priority to pedestrians crossing the road you are turning into!',
      zh: '新加坡许多路口圆绿灯亮起时，左手边横街的人行绿灯是同步亮起的！左转车辆拐过去正对过街行人，必须100%停车礼让绿人过街行人（不让行人扣6分且极危险）！',
    },
    btdReference: 'BTD Turning at Signalised Junctions — Yield to Pedestrians',
    difficulty: 1,
    tags: ['turning-vehicles', 'green-man', 'pedestrian-priority'],
  },
  {
    id: 'SPD-045',
    category: 'signals-police-driver',
    stem: {
      en: 'How can you distinguish the "slow down or stop" hand signal from the "turn right" hand signal when observing the right arm of the car driver ahead?',
      zh: '观察前车司机伸出右窗的右手臂时，如何准确区分“减速/停车手势”与“右转/向右变道手势”？',
    },
    options: [
      {
        en: 'Both hold the arm completely motionless with palm facing up.',
        zh: '两者都是手臂静止不动且掌心朝上。',
      },
      {
        en: '"Slow down/stop" holds a red flag, whereas "Turn right" holds a yellow flag.',
        zh: '减速手势手里拿红旗，右转手势手里拿黄旗。',
      },
      {
        en: '"Slow down/stop" has the palm facing DOWN moving slowly UP and DOWN; "Turn right" holds the arm straight out HORIZONTALLY motionless with palm facing FORWARD.',
        zh: '“减速/停车”是掌心朝下缓慢【上下摆动】；“右转/右并线”是手臂水平笔直伸出【保持静止不动】且掌心朝前。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Crystal-clear visual cue: Palm DOWN + up-and-down motion = Slowing down / stopping. Palm FORWARD + stationary horizontal straight arm = Turning right / moving out to the right!',
      zh: '看两点秒分：① 掌心朝向与动静：掌心朝下+上下挥动 = 压速度（减速/停车）；掌心朝前+水平伸直静止 = 指方向（右转/向右变道）！',
    },
    btdReference: 'BTD Driver Hand Signals — Visual Comparison',
    visualId: 'signal-driver-slow-down-stop',
    difficulty: 2,
    tags: ['driver-signals', 'comparison', 'rhd'],
  },
  {
    id: 'SPD-046',
    category: 'signals-police-driver',
    stem: {
      en: 'You are approaching a railway/level crossing or movable bridge barrier (or fire station exit) equipped with twin alternating flashing RED lights ("wig-wag" red signals). What do twin flashing red lights mean?',
      zh: '当你遇到消防局出口或特殊道口处双红灯交替闪烁（Twin Flashing Red Lights）警报时，它表示什么强制指令？',
    },
    options: [
      {
        en: 'Mandatory complete STOP behind the stop line — do NOT proceed until the red lights stop flashing completely and the way is clear.',
        zh: '必须在停止线后完全停车——在红色闪光灯彻底熄灭且道路确认安全前，绝对严禁通行！',
      },
      {
        en: 'Proceed cautiously at 20 km/h just like a flashing amber beacon.',
        zh: '像遇到闪烁黄灯一样，按20公里/小时谨慎开过去。',
      },
      {
        en: 'Speed up to clear the exit before the fire engine rolls out.',
        zh: '加速抢在消防车开出大门前冲过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Outside SCDF fire stations, airbase crossings, or special barriers in Singapore, twin alternating flashing RED lights mean an absolute mandatory STOP (unlike flashing amber which means caution/yield)!',
      zh: '新加坡民防部队（SCDF）消防局大门外常见这种双红灯交替爆闪信号：红闪 ≠ 黄闪！红灯闪烁代表救援车即将冲出，必须立即在停止线后完全死停，等红灯熄灭后才能走！',
    },
    btdReference: 'BTD Special Signals — Twin Flashing Red Lights (Fire Stations / Crossings)',
    difficulty: 2,
    tags: ['flashing-red-lights', 'fire-station', 'mandatory-stop'],
  },
  {
    id: 'SPD-047',
    category: 'signals-police-driver',
    stem: {
      en: 'Why is switching on your car’s interior cabin/dome light while driving at night hazardous and discouraged in BTT?',
      zh: '为什么BTT明确指出夜间行车时开启车厢内部顶灯（Interior light）是危险且错误的做法？',
    },
    options: [
      {
        en: 'It improves your ability to spot pedestrians in dark alleys.',
        zh: '它能提高你看清暗巷行人的夜视能力。',
      },
      {
        en: 'Bright cabin light causes windscreen reflections and shrinks your pupils, drastically REDUCING your ability to see dark objects and pedestrians outside!',
        zh: '车内亮灯会在挡风玻璃上形成反光倒影并使瞳孔收缩，严重削弱（Reduce）驾驶者看清车外黑暗路面与行人的视线！',
      },
      {
        en: 'It automatically switches off your rear tail-lights.',
        zh: '它会自动切断车尾示宽尾灯电源。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Real official SPF FormSG BTT question! Turning on the interior light at night creates mirror-like glare on the inside of the windscreen and ruins dark adaptation, making outside visibility MUCH WORSE.',
      zh: 'SPF官方题库原题考点！夜间开车打开车内顶灯会让前挡风玻璃变镜子产生内反光，并破坏人眼暗适应，导致看车外路况能力严重下降（选“Improves vision”必挂）！',
    },
    btdReference: 'BTD Night Driving & Visibility — Interior Cabin Light Hazard',
    difficulty: 2,
    tags: ['night-driving', 'interior-light', 'visibility', 'exam-recall'],
  },
  {
    id: 'SPD-048',
    category: 'signals-police-driver',
    stem: {
      en: 'Before moving off from a parked position at the left kerb onto the carriageway, what is the complete signalling and observation sequence (M-S-B)?',
      zh: '从左侧路缘泊车位准备起步汇入行车道前，完整的观察与打灯标准动作顺序是什么？',
    },
    options: [
      {
        en: 'Pull out onto the lane first, then signal right.',
        zh: '先把车头探入行车道，再补打右转向灯。',
      },
      {
        en: 'Signal left, check left mirror only, and accelerate.',
        zh: '打左转向灯，只看左后视镜后加速起步。',
      },
      {
        en: 'Check interior and right wing mirrors -> switch on RIGHT indicator (or give right-arm turn-right signal) -> turn your head over your RIGHT shoulder to check the blind spot -> move off smoothly when clear.',
        zh: '先看内后视镜与右外后视镜 → 开启【右转向灯】 → 扭头越过【右肩】检查右侧盲点（Blind spot） → 确认后方无来车及摩托车后平稳起步。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore, you park on the LEFT kerb, so pulling out into traffic moves you to the RIGHT! Always do: Mirrors -> Right Signal -> Right-Shoulder Blind-Spot Head Check -> Move off when clear.',
      zh: '左右反向动作链校准！新加坡靠左路边停车，起步驶入主道是往【右】出车：看内镜+右镜 → 打【右转向灯】 → 扭头看【右肩盲点】（防右侧飞驰而来的摩托车！） → 安全起步！',
    },
    cnDriverTrap: {
      en: 'In China pulling away from the kerb = Left signal + Left mirror/shoulder; in Singapore pulling away from the kerb = RIGHT signal + RIGHT mirror & RIGHT shoulder blind spot!',
      zh: '路边起步肌肉记忆完全相反！国内路边起步打左灯看左后方；新加坡路边起步必须打【右转向灯】并扭头看【右后盲区】！',
    },
    btdReference: 'BTD Moving Off Routine — Mirrors, Right Signal, Right Blind Spot',
    visualId: 'signal-driver-turn-right',
    difficulty: 2,
    tags: ['moving-off', 'msb-routine', 'blind-spot', 'rhd', 'cn-trap'],
  },
  {
    id: 'SPD-049',
    category: 'signals-police-driver',
    stem: {
      en: 'Look at a Traffic Police officer standing SIDEWAYS to your lane (his left shoulder or right shoulder faces your approaching car) while holding the front-and-behind stop hand signal for the intersecting road, and he has NOT yet beckoned your lane. What should you do?',
      zh: '当你驶近交警指挥的路口，看到交警侧身对着你的车道（其前后方向已被举手拦停），但交警尚未转头向你招手示意或前方仍有车辆未清空。你应如何做？',
    },
    options: [
      {
        en: 'Approach slowly with caution, watch the officer’s next gesture closely, and proceed across smoothly when safe and directed.',
        zh: '提前减速谨慎驶近，密切注视交警手势与路口清空情况，待交警示意且确认安全后平顺通过。',
      },
      {
        en: 'Speed through at 70 km/h without looking at the officer.',
        zh: '不看交警直接按70公里/小时冲过去。',
      },
      {
        en: 'Make an illegal U-turn before the stop line.',
        zh: '在停止线前直接违章掉头。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Whenever a Traffic Police officer is standing inside an intersection manually regulating traffic, always slow down, make eye contact / watch their hand signals closely, and proceed cautiously as beckoned.',
      zh: '凡是路口中央站有人工指挥交通的警员，无论其朝向如何，所有接近路口的车辆都必须提前减速，看清警员放行手势并确认路口无残留行人和车辆后平稳通过。',
    },
    btdReference: 'BTD Police Hand Signals — Approaching Officer-Controlled Junctions',
    visualId: 'signal-police-stop-front-and-behind',
    difficulty: 2,
    tags: ['police-signals', 'junction-caution'],
  },
  {
    id: 'SPD-050',
    category: 'signals-police-driver',
    stem: {
      en: 'On Singapore expressways and tunnels, overhead Lane Use Signals (EMAS gantries) display either a downward GREEN arrow or a RED cross ("X") directly above individual lanes. What does a RED "X" above your lane require you to do?',
      zh: '在新加坡快速公路及隧道上方的车道控制龙门架（EMAS）上，若你当前车道正上方亮起红色叉号“X”，你必须怎么做？',
    },
    options: [
      {
        en: 'Continue driving in that lane until you physically reach the broken-down car.',
        zh: '继续沿着该车道一直开到撞见抛锚车车尾再变道。',
      },
      {
        en: 'Check mirrors, signal, check your blind spot, and move safely out of the closed lane into a lane showing a downward green arrow as soon as safely possible.',
        zh: '观察后视镜、打转向灯、查看盲点，在安全的前提下尽早驶离该封闭车道，并入上方亮绿色向下箭头的开放车道。',
      },
      {
        en: 'Stop immediately right underneath the red "X" gantry.',
        zh: '直接停死在亮红叉龙门架正下方。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'On EMAS / tunnel lane-control signals: Green downward arrow = lane open; Flashing amber arrow/sign = prepare to change lane ahead; Red "X" = lane CLOSED ahead (accident, breakdown, or maintenance) — vacate that lane safely at once and do NOT continue along a Red-X lane!',
      zh: '快速公路与隧道EMAS车道灯号必知：绿色向下箭头 = 车道正常开放；红色“X”叉号 = 前方该车道因事故或抢修已封闭禁行，必须打灯查盲点尽早安全变入绿箭头车道，严禁继续占用红叉车道！',
    },
    btdReference: 'BTD Tunnel & Expressway Lane Control Signals (EMAS Red X vs Green Arrow)',
    difficulty: 1,
    tags: ['emas-signals', 'red-x', 'tunnel-signals', 'expressway'],
  },
];
