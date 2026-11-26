import { BttQuestion } from '../../../types/schema';

export const ROAD_SIGNS_WARNING_INFO_QUESTIONS: BttQuestion[] = [
  {
    id: 'WIS-001',
    category: 'road-signs-warning-info',
    stem: {
      en: 'In Singapore, how are standard road warning signs shaped and coloured?',
      zh: '在新加坡，标准道路警告标志采用什么形状和颜色搭配？',
    },
    options: [
      {
        en: 'Upward-pointing equilateral white triangle with a bold red border.',
        zh: '顶角朝上的白底红边等边三角形。',
      },
      {
        en: 'Upward-pointing yellow triangle with a black border.',
        zh: '顶角朝上的黄底黑边等边三角形。',
      },
      {
        en: 'Yellow diamond-shaped plate with black symbols.',
        zh: '黄底黑图案的菱形牌。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Singapore follows the Vienna/UK-style warning sign design: an upward-pointing white triangle bordered in red (unlike China’s yellow-and-black triangles or US/Australian yellow diamonds).',
      zh: '新加坡标准警告标志采用英联邦/维也纳公约体系：顶角朝上的“白底红边正三角形”（不同于中国大陆的黄底黑边三角形）。',
    },
    cnDriverTrap: {
      en: 'In Mainland China, warning signs are YELLOW triangles with BLACK borders. In Singapore, permanent warning signs are WHITE triangles with RED borders — do not mistake them for prohibitory signs!',
      zh: '中国大陆警告标志是“黄底黑边三角形”，而新加坡常规警告标志是“白底红边正三角形”——看到红边三角是“注意危险/减速观察”，红边圆圈才是“禁止”！',
    },
    btdReference: 'BTD Warning Signs — Shape & Colour',
    difficulty: 1,
    tags: ['warning-sign', 'sign-grammar', 'cn-trap'],
  },
  {
    id: 'WIS-002',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this triangular warning sign showing three arrows forming a clockwise circle warn you of?',
      zh: '这个白底红边三角形内画有三个顺时针环形箭头的警告标志提示前方有什么？',
    },
    options: [
      {
        en: 'A compulsory U-turn bay for heavy vehicles ahead.',
        zh: '前方设有重型车辆强制掉头弯位。',
      },
      {
        en: 'A roundabout ahead — slow down, select the correct approach lane, and prepare to give way to traffic from the right.',
        zh: '前方有交通圈（环岛）——请减速，提前选好正确车道，并准备向右侧来车让路。',
      },
      {
        en: 'Whirlwind or crosswind area ahead on an open viaduct.',
        zh: '前方高架桥开阔路段有横风或旋风。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Roundabout Ahead" warns you to reduce speed in good time, get into the appropriate lane, and be ready at the give-way line to yield to clockwise traffic approaching from your right.',
      zh: '“前方交通圈（Roundabout Ahead）”警告标志提示驾驶者提前减速、选对入口车道，并在让路线前准备礼让右侧顺时针驶来的车辆。',
    },
    cnDriverTrap: {
      en: 'Notice the arrows inside the triangle spin CLOCKWISE! Approach slow, enter to the LEFT, and look RIGHT to give way.',
      zh: '注意三角形里的箭头是顺时针旋转！驶入时向左转进环岛，眼睛务必向右看并礼让右方车辆。',
    },
    btdReference: 'BTD Warning Signs — Roundabout Ahead',
    visualId: 'sign-roundabout-ahead',
    difficulty: 1,
    tags: ['warning-sign', 'roundabout', 'clockwise', 'cn-trap'],
  },
  {
    id: 'WIS-003',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You are driving along a one-way carriageway and see this warning sign with two vertical arrows pointing in opposite directions. What does it mean?',
      zh: '你正沿单向分隔车道行驶，看到这个画有一上一下双向垂直箭头的三角形警告标志。它表示什么？',
    },
    options: [
      {
        en: 'Overtaking is permitted in both lanes ahead.',
        zh: '前方两条车道均允许超车。',
      },
      {
        en: 'You may reverse if you miss your junction ahead.',
        zh: '若错过前方路口允许倒车。',
      },
      {
        en: 'Two-way traffic ahead — keep well to the left because oncoming traffic will soon use the right-hand lane.',
        zh: '前方变为双向交通路段——请严格靠左行驶，因为右侧车道即将有对向迎面来车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Two-Way Traffic Straight Ahead" warns that a one-way road or dual carriageway is ending and becoming an undivided two-way road. Keep strictly to the LEFT lane!',
      zh: '“前方双向交通（Two-Way Traffic Ahead）”警告单行道或分隔双程路即将结束并汇入无隔离双向道路。你必须严格靠左行驶，右侧车道将迎来对向车辆！',
    },
    cnDriverTrap: {
      en: 'Notice the arrows: in Singapore’s sign, the UP arrow is on the LEFT and the DOWN arrow is on the RIGHT (left-hand traffic!). Forgetting you are no longer on a one-way street and staying in the right lane causes head-on collisions!',
      zh: '看准箭头位置：新加坡左上右下（左行制）！单行道变双向道后如果还习惯性占着右道，就会与对向来车迎头相撞！',
    },
    btdReference: 'BTD Warning Signs — Two-Way Traffic Ahead',
    visualId: 'sign-two-way-traffic',
    difficulty: 2,
    tags: ['warning-sign', 'two-way-traffic', 'lht', 'cn-trap'],
  },
  {
    id: 'WIS-004',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What hazard does this warning sign showing both vertical black lines tapering inward indicate, and how should you respond?',
      zh: '这个三角形内左右两条黑线同时向内收窄的警告标志预示什么危险，你应如何应对？',
    },
    options: [
      {
        en: 'Road narrows on both sides ahead — reduce speed, do not overtake, and watch for merging vehicles.',
        zh: '前方道路两侧变窄——请减速慢行、切勿超车，并注意并线汇入的车辆。',
      },
      {
        en: 'High-speed tunnel entrance ahead — switch on high-beam headlights and accelerate.',
        zh: '前方高速隧道入口——开启远光灯并加速驶入。',
      },
      {
        en: 'Weight-restricted timber bridge ahead — lorries must straddle the centre line.',
        zh: '前方限重木桥——货车必须骑压中心线行驶。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: '"Road Narrows on Both Sides Ahead" warns that the carriageway width decreases ahead. Slow down early, avoid overtaking, and maintain safe lateral clearance.',
      zh: '“前方两侧变窄（Road Narrows on Both Sides）”警告前方路面宽度收缩，驾驶者应提前减速，禁止抢行超车，并注意横向安全间距。',
    },
    btdReference: 'BTD Warning Signs — Road Narrows Both Sides',
    visualId: 'sign-road-narrows-both',
    difficulty: 1,
    tags: ['warning-sign', 'road-narrows'],
  },
  {
    id: 'WIS-005',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You are driving in the leftmost lane and see this triangular sign where the left line tapers inward while the right line stays straight. What must you anticipate?',
      zh: '你行驶在最左侧车道，看到这个左线向内收窄、右线保持笔直的三角形警告标志。你应当预判什么情况？',
    },
    options: [
      {
        en: 'The extreme right fast lane is ending ahead.',
        zh: '最右侧超车道即将结束。',
      },
      {
        en: 'The road narrows on the left side ahead — check your right mirror and right blind spot early to merge safely right if your left lane ends.',
        zh: '前方道路左侧变窄——若左侧车道即将结束，应提前观察右后视镜和右侧盲点，安全向右并线。',
      },
      {
        en: 'A compulsory left exit into a slip road ahead.',
        zh: '前方必须从左侧辅道驶出。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Road Narrows on the Left" warns that the left side of the road tapers inward ahead. Drivers in the left lane should check right mirror, signal right, check blind spot, and merge smoothly in good time.',
      zh: '“前方左侧道路变窄（Road Narrows on Left）”提示左侧路面收缩或左车道即将终止，左道车辆应提早观察右后视镜、打右转向灯、查右肩盲点，平顺并入右侧车道。',
    },
    cnDriverTrap: {
      en: 'In Singapore you cruise in the LEFT lane by default, so "Road Narrows on Left" directly affects your cruising lane — signal RIGHT and check your RIGHT-shoulder blind spot to merge!',
      zh: '新加坡平时靠最左道巡航，遇到“左侧变窄”正是你脚下车道即将收缩，需打【右转向灯】+ 扭头查【右肩死角】向右并线！',
    },
    btdReference: 'BTD Warning Signs — Road Narrows on Left',
    visualId: 'sign-road-narrows-left',
    difficulty: 2,
    tags: ['warning-sign', 'road-narrows-left', 'lane-merge'],
  },
  {
    id: 'WIS-006',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this warning sign with a straight left line and an inward-tapering right line indicate?',
      zh: '这个左侧黑线笔直、右侧黑线向内收窄的三角形警告标志表示什么？',
    },
    options: [
      {
        en: 'Traffic merging from an expressway slip road on the right.',
        zh: '右侧快速公路匝道有车汇入。',
      },
      {
        en: 'Right-hand bend ahead.',
        zh: '前方向右急弯。',
      },
      {
        en: 'Road narrows on the right side ahead — vehicles in the right lane will need to merge left safely.',
        zh: '前方右侧道路变窄——右侧车道车辆需准备安全向左并线。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Road Narrows on the Right" indicates the carriageway narrows from the right-hand side ahead; slow down and cooperate with vehicles merging left.',
      zh: '“前方右侧变窄（Road Narrows on Right）”提示右侧路面收窄或右车道即将减少，应减速并注意配合右道向左并入的车辆。',
    },
    btdReference: 'BTD Warning Signs — Road Narrows on Right',
    visualId: 'sign-road-narrows-right',
    difficulty: 1,
    tags: ['warning-sign', 'road-narrows-right'],
  },
  {
    id: 'WIS-007',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When you see this "Slippery Road" warning sign (especially during rain), what is the safest driving technique?',
      zh: '当你看到这个“路面湿滑（Slippery Road）”警告标志（尤其在雨天）时，最安全的驾驶操作是什么？',
    },
    options: [
      {
        en: 'Reduce speed gently, increase following distance, and avoid sudden braking, harsh acceleration, or sharp steering.',
        zh: '平缓减速，加大跟车距离，避免急刹车、猛踩油门或猛打方向盘。',
      },
      {
        en: 'Pump the accelerator and weave left and right to warm up the tyres.',
        zh: '反复踩踏油门并左右晃动方向盘以给轮胎升温。',
      },
      {
        en: 'Shift into neutral gear so the wheels spin freely over wet patches.',
        zh: '挂入空挡滑行，让车轮在积水路面上自由滚动。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'On a slippery surface, tyre grip is drastically reduced. Smoothly ease off speed, double your following gap (at least 4-second rule in rain), and avoid abrupt braking or steering inputs that trigger skidding.',
      zh: '湿滑路面抓地力大幅下降，必须平缓减速、将跟车距离加倍（雨天至少遵守4秒法则），严禁急刹、猛轰油门、急打方向或空挡滑行，以防侧滑失控。',
    },
    btdReference: 'BTD Warning Signs — Slippery Road',
    visualId: 'sign-slippery-road',
    difficulty: 1,
    tags: ['warning-sign', 'slippery-road', 'wet-driving'],
  },
  {
    id: 'WIS-008',
    category: 'road-signs-warning-info',
    stem: {
      en: 'This triangular warning sign shows a single raised mound ("Road Hump"). How should you negotiate the road hump ahead?',
      zh: '这个三角形内画有单个凸起圆弧的“前方路隆（Road Hump，减速带）”标志，你应该如何通过前方路隆？',
    },
    options: [
      {
        en: 'Brake hard right on top of the hump so the front suspension compresses over it.',
        zh: '在前轮正好轧上路隆顶部时重踩刹车压住悬挂。',
      },
      {
        en: 'Slow down smoothly BEFORE reaching the road hump, cross it at a steady low speed, and do not overtake.',
        zh: '在到达路隆之前提前平缓减速，以平稳低速通过，且切勿在此超车。',
      },
      {
        en: 'Swerve into the rightmost oncoming lane to bypass the hump on one wheel.',
        zh: '借道对向车道让单侧车轮绕开路隆。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore Mandarin BTT, a speed bump is called "路隆" (Road Hump). Always brake BEFORE the hump, release heavy braking before the wheels mount it, cross straight at low speed, and never swerve into opposing lanes.',
      zh: '新加坡华文考题将减速带称为“路隆（Road Hump）”。必须在驶上路隆前完成减速，保持平稳低速正向通过，严禁在路隆上急刹或借对向车道绕行。',
    },
    cnDriverTrap: {
      en: 'Vocabulary alert for Chinese BTT takers: Singapore calls speed bumps "路隆" (Road hump), NOT "减速带"! Going fast over tall Singapore residential HDB/school road humps can scrape your undercarriage or cause loss of control.',
      zh: '华文考题术语提醒：新加坡官方把减速带叫做“路隆（Road hump）”！而且新加坡住宅区和学校区的沥青大路隆又宽又高，不提前减速极易托底或弹跳失控。',
    },
    btdReference: 'BTD Warning Signs — Road Hump',
    visualId: 'sign-road-hump',
    difficulty: 1,
    tags: ['warning-sign', 'road-hump', 'terminology', 'cn-trap'],
  },
  {
    id: 'WIS-009',
    category: 'road-signs-warning-info',
    stem: {
      en: 'How does the "Uneven Road" sign (two consecutive humps/dips) affect your driving ahead?',
      zh: '看到这个“路面不平（Uneven Road，双波浪起伏）”警告标志时，会对前方驾驶产生什么影响？',
    },
    options: [
      {
        en: 'It indicates a scenic coastal road where stopping on the carriageway is allowed.',
        zh: '表示前方为海滨观景路，允许在行车道上停车拍照。',
      },
      {
        en: 'It warns of an arched canal bridge ahead where speed should be increased to climb.',
        zh: '表示前方有拱桥，应加速冲坡。',
      },
      {
        en: 'Bumps and depressions ahead can bounce the tyres off the road and reduce steering/braking control — slow down and hold the steering wheel firmly.',
        zh: '前方坑洼起伏可能使轮胎颠簸离地、削弱转向与制动抓地力——应提前减速并稳握方向盘。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Uneven Road" warns of dips, ruts, or rough road surfaces (often near construction works) that can destabilise suspension and tyre contact if taken too fast.',
      zh: '“路面不平（Uneven Road）”提示前方有连续起伏或凹凸路面，车速过快会导致车轮弹跳丧失抓地力或损坏底盘，必须提前减速稳握方向盘。',
    },
    btdReference: 'BTD Warning Signs — Uneven Road',
    visualId: 'sign-uneven-road',
    difficulty: 1,
    tags: ['warning-sign', 'uneven-road', 'hazard'],
  },
  {
    id: 'WIS-010',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When you see this "Steep Hill Downwards" (Steep Descent) warning sign before a long downhill slope, what is the correct driving action?',
      zh: '在长下坡前看到这个“陡坡下行（Steep Descent）”警告标志时，正确的驾驶操作是什么？',
    },
    options: [
      {
        en: 'Slow down and engage a lower gear BEFORE descending so engine braking helps control speed without overheating the footbrakes.',
        zh: '在进入下坡前提前减速并挂入低速挡，利用发动机制动控制车速，防止长时间踩脚刹导致制动器过热衰退。',
      },
      {
        en: 'Shift into neutral ("N") or depress the clutch pedal continuously down the slope to save fuel.',
        zh: '挂入空挡（N挡）或一直踩下离合器踏板滑行下坡以节省燃油。',
      },
      {
        en: 'Stay in top gear and ride the footbrake continuously all the way to the bottom.',
        zh: '保持最高挡位并全程连续深踩脚刹到底坡。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'High-yield BTT classic! Before a steep descent, slow down and select a LOWER gear (even in automatics, select L / 2 / manual-low mode) to use engine braking. Riding the brakes causes brake fade, and coasting in neutral or with the clutch down is illegal and dangerous!',
      zh: 'BTT超高频必考题！长陡下坡前必须提前减速并换入低速挡（Low gear，自动挡也可切入L/2/手动低挡），靠发动机制动控速；严禁空挡/踩死离合滑行，也严禁高挡全程只靠长踩脚刹（会导致刹车片过热失灵Brake fade）！',
    },
    cnDriverTrap: {
      en: 'Same physics as 科目一 长下坡挂低速挡! Watch English BTT terms: "Engage a LOWER gear" = 挂低速挡 (1st/2nd); "Brake fade" = 制动热衰退!',
      zh: '原理与科目一“长下坡挂低速挡、严禁空挡滑行”一致！英文考卷认准关键词：“Engage a lower gear（换低速挡）”和“Prevent brake fade（防刹车过热衰退）”！',
    },
    btdReference: 'BTD Warning Signs — Steep Hill Downwards & Engine Braking',
    visualId: 'sign-steep-descent',
    difficulty: 2,
    tags: ['warning-sign', 'steep-descent', 'low-gear', 'brake-fade'],
  },
  {
    id: 'WIS-011',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What should you do when approaching a steep uphill gradient marked with this "Steep Ascent" warning sign?',
      zh: '驶近设有此“陡坡上行（Steep Ascent）”警告标志的陡上坡时，你应该怎么做？',
    },
    options: [
      {
        en: 'Overtake slower lorries near the blind crest of the hill.',
        zh: '在视线受阻的坡顶附近超越慢速货车。',
      },
      {
        en: 'Select an appropriate lower gear in good time to maintain steady climbing power and keep a safe extra gap behind heavy vehicles ahead.',
        zh: '及时换入合适的低速挡以保持充沛爬坡动力，并与前方重型车辆拉开更大安全跟车距离。',
      },
      {
        en: 'Drive closely bumper-to-bumper behind a heavy trailer so its slipstream pulls you up.',
        zh: '紧贴重型拖车车尾跟行，借其尾流上坡。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'On a steep ascent, shift down early so the engine does not stall or labour, never overtake near the brow of the hill, and stay well back from heavy vehicles in case they roll backwards slightly.',
      zh: '陡坡上行应提前换入低速挡以获得足够扭矩防止动力不足熄火，严禁在坡顶超车，并远离前方大货车车尾以防其后溜。',
    },
    btdReference: 'BTD Warning Signs — Steep Hill Upwards',
    visualId: 'sign-steep-ascent',
    difficulty: 2,
    tags: ['warning-sign', 'steep-ascent', 'low-gear'],
  },
  {
    id: 'WIS-012',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this triangular sign depicting a person walking across dashed lines warn drivers about?',
      zh: '这个三角形内画有行人在虚线间横穿的标志向驾驶者发出什么警告？',
    },
    options: [
      {
        en: 'Pedestrian-only shopping mall — motor vehicles are prohibited.',
        zh: '前方步行商业街——机动车禁止驶入。',
      },
      {
        en: 'Jogging track alongside the expressway road shoulder.',
        zh: '快速公路路肩旁设有慢跑道。',
      },
      {
        en: 'Pedestrian crossing ahead — slow down, refrain from overtaking, and be ready to stop for pedestrians.',
        zh: '前方有人行横道——请提前减速、禁止超车，并随时准备停车礼让行人。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Pedestrian Crossing Ahead" gives advance warning (especially before bends or busy roads) that a zebra or signalised crossing lies ahead so you can slow down and prepare to stop.',
      zh: '“前方人行横道（Pedestrian Crossing Ahead）”提前警告前方设有斑马线或行人过街设施，驾驶者必须减速备刹，严禁在临近横道处超车。',
    },
    btdReference: 'BTD Warning Signs — Pedestrian Crossing Ahead',
    visualId: 'sign-pedestrian-crossing-ahead',
    difficulty: 1,
    tags: ['warning-sign', 'pedestrian-crossing'],
  },
  {
    id: 'WIS-013',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When driving past this "Children Crossing" warning sign near a primary school or playground, what special hazard must you guard against?',
      zh: '在小学或游乐场附近经过这个“注意儿童（Children Crossing）”警告标志时，你必须特别防范什么危险？',
    },
    options: [
      {
        en: 'Children have poor speed-distance judgement and may dart suddenly onto the road from behind parked buses or cars.',
        zh: '儿童缺乏对车速与距离的判断力，随时可能从停靠的校车或路边车辆后突然冲出马路。',
      },
      {
        en: 'School buses are allowed to drive on the wrong side of the road here.',
        zh: '校车在此路段允许逆向行驶。',
      },
      {
        en: 'Traffic lights in school zones skip the amber phase.',
        zh: '学校区域的红绿灯会跳过黄灯阶段。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Young children are small (hard to see behind parked vehicles) and impulsive. Slow right down, scan beneath/between stationary vehicles, and be ready to stop instantly.',
      zh: '年幼儿童身材矮小易被路边停靠车辆遮挡，且行动突发不可预测；必须大幅减速，留意停靠巴士/汽车缝隙，随时准备立即刹停。',
    },
    btdReference: 'BTD Warning Signs — Children Crossing',
    visualId: 'sign-children-crossing',
    difficulty: 1,
    tags: ['warning-sign', 'children', 'vulnerable-road-users'],
  },
  {
    id: 'WIS-014',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You see this triangular warning sign showing frail/elderly figures with a walking stick. If an elderly or visually impaired pedestrian is crossing slowly even after your light turns green, what must you do?',
      zh: '你看到这个画有拄拐年长者图案的三角形警告标志。如果绿灯亮起后仍有年长或视障行人缓慢过马路，你必须怎么做？',
    },
    options: [
      {
        en: 'Edge your bumper right up to them and sound short horn blasts so they hurry up.',
        zh: '把车头慢慢顶上前并短按喇叭催促他们快走。',
      },
      {
        en: 'Wait patiently at a safe distance without sounding your horn or revving your engine until they have completely reached the footpath.',
        zh: '保持安全距离耐心停车等待，绝不鸣笛或轰油门惊吓对方，直到他们完全安全登上人行道。',
      },
      {
        en: 'Swerve rapidly around behind or in front of them while accelerating.',
        zh: '加速从他们身后或身前绕过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Elderly, disabled, or blind pedestrians (carrying a white cane) may have slower movement, impaired hearing, or low vision. Never startle them by honking, revving, or creeping close — wait patiently until they clear the crossing!',
      zh: '年长者、行动不便者或手持白手杖的视障人士行动较慢或视听受限；即便你这侧已亮绿灯，也严禁按喇叭、空轰油门或逼近施压，必须耐心等待其安全走完！',
    },
    btdReference: 'BTD Warning Signs & Elderly/Blind Pedestrians',
    visualId: 'sign-elderly-blind-crossing',
    difficulty: 1,
    tags: ['warning-sign', 'elderly', 'blind-pedestrian', 'courtesy'],
  },
  {
    id: 'WIS-015',
    category: 'road-signs-warning-info',
    stem: {
      en: 'Why is this "Traffic Signals Ahead" triangular warning sign placed in advance of certain junctions?',
      zh: '为什么在某些路口前方会提前设置这块“注意信号灯（Traffic Signals Ahead）”三角形警告标志？',
    },
    options: [
      {
        en: 'To tell drivers that the traffic lights ahead only work during morning rush hours.',
        zh: '告知驾驶者前方信号灯仅在早高峰时段启用。',
      },
      {
        en: 'To indicate an ERP toll camera instead of a junction.',
        zh: '表示前方是ERP电子收费探头而非路口。',
      },
      {
        en: 'To warn drivers early — especially on higher-speed roads or before bends/crests — to slow down and be ready to stop at upcoming traffic lights or queued vehicles.',
        zh: '在车速较快路段或弯道/坡顶前提前预警，提醒驾驶者减速并准备在前方红绿灯或排队车尾前安全停车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Traffic Signals Ahead" warns drivers where upcoming traffic lights might otherwise be obscured by a curve, slope, or foliage, or when transitioning from a fast road.',
      zh: '“注意前方信号灯”常设在弯道后、坡顶后或车速较快的主干道上，提醒驾驶者前方有红绿灯及可能排队的静止车流，须提前减速防追尾。',
    },
    btdReference: 'BTD Warning Signs — Traffic Signals Ahead',
    visualId: 'sign-traffic-signals-ahead',
    difficulty: 1,
    tags: ['warning-sign', 'traffic-signals-ahead'],
  },
  {
    id: 'WIS-016',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this triangular warning sign with a bold black "+" cross indicate?',
      zh: '这个白底红边三角形内有一个黑色十字“+”符号的标志表示什么？',
    },
    options: [
      {
        en: 'Crossroads ahead — approach cautiously and watch for vehicles emerging from or turning across the intersection.',
        zh: '前方十字交叉路口——请谨慎驶近，留意从横向驶出或转弯横穿路口的车辆。',
      },
      {
        en: 'First-aid clinic or public hospital 200 metres ahead.',
        zh: '前方200米设有急救站或公立医院。',
      },
      {
        en: 'No Stopping zone begins here.',
        zh: '禁止停车路段由此开始。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A black "+" inside a red-bordered white triangle warns of a Crossroads intersection ahead. (Hospitals use a white "H" on a blue/red square info sign.)',
      zh: '红边白三角内的黑色“+”号是“前方十字路口（Crossroads Ahead）”警告标志（医院标志是方形“H”牌，切勿混淆）。',
    },
    btdReference: 'BTD Warning Signs — Crossroads Ahead',
    visualId: 'sign-crossroads',
    difficulty: 1,
    tags: ['warning-sign', 'crossroads', 'junction'],
  },
  {
    id: 'WIS-017',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You are driving along a road and see this triangular sign containing a bold "T" symbol. What does it mean?',
      zh: '你在道路上行驶时看到这个三角形内印有粗黑“T”字图案的标志。它是什么意思？',
    },
    options: [
      {
        en: 'Tunnel ahead — switch on dipped headlights.',
        zh: '前方隧道——请开启近光灯。',
      },
      {
        en: 'T-junction ahead — your road terminates at a cross-road, so slow down, signal your turn, and give way to main-road traffic.',
        zh: '前方丁字路口（T-junction）——你所在的道路在前方尽头汇入横向主路，请减速、打转向灯并向横向主路车辆让行。',
      },
      {
        en: 'Taxi-only lane ahead.',
        zh: '前方德士专用道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"T-Junction Ahead" warns that your minor road ends at a perpendicular road ahead; you cannot continue straight and must yield to all traffic on the through road before turning left or right.',
      zh: '“前方丁字路口（T-Junction Ahead）”提示当前支路即将到头，无法继续直行；转弯汇入前必须减速并礼让横向主干道上的双向来车。',
    },
    btdReference: 'BTD Warning Signs — T-Junction Ahead',
    visualId: 'sign-t-junction',
    difficulty: 1,
    tags: ['warning-sign', 't-junction'],
  },
  {
    id: 'WIS-018',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What layout ahead is indicated by this warning sign showing a vertical stem with two offset side branches on left and right?',
      zh: '这个三角形内一条竖干线左右两侧各有一条错开短支线的警告标志表示前方是什么路况？',
    },
    options: [
      {
        en: 'A double chicane inside a carpark.',
        zh: '停车场内的双S形减速弯。',
      },
      {
        en: 'Alternating passing bays on a single-track bridge.',
        zh: '单车道窄桥上的交替避让港湾。',
      },
      {
        en: 'Staggered junction ahead — two closely spaced side roads join your road successively from opposite sides.',
        zh: '前方错位路口（Staggered Junction）——左右两侧一前一后紧邻着两条支路汇入主路。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Staggered Junction Ahead" warns of two offset side junctions in quick succession, where vehicles may emerge from one side road and immediately weave across to enter the opposite side road.',
      zh: '“前方错位交叉路口（Staggered Junction）”警告左右两条支路一前一后错开接入主路，需特别当心从一侧支路驶出后立刻横穿并入另一侧支路的车辆。',
    },
    btdReference: 'BTD Warning Signs — Staggered Junction',
    visualId: 'sign-staggered-junction',
    difficulty: 2,
    tags: ['warning-sign', 'staggered-junction'],
  },
  {
    id: 'WIS-019',
    category: 'road-signs-warning-info',
    stem: {
      en: 'While cruising in the left lane of an expressway, you see this "Traffic Merging from Left" warning sign. How should a considerate, defensive driver react?',
      zh: '在快速公路最左侧车道巡航时，你看到这块“左侧车流汇入（Merging Traffic from Left）”警告标志。防御性驾驶者应当如何应对？',
    },
    options: [
      {
        en: 'Adjust your speed smoothly or move safely one lane to the right if clear, helping slip-road traffic merge safely.',
        zh: '平缓调整车速保持合理空档，或在右侧车道空闲安全时提前变入中道，协助匝道车辆安全汇入。',
      },
      {
        en: 'Accelerate hard to close the gap so the slip-road vehicle is forced to stop.',
        zh: '猛踩油门堵死前车空隙，迫使匝道车停下。',
      },
      {
        en: 'Come to a complete halt on the expressway main lane to wave slip-road cars out.',
        zh: '在快速公路主车道上完全刹停，挥手让辅道车辆先走。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, expressway slip roads merge from the LEFT into Lane 3/leftmost lane. Never stop abruptly on the expressway main carriageway, and do not aggressively block merging cars — adjust speed or move right safely if clear.',
      zh: '新加坡快速公路入口匝道通常从左侧汇入最左车道！主道车辆绝不可在高速上急停礼让，也不应恶意加速封堵，应平缓控速留出空隙或提前安全向右变道避开汇入口。',
    },
    cnDriverTrap: {
      en: 'Expressway entrances/exits in Singapore are almost always on the LEFT (opposite to China’s right-side ramps)! Watch your left side for merging slip-road traffic.',
      zh: '新加坡高速匝道出入口绝大多数在最左侧（与国内右侧上下高速完全相反），走最左道时务必留意左前方加速车道汇入的车辆！',
    },
    btdReference: 'BTD Warning Signs & Expressway Merging',
    visualId: 'sign-merging-left',
    difficulty: 2,
    tags: ['warning-sign', 'merging-left', 'expressway', 'cn-trap'],
  },
  {
    id: 'WIS-020',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this triangular sign showing a curved branch joining the main upward arrow from the right warn you of?',
      zh: '这个三角形内画有右侧斜支线顺向汇入主向上箭头的标志警告什么？',
    },
    options: [
      {
        en: 'Compulsory U-turn lane on the right.',
        zh: '右侧设有强制掉头车道。',
      },
      {
        en: 'Traffic merging from the right ahead — watch for vehicles joining your carriageway from the right-hand side.',
        zh: '前方右侧有车流汇入——注意从右手边汇入你所在道路的车辆。',
      },
      {
        en: 'Sharp right hairpin curve ahead.',
        zh: '前方向右急回头弯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Traffic Merging from the Right" warns drivers (for example at flyover splits/rejoins or major slip merges) that another traffic stream joins from the right ahead.',
      zh: '“右侧合流（Merging from Right）”警告前方高架桥引道或支线车流将从右侧汇入主线，应提前观察右侧动态并保持安全车速。',
    },
    btdReference: 'BTD Warning Signs — Merging Traffic from Right',
    visualId: 'sign-merging-right',
    difficulty: 1,
    tags: ['warning-sign', 'merging-right'],
  },
  {
    id: 'WIS-021',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When approaching a sharp left bend indicated by this warning sign, WHEN should you complete your braking and gear downshift?',
      zh: '驶近设有此“向左急转弯”警告标志的急弯时，你应该在什么时候完成刹车减速与降挡动作？',
    },
    options: [
      {
        en: 'Right in the middle of the sharp bend while turning the steering wheel hard.',
        zh: '正处于弯心大幅度转动方向盘的同时重踩刹车降挡。',
      },
      {
        en: 'Only after exiting the bend onto the straight.',
        zh: '驶出弯道回到直路之后再减速。',
      },
      {
        en: 'In a straight line BEFORE entering the bend, so you can steer smoothly around the curve under controlled power.',
        zh: '在进入弯道之前的直道上提前完成减速和换挡，以便平稳控速过弯。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Braking hard mid-corner shifts weight abruptly and can overload front/rear tyre grip, causing a skid! Always brake and select the appropriate gear BEFORE entering the bend, and never overtake on a blind bend.',
      zh: '弯中重踩刹车会打破轮胎抓地平衡，极易引发推头或甩尾侧滑！必须在入弯前的直道上完成减速和降挡，弯中稳住方向与轻柔油门，严禁弯道超车。',
    },
    btdReference: 'BTD Warning Signs & Cornering Technique',
    visualId: 'sign-sharp-bend-left',
    difficulty: 2,
    tags: ['warning-sign', 'sharp-bend', 'cornering'],
  },
  {
    id: 'WIS-022',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this triangular warning sign with an arrow curving sharply to the right mean?',
      zh: '这个白底红边三角形内画有向右急弯箭头的标志表示什么？',
    },
    options: [
      {
        en: 'Sharp bend to the right ahead — slow down early, keep well within your left lane, and do not overtake.',
        zh: '前方向右急弯——请提早减速，严格保持在自身左侧车道内行驶，严禁超车。',
      },
      {
        en: 'Compulsory right turn at the next traffic light.',
        zh: '在下一个红绿灯处必须右转。',
      },
      {
        en: 'Right-turn filter lane with priority.',
        zh: '享有优先通行权的右转专用辅道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: '"Sharp Bend to the Right Ahead" warns of a dangerous right-hand curve. Reduce speed before the curve and avoid cutting across the centre line into oncoming traffic!',
      zh: '“前方向右急弯（Sharp Bend to Right）”警告前方急右弯；在新加坡靠左行驶时，右弯切记不要为了抄近道压越中心线侵占对向车道！',
    },
    cnDriverTrap: {
      en: 'LHT cornering geometry: on a RIGHT bend in Singapore, the centre line is on your inside right — cutting the apex crosses straight into blind oncoming cars!',
      zh: '左行制过弯几何陷阱：在新加坡过【右急弯】时，道路中心线就在你的右侧内弯处，千万别贪顺手“切内弯”压过右边的中心线，对面盲弯来车正贴着中心线冲过来！',
    },
    btdReference: 'BTD Warning Signs — Sharp Bend Right',
    visualId: 'sign-sharp-bend-right',
    difficulty: 1,
    tags: ['warning-sign', 'sharp-bend-right', 'lane-discipline'],
  },
  {
    id: 'WIS-023',
    category: 'road-signs-warning-info',
    stem: {
      en: 'This triangular warning sign shows a zig-zag "Z/S" curve bending first to the left and then to the right. What does it warn of?',
      zh: '这个三角形内画有先向左弯再向右弯的连续折线警告标志提示前方有什么？',
    },
    options: [
      {
        en: 'Slippery oil spill on the road ahead.',
        zh: '前方路面有油污湿滑。',
      },
      {
        en: 'Double bend ahead, first to the left — reduce speed and stay in your lane through the entire winding section.',
        zh: '前方连续弯路（第一个弯向左）——请减速慢行，全程保持在自己车道内切勿超车。',
      },
      {
        en: 'White zig-zag zebra crossing ahead.',
        zh: '前方有白色锯齿线斑马线。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Double Bend Ahead (First to the Left)" warns of two closely spaced reverse curves starting to the left. Keep speed low and never overtake.',
      zh: '“前方反向/连续弯路（先向左弯，Double Bend Left）”提示前方连续转弯且第一弯向左，须减速、稳握方向并严禁超车。',
    },
    btdReference: 'BTD Warning Signs — Double Bend',
    visualId: 'sign-double-bend-left',
    difficulty: 1,
    tags: ['warning-sign', 'double-bend'],
  },
  {
    id: 'WIS-024',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When approaching a stretch of road displaying this "Road Works Ahead" sign (figure shovelling), what hazards must you watch out for?',
      zh: '驶近竖有这块“前方道路施工（工人铲土图案）”警告标志的路段时，必须提防哪些危险？',
    },
    options: [
      {
        en: 'Increased speed limits to clear congestion faster.',
        zh: '为加快疏导拥堵而临时提高的限速。',
      },
      {
        en: 'Free temporary parking inside the coned-off lane.',
        zh: '锥桶围蔽区域内允许免费临时停车。',
      },
      {
        en: 'Workers, construction machinery, loose gravel/uneven surfaces, narrowed lanes, and temporary traffic marshals — slow down early.',
        zh: '施工人员、工程机械进出、碎石湿滑或不平路面、车道收窄及临时交通指挥员——务必提早减速。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'At roadworks zones, expect sudden lane closures, workers near live traffic, temporary signs, and loose debris or steel plates on the road. Slow down well in advance!',
      zh: '施工路段常伴随车道临时封闭改道、工人靠近车流作业、路面铺设钢板或沙石等隐患，必须提前减速并服从现场标志与指挥员引导。',
    },
    btdReference: 'BTD Warning Signs — Road Works',
    visualId: 'sign-road-works',
    difficulty: 1,
    tags: ['warning-sign', 'road-works'],
  },
  {
    id: 'WIS-025',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You see this "Falling Rocks" warning sign beside a steep hillside cutting. What should you do?',
      zh: '你在陡峭山坡切坡路段旁看到这个“注意落石（Falling Rocks）”警告标志。你应该怎么做？',
    },
    options: [
      {
        en: 'Drive cautiously watching the road ahead for fallen stones/earthslips, and avoid stopping or parking along the cliff base.',
        zh: '谨慎驾驶，留意前方路面是否有滚落石块或塌方泥土，切勿在山坡脚下停车逗留。',
      },
      {
        en: 'Park right next to the rock face during heavy rain for shelter.',
        zh: '暴雨时紧靠山崖壁停放躲雨。',
      },
      {
        en: 'Sound your horn continuously to test slope stability.',
        zh: '连续长按喇叭测试山坡稳固度。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: '"Falling Rocks" warns that stones, soil, or branches (especially during heavy rain) may fall onto the carriageway. Scan the road surface carefully and do not linger or park there.',
      zh: '“注意落石”提示尤其在暴雨期间可能有碎石、泥土或断枝滑落至行车道上，应集中注意力观察路面，切勿在该路段停留泊车。',
    },
    btdReference: 'BTD Warning Signs — Falling Rocks',
    visualId: 'sign-falling-rocks',
    difficulty: 1,
    tags: ['warning-sign', 'falling-rocks'],
  },
  {
    id: 'WIS-026',
    category: 'road-signs-warning-info',
    stem: {
      en: 'Near Changi, Paya Lebar, or Tengah airbases/airports, you may encounter this warning sign showing an aircraft silhouette. Why is it placed there?',
      zh: '在樟宜、巴耶利峇或登加机场/空军基地周边道路，常会看到这个印有飞机图案的三角形警告标志。设置它的原因是什么？',
    },
    options: [
      {
        en: 'To direct passengers toward the airport departure drop-off terminal.',
        zh: '为前往机场出发厅送客的车辆指路。',
      },
      {
        en: 'To warn drivers of low-flying aircraft and sudden loud jet noise overhead so they are not startled into swerving or braking abruptly.',
        zh: '警告驾驶者上方有低空飞行飞机及突发巨大轰鸣声，以免受惊猛打方向盘或急刹车。',
      },
      {
        en: 'To indicate that aircraft may taxi across the public road when barriers open.',
        zh: '表示栏杆升起时飞机可能滑行横穿公共马路。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Low-Flying Aircraft" ( triangular warning sign ) prepares motorists for sudden loud aircraft roar or low silhouettes overhead near runways so drivers keep eyes on the road and do not panic.',
      zh: '三角形飞机图案是“注意低空飞机（Low-Flying Aircraft）”警告标志（非机场指路牌！），提醒司机防范头顶突发巨响或低空掠过的飞机，集中注意力握稳方向盘，切勿抬头分心或受惊急刹。',
    },
    cnDriverTrap: {
      en: 'Do NOT confuse a red-bordered TRIANGLE aircraft sign ("Low-Flying Aircraft / Sudden Noise Warning") with a rectangular directional sign to Changi Airport!',
      zh: '切勿把“白底红边三角形飞机标志（注意低空飞机噪音）”误认为“前往机场方向指路牌”（指路牌为绿/蓝底长方形）！',
    },
    btdReference: 'BTD Warning Signs — Low-Flying Aircraft',
    visualId: 'sign-low-flying-aircraft',
    difficulty: 2,
    tags: ['warning-sign', 'low-flying-aircraft', 'sign-trap', 'cn-trap'],
  },
  {
    id: 'WIS-027',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What information does this rectangular blue sign containing a white arrow pointing left convey?',
      zh: '这个蓝底长方形内带水平向左白色箭头的标志传递什么信息？',
    },
    options: [
      {
        en: 'Detour for bicycles only.',
        zh: '仅供脚踏车绕行的通道。',
      },
      {
        en: 'Scenic viewpoint to the left.',
        zh: '左侧设有观景台。',
      },
      {
        en: 'One-way street — all traffic in the cross street flows only in the leftward direction indicated by the arrow.',
        zh: '单行道（One-Way Traffic）——横向街道上的所有车辆仅按箭头所示向左单向行驶。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A rectangular blue sign with a white arrow indicates "One-Way Traffic" flowing in the arrow’s direction.',
      zh: '蓝底长方形白箭头标志属于资讯标志中的“单行道（One-Way Street）”，表明该道路上的车辆全部沿箭头所示方向单向通行。',
    },
    btdReference: 'BTD Information Signs — One-Way Traffic Left',
    visualId: 'sign-one-way-left',
    difficulty: 1,
    tags: ['info-sign', 'one-way-left'],
  },
  {
    id: 'WIS-028',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You enter a two-lane urban street displaying this rectangular blue sign with an upward white arrow ("One-Way Ahead"), and you plan to turn RIGHT at the end of this street. Which lane should you position your car in?',
      zh: '你驶入一条竖有此蓝底长方形向上白箭头（单行道）标志的双车道街道，并打算在街道尽头路口右转。你应该将车提前驶入哪条车道？',
    },
    options: [
      {
        en: 'The right-hand lane, since there is no oncoming traffic on this one-way street.',
        zh: '右侧车道，因为这是单行道没有对向来车，右转应提前靠最右道。',
      },
      {
        en: 'The extreme left-hand lane, then swing right across both lanes at the junction.',
        zh: '最左侧车道，到路口时再一把横跨两条车道右转。',
      },
      {
        en: 'Straddle the broken centre line between both lanes.',
        zh: '骑压两条车道之间的中心虚线行驶。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'On a one-way multi-lane street, move into the left lane to turn left and into the right-hand lane well in advance when intending to turn right!',
      zh: '在多车道单行道上准备右转时，由于右侧车道是同向车道而非对向车道，驾驶者必须提前打右灯变入最右侧车道准备右转，严禁从左道强行横切右转。',
    },
    cnDriverTrap: {
      en: 'Remember: Blue RECTANGLE = One-Way Street (so the extreme right lane flows in YOUR direction — use it to turn right!). Blue CIRCLE = Ahead Only!',
      zh: '再次巩固形状：长方形蓝底白箭头 = 单行道（因此最右侧车道也是顺向车道，右转务必提前靠最右道！）；圆形蓝底白箭头 = 只准直行！',
    },
    btdReference: 'BTD Information Signs — Positioning on One-Way Streets',
    visualId: 'sign-one-way-ahead',
    difficulty: 2,
    tags: ['info-sign', 'one-way-ahead', 'lane-positioning'],
  },
  {
    id: 'WIS-029',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What is the significance of this rectangular blue sign displaying a white inverted-U arrow ("U-TURN")?',
      zh: '这块蓝底长方形内印有白色掉头箭头及“U-TURN”字样的标志具有什么重要法律意义？',
    },
    options: [
      {
        en: 'All vehicles in the rightmost lane are forced to make a U-turn and cannot turn right.',
        zh: '最右侧车道的所有车辆都被强制掉头，不允许右转。',
      },
      {
        en: 'Making a U-turn IS permitted at this junction/opening (provided you are in the rightmost lane and give way to oncoming traffic and pedestrians).',
        zh: '允许在此路口/开口掉头（前提是位于最右侧指定车道，并礼让对向直行/左转来车及行人）。',
      },
      {
        en: 'U-turning vehicles have absolute right of way over oncoming vehicles going straight.',
        zh: '掉头车辆相对于对向直行车辆享有绝对优先通行权。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore, you may ONLY make a U-turn where this blue "U-Turn" sign is displayed! Even where permitted, U-turning vehicles must use the extreme right lane, check clearances, and yield to oncoming vehicles and pedestrians.',
      zh: '在新加坡只有看到这块蓝底“U-TURN”标志才允许掉头！掉头时必须提前进入最右侧车道（左行制下最靠近中央分隔带的是最右道！），并礼让对向来车与过街行人。',
    },
    cnDriverTrap: {
      en: 'Double check which lane U-turns from in Singapore: because you drive on the LEFT, the median divider is on your RIGHT — so U-turns are made from the EXTREME RIGHT lane, curving clockwise to the left carriageway!',
      zh: '双重肌肉记忆校准：① 只有挂了这块蓝牌才能掉头；② 新加坡靠左行驶，中央绿化带在你的右手边，所以掉头必须走最右侧车道，顺时针掉入对面左侧车道！',
    },
    btdReference: 'BTD Information Signs — U-Turn Permitted',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['info-sign', 'u-turn-allowed', 'lht', 'cn-trap'],
  },
  {
    id: 'WIS-030',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When you pass this "Start of Expressway" sign on an entrance slip road, which set of rules immediately applies?',
      zh: '当你在入口匝道经过这块“快速公路起点（Start of Expressway）”标志后，哪套交通规则立即生效？',
    },
    options: [
      {
        en: 'Learner drivers ("L" plate), cyclists, and pedestrians may use the leftmost road shoulder.',
        zh: '挂“L”牌学员车、脚踏车和行人可使用最左侧路肩通行。',
      },
      {
        en: 'Default speed limit becomes 110 km/h and U-turns are allowed at maintenance gaps.',
        zh: '默认限速变为110公里/小时，且可在应急开口掉头。',
      },
      {
        en: 'Expressway rules apply: no stopping/waiting on carriageways or road shoulders (except genuine breakdowns), no reversing, no learners/bicycles/pedestrians, and keep left unless overtaking.',
        zh: '快速公路规则生效：除突发故障外严禁在车道或路肩停车/等候，严禁倒车，禁止学员车/脚踏车/行人进入，且除超车外靠左行驶。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Passing the Expressway sign places you under Singapore’s Road Traffic (Expressway Traffic) Rules: strict ban on stopping on shoulders to take calls/wait, no reversing if an exit is missed, and prohibition of learner vehicles, pedestrians, and cyclists.',
      zh: '驶过快速公路起点牌即适用《快速公路交通规则》：路肩严禁临时停车接电话或等人（仅限紧急抛锚），错过出口严禁倒车，禁止L牌学员车、脚踏车与行人驶入。',
    },
    cnDriverTrap: {
      en: 'Terminology alert: Singapore calls highways "Expressways" (快速公路 — PIE, AYE, ECP, CTE, TPE, SLE, BKE, KJE, KPE, MCE), NOT "Motorways" or "高速公路"!',
      zh: '华文卷高频词：新加坡官方将封闭式高速公路统一称为“快速公路（Expressway）”（如PIE、ECP、CTE），做题看到“快速公路”就是国内的高速公路！',
    },
    btdReference: 'BTD Expressway Signs & Rules — Start of Expressway',
    visualId: 'sign-expressway-start',
    difficulty: 1,
    tags: ['info-sign', 'expressway-start', 'expressway-rules', 'cn-trap'],
  },
  {
    id: 'WIS-031',
    category: 'road-signs-warning-info',
    stem: {
      en: 'Why must you deliberately glance at your speedometer when leaving an expressway past this "End of Expressway" sign?',
      zh: '驶离快速公路经过这块“快速公路终点（End of Expressway）”标志时，为什么必须主动低头查看车速表？',
    },
    options: [
      {
        en: 'After prolonged high-speed driving, 60–70 km/h feels deceptively slow, so you can easily exceed the 50 km/h (or posted) speed limit of the ordinary road ahead.',
        zh: '长时间高速巡航后会产生速度麻痹（觉得60–70 km/h很慢），极易在不知不觉中超过前方普通道路50公里/小时（或标志所示）的限速。',
      },
      {
        en: 'Because your odometer resets automatically at expressway exits.',
        zh: '因为里程表会在快速公路出口自动归零。',
      },
      {
        en: 'Because minimum speed increases to 80 km/h after leaving the expressway.',
        zh: '因为驶离快速公路后最低限速会提高到80公里/小时。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'BTT explicitly tests "speed adaptation" (velocitation): after cruising at 80–90 km/h on an expressway, drivers underestimate their actual speed when entering a 50 km/h road with traffic lights and pedestrians. Always check your speedometer!',
      zh: 'BTT必考“高速适应错觉”：在80–90 km/h的快速公路开久了，刚下匝道进入50 km/h普通街道时体感觉得车很慢，实则严重超速！因此下高速必须看车速表确认车速。',
    },
    cnDriverTrap: {
      en: 'Exiting Singapore expressways is via a LEFT-side deceleration lane — brake AFTER entering the left deceleration lane (not on the main expressway!) and check your speedometer past End of Expressway!',
      zh: '新加坡下快速公路走的是最【左侧】减速车道：进入左侧减速道后再踩刹车降速，驶过终点牌立即瞄一眼车速表防超50 km/h！',
    },
    btdReference: 'BTD Expressway Driving — Leaving Expressway & Speed Perception',
    visualId: 'sign-expressway-end',
    difficulty: 2,
    tags: ['info-sign', 'expressway-end', 'speed-perception'],
  },
  {
    id: 'WIS-032',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You are approaching an active "ERP" (Electronic Road Pricing) overhead gantry at 8:58 am and realise you forgot to insert a CashCard / have insufficient balance, or ERP turns free at 9:00 am. What MUST you do?',
      zh: '早上8:58你驶近正在收费的“ERP”（电子道路收费）龙门架，突然发现忘插储值卡/余额不足（或差2分钟到9:00免费）。你必须怎么做？',
    },
    options: [
      {
        en: 'Pull onto the road shoulder 50 metres before the ERP gantry and wait 2 minutes until 9:00 am.',
        zh: '在ERP龙门架前50米的路肩停靠等待2分钟，熬到9:00免费再过。',
      },
      {
        en: 'Continue driving smoothly through the ERP gantry at normal safe speed — never slow down crawl, stop, or reverse before a gantry (you can settle any ERP charge online later).',
        zh: '保持正常安全车速平顺驶过ERP龙门架——严禁在龙门架前龟速慢行、停车等待或倒车（事后可通过网上或AXS补缴费用）。',
      },
      {
        en: 'Brake hard and swerve across chevron markings into an adjacent side road.',
        zh: '急刹并跨越导流V形斑马线强行变道逃离。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Stopping, waiting on shoulders, crawling, or reversing before an ERP gantry causes severe rear-end crashes and is a heavily enforced traffic offence! Drive straight through normally and pay the ERP fee + small admin fee (or auto-payment via OBU/EZ-Pay) afterwards.',
      zh: '在ERP龙门架前停车凑免费时间、龟速蠕行、倒车或压导流线逃费极易引发恶性追尾，属交警严打违章！即使没插卡也必须正常开过去，事后在OneMotoring线上补缴即可。',
    },
    cnDriverTrap: {
      en: 'Unlike highway toll plazas in China with physical boom gates (ETC/人工车道), Singapore ERP gantries are 100% barrier-free overhead gantries at full road speed! NEVER brake or stop under an ERP gantry!',
      zh: '新加坡ERP完全没有国内高速收费站的抬杆道闸！它是全速无感通过的头顶龙门架，千万别像进ETC车道那样一脚急刹减速，更严禁在路边停车等免费时段！',
    },
    btdReference: 'BTD Information Signs — ERP Gantry Rules',
    visualId: 'sign-erp-gantry',
    difficulty: 2,
    tags: ['info-sign', 'erp-gantry', 'no-stopping', 'cn-trap'],
  },
  {
    id: 'WIS-033',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What is a "Silver Zone" indicated by this distinctive zone sign in Singapore residential estates?',
      zh: '新加坡组屋住宅区常见的这块“Silver Zone（乐龄安全区）”标志代表什么区域？',
    },
    options: [
      {
        en: 'A VIP priority parking zone reserved for silver-coloured diplomatic cars.',
        zh: '专为外交银色礼宾车保留的贵宾停车区。',
      },
      {
        en: 'An industrial silver-recycling hub where heavy lorries have right of way.',
        zh: '重型货车享有优先权的工业区路段。',
      },
      {
        en: 'A traffic-calmed neighbourhood zone with a high proportion of senior residents, featuring reduced speed limits (typically 40 km/h or lower as signed) and narrower chicanes.',
        zh: '年长居民比例较高的社区交通宁静区，设有更低限速（通常为40公里/小时或按标志更低）及收窄减速曲道等设施。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Silver Zones are LTA-designed road safety zones in estates with many elderly residents, featuring lowered speed limits (40 km/h, or 30 km/h where signed), road humps, chicanes, and two-stage pedestrian crossings.',
      zh: 'Silver Zone（乐龄安全区）是陆交局在年长居民密集社区设立的道路安全区，通过限速40 km/h（部分路段标示30 km/h）、S形曲道、路隆及分段过街安全岛保护老人安全。',
    },
    cnDriverTrap: {
      en: 'Unique Singapore road term! "Silver" = silver-haired senior citizens (乐龄人士). Whenever you see "Silver Zone" in BTT, immediately think: Elderly pedestrians + 40 km/h reduced speed limit + extra patience!',
      zh: '新加坡特色必考词！“Silver”指银发族（乐龄老人），BTT看到“Silver Zone”秒选：限速降至40 km/h（或标志更低）+ 注意缓慢过街的年长行人！',
    },
    btdReference: 'BTD Zone Signs — Silver Zone (40 km/h)',
    visualId: 'sign-silver-zone',
    difficulty: 1,
    tags: ['zone-sign', 'silver-zone', '40kmh', 'elderly', 'cn-trap'],
  },
  {
    id: 'WIS-034',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When entering a "School Zone" in Singapore (marked by red high-skid-resistance road surfacing and School Zone signs), what speed limit and precaution must you observe?',
      zh: '驶入新加坡“School Zone（学校安全区）”（通常铺设红色防滑路面并立有学校区标志）时，应遵守什么限速和安全规定？',
    },
    options: [
      {
        en: 'Observe the reduced 40 km/h speed limit (especially when the sign’s amber lights flash during school hours), avoid overtaking, and watch keenly for children.',
        zh: '遵守40公里/小时的低限速规定（尤其在上下学时段标志黄灯闪烁时），禁止超车并高度警惕过街学童。',
      },
      {
        en: 'Maintain 60 km/h unless a school teacher steps onto the carriageway with a flag.',
        zh: '除非老师举旗走到路中央，否则保持60公里/小时行驶。',
      },
      {
        en: 'Sound your horn before every pedestrian crossing to alert schoolchildren.',
        zh: '在每条人行横道前按喇叭提醒学生让路。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Singapore School Zones feature bright red road patches to alert drivers visually and enforce a 40 km/h speed limit when the amber lights on the School Zone sign are flashing (and cautious low speed around school gates at all times).',
      zh: '新加坡学校区域（School Zone）铺有醒目的红色防滑路面提醒司机减速，当学校区限速牌上的琥珀色黄灯闪烁时，法定最高限速降至40公里/小时，且严禁超车或乱鸣笛。',
    },
    cnDriverTrap: {
      en: 'China school zones often post 30 km/h; Singapore School Zones & Silver Zones standardly test 40 km/h (plus +2 extra DIPS demerit points for offences committed inside)!',
      zh: '数字对比：国内学校门口常见限速30 km/h；新加坡BTT学校区（School Zone）标准限速为 40 km/h（铺鲜艳红路面+闪黄灯），且区内违章一律额外加扣2分！',
    },
    btdReference: 'BTD Zone Signs — School Zone (40 km/h & Red Surface)',
    visualId: 'sign-school-zone',
    difficulty: 1,
    tags: ['zone-sign', 'school-zone', '40kmh', 'red-surface', 'cn-trap'],
  },
  {
    id: 'WIS-035',
    category: 'road-signs-warning-info',
    stem: {
      en: 'During a sudden torrential rainstorm on an expressway, you see motorcyclists gathered at a paved bay marked with this "Rain Shelter for Motorcyclists" sign under a flyover. You are driving a car with poor wiper visibility. May you stop under the flyover?',
      zh: '快速公路突发倾盆暴雨，你看到高架天桥下设有这块“摩托车避雨亭（Rain Shelter）”标志的港湾内停着摩托车。你开着小汽车觉得雨大看不清，可以把车停在天桥下避雨吗？',
    },
    options: [
      {
        en: 'Yes, cars may share the road shoulder under the flyover until the rain subsides.',
        zh: '可以，小汽车可以停在天桥下的路肩共同避雨，等雨小再走。',
      },
      {
        en: 'No — cars MUST NOT stop under flyovers or on road shoulders for rain; switch on dipped headlights, slow down safely, or exit the expressway legally if visibility is too poor.',
        zh: '绝对不可以——小汽车严禁在天桥下或路肩停车避雨；应开启近光大灯、减速慢行，若实在看不清则从合法出口驶离快速公路。',
      },
      {
        en: 'Yes, if you switch on your hazard lights and stay inside the car.',
        zh: '可以，只要打开双闪灯且人留在车内即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Designated paved rain shelters off expressway shoulders are strictly for motorcyclists so riders do not block live lanes or shoulders. Cars (and even motorcycles on live lanes/unpaved shoulders) MUST NEVER stop under overhead bridges/flyovers during rain!',
      zh: '天桥旁专门辟出的铺装避雨湾仅供摩托车骑士避雨！小汽车严禁在天桥下、隧道内或路肩停车避雨（开启双闪也违法且极易造成连环追尾）；雨大应开近光灯减速或下高速。',
    },
    cnDriverTrap: {
      en: 'High-frequency BTT exam question! Even motorcyclists are ONLY allowed in designated paved Rain Shelter bays — stopping on the main road shoulder or lanes under an overhead bridge blocks traffic and causes fatal pile-ups.',
      zh: 'BTT高频原题考点！汽车绝对禁止在天桥下停靠避雨；即便是摩托车，也只能停进设有此标志的专用避雨港湾内，严禁占道停在桥下主路或普通路肩上！',
    },
    btdReference: 'BTD Expressway Signs — Rain Shelter for Motorcyclists',
    visualId: 'sign-rain-shelter-motorcyclists',
    difficulty: 2,
    tags: ['info-sign', 'rain-shelter', 'expressway', 'wet-weather', 'cn-trap'],
  },
  {
    id: 'WIS-036',
    category: 'road-signs-warning-info',
    stem: {
      en: 'How does this blue rectangular "Dead End / No Through Road" sign (white stem topped by a red horizontal bar) differ from a circular red "No Entry" sign?',
      zh: '这块蓝底长方形内带白竖杆顶红横条的“此路不通/死胡同（No Through Road）”标志，与圆形红底白杠“禁止驶入（No Entry）”标志有何区别？',
    },
    options: [
      {
        en: 'They mean the exact same thing — entering either road is an immediate offence.',
        zh: '两者意思完全相同——驶入任何一条都属当场违章。',
      },
      {
        en: '"No Through Road" allows buses to pass through to the next main road, whereas cars cannot.',
        zh: '“此路不通”允许巴士穿行至下一条主干道，仅小汽车不能通过。',
      },
      {
        en: '"No Through Road" informs you the street has no exit at the far end, though you MAY legally enter to reach properties along it; "No Entry" prohibits entering at all.',
        zh: '“此路不通（死胡同）”仅提示道路尽头没有出口，但你仍可合法驶入前往沿线住宅或建筑；而“禁止驶入（No Entry）”则严禁任何车辆从该口进入。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT distinction! The blue rectangular T-bar sign is an INFORMATION sign meaning cul-de-sac / dead end (entry allowed for access). The red disc with white bar is a PROHIBITORY "No Entry" sign (illegal to enter).',
      zh: 'BTT经典对比题！蓝底长方形红顶T字牌是资讯标志“死胡同/此路不通”，允许车辆驶入接人或去沿途单位（只是尽头不通需原路返回）；红圆白横杠才是严禁驶入的禁令标志！',
    },
    cnDriverTrap: {
      en: 'English BTT vocabulary note: "Cul-de-sac" = "No Through Road" = "Dead-end street" (此路不通/死胡同) — identical in meaning to China’s blue rectangular 此路不通 sign!',
      zh: '英文卷高频生词破译：考题里若出现法语借词“Cul-de-sac”，指的就是“死胡同 / 此路不通（Dead-end / No Through Road）”！',
    },
    btdReference: 'BTD Information Signs — No Through Road vs No Entry',
    visualId: 'sign-dead-end',
    difficulty: 2,
    tags: ['info-sign', 'dead-end', 'no-entry-comparison'],
  },
  {
    id: 'WIS-037',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When driving past a hospital indicated by this "H" hospital sign, what driving behaviour is expected?',
      zh: '驾车经过立有此“H”（医院）标志的区域时，应当保持怎样的驾驶行为？',
    },
    options: [
      {
        en: 'Drive quietly without sounding your horn unnecessarily, keep speed low, and stay alert for emergency ambulances and frail patients.',
        zh: '保持安静驾驶、切勿不必要地鸣笛，减速慢行，并随时注意进出的救护车及行动缓慢的病患。',
      },
      {
        en: 'Use the ambulance entrance lane if main traffic is congested.',
        zh: '若主路拥堵可借用救护车专用通道通行。',
      },
      {
        en: 'Switch on hazard lights while passing the hospital gate.',
        zh: '经过医院大门时开启双闪灯致意。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Near hospitals, refrain from horn noise, give immediate priority to ambulances with sirens/flashing beacons, and watch out for patients or elderly visitors crossing slowly.',
      zh: '途经医院周边应保持安静避免鸣笛惊扰病患，主动礼让鸣笛闪灯的救护车，并留意缓慢过街的病人及家属。',
    },
    btdReference: 'BTD Information Signs — Hospital',
    visualId: 'sign-hospital',
    difficulty: 1,
    tags: ['info-sign', 'hospital', 'courtesy'],
  },
  {
    id: 'WIS-038',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does this blue square sign displaying a large white letter "P" indicate?',
      zh: '这块蓝底方牌中央印有白色大写字母“P”的标志表示什么？',
    },
    options: [
      {
        en: 'Police station ahead — mandatory document check.',
        zh: '前方警察局——强制证件检查。',
      },
      {
        en: 'Designated parking place / carpark (subject to any vehicle type or coupon/electronic parking rules displayed).',
        zh: '指定停车场或泊车处（须遵守附设牌标明的准停车型或电子收费规定）。',
      },
      {
        en: 'Probationary ("P" plate) drivers lane only.',
        zh: '仅限新手实习期（P牌）车辆行驶的车道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The white "P" on a blue square indicates a designated Parking area or carpark entrance.',
      zh: '蓝底白字“P”为停车场/允许泊车区（Parking）资讯标志，停放时留意下方附加牌所示的车型（如汽车、重车或摩托车）及时段规定。',
    },
    btdReference: 'BTD Information Signs — Parking',
    visualId: 'sign-parking',
    difficulty: 1,
    tags: ['info-sign', 'parking'],
  },
  {
    id: 'WIS-039',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You are driving a private car (or private-hire vehicle) and your friend is waiting under this "Taxi Stand" sign in the CBD. Can you pull into the taxi stand for 10 seconds to pick them up?',
      zh: '你驾驶私家车（或私召车）经过市中心，朋友正站在这块“德士站（Taxi Stand）”标志下等你。你可以驶入德士站停10秒接他上车吗？',
    },
    options: [
      {
        en: 'Yes, picking up a passenger who is already standing at the kerb is allowed under 30 seconds.',
        zh: '可以，只要乘客已在路边等候且30秒内接走即合法。',
      },
      {
        en: 'Yes, outside of weekday bus lane hours.',
        zh: '可以，只要不在工作日巴士道限行时段内即可。',
      },
      {
        en: 'No — private cars and private-hire cars are strictly prohibited from stopping, waiting, or picking up/alighting passengers at designated Taxi Stands.',
        zh: '不可以——私家车及网约私召车一律严禁在专用德士站（Taxi Stand）内停车、等候或上下客。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore, Taxi Stands are reserved exclusively for licensed public taxis! Private cars (and PHVs like GrabCars) stopping at a Taxi Stand commit an LTA offence — always use a general Pick-Up/Drop-Off bay instead.',
      zh: '在新加坡，挂有“Taxi Stand”标志的德士站仅供持牌公共德士（出租车）停靠！私家车哪怕只停10秒上下客也会被LTA电眼罚款，必须去普通Pick-up/Drop-off点接人。',
    },
    cnDriverTrap: {
      en: 'Real-life Singapore fine magnet! Many newcomers drive into mall/MRT "Taxi Stand" bays thinking it is a general passenger drop-off bay — look specifically for "Pick-Up / Drop-Off Point" signs!',
      zh: '新移民最容易交学费的现实罚单王！新加坡商场和地铁站把“Taxi Stand（仅限出租车）”与“Pick-Up/Drop-Off（私家车/网约车上下客点）”分得极清，私家车进Taxi Stand必被拍！',
    },
    btdReference: 'BTD Information Signs & Stopping Restrictions — Taxi Stand',
    visualId: 'sign-taxi-stand',
    difficulty: 2,
    tags: ['info-sign', 'taxi-stand', 'no-stopping', 'cn-trap'],
  },
  {
    id: 'WIS-040',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When passing a roadside bus bay marked with this "Bus Stop" sign where a public bus is stationary, what two hazards should you specifically anticipate?',
      zh: '驾车经过立有此“巴士站（Bus Stop）”标志且有公共巴士停靠的路段时，你应当重点预判哪两类风险？',
    },
    options: [
      {
        en: 'Pedestrians stepping out suddenly from in front of or behind the bus, AND the bus signalling right to pull out back into the traffic lane.',
        zh: '行人突然从巴士车头或车尾盲区走出横穿马路，以及巴士打右转向灯起步驶回行车道。',
      },
      {
        en: 'The bus reversing rapidly along the main road.',
        zh: '巴士在主干道上高速倒车。',
      },
      {
        en: 'Private cars legally parked inside the yellow bus bay box.',
        zh: '合法停放在黄色巴士站方格内的私家车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At bus stops: (1) alighting passengers often rush across the road from the front blind spot of the bus; (2) under Singapore’s "Give Way to Exiting Buses" scheme and courtesy rules, watch for the bus signalling right to pull out from the left bay!',
      zh: '经过巴士站有两大高频考点：① 刚下车的乘客常从巴士车头盲区突然冲出马路；② 巴士停在左侧港湾，起步出站时会打右灯向右并回主道，后车应减速礼让巴士出站！',
    },
    btdReference: 'BTD Information Signs & Bus Stop Safety',
    visualId: 'sign-bus-stop',
    difficulty: 2,
    tags: ['info-sign', 'bus-stop', 'pedestrians', 'give-way-to-bus'],
  },
  {
    id: 'WIS-041',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What does a flashing yellow/amber beacon light installed at a junction, slip road, or hazard point instruct you to do?',
      zh: '安装在路口、转弯辅道或危险点位的闪烁琥珀色黄灯（Flashing Amber Beacon）指示驾驶者怎么做？',
    },
    options: [
      {
        en: 'Accelerate quickly before the beacon turns solid red.',
        zh: '在信号灯变成常亮红灯前加速抢行通过。',
      },
      {
        en: 'Proceed with caution — slow down, watch out for cross traffic or pedestrians, and give way before moving on safely.',
        zh: '谨慎通行——减速慢行，注意观察横向来车或过街行人，按规定让行确认安全后再通过。',
      },
      {
        en: 'Stop permanently because the road ahead is closed to all vehicles.',
        zh: '完全停下不得前进，因为前方道路已封闭。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A standalone flashing amber beacon never turns red — it is a continuous warning signal telling drivers to slow down, exercise heightened caution, and give way to pedestrians and main-road traffic.',
      zh: '独立闪烁的琥珀色黄灯警示器（不会变红灯）代表“注意危险、减速让行”，驾驶者必须放慢车速，礼让行人或优先方向车辆后再安全通行。',
    },
    btdReference: 'BTD Signals & Warning Beacons — Flashing Amber Beacon',
    visualId: 'sign-amber-beacon',
    difficulty: 1,
    tags: ['warning-beacon', 'amber-beacon', 'give-way'],
  },
  {
    id: 'WIS-042',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You are driving at night and see a triangular warning sign ahead, followed by a sharp right bend. Why must you avoid using high-beam headlights if an oncoming car rounds the bend?',
      zh: '夜间行驶看到前方“向右急转弯”警告标志，若此时对向有车辆转弯驶来，为什么你必须立即关闭远光灯切换为近光灯？',
    },
    options: [
      {
        en: 'High beams drain battery voltage needed for power steering.',
        zh: '远光灯会消耗转向助力所需的电瓶电压。',
      },
      {
        en: 'High beams reflect off road humps only.',
        zh: '远光灯只会照射在路隆上。',
      },
      {
        en: 'On a right-hand bend in left-hand traffic, your headlights sweep directly across the oncoming driver’s eyes, dazzling them and risking a head-on crash.',
        zh: '在左行制道路上向右转弯时，你的远光灯束会直接扫射对向司机眼睛造成炫目致盲，极易引发迎头相撞。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore’s left-hand traffic, rounding a right bend points your headlights straight toward oncoming traffic in the outer lane. Dip your headlights immediately so you do not dazzle oncoming drivers!',
      zh: '在左行制下过右弯时，车头灯光会直射外侧对向来车司机的眼睛；必须提前切换为近光灯（Dipped headlights），防止对方眩目失控冲入你方车道。',
    },
    btdReference: 'BTD Night Driving & Bends',
    visualId: 'sign-sharp-bend-right',
    difficulty: 2,
    tags: ['sharp-bend-right', 'night-driving', 'dipped-headlights', 'lht'],
  },
  {
    id: 'WIS-043',
    category: 'road-signs-warning-info',
    stem: {
      en: 'At a junction displaying this blue "U-Turn" permitted sign, a pedestrian is crossing the road on the far side and an oncoming car is approaching straight through. Who has right of way?',
      zh: '在设有此蓝底“允许掉头（U-TURN）”标志的路口（无专属掉头绿箭头保护时），对面有直行车辆驶来且有行人正在过街。谁享有优先通行权？',
    },
    options: [
      {
        en: 'Both the oncoming vehicle and the crossing pedestrian have priority — the U-turning vehicle must wait until both are clear.',
        zh: '对向直行车辆与过街行人都享有优先权——掉头车辆必须停车等待双方全部安全通过后方可掉头。',
      },
      {
        en: 'The U-turning vehicle has priority because a blue sign is mandatory.',
        zh: '掉头车辆享有优先权，因为蓝色标志具有强制优先力。',
      },
      {
        en: 'Whoever flashes their headlights first has right of way.',
        zh: '谁先闪远光灯谁就享有优先通行权。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The blue "U-Turn" sign merely PERMITS U-turning at that spot; it does NOT grant priority over oncoming straight/left-turning vehicles or pedestrians crossing the road.',
      zh: '蓝底长方形“U-TURN”只是解除默认禁令“允许在此掉头”，绝不赋予抢行特权！掉头车辆转弯轨迹最大、速度最慢，必须礼让所有对向直行车、左转车及行人。',
    },
    btdReference: 'BTD U-Turn Priority Rules',
    visualId: 'sign-u-turn-allowed',
    difficulty: 2,
    tags: ['u-turn-allowed', 'right-of-way', 'junction'],
  },
  {
    id: 'WIS-044',
    category: 'road-signs-warning-info',
    stem: {
      en: 'While descending a steep flyover ramp marked with this steep-descent warning sign, why is depressing the clutch pedal (or selecting Neutral) for a long stretch strictly dangerous?',
      zh: '在标有“陡坡下行”标志的长斜坡下坡时，为什么长时间踩下离合器踏板（或挂空挡滑行）极其危险？',
    },
    options: [
      {
        en: 'It causes the car horn to disconnect.',
        zh: '会导致车辆喇叭断电失效。',
      },
      {
        en: 'Disengaging the engine removes engine braking, causing the car to pick up excessive speed under gravity and reducing steering/braking control.',
        zh: '切断发动机动力连接会完全丧失发动机制动（牵阻）作用，使车辆在重力作用下越溜越快，降低转向和制动控制力。',
      },
      {
        en: 'It locks the rear wheels immediately.',
        zh: '会导致后轮瞬间抱死。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Coasting downhill with the clutch depressed or gear in Neutral eliminates engine braking ("free-wheeling"), making the car accelerate uncontrollably and overloading the footbrakes.',
      zh: '下坡踩死离合器或挂空挡滑行（Coasting / Free-wheeling）会彻底失去发动机牵阻制动，车速会随重力急剧失控飙升并烧毁脚刹，是BTT和路考绝对禁止的危险动作！',
    },
    btdReference: 'BTD Steep Descent — No Coasting Rule',
    visualId: 'sign-steep-descent',
    difficulty: 2,
    tags: ['steep-descent', 'coasting', 'clutch-control'],
  },
  {
    id: 'WIS-045',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You see this pedestrian-crossing warning sign around a slight curve, and a van in the left lane has already stopped before the crossing even though you cannot see any pedestrian yet. What MUST you do?',
      zh: '你在微弯路段看到“前方人行横道”警告牌，此时左道一辆货车已在横道线前停下，尽管你的视角还没看到有行人。你必须怎么做？',
    },
    options: [
      {
        en: 'Overtake the stationary van briskly in the right lane while sounding your horn.',
        zh: '按着喇叭从右侧车道快速超越那辆停下的货车。',
      },
      {
        en: 'Maintain 50 km/h unless a pedestrian appears directly in front of your bonnet.',
        zh: '只要自己车头正前方没看到人就保持50公里/小时通过。',
      },
      {
        en: 'Slow down and stop behind the stop/give-way line — never overtake a vehicle stopped at a pedestrian crossing, as a pedestrian is likely hidden behind the van!',
        zh: '立即减速并在标线后停车——绝对严禁超越在人行横道前停让的车辆，因为极可能有行人正被货车遮挡着过马路！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'One of the deadliest real-world and BTT scenarios ("screened pedestrian hazard"): if a vehicle in an adjacent lane slows or stops at a pedestrian crossing, NEVER pass it — a child or pedestrian is almost certainly walking out from in front of that vehicle!',
      zh: '俗称“鬼探头”的BTT必考保命铁律：看到相邻车道有车在斑马线前减速或停下，100%要跟着减速停车，严禁超车通过！被旁车车头挡住的盲区里极大概率正有行人走过来！',
    },
    cnDriverTrap: {
      en: 'In left-hand traffic, a stopped bus or van in the LEFT lane screens pedestrians stepping off the LEFT kerb straight toward your right lane — stop immediately behind the line!',
      zh: '左行制“鬼探头”方位：左车道停下的巴士或大货车恰好挡住从左侧人行道迈下斑马线的行人，此时你在右道不停车直接冲过去必出大祸！',
    },
    btdReference: 'BTD Pedestrian Crossings — Never Overtake Stopped Vehicles',
    visualId: 'sign-pedestrian-crossing-ahead',
    difficulty: 3,
    tags: ['pedestrian-crossing', 'blind-spot', 'no-overtaking'],
  },
  {
    id: 'WIS-046',
    category: 'road-signs-warning-info',
    stem: {
      en: 'How can you distinguish a "Two-Way Traffic Ahead" warning sign from a "Pass Either Side" mandatory sign?',
      zh: '如何区分“前方双向交通（Two-Way Traffic）”警告标志与“两侧通行（Pass Either Side）”强制标志？',
    },
    options: [
      {
        en: '"Two-Way Traffic" is a white red-bordered triangle with one up arrow and one down arrow; "Pass Either Side" is a blue circle with two downward-angled arrows.',
        zh: '“双向交通”是白底红边三角形配一上一下箭头；“两侧通行”是蓝底圆牌配左右两条斜向下白箭头。',
      },
      {
        en: 'Both are red circles with horizontal bars.',
        zh: '两者都是红圈白横杠。',
      },
      {
        en: '"Two-Way Traffic" is a green square, whereas "Pass Either Side" is an octagon.',
        zh: '“双向交通”是绿底方牌，而“两侧通行”是八角形。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Shape and colour tell the whole story: Red-bordered white triangle + opposite vertical arrows = Warning of oncoming traffic ahead. Blue circle + twin downward-angled arrows = Pass on either side of a refuge island.',
      zh: '一看形状颜色、二看箭头方向：红边白三角+一上一下反向箭头 = 警告前方双向来车；蓝圆牌+左右斜向下双箭头 = 分界岛两侧均可同向通行。',
    },
    btdReference: 'BTD Sign Comparison — Two-Way vs Split-Way',
    visualId: 'sign-two-way-traffic',
    difficulty: 2,
    tags: ['two-way-traffic', 'split-way', 'sign-comparison'],
  },
  {
    id: 'WIS-047',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What is the main purpose of three-stage chicanes (gentle S-curbs) and pinch points inside a Singapore "Silver Zone"?',
      zh: '在新加坡“Silver Zone（乐龄安全区）”内设置S形曲道（Chicanes）和路面局部收窄点（Pinch points）的主要目的是什么？',
    },
    options: [
      {
        en: 'To let learner drivers practise slalom drifting on public streets.',
        zh: '供驾校学员在公共街道上练习绕桩。',
      },
      {
        en: 'To physically encourage motorists to keep speeds low (~40 km/h or below) and shorten the crossing distance for elderly pedestrians.',
        zh: '通过道路几何设计自然引导车辆保持低速（40公里/小时或以下），并缩短年长行人横过马路的距离。',
      },
      {
        en: 'To block fire engines and public buses from entering residential estates.',
        zh: '阻止消防车和公共巴士进入住宅区。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Silver Zone road engineering (chicanes, pinch points, central two-stage refuge islands, and 40 km/h limits) naturally calms vehicle speeds and lets seniors cross one direction of traffic at a time.',
      zh: '乐龄安全区利用S形曲道、路口收窄点和两段式中央安全岛，既能物理压低车速，又能让腿脚不便的老人分两段每次只看单向车流安全过街。',
    },
    btdReference: 'BTD Silver Zones — Traffic Calming Features',
    visualId: 'sign-silver-zone',
    difficulty: 2,
    tags: ['silver-zone', 'traffic-calming', 'elderly'],
  },
  {
    id: 'WIS-048',
    category: 'road-signs-warning-info',
    stem: {
      en: 'While driving through a School Zone at 1:00 pm on a weekday, the amber lights mounted on the "School Zone 40 km/h" sign are FLASHING. What must you do?',
      zh: '工作日下午1:00放学时段驶经学校区时，“School Zone 40”标志上的琥珀色黄灯正在闪烁。你必须怎么做？',
    },
    options: [
      {
        en: 'Come to a complete halt behind the sign until the lights stop flashing at 2:00 pm.',
        zh: '在标志前完全停车等待，直到下午2:00黄灯停止闪烁。',
      },
      {
        en: 'Drive at 50 km/h because 40 km/h is merely an advisory suggestion.',
        zh: '按50公里/小时行驶，因为40公里/小时只是建议车速。',
      },
      {
        en: 'Keep your speed at or below 40 km/h and stay extra alert for schoolchildren crossing or boarding buses.',
        zh: '严格将车速控制在40公里/小时或以下，并高度警惕过街或上下校车的学生。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'When the twin amber lights on a School Zone speed limit sign are flashing, the 40 km/h maximum speed limit is actively enforced — exceeding it carries speeding fines and enhanced demerit point penalties!',
      zh: '学校区标志上的黄灯闪烁时，40 km/h法定限速强制生效！在学校区或乐龄区超速违章在新加坡还会面临加重的违章记分与罚款处罚。',
    },
    btdReference: 'BTD School Zone — Flashing Amber Lights & 40 km/h Limit',
    visualId: 'sign-school-zone',
    difficulty: 2,
    tags: ['school-zone', 'flashing-amber', '40kmh'],
  },
  {
    id: 'WIS-049',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You see this crossroads warning sign ahead on a quiet minor estate road with NO traffic lights, NO Stop sign, and NO Give Way sign at any arm of the intersection. Which general priority rule applies?',
      zh: '你在安静的小区支路上看到“前方十字路口”警告牌，到达路口时发现四面既无红绿灯，也无任何“STOP”或“GIVE WAY”标志标线。此时适用哪条通用让行规则？',
    },
    options: [
      {
        en: 'Slow down, approach with caution, and give way to any vehicle approaching from your RIGHT.',
        zh: '减速谨慎驶近，并向来自你右侧（右手边）的所有车辆让路。',
      },
      {
        en: 'Give way to vehicles approaching from your LEFT.',
        zh: '向来自你左侧的车辆让路。',
      },
      {
        en: 'The heavier or wider vehicle automatically has right of way.',
        zh: '车身更重或更宽的车辆自动享有先行权。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At an uncontrolled intersection in Singapore (left-hand traffic), the golden rule is GIVE WAY TO TRAFFIC ON YOUR RIGHT!',
      zh: '在新加坡无信号灯、无标志标线控制的无管制路口（Uncontrolled junction），黄金法则是“让右原则（Give way to traffic from the RIGHT）”！',
    },
    cnDriverTrap: {
      en: 'Interestingly, BOTH China ("让右原则") and Singapore ("Give way to the right") share "yield to the right" at uncontrolled crossroads — though for completely different geometric reasons! Easy rule to lock in: Uncontrolled = Yield Right!',
      zh: '巧合记忆点：无管制十字路口新加坡也是“让右原则（Give way to the right）”！因为新加坡靠左开，最先跟你发生冲突的正是从右边开出来的车，牢记“无灯无牌先让右”！',
    },
    btdReference: 'BTD Warning Signs & Uncontrolled Crossroads Rule',
    visualId: 'sign-crossroads',
    difficulty: 2,
    tags: ['crossroads', 'uncontrolled-junction', 'give-way-right'],
  },
  {
    id: 'WIS-050',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You pass this slippery-road warning sign on an oily damp stretch and the rear of your car begins to skid to the left. What is the textbook corrective response?',
      zh: '你在潮湿油滑路段经过“路面湿滑”标志后，车尾突然向左发生侧滑甩尾。教科书级的标准修正动作是什么？',
    },
    options: [
      {
        en: 'Slam the footbrake to the floor and steer sharply to the right.',
        zh: '一脚把刹车踩到底，同时猛向右反打死方向盘。',
      },
      {
        en: 'Ease off the accelerator smoothly without slamming the brakes, and steer gently in the direction of the skid (to the left) until grip recovers.',
        zh: '平缓松开油门、切忌猛踩刹车，顺着车尾侧滑方向（向左）轻柔修正方向盘，直到恢复抓地力。',
      },
      {
        en: 'Pull up the handbrake immediately to lock the rear axle.',
        zh: '立即拉起手刹锁死后轮。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'BTT skidding rule: NEVER slam the brakes! Ease off the accelerator and steer into the direction the rear is skidding (if the rear slides left, steer left) to realign the car.',
      zh: 'BTT侧滑急救铁律：千万别猛踩刹车或拉手刹！应松开油门，车尾往哪边甩就顺着往哪边打方向（车尾向左滑就向左修正方向盘），待车身回正恢复抓地力。',
    },
    btdReference: 'BTD Defensive Driving & Slippery Road — Skidding Recovery',
    visualId: 'sign-slippery-road',
    difficulty: 3,
    tags: ['slippery-road', 'skidding', 'hazard-recovery'],
  },
  {
    id: 'WIS-051',
    category: 'road-signs-warning-info',
    stem: {
      en: 'While approaching this T-junction warning sign along the terminating stem road, a vehicle on the main through road is signalling left as if to turn into your road. Should you pull out immediately in front of it?',
      zh: '你沿支路驶近“丁字路口”，看到横向主干道右侧驶来的一辆车打着左转向灯似乎要拐进你的支路。你应该立刻起步冲到它前面汇入主路吗？',
    },
    options: [
      {
        en: 'Yes, a left indicator legally obliges that driver to turn into your side road.',
        zh: '应该，对方打了左转向灯就有法定义务必须拐进支路。',
      },
      {
        en: 'Yes, if you flash your headlights first to claim priority.',
        zh: '应该，只要你先闪远光灯宣示路权即可。',
      },
      {
        en: 'No — wait until the vehicle actually slows down and begins turning, as its indicator might have been left on accidentally or meant for a stop just beyond the junction.',
        zh: '不可以——必须等到确认该车真正减速并开始转入支路后再行动，因为对方可能忘关转向灯，或其实是打算在路口后方靠左停车！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT defensive driving trap! Never rely solely on another vehicle’s turn signal when pulling out of a T-junction — if they forgot to cancel their signal and go straight, pulling out causes a T-bone collision!',
      zh: 'BTT超高频防御性驾驶题！绝对不要仅凭主路来车打了左转向灯就盲目蹿出支路——万一对方是忘关转向灯继续直行，你冲出去就会发生侧面猛烈相撞且负主责！',
    },
    cnDriverTrap: {
      en: 'Remember which side hits your driver’s door at a T-junction in Singapore: you sit on the RIGHT side of the car, and main-road traffic approaches right at your driver-side door from the RIGHT!',
      zh: '右舵切身利害提醒：在新加坡你坐在驾驶舱【右侧】，从支路盲目冲出丁字路口，右侧主路高速直行车会直接撞向你驾驶座这一侧车门，务必等对方真拐弯再动！',
    },
    btdReference: 'BTD T-Junction Safety — Do Not Trust Indicators Blindly',
    visualId: 'sign-t-junction',
    difficulty: 3,
    tags: ['t-junction', 'defensive-driving', 'indicator-trap'],
  },
  {
    id: 'WIS-052',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You missed your intended exit on an expressway and the end of the expressway is still 4 km away at the next exit. What MUST you do?',
      zh: '你在快速公路上不小心错过了原本要下的出口，距离下一个出口还有4公里。你必须怎么做？',
    },
    options: [
      {
        en: 'Continue driving forward along the expressway and leave at the next available exit.',
        zh: '继续沿快速公路向前正常行驶，从下一个出口驶离绕回。',
      },
      {
        en: 'Stop on the chevron markings and reverse slowly back into the slip road with hazard lights on.',
        zh: '停在V形导流斑马线上，打开双闪灯缓慢倒回出口匝道。',
      },
      {
        en: 'Pull onto the left road shoulder and make a 3-point turn when traffic clears.',
        zh: '停上左侧路肩，等没车时原地三把掉头。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Stopping or reversing on an expressway or slip road because you missed an exit is an extremely dangerous, licence-threatening offence. Always carry on to the next exit!',
      zh: '在快速公路或导流线上因错过出口而急停、倒车属于极度危险的重罪违章（与国内高速倒车扣12分同理，新加坡同样严惩扣分甚至控上法庭），必须继续开到下一出口！',
    },
    btdReference: 'BTD Expressway Driving — Missed Exit Rule',
    visualId: 'sign-expressway-start',
    difficulty: 1,
    tags: ['expressway', 'missed-exit', 'no-reversing'],
  },
  {
    id: 'WIS-053',
    category: 'road-signs-warning-info',
    stem: {
      en: 'Why are "Road Hump" warning signs often installed just before zebra crossings or school gates in Singapore?',
      zh: '为什么新加坡常在斑马线或学校大门前紧邻设置“前方路隆（Road Hump）”警告标志及减速路隆？',
    },
    options: [
      {
        en: 'To drain rainwater away from tyres.',
        zh: '为了排干轮胎上的雨水。',
      },
      {
        en: 'To physically compel approaching vehicles to slow down to a safe low speed before reaching crossing pedestrians.',
        zh: '从物理上迫使驶近车辆在到达过街行人前把车速降到安全的低速状态。',
      },
      {
        en: 'To allow pedestrians to walk on top of the road hump instead of the zebra crossing.',
        zh: '为了让行人踩在路隆顶上过街而不必走斑马线。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Road humps are traffic-calming devices placed ahead of crossings, bends, or school/silver zones to ensure vehicles physically decelerate to low speeds.',
      zh: '路隆属于交通宁静化设施，设在人行横道、弯道或学校/乐龄区前，能有效促使司机提前把车速压低，保障行人安全。（注意：普通圆弧路隆本身不是人行横道，隆面画斑马线的Raised Zebra Crossing才是！）',
    },
    btdReference: 'BTD Warning Signs — Purpose of Road Humps',
    visualId: 'sign-road-hump',
    difficulty: 1,
    tags: ['road-hump', 'traffic-calming', 'pedestrian-safety'],
  },
  {
    id: 'WIS-054',
    category: 'road-signs-warning-info',
    stem: {
      en: 'When you see this "Road Narrows on Left" warning sign and a large bus ahead in the ending left lane signals right to merge into your lane, what is the proper conduct?',
      zh: '当你看到“前方左侧道路变窄”警告牌，而左前方即将结束车道内的一辆大巴士正打右转向灯准备并入你的车道时，正确的做法是什么？',
    },
    options: [
      {
        en: 'Speed up alongside the bus’s right blind spot so it cannot merge.',
        zh: '加速冲进巴士右侧盲区与它并排，不让它并线。',
      },
      {
        en: 'Sound a long horn blast to remind the bus driver that your lane continues straight.',
        zh: '长按喇叭提醒巴士司机你的车道享有直行路权。',
      },
      {
        en: 'Ease off the accelerator early to leave a safe gap and allow the bus to merge smoothly.',
        zh: '提前松油减速留出充足安全车距，礼让大巴士平顺并入车道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Large vehicles have wide blind spots and require more space to merge when a lane narrows. Ease off speed early and never linger in a bus or lorry’s side blind spot.',
      zh: '大型巴士和货车机身长、侧方盲区大，在道路收窄处并线需要更大空间；后车应主动松油留出安全空档礼让其并入，切忌钻入大车侧面盲区抢行。',
    },
    btdReference: 'BTD Road Narrows & Courtesy to Large Vehicles',
    visualId: 'sign-road-narrows-left',
    difficulty: 2,
    tags: ['road-narrows-left', 'large-vehicles', 'defensive-driving'],
  },
  {
    id: 'WIS-055',
    category: 'road-signs-warning-info',
    stem: {
      en: 'At a left-turn slip road controlled by a flashing yellow/amber beacon and a triangular "Give Way" sign, how must you proceed?',
      zh: '在装有闪烁琥珀色黄灯（Amber Beacon）及倒三角“让路（Give Way）”标志的左转专用辅道（Slip road）处，你必须如何通行？',
    },
    options: [
      {
        en: 'Slow down, stop if necessary to give way to pedestrians on the slip-road crossing AND vehicles approaching from the right on the main road, then filter left when safe.',
        zh: '减速慢行，必要时停车礼让辅道斑马线上的行人以及主干道右侧驶来的车辆，确认安全后再汇入左道。',
      },
      {
        en: 'Wait for the main junction traffic light to turn green even if the slip road is completely clear and has no red light.',
        zh: '即使辅道本身无红绿灯且完全无车无人，也必须死等主路口绿灯亮起。',
      },
      {
        en: 'Filter through at 50 km/h without slowing down because slip-road traffic has priority.',
        zh: '无需减速按50公里/小时直接冲过去，因为左转辅道享有优先权。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Singapore junctions commonly separate left turns into a pre-signalised slip road with a flashing amber beacon, zebra crossing, and Give Way sign: yield first to pedestrians crossing the slip road, then yield to traffic from the RIGHT on the main road!',
      zh: '新加坡路口极具特色的左转专用辅道（Slip road）：若辅道没有独立红绿灯而是配闪烁黄灯+斑马线+Give Way牌，则不受主路口红灯限制，但必须先礼让斑马线行人、再礼让主路右侧来车后安全并入！（注意：若没有辅道，主路口红灯严禁左转！）',
    },
    cnDriverTrap: {
      en: 'Crucial distinction! Main traffic light RED with NO slip road = STRICTLY NO LEFT TURN! Separated slip road BEFORE the lights with a flashing amber beacon and a "Give Way" sign = Slow down, give way to pedestrians & right-side cars, then filter left!',
      zh: '新加坡左转生死线区分：① 没有独立左转辅道时，红灯绝对严禁左转！② 有分流岛隔开的左转辅道（配闪黄灯+Give Way让路牌且辅道本身无红灯）时，礼让行人和主路右侧来车后即可左转！',
    },
    btdReference: 'BTD Slip Roads, Flashing Amber Beacons & Give Way',
    visualId: 'sign-amber-beacon',
    difficulty: 3,
    tags: ['amber-beacon', 'slip-road', 'left-turn', 'cn-trap'],
  },
  {
    id: 'WIS-056',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You see this "Traffic Signals Ahead" warning sign before a gentle curve on a wet afternoon. What adjustment should you make immediately?',
      zh: '雨后午后你在缓弯前看到“注意前方信号灯”警告标志，应当立即做出什么调整？',
    },
    options: [
      {
        en: 'Speed up to beat the amber light before rounding the curve.',
        zh: '加速过弯以便抢在黄灯变红前冲过路口。',
      },
      {
        en: 'Ease off the accelerator, cover the brake, and prepare for a possible red light or stationary queue hidden just around the bend.',
        zh: '松开油门备刹减速，预判弯道后可能正好是红灯或排着长队的静止车尾。',
      },
      {
        en: 'Move onto the painted central divider to get a better view.',
        zh: '压上道路中央导流分界线以获得更好视野。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'On wet roads braking distances double; seeing "Traffic Signals Ahead" before a curve means stationary vehicles queued at a red light could be just out of sight. Slow down early!',
      zh: '湿滑路面刹车距离翻倍，弯道前出现信号灯预警意味着弯后极可能藏着等红灯的排队车尾；必须提前松油备刹，严禁盲弯加速抢黄灯。',
    },
    btdReference: 'BTD Warning Signs — Anticipating Queues at Signals',
    visualId: 'sign-traffic-signals-ahead',
    difficulty: 2,
    tags: ['traffic-signals-ahead', 'wet-road', 'anticipation'],
  },
  {
    id: 'WIS-057',
    category: 'road-signs-warning-info',
    stem: {
      en: 'Which road users are legally permitted to shelter inside the paved bay marked by this motorcyclist rain-shelter sign during heavy rain?',
      zh: '暴雨期间，法律允许哪一类道路使用者停入标有这块“Rain Shelter（避雨亭）”标志的专用铺装港湾内避雨？',
    },
    options: [
      {
        en: 'Private saloon cars and taxis with misted windscreens.',
        zh: '前挡风玻璃起雾的私家轿车和德士。',
      },
      {
        en: 'Goods lorries carrying open cargo.',
        zh: '装载敞篷货物的货车。',
      },
      {
        en: 'Motorcyclists (who should park neatly within the designated paved shelter bay without blocking the expressway shoulder or lanes).',
        zh: '摩托车骑士（须整齐停在指定铺装避雨湾内，不得溢出侵占快速公路路肩或主车道）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'LTA’s Rain Shelters under expressway flyovers are built specifically for motorcyclists exposed to heavy downpours; four-wheeled vehicles must never enter or block them.',
      zh: '快速公路高架桥下的专用避雨湾专门供暴露在暴雨中的摩托车骑士安全避雨，汽车与货车严禁驶入占用或停在附近路肩上。',
    },
    btdReference: 'BTD Expressway Facilities — Motorcyclist Rain Shelters',
    visualId: 'sign-rain-shelter-motorcyclists',
    difficulty: 1,
    tags: ['rain-shelter', 'motorcyclists', 'expressway'],
  },
  {
    id: 'WIS-058',
    category: 'road-signs-warning-info',
    stem: {
      en: 'What is the danger of ignoring this double-bend warning sign and overtaking just as you exit the first left-hand curve?',
      zh: '如果无视“前方连续弯路（先向左）”警告牌，刚出第一个左弯就立刻借对向车道超车，会有什么致命危险？',
    },
    options: [
      {
        en: 'A second reverse bend to the right immediately follows, hiding oncoming vehicles until it is too late to pull back left.',
        zh: '紧接着就是反向右弯，对向驶来的车辆正被第二个弯道完全遮挡，等你看见时已来不及退回左道！',
      },
      {
        en: 'Double bends always turn into one-way streets after the first corner.',
        zh: '连续弯道过了第一个弯就会变成单行道。',
      },
      {
        en: 'Your right indicator automatically cancels mid-overtake.',
        zh: '超车中途右转向灯会自动跳回关闭。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A Double Bend sign warns of at least two consecutive curves in opposite directions — exiting the first curve plunges you straight into a blind second curve where overtaking is suicidal and illegal.',
      zh: '连续弯路标志提示刚过完左弯紧接着就是盲区右弯，此时借道超车会与右弯盲区冲出的对向车辆迎头相撞，因此全程严禁超车。',
    },
    btdReference: 'BTD Warning Signs — Double Bend Overtaking Hazard',
    visualId: 'sign-double-bend-left',
    difficulty: 2,
    tags: ['double-bend', 'no-overtaking', 'blind-corner'],
  },
  {
    id: 'WIS-059',
    category: 'road-signs-warning-info',
    stem: {
      en: 'You turn into a residential street displaying this "No Through Road" (dead-end) sign to drop off a friend. When returning to exit the narrow street, how should you turn your car around?',
      zh: '你驶入立有“此路不通（死胡同）”标志的住宅小街送朋友下车。返回驶离这条窄街时，应如何调转车头？',
    },
    options: [
      {
        en: 'Reverse all the way backwards out of the side street directly onto the busy main road.',
        zh: '一路倒车从支路直接倒退上繁忙的主干道。',
      },
      {
        en: 'Turn the car around safely inside the cul-de-sac turning bay (or via a careful 3-point turn where safe) so you drive out FORWARD onto the main road.',
        zh: '在死胡同尽头的回转区（或在安全宽敞处小心三把调头）先调正车头，确保车头朝前正向驶出主干道。',
      },
      {
        en: 'Drive across a resident’s pedestrian footpath to reach the adjacent street.',
        zh: '压过居民人行步道穿到隔壁街道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under the Singapore Highway Code, NEVER reverse from a minor/side road onto a main road! Always turn around safely inside the quiet dead-end street so you emerge forward with clear visibility.',
      zh: '《新加坡公路法典》严禁从支路倒车进入主干道！在死胡同内应利用尽头回转弯位安全完成调头，让车头朝前观察清楚主路双向车况后再正向汇入。',
    },
    btdReference: 'BTD Reversing Rules & Dead-End Streets',
    visualId: 'sign-dead-end',
    difficulty: 2,
    tags: ['dead-end', 'reversing-ban', 'three-point-turn'],
  },
  {
    id: 'WIS-060',
    category: 'road-signs-warning-info',
    stem: {
      en: 'At night or in heavy fog/rain when passing pedestrian warning signs for children or elderly crossings, someone at the kerb is holding a WHITE cane (or white cane with red bands). What does this signify?',
      zh: '途经行人横道或“注意年长/残障者”标志处时，看到路缘有人手持白色手杖（或白杖带红环），这代表什么？',
    },
    options: [
      {
        en: 'A traffic marshal directing lorries into a construction site.',
        zh: '引导货车进入工地的交通指挥员。',
      },
      {
        en: 'A municipal surveyor measuring kerb height.',
        zh: '测量路缘高度的市政测量员。',
      },
      {
        en: 'A blind or deaf-blind pedestrian — stop well back, give complete priority, and never honk or rev your engine.',
        zh: '盲人或视听双重障碍行人——必须提前较远停稳，给予完全优先权，绝不按喇叭或轰油门催促。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'BTT specifically tests the white cane rule: a pedestrian carrying a white cane is blind/visually impaired (white cane with red bands indicates deaf-blind). Stop early, remain quiet, and give them all the time they need!',
      zh: 'BTT经典人文安全必考题：手持白手杖代表视障/盲人（白杖配红条纹代表视听双重残障人士），听不到或看不见你的手势灯光，必须提前停车安静礼让，严禁鸣笛惊吓！',
    },
    btdReference: 'BTD Vulnerable Pedestrians — Blind Persons with White Cane',
    visualId: 'sign-elderly-blind-crossing',
    difficulty: 1,
    tags: ['blind-pedestrian', 'white-cane', 'vulnerable-road-users'],
  },
];
