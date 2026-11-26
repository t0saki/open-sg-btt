import { BttQuestion } from '../../../types/schema';

export const JUNCTIONS_ROUNDABOUTS_QUESTIONS: BttQuestion[] = [
  {
    id: 'JRR-001',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'When approaching an uncontrolled crossroads of equal-priority roads (with no traffic lights, Stop, or Give Way signs), which vehicles must you give way to?',
      zh: '接近没有任何红绿灯、“停车”或“让路”标志的同等无管制十字路口时，你必须向哪个方向的车辆让路？',
    },
    options: [
      {
        en: 'Vehicles approaching from your left.',
        zh: '从你左侧驶来的车辆。',
      },
      {
        en: 'Whichever vehicle sounds its horn first.',
        zh: '先按喇叭鸣笛的那辆车。',
      },
      {
        en: 'Vehicles approaching from your right.',
        zh: '从你右侧驶来的车辆。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'At an uncontrolled crossroads in Singapore, the fundamental right-of-way rule is to slow down and give way to traffic approaching from your RIGHT.',
      zh: '在新加坡无交通信号和标志管制的同等十字路口，核心路权铁律是减速并礼让从你“右侧”驶来的车辆（让右原则）。',
    },
    cnDriverTrap: {
      en: 'Although China also has “让右” at unmarked crossroads, left-hand traffic flips which lane crosses first — in Singapore, vehicles from your RIGHT reach your left-side lane immediately!',
      zh: '在靠左行驶的新加坡，右侧支路驶出的车辆第一时间就会穿过你所在的左侧车道，因此在无管制路口观察右侧来车至关重要！',
    },
    btdReference: 'BTD Chapter: Right of Way at Uncontrolled Junctions',
    visualId: 'scenario-uncontrolled-crossroads',
    difficulty: 1,
    tags: ['uncontrolled-crossroads', 'give-way-right', 'right-of-way'],
  },
  {
    id: 'JRR-002',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are driving straight north towards an uncontrolled crossroads while another car approaches from the east (on your right) also intending to go straight. What should you do?',
      zh: '你正由南向北直行接近一个无管制十字路口，同时另一辆车从东侧（你的右侧）驶来也准备直行。你应该怎么做？',
    },
    options: [
      {
        en: 'Slow down, stop if necessary, and let the vehicle from your right cross first.',
        zh: '减速并在必要时停车，让右侧驶来的车辆先行通过。',
      },
      {
        en: 'Accelerate quickly so you clear the intersection before the car on your right arrives.',
        zh: '猛踩油门抢在右侧车辆进入路口前冲过去。',
      },
      {
        en: 'Maintain constant speed because northbound traffic always has priority.',
        zh: '保持原速通过，因为南北向永远比东西向优先。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Because the eastbound-to-westbound car is approaching on your right at an uncontrolled crossroads, you must yield and allow it to pass safely ahead of you.',
      zh: '在无管制十字路口，东侧来车位于你的右手边，享有优先通行权，你必须主动减速或停车礼让其先行。',
    },
    btdReference: 'BTD Chapter: Uncontrolled Crossroads',
    visualId: 'scenario-uncontrolled-crossroads',
    difficulty: 2,
    tags: ['uncontrolled-crossroads', 'give-way-right'],
  },
  {
    id: 'JRR-003',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At an uncontrolled crossroads, the road to your right is completely clear, while a van is approaching from the road on your left. How should you proceed?',
      zh: '在无管制十字路口，你的右侧完全没车，而左侧道路有一辆货车正在接近。你应当如何通行？',
    },
    options: [
      {
        en: 'Come to a full stop and wave the van from the left through every time.',
        zh: '每次都完全停死并挥手让左侧货车先走。',
      },
      {
        en: 'Proceed with caution — although the van on your left should yield to you, verify it is actually slowing down rather than assuming blindly.',
        zh: '谨慎通行——虽然按规则左侧货车应当让你，但仍须确认对方确实在减速让行，切勿盲目抢冲。',
      },
      {
        en: 'Close your eyes to the left side since you have legal right of way.',
        zh: '既然自己有优先路权，根本不需要再看左边一眼。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Even when you have priority over traffic on your left, defensive driving in BTT stresses never assuming another driver will obey the rule — check that they are yielding as you cross cautiously.',
      zh: '虽然相对于左侧来车你位于它的右边、享有优先权，但 BTT 强调“路权不等于绝对安全”，通过路口时仍必须观察确认左车确实在减速让行。',
    },
    btdReference: 'BTD Chapter: Defensive Driving at Junctions',
    difficulty: 2,
    tags: ['uncontrolled-crossroads', 'defensive-driving'],
  },
  {
    id: 'JRR-004',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Four cars arrive at the same moment from all four arms of an uncontrolled crossroads. Who has the automatic legal right to barge through first?',
      zh: '四辆车在同一时刻从无管制十字路口的四个方向同时抵达路口，哪一辆车拥有直接强行先冲过去的法定特权？',
    },
    options: [
      {
        en: 'Nobody — all drivers must stop or slow right down, make eye contact, and proceed cautiously one at a time by mutual courtesy.',
        zh: '没有任何一辆车拥有强冲特权——四方均应减速停车，通过眼神或礼貌示意确认后，安全有序地逐一通行。',
      },
      {
        en: 'The vehicle with the largest engine capacity.',
        zh: '发动机排量最大的那辆车。',
      },
      {
        en: 'Whichever driver flashes their high beams first.',
        zh: '最先闪远光灯示意的驾驶员。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When all four directions arrive simultaneously, every driver has someone on their right. Nobody may force their way through; resolve the stalemate calmly with courtesy and caution.',
      zh: '四车同时到达无管制十字路口时，每辆车的右侧都有车，不存在任何一方可强行抢行；必须全部稳住车速，礼貌谦让、确认安全后依次缓慢通过。',
    },
    btdReference: 'BTD Chapter: Uncontrolled Crossroads',
    difficulty: 2,
    tags: ['uncontrolled-crossroads', 'courtesy'],
  },
  {
    id: 'JRR-005',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are driving along a minor terminating road approaching an uncontrolled T-junction with a through road. Who has right of way?',
      zh: '你正沿尽头支路接近一个无标志的丁字路口（T-Junction），准备汇入横向贯通的主路。此时谁拥有优先通行权？',
    },
    options: [
      {
        en: 'Only vehicles approaching from your right on the through road.',
        zh: '只有主路上从你右侧驶来的车辆才有优先权。',
      },
      {
        en: 'Your vehicle, if you are turning left onto the through road.',
        zh: '如果你准备左转汇入主路，则由你优先。',
      },
      {
        en: 'All vehicles travelling in BOTH directions along the through (main) road.',
        zh: '横向贯通主路上“左右两个方向”行驶的所有车辆均享有优先通行权。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'At a T-junction, traffic on the terminating (minor) road must give way to ALL traffic from both left and right on the continuing (main) through road.',
      zh: '在丁字路口（T型路口），尽头支路（竖画）驶出的车辆必须礼让贯通主路（横画）上左右双向的所有来车！',
    },
    btdReference: 'BTD Chapter: T-Junctions',
    visualId: 'scenario-uncontrolled-t-junction',
    difficulty: 1,
    tags: ['t-junction', 'minor-road', 'right-of-way'],
  },
  {
    id: 'JRR-006',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'When waiting at the Give Way line of a minor road to turn RIGHT onto a two-way main road, in what order should you check traffic before pulling out?',
      zh: '在支路让路线前等待“右转”驶入双向主干道时，起步前应当如何全面观察主路车流？',
    },
    options: [
      {
        en: 'Look only to the left since you are crossing into the far lane.',
        zh: '只看左边即可，因为你要进入远端车道。',
      },
      {
        en: 'Check right, then left, and right again — ensuring BOTH the nearer left-hand lane (traffic from your right) and the far lane (traffic from your left) are completely clear.',
        zh: '先看右、再看左、起步前再确认一次右方——确保近端车道（右侧来车）与远端目标车道（左侧来车）双向均完全安全。',
      },
      {
        en: 'Pull halfway out to block the nearer lane and wait across it until the far lane clears.',
        zh: '先开出去一半横着堵死近端车道，停在路中间等远端车道没车再走。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore’s left-hand traffic, the first lane you cross when emerging from a side road comes from your RIGHT! Always check right-left-right and never block the nearer lane while waiting.',
      zh: '在新加坡靠左行驶体系下，你从支路探头越过的第一条车道来车是从“右边”过来的！因此必须执行“看右—看左—再看右”，绝不能横停在近端车道中央堵路等空档。',
    },
    cnDriverTrap: {
      en: 'Deadly muscle-memory trap! In China you look LEFT first when exiting a side road; in Singapore, looking left first makes you step right in front of fast cars coming from your RIGHT!',
      zh: '极高频保命警钟！国内出路口习惯“先看左后看右”；新加坡车靠左行，出路口最近一侧的快车是从【右边】杀过来的，必须先看右、再看左、再看右！',
    },
    btdReference: 'BTD Chapter: Emerging at T-Junctions',
    visualId: 'scenario-uncontrolled-t-junction',
    difficulty: 2,
    tags: ['t-junction', 'look-right-first', 'cn-trap'],
  },
  {
    id: 'JRR-007',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'When driving out of a condominium gate, shopping mall car park, or petrol kiosk across a pedestrian footpath onto a public road, who must you give way to?',
      zh: '从公寓大门、商场停车场或加油站出口跨越人行道驶入公共道路时，你必须向谁让路？',
    },
    options: [
      {
        en: 'Only motor vehicles on the main road; pedestrians on the footpath must stop for exiting cars.',
        zh: '只需礼让主路上的机动车；人行道上的行人必须停下让出库车辆。',
      },
      {
        en: 'Both pedestrians/cyclists/PMD users on the footpath AND all traffic in both directions on the public road.',
        zh: '既要礼让人行道上的行人、骑行者及代步工具使用者，也要礼让公共道路上双向行驶的所有车辆。',
      },
      {
        en: 'Only buses if there is a bus stop nearby.',
        zh: '只有附近有巴士站时才需要礼让巴士。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Exiting any private driveway or car park across a footway requires stopping/yielding first to pedestrians and footpath users before edging forward to yield to all road traffic.',
      zh: '从任何停车场、私家车道或油站跨越人行道出车时，第一步必须先在人行道前礼让行人与合法骑行者，第二步再在路缘前礼让主路双向车流。',
    },
    btdReference: 'BTD Chapter: Emerging from Driveways & Footpaths',
    difficulty: 1,
    tags: ['driveway', 'footpath', 'pedestrians', 'right-of-way'],
  },
  {
    id: 'JRR-008',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a side-road junction, parked vans and roadside shrubs block your view of the main road from behind the Give Way line. How should you emerge?',
      zh: '在支路出口的让路线后方，路边停放的货车和灌木丛挡住了你观察主路的视线。你应当怎样安全驶出？',
    },
    options: [
      {
        en: 'Sound a long blast on your horn and accelerate briskly onto the main road.',
        zh: '长按一声喇叭警告，直接踩油门快速冲上主路。',
      },
      {
        en: 'Wait indefinitely until the parked vans drive away.',
        zh: '原地一直死等，直到路边停放的货车开走为止。',
      },
      {
        en: 'Stop/slow at the line, then creep forward very slowly inch by inch (“peep and creep”), leaning slightly forward to look until you have a clear view, ready to brake instantly.',
        zh: '先在让路线控速，随后极其缓慢地寸进探头观察（Peep and Creep），右脚备刹随时准备立停，直到看清两侧确实无车再驶出。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'At a blind junction, creep forward at walking pace with your foot poised over the brake until your sightline clears the obstruction, never surging out blindly.',
      zh: '遇到视线受阻的盲区路口，标准做法是极慢速寸进探视（Peep and Creep），脚备刹车，直到越过遮挡物看清主路双向安全后才可提速汇入。',
    },
    btdReference: 'BTD Chapter: Blind Junctions',
    difficulty: 2,
    tags: ['blind-junction', 'peep-and-creep'],
  },
  {
    id: 'JRR-009',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You approach a major crossroad where all traffic signal lights have gone completely blank due to a power outage, and no Traffic Police officer is on site yet. How must you treat the junction?',
      zh: '你接近一个大型十字路口时，发现所有红绿灯因停电完全熄灭，且现场尚无交警指挥。你必须如何对待该路口？',
    },
    options: [
      {
        en: 'Treat it as an uncontrolled junction: slow right down, watch carefully for pedestrians, and give way to vehicles approaching from your right.',
        zh: '将其视为无管制路口：大幅减速，密切注意过街行人，并礼让从你右侧驶来的车辆。',
      },
      {
        en: 'Maintain 50 km/h if you are on the wider road because wider roads keep green-light status.',
        zh: '只要自己走的是较宽的马路，就视同绿灯保持 50 km/h 原速通过。',
      },
      {
        en: 'Switch on high-beam headlights and follow bumper-to-bumper behind the car ahead.',
        zh: '打开远光灯并紧贴前车保险杠跟行冲过路口。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When traffic signals malfunction or black out without police control, treat the intersection as an uncontrolled junction — slow down, exercise extreme caution, yield to pedestrians and traffic on your right.',
      zh: '当红绿灯故障全灭且无交警现场指挥时，所有方向的司机都必须按“无管制路口”规则处理：主动减速慢行、礼让行人及右侧来车，切勿凭主次干道经验盲冲。',
    },
    btdReference: 'BTD Chapter: Malfunctioning Traffic Signals',
    difficulty: 2,
    tags: ['blacked-out-signals', 'uncontrolled-crossroads'],
  },
  {
    id: 'JRR-010',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'What action is required when you approach a junction displaying a continuously flashing yellow amber beacon?',
      zh: '当你接近一个设有持续闪烁黄灯信标（Flashing Amber Beacon）的路口时，应当采取什么行动？',
    },
    options: [
      {
        en: 'Accelerate quickly before the beacon turns steady red.',
        zh: '赶在黄灯变成红灯之前加速冲过路口。',
      },
      {
        en: 'Slow down, proceed with extreme caution, and give way to pedestrians and traffic with priority (such as main-road traffic or vehicles from the right).',
        zh: '减速慢行，保持高度警惕谨慎通过，并礼让行人及享有优先权的车辆（如主路车辆或右侧来车）。',
      },
      {
        en: 'Stop behind the line and wait until the beacon switches off.',
        zh: '停在停止线后原地等待，直到闪烁黄灯熄灭才可通行。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A standalone flashing amber beacon does NOT turn red — it warns of a hazardous junction or crossing ahead, requiring you to slow down and proceed cautiously while yielding where necessary.',
      zh: '独立的闪烁黄色警示灯不会变红，它用于警示危险路口或过街处，要求驾驶员提前减速、谨慎观察并按让行规则礼让行人及优先车辆。',
    },
    btdReference: 'BTD Chapter: Flashing Amber Beacons',
    visualId: 'sign-amber-beacon',
    difficulty: 1,
    tags: ['amber-beacon', 'junction-caution'],
  },
  {
    id: 'JRR-011',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a staggered junction, you emerge from a minor road on the left, briefly join the main road by turning right, and immediately turn left into an offset minor road opposite. How should you handle this?',
      zh: '在错位交叉口（Staggered Junction），你从一侧支路右转短暂进入主路，紧接着就要左转进入斜对面的支路。应当如何操作？',
    },
    options: [
      {
        en: 'Dash diagonally across the main road in one straight line without signalling.',
        zh: '不打转向灯，直接斜穿主路一口气冲进斜对面支路。',
      },
      {
        en: 'Reverse across the main road so your mirrors face oncoming traffic.',
        zh: '倒车横穿主路以便后视镜朝向来车。',
      },
      {
        en: 'Treat it as two distinct manoeuvres: signal right and yield to BOTH directions before entering the main road, then promptly signal left and check left mirrors/blind spot before turning off.',
        zh: '将其作为两个独立动作处理：先打右灯、礼让主路双向无车后驶入主路，随后立即切换左转向灯并观察左镜/盲区后再左转驶离。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'At staggered junctions, never cut diagonally across lanes. Complete the right turn onto the main road only when both directions are clear, then signal left clearly for the second turn.',
      zh: '通过错位路口切忌斜角硬切！必须分解为两次规范转向：先确认主路左右双向安全后右转入位，随即改打左灯观察左侧骑行者与行人再左转进支路。',
    },
    btdReference: 'BTD Chapter: Staggered Junctions',
    difficulty: 2,
    tags: ['staggered-junction', 'signals'],
  },
  {
    id: 'JRR-012',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'While you wait at a side-road Give Way line, an approaching car on the main road flashes its headlights once. Should you pull out immediately in front of it?',
      zh: '你在支路让路线前等待时，主路上驶来的一辆车闪了一下前大灯。你应该立即起步驶出到它前面吗？',
    },
    options: [
      {
        en: 'No — a headlight flash in the Highway Code serves only as a warning of presence (“I am here”), NOT a guarantee that the driver is slowing down to yield.',
        zh: '不应该——《公路法典》中闪大灯的法定含义只是提醒“我在这里”，绝不代表对方一定在减速让你先行！',
      },
      {
        en: 'Yes — flashing headlights legally transfers liability to the main-road driver.',
        zh: '应该——对方闪灯在法律上已将事故责任转移给主路司机。',
      },
      {
        en: 'Yes — pull out immediately before they change their mind.',
        zh: '应该——趁对方还没反悔赶紧一脚油门冲出去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Official BTT rules state that flashing headlights has the same meaning as sounding the horn — warning others of your presence (or maybe hitting a bump!). Never pull out based on a headlight flash alone.',
      zh: 'BTT 经典考点！闪大灯的官方含义等同于无声喇叭——仅用于提示自身存在（甚至可能只是对方路面颠簸晃了车头灯）。若误以为对方让路而盲目驶出发生碰撞，支路车辆负全责！',
    },
    cnDriverTrap: {
      en: 'In China too, flashing high beams often means “Watch out, do NOT pull out — I am coming fast!”, whereas casual drivers abroad sometimes flash to yield. Never gamble on ambiguous flashes!',
      zh: '国内闪大灯通常恰恰是警告“别出来，我要先过”！在新加坡考题中同样严禁凭对方闪灯就贸然驶出，必须看清实际车速与距离。',
    },
    btdReference: 'BTD Chapter: Headlight Signals & Emerging Safely',
    difficulty: 2,
    tags: ['headlight-flash', 'give-way', 'cn-trap'],
  },
  {
    id: 'JRR-013',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Why is turning RIGHT at a two-way road junction generally much more hazardous than turning left in Singapore?',
      zh: '在新加坡的双向道路交叉口，为什么“右转”通常比“左转”危险得多？',
    },
    options: [
      {
        en: 'Right-hand tyres wear out faster than left-hand tyres.',
        zh: '右侧轮胎比左侧轮胎磨损更快。',
      },
      {
        en: 'Because in left-hand traffic, turning right is the wide turn that cuts directly across the path of oncoming traffic.',
        zh: '因为在靠左行驶的国家，右转属于“大转弯”，必须横穿对向直行和左转车流的路线！',
      },
      {
        en: 'Steering wheels in Singapore lock after one full turn to the right.',
        zh: '新加坡汽车方向盘向右打满一圈就会锁死。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore’s left-hand traffic system, turning left hugs the nearside kerb, whereas turning right crosses opposing lanes of oncoming vehicles — the exact mirror image of right-hand-traffic countries.',
      zh: '新加坡靠左通行，左转是贴近路缘的“小弯”，而右转则是需要横跨对向车道的“大弯”，是路口重伤事故最高发的动作！',
    },
    cnDriverTrap: {
      en: '180° reversal from China! China: “左转转大弯、最危险”. Singapore: “右转转大弯、横穿对向最危险”!',
      zh: '与国内完全颠倒！国内是“左转大弯横穿对向”，新加坡则是“右转大弯横穿对向”，脑海里看到“右转”二字就要立刻拉响最高警报！',
    },
    btdReference: 'BTD Chapter: Turning Right at Junctions',
    visualId: 'scenario-right-turn-giveway',
    difficulty: 1,
    tags: ['right-turn', 'big-turn', 'lht-basics', 'cn-trap'],
  },
  {
    id: 'JRR-014',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a signalised junction showing a circular GREEN light (with NO green right-turn arrow lit), you wish to turn right while oncoming vehicles are going straight. What must you do?',
      zh: '在红绿灯路口，圆盘绿灯亮起（但右转绿色箭头灯未亮），你准备右转，而对向有直行车辆驶来。你必须怎么做？',
    },
    options: [
      {
        en: 'Turn briskly across in front of the oncoming cars before they enter the box.',
        zh: '赶在对向直行车进入路口前猛踩油门抢先右转切过去。',
      },
      {
        en: 'Sound your horn so oncoming traffic stops for your right turn.',
        zh: '按喇叭示意对向直行车辆停下让你先右转。',
      },
      {
        en: 'Wait patiently in the right-turn pocket with wheels straight and give way to all oncoming vehicles going straight or turning left.',
        zh: '保持前轮回正在右转待转位耐心等候，礼让所有对向直行及对向左转车辆先行。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'On a circular green light without a protected green arrow, right-turning drivers MUST yield to all oncoming traffic proceeding straight ahead or turning left.',
      zh: '当仅有圆盘绿灯而无绿色右转箭头保护时，右转车辆必须无条件礼让对向直行车与对向左转车，确认对向有充足安全空档才可转弯。',
    },
    btdReference: 'BTD Chapter: Turning Right — Giving Way to Oncoming Traffic',
    visualId: 'scenario-right-turn-giveway',
    difficulty: 1,
    tags: ['right-turn', 'oncoming-traffic', 'green-light'],
  },
  {
    id: 'JRR-015',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a crossroads with a circular green light, you are turning RIGHT into a side road while an oncoming car from the opposite direction is turning LEFT into that same side road. Who has priority?',
      zh: '在圆盘绿灯十字路口，你准备“右转”进入支路，而正对面驶来的一辆车准备“左转”进入同一条支路（支路仅有单车道）。谁享有优先通行权？',
    },
    options: [
      {
        en: 'The oncoming vehicle turning LEFT has priority; your right-turning vehicle must give way.',
        zh: '对向“左转”车辆享有优先权；正在“右转”的你必须让路。',
      },
      {
        en: 'Your right-turning vehicle has priority over the left-turning car.',
        zh: '正在“右转”的你优先于对向左转车。',
      },
      {
        en: 'Both cars must squeeze side by side into the single lane.',
        zh: '两辆车并排挤进同一条单车道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, an oncoming left-turning vehicle stays on its nearside without crossing opposing lanes, whereas your right turn crosses its side — so right-turning vehicles MUST give way to oncoming left-turning vehicles!',
      zh: '新加坡必考核心反转！对向左转车是贴近自身左侧路缘转“小弯”，而你的右转是横跨对向车道转“大弯”，因此新加坡铁律是：右转让左转！',
    },
    cnDriverTrap: {
      en: 'Memorable geometry flip! In China, right turn is the small turn yielding to oncoming big left turn; in Singapore, RIGHT turn IS the big turn across oncoming traffic — so RIGHT turn must yield to oncoming LEFT turn!',
      zh: '奇妙记忆点！国内科一口诀叫“右转让左转”（小弯让大弯），新加坡因为靠左行驶，右转本身就是横切对向的大弯，所以新加坡铁律是：【右转必须让对向左转】！千万别反过来记成左转让右转！',
    },
    btdReference: 'BTD Chapter: Right of Way When Turning',
    visualId: 'scenario-right-turn-giveway',
    difficulty: 2,
    tags: ['right-turn-yields-to-left-turn', 'right-of-way', 'cn-trap'],
  },
  {
    id: 'JRR-016',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'While stationary in a right-turn pocket waiting for a gap in oncoming traffic, how should your front wheels be positioned?',
      zh: '停在路口右转待转口袋（Right-turn pocket）等待对向车流空档时，你的前轮（方向盘）应当保持什么角度？',
    },
    options: [
      {
        en: 'Turned fully to the right ready to launch faster.',
        zh: '提前向右打死，以便一有空档就能更快冲出去。',
      },
      {
        en: 'Kept pointing straight ahead until you actually begin turning.',
        zh: '保持车轮笔直朝前（方向盘回正），直到真正起步转弯时再打方向。',
      },
      {
        en: 'Turned sharply to the left towards your own traffic queue.',
        zh: '大幅向左打死朝向本侧车道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Keep your front wheels straight while waiting to turn right! If you pre-turn your wheels right and a distracted driver hits you from behind, your car will be shoved straight into fast oncoming traffic.',
      zh: '等待右转时务必保持方向盘回正（前轮朝前）！如果提前向右打好方向，一旦被后车追尾顶撞，你的车会直接斜冲进对向高速直行车道引发二次重创！',
    },
    btdReference: 'BTD Chapter: Positioning to Turn Right',
    difficulty: 2,
    tags: ['right-turn-pocket', 'wheel-position', 'defensive-driving'],
  },
  {
    id: 'JRR-017',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At an unmarked crossroads, your car and an oncoming car directly opposite are BOTH turning right. How is this manoeuvre normally carried out safely?',
      zh: '在十字路口，你的车与正对面的来车“双方都准备右转”。在路口空间正常的情况下，两车通常应如何安全交会转弯？',
    },
    options: [
      {
        en: 'Loop all the way behind the rear bumper of the opposing car every time.',
        zh: '每次都大绕圈从对方车尾后方绕过去。',
      },
      {
        en: 'Stop permanently because two right-turning cars cancel each other out.',
        zh: '原地停死不动，因为双方右转无法同时进行。',
      },
      {
        en: 'Pass cleanly in front of each other (nearside-to-nearside / left-side to left-side) without crossing paths, while watching carefully for straight-going vehicles hidden behind the opposing car.',
        zh: '互不交叉地从彼此车头前方擦肩转过（左车侧对左车侧），同时严防对方车身后方藏着直行抢冲的车辆或电单车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Passing nearside-to-nearside (in front of each other) keeps paths separate, though you must always check past the opposing vehicle for fast straight-through traffic in its outer lanes.',
      zh: '对向双车同时右转时，通常采用车头前互不交叉方式（左侧对左侧）平顺各自右转，但务必警惕对方车后方左侧直行车道可能蹿出的高速直行车！',
    },
    btdReference: 'BTD Chapter: Opposing Vehicles Both Turning Right',
    difficulty: 2,
    tags: ['both-turning-right', 'crossroads'],
  },
  {
    id: 'JRR-018',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are waiting in the right-turn pocket at a green light, and a tall double-decker bus sits in the opposite right-turn pocket also waiting to turn right. What extreme hazard exists here?',
      zh: '你在绿灯右转待转区等候时，正对面的右转待转区也停着一辆高大的双层巴士等待右转。此时存在什么极高风险？',
    },
    options: [
      {
        en: 'The large bus blocks your view of fast oncoming cars and motorcycles travelling straight in the lanes to its left — never turn blindly across hidden lanes!',
        zh: '高大的巴士严重遮挡了其左侧直行车道高速驶来的轿车和电单车——绝不可在看不清被遮挡车道时盲目探头右转！',
      },
      {
        en: 'Double-decker buses are prohibited from turning right at traffic lights.',
        zh: '双层巴士在红绿灯路口禁止右转。',
      },
      {
        en: 'Traffic signals turn red immediately whenever two buses face each other.',
        zh: '两辆大车相对时红绿灯会立刻变红。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'An opposing large vehicle in the right-turn pocket creates a massive sightline shadow across two or three oncoming straight lanes. Wait until you have an unobstructed view (or until the green right-turn arrow lights up).',
      zh: '新加坡路口典型致命事故场景！对面待转的大巴会像屏风一样挡死它左侧两三条直行车道，盲目盲穿极易被直行快车拦腰撞击；若看不清，宁可等右转绿箭头亮起！',
    },
    btdReference: 'BTD Chapter: Turning Right — Obstructed Sightlines',
    visualId: 'scenario-right-turn-giveway',
    difficulty: 3,
    tags: ['right-turn', 'double-decker-bus', 'blind-spot'],
  },
  {
    id: 'JRR-019',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Singapore has progressively replaced discretionary right turns at most junctions with Red-Amber-Green (RAG) right-turn arrows. When the GREEN right-turn arrow illuminates, what does it signify?',
      zh: '新加坡绝大多数路口已普及红黄绿右转箭头信号（RAG）。当“绿色右转箭头”亮起时，意味着什么？',
    },
    options: [
      {
        en: 'Oncoming straight traffic still has a green light, so you must wait behind the stop line.',
        zh: '对向直行车仍是绿灯，你必须停在停止线后等候。',
      },
      {
        en: 'Protected right-turn phase: conflicting oncoming traffic is held by a red light, so you may proceed to turn right after checking the junction and pedestrian crossing are clear.',
        zh: '受保护右转相位：冲突的对向来车已被红灯拦停，在确认路口内无滞留车辆和过街行人后即可安全右转。',
      },
      {
        en: 'Every lane at the junction, including left-only lanes, must turn right.',
        zh: '路口所有车道（包括最左车道）都必须跟着右转。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'An illuminated green right-turn arrow indicates a protected phase where opposing straight traffic faces red. Still scan briefly for red-light runners or lingering pedestrians before turning.',
      zh: '绿色右转箭头亮起代表进入受保护的专用右转放行时段（对向直行已红灯），但起步时仍应扫视确认无抢黄灯滞留车及行人。',
    },
    btdReference: 'BTD Chapter: Traffic Light Signals — Green Arrows',
    difficulty: 1,
    tags: ['green-arrow', 'rag-arrows', 'right-turn'],
  },
  {
    id: 'JRR-020',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a junction fitted with Red-Amber-Green (RAG) right-turn arrows, the circular straight-ahead light is GREEN, while the right-turn arrow is steady RED. May you creep out and turn right if oncoming lanes are empty?',
      zh: '在装有独立红黄绿右转箭头灯（RAG）的路口，直行圆盘绿灯亮着，但“红色右转箭头”常亮。若此时对向完全没车，你可以探头右转吗？',
    },
    options: [
      {
        en: 'Yes, if no oncoming vehicle is within 200 metres.',
        zh: '可以，只要对向 200 米内没有来车即可右转。',
      },
      {
        en: 'Yes, after coming to a 3-second stop.',
        zh: '可以，只要先停满 3 秒钟就能转。',
      },
      {
        en: 'No — a steady RED right-turn arrow strictly prohibits turning right; you must wait behind the stop line until the green right-turn arrow lights up.',
        zh: '绝对不可以——红色右转箭头亮起代表严禁右转，即使对向空无一车也必须停在停止线后等绿箭头亮起！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'When a red right-turn arrow is displayed, turning right is strictly forbidden regardless of how empty oncoming lanes look. Crossing on a red arrow counts as beating a red light (12 demerit points).',
      zh: '红色右转箭头灯常亮时，严禁任何右转行为（哪怕对面一辆车都没有）！强行右转直接按闯红灯重罚（扣 12 分 + 罚款）。',
    },
    btdReference: 'BTD Chapter: Traffic Light Signals — Red Arrows',
    difficulty: 2,
    tags: ['red-arrow', 'right-turn', 'beating-red-light'],
  },
  {
    id: 'JRR-021',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are driving along a multi-lane ONE-WAY street and intend to turn RIGHT into a two-way cross street. How must you position your car before and after the turn?',
      zh: '你沿着一条多车道“单行道”（One-way street）行驶，准备在前方路口“右转”进入一条双向道路。转弯前与转弯后应如何选道？',
    },
    options: [
      {
        en: 'Approach in the extreme RIGHT lane of the one-way street, and turn into the LEFT side (your correct forward lane) of the two-way street.',
        zh: '提前并入单行道的最右侧车道接近路口，右转后驶入双向道路的“左侧”本方正向车道。',
      },
      {
        en: 'Approach in the leftmost lane of the one-way street and swing across all lanes.',
        zh: '留在单行道最左侧车道，到路口直接横跨所有车道右转。',
      },
      {
        en: 'Approach in the extreme right lane and enter the extreme right side of the two-way street.',
        zh: '从单行道最右侧车道转入双向道路的最右侧车道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'From a one-way street, position in the extreme right-hand lane to turn right, then take extra care to enter the LEFT-hand side of the receiving two-way street — not the opposing right side!',
      zh: '经典右舵空间转向考题！在单行道上右转需靠最右车道，但一旦转进“双向路”，必须立即切入新道路中心线左侧的正向车道，千万别顺手贴右开进逆行道！',
    },
    cnDriverTrap: {
      en: 'High-risk LHT trap after leaving a one-way street: turning right from the rightmost lane makes LHD drivers instinctively hug the right kerb of the new street — which is head-on oncoming traffic!',
      zh: '单行道转入双向道是换证新手极易逆行的重灾区！从最右道右转出来后，千万克制贴右路缘走的肌肉记忆，要对准新马路的左侧车道驶入！',
    },
    btdReference: 'BTD Chapter: Turning from One-Way Streets',
    difficulty: 2,
    tags: ['one-way-street', 'right-turn', 'lht-positioning', 'cn-trap'],
  },
  {
    id: 'JRR-022',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'A major junction has TWO side-by-side right-turning lanes guided by broken white curved markings through the intersection. What rule must you follow while turning?',
      zh: '某大型路口设有两条并排的右转专用道，路口地面画有弧形白色虚线引导。在右转全过程中你必须遵守什么规则？',
    },
    options: [
      {
        en: 'Start in the inner right lane and drift outward into the wider lane mid-turn for comfort.',
        zh: '从最内侧右转道起步，转弯中途顺势向外漂移切入旁边更宽的右转道。',
      },
      {
        en: 'Keep strictly within your own curved lane markings throughout the entire turn without cutting into the adjacent turning lane.',
        zh: '在整个转弯弧线过程中严格保持在自己对应的引导虚线车道内，绝不切入旁边的并排转弯车道。',
      },
      {
        en: 'Overtake the car beside you mid-intersection before the lanes straighten.',
        zh: '趁还没转完弯，在路口正中央加速超越并排转弯的车辆。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In dual turning lanes, swinging wide or cutting the corner crosses directly into the vehicle turning alongside you. Follow the curved guide lines strictly into your matching receiving lane.',
      zh: '双右转车道并排转弯时，切弯或外抛漂移都会直接刮撞隔壁同步转弯的车辆，必须顺着地面导流虚线对号入座，严禁弯中变道。',
    },
    btdReference: 'BTD Chapter: Dual Turning Lanes',
    difficulty: 2,
    tags: ['dual-right-turn', 'lane-discipline'],
  },
  {
    id: 'JRR-023',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'How should you position and steer your car when making a normal LEFT turn at a road junction?',
      zh: '在普通路口进行常规“左转”时，应当如何控制车辆位置与转向轨迹？',
    },
    options: [
      {
        en: 'Swing out wide into the right-hand oncoming lane first like a container truck.',
        zh: '像集装箱卡车一样先大幅向右借入对向车道再左转。',
      },
      {
        en: 'Mount the left corner kerb slightly to keep away from centre traffic.',
        zh: '左后轮稍微压上左侧转角路缘石以远离中心车流。',
      },
      {
        en: 'Approach well on the left (checking left mirror and blind spot for cyclists), and turn neatly close to the left kerb into the leftmost lane without swinging wide.',
        zh: '提前靠左进入左转位置（注意查左镜与左盲区防骑行者），贴近左侧路缘弧度利落地转入目标道路左侧车道，不要外抛过中线。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A passenger car turning left should keep neatly to the left after checking the left blind spot for cyclists/motorcyclists, turning cleanly into the left lane without swinging wide.',
      zh: '新加坡小轿车左转属于贴近路缘的“小转弯”，转弯前须查左后视镜与左肩盲区以防挤压骑行者，随后平顺贴左转入新路左道，切勿外抛越线。',
    },
    btdReference: 'BTD Chapter: Turning Left at Junctions',
    difficulty: 1,
    tags: ['left-turn', 'positioning', 'blind-spot'],
  },
  {
    id: 'JRR-024',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Your traffic light turns green and you begin turning left into a side road, where the pedestrian crossing across that side road simultaneously shows a GREEN man with pedestrians crossing. What must you do?',
      zh: '你的前方绿灯亮起，你开始左转驶入支路，而该支路斑马线上的行人绿人灯同时亮起且有行人正在过街。你必须怎么做？',
    },
    options: [
      {
        en: 'Stop cleanly before the pedestrian crossing and give complete priority to all pedestrians crossing on the green man.',
        zh: '稳妥停在人行横道前，将绝对优先通行权让给绿人灯下过街的所有行人。',
      },
      {
        en: 'Creep right up against the pedestrians’ knees to hurry them across.',
        zh: '把车头紧逼到行人腿边缓慢顶着走，催促他们快跑。',
      },
      {
        en: 'Weave behind the first pedestrian and ahead of the second pedestrian without stopping.',
        zh: '不停车，从第一个行人身后、第二个行人身前的空隙穿插过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Turning vehicles MUST always give way to pedestrians crossing the road they are turning into. Never intimidate or weave between pedestrians on a crossing.',
      zh: '转弯车辆进入横街时，必须无条件停让正在过马路的行人；严禁贴身逼迫或从行人队列缝隙穿插抢行。',
    },
    btdReference: 'BTD Chapter: Turning & Pedestrian Priority',
    difficulty: 1,
    tags: ['left-turn', 'pedestrian-priority'],
  },
  {
    id: 'JRR-025',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'After switching on your left signal to enter an unfamiliar street, you spot this circular red-bordered sign at the corner. What must you do?',
      zh: '打左转向灯准备拐入一条陌生街道时，你在路口转角看到了这个红圈斜杠标志。你必须怎么做？',
    },
    options: [
      {
        en: 'Complete the left turn quickly if no cars are coming.',
        zh: '只要没车过来，就快速完成左转。',
      },
      {
        en: 'Cancel your left signal immediately, do NOT turn left, and continue straight ahead (or follow legal lane markings) to find an alternative route.',
        zh: '立即关闭左转向灯，严禁左转，顺着合法车道继续直行去前方重新规划路线。',
      },
      {
        en: 'Stop in the junction and reverse 50 metres back.',
        zh: '停在路口内往后倒车 50 米。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The prohibitory “No Left Turn” sign makes turning left at that junction illegal at all times (unless a time plate specifies otherwise). Cancel your indicator and proceed along a permitted direction.',
      zh: '看到“禁止左转”禁令标志后，必须立刻取消左转向灯以免误导后车，放弃左转并顺合法方向继续前行绕路。',
    },
    btdReference: 'BTD Chapter: Prohibitory Signs at Junctions',
    visualId: 'sign-no-left-turn',
    difficulty: 1,
    tags: ['sign-no-left-turn', 'junction-rules'],
  },
  {
    id: 'JRR-026',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At the stop line of a junction, the white arrow painted on your lane points “Ahead Only”, but your GPS suddenly tells you to turn right here. What must you do?',
      zh: '到达路口停止线时，你所在车道地面画着“仅限直行”白色导向箭头，此时导航突然提示你在此路口右转。你必须怎么做？',
    },
    options: [
      {
        en: 'Wait at the stop line with your right indicator on until the adjacent right-turn lane lets you cut across.',
        zh: '停在直行道停止线处打右灯干等，直到隔壁右转道车辆让你横插过去。',
      },
      {
        en: 'Turn right directly from the straight-only lane as soon as the light turns green.',
        zh: '绿灯一亮就直接从直行车道强行右转。',
      },
      {
        en: 'Obey the mandatory painted lane arrow by proceeding straight ahead, then let your GPS recalculate a safe legal route ahead.',
        zh: '严格服从地面导向箭头继续直行通过路口，过了路口再让导航重新规划合法路线。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Directional arrows painted in approach lanes separated by continuous white lines are mandatory. Cutting across at the stop line obstructs straight traffic and causes collisions.',
      zh: '路口实线分道区内的地面导向箭头具有强制效力！走错车道绝不可在路口强行变道加塞或不按导向行驶，必须将错就错先直行出去再绕回。',
    },
    btdReference: 'BTD Chapter: Lane Markings at Junctions',
    difficulty: 1,
    tags: ['lane-arrows', 'gps-mistake'],
  },
  {
    id: 'JRR-027',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You stop at a standard traffic light junction (with NO slip road) showing a steady RED light and NO green arrow. Traffic from the right is completely empty. May you turn left on red?',
      zh: '你在一个没有独立左转辅道的普通红绿灯路口停下，当前红灯常亮且没有绿色左转箭头。此时右侧横向马路空无一车，你可以红灯左转吗？',
    },
    options: [
      {
        en: 'No — turning left on a red light in Singapore without a green arrow (or pre-signalised Give Way slip road) is STRICTLY ILLEGAL and counts as beating a red light!',
        zh: '绝对不可以——新加坡在没有绿箭头（或灯前让路辅道）的情况下红灯左转属于严重违法，直接按“闯红灯”重罚！',
      },
      {
        en: 'Yes — in left-hand traffic, left turns on red are automatically allowed everywhere just like right turns on red in China.',
        zh: '可以——既然靠左行驶，红灯左转就像国内红灯右转一样默认到处都允许。',
      },
      {
        en: 'Yes, provided you stop completely for 3 seconds before turning left.',
        zh: '可以，只要先在停止线完全停稳满 3 秒钟就能左转。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'CRITICAL RULE: Unlike China (where right-turn on circular red is generally allowed) or North America, Singapore strictly FORBIDS turning left on a red light! Doing so incurs 12 demerit points and a heavy fine.',
      zh: '全书第一号致命防坑题！中国内地圆盘红灯默认可以右转，但新加坡严禁红灯左转（早年的 LTOR 标志早已全面废除）！红灯亮且无绿箭头、无灯前辅道时左转 = 闯红灯（直接扣 12 分，转换驾照实习期再扣 1 分就吊销）！',
    },
    cnDriverTrap: {
      en: 'NUMBER ONE TRAP FOR CHINESE DRIVERS! Do NOT mirror China’s “红灯可以右转” into “红灯可以左转”! At a Singapore red light without a slip road or green arrow, FULL STOP and WAIT FOR GREEN!',
      zh: '中国老司机赴新头号扣分杀手！千万别把国内“红灯可右转”镜像推导出“新加坡红灯可左转”！只要走主灯口且没亮左转绿箭头，红灯必须老老实实停死等绿灯！',
    },
    btdReference: 'BTD Chapter: Traffic Signals — Red Light Rules',
    visualId: 'scenario-red-light-no-left-turn',
    difficulty: 1,
    tags: ['red-light-no-left-turn', 'beating-red-light', '12-points', 'cn-trap'],
  },
  {
    id: 'JRR-028',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'When the main circular traffic lights at an intersection are RED, under which two specific conditions is a left turn legally permitted in Singapore?',
      zh: '当路口主信号灯为红灯时，在新加坡唯有哪两种特定情形下才允许合法左转？',
    },
    options: [
      {
        en: 'Between midnight and 6:00 AM, or during heavy rain.',
        zh: '午夜 12 点至凌晨 6 点之间，或者下暴雨时。',
      },
      {
        en: 'Only when an illuminated GREEN left-turn arrow is shown, OR when turning via a dedicated channelised slip road (filter lane) before the lights governed by a Give Way sign.',
        zh: '仅当：①左转绿色箭头灯亮起时；或 ②提前驶入设在红绿灯之前、受“让路”（Give Way）标志管制的专用左转辅道（Slip Road）并让行安全后。',
      },
      {
        en: 'Whenever you hold a Class 3 Qualified Driving Licence and flash hazard lights.',
        zh: '只要持有 3 级正式驾照并打开双闪警示灯即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Left turns while main lights are red are legal ONLY via (1) an active green left-turn arrow, or (2) an unsignalised channelised slip lane branching off before the traffic lights under Give Way rules.',
      zh: '新加坡主灯红灯时能左转的唯一合法途径只有两个：①绿左箭头亮起；②路口左角设有三角导流岛隔开的独立左转辅道（Slip road / Filter lane，通常配倒三角让路牌与斑马线）。',
    },
    btdReference: 'BTD Chapter: Slip Roads & Green Turn Arrows',
    visualId: 'scenario-slip-road-filter-left',
    difficulty: 2,
    tags: ['slip-road', 'green-arrow', 'red-light-no-left-turn'],
  },
  {
    id: 'JRR-029',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You enter a dedicated left-turn slip road (filter lane) separated from the main traffic lights by a triangular traffic island and marked with dashed white Give Way lines. How must you proceed?',
      zh: '你驶入由三角安全岛与主红绿灯隔开、出口画有白色虚线让路标线的左转专用辅道（Slip Road）。你应当如何通行？',
    },
    options: [
      {
        en: 'Accelerate without slowing down because slip roads always have priority over main-road lanes.',
        zh: '无需减速直接加速冲入主路，因为辅道汇入享有优先权。',
      },
      {
        en: 'Wait inside the slip road until the main junction’s straight-ahead light turns green.',
        zh: '即使没有辅道红绿灯且主路无车，也必须停在辅道里等主路口直行绿灯亮起再走。',
      },
      {
        en: 'Slow down, watch for pedestrians crossing the slip lane, give way at the dashed line to traffic approaching from your right on the main road, and merge smoothly when clear.',
        zh: '提前减速，先礼让横过辅道的行人，再在虚线让路线前礼让主路右侧驶来的车辆，确认安全空档后平顺汇入。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'An unsignalised filter/slip lane bypasses the main traffic signal, governed instead by pedestrian crossing priority first and the Give Way line yielding to main-road traffic from your right.',
      zh: '无信号灯的左转辅道不受主路口红绿灯控制，但必须守住两道关：先进口看斑马线让行人，后出口在双虚线/倒三角牌前看右侧让主路来车，安全后汇入。',
    },
    btdReference: 'BTD Chapter: Filter Lanes / Slip Roads',
    visualId: 'scenario-slip-road-filter-left',
    difficulty: 2,
    tags: ['slip-road', 'filter-lane', 'give-way'],
  },
  {
    id: 'JRR-030',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Many left-turn slip roads in Singapore feature a Zebra Crossing (with flashing yellow Belisha beacons) mid-way along the slip lane BEFORE the Give Way line. If a pedestrian is waiting at the kerb to cross, what must you do?',
      zh: '新加坡许多左转辅道（Slip Road）中段、在汇入让路线之前设有一条带黄闪灯柱的斑马线。若看到行人站在路缘准备过斑马线，你必须怎么做？',
    },
    options: [
      {
        en: 'Stop BEFORE the zebra crossing stop line to let the pedestrian cross safely first, then move forward to the Give Way line to check main-road traffic from your right.',
        zh: '先在斑马线停止线前稳稳停下礼让行人过完马路，随后再缓慢前移至辅道尽头的让路线观察右侧主路车流。',
      },
      {
        en: 'Look only to your right for main-road gaps and roll straight over the zebra crossing.',
        zh: '脖子一直扭向右边盯主路空档，脚下不停直接碾过斑马线。',
      },
      {
        en: 'Wave the pedestrian back because cars in slip lanes cannot stop safely.',
        zh: '挥手让行人退回去，因为辅道内的汽车不能停车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A classic slip-road collision happens when drivers turn their heads right looking at main-road traffic before clearing the zebra crossing ahead! Always check forward for pedestrians FIRST, then check right at the Give Way line.',
      zh: '左转辅道最高频事故点！很多司机一进辅道就扭头往右看主路车流，没看见正前方斑马线上的行人。务必先看正前方礼让斑马线行人，过完斑马线再到让路线看右汇入！',
    },
    btdReference: 'BTD Chapter: Slip Roads & Zebra Crossings',
    visualId: 'scenario-slip-road-filter-left',
    difficulty: 2,
    tags: ['slip-road', 'zebra-crossing', 'pedestrian-safety'],
  },
  {
    id: 'JRR-031',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are second in queue in a left-turn slip road behind another car. As the car ahead moves towards the Give Way line, why must you NOT stare continuously over your right shoulder while rolling forward?',
      zh: '你在左转辅道内排在第二辆车的位置。当前车向让路线前移时，为什么切忌一边往前溜车一边长时间扭头往右肩后方看？',
    },
    options: [
      {
        en: 'Turning your neck activates the seatbelt pretensioner lock.',
        zh: '扭头会触发安全带预紧锁死装置。',
      },
      {
        en: 'The car immediately ahead of you may brake suddenly at the Give Way line (for a late motorcycle or pedestrian), causing you to rear-end it while looking right!',
        zh: '正前方的第一辆车随时可能因突发来车或行人在让路线急刹停住，你若一直扭头看右溜车会直接追尾前车！',
      },
      {
        en: 'Traffic Police forbid checking mirrors until your front tyres touch the dashed line.',
        zh: '交警禁止在轮胎压到虚线前观察右侧。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'One of the most common minor-collision traps in Singapore: wait until the vehicle ahead has fully merged and cleared the Give Way line BEFORE moving up and looking right for your own gap.',
      zh: '新加坡追尾事故第一高发场景！前车看似要走却突然在让路线一脚急刹，后车司机正扭头看右边找空档直接撞上去。务必确认前车彻底驶离后再上前看右找空档！',
    },
    btdReference: 'BTD Chapter: Defensive Driving at Slip Roads',
    visualId: 'scenario-slip-road-filter-left',
    difficulty: 2,
    tags: ['slip-road', 'rear-end-hazard', 'defensive-driving'],
  },
  {
    id: 'JRR-032',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You intend to go STRAIGHT ahead across a junction painted with criss-cross yellow lines (Yellow Box Junction). Your traffic light is GREEN, but stationary cars beyond the box leave no space for your car on the far side. What must you do?',
      zh: '你准备“直行”通过画有黄色网格线（Yellow Box 黄格路口）的交叉口。当前绿灯亮着，但黄格前方的出口车道已排满停滞车辆，不够容纳你的车身。你必须怎么做？',
    },
    options: [
      {
        en: 'Drive halfway into the yellow box while the light is green so cross-traffic cannot move later.',
        zh: '趁着绿灯先把车开进黄格中央占住位置。',
      },
      {
        en: 'Sound your horn continuously to push the queue ahead forward.',
        zh: '按住喇叭催促前方拥堵车队往前挤。',
      },
      {
        en: 'Wait behind the stop line BEFORE the yellow box until there is enough clear space on the far side for your entire vehicle to clear the box without stopping.',
        zh: '即使绿灯亮着，也必须停在进入黄格前的停止线后耐心等待，直到黄格对岸腾出足够容纳整车的空间、能不停车一次通过时再驶入！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'When going straight (or turning left), you must NEVER enter a Yellow Box Junction unless your exit road is completely clear — even on a green light! Stopping inside obstructs cross-traffic and incurs a $100 composition fine.',
      zh: '直行（或左转）遇到黄格路口，哪怕自己方向是大绿灯，只要出口堵死不能确保整车一次性驶出黄格，就绝对禁止驶入！违规停在黄格内会被罚款（轻型车 $100）。',
    },
    btdReference: 'BTD Chapter: Yellow Box Junctions',
    visualId: 'marking-yellow-box-junction',
    difficulty: 1,
    tags: ['yellow-box', 'straight-ahead', 'queue'],
  },
  {
    id: 'JRR-033',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Under Singapore law, what is the ONLY legal exception allowing a driver to enter and wait stationary inside a Yellow Box Junction?',
      zh: '根据新加坡交通法规，允许驾驶员驶入黄色网格线（Yellow Box）并在格内短暂停车等候的“唯一合法例外”是什么？',
    },
    options: [
      {
        en: 'When turning RIGHT, your exit road on the right is clear, and you are prevented from completing the turn ONLY by oncoming traffic or other vehicles waiting to turn right.',
        zh: '当你准备“右转”，右侧目标出口道路畅通无阻，仅因需要礼让对向直行来车或排在前面的其他右转待转车而暂时停在黄格内等候时。',
      },
      {
        en: 'When turning LEFT into a congested shopping mall entrance.',
        zh: '准备左转排队进入拥堵的商场车库入口时。',
      },
      {
        en: 'When going straight on an amber light to avoid braking.',
        zh: '直行遇黄灯不想踩刹车而停在格内时。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Singapore’s Yellow Box rule specifically permits entering and waiting inside the box when turning RIGHT, provided the exit lane you are turning into IS clear and only oncoming traffic (or right-turning cars ahead) holds you up.',
      zh: '新加坡黄格核心必考例外！与国内“网状线内任何情况禁止停车”不同，新加坡若你是【右转】且右侧出口畅通，仅因礼让对向来车或前车同样在等右转，可以合法停在黄格内待转！',
    },
    cnDriverTrap: {
      en: 'Major difference from China! In China’s 科目一, stopping on yellow mesh lines (网状线) is 100% forbidden in ALL directions. In Singapore, waiting in a Yellow Box to turn RIGHT (when your right exit is clear) IS LEGAL!',
      zh: '中新重大规则差异！国内科一规定黄色网状线内“任何情况绝对禁止停车”；新加坡黄格则有专属【右转待转豁免】：只要右边出口没堵，右转车可以合法进黄格停等对向车过完！',
    },
    btdReference: 'BTD Chapter: Yellow Box Junction — Right-Turn Exception',
    visualId: 'scenario-yellow-box-right-turn',
    difficulty: 2,
    tags: ['yellow-box', 'right-turn-exception', 'cn-trap'],
  },
  {
    id: 'JRR-034',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You want to turn RIGHT at a Yellow Box Junction on a green light, but you see that the side road to your right is ALREADY jammed bumper-to-bumper all the way back to the box edge. May you enter the yellow box to wait?',
      zh: '你在绿灯时准备在黄格路口“右转”，但一眼看到右侧目标支路已经彻底堵死、车尾一直排到了黄格边缘。此时你可以驶入黄格内等候吗？',
    },
    options: [
      {
        en: 'Yes, because right-turning vehicles are exempt from all Yellow Box rules under every circumstance.',
        zh: '可以，因为右转车辆在任何情况下都不受黄格规则限制。',
      },
      {
        en: 'No — because your right-hand exit road itself is blocked! The right-turn exception applies ONLY when your exit road is clear and only oncoming traffic delays you.',
        zh: '不可以——因为你右侧的目标出口本身已经堵死！右转豁免仅适用于“右侧出口畅通、仅被对向车流阻挡”的情形。',
      },
      {
        en: 'Yes, as long as only half of your car sits inside the yellow box.',
        zh: '可以，只要只有半截车身停在黄格里就不算违规。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Read carefully in BTT! Even when turning right, you MUST NOT enter a Yellow Box if your exit lane on the right is already blocked by stationary traffic — otherwise you will remain stranded blocking cross-traffic when lights change!',
      zh: '高阶审题陷阱！右转豁免的前提条件是“右侧出口畅通”。如果右边那条路本身已经堵到路口塞不进去了，你就算变红灯也出不去，此时严禁驶入黄格！',
    },
    btdReference: 'BTD Chapter: Yellow Box Junction — Blocked Exit',
    visualId: 'scenario-yellow-box-right-turn',
    difficulty: 3,
    tags: ['yellow-box', 'blocked-exit', 'exam-trap'],
  },
  {
    id: 'JRR-035',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You intend to turn LEFT at a Yellow Box Junction, and traffic in that left-hand road has backed up to the junction edge so you cannot clear the box. May you wait inside the yellow box while turning left?',
      zh: '你准备在黄格路口“左转”，但左侧目标道路车流已回溢堵到路口边缘，导致你无法一次驶出黄格。左转时可以进黄格内停车等待吗？',
    },
    options: [
      {
        en: 'Yes, any turning vehicle (left or right) can wait inside a Yellow Box.',
        zh: '可以，无论左转还是右转车辆都可以在黄格内停车等候。',
      },
      {
        en: 'Yes, if you keep your left turn signal flashing.',
        zh: '可以，只要一直闪着左转向灯即可。',
      },
      {
        en: 'No — the Yellow Box waiting exception applies ONLY to right-turning vehicles (when their exit is clear), never to left-turning or straight-going vehicles.',
        zh: '不可以——黄格待转豁免仅限于“出口畅通时的右转车辆”，左转车辆或直行车辆一旦出口受阻均严禁驶入黄格！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Left-turning vehicles do not wait for oncoming traffic, so there is NO exception allowing a left-turning car to enter and stop inside a Yellow Box Junction.',
      zh: '新加坡左转不涉及礼让对向来车，因此黄格豁免绝不适用于左转！左转出口若堵车，必须老实停在停止线后等前面腾出空位。',
    },
    btdReference: 'BTD Chapter: Yellow Box Junctions',
    visualId: 'marking-yellow-box-junction',
    difficulty: 2,
    tags: ['yellow-box', 'left-turn'],
  },
  {
    id: 'JRR-036',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'While queuing in slow traffic past a fire station or ambulance bay with a Yellow Box or “KEEP CLEAR” road marking across its driveway, where must you stop?',
      zh: '在缓行车流中排队经过消防局或救护车出车口（地面画有黄格或“KEEP CLEAR”保持畅通标线）时，你应当停在哪里？',
    },
    options: [
      {
        en: 'Before the marking so the entire emergency exit remains completely unobstructed at all times.',
        zh: '停在标线区域之前，确保整个紧急出车通道在任何时刻都完全畅通无阻。',
      },
      {
        en: 'Directly on the marking as long as the fire station doors are currently closed.',
        zh: '只要看到消防局大门暂时关着，就可以直接停在标线上排队。',
      },
      {
        en: 'On the marking, provided you leave your engine running.',
        zh: '只要不熄火，就可以停在标线上。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Emergency station doors open without prior notice during urgent dispatches; blocking a fire station or hospital ambulance Yellow Box / Keep Clear zone delays life-saving response and is strictly prohibited.',
      zh: '消防车与救护车随时可能警铃一响立即出动，任何排队车流都严禁停压在紧急出车口的黄格或“KEEP CLEAR”禁停区上！',
    },
    btdReference: 'BTD Chapter: Yellow Box & Keep Clear Markings',
    visualId: 'marking-yellow-box-junction',
    difficulty: 1,
    tags: ['keep-clear', 'emergency-exit', 'yellow-box'],
  },
  {
    id: 'JRR-037',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Traffic just beyond a signalised pedestrian crossing is creeping forward slowly. Although your light is green, stopping behind the car ahead would leave your rear half straddling the pedestrian crossing. What should you do?',
      zh: '信号灯人行横道前方的车流正在缓慢蠕动。虽然此时是绿灯，但跟上去停车会让你的后半截车身刚好横压在人行横道斑马线上。你应该怎么做？',
    },
    options: [
      {
        en: 'Move forward onto the crossing anyway so cars behind cannot honk at you.',
        zh: '直接开上去压住人行横道，免得后车按喇叭催你。',
      },
      {
        en: 'Wait behind the stop line until there is full space beyond the crossing for your whole car, so you never block pedestrians when lights change.',
        zh: '停在停止线后方等待，直到人行横道对岸空出足以容纳整辆车的位置再通过，绝不堵死过街通道。',
      },
      {
        en: 'Mount the left footpath to squeeze beside the car ahead.',
        zh: '开上左侧人行道挤到前车旁边去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never enter a pedestrian crossing in congested traffic unless you can clear the entire crossing without stopping on it; stranding your car across the crossing forces pedestrians into live traffic when lights change.',
      zh: '拥堵跟车经过人行横道时，必须确认对岸有整车容身空间才可越过停止线；若把车横停在人行横道上，红灯亮起时会迫使老人和孩童在车缝间绕行，既违法又危险。',
    },
    btdReference: 'BTD Chapter: Pedestrian Crossings in Congestion',
    difficulty: 1,
    tags: ['pedestrian-crossing', 'congestion', 'blocking-crossing'],
  },
  {
    id: 'JRR-038',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Some busy left-turn slip roads in Singapore are fitted with their OWN dedicated red-amber-green traffic signal pole right at the slip lane (“signalised slip road”). When that slip-lane signal shows steady RED, what must you do?',
      zh: '新加坡部分繁忙路口的左转辅道（Slip Road）本身装有独立的红黄绿信号灯柱（受控辅道）。当该辅道信号灯显示红灯常亮时，你必须怎么做？',
    },
    options: [
      {
        en: 'Treat it as a Give Way slip road and merge if no cars are coming from the right.',
        zh: '仍按普通让路辅道处理，只要右边没车就直接汇入。',
      },
      {
        en: 'Stop briefly and crawl through at 10 km/h if no pedestrians are crossing.',
        zh: '点刹一下，只要没行人就以 10 km/h 慢速溜过去。',
      },
      {
        en: 'Come to a complete stop behind the slip-lane stop line and wait until the slip-lane signal turns GREEN.',
        zh: '必须在辅道停止线后完全停稳等待，直到该辅道专属绿灯亮起后才可通行！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Carefully distinguish unsignalised Give-Way slip lanes from signalised slip lanes! Where a slip lane has its own red traffic light and solid white stop line, red means an absolute STOP until green.',
      zh: '实战高频细节！新加坡近年把许多高危左转辅道改成了带独立红绿灯和实线停止线的“受控辅道”。只要辅道上有红灯亮着，就绝不是让路通行，而是红灯必停！',
    },
    btdReference: 'BTD Chapter: Signalised vs Unsignalised Slip Roads',
    difficulty: 2,
    tags: ['signalised-slip-road', 'red-light'],
  },
  {
    id: 'JRR-039',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'When you see this triangular warning sign ahead, in which direction does traffic circulate around the roundabout in Singapore?',
      zh: '看到前方出现这个三角形“交通圈（环岛）”警告标志时，新加坡环岛内的车流是按什么方向环绕行驶的？',
    },
    options: [
      {
        en: 'Clockwise — vehicles enter by turning left around the central island.',
        zh: '顺时针方向（Clockwise）——车辆进入环岛时向左转绕中央岛行驶。',
      },
      {
        en: 'Counter-clockwise — vehicles enter by turning right around the central island.',
        zh: '逆时针方向（Counter-clockwise）——车辆进入环岛时向右转绕行。',
      },
      {
        en: 'Either clockwise or counter-clockwise depending on whichever exit is shorter.',
        zh: '顺时针或逆时针皆可，看走哪边离出口更近。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore’s left-hand traffic system, all roundabouts circulate CLOCKWISE! Notice even the three arrows inside the official warning sign point clockwise.',
      zh: '新加坡实行靠左通行，所有交通圈（环岛）一律按顺时针方向（向左拐进环岛）环绕行驶！连标志牌里的三个箭头也是顺时针旋转的。',
    },
    cnDriverTrap: {
      en: 'Total mirror image of China! Mainland China roundabouts spin COUNTER-CLOCKWISE (enter right); Singapore roundabouts spin CLOCKWISE (enter left)! Turning right into a SG roundabout means driving head-on against every car!',
      zh: '与国内环岛180度相反！国内环岛是向右拐逆时针转；新加坡交通圈是向左拐顺时针转！一旦进岛习惯性往右打轮就是正面逆行！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Clockwise Flow',
    visualId: 'sign-roundabout-ahead',
    difficulty: 1,
    tags: ['roundabout', 'clockwise', 'sign-roundabout-ahead', 'cn-trap'],
  },
  {
    id: 'JRR-040',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'As you approach the dashed Give Way line at the entrance to a roundabout, which vehicles must you give way to?',
      zh: '当你接近交通圈（环岛）入口处的白色虚线让路线时，必须向哪些车辆让路？',
    },
    options: [
      {
        en: 'Vehicles waiting to enter at the next road on your left.',
        zh: '在左侧下一个路口等待进岛的车辆。',
      },
      {
        en: 'Traffic approaching from your RIGHT (vehicles already circulating clockwise inside the roundabout or entering from your right).',
        zh: '从你“右侧”驶来的车辆（即已在环岛内顺时针环行或正从右侧驶近的车辆）。',
      },
      {
        en: 'Nobody — entering vehicles have priority over vehicles already inside the roundabout.',
        zh: '无需让任何人——进岛车辆优先于岛内车辆。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Because roundabout traffic circulates clockwise from right to left across your bow, you must ALWAYS look right and give way to all traffic approaching from your RIGHT.',
      zh: '因为新加坡交通圈顺时针旋转，环岛内的车流都是从你的“右手边”向左手边驶过，所以进环岛的铁律是：看右、让右（礼让岛内右侧来车）！',
    },
    cnDriverTrap: {
      en: 'In China’s counter-clockwise roundabouts, circulating cars come from your LEFT. In Singapore’s clockwise roundabouts, circulating cars come from your RIGHT — always look RIGHT before entering!',
      zh: '国内进环岛是看左边岛内来车；新加坡进交通圈因为是顺时针，岛内车全部从【右边】杀过来，进岛前必须盯紧右侧！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Right of Way',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 1,
    tags: ['roundabout', 'give-way-right', 'cn-trap'],
  },
  {
    id: 'JRR-041',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are approaching a standard two-lane roundabout and intend to turn LEFT (taking the first exit at 9 o’clock). Which lane and signal must you use?',
      zh: '你接近一个标准双车道交通圈（环岛），打算“左转”（从 9 点钟方向的第 1 个出口驶出）。应当选用哪条车道并如何打转向灯？',
    },
    options: [
      {
        en: 'Approach in the right-hand lane with no signal, then signal left at the exit.',
        zh: '走右侧车道不打灯进入，到出口再打左灯。',
      },
      {
        en: 'Approach in the left-hand lane, signal right on entry, then signal left to exit.',
        zh: '走左侧车道，进岛前打右灯，出岛时改打左灯。',
      },
      {
        en: 'Approach in the LEFT-hand lane, switch on your LEFT signal before entering, and keep in the left lane all the way out of the first exit.',
        zh: '提前走“左侧车道”，进环岛前就打开“左转向灯”，并全程贴外侧左道从第 1 个出口驶出。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'To take the first exit (turn left) at a roundabout: approach in the left lane, signal left on approach, yield to traffic from the right, and keep left into the first exit.',
      zh: '交通圈第1出口（左转）标准流程：走左道 → 进岛前打左灯 → 看右让行 → 保持外圈左道直接从第1出口驶离。',
    },
    btdReference: 'BTD Chapter: Roundabouts — Turning Left (First Exit)',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 1,
    tags: ['roundabout', 'first-exit', 'signals'],
  },
  {
    id: 'JRR-042',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Approaching a normal two-lane roundabout (without special lane arrows), you intend to go STRAIGHT AHEAD (2nd exit at 12 o’clock). What is the correct lane and signalling procedure?',
      zh: '接近无特殊地面导向箭头的标准双车道交通圈，你打算“直行”（从 12 点钟方向的第 2 个出口驶出）。正确的车道与打灯规则是什么？',
    },
    options: [
      {
        en: 'Approach normally in the left-hand lane WITHOUT signalling on entry, keep in your lane around the roundabout, and signal LEFT just after passing the first exit.',
        zh: '通常走左侧车道且“进岛前不打转向灯”，保持本车道绕行，在刚越过第 1 个出口后立即打开“左转向灯”准备从第 2 出口驶离。',
      },
      {
        en: 'Signal left 50 metres before entering the roundabout so everyone knows you will exit eventually.',
        zh: '在进环岛前 50 米就提前打左转向灯，告诉大家你最终会出环岛。',
      },
      {
        en: 'Signal right on approach, stay in the inner lane, and exit without signalling.',
        zh: '进岛前打右灯走内圈，出岛时不打任何转向灯。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When going straight ahead at a roundabout, do NOT signal on approach. Keep in the left lane (unless blocked/marked otherwise), and switch on your LEFT signal immediately after passing the exit BEFORE yours (the 1st exit).',
      zh: 'BTT 高频必考细节！交通圈直行（第2出口）：进岛不打灯，过了第1出口立刻打左灯出岛！（与国内“进岛不打灯、出岛打右灯”方向相反，新加坡顺时针出岛永远是往左拐出去，所以出岛永远打【左灯】！）',
    },
    cnDriverTrap: {
      en: 'Remember: exiting ANY roundabout in Singapore is a LEFTward turn off the circle — so exiting ALWAYS uses the LEFT indicator (never the right indicator like in China)!',
      zh: '超级易错点！国内出环岛打“右转向灯”；新加坡环岛顺时针转，每一个出口都是在左手边切出去，所以新加坡出交通圈一律打左转向灯！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Going Ahead (Second Exit)',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 2,
    tags: ['roundabout', 'second-exit', 'signals', 'cn-trap'],
  },
  {
    id: 'JRR-043',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Why is switching on your LEFT turn signal BEFORE entering a roundabout dangerous if you actually intend to go straight ahead (2nd exit)?',
      zh: '如果你在交通圈准备直行（走第 2 出口），为什么在“进入交通圈之前”就提前打开左转向灯非常危险？',
    },
    options: [
      {
        en: 'It drains power from your power-steering pump while turning.',
        zh: '转弯时打灯会消耗转向助力泵的动力。',
      },
      {
        en: 'Drivers waiting to enter at the first exit will believe you are turning left off at the first exit and pull straight out into your path!',
        zh: '在第 1 出口处等待进岛的司机会误以为你要在第 1 出口左转驶离，从而直接起步冲出来与继续直行的你相撞！',
      },
      {
        en: 'Left signals automatically cancel when steering clockwise.',
        zh: '顺时针打方向会让左转向灯立刻熄灭。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Signalling left on approach tells traffic at the 9 o’clock arm that you are leaving at the 1st exit. If you carry on straight towards the 12 o’clock exit, they may pull out right into your side.',
      zh: '进岛前打左灯明确表示“我要在第1个出口下”。如果你实际要继续往前去第2出口，在第1出口等车的司机会被你误导而直接驶入环岛撞上你！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Misleading Signals',
    difficulty: 2,
    tags: ['roundabout', 'misleading-signal'],
  },
  {
    id: 'JRR-044',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You approach a two-lane roundabout intending to turn RIGHT (taking the 3rd exit at 3 o’clock). What is the correct lane and signalling sequence from start to finish?',
      zh: '你接近双车道交通圈准备“右转”（走 3 点钟方向的第 3 个出口）。从接近到驶离的完整标准选道与打灯流程是什么？',
    },
    options: [
      {
        en: 'Approach in the left lane signalling right, then stay in the outer lane all the way around.',
        zh: '走左道打右灯，全程沿最外侧左道绕大半圈。',
      },
      {
        en: 'Approach in the right lane with hazard lights on until exiting.',
        zh: '走右道全程打开双闪警示灯直到驶出。',
      },
      {
        en: 'Approach in the RIGHT-hand lane signalling RIGHT, circulate clockwise in the inner/right lane, then signal LEFT just after passing the 2nd exit (checking your left blind spot) to leave.',
        zh: '提前并入“右侧车道”并打“右转向灯”接近，进入内侧（右侧）环道顺时针绕行，刚越过第 2 出口后改打“左转向灯”、查左盲区安全驶出第 3 出口。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'For a right turn (3rd exit): right lane + right signal on approach -> yield to traffic from right -> keep to inner lane -> after passing 2nd exit, signal LEFT + check left mirror/blind spot -> exit safely.',
      zh: '交通圈右转（第3出口）口诀：右道打右灯进内圈 → 过了前一个出口（第2口）改打左灯查左盲区出岛！全程逻辑丝滑严密，考前必背！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Turning Right (Third Exit)',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 2,
    tags: ['roundabout', 'third-exit', 'right-turn', 'signals'],
  },
  {
    id: 'JRR-045',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'May you use a roundabout to make a full 360-degree U-turn back along the road you came from, and if so, how?',
      zh: '可以利用交通圈（环岛）完成 360 度掉头回到原路对向车道吗？如果可以，应当怎样操作？',
    },
    options: [
      {
        en: 'Yes — follow the exact same rule as turning right: approach in the right lane signalling right, stay in the inner lane clockwise, and signal left after passing the exit just before yours.',
        zh: '可以——操作与环岛右转完全一致：走右道打右灯进内圈顺时针绕行，在越过目标出口的前一个出口后改打左灯、查左盲区驶出。',
      },
      {
        en: 'No — full U-turns at roundabouts are illegal unless a U-turn sign is posted.',
        zh: '不可以——除非挂有允许掉头牌，否则禁止利用环岛掉头。',
      },
      {
        en: 'Yes — turn sharply right directly across the mouth of the roundabout entrance.',
        zh: '可以——直接在进岛口逆向往右一盘子掉过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Roundabouts are one of the safest and completely legal places to turn around in Singapore (where junction U-turns are prohibited by default)! Use the right lane + right signal, loop clockwise in the inner lane, then signal left before your exit.',
      zh: '实用满分技巧！新加坡普通红绿灯路口默认禁止掉头，而利用交通圈顺时针绕一圈掉头则是完全合法且极安全的做法！按右转进内圈、出岛前改左灯查左盲区即可。',
    },
    btdReference: 'BTD Chapter: Roundabouts — Making a U-Turn',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 2,
    tags: ['roundabout', 'u-turn-at-roundabout'],
  },
  {
    id: 'JRR-046',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'While circulating in the inner (right) lane of a roundabout and signalling left to exit, what specific hazard MUST you check your left mirror and left blind spot for?',
      zh: '当你在交通圈内侧（右侧）车道环行，打左灯准备切出出口时，必须重点查看左后视镜与左肩盲区提防什么危险？',
    },
    options: [
      {
        en: 'Oncoming vehicles driving counter-clockwise in the central island grass.',
        zh: '在中央岛草坪上逆时针行驶的车辆。',
      },
      {
        en: 'Vehicles, motorcycles, or cyclists in the outer (left) lane that are continuing clockwise around the roundabout across your exit path.',
        zh: '正在外侧（左侧）车道继续顺时针绕岛前行、正好位于你左后侧切出路线上的轿车、电单车或脚踏车！',
      },
      {
        en: 'Overhead ERP gantries lowering barriers.',
        zh: '头顶 ERP 龙门架放下栏杆。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Exiting from the inner lane crosses the outer circulating lane. A motorcyclist, cyclist, or driver who entered in the outer lane may be right beside your passenger door continuing around!',
      zh: '从内圈切出交通圈时必须横跨外圈车道，此时左后方盲区极可能有外圈车辆、电单车或脚踏车正继续绕岛行驶，不查左盲区直接切出极易把旁车撞翻！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Exiting Safely',
    visualId: 'scenario-roundabout-clockwise',
    difficulty: 2,
    tags: ['roundabout', 'left-blind-spot', 'exiting'],
  },
  {
    id: 'JRR-047',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You are in the inner lane of a busy roundabout about to take your exit, but a car alongside your left rear quarter prevents you from moving across safely in time. What should you do?',
      zh: '你在繁忙交通圈的内圈即将到达目标出口，但左后侧外圈正好并排有一辆车，使你来不及安全向左切出。此时最正确的做法是什么？',
    },
    options: [
      {
        en: 'Stop dead inside the inner lane of the roundabout with your left indicator on until the outer lane clears.',
        zh: '打着左灯直接在环岛内圈一脚急刹停死，等外圈车走光了再横切出去。',
      },
      {
        en: 'Force your nose across in front of the outer-lane car while sounding your horn.',
        zh: '按喇叭强行别到外圈车车头前面硬挤出去。',
      },
      {
        en: 'Do NOT stop or cut across dangerously — stay calmly in the inner lane, make one more clockwise loop around the central island, and exit safely on the next lap.',
        zh: '切勿急停或强行别车——冷静保持在内圈顺时针再多绕环岛一圈，提前重新找好安全空档从容驶出！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Never stop inside a flowing roundabout or force across an occupied outer lane. Simply circle the central island once more clockwise and set up cleanly for your exit.',
      zh: '在环岛内急刹停车极易被后车追尾，强行别车则会撞上外圈车；遇到出不去时，最安全优雅的处理就是顺时针多兜一圈再来！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Missed Exit',
    difficulty: 2,
    tags: ['roundabout', 'missed-exit', 'defensive-driving'],
  },
  {
    id: 'JRR-048',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'How should you drive through a painted mini-roundabout in a residential estate?',
      zh: '在住宅区遇到地面漆画白色圆盘的迷你交通圈（Mini-roundabout）时，应当如何通行？',
    },
    options: [
      {
        en: 'Slow down, give way to traffic from your right, and steer clockwise around the central white circle (avoiding driving over the central disc in a normal car).',
        zh: '减速慢行，礼让右侧来车，并顺时针绕过中央白色圆盘（普通小轿车应避免直接碾压中心圆盘直穿）。',
      },
      {
        en: 'Drive straight over the middle of the white circle at 50 km/h because there is no raised kerb.',
        zh: '因为没有凸起花坛，直接以 50 km/h 从白色圆心正上方碾压直冲过去。',
      },
      {
        en: 'Give way to vehicles on your left because mini-roundabouts reverse normal priority.',
        zh: '礼让左侧来车，因为迷你环岛优先权相反。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Mini-roundabouts follow the exact same clockwise circulation and give-way-to-right rules as full roundabouts! Notice also that with less space, you have less time to signal left when exiting.',
      zh: '迷你交通圈与大交通圈路权完全一致：顺时针绕行中央白圆盘 + 让右侧来车！除大型加长车转不过弯外，普通轿车不得贪图省事直接碾压中心圆盘截弯取直。',
    },
    btdReference: 'BTD Chapter: Mini-Roundabouts',
    difficulty: 2,
    tags: ['mini-roundabout', 'give-way-right'],
  },
  {
    id: 'JRR-049',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Which of the following actions is STRICTLY PROHIBITED inside a roundabout?',
      zh: '在交通圈（环岛）内部，下列哪项行为被严格禁止？',
    },
    options: [
      {
        en: 'Signalling left after passing the exit prior to yours.',
        zh: '在越过目标出口的前一个出口后打左转向灯。',
      },
      {
        en: 'Parking, waiting, or reversing inside the roundabout.',
        zh: '在交通圈环道内停车上下客、等候或倒车。',
      },
      {
        en: 'Checking your left blind spot before leaving the roundabout.',
        zh: '驶离交通圈前转头查看左侧盲区。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Stopping unnecessarily, parking, or reversing inside a roundabout creates an extreme blind-curve collision hazard and is strictly illegal.',
      zh: '环岛弧形车道视线受限，在交通圈内部停车、上下客或错过出口倒车均属极度危险的严重违法行为。',
    },
    btdReference: 'BTD Chapter: Roundabouts — Prohibitions',
    difficulty: 1,
    tags: ['roundabout', 'no-stopping', 'no-reversing'],
  },
  {
    id: 'JRR-050',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Why must you take special care when cyclists or motorcyclists are riding in the extreme left lane of a roundabout?',
      zh: '当有脚踏车骑士或电单车在交通圈最外侧（左侧）边缘骑行时，为什么必须格外留神？',
    },
    options: [
      {
        en: 'Cyclists are required by law to dismount at every roundabout.',
        zh: '法律规定脚踏车到任何环岛都必须下车推行。',
      },
      {
        en: 'Two-wheelers cannot signal left.',
        zh: '两轮车辆无法发出左转信号。',
      },
      {
        en: 'Vulnerable riders often stay in the outer left lane even when turning right around the roundabout, meaning they may continue right across your exit path!',
        zh: '弱势两轮骑行者即使要在环岛右转，也常因不敢切入快车内圈而全程贴最外圈绕行，随时可能横穿你的出岛路线！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Cyclists and cautious riders frequently remain in the outer lane all the way around a roundabout for safety. Give them plenty of room, never overtake closely inside the roundabout, and yield before cutting across to exit.',
      zh: '脚踏车骑士出于安全考虑，哪怕去第3出口也往往沿着最外侧左道绕圈。汽车驾驶员绝不可在环岛内贴身抢超骑行者再急切出岛（极易把骑士别倒卷入车底）！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Vulnerable Road Users',
    difficulty: 2,
    tags: ['roundabout', 'cyclists', 'motorcyclists'],
  },
  {
    id: 'JRR-051',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'An articulated container lorry ahead straddles parts of both lanes as it enters a roundabout. What must you do?',
      zh: '前方一辆加长集装箱拖车在进入交通圈时，车身同时跨占了部分内外两条车道。你必须怎么做？',
    },
    options: [
      {
        en: 'Stay well behind the lorry and NEVER try to overtake or drive alongside it on either side while inside the roundabout.',
        zh: '稳妥跟在拖车后方保持安全距离，在环岛内绝不试图从其左侧或右侧并排抢超！',
      },
      {
        en: 'Dart quickly into the narrow gap on its left to exit first.',
        zh: '趁它右侧车身宽，加速钻进它左侧窄缝抢先出岛。',
      },
      {
        en: 'Squeeze alongside its right side against the central island kerb.',
        zh: '紧贴中央安全岛路缘从它右侧硬挤过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Long vehicles legitimately need extra width so their long trailer does not mount the central island or outer kerb; their trailer sweeps across lanes mid-turn, crushing any car squeezing alongside.',
      zh: '加长挂车在弧形环岛内会产生巨大的内外轮差扫掠带，必须跨占空间才能过弯。跟在其后方耐心等它完全出岛是唯一安全做法，并排伴行必遭挤压！',
    },
    btdReference: 'BTD Chapter: Roundabouts — Long Vehicles',
    difficulty: 2,
    tags: ['roundabout', 'long-vehicle', 'swept-path'],
  },
  {
    id: 'JRR-052',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'How should you control your speed as you approach the Give Way line of an unsignalised roundabout?',
      zh: '接近无信号灯管制的交通圈让路线时，应当怎样控制车速？',
    },
    options: [
      {
        en: 'Maintain full road speed until the last 3 metres, then slam the brakes if a car appears.',
        zh: '保持最高路速冲到最后 3 米，看见有车再一脚急刹。',
      },
      {
        en: 'Slow down early in an appropriate gear so you have time to assess traffic from your right — stopping behind the Give Way line if needed, or merging smoothly if completely clear.',
        zh: '提前减速并挂入合适挡位，留出充裕时间观察右侧环岛来车——有车时稳停在让路线后，完全空旷安全时平顺汇入。',
      },
      {
        en: 'Stop for 5 full seconds at every empty roundabout as if it were a Stop sign.',
        zh: '即使环岛视野开阔且一辆车都没有，也必须像停车标志一样强行停满 5 秒。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Roundabout entrances use Give Way markings: approach slowly enough to stop comfortably if traffic approaches from your right, or blend smoothly into the clockwise flow if your right is completely clear.',
      zh: '交通圈入口设有让路线（Give Way）：应提前平顺降速观察右侧，右侧有车必停让，视野开阔且右侧完全无车时则可平顺控速汇入，避免无故急刹导致后车追尾。',
    },
    btdReference: 'BTD Chapter: Approaching a Roundabout',
    difficulty: 2,
    tags: ['roundabout', 'speed-control', 'give-way'],
  },
  {
    id: 'JRR-053',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Right as you exit a roundabout onto a dual carriageway, what immediate hazard on the exit road must you watch out for?',
      zh: '当你刚驶出交通圈出口进入双程干道的一瞬间，必须立即留意出口道路上的什么常见风险？',
    },
    options: [
      {
        en: 'Cars legally reversing back into the roundabout.',
        zh: '合法倒车退回环岛的车辆。',
      },
      {
        en: 'Speed limits instantly jumping to 110 km/h.',
        zh: '限速瞬间提高到 110 km/h。',
      },
      {
        en: 'Pedestrians crossing at a zebra or signalised crossing situated right across the roundabout exit, or slow traffic queued just ahead.',
        zh: '紧挨着环岛出口设置的斑马线/信号灯过街行人，或出口前方缓行排队的车尾！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Many Singapore roundabouts place pedestrian crossings immediately outside each exit arm. Keep your exit speed controlled so you can stop safely for pedestrians without skidding.',
      zh: '新加坡许多交通圈一出岛口几米处就是斑马线或红绿灯人行道，出岛切忌猛踩地板油，务必保持可控车速随时礼让过街行人！',
    },
    btdReference: 'BTD Chapter: Exiting Roundabouts & Pedestrians',
    difficulty: 2,
    tags: ['roundabout', 'exit-hazard', 'pedestrians'],
  },
  {
    id: 'JRR-054',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At large signalised roundabouts in Singapore (such as Newton Circus) that have spiral lane markings and internal traffic lights inside the ring, what must you do?',
      zh: '在新加坡大型受信号灯控制的交通圈（如纽顿圈 Newton Circus，环岛内外画有螺旋分道线并设有多组内部红绿灯）行驶时，你应当怎么做？',
    },
    options: [
      {
        en: 'Select the lane marked for your target road early on approach, follow the spiral guide markings strictly, and obey every internal stop line and traffic light inside the roundabout.',
        zh: '进岛前按地面路名标记提前选对车道，严格顺着螺旋导流线行驶，并遵守环岛内部每一道停止线和红绿灯信号！',
      },
      {
        en: 'Ignore internal red lights once you have already entered the roundabout.',
        zh: '一旦进了环岛内部就可以无视里面的红灯直接开出。',
      },
      {
        en: 'Cut freely across solid spiral lane lines whenever traffic stops.',
        zh: '趁等灯时随意跨越螺旋实线换道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Large urban roundabouts like Newton Circus use dedicated spiral lanes and internal traffic signals; stopping at internal red lights behind the white stop lines is mandatory.',
      zh: '像 Newton Circus 这类大型枢纽环岛内设有多组红绿灯与实线螺旋导流道，不仅进岛前要看清地面目的地选道，岛内遇到红灯停止线也必须严格停车等候！',
    },
    btdReference: 'BTD Chapter: Signalised Multi-Lane Roundabouts',
    difficulty: 2,
    tags: ['signalised-roundabout', 'spiral-markings'],
  },
  {
    id: 'JRR-055',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You arrive at a signalised crossroad in Singapore where there is NO “No U-Turn” sign, and also NO “U-Turn Allowed” sign. Are you allowed to make a U-turn here?',
      zh: '你在新加坡到达一个红绿灯十字路口，现场既没有挂“禁止掉头”标志，也没有挂“允许掉头（U-Turn）”标志。你可以在此掉头吗？',
    },
    options: [
      {
        en: 'Yes — whenever there is no “No U-Turn” sign, U-turns are allowed on green.',
        zh: '可以——只要没挂“禁止掉头”牌，绿灯时就可以掉头。',
      },
      {
        en: 'No — in Singapore, U-turns are STRICTLY PROHIBITED at all junctions and road-divider openings UNLESS a “U-Turn” sign explicitly permits it!',
        zh: '绝对不可以——在新加坡，所有交叉路口及中央分隔带缺口默认一律禁止掉头，除非现场明确竖有蓝底“允许掉头（U-Turn）”标志！',
      },
      {
        en: 'Yes, between 11:00 PM and 6:00 AM when traffic is light.',
        zh: '可以，只要在深夜 11 点至早 6 点车少时就能掉头。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'CORE SINGAPORE RULE: By law, U-turns at road junctions and median openings are PROHIBITED by default! You may ONLY make a U-turn where an official "U-Turn" permitted sign is displayed.',
      zh: '新加坡核心必考铁律（与国内100%相反）：没挂“U-Turn”允许牌 = 严禁掉头！在新加坡，只有明确竖立了蓝底白弯箭头的“U-Turn”标志处才允许掉头！',
    },
    cnDriverTrap: {
      en: 'HUGE 180° TRAP FOR CHINESE DRIVERS! China’s rule is “无禁令标志即可掉头” (allowed unless forbidden). Singapore’s rule is “无允许标志严禁掉头” (FORBIDDEN unless explicitly allowed by a U-Turn sign)!',
      zh: '换证考生第二大必踩巨坑！国内是“没挂禁止掉头牌就能掉头”；新加坡完全反过来——没看见蓝牌 U-Turn 标志就绝对不能掉头！',
    },
    btdReference: 'BTD Chapter: U-Turn Rules in Singapore',
    visualId: 'sign-u-turn-allowed',
    difficulty: 1,
    tags: ['u-turn-default-prohibited', 'sign-u-turn-allowed', 'cn-trap'],
  },
  {
    id: 'JRR-056',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'What does this blue rectangular sign with a white hairpin arrow at a road-divider opening or signalised junction indicate?',
      zh: '在道路中央分隔带缺口或红绿灯路口看到这块蓝底白色回弯箭头长方形标志，代表什么含义？',
    },
    options: [
      {
        en: 'Sharp hairpin bend ahead on a mountain pass.',
        zh: '前方盘山公路有急回头弯。',
      },
      {
        en: 'Mandatory U-turn — every vehicle in all lanes must turn back.',
        zh: '强制掉头——所有车道车辆都必须掉头折返。',
      },
      {
        en: 'U-turn is permitted at this point from the extreme right-hand lane (subject to traffic lights and giving way safely).',
        zh: '允许车辆在此处从最右侧车道掉头（须遵守红绿灯指示并安全礼让相关车流）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'This information/regulatory sign explicitly authorises U-turns at that junction or divider opening; drivers wishing to U-turn must use the extreme right lane and obey signals/right-of-way.',
      zh: '该蓝底白U形箭头标志即新加坡法定的“允许掉头”（U-Turn Allowed）标志，指示需要掉头的车辆可在最右侧车道按信号灯及让行规则安全掉头（不掉头的车可按车道正常直行或右转）。',
    },
    btdReference: 'BTD Chapter: Information Signs — U-Turn Allowed',
    visualId: 'sign-u-turn-allowed',
    difficulty: 1,
    tags: ['sign-u-turn-allowed', 'u-turn'],
  },
  {
    id: 'JRR-057',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a dual-right-turn junction displaying a “U-Turn” sign, there are two right-turning lanes (Lane 1 next to the central divider, and Lane 2 beside it). Which lane MUST you use to make a U-turn?',
      zh: '在挂有“允许掉头”标志的路口设有两条并排右转车道（紧贴中央分隔带的第1车道，以及旁边的第2右转车道）。你必须使用哪条车道掉头？',
    },
    options: [
      {
        en: 'Strictly the extreme right-hand lane (Lane 1 closest to the central divider) — never U-turn from the outer second turning lane!',
        zh: '严格只能使用最右侧紧贴中央分隔带的第 1 车道——严禁从外侧第 2 条右转车道掉头！',
      },
      {
        en: 'Lane 2 (the outer right-turn lane) so you have a wider turning radius.',
        zh: '使用外侧第 2 条右转道，以便获得更大的转弯半径。',
      },
      {
        en: 'Either right-turning lane as long as you signal early.',
        zh: '两条右转道随便哪条都可以掉头。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Making a U-turn from the second right-turning lane cuts directly across the bow of cars turning right in Lane 1! Always position in the innermost extreme right lane adjacent to the central divider.',
      zh: '若从外侧第二条右转道往回掉头，会直接横切最内侧第1车道正常右转车辆的车头引发惨烈碰撞！掉头必须严格紧贴中央分隔带最右侧车道进行。',
    },
    btdReference: 'BTD Chapter: Making a Safe U-Turn',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn', 'lane-positioning', 'dual-right-turn'],
  },
  {
    id: 'JRR-058',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'You pull into an unsignalised median opening displaying a “U-Turn” sign along a divided dual carriageway. Which vehicles must you give way to before executing your U-turn?',
      zh: '你驶入双程分隔干道中央一处无红绿灯但设有“允许掉头（U-Turn）”标志的分隔带缺口准备掉头。起步掉头前你必须向哪些车辆让路？',
    },
    options: [
      {
        en: 'Only vehicles in the rightmost lane of the opposite carriageway.',
        zh: '只需礼让对向最右侧一条车道的来车，其余车道不用管。',
      },
      {
        en: 'All oncoming traffic in ALL lanes of the opposite carriageway (as well as any vehicles emerging with priority), waiting until you can turn cleanly without forcing anyone to brake.',
        zh: '对向车道“所有车道”驶来的全部车辆，必须耐心等到充足空档，确保掉头并入全过程不会迫使任何对向来车减速或变道避让。',
      },
      {
        en: 'Nobody — the blue U-Turn sign grants automatic priority over oncoming traffic.',
        zh: '无需让行——蓝色允许掉头标志赋予你优先于对向直行车的路权。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A U-turn swings slowly across multiple lanes from near standstill; your turning radius typically carries you into the middle or left lanes of the opposing carriageway, so ALL oncoming lanes must have a generous safe gap.',
      zh: '轿车掉头转弯半径往往会跨入对向中间甚至最左车道，且起步车速慢，因此必须确认对向所有车道均有充裕安全距离，绝不能迫使对向快车急刹！',
    },
    btdReference: 'BTD Chapter: U-Turns at Median Openings',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn', 'right-of-way', 'median-opening'],
  },
  {
    id: 'JRR-059',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a signalised junction with a “U-Turn” sign and Red-Amber-Green (RAG) right-turn arrows, the straight-ahead light is GREEN while the right-turn arrow is steady RED. May you make your U-turn now?',
      zh: '在一个挂有“U-Turn”标志且装有独立红黄绿右转箭头灯（RAG）的路口，当前直行绿灯亮，但红色右转箭头灯常亮。此时你可以掉头吗？',
    },
    options: [
      {
        en: 'Yes, before reaching the crosswalk, because U-turns do not enter the cross street.',
        zh: '可以，趁没压过斑马线直接掉头，因为掉头不算进入横向道路。',
      },
      {
        en: 'Yes, if oncoming straight lanes are completely empty.',
        zh: '可以，只要对向直行车道空无一车就能掉头。',
      },
      {
        en: 'No — U-turning traffic shares control with the right-turn signal; you must wait behind the stop line until the GREEN right-turn (or U-turn) arrow illuminates!',
        zh: '绝对不可以——掉头受该车道右转/掉头箭头信号灯统一管制，红箭头亮时必须停在停止线后，等到绿箭头亮起才可掉头！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore, U-turns at RAG junctions are governed by the right-turn/U-turn arrow signal. Making a U-turn while the right-turn arrow is red is beating a red light (12 demerit points)!',
      zh: '重要防坑！在新加坡不可以像国内某些退后缺口那样“不受红灯限制提前掉头”！只要在路口停止线受红色右转箭头控制，红箭头亮时掉头直接按闯红灯扣 12 分论处！',
    },
    cnDriverTrap: {
      en: 'In China, median openings set back before the stop line sometimes allow U-turns on red. In Singapore, junction U-turns happen PAST the stop line on the GREEN right-turn arrow — NEVER on red!',
      zh: '国内部分路口停止线前缺口允许红灯掉头；新加坡允许掉头的路口必须越过停止线按右转绿箭头灯信号掉头，红灯/红箭头掉头直接算闯红灯！',
    },
    btdReference: 'BTD Chapter: U-Turns at Signalised Junctions',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn', 'red-arrow', 'cn-trap'],
  },
  {
    id: 'JRR-060',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Even at a location displaying a “U-Turn” sign, what vehicle capability check must you consider before committing to the U-turn?',
      zh: '即便在竖有“允许掉头（U-Turn）”标志的地点，准备掉头前你还必须结合自身车辆评估什么条件？',
    },
    options: [
      {
        en: 'Whether the receiving carriageway is wide enough for your vehicle’s turning circle to complete the U-turn cleanly in one forward sweep without reversing.',
        zh: '对向接收道路的宽度是否足以让你的车辆最小转弯半径一次性顺畅转过去，而无需在路中间停下倒车。',
      },
      {
        en: 'Whether your fuel tank is at least half full.',
        zh: '油箱剩余油量是否超过一半。',
      },
      {
        en: 'Whether your radio antenna is retracted.',
        zh: '收音机天线是否已经收起。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'If a road is too narrow for a long wheelbase vehicle to complete a U-turn in one clean forward sweep without mounting the kerb or reversing across live lanes, you must NOT attempt the U-turn there.',
      zh: '如果驾驶轴距较长的MPV或厢式车，而对向仅有一两根窄车道导致一把方向转不过去、必须倒车揉库阻塞对向车流，则不应在此强行掉头，应继续前行寻环岛绕回。',
    },
    btdReference: 'BTD Chapter: Making a U-Turn Safely',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn', 'turning-circle'],
  },
  {
    id: 'JRR-061',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Why does LTA still erect this circular “No U-Turn” prohibitory sign at certain road stretches or minor openings even though U-turns are already prohibited by default at junctions?',
      zh: '既然新加坡路口默认禁止掉头，为什么陆交局（LTA）仍会在某些路段或小缺口专门竖立这个红圈斜杠“禁止掉头”标志？',
    },
    options: [
      {
        en: 'Because outside of junctions, U-turns are allowed on expressways unless this sign appears.',
        zh: '因为在快速公路上只要没挂这个牌子就可以随便掉头。',
      },
      {
        en: 'To emphatically warn and prohibit turning around (including 3-point turns) along hazardous road stretches, blind curves, or openings where drivers might otherwise be tempted.',
        zh: '用于在高危路段、视线盲弯或易产生误解的开口处作出明确警示，严禁任何形式的掉头或借道折返！',
      },
      {
        en: 'It only applies to motorcycles and bicycles.',
        zh: '该标志仅对电单车和脚踏车生效。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '“No U-Turn” signs reinforce the absolute ban on turning around along specific road sections, non-junction openings, or high-risk corridors where attempting any turn-around would be perilous.',
      zh: '“禁止掉头”标志常设于非标准路口开口、隧道口前或繁忙路段，明确严禁任何掉头动作，消除任何司机的侥幸心理。',
    },
    btdReference: 'BTD Chapter: Prohibitory Signs — No U-Turn',
    visualId: 'sign-no-u-turn',
    difficulty: 2,
    tags: ['sign-no-u-turn', 'u-turn'],
  },
  {
    id: 'JRR-062',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Why is making an unauthorised U-turn near a bend or brow of a hill considered a reckless, life-threatening offence?',
      zh: '为什么在弯道或坡顶附近违规掉头被视为极其危险、危及生命的违法行为？',
    },
    options: [
      {
        en: 'Power steering fluid boils when turning uphill.',
        zh: '上坡打满方向会导致转向助力油沸腾。',
      },
      {
        en: 'Tyre tread wears unevenly on cambered roads.',
        zh: '拱形路面上掉头会导致轮胎偏磨。',
      },
      {
        en: 'Your vehicle moves slowly broadside across both directions of traffic right where fast oncoming and following drivers have restricted visibility and cannot stop in time!',
        zh: '掉头时你的车身以极低速横向拦断双向车道，而弯道或坡顶后的高速来车因视线受阻根本来不及刹车避让，极易酿成惨烈侧面撞击！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Side-impact (T-bone) crashes into a broadside turning car near a blind bend or crest have a high fatality rate because side doors offer minimal crumple zone.',
      zh: '车辆横在路中间掉头时车速最慢、侧面防护最薄弱，一旦处于弯道或坡顶视线盲区，高速来车转出弯角已无制动距离，极易造成车毁人亡。',
    },
    btdReference: 'BTD Chapter: Prohibited U-Turn Locations',
    visualId: 'sign-no-u-turn',
    difficulty: 1,
    tags: ['u-turn', 'blind-bend', 'hill-crest'],
  },
  {
    id: 'JRR-063',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a junction, a supplementary plate mounted directly beneath the blue “U-Turn” sign reads “Cars & Motor Cycles Only”. What does this mean if you are driving a heavy goods lorry?',
      zh: '某路口蓝色“U-Turn”标志正下方附有一块白底黑字辅助牌，写着“Cars & Motor Cycles Only”（仅限轿车及电单车）。如果你正驾驶一辆重型罗厘（货车），这意味着什么？',
    },
    options: [
      {
        en: 'You are strictly prohibited from making a U-turn here; you must proceed ahead or turn right where permitted to find an authorised route.',
        zh: '你严禁在此处掉头；必须继续直行或按合法路线绕行。',
      },
      {
        en: 'You may still make the U-turn if no cars or motorcycles are queuing behind you.',
        zh: '只要身后没有轿车或电单车排队，货车照样可以掉头。',
      },
      {
        en: 'You may make a two-stage U-turn by reversing once inside the junction.',
        zh: '你可以在路口内倒一把车完成两段式掉头。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Many Singapore U-turn points have tight radii suitable only for cars and motorcycles, indicated by the supplementary plate. Goods vehicles/buses excluded by the plate are prohibited from U-turning there.',
      zh: '新加坡许多分隔带缺口宽度有限，会在 U-Turn 牌下加挂“仅限轿车与电单车”辅助牌，商用货车、巴士因转弯半径大严禁在此掉头。',
    },
    btdReference: 'BTD Chapter: U-Turn Supplementary Plates',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn', 'supplementary-plate', 'heavy-vehicle'],
  },
  {
    id: 'JRR-064',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a junction with a “U-Turn” sign, your green arrow allows you to U-turn, while vehicles from the cross street on your left are turning left via an unsignalised Give Way slip road into the exact same carriageway you are entering. What precaution should you take?',
      zh: '在设有“U-Turn”标志的路口，你按绿箭头指示掉头，与此同时横向道路有车辆正通过无信号“让路（Give Way）”左转辅道汇入你要进入的同一条道路。你应采取什么安全措施？',
    },
    options: [
      {
        en: 'Assume slip-road drivers always look backwards for U-turning cars and accelerate hard towards the left kerb.',
        zh: '默认辅道司机一定会回头看掉头车，直接猛踩油门冲向最左路缘。',
      },
      {
        en: 'Watch carefully for vehicles emerging from that slip road (who often look only right down the cross street and miss U-turning cars!), control your speed, and avoid conflicting over the same lane.',
        zh: '密切留意从该左转辅道汇出的车辆（他们往往只扭头看右方横向直行车而忽略掉头车！），稳控车速与轨迹，避免在同一条车道发生交汇抢道冲突。',
      },
      {
        en: 'Stop dead sideways across all lanes and honk for 5 seconds.',
        zh: '横停在路中间长按喇叭 5 秒钟。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Real-world Singapore hotspot! Drivers at a left-turn slip road look over their right shoulder for cross-traffic and frequently fail to expect a car swinging a tight U-turn from opposite; watch them closely as you complete your U-turn!',
      zh: '新加坡实战第一大冲突盲点！左转辅道里的司机正扭头看他的右边（横向来车），极易漏看正从路口掉头转过来的你！掉头入道时务必盯防左侧辅道汇入车辆，控速礼貌错开车道！',
    },
    btdReference: 'BTD Chapter: U-Turns & Slip-Road Conflict',
    visualId: 'sign-u-turn-allowed',
    difficulty: 3,
    tags: ['u-turn', 'slip-road-conflict', 'defensive-driving'],
  },
  {
    id: 'JRR-065',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'At a junction displaying a “U-Turn” sign, pedestrians are crossing on an illuminated green pedestrian signal across the receiving side of the road. May you complete your U-turn through a gap in the pedestrians?',
      zh: '在竖有“U-Turn”标志的路口，掉头目标一侧的人行横道绿人灯正亮且有行人通行。你可以趁行人之间的空隙穿过去完成掉头吗？',
    },
    options: [
      {
        en: 'Yes, if there is a 2-metre gap between two pedestrians.',
        zh: '可以，只要两个行人之间有 2 米空档就能穿过去。',
      },
      {
        en: 'Yes, if you wave your hand out the right window.',
        zh: '可以，只要伸出右手挥手示意即可。',
      },
      {
        en: 'No — you must stop before the pedestrian crossing and give absolute right of way until pedestrians have safely crossed.',
        zh: '绝对不可以——必须在人行横道前停稳礼让，将绝对优先权让给绿人灯下过街的行人。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Whether turning left, turning right, or making an authorised U-turn, pedestrians crossing on a green man always have absolute priority.',
      zh: '无论是左转、右转还是合法掉头，只要遇到绿人灯亮起过马路的行人，机动车都必须完全停让，严禁抢穿行人队列。',
    },
    btdReference: 'BTD Chapter: U-Turns & Pedestrian Safety',
    difficulty: 1,
    tags: ['u-turn', 'pedestrian-priority'],
  },
  {
    id: 'JRR-066',
    category: 'junctions-right-of-way-roundabouts',
    stem: {
      en: 'Driving in the rightmost lane of a divided main road, you overshoot a “U-Turn” opening by just two car lengths. What must you do?',
      zh: '你在分隔干道的最右侧车道行驶时，不小心刚刚错过了一个“U-Turn”掉头开口仅两个车身的距离。你必须怎么做？',
    },
    options: [
      {
        en: 'Continue forward safely to the next authorised “U-Turn” junction or roundabout — NEVER stop and reverse in the fast right-hand lane!',
        zh: '继续安全向前行驶，去往下一个设有“U-Turn”标志的路口或交通圈掉头——严禁在最右侧快车道急停倒车！',
      },
      {
        en: 'Switch on hazard lights and reverse quickly two car lengths while Lane 1 looks clear.',
        zh: '立刻打开双闪灯，趁第1车道看似没车快速倒退两个车身拐进去。',
      },
      {
        en: 'Mount the central grass divider to cross over.',
        zh: '直接压上中央绿化分隔带翻过去。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Reversing in the rightmost fast lane of a main road because you missed an opening invites a high-speed rear-end crash and is a serious traffic offence. Always carry on to the next legal U-turn point.',
      zh: '最右侧第1车道是全路车速最快的超车道，错过掉头口在快车道急刹倒车无异于自杀行为且严重违法，必须继续往前开到下一个合法掉头点。',
    },
    btdReference: 'BTD Chapter: Missed Turns & Reversing Prohibitions',
    difficulty: 1,
    tags: ['missed-u-turn', 'no-reversing', 'lane-1'],
  },
];
