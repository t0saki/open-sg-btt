import { BttQuestion } from '../../../types/schema';

export const ROAD_SIGNS_MANDATORY_PROHIBITORY_QUESTIONS: BttQuestion[] = [
  {
    id: 'MSP-001',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'When approaching a junction controlled by this octagonal "STOP" sign, what must you do?',
      zh: '当驶近设有此八角形“STOP”（停车）标志的路口时，你必须怎么做？',
    },
    options: [
      {
        en: 'Slow down and proceed cautiously without stopping if no vehicles are approaching.',
        zh: '如果没有车辆驶近，减速并谨慎通行，无需完全停车。',
      },
      {
        en: 'Come to a complete halt behind the stop line, check both directions, and proceed only when safe.',
        zh: '在停止线后完全停稳，观察左右两侧路况，确认安全后方可通行。',
      },
      {
        en: 'Stop only if vehicles are approaching from your right on the major road.',
        zh: '只有当主干道右侧有车辆驶来时才需要停车。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'At a "STOP" sign, you must bring your vehicle to a complete halt behind the white stop line regardless of whether the major road looks clear, then give way to all traffic before proceeding.',
      zh: '遇到“STOP”停车让行标志时，无论主干道看似多么空旷，都必须将车辆在白色停止线后完全停稳（车轮静止），观察确认主路无车安全后才能起步通行。',
    },
    cnDriverTrap: {
      en: 'Many experienced drivers treat "STOP" like "Give Way" and roll through slowly when the road seems empty. In Singapore BTT and practical tests, rolling past a STOP line without a full stop is an immediate failure/offence.',
      zh: '国内老司机遇到“停”字牌常习惯在没车时减速滑行通过；在新加坡BTT和路考中，未完全停稳（溜车过线）直接算违章或挂科。',
    },
    btdReference: 'BTD Mandatory Signs — Stop Sign',
    visualId: 'sign-stop',
    difficulty: 1,
    tags: ['mandatory-sign', 'stop-sign', 'junction'],
  },
  {
    id: 'MSP-002',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'After coming to a complete stop behind the stop line at a "STOP" sign, parked vans still block your view of the main road. What should you do next?',
      zh: '在“STOP”标志的停止线后完全停稳后，路边停放的货车仍遮挡了你观察主干道的视线。接下来你应该怎么做？',
    },
    options: [
      {
        en: 'Sound your horn twice and accelerate briskly onto the main road.',
        zh: '鸣笛两声后迅速加速驶入主干道。',
      },
      {
        en: 'Reverse back into the minor road and find an alternative route.',
        zh: '倒车退回支路并寻找其他路线。',
      },
      {
        en: 'Edge forward slowly and stop again if necessary until you have a clear view of traffic.',
        zh: '缓慢向前探头移动，必要时再次停车，直到能看清主路交通状况为止。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'You must first stop completely behind the stop line. If your view remains obstructed, edge forward very slowly ("peep and creep") and be prepared to stop again until you can clearly see both directions.',
      zh: '你必须先在停止线后完全停稳；若视线仍受阻，应极缓慢地向前探出车头，随时准备再次刹停，直到能清楚看到双向来车并确认安全后再驶入。',
    },
    btdReference: 'BTD Mandatory Signs — Stop Line & Sightline',
    visualId: 'sign-stop',
    difficulty: 2,
    tags: ['stop-sign', 'obstructed-view', 'junction'],
  },
  {
    id: 'MSP-003',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What action is required when you see this inverted red-bordered triangle "GIVE WAY" sign?',
      zh: '当你看到这个倒三角形红边“GIVE WAY”（让路）标志时，必须采取什么行动？',
    },
    options: [
      {
        en: 'Slow down, prepare to stop behind the give-way line if necessary, and yield to traffic on the major road.',
        zh: '减速慢行，必要时准备在让路线后停车，并向主干道上的车辆让行。',
      },
      {
        en: 'Stop completely for at least three seconds even when the major road is completely empty.',
        zh: '即使主干道完全没车，也必须完全停稳至少三秒钟。',
      },
      {
        en: 'Maintain your speed and merge promptly so main-road vehicles give way to you.',
        zh: '保持原速迅速汇入，让主干道车辆礼让你。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A "GIVE WAY" sign requires you to slow down and give priority to traffic on the major road, stopping behind the broken white give-way line if necessary.',
      zh: '“GIVE WAY”（让路）标志要求你减速并优先礼让主干道上的车流，如有来车则必须在白色虚线让路线后停车等待。',
    },
    cnDriverTrap: {
      en: 'Terminology note: Mainland China calls this "减速让行 (让)"; Singapore English calls it "GIVE WAY" and Singapore Chinese BTT calls it "让路"!',
      zh: '华文考题术语对照：国内倒三角“让”字牌叫“减速让行”，新加坡英文卷叫“GIVE WAY”、华文卷统一叫“让路”！',
    },
    btdReference: 'BTD Mandatory Signs — Give Way Sign',
    visualId: 'sign-give-way',
    difficulty: 1,
    tags: ['mandatory-sign', 'give-way', 'priority'],
  },
  {
    id: 'MSP-004',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What is the fundamental legal difference between a "STOP" sign and a "GIVE WAY" sign at an empty road junction?',
      zh: '在完全没有其他车辆的空旷路口，“STOP”（停车）标志与“GIVE WAY”（让路）标志最根本的法律区别是什么？',
    },
    options: [
      {
        en: 'Both require a complete halt of the wheels before crossing the line.',
        zh: '两者都要求车轮完全静止停稳后才能越过标线。',
      },
      {
        en: 'A "GIVE WAY" sign applies only to turning vehicles, whereas a "STOP" sign applies only to vehicles going straight.',
        zh: '“GIVE WAY”仅适用于转弯车辆，而“STOP”仅适用于直行车辆。',
      },
      {
        en: 'You must always come to a complete halt at a "STOP" sign, whereas at a "GIVE WAY" sign you may proceed slowly without stopping if the major road is clearly safe.',
        zh: '遇到“STOP”标志必须完全停稳；遇到“GIVE WAY”标志时，若确认主路完全无车且安全，可减速观察后直接缓慢通过而无需停死。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A "STOP" sign mandates a full stop every single time. At a "GIVE WAY" sign, you must slow down and check thoroughly, and you may proceed without a complete stop only if the major road is completely clear and safe.',
      zh: '“STOP”标志要求每次都必须完全停稳；而“GIVE WAY”标志要求减速仔细观察，若确认主路完全畅通无车，无需停死即可低速安全驶入。',
    },
    btdReference: 'BTD Mandatory Signs — Stop vs Give Way',
    difficulty: 2,
    tags: ['stop-sign', 'give-way', 'comparison'],
  },
  {
    id: 'MSP-005',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this circular blue sign with a white arrow angled downwards to the left mean?',
      zh: '这个蓝底圆牌、白色箭头向左下方倾斜的标志是什么意思？',
    },
    options: [
      {
        en: 'Keep left — pass on the left side of this sign or traffic island.',
        zh: '靠左行驶——必须从此标志或安全岛的左侧绕行通过。',
      },
      {
        en: 'Turn left immediately into the side road before the sign.',
        zh: '在此标志前立即左转进入支路。',
      },
      {
        en: 'Exit the expressway via the left slip road within 100 metres.',
        zh: '在前方100米内从左侧辅道驶离快速公路。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A circular blue sign with a white arrow pointing downwards at roughly 45 degrees to the left means "Keep Left" — motorists must pass to the left of the traffic island, bollard, or central divider.',
      zh: '蓝底圆牌配向左下方倾斜约45度的白色箭头表示“靠左行驶（Keep Left）”，驾驶者必须从分界岛、安全护柱或障碍物的左侧通过。',
    },
    cnDriverTrap: {
      en: 'In Mainland China, central divider bollards carry a "Keep Right" (右侧通行) arrow because traffic drives on the right. In Singapore, central islands carry "Keep Left" — passing to the right puts you head-on into oncoming traffic!',
      zh: '中国大陆道路中央隔离墩上是“右侧通行”（向右下方斜指），而新加坡实行左行制，道路中央安全岛全是“Keep Left”（向左下方斜指），千万别习惯性往右绕进对向车道！',
    },
    btdReference: 'BTD Mandatory Signs — Keep Left',
    visualId: 'sign-keep-left',
    difficulty: 1,
    tags: ['mandatory-sign', 'keep-left', 'lht'],
  },
  {
    id: 'MSP-006',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Temporary roadworks occupy the left half of your lane and display this blue sign with a downward-right white arrow. How must you proceed?',
      zh: '前方占道施工封闭了左侧部分车道，并竖立此蓝底向右下斜指的白色箭头标志。你应如何通行？',
    },
    options: [
      {
        en: 'Make a mandatory right turn at the next cross-junction.',
        zh: '在下一个十字路口强制右转。',
      },
      {
        en: 'Keep right and pass on the right-hand side of the obstruction when safe.',
        zh: '在确认安全的前提下靠右绕行，从障碍物的右侧通过。',
      },
      {
        en: 'Move to the extreme right lane and stay there for the rest of your journey.',
        zh: '变道至最右侧车道并在剩余行程中一直占用该车道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'This is the mandatory "Keep Right" sign, instructing drivers to pass on the right side of the roadworks or obstruction after checking mirrors and blind spots.',
      zh: '这是强制“靠右绕行（Keep Right）”标志，指示驾驶者在观察后视镜与盲点确认安全后，从施工区或障碍物的右侧通过。',
    },
    btdReference: 'BTD Mandatory Signs — Keep Right',
    visualId: 'sign-keep-right',
    difficulty: 1,
    tags: ['mandatory-sign', 'keep-right', 'road-works'],
  },
  {
    id: 'MSP-007',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You see this circular blue sign with a horizontal white arrow pointing to the left at a junction. What must you do?',
      zh: '你在路口看到这个蓝底圆牌、白色水平向左箭头的标志。你必须怎么做？',
    },
    options: [
      {
        en: 'Give way to traffic from the left before going straight.',
        zh: '直行前先向左侧来车让路。',
      },
      {
        en: 'Keep to the left side of a traffic bollard while continuing straight.',
        zh: '保持在护柱左侧并继续直行。',
      },
      {
        en: 'Turn left only; going straight or turning right is prohibited.',
        zh: '必须左转；严禁直行或右转。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A horizontal left-pointing white arrow on a blue circle is a mandatory "Turn Left" sign. All traffic must turn left here and must not go straight or turn right.',
      zh: '蓝底圆牌配水平向左白色箭头为强制“只准左转（Turn Left）”标志，所有车辆在此必须左转，不得直行或右转。',
    },
    btdReference: 'BTD Mandatory Signs — Turn Left',
    visualId: 'sign-turn-left',
    difficulty: 1,
    tags: ['mandatory-sign', 'turn-left'],
  },
  {
    id: 'MSP-008',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What instruction does this circular blue sign with a horizontal right-pointing white arrow give to drivers?',
      zh: '这个蓝底圆牌配水平向右白色箭头的标志向驾驶者发出什么指令？',
    },
    options: [
      {
        en: 'You must turn right here; proceeding straight ahead or turning left is not permitted.',
        zh: '你必须在此处右转；不允许直行或左转。',
      },
      {
        en: 'One-way traffic flows from left to right, but you may park on either kerb.',
        zh: '单行道车流自左向右行驶，但可在两侧路缘停车。',
      },
      {
        en: 'Right turn is recommended for faster traffic, while buses may go straight.',
        zh: '建议快车右转，巴士则可继续直行。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'This mandatory "Turn Right" sign compels all vehicles to turn right at the junction; going straight, turning left, or U-turning is prohibited.',
      zh: '该强制“只准右转（Turn Right）”标志要求所有车辆在路口右转，严禁直行、左转或掉头。',
    },
    cnDriverTrap: {
      en: 'Remember that turning RIGHT in Singapore crosses oncoming lanes (wide turn) — obey the sign, check oncoming traffic if discretionary, and turn into the LEFT carriageway of the new road!',
      zh: '在新加坡遵循“只准右转”拐过去时，切记右转是跨对向车道的大弯，必须转入横向道路的【左侧】顺向车道，千万别顺手贴右逆行！',
    },
    btdReference: 'BTD Mandatory Signs — Turn Right',
    visualId: 'sign-turn-right',
    difficulty: 1,
    tags: ['mandatory-sign', 'turn-right'],
  },
  {
    id: 'MSP-009',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'When you encounter this circular blue sign with a vertical upward white arrow at an intersection, what does it mean?',
      zh: '当你在十字路口遇到这个蓝底圆牌配垂直向上白色箭头的标志时，它代表什么意思？',
    },
    options: [
      {
        en: 'The road ahead is a one-way street with no oncoming traffic.',
        zh: '前方道路为单行道，没有对向来车。',
      },
      {
        en: 'Proceed straight ahead only — you must not turn left, turn right, or make a U-turn.',
        zh: '只准直行——不得左转、右转或掉头。',
      },
      {
        en: 'Priority over oncoming vehicles on a narrow bridge.',
        zh: '在窄桥上享有高于对向来车的先行权。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A circular blue sign with an upward white arrow means "Ahead Only" — you must continue straight ahead and may not turn left, right, or U-turn. (A rectangular blue sign indicates a one-way street.)',
      zh: '蓝底圆牌配向上白色箭头是强制“只准直行（Ahead Only）”标志，严禁左转、右转或掉头。（注意：长方形蓝牌配白箭头才表示单行道。）',
    },
    cnDriverTrap: {
      en: 'BTT frequently tests the shape difference: Blue CIRCLE upward arrow = "Ahead Only" (still could be a two-way road!). Blue RECTANGLE upward arrow = "One-Way Street". Exactly like 科目一 直行 vs 单行路!',
      zh: 'BTT高频易错对比题：圆形蓝牌向上箭头 = 只准直行（道路仍可能是双向车道！）；长方形蓝牌向上箭头 = 单行道。与国内科目一“直行”与“单行路”区分逻辑一致，切勿混淆！',
    },
    btdReference: 'BTD Mandatory Signs — Ahead Only',
    visualId: 'sign-ahead-only',
    difficulty: 2,
    tags: ['mandatory-sign', 'ahead-only', 'shape-trap'],
  },
  {
    id: 'MSP-010',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this circular blue sign showing a white arrow curving upwards and then to the left indicate?',
      zh: '这个蓝底圆牌上白色箭头先向上再向左弯折的标志表示什么？',
    },
    options: [
      {
        en: 'Warning of a sharp left bend ahead on a rural road.',
        zh: '警告前方郊区道路有向左急转弯。',
      },
      {
        en: 'Left lane ends ahead; merge into the right lane.',
        zh: '前方左侧车道结束，请向右并线。',
      },
      {
        en: 'Compulsory left turn ahead — all vehicles must turn left at the junction ahead.',
        zh: '前方必须左转——所有车辆在前方路口必须左转。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '"Turn Left Ahead" (blue circle with curved left arrow) instructs drivers in advance that they must turn left at the upcoming junction.',
      zh: '“前方必须左转（Turn Left Ahead）”提前强制指示驾驶者在即将到达的路口必须左转。',
    },
    btdReference: 'BTD Mandatory Signs — Turn Left Ahead',
    visualId: 'sign-turn-left-ahead',
    difficulty: 1,
    tags: ['mandatory-sign', 'turn-left-ahead'],
  },
  {
    id: 'MSP-011',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You are driving along a street and see this circular blue sign with a white arrow curving upwards and to the right. What must you prepare to do?',
      zh: '你在街道上行驶时看到这个蓝底圆牌、白色箭头向上再向右弯折的标志。你必须准备怎么做？',
    },
    options: [
      {
        en: 'Position your vehicle safely to make a compulsory right turn at the junction ahead.',
        zh: '提前安全选道，准备在前方路口按强制规定右转。',
      },
      {
        en: 'Keep right to overtake a slow vehicle immediately before the sign.',
        zh: '在此标志前立即靠右超越慢车。',
      },
      {
        en: 'Expect traffic merging from the right slip road ahead.',
        zh: '注意前方右侧辅道汇入的车辆。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'This "Turn Right Ahead" mandatory sign tells drivers that turning right at the junction ahead is compulsory.',
      zh: '此标志为强制“前方必须右转（Turn Right Ahead）”，提示驾驶者在前方路口必须右转，应提前做好变道与观察准备。',
    },
    btdReference: 'BTD Mandatory Signs — Turn Right Ahead',
    visualId: 'sign-turn-right-ahead',
    difficulty: 1,
    tags: ['mandatory-sign', 'turn-right-ahead'],
  },
  {
    id: 'MSP-012',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Placed on a central divider or island, what does this circular blue sign with twin downward arrows pointing both left and right signify?',
      zh: '设置在道路分界岛上的这个蓝底圆牌配左右双向斜下白色箭头的标志代表什么？',
    },
    options: [
      {
        en: 'Two-way traffic crosses perpendicular to your road ahead.',
        zh: '前方有横向双向车流穿过你的道路。',
      },
      {
        en: 'Pass either side — vehicles may pass on either the left or right side of this island to reach the same destination.',
        zh: '两侧通行——车辆可从该安全岛的左侧或右侧通过（通往同一方向）。',
      },
      {
        en: 'You must reverse because the road ahead splits into bus-only lanes.',
        zh: '必须倒车返回，因为前方道路分叉为巴士专用道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The "Pass Either Side" (split-way) sign indicates that traffic may pass on either the left or right side of the refuge island or obstruction to continue towards the same destination.',
      zh: '“两侧通行（Pass Either Side）”标志表明车辆可选择从该分流岛或障碍物的左侧或右侧绕行，两侧均通往同一方向。',
    },
    btdReference: 'BTD Mandatory Signs — Pass Either Side',
    visualId: 'sign-split-way',
    difficulty: 2,
    tags: ['mandatory-sign', 'split-way', 'pass-either-side'],
  },
  {
    id: 'MSP-013',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'When approaching a junction displaying this circular blue mini-roundabout sign, which direction must you circulate and to whom must you give way?',
      zh: '驶近设有此圆形蓝底小型交通圈（Mini-roundabout）标志的路口时，你必须按什么方向绕行，并向哪一方来车让路？',
    },
    options: [
      {
        en: 'Circulate clockwise around the central marking and give way to traffic approaching from your right.',
        zh: '围绕中心标线顺时针方向绕行，并向来自右侧的车辆让路。',
      },
      {
        en: 'Circulate anti-clockwise around the central marking and give way to traffic from your left.',
        zh: '围绕中心标线逆时针方向绕行，并向来自左侧的车辆让路。',
      },
      {
        en: 'Drive straight across the painted circle at normal speed because vehicles entering have priority.',
        zh: '按正常车速直接轧过中心圆盘，因为准备进入环岛的车辆享有优先权。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore (left-hand traffic), all roundabouts — including mini-roundabouts — operate CLOCKWISE, and entering drivers must give way to vehicles approaching from the RIGHT.',
      zh: '新加坡实行靠左行驶，所有交通圈（包括小型交通圈）一律顺时针方向绕行，准备驶入的车辆必须礼让右侧已在圈内或驶近的车辆。',
    },
    cnDriverTrap: {
      en: 'Complete mirror reversal from China! In China roundabouts go counter-clockwise and you yield to the left; in Singapore roundabouts go CLOCKWISE and you yield to the RIGHT!',
      zh: '与国内180度相反！国内环岛是逆时针绕行、礼让左方环岛内来车；新加坡交通圈是顺时针绕行、必须向右侧来车让路！',
    },
    btdReference: 'BTD Mandatory Signs — Mini-Roundabout',
    visualId: 'sign-mini-roundabout',
    difficulty: 2,
    tags: ['mandatory-sign', 'mini-roundabout', 'clockwise', 'lht'],
  },
  {
    id: 'MSP-014',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'In Singapore’s road sign system, what does a circular sign with a blue background and white symbol generally indicate?',
      zh: '在新加坡道路交通标志体系中，蓝底配白色图案的圆形标志通常表示什么？',
    },
    options: [
      {
        en: 'General tourist information or nearby expressway amenities.',
        zh: '一般旅游资讯或附近的快速公路服务设施。',
      },
      {
        en: 'Advance warning of a potential road surface hazard ahead.',
        zh: '提前警告前方可能存在的路面危险。',
      },
      {
        en: 'A positive mandatory instruction that drivers must obey.',
        zh: '驾驶者必须遵守的强制性指令（指示标志）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Blue circular signs give positive mandatory instructions (such as Keep Left, Turn Left, or Ahead Only) that motorists are legally required to follow.',
      zh: '蓝底白图案的圆形标志属于强制指示标志（Mandatory Signs，如靠左绕行、只准左转、只准直行），驾驶者依法必须遵照执行。',
    },
    btdReference: 'BTD Traffic Signs — Mandatory Sign Shapes & Colours',
    difficulty: 1,
    tags: ['sign-grammar', 'mandatory-sign'],
  },
  {
    id: 'MSP-015',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What is the exact meaning of this red circular sign with a broad horizontal white bar across the centre?',
      zh: '这个红底圆牌、中央有一条宽白横杠的标志准确含义是什么？',
    },
    options: [
      {
        en: 'Dead-end street ahead — entry allowed for residents and delivery vans only.',
        zh: '前方死胡同——仅允许居民及送货车驶入。',
      },
      {
        en: 'No Entry for all vehicular traffic.',
        zh: '禁止所有车辆驶入（No Entry）。',
      },
      {
        en: 'Toll checkpoint ahead — stop to pay road charges.',
        zh: '前方收费检查站——停车缴纳道路通行费。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The red disc with a horizontal white bar means "No Entry" for all vehicles, commonly placed at the exit end of one-way streets or expressway slip roads to prevent wrong-way driving.',
      zh: '红底圆盘配白色横杠是“禁止驶入（No Entry）”标志，禁止任何车辆驶入，常设在单行道出口或快速公路匝道出口，防止逆行。',
    },
    cnDriverTrap: {
      en: 'Identical to China’s 禁止驶入 red disc! In Singapore, you’ll also see twin "NO ENTRY" signs guarding the RIGHT-hand carriageway of divided roads so RHD newcomers don’t turn onto the wrong side!',
      zh: '图标与国内“禁止驶入”一致！在新加坡双程分隔大道的右侧对向车道口都会竖立醒目的“NO ENTRY”，专门防止不习惯左行制的新手转弯误入逆向车道！',
    },
    btdReference: 'BTD Prohibitory Signs — No Entry',
    visualId: 'sign-no-entry',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-entry', 'one-way'],
  },
  {
    id: 'MSP-016',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'While looking for a carpark entrance, you turn toward a side lane and suddenly see "NO ENTRY" signs on both sides of the lane entrance. What must you do?',
      zh: '寻找停车场入口时，你准备拐进一条支巷，突然看到巷口两侧竖有“NO ENTRY”（禁止驶入）标志。你应该怎么做？',
    },
    options: [
      {
        en: 'Do not enter the lane; continue safely along your current road to find a legal route.',
        zh: '切勿驶入该支巷；沿当前道路安全继续行驶，另寻合法路线。',
      },
      {
        en: 'Switch on hazard warning lights and drive slowly for 20 metres if no car is coming out.',
        zh: '只要没有车开出来，打开双闪危险警示灯低速驶入20米即可。',
      },
      {
        en: 'Stop across the junction and reverse backwards across the pedestrian crossing.',
        zh: '停在路口中央并向后倒车穿过人行横道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Never drive past a "No Entry" sign under any pretext, even with hazard lights on, as you would be driving against oncoming one-way traffic. Continue safely on the main road instead.',
      zh: '在任何情况下（包括打开双闪灯）都严禁越过“禁止驶入”标志逆行进入单行道出口，应沿原主路安全继续行驶并重新规划路线。',
    },
    btdReference: 'BTD Prohibitory Signs — No Entry Compliance',
    visualId: 'sign-no-entry',
    difficulty: 2,
    tags: ['prohibitory-sign', 'no-entry', 'wrong-way'],
  },
  {
    id: 'MSP-017',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this white circular sign with a red border and a red diagonal slash over a left-turn arrow prohibit?',
      zh: '这个白底红边圆牌、左转箭头上加画红色斜杠的标志禁止什么行为？',
    },
    options: [
      {
        en: 'Changing into the left lane within 50 metres of the sign.',
        zh: '在标志前后50米内变道至左侧车道。',
      },
      {
        en: 'Stopping on the left kerb to let passengers alight.',
        zh: '在左侧路缘临时停车让乘客下车。',
      },
      {
        en: 'Turning left at the junction.',
        zh: '在该路口左转。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'This prohibitory sign means "No Left Turn" — vehicles must not turn left at the junction where it is displayed.',
      zh: '该禁令标志表示“禁止左转（No Left Turn）”，车辆不得在设有该标志的路口左转。',
    },
    btdReference: 'BTD Prohibitory Signs — No Left Turn',
    visualId: 'sign-no-left-turn',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-left-turn'],
  },
  {
    id: 'MSP-018',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'When this "No Right Turn" sign is displayed at a signalised junction, may you turn right when the main traffic light turns green?',
      zh: '当信号灯路口设有此“禁止右转”标志时，主交通灯变绿后你可以右转吗？',
    },
    options: [
      {
        en: 'Yes, if there is no oncoming traffic at night.',
        zh: '可以，只要夜间对向没有来车即可。',
      },
      {
        en: 'No, turning right is prohibited at all times unless a supplementary time plate states otherwise.',
        zh: '不可以，除非附设辅助时间牌另有说明，否则全天候禁止右转。',
      },
      {
        en: 'Yes, private cars may turn right because the sign applies only to buses and lorries.',
        zh: '可以，私家车可以右转，因为该标志仅限制巴士和货车。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A green circular traffic light never overrides a "No Right Turn" sign. Turning right is prohibited at all times (unless a supplementary time plate restricts the prohibition to specific hours).',
      zh: '圆形绿灯绝不会凌驾于“禁止右转”标志之上；除非下方配有特定时间段辅助牌，否则任何时候均严禁右转。',
    },
    btdReference: 'BTD Prohibitory Signs — No Right Turn',
    visualId: 'sign-no-right-turn',
    difficulty: 2,
    tags: ['prohibitory-sign', 'no-right-turn', 'junction'],
  },
  {
    id: 'MSP-019',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'At a junction in Singapore, there is a "No Right Turn" sign and NO "U-Turn" sign of any kind. Are you allowed to make a U-turn?',
      zh: '在新加坡某路口，设有一块“禁止右转”标志，且没有任何关于掉头（U-Turn）的标志。你可以在此掉头吗？',
    },
    options: [
      {
        en: 'No — in Singapore, U-turns are prohibited at all junctions unless a "U-Turn" sign explicitly permits it.',
        zh: '不可以——在新加坡，除非设有明确允许掉头的“U-Turn”标志，否则所有路口一律禁止掉头。',
      },
      {
        en: 'Yes — a "No Right Turn" sign only bans turning right, so U-turning remains permitted.',
        zh: '可以——“禁止右转”只禁止右转，因此仍允许掉头。',
      },
      {
        en: 'Yes — provided the dividing centre line is broken and traffic is clear.',
        zh: '可以——只要中心线是虚线且没有来车即可掉头。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore, U-turns are PROHIBITED by default at junctions and road openings unless a blue "U-Turn" sign explicitly permits U-turning there.',
      zh: '在新加坡，默认规则是“无牌即禁掉头”：除非现场立有蓝底白箭头的允许掉头（U-Turn）标志，否则任何路口或中央分隔带开口均禁止掉头！',
    },
    cnDriverTrap: {
      en: 'MEGA CHINA TRAP! In Mainland China, if there is no "No U-Turn" or "No Left Turn" sign, U-turns are generally allowed. In Singapore, it is the EXACT OPPOSITE: NO "U-Turn Allowed" sign = STRICTLY NO U-TURN!',
      zh: '头号中国老司机必挂大坑！国内规则是“没挂禁掉头/禁左转牌通常就能掉头”；新加坡完全相反——“没挂允许U-Turn蓝牌，一律严禁掉头”！',
    },
    btdReference: 'BTD Prohibitory Signs & Highway Code — U-Turn Rule',
    visualId: 'sign-no-right-turn',
    difficulty: 3,
    tags: ['u-turn', 'no-right-turn', 'cn-trap'],
  },
  {
    id: 'MSP-020',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this white circular sign with a red border and a slashed U-shaped arrow indicate?',
      zh: '这个白底红边圆牌、U形掉头箭头上画有红色斜杠的标志表示什么？',
    },
    options: [
      {
        en: 'Sharp hairpin bend ahead — reduce speed below 30 km/h.',
        zh: '前方急回头弯——请将车速降至30公里/小时以下。',
      },
      {
        en: 'End of U-turn lane — merge left immediately.',
        zh: '掉头车道终点——立即向左并线。',
      },
      {
        en: 'No U-Turn — vehicles are strictly prohibited from making a U-turn here.',
        zh: '禁止掉头（No U-Turn）——严禁车辆在此处掉头。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'This sign explicitly reinforces "No U-Turn" at locations (such as wide median openings or busy junctions) where motorists might mistakenly think a U-turn is possible.',
      zh: '这是“禁止掉头（No U-Turn）”标志，常设在较宽的中央分隔带开口或繁忙路口，明确警示驾驶者严禁在此掉头。',
    },
    btdReference: 'BTD Prohibitory Signs — No U-Turn',
    visualId: 'sign-no-u-turn',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-u-turn', 'u-turn'],
  },
  {
    id: 'MSP-021',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You reach a traffic-light junction in Singapore where the right-turn green arrow lights up, and there is neither a "No U-Turn" sign nor a "U-Turn" sign. Can you make a U-turn?',
      zh: '你在新加坡一个红绿灯路口遇到右转绿箭头亮起，路口既没有“禁止掉头”牌，也没有“允许掉头（U-Turn）”牌。你可以掉头吗？',
    },
    options: [
      {
        en: 'Yes, because a right-turn green arrow gives full priority for both right turns and U-turns.',
        zh: '可以，因为右转绿箭头同时赋予右转和掉头的优先通行权。',
      },
      {
        en: 'No, you may only make a U-turn at junctions where a "U-Turn" sign is specifically displayed.',
        zh: '不可以，只有在明确竖立“允许掉头（U-Turn）”标志的路口才允许掉头。',
      },
      {
        en: 'Yes, as long as your vehicle has a turning radius small enough to clear the kerb in one sweep.',
        zh: '可以，只要车辆转弯半径够小、能一把轮转过去即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under Singapore Traffic Rules, a U-turn at a road junction or median opening is illegal unless a "U-Turn" sign explicitly authorises it — even when a right-turn green arrow is lit.',
      zh: '根据新加坡交通法规，即便右转绿箭头亮起，只要路口没有竖立蓝底“U-Turn”允许掉头标志，掉头即属违法！',
    },
    cnDriverTrap: {
      en: 'In China, seeing a turn-arrow green light with no "No U-Turn" sign means you can U-turn freely. In Singapore, doing so without the blue "U-Turn" sign earns a fine and demerit points!',
      zh: '国内老司机看到转弯绿箭头且无禁掉头标志就会直接掉头；在新加坡没有看到蓝色“U-Turn”允许牌就掉头属于直接违章扣分罚款！',
    },
    btdReference: 'BTD Highway Code — U-Turn Prohibition Default',
    visualId: 'sign-u-turn-allowed',
    difficulty: 3,
    tags: ['u-turn', 'traffic-lights', 'cn-trap'],
  },
  {
    id: 'MSP-022',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Even on minor roads where manoeuvring might otherwise occur, at which of the following places is reversing or turning round strictly prohibited because of severe danger?',
      zh: '即使在一般支路上，下列哪个地点因极度危险而严禁掉头或倒车调头？',
    },
    options: [
      {
        en: 'Near the crest of a hill or on a blind bend where oncoming drivers cannot see you.',
        zh: '靠近坡顶或视线受阻的急弯处，对向驾驶者无法看到你的位置。',
      },
      {
        en: 'Inside a designated public carpark lot with clear sightlines.',
        zh: '视线开阔的公共停车场车位区域内。',
      },
      {
        en: 'At a cul-de-sac turning bay specifically built for turning vehicles around.',
        zh: '死胡同尽头专门修建供车辆调头的回转区。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'You must never turn your vehicle around or make a U-turn on a bend, near the brow/crest of a hill, in a tunnel, or on an expressway where visibility is restricted or speeds are high.',
      zh: '严禁在弯道、坡顶（Brow of a hill）、隧道内或快速公路等视线受阻或车速较高的路段掉头回转。',
    },
    btdReference: 'BTD Turning & Reversing Rules',
    difficulty: 1,
    tags: ['u-turn', 'hill-crest', 'safety'],
  },
  {
    id: 'MSP-023',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this red-bordered circular sign showing two cars side by side (one highlighted in red) mean?',
      zh: '这个红边白底圆牌内画有两辆并排小汽车（左侧黑车、右侧红车）的标志是什么意思？',
    },
    options: [
      {
        en: 'Dual carriageway ahead — two lanes of traffic in the same direction.',
        zh: '前方双车道同向行驶路段。',
      },
      {
        en: 'Keep at least two car-widths apart when driving side by side.',
        zh: '并排行驶时至少保持两个车身宽度的横向间距。',
      },
      {
        en: 'No Overtaking — overtaking other motor vehicles is prohibited.',
        zh: '禁止超车（No Overtaking）——禁止超越其他机动车辆。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'This prohibitory sign means "No Overtaking" — drivers must not overtake other moving motor vehicles along this stretch of road.',
      zh: '这是禁令标志“禁止超车（No Overtaking）”，驾驶者在该路段不得超越前方行驶中的其他机动车。',
    },
    cnDriverTrap: {
      en: 'Watch the left/right position of the overtaking car on the sign: in Singapore (LHT), the overtaking car is on the RIGHT side of the left car, whereas China’s sign highlights the left car!',
      zh: '留意标志里超车车辆的位置：新加坡靠左行驶，超车是从右侧超，所以标志中右侧车辆标红；但含义都是“禁止超车”。',
    },
    btdReference: 'BTD Prohibitory Signs — No Overtaking',
    visualId: 'sign-no-overtaking',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-overtaking', 'lht'],
  },
  {
    id: 'MSP-024',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You are driving behind a slow cement mixer at 35 km/h on a single-lane two-way road with a "No Overtaking" sign. What should you do?',
      zh: '你在设有“禁止超车”标志的双向单车道上跟在一辆时速35公里的水泥搅拌车后面。你应该怎么做？',
    },
    options: [
      {
        en: 'Flash your high beam and overtake quickly across the centre line while the straight gap lasts.',
        zh: '闪远光灯提醒，趁前方直道空隙迅速越过中心线超车。',
      },
      {
        en: 'Stay patiently behind at a safe following distance until you pass the end of the prohibition zone and it is safe to overtake.',
        zh: '保持安全跟车距离耐心跟随，直到驶离禁止超车路段且确认安全后再超车。',
      },
      {
        en: 'Mount the left grass verge to pass the cement mixer on its left.',
        zh: '驶上左侧草坪路肩从搅拌车左侧超越。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Where a "No Overtaking" sign is in force, you must remain behind slower moving traffic at a safe distance and wait until the restriction ends and the road ahead is completely clear.',
      zh: '在“禁止超车”标志生效路段，即使前车较慢，也必须保持安全车距耐心跟行，绝不可越线强超或借道草坪超车。',
    },
    btdReference: 'BTD Prohibitory Signs — No Overtaking Scenario',
    visualId: 'sign-no-overtaking',
    difficulty: 2,
    tags: ['prohibitory-sign', 'no-overtaking', 'patience'],
  },
  {
    id: 'MSP-025',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this white circular sign with a red border displaying the number "40" tell you?',
      zh: '这个红边白底圆牌中央写着数字“40”的标志告诉你什么？',
    },
    options: [
      {
        en: '40 km/h is the maximum legal speed allowed on this road, though you must drive slower if conditions are hazardous.',
        zh: '该路段最高合法限速为40公里/小时；若路况危险，你必须以更低车速行驶。',
      },
      {
        en: 'You must maintain at least 40 km/h at all times so you do not obstruct traffic.',
        zh: '你必须始终保持至少40公里/小时的最低车速，以免阻碍交通。',
      },
      {
        en: 'Vehicles weighing over 4.0 tonnes are prohibited from using this road.',
        zh: '总重超过4.0吨的车辆禁止使用该道路。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A red-bordered circular sign with numerals specifies the MAXIMUM speed limit in km/h (40 km/h here). It is never a target speed when rain, pedestrians, or bends demand a lower speed.',
      zh: '红边白底数字圆牌表示最高限速（此处为40公里/小时），而非最低限速；遇到雨天、行人或弯道时，必须进一步减速。',
    },
    btdReference: 'BTD Prohibitory Signs — Speed Limit 40 km/h',
    visualId: 'sign-speed-limit-40',
    difficulty: 1,
    tags: ['prohibitory-sign', 'speed-limit', '40kmh'],
  },
  {
    id: 'MSP-026',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Unless otherwise indicated by speed limit signs, what is the default maximum speed limit on built-up roads in Singapore?',
      zh: '除非现场限速标志另有规定，新加坡城市建成区一般道路的默认最高限速是多少？',
    },
    options: [
      {
        en: '60 km/h.',
        zh: '60公里/小时。',
      },
      {
        en: '50 km/h.',
        zh: '50公里/小时。',
      },
      {
        en: '70 km/h.',
        zh: '70公里/小时。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore, the default statutory speed limit on all roads without posted speed limit signs is 50 km/h.',
      zh: '在新加坡，凡未设置限速标志的一般道路，法定默认最高限速一律为50公里/小时。',
    },
    cnDriverTrap: {
      en: 'Memorise 50 km/h! Many Chinese drivers guess 60 km/h from wide urban avenues at home, or confuse China’s 30/40/50/70 centre-line rules. In Singapore BTT, unmarked road default = 50 km/h.',
      zh: '牢记无牌默认50 km/h！国内城市道路常见60 km/h或按有无中心线分30/40/50/70 km/h；新加坡BTT铁律：无标志一般道路默认最高限速就是50 km/h！',
    },
    btdReference: 'BTD Speed Limits — Default Built-up Road Limit',
    visualId: 'sign-speed-limit-50',
    difficulty: 1,
    tags: ['speed-limit', 'default-speed', '50kmh', 'cn-trap'],
  },
  {
    id: 'MSP-027',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You are driving at 80 km/h and see a "60" speed limit sign ahead on your road. At what point must your speed be 60 km/h or below?',
      zh: '你正以80公里/小时行驶，看到前方路边立有“60”限速标志。你的车速必须在什么时候降至60公里/小时或以下？',
    },
    options: [
      {
        en: 'Within 100 metres after passing the "60" sign.',
        zh: '驶过“60”限速标志后的100米以内。',
      },
      {
        en: 'Only when you see a white speed camera warning sign.',
        zh: '只有当你看到白色测速摄像头警告牌时。',
      },
      {
        en: 'Before your vehicle reaches and passes the "60" speed limit sign.',
        zh: '在你的车辆到达并越过该“60”限速标志之前。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A new speed limit takes legal effect immediately AT the sign. You must decelerate smoothly in advance so that your speed does not exceed 60 km/h by the time you pass the sign.',
      zh: '新的限速标准从限速标志所在位置即刻生效，因此你必须提前平缓减速，确保在车头越过“60”标志前车速已降至60公里/小时或以下。',
    },
    btdReference: 'BTD Speed Limits — Transition Point',
    visualId: 'sign-speed-limit-60',
    difficulty: 2,
    tags: ['speed-limit', '60kmh', 'deceleration'],
  },
  {
    id: 'MSP-028',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'While entering an underground expressway tunnel in Singapore, you see this "70" circular sign. Which rule applies to a private saloon car?',
      zh: '驶入新加坡地下快速公路隧道时，你看到这个“70”圆形限速标志。对于私家轿车适用哪项规则？',
    },
    options: [
      {
        en: 'You must not exceed 70 km/h, even though open sections of expressways often allow 80 or 90 km/h.',
        zh: '尽管露天快速公路通常限速80或90公里/小时，你在该隧道路段最高不得超过70公里/小时。',
      },
      {
        en: 'You may still drive up to 90 km/h because all expressways share a blanket 90 km/h limit.',
        zh: '仍可开到90公里/小时，因为所有快速公路统一限速90公里/小时。',
      },
      {
        en: '70 km/h applies only to motorcycles and buses inside the tunnel.',
        zh: '70公里/小时仅适用于隧道内的摩托车和巴士。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Posted speed limit signs override default road limits. Many Singapore road tunnels (such as KPE and parts of CTE/MCE) enforce 70 km/h or 80 km/h limits monitored by speed cameras.',
      zh: '现场限速标志优先于默认快速公路限速。新加坡多条快速公路隧道（如KPE及CTE/MCE部分路段）限速为70或80公里/小时，并设有密集测速执法。',
    },
    cnDriverTrap: {
      en: 'Singapore’s KPE/MCE tunnels have average/spot speed cameras set strictly to 70 or 80 km/h — never assume all expressway sections are 90 km/h!',
      zh: '新加坡KPE、MCE等长地下快速公路隧道绝大部分限速70或80 km/h（而非90 km/h）且装有高频测速电眼，进隧道务必收油看限速圆牌！',
    },
    btdReference: 'BTD Speed Limits — Tunnel & Arterial Speed Signs',
    visualId: 'sign-speed-limit-70',
    difficulty: 1,
    tags: ['speed-limit', '70kmh', 'tunnel', 'cn-trap'],
  },
  {
    id: 'MSP-029',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'A light goods van with a statutory vehicle speed limit of 70 km/h enters an expressway displaying this "80" speed limit sign. What is the maximum speed the van driver may legally travel?',
      zh: '一辆车辆法定最高限速为70公里/小时的轻型货车驶入竖有此“80”限速标志的快速公路。该货车司机最高可合法行驶多少车速？',
    },
    options: [
      {
        en: '80 km/h, because the road sign overrides the vehicle speed limit plate.',
        zh: '80公里/小时，因为道路限速牌优先于车身限速牌。',
      },
      {
        en: '70 km/h, because a driver must always obey the lower of the road speed limit and the vehicle speed limit.',
        zh: '70公里/小时，因为驾驶者必须始终遵守道路限速与车辆本身限速中较低的那一个。',
      },
      {
        en: '75 km/h, which is the average of the vehicle limit and road limit.',
        zh: '75公里/小时，即车辆限速与道路限速的平均值。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Whenever the road speed limit and the vehicle’s own maximum speed limit differ, the driver must strictly observe the LOWER speed limit (70 km/h here).',
      zh: '当道路标志限速与车辆自身法定限速不一致时，驾驶者必须严格遵守两者中较低的限速值（本题中为70公里/小时）。',
    },
    cnDriverTrap: {
      en: 'In Singapore, commercial vans/lorries have a physical 60 km/h or 70 km/h speed-limit sticker + buzzer: always pick whichever limit (road vs vehicle) is LOWER!',
      zh: '新加坡商用面包车和罗厘（货车）车尾强制贴有60或70 km/h限速圆标并装超速蜂鸣器——考题凡问“路牌限速 vs 车身限速不同”，无脑选【较低的那个数字】！',
    },
    btdReference: 'BTD Speed Limits — Vehicle vs Road Limit',
    visualId: 'sign-speed-limit-80',
    difficulty: 2,
    tags: ['speed-limit', '80kmh', 'vehicle-limit'],
  },
  {
    id: 'MSP-030',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You see this "90" speed limit sign on an expressway. Which statement about speed limits in Singapore is TRUE?',
      zh: '你在快速公路上看到这个“90”限速标志。关于新加坡限速规定，下列说法哪一项是正确的？',
    },
    options: [
      {
        en: 'Drivers are legally allowed to exceed 90 km/h by up to 10% (up to 99 km/h) without penalty when overtaking.',
        zh: '超车时法律允许超出90公里/小时不超过10%（即最高99公里/小时）而不受处罚。',
      },
      {
        en: '90 km/h is the minimum speed required in the extreme left lane of the expressway.',
        zh: '90公里/小时是快速公路最左侧车道的最低限速要求。',
      },
      {
        en: '90 km/h is the maximum expressway speed limit in Singapore, and exceeding the limit even when overtaking is an offence.',
        zh: '90公里/小时是新加坡快速公路的最高限速，即便在超车时超速也属于违法行为。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: '90 km/h is the highest speed limit on Singapore expressways. Exceeding the speed limit at any time — including while overtaking — is a traffic offence carrying demerit points and fines.',
      zh: '90公里/小时是新加坡全境快速公路的最高限速；任何时候（包括超车过程中）超过限速均属违法，会被罚款并记违章分。',
    },
    cnDriverTrap: {
      en: 'Two traps for China drivers: (1) Singapore expressways top out at 90 km/h (most are 80 or 90 km/h, NOT 120 km/h!); (2) Forget the Mainland "over-speeding <10% gets a warning with 0 points" habit — SG speed cameras penalise strictly!',
      zh: '中国司机双重防坑：① 新加坡高速最高只到90 km/h（常见80/90 km/h，绝非国内120 km/h）；② 千万别套用国内“超速10%以内不扣分”的侥幸心理，新加坡超速抓拍直接重罚扣分！',
    },
    btdReference: 'BTD Speed Limits — Expressway 90 km/h Maximum',
    visualId: 'sign-speed-limit-90',
    difficulty: 2,
    tags: ['speed-limit', '90kmh', 'expressway', 'cn-trap'],
  },
  {
    id: 'MSP-031',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What is the meaning of this circular blue sign with a red border and ONE single diagonal red bar?',
      zh: '这个蓝底红边圆牌、中间有一条红色单斜杠的标志是什么意思？',
    },
    options: [
      {
        en: 'No Waiting — you must not park or leave your vehicle waiting here.',
        zh: '禁止等候/停放（No Waiting）——不得在此停放车辆或长时间等候。',
      },
      {
        en: 'No Stopping at all — not even for one second to let a passenger alight.',
        zh: '绝对禁止停车（No Stopping）——连一秒钟让乘客下车都不允许。',
      },
      {
        en: 'End of all speed and overtaking restrictions.',
        zh: '解除一切限速和禁止超车限制。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A blue circle with a red border and a single diagonal bar means "No Waiting" (no parking/waiting, though immediate picking up or setting down of passengers is permitted unless otherwise restricted).',
      zh: '蓝底红边加一条单斜杠是“禁止等候（No Waiting）”标志，禁止泊车或停车等人，但允许乘客即上即下（除非另有其他禁停标线限制）。',
    },
    cnDriverTrap: {
      en: 'Same visual family as China’s 禁止长时停车 (single slash) vs 禁止停车 (X cross)! Single slash = No Waiting (immediate drop-off OK); Red X = No Stopping (not even immediate drop-off!).',
      zh: '与国内“禁止长时停车（单斜杠）”和“禁止停车（红叉X）”图标一脉相承：单斜杠 = No Waiting（可即停即走上下客）；红叉X = No Stopping（连即停上下客也严禁）！',
    },
    btdReference: 'BTD Prohibitory Signs — No Waiting',
    visualId: 'sign-no-waiting',
    difficulty: 2,
    tags: ['prohibitory-sign', 'no-waiting', 'parking'],
  },
  {
    id: 'MSP-032',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Under a "No Waiting" sign (single diagonal bar on blue circle), which of the following actions is permitted?',
      zh: '在设有“禁止等候（No Waiting）”（蓝底红边单斜杠）标志的路段，下列哪种行为是允许的？',
    },
    options: [
      {
        en: 'Sitting in the driver’s seat with the engine idling for 10 minutes while waiting for a friend.',
        zh: '引擎不熄火坐在驾驶座上等朋友10分钟。',
      },
      {
        en: 'Stopping briefly for the immediate picking up or alighting of passengers, then driving off right away.',
        zh: '短暂停车让乘客立即上车或下车，随后马上驶离。',
      },
      {
        en: 'Leaving the car with hazard lights on for 3 minutes to collect a parcel.',
        zh: '打开双闪灯锁车离开3分钟去取快递。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under Singapore rules, waiting in the car with the engine running still counts as illegal waiting/parking! Only immediate boarding or alighting of passengers is allowed at a "No Waiting" sign.',
      zh: '根据新加坡法规，即便人在车内、引擎不熄火等人也属于违规停放/等候！在“No Waiting”标志处，仅允许乘客立即上下车并即刻驶离。',
    },
    cnDriverTrap: {
      en: 'In China drivers often sit idling under 禁止长时停车 thinking an officer will wave them off first; in Singapore LTA automated cameras issue an instant summons without warning!',
      zh: '国内在禁停长时牌下很多人习惯坐车里不熄火等交警赶再走；新加坡全靠LTA无声高清电眼自动抓拍寄罚单，除了乘客上下车那几秒外一秒都别停等！',
    },
    btdReference: 'BTD Prohibitory Signs — No Waiting Definition',
    visualId: 'sign-no-waiting',
    difficulty: 2,
    tags: ['no-waiting', 'pick-up-drop-off', 'parking-definition', 'cn-trap'],
  },
  {
    id: 'MSP-033',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this circular blue sign with a red border and TWO intersecting red bars forming an "X" mean?',
      zh: '这个蓝底红边圆牌、中间有两条交叉红杠组成“X”形的标志是什么意思？',
    },
    options: [
      {
        en: 'Crossroads junction ahead — give way to cross traffic.',
        zh: '前方十字路口——礼让横向车流。',
      },
      {
        en: 'No parking between 7:00 am and 7:00 pm, except Sundays.',
        zh: '早7点至晚7点禁止泊车（周日除外）。',
      },
      {
        en: 'No Stopping at all times — you must not stop even momentarily to pick up or drop off passengers.',
        zh: '全天候绝对禁止停车（No Stopping）——哪怕短暂停车上下客也严禁。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The red cross ("X") on a blue circle means "No Stopping" (Clearway). Stopping for any voluntary reason — including quick passenger drop-off — is strictly prohibited.',
      zh: '蓝底红边红叉“X”表示“禁止停车（No Stopping）”，任何非紧急故障原因的停车（包括10秒钟即停即走上下客）均属违法。',
    },
    cnDriverTrap: {
      en: 'English BTT contrast: "No Waiting" = 禁止长时停放 (single slash, drop-off OK); "No Stopping" = 禁止一切临时或长时停车 (red X, ZERO drop-off)!',
      zh: '英文词义精准对标：No Waiting（单斜杠）= 禁止等候泊车（可即停上下客）；No Stopping（红叉X）= 禁止一切停车（连即停上下客都违法）！',
    },
    btdReference: 'BTD Prohibitory Signs — No Stopping',
    visualId: 'sign-no-stopping',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-stopping'],
  },
  {
    id: 'MSP-034',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'How does the "No Stopping" sign (red X) differ from the "No Waiting" sign (single red bar)?',
      zh: '“禁止停车（No Stopping，红叉X）”标志与“禁止等候（No Waiting，单红斜杠）”标志有什么区别？',
    },
    options: [
      {
        en: '"No Stopping" forbids even momentary passenger pick-up/drop-off, whereas "No Waiting" allows immediate boarding or alighting.',
        zh: '“No Stopping”连瞬间上下客都严禁，而“No Waiting”允许乘客即上即下后立即驶离。',
      },
      {
        en: '"No Stopping" applies only to goods vehicles, whereas "No Waiting" applies to all cars.',
        zh: '“No Stopping”仅针对货车，而“No Waiting”针对所有汽车。',
      },
      {
        en: '"No Waiting" is stricter because it bans driving through the lane during peak hours.',
        zh: '“No Waiting”更严格，因为它禁止高峰时段驶入该车道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: '"No Stopping" (red X) prohibits stopping altogether (except in traffic emergencies or obedience to signals), while "No Waiting" (single slash) permits immediate passenger pick-up or drop-off.',
      zh: '“No Stopping”（红叉X）完全禁止任何上下客停车；而“No Waiting”（单斜杠）允许乘客立即上下车后即刻开走。',
    },
    btdReference: 'BTD Prohibitory Signs — No Stopping vs No Waiting',
    visualId: 'sign-no-stopping',
    difficulty: 2,
    tags: ['no-stopping', 'no-waiting', 'comparison'],
  },
  {
    id: 'MSP-035',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You pass this "No Horn" sign outside a hospital or school zone. When is sounding your horn permissible?',
      zh: '你在医院或学校区域外经过此“禁止鸣笛”标志。在什么情况下才允许鸣喇叭？',
    },
    options: [
      {
        en: 'When the car in front fails to move off within two seconds of a green light.',
        zh: '当绿灯亮起两秒后前车仍未起步时。',
      },
      {
        en: 'Only as an emergency warning when strictly necessary to prevent an imminent collision.',
        zh: '仅在为避免迫在眉睫的碰撞事故而确有必要发出紧急警告时。',
      },
      {
        en: 'To alert a security guard to lift a carpark barrier.',
        zh: '提醒保安抬起停车场道闸杆时。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A "No Horn" sign prohibits sounding the horn except when strictly necessary as a warning to prevent an imminent accident.',
      zh: '在设有“禁止鸣笛”标志的区域，除为防止即将发生的交通事故而必须发出的紧急安全警示外，一律禁止按喇叭。',
    },
    btdReference: 'BTD Prohibitory Signs — No Horn',
    visualId: 'sign-no-horn',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-horn', 'hospital-zone'],
  },
  {
    id: 'MSP-036',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Under the Singapore Highway Code, even where no "No Horn" sign is posted, how must a vehicle’s horn NEVER be used?',
      zh: '根据《新加坡公路法典》，即使在没有竖立“禁止鸣笛”标志的路段，车辆喇叭也绝不可用于下列哪种用途？',
    },
    options: [
      {
        en: 'Briefly warning a pedestrian who is stepping off the kerb without looking.',
        zh: '简短鸣笛提醒未观察路况正准备迈下路缘的行人。',
      },
      {
        en: 'Alerting another driver who is drifting into your lane unexpectedly.',
        zh: '提醒突然偏离车道挤向你一侧的其他司机。',
      },
      {
        en: 'Sounding aggressively to rebuke other road users or while your vehicle is stationary in traffic congestion.',
        zh: '在交通拥堵车辆静止时按喇叭催促，或用长鸣喇叭斥责其他道路使用者。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Under the Highway Code, a horn is strictly an audible warning of danger. You must not sound your horn unnecessarily, aggressively, or while your vehicle is stationary (unless another moving vehicle poses immediate danger).',
      zh: '根据《公路法典》，喇叭仅限用于警示危险，严禁在车辆静止排队堵车时鸣笛催促，或情绪化按喇叭斥责他人。',
    },
    cnDriverTrap: {
      en: 'Road culture shock: Singapore roads are remarkably quiet — honking aggressively at slow learners, pedestrians, or queued traffic is deeply frowned upon and illegal when stationary!',
      zh: '新加坡路风提醒：本地道路极少有人乱按喇叭，排队堵车或对行人/L牌学员车按喇叭不仅违反《公路法典》，还极易引发路怒投诉；BTT考题中“Sound your horn”十考九错！',
    },
    btdReference: 'BTD Highway Code — Proper Use of Horn',
    difficulty: 2,
    tags: ['horn', 'highway-code', 'road-courtesy'],
  },
  {
    id: 'MSP-037',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What restriction does this circular sign displaying "4.5m" with top and bottom black triangles impose?',
      zh: '这个红边白底圆牌内标有“4.5m”及上下黑色尖三角的标志代表什么限制？',
    },
    options: [
      {
        en: 'Vehicles with an overall height (including any load) exceeding 4.5 metres are prohibited from entering.',
        zh: '车高（含所载货物总高度）超过4.5米的车辆禁止驶入。',
      },
      {
        en: 'Vehicles wider than 4.5 metres are prohibited from entering.',
        zh: '车宽超过4.5米的车辆禁止驶入。',
      },
      {
        en: 'Drivers must keep at least 4.5 metres away from the overhead gantry.',
        zh: '驾驶者必须与上方龙门架保持至少4.5米的纵向距离。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Pointers at the top and bottom of the circle indicate a MAXIMUM HEIGHT LIMIT — vehicles whose total height (vehicle + load) exceeds 4.5 metres must not proceed.',
      zh: '圆圈上下两端的黑色尖三角代表“限制高度（Height Limit）”：车体连同装载货物的总高度超过4.5米的车辆严禁驶入，以防撞击天桥或隧道顶。',
    },
    btdReference: 'BTD Prohibitory Signs — Height Limit',
    visualId: 'sign-height-limit-4-5m',
    difficulty: 1,
    tags: ['prohibitory-sign', 'height-limit', 'dimensions'],
  },
  {
    id: 'MSP-038',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'An unladen lorry is 3.6 metres high, and the machinery loaded on its deck brings the combined height to 4.6 metres. Ahead is a bridge with this "4.5m" height limit sign. What must the driver do?',
      zh: '一辆空载货车本身高3.6米，装上机械设备后车货总高度达4.6米。前方天桥设有此“4.5m”限高标志，司机必须怎么做？',
    },
    options: [
      {
        en: 'Proceed slowly in the middle lane where the bridge arch looks slightly higher.',
        zh: '走桥拱看起来略高的中间车道低速通过。',
      },
      {
        en: 'Do not drive under the bridge; take an approved diversion route suitable for over-height vehicles.',
        zh: '切勿驶入桥下；改走适合超高车辆的合法绕行路线。',
      },
      {
        en: 'Deflate the tyres slightly to gain 10 cm and squeeze underneath.',
        zh: '给轮胎适当放气降低10厘米后挤过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Height limits apply to the combined height of the vehicle AND its load (4.6m > 4.5m). Striking an overhead bridge or gantry in Singapore is a serious criminal offence with heavy penalties.',
      zh: '限高标志针对的是“车体+货物”的实际总高度（4.6米 > 4.5米）。在新加坡超高强闯撞毁天桥或龙门架属于严重刑事交通违法，罚款与刑罚极重！',
    },
    btdReference: 'BTD Prohibitory Signs — Over-Height Vehicle Rule',
    visualId: 'sign-height-limit-4-5m',
    difficulty: 2,
    tags: ['height-limit', 'load-safety', 'bridge'],
  },
  {
    id: 'MSP-039',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this circular red-bordered sign showing "2.3m" between left and right horizontal pointers mean?',
      zh: '这个红边白底圆牌内左右两侧带有黑色尖三角、中间标着“2.3m”的标志是什么意思？',
    },
    options: [
      {
        en: 'The narrowest point of the footpath is 2.3 metres wide.',
        zh: '人行道最窄处宽度为2.3米。',
      },
      {
        en: 'Vehicles must maintain a 2.3-metre lateral gap when overtaking cyclists.',
        zh: '超越脚踏车时必须保持2.3米横向距离。',
      },
      {
        en: 'No entry for vehicles with an overall width (including load or projections) exceeding 2.3 metres.',
        zh: '总宽度（包括货物或突出附件）超过2.3米的车辆禁止驶入。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Left and right inward-pointing triangles inside a red-bordered circle indicate a WIDTH LIMIT: vehicles exceeding 2.3 metres in overall width are prohibited.',
      zh: '圆圈左右两侧向内指的尖三角表示“限制宽度（Width Limit）”：车体及所载物总宽度超过2.3米的车辆禁止驶入。',
    },
    btdReference: 'BTD Prohibitory Signs — Width Limit',
    visualId: 'sign-width-limit-2-3m',
    difficulty: 1,
    tags: ['prohibitory-sign', 'width-limit', 'dimensions'],
  },
  {
    id: 'MSP-040',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What restriction is imposed by this red-bordered circular sign displaying "10T"?',
      zh: '这个红边白底圆牌内标有“10T”的标志实施了什么限制？',
    },
    options: [
      {
        en: 'Vehicles with a total laden weight exceeding 10 tonnes are prohibited from using the road or bridge.',
        zh: '车货总重（满载重量）超过10吨的车辆禁止驶入该道路或桥梁。',
      },
      {
        en: 'Only lorries carrying at least 10 tonnes of cargo may use this heavy-vehicle lane.',
        zh: '只有载货至少10吨的重型货车才可使用该重车专用道。',
      },
      {
        en: 'Maximum axle spacing of 10 metres for articulated trailers.',
        zh: '铰接式挂车的最大轴距不得超过10米。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'This "Weight Limit 10T" prohibitory sign bars any vehicle whose gross/laden weight (vehicle + load) exceeds 10 tonnes, typically protecting bridges or residential roads.',
      zh: '此“限重10吨（Weight Limit 10T）”禁令标志禁止车货总重超过10吨的车辆通行，通常用于保护桥梁结构或住宅区道路。',
    },
    btdReference: 'BTD Prohibitory Signs — Weight Limit',
    visualId: 'sign-weight-limit-10t',
    difficulty: 1,
    tags: ['prohibitory-sign', 'weight-limit'],
  },
  {
    id: 'MSP-041',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'A lorry has an unladen weight of 6 tonnes and is currently carrying 5 tonnes of steel beams. Ahead is a bridge displaying a "10T" laden weight limit sign. May the lorry cross the bridge?',
      zh: '一辆货车空车自重6吨，当前装载了5吨钢梁。前方桥梁立有“10T”总重限重标志，该货车可以过桥吗？',
    },
    options: [
      {
        en: 'Yes, because its unladen weight (6 tonnes) is well below 10 tonnes.',
        zh: '可以，因为空车自重（6吨）远低于10吨。',
      },
      {
        en: 'No, because its total laden weight is 11 tonnes (6T + 5T), which exceeds the 10-tonne limit.',
        zh: '不可以，因为其车货总重已达11吨（6吨+5吨），超过了10吨限重。',
      },
      {
        en: 'Yes, provided no other lorry is on the bridge at the same time.',
        zh: '可以，只要桥面上同一时间没有其他货车即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A laden weight limit counts both the unladen weight of the vehicle and the weight of its load/passengers (6T + 5T = 11T > 10T), so the lorry is prohibited from crossing.',
      zh: '总重（Laden weight）限重包含车辆空车自重加上货物及乘员重量（6吨+5吨=11吨 > 10吨），因此严禁过桥。',
    },
    btdReference: 'BTD Prohibitory Signs — Unladen vs Laden Weight',
    visualId: 'sign-weight-limit-10t',
    difficulty: 2,
    tags: ['weight-limit', 'laden-weight', 'calculation'],
  },
  {
    id: 'MSP-042',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Where is this "No Pedestrians" prohibitory sign typically placed, and what does it mean?',
      zh: '这个“禁止行人通行”禁令标志通常设在何处，含义是什么？',
    },
    options: [
      {
        en: 'Near school gates — drivers need not watch out for pedestrians.',
        zh: '学校大门口附近——驾驶者无需留意行人。',
      },
      {
        en: 'At zebra crossings — pedestrians must wait for a green man signal.',
        zh: '斑马线处——行人必须等待绿人信号灯。',
      },
      {
        en: 'At expressway entrances, tunnels, or viaducts — pedestrians are strictly prohibited from entering.',
        zh: '设于快速公路入口、隧道或高架桥处——严禁行人进入。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'This sign prohibits pedestrians from entering high-speed or hazardous roadways such as expressways, slip roads, flyovers, and road tunnels.',
      zh: '该标志严禁行人步行进入快速公路、匝道、高架桥及行车隧道等高速危险路段。',
    },
    btdReference: 'BTD Prohibitory Signs — No Pedestrians',
    visualId: 'sign-no-pedestrians',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-pedestrians', 'expressway'],
  },
  {
    id: 'MSP-043',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What does this red-bordered circular sign with a slashed bicycle symbol indicate?',
      zh: '这个红边白底圆牌、脚踏车图案上带红色斜杠的标志表示什么？',
    },
    options: [
      {
        en: 'Bicycles (pedal cyclists) are prohibited from riding past this sign.',
        zh: '禁止脚踏车（自行车骑行者）驶入此标志以后的路段。',
      },
      {
        en: 'Bicycle parking zone ends ahead.',
        zh: '前方脚踏车停放区结束。',
      },
      {
        en: 'Watch out for cyclists crossing the carriageway ahead.',
        zh: '注意前方横穿车道的脚踏车骑行者。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'This prohibitory sign bans cyclists from riding along the road, tunnel, flyover, or expressway beyond the sign.',
      zh: '这是“禁止脚踏车通行（No Bicycles）”禁令标志，常见于快速公路、立交桥及隧道入口，严禁骑自行车进入。',
    },
    btdReference: 'BTD Prohibitory Signs — No Bicycles',
    visualId: 'sign-no-bicycles',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-bicycles'],
  },
  {
    id: 'MSP-044',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What class of vehicles is barred from entering a road displaying this prohibitory lorry sign?',
      zh: '竖有此货车禁令标志的道路禁止哪一类车辆驶入？',
    },
    options: [
      {
        en: 'All motor vehicles including private saloon cars and taxis.',
        zh: '所有机动车辆（包括私家轿车和德士）。',
      },
      {
        en: 'Goods vehicles / lorries (or those exceeding any weight specified on an accompanying plate).',
        zh: '货车/载货车辆（或超过辅助牌所示吨位的货车）。',
      },
      {
        en: 'Public scheduled buses operated by LTA.',
        zh: '陆路交通管理局（LTA）运营的公共巴士。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'This sign prohibits goods vehicles (lorries) from entering the road or lane, often used in residential estates or flyovers with weight limits.',
      zh: '此标志禁止货车（Goods vehicles / Lorries）驶入该路段或高架车道，常设在住宅区道路或限制重车上桥的立交入口。',
    },
    btdReference: 'BTD Prohibitory Signs — No Entry for Goods Vehicles',
    visualId: 'sign-no-lorries',
    difficulty: 1,
    tags: ['prohibitory-sign', 'no-lorries', 'goods-vehicles'],
  },
  {
    id: 'MSP-045',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'In Singapore’s road sign classification, what do circular signs with a white background and a thick red border communicate?',
      zh: '在新加坡交通标志分类中，白底配粗红边的圆形标志传达什么含义？',
    },
    options: [
      {
        en: 'Directional guidance to expressways and town centres.',
        zh: '通往快速公路和市中心的方向指引。',
      },
      {
        en: 'Advance warning of bends, junctions, or pedestrian crossings.',
        zh: '提前警告前方弯道、路口或人行横道。',
      },
      {
        en: 'Prohibitory orders telling road users what they must NOT do (or maximum limits they must not exceed).',
        zh: '禁令规定，告知道路使用者禁止做的行为（或不得超过的最高限值）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Circular signs with a red border are Prohibitory Signs — they prohibit specific manoeuvres/vehicles or set maximum limits (speed, height, width, weight).',
      zh: '白底红边圆形标志属于禁令标志（Prohibitory Signs），用于禁止特定转向/车型通行，或设定不得超过的上限（限速、限高、限宽、限重）。',
    },
    btdReference: 'BTD Traffic Signs — Prohibitory Sign Grammar',
    difficulty: 1,
    tags: ['sign-grammar', 'prohibitory-sign'],
  },
  {
    id: 'MSP-046',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'How can you quickly distinguish a "Keep Left" sign from a "Turn Left" sign when both are blue circles with a single white arrow?',
      zh: '“靠左行驶（Keep Left）”与“只准左转（Turn Left）”都是蓝底圆牌单白箭头，如何快速准确区分？',
    },
    options: [
      {
        en: '"Keep Left" points diagonally downwards to the left (~45°), whereas "Turn Left" points horizontally straight to the left (90°).',
        zh: '“Keep Left”箭头向左下方约45°斜指，表示从障碍物左侧绕过；“Turn Left”箭头水平90°向左平指，表示路口必须左转。',
      },
      {
        en: '"Keep Left" has a red border around the blue circle, whereas "Turn Left" has a yellow border.',
        zh: '“Keep Left”外圈有红边，而“Turn Left”外圈有黄边。',
      },
      {
        en: 'There is no difference; both require turning 90 degrees into the nearest left side road.',
        zh: '两者没有区别，都要求90度左转进入最近的支路。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: '"Keep Left" has an arrow angled ~45° downwards-left (keep to the left of a traffic island/bollard while continuing along your road), whereas "Turn Left" has a horizontal left arrow requiring an actual left turn.',
      zh: '“Keep Left”箭头向左下方45度斜指（在分界岛左侧继续前行）；“Turn Left”箭头水平向左（在此处左转弯），这是BTT经典必考图形辨析题！',
    },
    cnDriverTrap: {
      en: 'Classic BTT visual trap! Do NOT turn left into a wrong lane or kerbside exit when you merely see a 45° downward "Keep Left" sign on a central divider bollard!',
      zh: 'BTT经典读图陷阱！看到安全岛护柱上45度斜向下指的“Keep Left”是让你走分界岛左边直行，千万别当成“只准左转”一脚拐进路边！',
    },
    btdReference: 'BTD Mandatory Signs — Keep Left vs Turn Left',
    visualId: 'sign-keep-left',
    difficulty: 2,
    tags: ['keep-left', 'turn-left', 'visual-distinction', 'cn-trap'],
  },
  {
    id: 'MSP-047',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'What is the difference between a circular blue sign with a straight horizontal right arrow and one with an arrow that goes straight up then curves right?',
      zh: '蓝底圆牌中，“水平直指右方的白箭头”与“先向上再向右弯折的白箭头”有什么区别？',
    },
    options: [
      {
        en: 'The horizontal arrow is for cars, while the curved arrow is exclusively for buses.',
        zh: '水平箭头针对小汽车，弯折箭头仅供巴士使用。',
      },
      {
        en: 'The horizontal arrow requires turning right immediately at the sign ("Turn Right"), while the curved arrow instructs you in advance to turn right at the junction ahead ("Turn Right Ahead").',
        zh: '水平箭头要求在标志处立即右转（Turn Right）；向上再右弯的箭头是提前指示在前方路口必须右转（Turn Right Ahead）。',
      },
      {
        en: 'The curved arrow permits both going straight and turning right.',
        zh: '向上再右弯的箭头允许直行或右转二选一。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: '"Turn Right" (horizontal arrow) applies at the immediate turning point, whereas "Turn Right Ahead" (upward-curving right arrow) gives advance notice of a compulsory right turn at the upcoming junction.',
      zh: '水平右箭头是“此处只准右转（Turn Right）”；先向上再向右弯的箭头是“前方路口必须右转（Turn Right Ahead）”，两者均不允许直行。',
    },
    btdReference: 'BTD Mandatory Signs — Turn Right vs Turn Right Ahead',
    visualId: 'sign-turn-right-ahead',
    difficulty: 2,
    tags: ['turn-right', 'turn-right-ahead', 'visual-distinction'],
  },
  {
    id: 'MSP-048',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Compare a BLUE CIRCLE with an upward white arrow against a BLUE RECTANGLE with an upward white arrow. Which statement is accurate?',
      zh: '对比“蓝底圆形向上白箭头”与“蓝底长方形向上白箭头”，哪一项描述是准确的？',
    },
    options: [
      {
        en: 'Both guarantee that no oncoming vehicles will travel towards you on that road.',
        zh: '两者都能保证该道路上绝不会有对向来车。',
      },
      {
        en: 'The blue circle means expressway ahead, while the blue rectangle means tunnel ahead.',
        zh: '蓝色圆形代表前方快速公路，蓝色长方形代表前方隧道。',
      },
      {
        en: 'The blue circle ("Ahead Only") forbids turning at that junction even on a two-way road, whereas the blue rectangle ("One-Way Traffic") indicates traffic flows in one direction only.',
        zh: '蓝色圆形（只准直行）禁止在该路口转弯（道路本身仍可能是双向路）；蓝色长方形（单行道）才表示整条道路单向通行。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Blue Circle = Mandatory "Ahead Only" (no turns allowed, road may still have two-way traffic). Blue Rectangle = Information sign for a "One-Way Street".',
      zh: '蓝圆牌 = 强制“只准直行”（禁左转/右转/掉头，但对向仍可能有来车！）；蓝长方牌 = “单行道”资讯标志。',
    },
    btdReference: 'BTD Mandatory vs Information Signs',
    visualId: 'sign-ahead-only',
    difficulty: 3,
    tags: ['ahead-only', 'one-way', 'shape-comparison'],
  },
  {
    id: 'MSP-049',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You approach an intersection where the traffic lights are completely blacked out due to a power fault, and a permanent "STOP" sign is mounted on the post. What must you do?',
      zh: '你驶近一个因停电导致红绿灯完全熄灭的路口，灯杆上装有一块永久性“STOP”停车标志。你必须怎么做？',
    },
    options: [
      {
        en: 'Obey the "STOP" sign by coming to a full halt behind the stop line and giving way to cross traffic before proceeding carefully.',
        zh: '遵守“STOP”标志，在停止线后完全停稳，礼让横向及右侧来车，确认安全后小心通过。',
      },
      {
        en: 'Proceed straight through without slowing down if your road looks wider.',
        zh: '如果自己所在道路看起来更宽，无需减速直接通过。',
      },
      {
        en: 'Wait indefinitely behind the line until LTA technicians repair the traffic lights.',
        zh: '一直停在停止线后原地死等，直到陆交局技术人员修好红绿灯。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When traffic signals malfunction and no police officer is directing traffic, motorists must obey any permanent priority signs (STOP or GIVE WAY) and approach with extreme caution, yielding to traffic from the right.',
      zh: '当交通信号灯故障熄灭且现场无交警指挥时，驾驶者必须严格遵守路口设置的“STOP”或“GIVE WAY”标志，完全停稳观察并礼让优先方向来车后谨慎通行。',
    },
    btdReference: 'BTD Signals & Priority Signs — Malfunctioning Lights',
    visualId: 'sign-stop',
    difficulty: 2,
    tags: ['stop-sign', 'traffic-light-outage', 'junction'],
  },
  {
    id: 'MSP-050',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'When emerging from a minor side road with a "GIVE WAY" sign to turn left into a busy main road, what must you ensure before moving out?',
      zh: '从设有“GIVE WAY”让路标志的支路左转汇入繁忙主干道时，起步汇入前必须确保什么？',
    },
    options: [
      {
        en: 'Only that pedestrians on your left have finished crossing; main-road cars must brake for merging traffic.',
        zh: '只需确认左侧行人已过完马路；主路直行车辆有义务刹车让支路车汇入。',
      },
      {
        en: 'That there is a safe gap in traffic approaching from your right on the main road so no vehicle has to swerve or brake sharply for you.',
        zh: '主干道右侧驶来的车流中有足够安全的空档，不会迫使任何主路车辆为你急刹或闪避。',
      },
      {
        en: 'That you accelerate onto the road shoulder first and merge later.',
        zh: '先加速冲上路肩，再择机并入主车道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore’s left-hand traffic, vehicles in the near-side (left) lane of the main road approach from your RIGHT. Under a "GIVE WAY" sign, you must wait for a safe gap so main-road vehicles do not have to slow down abruptly or swerve.',
      zh: '新加坡靠左行驶，当你从支路左转上主路时，主路最左侧车道的来车是从你的右手边驶来！你必须等待右侧有足够安全间隙，确保不迫使主路车辆减速或避让。',
    },
    cnDriverTrap: {
      en: 'Watch direction of danger! In China turning right onto a main road means looking LEFT for approaching cars; in Singapore turning left onto a main road means looking RIGHT first for fast approaching traffic!',
      zh: '转弯看车方向反转！国内支路右转上主路主要盯左侧来车；新加坡支路左转上主路，向你冲过来的同向车流在你的右边，务必盯紧右侧来车！',
    },
    btdReference: 'BTD Mandatory Signs — Give Way Merging',
    visualId: 'sign-give-way',
    difficulty: 2,
    tags: ['give-way', 't-junction', 'lht', 'cn-trap'],
  },
  {
    id: 'MSP-051',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'At a mini-roundabout marked with this blue circular sign, why should you exercise extra caution if attempting a U-turn?',
      zh: '在设有此蓝底小型交通圈标志的路口，如果准备掉头，为什么需要格外小心（或避免强行掉头）？',
    },
    options: [
      {
        en: 'Mini-roundabouts rotate anti-clockwise during off-peak hours.',
        zh: '非高峰时段小型交通圈会改为逆时针通行。',
      },
      {
        en: 'Only motorcycles are allowed to enter mini-roundabouts.',
        zh: '小型交通圈仅允许摩托车驶入。',
      },
      {
        en: 'Tight geometry gives very small turning space and other drivers may not anticipate a tight U-turn; you must still keep off the central disc if avoidable and yield to traffic from the right.',
        zh: '小型交通圈半径极小、空间局促，其他司机往往预料不到车辆在此急掉头；仍须尽量绕开中心圆标线并严格礼让右侧来车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Mini-roundabouts are compact junctions in tight residential streets; vehicles must circulate clockwise around the central disc (avoiding driving over it unless vehicle length makes it unavoidable) and watch out as tight U-turns are often unexpected or restricted.',
      zh: '小型交通圈多设在狭窄街区，转弯半径小，除超长大型车无法避开外，普通车辆应顺时针绕过中心圆标线行驶，切勿直接碾压横穿或突然急掉头惊扰他车。',
    },
    btdReference: 'BTD Mandatory Signs — Mini-Roundabout Conduct',
    visualId: 'sign-mini-roundabout',
    difficulty: 3,
    tags: ['mini-roundabout', 'turning-space', 'clockwise'],
  },
  {
    id: 'MSP-052',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'During a heavy tropical downpour with poor visibility, you are on an urban road showing this "50" speed limit sign. How fast should you drive?',
      zh: '在热带暴雨导致视线不佳时，你行驶在竖有此“50”限速标志的城市道路上，应该开多快？',
    },
    options: [
      {
        en: 'Significantly below 50 km/h at a speed matching your visibility and wet-road stopping distance.',
        zh: '明显低于50公里/小时，使车速与当前能见度及湿滑路面制动距离相匹配。',
      },
      {
        en: 'Exactly 50 km/h so you match the posted figure on the sign.',
        zh: '严格保持50公里/小时以符合标志上的数字。',
      },
      {
        en: '55 km/h with hazard warning lights switched on continuously while moving.',
        zh: '开启双闪危险警示灯并以55公里/小时行驶。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Posted speed limits apply to ideal dry conditions. On wet, slippery roads where braking distance doubles (and waterplaning can occur), you must lower your speed well below 50 km/h. Never drive with hazard lights on while moving!',
      zh: '限速牌数字是理想干燥条件下的上限。暴雨湿滑路面刹车距离翻倍，必须主动将车速降至远低于50 km/h的安全速度（且新加坡严禁边开车边开双闪灯行驶！）。',
    },
    cnDriverTrap: {
      en: 'Extra bonus trap in Option C: In China some drivers turn on双闪 (hazard lights) in heavy rain while driving; in Singapore, hazard lights are ONLY for stationary broken-down/emergency vehicles (or brief hazard warning when stopping), NEVER for driving along in rain!',
      zh: '顺带避开选项C大坑：国内暴雨行车不少人习惯开双闪灯继续开；在新加坡，双闪灯（Hazard lights）仅供故障停车等静止紧急状况使用，严禁边开车边开双闪（应开近光大灯）！',
    },
    btdReference: 'BTD Speed Limits & Wet Weather Driving',
    visualId: 'sign-speed-limit-50',
    difficulty: 2,
    tags: ['speed-limit', 'wet-weather', 'hazard-lights-trap', 'cn-trap'],
  },
  {
    id: 'MSP-053',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Outside a busy MRT station along a main arterial road, LTA cameras monitor a zone displaying this "No Stopping" (red X) sign. Your passenger asks you to pull over for 5 seconds so they can hop out. What should you do?',
      zh: '在繁忙地铁站外的主干道旁，陆交局电眼监控着设有此“禁止停车（红叉X）”标志的路段。乘客要求靠边停5秒钟下车，你应该怎么做？',
    },
    options: [
      {
        en: 'Pull over quickly as long as your wheels keep rolling at 1 km/h.',
        zh: '只要车轮保持1公里/小时微微滚动就可以让乘客跳下车。',
      },
      {
        en: 'Refuse to stop on the main road and drive into the designated pick-up/drop-off bay or nearby carpark instead.',
        zh: '拒绝在主干道禁停区停车，驶入指定的上下客弯位（Pick-up/Drop-off point）或附近停车场。',
      },
      {
        en: 'Stop in the bus stop box just ahead since buses stop there anyway.',
        zh: '停进前方巴士站黄格内下客，反正巴士也在那停。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Both "No Stopping" zones and bus bays near MRT stations are strictly enforced by LTA CCTV cameras. You must never let passengers alight there; use designated pick-up/drop-off points instead.',
      zh: '地铁站外的“No Stopping”红叉路段及巴士站均由LTA全自动高清电眼严密抓拍，哪怕停5秒下客也会直接吃罚单，必须驶入正规Pick-up/Drop-off上下客点。',
    },
    btdReference: 'BTD Prohibitory Signs — No Stopping Enforcement',
    visualId: 'sign-no-stopping',
    difficulty: 1,
    tags: ['no-stopping', 'mrt-dropoff', 'cctv'],
  },
  {
    id: 'MSP-054',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You want to reach a building on your left, but the upcoming junction displays this "No Left Turn" sign. What is the safe and legal action?',
      zh: '你想前往左侧的一栋建筑，但前方路口立有此“禁止左转”标志。安全合法的做法是什么？',
    },
    options: [
      {
        en: 'Turn left quickly when no Traffic Police officer is in sight.',
        zh: '趁视线内没有交警时快速左转。',
      },
      {
        en: 'Reverse backwards along the main road to an earlier driveway.',
        zh: '在主干道上倒车退回前一个入口。',
      },
      {
        en: 'Proceed past the junction according to permitted directions and take an alternative legal route.',
        zh: '按路口允许的方向继续向前行驶，通过其他合法路线绕行到达。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Never disobey a "No Left Turn" sign or reverse on a main road. Continue along a permitted direction and reroute safely via legal turns ahead.',
      zh: '严禁无视“禁止左转”标志强行左转或在主干道上倒车，应按允许方向驶过路口后再合法绕行。',
    },
    btdReference: 'BTD Prohibitory Signs — Route Planning & Compliance',
    visualId: 'sign-no-left-turn',
    difficulty: 1,
    tags: ['no-left-turn', 'route-planning'],
  },
  {
    id: 'MSP-055',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Why do illuminated bollards on central refuge islands at pedestrian crossings in Singapore almost always display a "Keep Left" arrow?',
      zh: '为什么新加坡人行横道中央安全岛上的发光护柱几乎全部设有“Keep Left（靠左绕行）”箭头？',
    },
    options: [
      {
        en: 'Because traffic drives on the left carriageway, so passing to the right of the central island would put you into the oncoming traffic lane.',
        zh: '因为新加坡车辆靠道路左侧行驶，若从中央安全岛右侧绕过会直接逆行冲入对向车道。',
      },
      {
        en: 'Because overtaking is allowed only on the left side of pedestrian islands.',
        zh: '因为在行人安全岛处只允许从左侧超车。',
      },
      {
        en: 'Because buses use the right side of the refuge island as a contra-flow lane.',
        zh: '因为公共巴士使用安全岛右侧作为逆向专用道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In Singapore’s left-hand traffic layout, forward lanes lie to the left of the central refuge island and oncoming lanes lie to the right. Keeping left keeps you on the correct side of the road.',
      zh: '在新加坡左行制道路布局中，去向车道位于中央安全岛左侧，对向来车车道位于安全岛右侧，遵循“Keep Left”才能保持在正确行车方向上。',
    },
    cnDriverTrap: {
      en: 'When turning out of a side road or driveway at night in Singapore, always look for the central island’s blue "Keep Left" bollard — stay to its LEFT so you never enter the wrong side of a divided road!',
      zh: '夜间在新加坡从支路或商场出来转弯时，认准路中安全岛上的蓝色“Keep Left”灯柱——永远往它的左边走，就能100%防止右舵新手逆行上错对向车道！',
    },
    btdReference: 'BTD Mandatory Signs — Central Refuge Island Keep Left',
    visualId: 'sign-keep-left',
    difficulty: 2,
    tags: ['keep-left', 'refuge-island', 'lht', 'cn-trap'],
  },
  {
    id: 'MSP-056',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Which combination of sign and road marking commonly reinforces a strict ban on crossing into the opposing lane to overtake on a winding two-way road?',
      zh: '在蜿蜒的双向道路上，哪种标志与路面标线的组合常被共同用来严格禁止借用对向车道超车？',
    },
    options: [
      {
        en: 'A "Give Way" sign paired with broken white centre lines.',
        zh: '“让路（Give Way）”标志配白色中心虚线。',
      },
      {
        en: 'A "No Overtaking" sign paired with continuous double white centre lines.',
        zh: '“禁止超车（No Overtaking）”标志配中心双白实线。',
      },
      {
        en: 'An "Ahead Only" sign paired with a single yellow kerb line.',
        zh: '“只准直行（Ahead Only）”标志配路边单黄线。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'On blind bends or hills, LTA pairs the "No Overtaking" prohibitory sign with continuous double white centre lines — crossing or straddling double white lines or overtaking there is strictly illegal.',
      zh: '在视线受阻的弯道或坡道上，陆交局通常将“禁止超车”禁令标志与路面中心双白实线配合设置，严禁压越双白实线或超车。',
    },
    btdReference: 'BTD Prohibitory Signs & Road Markings — Overtaking Ban',
    visualId: 'sign-no-overtaking',
    difficulty: 2,
    tags: ['no-overtaking', 'double-white-lines'],
  },
  {
    id: 'MSP-057',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'You are driving a standard 5-seater Class 3A automatic saloon car and see this "No Entry for Goods Vehicles" (lorry symbol) sign at the entrance to an elevated flyover. May you drive up the flyover?',
      zh: '你驾驶一辆普通5座3A级自动挡私家轿车，在高架桥入口处看到这块“禁止货车驶入”标志。你可以驶上该高架桥吗？',
    },
    options: [
      {
        en: 'No, all motor vehicles with four wheels are prohibited from using the flyover.',
        zh: '不可以，所有四轮机动车均禁止驶上该高架桥。',
      },
      {
        en: 'Only if you carry zero luggage in your car boot.',
        zh: '只有当后备箱完全不放行李时才可以。',
      },
      {
        en: 'Yes, private passenger cars are permitted because the prohibition applies specifically to goods vehicles/lorries.',
        zh: '可以，私家乘用轿车允许通行，因为该禁令专门针对货车（载货车辆）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A prohibitory sign displaying a lorry silhouette applies specifically to goods vehicles/lorries (often restricted from light flyovers like CTE/town flyovers), so normal passenger cars may enter.',
      zh: '印有货车图案的禁令标志专门限制货车/载货工程车（新加坡许多轻型立交桥禁上大货车），普通私家乘用小客车完全可以正常驶上高架桥。',
    },
    btdReference: 'BTD Prohibitory Signs — Vehicle-Specific Restrictions',
    visualId: 'sign-no-lorries',
    difficulty: 1,
    tags: ['no-lorries', 'class-3a', 'flyover'],
  },
  {
    id: 'MSP-058',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Before driving an SUV fitted with upright roof-rack bicycles into a multi-storey carpark or low underpass, why must you pay special attention to height limit signs?',
      zh: '驾驶车顶行李架竖直固定了脚踏车的SUV驶入多层停车场或低矮地下通道前，为什么必须特别留意限高标志？',
    },
    options: [
      {
        en: 'Roof-mounted bicycles add over a metre to your total height, easily exceeding low carpark height barriers (often 2.1m–2.2m) even if a bare SUV fits.',
        zh: '车顶竖放脚踏车会让总高度增加一米以上，即使裸车能进，加上车顶架极易超过多层停车场限高杆（常见仅2.1–2.2米）。',
      },
      {
        en: 'Height limit signs apply only to commercial lorries and buses, not private SUVs.',
        zh: '限高标志仅约束商用货车和巴士，不约束私家SUV。',
      },
      {
        en: 'Electronic ERP gantries charge double tolls for roof racks.',
        zh: '电子道路收费（ERP）龙门架会对车顶行李架双倍收费。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Drivers are legally responsible for knowing the total height of their vehicle PLUS any roof box or roof-mounted bicycles. Many HDB/shopping mall carparks have 2.1m–2.2m barriers, and underpasses/bridges enforce strict height limits.',
      zh: '驾驶者必须清楚掌握车体加上车顶行李箱或车顶自行车后的实际总高度！新加坡组屋（HDB）及商场停车场限高常低至2.1–2.2米，切勿忘算车顶自行车高度而撞杆。',
    },
    btdReference: 'BTD Prohibitory Signs — Know Your Overall Height',
    visualId: 'sign-height-limit-4-5m',
    difficulty: 2,
    tags: ['height-limit', 'carpark', 'roof-rack'],
  },
  {
    id: 'MSP-059',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'At a night-time road diversion, temporary mandatory signs ("Keep Right" and "40" speed limit) conflict with the normal lane markings painted on the road. Which should you follow?',
      zh: '在夜间道路施工改道处，临时设置的强制标志（如“靠右绕行”及“40”限速牌）与路面上原有的常规车道标线不一致。你应遵守哪一个？',
    },
    options: [
      {
        en: 'Ignore temporary signs and follow the permanent white lane lines painted on the asphalt.',
        zh: '忽略临时施工标志，继续按沥青路面上原有的永久白线行驶。',
      },
      {
        en: 'Obey the temporary mandatory and speed limit signs erected for the roadworks diversion (subject only to directions of a police officer or authorised traffic marshal).',
        zh: '遵守施工改道设置的临时强制及限速标志（现场如有交警或授权交通指挥员则服从其指挥）。',
      },
      {
        en: 'Stop in the middle of the lane and wait for daylight.',
        zh: '停在车道中央原地等到天亮。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Temporary traffic signs placed by LTA/authorised roadworks contractors legally govern the diverted traffic layout and must be obeyed carefully at reduced speed.',
      zh: '由陆交局或授权施工单位设置的临时改道交通标志与限速牌具有同等法律效力，在改道路段优先于原地面普通标线，必须减速遵照行驶。',
    },
    btdReference: 'BTD Road Works & Temporary Signs',
    visualId: 'sign-speed-limit-40',
    difficulty: 2,
    tags: ['temporary-signs', 'road-works', 'priority'],
  },
  {
    id: 'MSP-060',
    category: 'road-signs-mandatory-prohibitory',
    stem: {
      en: 'Why is the "STOP" sign uniquely designed as an eight-sided (octagonal) sign while almost all other mandatory and prohibitory signs are circular or triangular?',
      zh: '为什么在其他强制和禁令标志大多采用圆形或倒三角形时，唯独“STOP（停车）”标志被设计成独特的八角形？',
    },
    options: [
      {
        en: 'So eight vehicles can stop side by side behind the stop line.',
        zh: '为了表示停止线后可以并排停八辆车。',
      },
      {
        en: 'Because octagonal metal sheets reflect high-beam headlights less at night.',
        zh: '因为八角形金属板在夜间对远光灯的反光较弱。',
      },
      {
        en: 'So drivers from every direction can instantly recognise it by silhouette alone — even from behind, in poor visibility, or if the lettering is obscured.',
        zh: '让各个方向的驾驶者仅凭独特轮廓剪影（即便从背面观察、视线模糊或字迹被遮挡时）也能瞬间识别出该路口设有停车让行规定。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The octagon shape is reserved exclusively for the "STOP" sign (and inverted triangle exclusively for "GIVE WAY"), allowing motorists on both minor and major roads to recognise junction priority even from the rear silhouette.',
      zh: '八角形是全球及新加坡专为“STOP”保留的唯一形状（正如倒三角形专属于“GIVE WAY”），即使在暴雨逆光下或从背面看剪影，驾驶者也能一眼判断路口优先权归属。',
    },
    btdReference: 'BTD Traffic Signs — Unique Priority Sign Shapes',
    visualId: 'sign-stop',
    difficulty: 1,
    tags: ['stop-sign', 'octagon', 'sign-grammar'],
  },
];
