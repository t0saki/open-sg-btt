import { BttQuestion } from '../../../types/schema';

export const ROAD_MARKINGS_BUS_LANES_QUESTIONS: BttQuestion[] = [
  {
    id: 'RMB-001',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Along the edge of a road with no accompanying time plate, during which hours is parking/waiting prohibited on a SINGLE continuous yellow line?',
      zh: '在没有额外时间牌说明的路边“单黄实线（Single Continuous Yellow Line）”处，禁止泊车/等候的生效时段是什么？',
    },
    options: [
      {
        en: '7:00 AM to 7:00 PM, Monday to Saturday (except Sundays and Public Holidays).',
        zh: '周一至周六早上7:00至晚上7:00（星期日及公共假期除外）。',
      },
      {
        en: '24 hours a day, every day including Sundays and Public Holidays.',
        zh: '每天24小时全天候禁停（包括星期日及公共假期）。',
      },
      {
        en: '7:30 AM to 9:30 AM and 5:00 PM to 8:00 PM on weekdays only.',
        zh: '仅限工作日早7:30至9:30及晚5:00至8:00。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A single continuous yellow line along the kerb prohibits waiting/parking from 7:00 AM to 7:00 PM, Monday to Saturday, excluding Sundays and Public Holidays (unless signs state otherwise).',
      zh: '路缘单黄实线默认在周一至周六 7:00 AM – 7:00 PM 禁止停放等候；晚7点至次日早7点以及周日和公共假期全天允许泊车（前提是不违反路口6米、巴士站9米、消防栓3米等禁停规定）。',
    },
    cnDriverTrap: {
      en: 'In Mainland China, a yellow solid kerb line usually means 24/7 no parking! In Singapore, SINGLE yellow = 7am–7pm Mon–Sat (free to park overnight & Sundays/PH); DOUBLE yellow = 24/7!',
      zh: '与国内路牙单黄实线全天禁停不同！新加坡“单黄实线”仅管周一至周六早7点到晚7点（夜间及周日/公假可停），“双黄实线”才是全天24小时禁停！',
    },
    btdReference: 'BTD Road Markings — Single Continuous Yellow Line',
    visualId: 'marking-single-yellow-line',
    difficulty: 1,
    tags: ['road-marking', 'single-yellow-line', 'parking-hours', 'cn-trap'],
  },
  {
    id: 'RMB-002',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is 3:00 PM on a Public Holiday. May you park your car beside a single continuous yellow line (assuming it is away from junctions, bus stops, and fire hydrants, and no special sign applies)?',
      zh: '现在是公共假期下午3:00。如果远离路口、巴士站和消防栓且无特殊禁牌，你可以把车停在路边单黄实线旁吗？',
    },
    options: [
      {
        en: 'No, single yellow lines apply on Public Holidays until 5:00 PM.',
        zh: '不可以，公共假期单黄线禁停持续到下午5:00。',
      },
      {
        en: 'Yes, parking is permitted all day on Sundays and Public Holidays along a standard single continuous yellow line.',
        zh: '可以，标准单黄实线在星期日和公共假期全天允许泊车。',
      },
      {
        en: 'Only electric vehicles and motorcycles may park there on Public Holidays.',
        zh: '公共假期仅允许电动车和摩托车在此停放。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Standard single continuous yellow lines do NOT operate on Sundays or Public Holidays (nor between 7:00 PM and 7:00 AM on other days).',
      zh: '标准路缘单黄实线在星期日及法定公共假期全天不生效，只要不触犯路口/消防栓/巴士站距离规定且无额外禁牌，即可合法停放。',
    },
    btdReference: 'BTD Road Markings — Single Yellow Line Sunday/PH Exemption',
    visualId: 'marking-single-yellow-line',
    difficulty: 2,
    tags: ['single-yellow-line', 'public-holiday', 'parking'],
  },
  {
    id: 'RMB-003',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'During restricted hours (e.g., Tuesday at 11:00 AM), are you allowed to stop briefly on a single continuous yellow line to let a passenger alight immediately?',
      zh: '在禁停时段内（例如周二上午11:00），你可以在单黄实线处短暂靠边让乘客立即下车吗？',
    },
    options: [
      {
        en: 'No, stopping for even 2 seconds is illegal.',
        zh: '不可以，哪怕停2秒钟也违法。',
      },
      {
        en: 'Only if you switch off the engine and leave the boot open.',
        zh: '只有熄火并打开后备箱才可以。',
      },
      {
        en: 'Yes, stopping briefly for the immediate picking up or alighting of passengers is allowed, provided you drive off immediately afterwards.',
        zh: '可以，允许为了乘客立即上车或下车而短暂靠停，但上下完必须即刻驶离。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Single and double continuous yellow lines prohibit PARKING/WAITING, not immediate boarding or alighting of passengers. Once the passenger steps out/in, you must move off at once.',
      zh: '单黄实线和双黄实线禁止的是“泊车/等候（Parking/Waiting）”，允许乘客即上即下（Immediate pick-up/drop-off），但严禁在原地等人或装卸货物逗留。',
    },
    btdReference: 'BTD Road Markings — Yellow Line Passenger Alighting',
    visualId: 'marking-single-yellow-line',
    difficulty: 2,
    tags: ['single-yellow-line', 'pick-up-drop-off'],
  },
  {
    id: 'RMB-004',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What is the rule for DOUBLE continuous yellow lines painted along the side of a road?',
      zh: '沿道路边缘施划的“双黄实线（Double Continuous Yellow Lines）”执行什么规定？',
    },
    options: [
      {
        en: 'No parking or waiting at ALL times (24 hours daily, including Sundays and Public Holidays), except for immediate passenger pick-up or drop-off.',
        zh: '全天候24小时（包括周日及公共假期）禁止泊车或等候，仅允许乘客立即上下车后即刻驶离。',
      },
      {
        en: 'No parking from 7:00 AM to 11:00 PM, with free overnight parking after 11:00 PM.',
        zh: '早7:00至晚11:00禁停，晚11:00后允许过夜泊车。',
      },
      {
        en: 'No driving in the leftmost lane at any time.',
        zh: '任何时候禁止在最左侧车道行驶。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Double continuous yellow lines mean No Parking / No Waiting 24 hours a day, 7 days a week (including Sundays and Public Holidays). Immediate passenger boarding/alighting is allowed unless a "No Stopping" sign is also posted.',
      zh: '路边双黄实线代表全年无休24小时（含周日及公假）禁止泊车等候；除非同时立有红叉“No Stopping”牌，否则仅允许乘客即停即走上下车。',
    },
    cnDriverTrap: {
      en: 'BIG COLOUR SWAP FROM CHINA! In China, double YELLOW lines divide opposing traffic down the MIDDLE of the road! In Singapore, road-centre dividers are WHITE, while double YELLOW lines sit on the KERB EDGE for 24/7 no-parking!',
      zh: '【中新标线颜色大反转】国内“双黄实线”画在马路正中央分隔对向车流；新加坡马路正中央画的是【双白实线】，而【双黄实线】画在马路侧边路缘上代表24小时禁泊车！',
    },
    btdReference: 'BTD Road Markings — Double Continuous Yellow Lines',
    visualId: 'marking-double-yellow-line',
    difficulty: 1,
    tags: ['road-marking', 'double-yellow-line', 'parking'],
  },
  {
    id: 'RMB-005',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'A driver pulls over on double continuous yellow lines at 10:30 PM on Sunday, keeps the engine running, turns on hazard lights, and stays in the driver’s seat for 8 minutes waiting for a family member. Is this legal?',
      zh: '周日晚上10:30，一名司机把车停在路边双黄实线上，引擎不熄火、开着双闪灯坐在驾驶座里等家人8分钟。这样合法吗？',
    },
    options: [
      {
        en: 'Yes, it is legal because the driver never left the vehicle and the engine stayed running.',
        zh: '合法，因为司机没有离开驾驶室且引擎未熄火。',
      },
      {
        en: 'No — causing a vehicle to remain stationary to wait (even with the driver inside and engine idling) legally constitutes illegal parking on double yellow lines.',
        zh: '不合法——将车停在双黄实线上等人（即使司机在车内、不熄火开双闪）在法律上已构成违例泊车/等候。',
      },
      {
        en: 'Yes, because double yellow lines do not apply after 10:00 PM on Sundays.',
        zh: '合法，因为周日晚上10:00后双黄实线失效。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under Singapore LTA/Traffic rules, "parking" means bringing a vehicle to a stationary position and causing it to wait for any purpose other than immediate passenger pick-up/alighting — staying in the seat with hazard lights on does NOT excuse waiting!',
      zh: '新加坡法律对“Parking（泊车）”的定义非常严格：除乘客正在上下车的那几秒外，只要停着等人（哪怕人在车里踩着刹车、开着双闪）都算违例停放，双黄线周日深夜照样开罚单！',
    },
    cnDriverTrap: {
      en: 'Forget the excuse "人在车上不算违停"! LTA CCTV cameras automatically issue fines if your car lingers on yellow/zig-zag lines even with you sitting inside.',
      zh: '千万摒弃“人在车里不算违停”的老观念！新加坡LTA全自动电眼只要识别车辆在禁停线停留超时，不管车里有没有人、开没开双闪，直接寄罚单！',
    },
    btdReference: 'BTD Road Markings & Legal Definition of Parking',
    visualId: 'marking-double-yellow-line',
    difficulty: 2,
    tags: ['double-yellow-line', 'waiting-trap', 'cctv', 'cn-trap'],
  },
  {
    id: 'RMB-006',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What is the meaning of a SINGLE yellow zig-zag line painted along the side of the road?',
      zh: '沿道路侧边施划的“单条黄色曲折线/锯齿线（Single Yellow Zig-Zag Line）”表示什么规定？',
    },
    options: [
      {
        en: 'No stopping even for 1 second to drop off passengers.',
        zh: '连1秒钟让乘客下车也绝对禁止。',
      },
      {
        en: 'Parking allowed after 7:00 PM and on Sundays.',
        zh: '晚上7:00以后及星期日允许泊车。',
      },
      {
        en: 'No waiting / no parking at ALL times (24/7), though immediate picking up and letting down of passengers is permitted.',
        zh: '全天候24小时禁止泊车等候（违者罚款并记分），但允许乘客即上即下后立即驶离。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'A SINGLE yellow zig-zag line means No Parking at all times (24/7), while still allowing immediate passenger pick-up or drop-off. (By contrast, DOUBLE yellow zig-zag lines prohibit even immediate stopping!)',
      zh: '“单黄曲折线（Single Yellow Zig-Zag）”表示24小时严禁泊车等候，但仍允许乘客即停即走上下客。（注意对比：“双黄曲折线 Double Yellow Zig-Zag”则连即停上下客也严禁！）',
    },
    btdReference: 'BTD Road Markings — Single Yellow Zig-Zag Line',
    visualId: 'marking-single-zig-zag-yellow',
    difficulty: 2,
    tags: ['road-marking', 'single-zig-zag-yellow', 'parking'],
  },
  {
    id: 'RMB-007',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'How do DOUBLE yellow zig-zag lines along a kerb differ from a SINGLE yellow zig-zag line?',
      zh: '路边的“双黄曲折线（Double Yellow Zig-Zag Lines）”与“单黄曲折线（Single Yellow Zig-Zag Line）”有何关键区别？',
    },
    options: [
      {
        en: 'Double yellow zig-zag lines prohibit ALL stopping and parking at all times (not even momentary passenger pick-up/alighting), whereas a single yellow zig-zag allows immediate pick-up/alighting.',
        zh: '双黄曲折线全天候严禁一切停车（连1秒上下客都不行）；单黄曲折线全天候禁泊车，但允许即停即走上下客。',
      },
      {
        en: 'Single yellow zig-zag is stricter than double yellow zig-zag.',
        zh: '单黄曲折线比双黄曲折线更严格。',
      },
      {
        en: 'Double yellow zig-zag applies only on weekdays.',
        zh: '双黄曲折线仅在工作日生效。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Memorise the Singapore yellow kerb ladder: Single Yellow (No Park 7am–7pm Mon–Sat, drop-off OK) -> Double Yellow / Single Yellow Zig-Zag (No Park 24/7, immediate drop-off OK) -> Double Yellow Zig-Zag (NO STOPPING AT ALL 24/7!).',
      zh: '一招背死新加坡路边黄线四级阶梯：①单黄直=早7晚7禁泊(可上下客) → ②双黄直/③单黄锯齿=24h禁泊(可即停上下客，锯齿线罚更重还扣分) → ④双黄锯齿=24h绝对禁停(连上下客都违法)！',
    },
    cnDriverTrap: {
      en: 'Singapore’s kerbside yellow zig-zag system does not exist in Mainland China in this 4-tier form — memorise Single Zig-Zag (immediate drop-off OK) vs Double Zig-Zag (ZERO stopping)!',
      zh: '中国大陆没有“单黄锯齿可即停上下客 vs 双黄锯齿连上下客都禁”这套分级标线，考前务必把这四级阶梯记牢！',
    },
    btdReference: 'BTD Road Markings — Single vs Double Yellow Zig-Zag',
    visualId: 'marking-single-zig-zag-yellow',
    difficulty: 3,
    tags: ['yellow-zig-zag', 'double-yellow-zig-zag', 'comparison', 'cn-trap'],
  },
  {
    id: 'RMB-008',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What do WHITE zig-zag lines painted on both sides of the approach to a zebra or signalised pedestrian crossing mean?',
      zh: '在斑马线或人行过道前后两侧施划的“白色曲折线/锯齿线（White Zig-Zag Lines）”代表什么强制规定？',
    },
    options: [
      {
        en: 'Slow down only; overtaking and quick passenger drop-off remain permitted.',
        zh: '只需减速；超车和快速上下客仍然允许。',
      },
      {
        en: 'Approaching pedestrian crossing — you MUST NOT overtake any moving or stationary vehicle, and MUST NOT stop or park within the white zig-zag zone (except to give way to pedestrians or in traffic queues).',
        zh: '临近人行横道控制区——在白色曲折线区域内严禁超车，且全天候严禁停车上下客或泊车（礼让行人或前车排队除外）。',
      },
      {
        en: 'Rumble strips meant to wake up drowsy expressway drivers.',
        zh: '用于震醒快速公路疲劳司机的减速震荡标线。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'White zig-zag lines mark a Pedestrian Crossing Controlled Area: (1) Slow down and prepare to stop for pedestrians; (2) STRICTLY NO OVERTAKING; (3) STRICTLY NO STOPPING/PARKING (not even to drop off passengers)!',
      zh: '白色曲折线（White Zig-Zag）划定了人行横道严管区，三大铁律必考：① 减速备刹礼让行人；② 严禁超越任何行驶或静止车辆；③ 全天候严禁泊车或临时停车上下客！',
    },
    cnDriverTrap: {
      en: 'In China recent cities added菱形预告标线 / 纵向减速标线 before crosswalks (warning only). Singapore’s WHITE ZIG-ZAG lines are a hard legal exclusion zone: NO overtaking + NO stopping/drop-off = heavy fine + demerit points!',
      zh: '国内人行横道前多为菱形预告标线；新加坡的白色锯齿曲折线是高压法律禁区——压进白锯齿区“超车”或“靠边停3秒下客”全部直接扣分重罚！',
    },
    btdReference: 'BTD Road Markings & Pedestrian Crossing Rules — White Zig-Zag Lines',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['white-zig-zag', 'pedestrian-crossing', 'no-overtaking', 'no-stopping', 'cn-trap'],
  },
  {
    id: 'RMB-009',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Inside a WHITE zig-zag pedestrian crossing zone, a slow cyclist or van is moving at 20 km/h ahead of you. Are you allowed to overtake it within the white zig-zag lines?',
      zh: '在人行横道前的白色曲折线（White Zig-Zag）区域内，前方有一辆时速20公里的慢车或脚踏车。你可以在白色曲折线范围内超越它吗？',
    },
    options: [
      {
        en: 'Yes, if no pedestrian is currently visible on the zebra stripes.',
        zh: '可以，只要斑马线上当前没看到行人即可。',
      },
      {
        en: 'Yes, you may overtake two-wheeled bicycles inside white zig-zag zones.',
        zh: '可以，白色曲折线内允许超越两轮脚踏车。',
      },
      {
        en: 'No — overtaking any moving or stationary vehicle inside the white zig-zag zone is strictly prohibited because it blocks sightlines to pedestrians.',
        zh: '绝对不可以——在白色曲折线控制区内严禁超越任何行驶或静止的车辆，以免遮挡观察过街行人的视线。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Rule 11 of the Road Traffic (Pedestrian Crossings) Rules strictly forbids passing ahead of the foremost moving vehicle or any stationary vehicle stopped at the crossing within the white zig-zag zone.',
      zh: '《人行横道交通规则》明文规定，在白色曲折线区域内严禁超越最前方的行驶车辆或任何停让车辆，以防视线遮挡撞上过街行人。',
    },
    btdReference: 'Road Traffic (Pedestrian Crossings) Rules — No Overtaking in White Zig-Zag',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['white-zig-zag', 'no-overtaking', 'pedestrian-safety'],
  },
  {
    id: 'RMB-010',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You intend to drive STRAIGHT across a signalised junction painted with a Yellow Box (黄格路口). Your traffic light is GREEN, but queued traffic ahead blocks the exit on the far side of the Yellow Box. What must you do?',
      zh: '你准备直行通过画有黄色方格标线（Yellow Box，黄格路口）的信号灯路口。虽然你方向的绿灯亮着，但黄格对面的出口车道已被排队车辆堵满。你必须怎么做？',
    },
    options: [
      {
        en: 'Wait BEHIND the stop line / before the Yellow Box until there is clear space on the far side for your entire vehicle to exit the box without stopping.',
        zh: '在停止线/黄格线外停车等待，直到黄格对面出口腾出足够整车驶离的空间后再进入。',
      },
      {
        en: 'Drive into the Yellow Box immediately while the light is green so cross-traffic cannot move later.',
        zh: '趁绿灯立刻开进黄格内占住位置，免得待会儿横向车流插进来。',
      },
      {
        en: 'Enter the Yellow Box halfway as long as your rear wheels stay outside the box.',
        zh: '只要后轮留在黄格外，可以把前半截车身探进黄格内等待。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Even when your traffic light is GREEN, you MUST NOT enter a Yellow Box Junction when going straight (or turning left) unless your exit road/lane is completely clear so your vehicle will not become stationary inside the box!',
      zh: '即便绿灯亮起，直行（或左转）车辆只要看到黄格出口方向拥堵无法顺畅驶出，就必须停在黄格线外等候！开进去被堵停在黄格内即构成违章罚款（$100）。',
    },
    cnDriverTrap: {
      en: 'Singapore Mandarin calls Yellow Box Junctions "黄格（路口）" (vs Mainland China’s "网状线区域") — never follow a slow queue blindly into a Yellow Box on green!',
      zh: '华文卷术语对照：国内称“网状线区域”，新加坡官方华文卷称“黄格（Yellow Box）”；绿灯直行只要前车排满没腾出空位，绝对不准跟进黄格！',
    },
    btdReference: 'BTD Road Markings — Yellow Box Junction Rule',
    visualId: 'marking-yellow-box-junction',
    difficulty: 1,
    tags: ['yellow-box', 'junction', 'green-light-trap'],
  },
  {
    id: 'RMB-011',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What is the SOLE legal exception that permits a driver to enter a Yellow Box Junction and wait stationary inside it?',
      zh: '在什么唯一合法例外情况下，驾驶者可以驶入黄色方格路口（Yellow Box）并在格内停车等待？',
    },
    options: [
      {
        en: 'When turning left into a congested shopping mall carpark.',
        zh: '左转排队进入拥堵的商场停车场时。',
      },
      {
        en: 'When turning RIGHT, provided your exit road is clear and you are prevented from completing the turn ONLY by oncoming traffic or other vehicles ahead also waiting to turn right.',
        zh: '准备右转时——前提是右转后的出口道路畅通，且你仅因等待礼让对向直行来车（或前方同样等待右转的前车）而暂停在黄格内。',
      },
      {
        en: 'There is zero exception — stopping inside a Yellow Box for any turn is always an offence.',
        zh: '没有任何例外——无论往哪个方向转弯，停在黄格内一律算违章。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Crucial BTT rule! You MAY enter and wait in a Yellow Box when turning RIGHT if your right-hand exit lane is clear and you are held up solely by oncoming vehicles or other right-turning vehicles ahead.',
      zh: 'BTT超核心考点！黄格路口唯一的合法停等例外是“右转待转”：只要右侧目标出口车道畅通，仅因礼让迎面直行车流（或跟在同样等右转的前车后）而停在黄格内，完全合法！',
    },
    cnDriverTrap: {
      en: 'HUGE contrast with Mainland China! In China’s 网状线区域, stopping inside for ANY reason (including turning) is strictly illegal. In Singapore’s Yellow Box, entering to wait for oncoming traffic when TURNING RIGHT (with a clear right exit) IS LEGAL and expected!',
      zh: '与国内“黄色网状线内任何情况严禁停车”截然不同！在新加坡黄格路口，若右侧出口畅通，右转车驶入黄格内停着等待对向直行车通过是完全合法的标准操作（选“绝对不能进”反而会答错）！',
    },
    btdReference: 'BTD Road Markings — Yellow Box Right-Turn Exception',
    visualId: 'marking-yellow-box-junction',
    difficulty: 3,
    tags: ['yellow-box', 'right-turn-exception', 'cn-trap'],
  },
  {
    id: 'RMB-012',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You want to turn RIGHT at a Yellow Box Junction, and oncoming traffic has stopped, BUT the road on your right (your intended exit) is completely jammed bumper-to-bumper back to the junction. May you enter the Yellow Box?',
      zh: '你想在黄格路口右转，对向已经没车，但你右侧要转进去的那条出口道路已经彻底堵死排到了路口边。此时你可以驶入黄格吗？',
    },
    options: [
      {
        en: 'Yes, right-turning vehicles are always exempt from Yellow Box rules.',
        zh: '可以，右转车辆在任何情况下都豁免黄格限制。',
      },
      {
        en: 'Yes, as long as your right indicator is flashing.',
        zh: '可以，只要打着右转向灯就行。',
      },
      {
        en: 'No — because your exit road to the right is blocked by stationary traffic (not oncoming traffic), entering would trap you inside the Yellow Box!',
        zh: '不可以——因为阻挡你的是右侧出口道路本身的拥堵死车（而非对向来车），此时驶入会被困在黄格内阻断交通，属于违章！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Read the Yellow Box right-turn exception carefully! It applies ONLY when your exit road is clear and you are obstructed solely by oncoming traffic (or vehicles waiting for oncoming traffic). If the right-hand exit itself is jammed, stay OUT of the box!',
      zh: '吃透黄格右转例外的边界条件！只有当“右边要进的出口路是空的，仅仅在等对向直行车过完”时才能进黄格待转；如果右边出口路本身已经堵死，开进去照样吃罚单！',
    },
    btdReference: 'BTD Road Markings — Yellow Box Blocked Right Exit Trap',
    visualId: 'marking-yellow-box-junction',
    difficulty: 3,
    tags: ['yellow-box', 'right-turn-trap', 'blocked-exit'],
  },
  {
    id: 'RMB-013',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What rules apply along a road divided down the middle by DOUBLE continuous white lines?',
      zh: '道路中央画有“双白实线（Double Continuous White Lines）”的路段适用哪些规定？',
    },
    options: [
      {
        en: 'You must NOT cross or straddle the lines, must NOT overtake or U-turn across them, and must NOT park on either side of the road opposite them.',
        zh: '严禁越线或骑压双白实线，严禁越线超车或掉头，且严禁在双白实线两侧对应的路边泊车。',
      },
      {
        en: 'You may cross them briefly to overtake slow cyclists and lorries if no oncoming car is visible.',
        zh: '若看不到对向来车，可以短暂借道压过双白实线超越慢车。',
      },
      {
        en: 'Parking along the left kerb is allowed even when there are double continuous white centre lines.',
        zh: '即便路中央是双白实线，仍允许在左侧路缘停放车辆。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Double continuous white lines act as a virtual physical divider: (1) No crossing/straddling/overtaking/U-turning (4 demerit points); AND (2) No parking on either side of the road parallel to continuous white centre lines (because parked cars would force following traffic to cross the solid white line)!',
      zh: '中央双白实线等同于实体隔离墙：① 严禁压越、借道超车或掉头（违者记4分）；② 道路两侧路边也严禁泊车（因为一旦路边停车，后车就不得不违章压双白实线绕行——这是BTT隐藏高频考点）！',
    },
    cnDriverTrap: {
      en: 'Hidden BTT gem: Even if the left kerb has NO yellow line painted, you CANNOT park opposite a continuous white centre line!',
      zh: 'BTT隐藏必考细节：哪怕路牙子没画黄线，只要马路中间是连续白实线（单白实线或双白实线），路边一律严禁泊车！',
    },
    btdReference: 'BTD Road Markings — Double Continuous White Lines & Parking Ban',
    visualId: 'marking-double-continuous-white',
    difficulty: 2,
    tags: ['double-white-lines', 'no-overtaking', 'no-parking', 'cn-trap'],
  },
  {
    id: 'RMB-014',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Inside Singapore expressway tunnels (such as KPE, MCE, or CTE tunnels), lanes moving in the same direction are often separated by continuous white lines. What does this mean?',
      zh: '在新加坡快速公路隧道内（如KPE、MCE或CTE隧道），同向各车道之间常施划连续白实线（或双白实线）。这意味着什么？',
    },
    options: [
      {
        en: 'Lane changing is permitted as long as you signal for 3 seconds.',
        zh: '只要提前打转向灯满3秒即可变道。',
      },
      {
        en: 'Stay in your lane — lane changing across continuous white lines inside the tunnel is prohibited.',
        zh: '保持在当前车道行驶——严禁在隧道内跨越连续白实线变道超车。',
      },
      {
        en: 'Switch off your headlights because tunnel lighting reflects off solid white lines.',
        zh: '关闭大灯，因为隧道照明会在白实线上反光。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Where tunnel lanes are divided by continuous single or double white lines, changing lanes across them is strictly prohibited and enforced by overhead cameras (4 demerit points).',
      zh: '隧道内施划连续单白实线或双白实线的路段严禁变道（头顶设有密集抓拍电眼，违章压线变道记4分罚款），入洞前应提前选好出口方向对应的车道。',
    },
    btdReference: 'BTD Tunnel Rules & Continuous White Lane Lines',
    visualId: 'marking-double-continuous-white',
    difficulty: 1,
    tags: ['double-white-lines', 'tunnel', 'lane-discipline'],
  },
  {
    id: 'RMB-015',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'While driving along a road with a broken white centre line, you notice the painted white dashes are becoming LONGER and the gaps between them are becoming SHORTER. What is this telling you?',
      zh: '沿中心白色虚线道路行驶时，你发现地面白色虚线的“线段明显变长、间隔明显变短”。这向你传递什么重要信号？',
    },
    options: [
      {
        en: 'You are entering a high-speed overtaking zone where passing is encouraged.',
        zh: '你正在进入鼓励超车的高速超车区。',
      },
      {
        en: 'The road ahead is turning into a carpark.',
        zh: '前方道路即将变成停车场。',
      },
      {
        en: 'Hazard ahead (such as a junction, bend, hill crest, or pedestrian crossing) — slow down, stay in your lane, and do not start overtaking.',
        zh: '前方存在危险点（如路口、弯道、坡顶或人行横道）——请减速保持原车道，切勿在此发起超车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Classic BTT exam favourite! Standard lane divider dashes have short strokes and wide gaps; as you approach a hazard or continuous line, the white strokes become LONGER and gaps SHORTER ("Hazard Warning Line") to warn you not to overtake or change lanes unnecessarily.',
      zh: 'BTT经典高频必考题！普通分道虚线是“短线长空隙”；当靠近路口、弯道或实线前，标线会变成“长白线段+短空隙”（危险警示虚线），提醒前方即将进入实线或危险区，切勿变道或超车！',
    },
    cnDriverTrap: {
      en: 'Subtle marking detail rarely noticed in China’s Subject 1! Whenever BTT asks what "longer white lines with shorter gaps" mean -> always pick "Warning of an approaching hazard / junction ahead"!',
      zh: '国内科目一极少单考的标线细节，但新加坡BTT超高频出题！看到“白色虚线变长、间隔变短（longer lines, shorter gaps）”秒选“警告前方接近危险点或路口”！',
    },
    btdReference: 'BTD Road Markings — Broken White Lines (Hazard Lengthening)',
    visualId: 'marking-broken-white-centre',
    difficulty: 2,
    tags: ['broken-white-line', 'hazard-warning-line', 'high-yield'],
  },
  {
    id: 'RMB-016',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'On a two-way single carriageway divided by standard broken white centre lines, when may you cross the line?',
      zh: '在由标准白色中心虚线分隔的双向单车道上，什么情况下允许越过该中心虚线？',
    },
    options: [
      {
        en: 'Only to overtake or turn right when the road ahead is completely clear, safe, and free of any prohibitory signs.',
        zh: '仅在前方对向完全无来车、视野清晰安全且无禁超/禁右转标志时，方可短暂越线超车或右转。',
      },
      {
        en: 'Whenever you wish to cruise down the middle of the road for better visibility.',
        zh: '任何时候为了获得更好视野都可以骑在路中央虚线上巡航。',
      },
      {
        en: 'Never — broken white centre lines cannot be crossed at any time.',
        zh: '绝不允许——白色中心虚线任何时候都不可跨越。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Standard broken white centre lines divide opposing traffic (or adjacent lanes); normally keep well to the left of the centre line, crossing it only when safe and clear to overtake or turn right.',
      zh: '平时应严格保持在中心虚线左侧行驶；只有在确认前方和对向安全无碍且无禁令标志时，才可越过白色虚线超车或右转。',
    },
    btdReference: 'BTD Road Markings — Standard Broken White Centre Line',
    visualId: 'marking-broken-white-centre',
    difficulty: 1,
    tags: ['broken-white-line', 'overtaking', 'keep-left'],
  },
  {
    id: 'RMB-017',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What is the rule regarding diagonal white V-shaped "Chevron Markings" (斜纹分流标线) painted at expressway exits and merges?',
      zh: '对于快速公路分岔出口或汇入口处施划的白色V字斜纹“导流标线（Chevron Markings）”，交通法规有何规定？',
    },
    options: [
      {
        en: 'Motorists may cut across chevron markings if they realise at the last second they need that exit.',
        zh: '最后一秒发现要下出口时，可以压过白色斜纹导流线变道出去。',
      },
      {
        en: 'Vehicles must NOT drive over, cross, stop, reverse, or park on chevron markings (except in a genuine breakdown emergency).',
        zh: '车辆严禁驶入、跨越、骑压或在白色斜纹导流线上停车、倒车、泊车（突发紧急故障避险除外）。',
      },
      {
        en: 'Chevron zones are designated waiting bays for carpool pick-ups.',
        zh: '斜纹导流区是拼车接客的指定等候区。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Chevron markings separate diverging or merging high-speed traffic streams. Crossing solid-bordered chevrons to make a last-minute exit or stopping on them is illegal and carries demerit points and fines.',
      zh: '白色斜纹分流区（Chevron markings，同国内高速导流线）用于隔离高速分流或合流车流，严禁压线强行切出切入，更严禁在导流线上停车查导航或倒车！',
    },
    btdReference: 'BTD Road Markings — Chevron Markings',
    visualId: 'marking-chevron-diverge',
    difficulty: 1,
    tags: ['chevron-markings', 'expressway', 'no-crossing'],
  },
  {
    id: 'RMB-018',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What do an inverted white triangle painted on your lane surface followed by double broken transverse white lines indicate?',
      zh: '车道地面画有倒立白色空心三角形，并在路口边缘画有双排白色横向虚线，这表示什么？',
    },
    options: [
      {
        en: 'Speed camera calibration zone ahead.',
        zh: '前方测速摄像头校准区。',
      },
      {
        en: 'You have priority over vehicles on the intersecting road.',
        zh: '你对横向交叉道路上的车辆享有优先通行权。',
      },
      {
        en: 'Give-way approach and give-way line — slow down, stop behind the double broken line if necessary, and yield to traffic on the major road or roundabout.',
        zh: '让路预告三角与让路线——请减速观察，必要时在双排白色虚线后停车，礼让主干道或交通圈内的车辆。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The painted inverted white triangle gives advance warning of the double dashed Give-Way line ahead at a major road junction, slip road, or roundabout entry.',
      zh: '地面白色倒三角标线配合路口双排白虚线即“让路标线（Give-Way Markings）”，要求减速并在必要时停在虚线后礼让主路或环岛内车辆。',
    },
    btdReference: 'BTD Road Markings — Give-Way Triangle & Dashed Line',
    visualId: 'marking-give-way-triangles',
    difficulty: 1,
    tags: ['give-way-triangles', 'road-marking', 'junction'],
  },
  {
    id: 'RMB-019',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'When stopping for a red traffic light or a "STOP" sign, where must your vehicle come to rest relative to the solid white transverse stop line?',
      zh: '遇到红灯或“STOP”标志停车时，你的车辆必须停在白色横向实线“停止线（Stop Line）”的什么位置？',
    },
    options: [
      {
        en: 'Completely behind (before) the solid white stop line so no part of your front bumper overhangs the line.',
        zh: '完全停在白色实线停止线之前（后方），确保前保险杠没有任何部分越过该线。',
      },
      {
        en: 'With the front wheels resting on top of the white stop line and rear wheels behind it.',
        zh: '前轮正好压在白色停止线上，后轮在线后。',
      },
      {
        en: 'Just past the stop line, directly on the pedestrian crossing stripes.',
        zh: '越过停止线，停在人行横道斑马线上。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Stopping with your front wheels or bumper across the solid white stop line encroaches onto the junction or pedestrian crossing and can trigger red-light cameras or practical-test demerits.',
      zh: '停车时整车（包括前保险杠最前端）必须完全停在白色实线停止线后方，压线或越线停车不仅侵占行人过道，还可能触发闯红灯电眼抓拍。',
    },
    btdReference: 'BTD Road Markings — Solid White Stop Line',
    visualId: 'marking-stop-line',
    difficulty: 1,
    tags: ['stop-line', 'red-light', 'junction'],
  },
  {
    id: 'RMB-020',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What are the official operating days and hours of a NORMAL (part-day) Bus Lane marked by a single continuous yellow line?',
      zh: '由“单条黄色实线”标示的新加坡“普通巴士专用道（Normal Bus Lane）”法定生效日期与时间段是什么？',
    },
    options: [
      {
        en: 'Monday to Saturday: 7:30 AM – 11:00 PM.',
        zh: '周一至周六：早上7:30至晚上11:00。',
      },
      {
        en: 'Monday to Friday: 7:30 AM – 9:30 AM and 5:00 PM – 8:00 PM (excluding Saturdays, Sundays, and Public Holidays).',
        zh: '周一至周五：早上7:30–9:30 以及 傍晚5:00–8:00（周六、周日及公共假期除外）。',
      },
      {
        en: 'Monday to Friday: 7:00 AM – 10:00 AM and 4:30 PM – 7:30 PM.',
        zh: '周一至周五：早上7:00–10:00 以及 下午4:30–7:30。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Memorise the exact figures! Normal Bus Lane (yellow line only) = Monday to Friday, 7:30 AM – 9:30 AM (2 morning hours) AND 5:00 PM – 8:00 PM (3 evening hours), EXCLUDING Saturdays, Sundays, and Public Holidays!',
      zh: '一分不差死记这组数字！普通巴士道（纯黄实线）生效时间：周一至周五 7:30 AM – 9:30 AM 及 5:00 PM – 8:00 PM（周六、周日、公共假期全天不限行）！',
    },
    cnDriverTrap: {
      en: 'Top-5 highest-frequency BTT number question! Watch distractor traps like "7:00am–9:00am" or "5:00pm–7:00pm" — it is strictly 7:30–9:30 AM and 5:00–8:00 PM!',
      zh: 'BTT排名前五的必考时间数字题！干扰项最爱写成7:00–9:00或5:00–7:00，正确数字是早【7:30–9:30】、晚【5:00–8:00】！',
    },
    btdReference: 'BTD Bus Lanes — Normal Bus Lane Hours',
    visualId: 'marking-bus-lane-normal',
    difficulty: 1,
    tags: ['bus-lane', 'normal-bus-lane', 'operating-hours', 'cn-trap'],
  },
  {
    id: 'RMB-021',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'How is a FULL-DAY Bus Lane visually distinguished on the road surface, and what are its exact operating hours?',
      zh: '“全天巴士专用道（Full-Day Bus Lane）”在路面标线上如何识别，其准确生效时段是什么？',
    },
    options: [
      {
        en: 'Single dashed yellow line; 24 hours daily from Monday to Sunday.',
        zh: '单条黄色虚线；周一至周日每天24小时。',
      },
      {
        en: 'Double white lines; Monday to Friday 7:30 AM – 8:00 PM.',
        zh: '双白实线；周一至周五早7:30至晚8:00。',
      },
      {
        en: 'A continuous yellow line WITH a parallel continuous RED inner line; Monday to Saturday from 7:30 AM to 11:00 PM (excluding Sundays and Public Holidays).',
        zh: '外侧黄色实线并排加画一条内侧红色实线（黄+红双色线）；周一至周六早上7:30至晚上11:00（仅星期日及公共假期除外）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Full-Day Bus Lanes have BOTH a solid yellow line AND a solid red line alongside it, operating continuously from 7:30 AM to 11:00 PM, MONDAY TO SATURDAY (15.5 hours straight, including all of Saturday daytime and evening!).',
      zh: '全天巴士道特征是“黄实线+红实线”双色并排！生效时间为周一至周六 7:30 AM – 11:00 PM 连续15.5个小时不间断（连周六全天直到晚11点都严禁私家车驶入！仅周日和公假豁免）。',
    },
    cnDriverTrap: {
      en: 'KILLER SATURDAY TRAP! Almost everyone assumes bus lanes are off on weekends or midday 12pm. Full-Day Bus Lanes (Yellow + Red line) run NON-STOP 7:30 AM – 11:00 PM Monday THROUGH SATURDAY!',
      zh: '魔鬼周六大坑！千万别以为周末或中午12点公交道随便走——只要地上有那条红线（黄+红全天巴士道），周一到周六早7:30到晚11:00全天连轴生效，周六下午开进去照样扣4分罚$130！',
    },
    btdReference: 'BTD Bus Lanes — Full-Day Bus Lane (Yellow + Red Line)',
    visualId: 'marking-bus-lane-fullday',
    difficulty: 2,
    tags: ['bus-lane', 'fullday-bus-lane', 'saturday-trap', 'cn-trap'],
  },
  {
    id: 'RMB-022',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is Wednesday at 2:15 PM (not a Public Holiday). Which bus lane may a private car legally drive along to go straight?',
      zh: '现在是周三下午2:15（非法定假日）。私家车可以合法驶入哪种巴士专用道直行？',
    },
    options: [
      {
        en: 'A Normal Bus Lane (yellow line only), because it is outside its 7:30–9:30 AM and 5:00–8:00 PM peak hours — but NOT a Full-Day Bus Lane (yellow + red line).',
        zh: '可驶入普通巴士道（纯黄线，此时处于非高峰豁免时段），但绝对不可驶入全天巴士道（黄+红线）。',
      },
      {
        en: 'Both Normal and Full-Day Bus Lanes, because 2:15 PM is off-peak.',
        zh: '普通巴士道和全天巴士道都可以，因为下午2:15属于平峰期。',
      },
      {
        en: 'Neither — all bus lanes prohibit private cars between 7:30 AM and 8:00 PM.',
        zh: '两种都不可以——所有巴士道在早7:30至晚8:00均禁行私家车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At 2:15 PM on Wednesday, a Normal Bus Lane is non-operational (between 9:30 AM and 5:00 PM), so private cars can and should keep left in it! However, a Full-Day Bus Lane (yellow + red) stays active uninterrupted from 7:30 AM to 11:00 PM.',
      zh: '周三下午2:15处于普通巴士道（纯黄线）9:30 AM – 5:00 PM 的空档期，私家车完全可以正常走该左道！但黄+红全天巴士道从早7:30直通晚11:00中午不休息，严禁驶入。',
    },
    btdReference: 'BTD Bus Lanes — Midday Weekday Comparison',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'midday', 'comparison'],
  },
  {
    id: 'RMB-023',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is Saturday at 6:30 PM (not a Public Holiday). You encounter a bus lane marked with BOTH a solid yellow line and a solid red line. May you drive along it?',
      zh: '现在是周六傍晚6:30（非公共假期）。你遇到一条同时画有黄实线和红实线的全天巴士道。你可以沿该车道直行吗？',
    },
    options: [
      {
        en: 'Yes, all bus lanes are free for private cars on Saturdays.',
        zh: '可以，周六所有巴士道均向私家车开放。',
      },
      {
        en: 'No — Full-Day Bus Lanes (yellow + red) operate on Saturdays from 7:30 AM to 11:00 PM.',
        zh: '不可以——全天巴士道（黄+红双实线）在周六早上7:30至晚上11:00照常限行生效。',
      },
      {
        en: 'Yes, if your car carries 3 or more passengers.',
        zh: '可以，只要车内载有3名及以上乘客。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Full-Day Bus Lanes operate Monday to Saturday, 7:30 AM – 11:00 PM. Only Sundays and Public Holidays (and overnight 11:00 PM – 7:30 AM) are exempt!',
      zh: '黄+红全天巴士道周六7:30 AM – 11:00 PM照常执罚（巴士车头都装有移动抓拍电眼！），只有周日、法定公共假期以及晚11:00至次日早7:30才允许驶入。',
    },
    cnDriverTrap: {
      en: 'On Saturday dinner outings in town (Orchard / Bugis / Chinatown), remember that Full-Day Bus Lanes (yellow + red) are STILL ACTIVE until 11:00 PM — plus Singapore buses carry front-mounted enforcement cameras!',
      zh: '周六晚开车去乌节路、武吉士或牛车水聚餐特别当心：市中心遍地都是黄+红全天巴士道，周六一直抓拍到【晚上11:00】，而且跟在SBS/SMRT巴士前面也会被巴士车头电眼拍下来！',
    },
    btdReference: 'BTD Bus Lanes — Saturday Full-Day Bus Lane Rule',
    visualId: 'marking-bus-lane-fullday',
    difficulty: 2,
    tags: ['fullday-bus-lane', 'saturday-trap'],
  },
  {
    id: 'RMB-024',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is Sunday at 9:00 AM (or a gazetted Public Holiday at 5:30 PM). Are private cars allowed to drive in BOTH Normal Bus Lanes and Full-Day Bus Lanes?',
      zh: '在星期日上午9:00（或法定公共假期傍晚5:30），私家车可以驶入普通巴士道和全天巴士道吗？',
    },
    options: [
      {
        en: 'Only Normal Bus Lanes; Full-Day Bus Lanes still operate on Sundays.',
        zh: '只能走普通巴士道；全天巴士道在周日仍然限行。',
      },
      {
        en: 'Neither; bus lanes operate 365 days a year.',
        zh: '都不可以；巴士道全年365天生效。',
      },
      {
        en: 'Yes — neither Normal Bus Lanes nor Full-Day Bus Lanes operate on Sundays or Public Holidays.',
        zh: '都可以——无论是普通巴士道还是全天巴士道，在星期日和法定公共假期全天均不限行。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Both Normal Bus Lanes and Full-Day Bus Lanes are completely non-operational all day on Sundays and gazetted Public Holidays.',
      zh: '在星期日（Sunday）和新加坡宪报公布的公共假期（Public Holiday），普通黄线巴士道与黄红全天巴士道全天双双豁免，私家车均可合法通行。',
    },
    btdReference: 'BTD Bus Lanes — Sunday & Public Holiday Exemption',
    visualId: 'marking-bus-lane-fullday',
    difficulty: 1,
    tags: ['bus-lane', 'sunday', 'public-holiday'],
  },
  {
    id: 'RMB-025',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'During operational bus lane hours (e.g., 8:15 AM on Tuesday), you need to turn LEFT into a side road ahead. Where and how may you cross into the bus lane?',
      zh: '在巴士道限行时段内（如周二早上8:15），你需要在前方路口左转进入支路。你应当在何处、以何种方式驶入巴士道完成左转？',
    },
    options: [
      {
        en: 'Stay out of the solid yellow bus lane until the line becomes DASHED/BROKEN just before the side road, check your left mirror and blind spot for buses/cyclists, then filter in to turn left.',
        zh: '在黄色实线段保持在巴士道外行驶，待临近支路标线变为“黄色虚线（Dashed line）”缺口处，观察左后视镜与左盲点避让巴士/脚踏车后，借虚线驶入并左转。',
      },
      {
        en: 'Enter the solid bus lane 500 metres early so you do not miss your turn.',
        zh: '提前500米直接压过黄实线进入巴士道直行，以免错过路口。',
      },
      {
        en: 'Turn left sharply from the second lane right across the front of a moving bus.',
        zh: '不进左道，直接从第二车道在行驶巴士车头前一把横切左转。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Before every permitted left turn or property access, the bus lane line breaks into DASHED yellow (or dashed yellow+red) markings. Wait until that dashed section, yield to buses in the bus lane, filter left, and make your left turn!',
      zh: '在每个允许左转的路口或建筑出入口前，巴士道边线都会变成“虚线（Broken/Dashed line）”过渡段！必须等到虚线处（严禁提前压实线长距离借道，也严禁在第二道直接横切左转），礼让道内巴士后进入左转。',
    },
    cnDriverTrap: {
      en: 'Just like China’s 公交车道路口虚线借道右转, except in Singapore it is on the LEFT! Never cross the solid bus lane line early, and never use the dashed section just to go straight!',
      zh: '原理与国内“公交专用道临近路口虚线处借道转弯”一致，只是方向在左边！切记两点：①绝不提前压实线进去；②进了虚线必须真左转，绝不能借虚线直行超车！',
    },
    btdReference: 'BTD Bus Lanes — Dashed Line Left-Turn Entry',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'dashed-bus-lane', 'left-turn', 'cn-trap'],
  },
  {
    id: 'RMB-026',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'During active bus lane hours, may you enter a dashed/broken bus lane section before a junction in order to overtake slow traffic and continue STRAIGHT across the junction?',
      zh: '在巴士道生效时段内，你可以借路口前的巴士道虚线缺口驶入巴士道，超越慢车后直接直行冲过路口吗？',
    },
    options: [
      {
        en: 'Yes, dashed markings permit any manoeuvre including overtaking straight through.',
        zh: '可以，虚线允许包括直行超车在内的任何动作。',
      },
      {
        en: 'No — dashed bus lane sections may ONLY be used by non-buses to turn left into a side road/access or when emerging from a side road/access.',
        zh: '不可以——在限行时段内，巴士道虚线段仅限非巴士车辆“左转进入支路/出入口”或“从支路/出入口驶出并入主道”使用，严禁借道直行！',
      },
      {
        en: 'Yes, if no public bus is within 100 metres behind you.',
        zh: '可以，只要后方100米内没有公共巴士即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Using a dashed bus lane break during restricted hours to bypass a queue and go straight across a junction is a classic bus-lane violation ($130 fine + 4 demerit points).',
      zh: '限行时段内借路口巴士道虚线段“假装左转实则直行加塞”会被路口及巴士电眼精准抓拍，罚款$130并记4分！',
    },
    btdReference: 'BTD Bus Lanes — Misuse of Dashed Section Prohibited',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'dashed-bus-lane', 'no-going-straight'],
  },
  {
    id: 'RMB-027',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You are emerging from a shopping mall driveway on a weekday at 8:30 AM onto a road that has an active Full-Day Bus Lane in the leftmost lane. How must you join the road?',
      zh: '周二早上8:30你从商场出口左转驶上主干道，主路最左侧是一条正在生效的全天巴士道（门口为虚线缺口）。你应如何正确驶入主路？',
    },
    options: [
      {
        en: 'Stay inside the Full-Day Bus Lane for the next 2 km since you entered legally from a driveway.',
        zh: '既然是从出口合法拐进来的，就可以顺着全天巴士道继续开2公里。',
      },
      {
        en: 'Refuse to exit the shopping mall until 11:00 PM.',
        zh: '一直困在商场里等到晚上11:00再出来。',
      },
      {
        en: 'Give way to buses/traffic, turn out through the dashed bus-lane break, and filter promptly and safely out of the bus lane into the adjacent general traffic lane.',
        zh: '先礼让巴士及主路右侧来车，经门口虚线段驶出后，打右灯观察盲点，及时安全地驶离巴士道并入相邻普通行车道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'When exiting a side road or driveway across an active bus lane, cross via the dashed section after yielding, and move out of the bus lane into the regular lane as soon as safely possible.',
      zh: '在限行时段从支路或大厦出口拐出时，允许借门口虚线段跨过巴士道，但必须在确认右侧安全后尽快打右灯驶出巴士道并入普通车道，不得顺着巴士道一直往前开。',
    },
    btdReference: 'BTD Bus Lanes — Emerging from Side Road',
    visualId: 'marking-bus-lane-fullday',
    difficulty: 2,
    tags: ['bus-lane', 'merging-out', 'side-road'],
  },
  {
    id: 'RMB-028',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Besides scheduled public buses, which road users are permitted by law to travel inside an active bus lane in Singapore?',
      zh: '除公共路线巴士外，新加坡法律还允许哪些道路使用者在生效时段的巴士专用道内通行？',
    },
    options: [
      {
        en: 'Emergency vehicles on duty (ambulances, fire engines, police vehicles) and pedal bicycles ridden safely near the left edge.',
        zh: '执行紧急任务的救援警务车辆（救护车、消防车、警车），以及靠左边缘安全骑行的脚踏车（自行车）。',
      },
      {
        en: 'Private-hire cars (such as Grab) carrying paying passengers.',
        zh: '载有付费乘客的网约私召车（如Grab）。',
      },
      {
        en: 'Motorcars displaying a probationary triangle plate.',
        zh: '贴有新手实习三角牌（P牌）的私家轿车。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Emergency vehicles on duty and cyclists (riding single file near the left kerb) are permitted in bus lanes; private cars, PHVs (Grab/Gojek), and motorcycles are prohibited during operational hours.',
      zh: '执行公务的救护车/消防车/警车以及靠左骑行的脚踏车允许使用巴士专用道（因此巴士和左转车在巴士道内必须注意避让自行车！）；私家车、网约车（Grab）及摩托车在限行时段一律禁行。',
    },
    btdReference: 'BTD Bus Lanes — Exempt Vehicles & Cyclists',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'exempt-vehicles', 'cyclists', 'emergency-vehicles'],
  },
  {
    id: 'RMB-029',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What penalty applies under Singapore’s Driver Improvement Points System (DIPS) when a motorist unlawfully drives in a bus lane during restricted hours?',
      zh: '在新加坡违例记分制（DIPS）下，驾驶者在限行时段违规驶入巴士专用道会受到什么处罚？',
    },
    options: [
      {
        en: 'A verbal warning only with zero fine and zero demerit points.',
        zh: '仅口头警告，无罚款也无违章记分。',
      },
      {
        en: 'A composition fine ($130 for light vehicles) PLUS 4 demerit points.',
        zh: '处以销案罚款（轻型车$130）并记4分违例分。',
      },
      {
        en: 'Immediate 2-year licence disqualification on the first offence.',
        zh: '初犯即当场吊销驾照2年。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Unauthorised driving or stopping in an active bus lane carries a $130 composition fine AND 4 demerit points under DIPS Schedule Rule 8(1), enforced by both roadside cameras and on-bus cameras.',
      zh: '违规占用生效中的巴士专用道不仅罚款$130，还会按DIPS规则记4分（且新加坡公交车车头装有移动抓拍镜头，跟在公交车前或后偷走巴士道都会被拍）！',
    },
    btdReference: 'DIPS Schedule & Bus Lane Enforcement — 4 Demerit Points',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'demerit-points', 'dips'],
  },
  {
    id: 'RMB-030',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'How many demerit points are imposed for stopping a light passenger car inside a Yellow Box Junction, and what is the composition fine?',
      zh: '驾驶普通私家小汽车违规停在黄色方格路口（Yellow Box）内，会被记多少违例分及罚款多少？',
    },
    options: [
      {
        en: '12 demerit points and a $400 fine.',
        zh: '记12分并罚款$400。',
      },
      {
        en: '6 demerit points and a $300 fine.',
        zh: '记6分并罚款$300。',
      },
      {
        en: '0 demerit points, with a composition fine (typically $100 for light vehicles).',
        zh: '记0分（不扣分），处以销案罚款（轻型车辆通常为$100）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Entering and stopping in a Yellow Box Junction carries a $100 composition fine for light vehicles ($150 for heavy vehicles) and 0 demerit points — unless accompanied by beating a red light (12 points) or careless driving.',
      zh: '单纯在绿灯时因出口拥堵误入黄格停滞，在新加坡属于罚款不扣分事项（轻型车罚$100，0分）；但如果同时伴随闯红灯进黄格，则按闯红灯重扣12分罚$400！',
    },
    btdReference: 'SPF Traffic Offences & Fines — Yellow Box Junction',
    visualId: 'marking-yellow-box-junction',
    difficulty: 3,
    tags: ['yellow-box', 'fines', 'demerit-points'],
  },
  {
    id: 'RMB-031',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What road marking separates the left road shoulder (emergency lane) from the main leftmost driving lane on a Singapore expressway?',
      zh: '在新加坡快速公路上，最左侧路肩（紧急停车带）与主行车道之间用什么路面标线分隔？',
    },
    options: [
      {
        en: 'A continuous unbroken solid white edge line along the left side of the carriageway.',
        zh: '车行道最左侧边缘的一条连续白色实线。',
      },
      {
        en: 'A broken green dashed line.',
        zh: '一条绿色虚线。',
      },
      {
        en: 'Double yellow zig-zag lines.',
        zh: '双黄曲折锯齿线。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'On Singapore expressways, the road shoulder on the extreme LEFT is separated from live lanes by a continuous solid white edge line. Driving or stopping on the road shoulder without an emergency breakdown is illegal (4 demerit points)!',
      zh: '新加坡快速公路的路肩位于最左侧（左行制！），以一条连续白色边缘实线与行车道隔开；非紧急车辆故障严禁驶入或停靠路肩（违者记4分罚款）。',
    },
    cnDriverTrap: {
      en: 'Position flip! In China the highway emergency shoulder (应急车道) is on the far RIGHT; in Singapore the expressway road shoulder is on the far LEFT!',
      zh: '位置反转！国内高速应急车道在最右边；新加坡快速公路路肩（Road shoulder）在最左边，由连续白实线分隔，严禁停车回微信或走应急道超车！',
    },
    btdReference: 'BTD Expressway Markings — Left Road Shoulder Edge Line',
    difficulty: 2,
    tags: ['road-shoulder', 'edge-line', 'expressway', 'lht', 'cn-trap'],
  },
  {
    id: 'RMB-032',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You are approaching a junction where white lane arrows are painted on the road surface: the left lane shows a left-turn-only arrow, and the middle lane shows a straight-ahead arrow. Once you have entered the left-turn-only lane near the continuous lane line, may you go straight instead?',
      zh: '驶近路口地面画有白色导向箭头：左道画左转箭头、中道画直行箭头。当你已驶入左转专用道并进入路口连续分道实线段后，还能直接直行冲过去吗？',
    },
    options: [
      {
        en: 'Yes, road surface arrows are purely advisory suggestions.',
        zh: '可以，地面导向箭头纯属参考建议。',
      },
      {
        en: 'No — you must follow the direction indicated by the lane arrow; forming up in the wrong lane or disobeying directional arrows is a traffic offence (4 demerit points).',
        zh: '不可以——你必须按所处车道的地面导向箭头方向行驶；不按导向车道行驶或强行变道属于违例行为（记4分）。',
      },
      {
        en: 'Yes, if you accelerate faster than vehicles in the middle lane.',
        zh: '可以，只要起步加速比中道车辆更快即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Directional arrows painted in approach lanes at junctions are legally binding ("Forming up in incorrect lane to turn / go straight" = 4 demerit points). If you enter a left-turn-only lane by mistake, complete the left turn safely and reroute!',
      zh: '路口导向车道地面白箭头具有强制法律约束力（不按导向车道列队行驶记4分）！万一走错进了左转专用道，正确做法是“将错就错”安全左转后再绕回来，严禁在实线区强行别车回中道或硬闯直行！',
    },
    btdReference: 'BTD Road Markings — Directional Lane Arrows',
    difficulty: 1,
    tags: ['lane-arrows', 'lane-discipline', 'dips'],
  },
  {
    id: 'RMB-033',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'At some major Singapore signalised junctions, curved white dotted guide lines ("turning pockets / guide dashes") are painted across the intersection. What is their purpose?',
      zh: '在新加坡许多大型红绿灯路口中央，地面画有弯曲的白色短虚线引导轨迹（Turning guide lines）。它们的作用是什么？',
    },
    options: [
      {
        en: 'To mark pedestrian diagonal crossing paths.',
        zh: '标示行人斜穿马路的通道。',
      },
      {
        en: 'To allow motorcycles to weave between turning cars.',
        zh: '供摩托车在转弯汽车缝隙间穿插。',
      },
      {
        en: 'To guide turning vehicles (especially multi-lane right turns) smoothly into their corresponding receiving lane without drifting into adjacent lanes or oncoming carriageways.',
        zh: '引导转弯车辆（尤其是双车道同步右转时）对号入座精准驶入对应的目标出口车道，防止转弯过宽/过窄刮蹭旁车或误入逆向车道！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'When two adjacent lanes both turn right (or left) together, white dotted guide arcs keep each stream in its own lane through the intersection AND prevent drivers unfamiliar with left-hand traffic from turning into the wrong side of the divided road!',
      zh: '双右转或大路口转弯地面上的白色引导虚线对换证新手极其实用：① 多车并排右转时严格沿本道虚线弧度走，绝不跨线切旁车；② 顺着虚线能直达对面左侧正道，防止右舵新手大转弯拐进逆向道！',
    },
    cnDriverTrap: {
      en: 'Lifesaver on Singapore roads! Follow the white dotted turning arc on your right side/left side at big junctions — it guides you straight into the correct LEFT carriageway!',
      zh: '换证上路保命神器！大路口右转时盯准地上的白色弧形引导虚线走，它能精准把你领进横路左侧的顺向车道，彻底杜绝拐进逆向道！',
    },
    btdReference: 'BTD Road Markings — Junction Turning Guide Lines',
    difficulty: 2,
    tags: ['turning-guide-lines', 'multi-lane-turn', 'lht', 'cn-trap'],
  },
  {
    id: 'RMB-034',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You see a parallel pair of centre lines where the line on YOUR side (left) is BROKEN and the line on the OTHER side (right) is CONTINUOUS/SOLID. What does this combination mean for you?',
      zh: '道路中央有一组并排双白线：靠近你这一侧（左侧）是白色虚线，靠近对向那一侧（右侧）是白色实线。这对你意味着什么？',
    },
    options: [
      {
        en: 'You may cross the line to overtake or turn right if the road ahead is clear and safe, whereas oncoming traffic on the solid-line side may NOT cross.',
        zh: '在确认前方对向无车且绝对安全的前提下，靠近虚线一侧的你可以越线超车或右转；而靠近实线一侧的对向车辆则严禁越线。',
      },
      {
        en: 'Neither direction is allowed to cross the lines.',
        zh: '双向车辆均严禁越线。',
      },
      {
        en: 'Oncoming traffic may overtake, whereas you are prohibited from crossing.',
        zh: '对向车辆可以超车，而你这一侧严禁越线。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Always read the line nearest to YOUR vehicle! Broken line on your side = you may cross if clear and safe. Solid line on your side = you must NOT cross.',
      zh: '混合虚实双白线遵循“看紧靠近自己这一侧的线”原则（与国内一致）：自己这边是虚线 = 安全时允许越线并回原道；自己这边是实线 = 严禁越线！',
    },
    btdReference: 'BTD Road Markings — Combination Solid & Broken White Centre Lines',
    visualId: 'marking-double-continuous-white',
    difficulty: 2,
    tags: ['combination-white-line', 'overtaking'],
  },
  {
    id: 'RMB-035',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Conversely, if the centre line on YOUR side (left) is SOLID white and the line on the oncoming side (right) is BROKEN white, may you overtake a slow lorry ahead?',
      zh: '反过来，如果中心双白线中靠近你这一侧（左侧）是实线，靠近对向一侧（右侧）是虚线，你可以借道超越前方的慢速货车吗？',
    },
    options: [
      {
        en: 'Yes, because one of the two lines is broken.',
        zh: '可以，因为两条线里有一条是虚线。',
      },
      {
        en: 'No — because the line nearest your lane is continuous/solid, crossing or straddling it to overtake is strictly prohibited.',
        zh: '不可以——因为靠近你所在车道一侧的是连续白实线，严禁越线或骑压超车。',
      },
      {
        en: 'Yes, during daytime if you sound your horn.',
        zh: '可以，白天按喇叭提醒即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'When the solid white line is on your side (typically approaching a blind crest or bend from your direction), visibility ahead for you is restricted, so overtaking is strictly banned.',
      zh: '当实线画在你这一侧时（常见于上坡接近坡顶或入弯盲区），说明你这一方向的超车视距不足，严禁越过实线超车！',
    },
    btdReference: 'BTD Road Markings — Solid Line on Driver Side',
    visualId: 'marking-double-continuous-white',
    difficulty: 2,
    tags: ['combination-white-line', 'no-overtaking'],
  },
  {
    id: 'RMB-036',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What does a rectangular yellow box painted at the kerbside with the word "BUS STOP" inside signify for private car drivers?',
      zh: '路边画有写着“BUS STOP”字样的黄色长方形边框区域，对私家车司机意味着什么？',
    },
    options: [
      {
        en: 'Private cars may stop inside the yellow bus box to drop off passengers outside of peak hours.',
        zh: '非高峰时段私家车可以停进黄色巴士站格内上下客。',
      },
      {
        en: 'Private cars may park within 5 metres of the yellow bus box after 8:00 PM.',
        zh: '晚上8:00后私家车可以在距离黄色巴士站格5米处泊车。',
      },
      {
        en: 'No stopping, waiting, or parking inside the yellow bus bay at ANY time (except genuine mechanical breakdown), and no parking within 9 metres of a bus stop!',
        zh: '除突发机械故障外，全天候任何时间严禁私家车在黄色巴士站框内停车上下客或等候，且巴士站前后9米内严禁泊车！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Stopping inside a bus stop box (even for 3 seconds in rain to drop someone off!) is prohibited 24/7 — not just during bus lane hours! Furthermore, parking is prohibited within 9 metres on either side of a bus stop.',
      zh: '千万别把“巴士站黄框（24小时全天候严禁私家车停靠上下客）”与“巴士专用道（按时段限行）”搞混！哪怕半夜11点或周日，私家车停进巴士站框下客照样违法，且巴士站9米范围内全天禁泊车！',
    },
    cnDriverTrap: {
      en: 'Even on Sundays when Bus Lanes are free to drive through, the yellow BUS STOP BAY itself remains 100% off-limits for stopping or dropping off passengers 24/7!',
      zh: '高频混淆点：周日虽然可以开车走巴士专用道，但路边的“BUS STOP巴士站黄框”依然是全年365天24小时禁停区，周日停在公交站下客一样吃罚单！',
    },
    btdReference: 'BTD Bus Stops & Highway Code Paragraph 91 (9m Rule)',
    visualId: 'sign-bus-stop',
    difficulty: 2,
    tags: ['bus-stop-box', '9m-rule', 'no-stopping', 'cn-trap'],
  },
  {
    id: 'RMB-037',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Ahead of a bus bay in Singapore, you see a triangular yellow road marking/sign reading "GIVE WAY" with a bus symbol ("Mandatory Give Way to Buses" box). What must you do when a bus in that bay signals right to pull out?',
      zh: '在新加坡许多巴士站出口处施划有专门的“强制礼让出站巴士（Mandatory Give Way to Buses）”三角形黄色标线区。当湾内巴士打右转向灯准备驶出时，后方靠近标线区的你必须怎么做？',
    },
    options: [
      {
        en: 'Slow down and stop safely behind the give-way bus box line so the bus can exit smoothly into the lane.',
        zh: '减速并在礼让标线后安全停让，让公共巴士顺畅驶回车道。',
      },
      {
        en: 'Accelerate and sound your horn so the bus waits for all cars to pass first.',
        zh: '加速并按喇叭提醒巴士必须等所有小汽车过完才能出站。',
      },
      {
        en: 'Ignore it outside of weekday morning peak hours.',
        zh: '只要不在工作日早高峰时段就可以无视。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At bus bays equipped with the "Give Way to Buses" marking and sign, motorists approaching behind the box MUST slow down and give way whenever a bus signals right to exit the bay (24/7 whenever buses operate, enforced by cameras).',
      zh: '在画有“礼让巴士（Give Way to Buses）”黄色三角标线的巴士站，只要站内巴士打起右转向灯准备出站，标线后方的左道车辆依法必须减速停车让巴士先出站（违规抢行会被电眼罚款）！',
    },
    btdReference: 'BTD Road Markings — Mandatory Give Way to Exiting Buses',
    visualId: 'sign-bus-stop',
    difficulty: 2,
    tags: ['give-way-to-bus', 'bus-bay', 'road-marking'],
  },
  {
    id: 'RMB-038',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is Friday at 9:35 AM. May a private saloon car move into a NORMAL Bus Lane (solid yellow line only) to keep left?',
      zh: '现在是周五上午9:35。一辆私家轿车可以变道驶入最左侧的“普通巴士专用道（纯黄实线）”靠左行驶吗？',
    },
    options: [
      {
        en: 'No, morning bus lane hours end at 10:00 AM.',
        zh: '不可以，早高峰巴士道到10:00 AM才结束。',
      },
      {
        en: 'Yes — weekday morning restricted hours for a Normal Bus Lane end at 9:30 AM (and do not resume until 5:00 PM).',
        zh: '可以——普通巴士道的工作日早高峰限行于9:30 AM准时结束（直到下午5:00 PM才重新开始晚高峰限行）。',
      },
      {
        en: 'No, Normal Bus Lanes stay restricted until 8:00 PM continuously.',
        zh: '不可以，普通巴士道一直连续限行到晚上8:00。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Normal Bus Lane morning hours are 7:30 AM – 9:30 AM. At 9:35 AM, the restriction has ended until 5:00 PM, so regular vehicles may use the leftmost lane normally.',
      zh: '普通纯黄线巴士道早高峰时段为 7:30 AM – 9:30 AM；9:35 AM 已解除限行（9:30 AM 至 5:00 PM 之间整整7个半小时完全开放给所有车辆正常靠左行驶）。',
    },
    btdReference: 'BTD Bus Lanes — 9:30 AM End of Morning Restriction',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['normal-bus-lane', 'time-check'],
  },
  {
    id: 'RMB-039',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is Monday at 7:45 PM. You see a Normal Bus Lane (solid yellow line only, no red line). May you drive straight along it?',
      zh: '现在是周一晚上7:45。前方最左道是一条普通巴士专用道（只有黄实线，没有红线）。你可以沿该车道直行吗？',
    },
    options: [
      {
        en: 'Yes, evening bus lane hours end at 7:00 PM.',
        zh: '可以，晚高峰巴士道晚上7:00就结束了。',
      },
      {
        en: 'Yes, evening bus lane hours end at 7:30 PM.',
        zh: '可以，晚高峰巴士道晚上7:30就结束了。',
      },
      {
        en: 'No — weekday evening operating hours for a Normal Bus Lane run from 5:00 PM until 8:00 PM.',
        zh: '不可以——普通巴士道工作日傍晚限行时段为 5:00 PM 至 8:00 PM（7:45 PM 仍在限行期内！）。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Watch the 8:00 PM cutoff! Normal Bus Lanes operate from 5:00 PM to 8:00 PM on weekday evenings (unlike Single Yellow parking lines which end at 7:00 PM!). At 7:45 PM, it is still an active bus lane!',
      zh: '千万别把单黄停车线的7:00 PM结束时间套到巴士道头上！普通巴士道晚高峰一直持续到【8:00 PM】，7:45 PM 开进去妥妥吃罚单扣4分！',
    },
    cnDriverTrap: {
      en: 'Classic memory mix-up: Single Yellow Parking Line ends at 7:00 PM, Headlights turn on at 7:00 PM, BUT Normal Bus Lane evening restriction ends at 8:00 PM!',
      zh: '极易串台的时间对比：单黄停车线晚7:00解禁、车头大灯晚7:00开启，但普通巴士道晚高峰要到【晚8:00（20:00）】才结束！',
    },
    btdReference: 'BTD Bus Lanes — 5:00 PM to 8:00 PM Evening Window',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['normal-bus-lane', 'evening-hours', '8pm-trap', 'cn-trap'],
  },
  {
    id: 'RMB-040',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'It is Thursday at 10:45 PM along Orchard Road / city centre where a Full-Day Bus Lane (yellow + red lines) is painted. May a private car drive straight in that lane?',
      zh: '周四晚上10:45，你行驶在市中心画有“黄+红双实线”的全天巴士专用道旁。此时私家车可以驶入该全天巴士道直行吗？',
    },
    options: [
      {
        en: 'No — Full-Day Bus Lanes remain in operation until 11:00 PM (Monday to Saturday).',
        zh: '不可以——全天巴士道的限行一直持续到晚上11:00（周一至周六 7:30 AM – 11:00 PM）。',
      },
      {
        en: 'Yes — Full-Day Bus Lanes end at 10:00 PM.',
        zh: '可以——全天巴士道晚上10:00就结束了。',
      },
      {
        en: 'Yes — Full-Day Bus Lanes end at 8:00 PM.',
        zh: '可以——全天巴士道晚上8:00就结束了。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Full-Day Bus Lanes run all the way until 11:00 PM (7:30 AM – 11:00 PM, Mon–Sat). At 10:45 PM, you still have 15 minutes before private cars are allowed in!',
      zh: '全天巴士道晚间要一直管到【晚上11:00（23:00）】才解禁！晚上10:45仍在限行时段内，切勿提前驶入。',
    },
    btdReference: 'BTD Bus Lanes — 11:00 PM Cutoff for Full-Day Bus Lane',
    visualId: 'marking-bus-lane-fullday',
    difficulty: 2,
    tags: ['fullday-bus-lane', '11pm-cutoff'],
  },
  {
    id: 'RMB-041',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'At an unsignalised Zebra Crossing marked with black-and-white stripes, white zig-zag lines, and flashing amber Belisha beacons, a pedestrian is standing on the kerb waiting to step onto the crossing. What must you do?',
      zh: '在没有红绿灯、配有闪烁黄球灯（Belisha beacons）及白色曲折线的斑马线前，一名行人正站在路缘边准备迈步过街。你必须怎么做？',
    },
    options: [
      {
        en: 'Keep driving unless the pedestrian has already reached the middle of your lane.',
        zh: '只要行人还没走到你的车道正中间就继续开过去。',
      },
      {
        en: 'Slow down early and come to a stop behind the stop/give-way line, gesturing or allowing the pedestrian to cross safely.',
        zh: '提前减速并在停止/让路线后停稳，礼让行人安全过完斑马线。',
      },
      {
        en: 'Sound your horn to tell the pedestrian to wait for cars first.',
        zh: '按喇叭示意行人先等汽车走完再过。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In Singapore, pedestrian priority at Zebra Crossings is sacred and strictly enforced (6 demerit points for failing to give way). Slow down on the white zig-zag approach and stop behind the line whenever someone is waiting to cross or stepping onto the zebra crossing! (Note: avoid waving pedestrians across if multi-lane traffic behind you might not stop — just stop cleanly behind the line.)',
      zh: '在新加坡斑马线前礼让行人是铁律（不让行人重扣6分）！只要看到路边有人准备过斑马线或已踏上斑马线，必须在白色曲折线段提前减速并在斑马线前停稳让行。',
    },
    btdReference: 'BTD Zebra Crossings & White Zig-Zag Approach',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 1,
    tags: ['zebra-crossing', 'white-zig-zag', 'give-way-pedestrian'],
  },
  {
    id: 'RMB-042',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Why should a driver stopped at a multi-lane Zebra Crossing AVOID waving or beckoning a pedestrian to hurry across?',
      zh: '在多车道斑马线前停车礼让行人时，为什么《基本驾驶理论（BTD）》特别提醒司机不要向行人挥手示意催促其快过？',
    },
    options: [
      {
        en: 'Because hand gestures consume driver concentration.',
        zh: '因为挥手动作会分散司机的注意力。',
      },
      {
        en: 'Because pedestrians have to pay a fine if waved across.',
        zh: '因为被挥手示意过街的行人会被罚款。',
      },
      {
        en: 'Because another vehicle in the adjacent lane might fail to stop, so beckoning could lure the pedestrian into the path of oncoming/overtaking traffic!',
        zh: '因为相邻车道的其他车辆未必及时停下，你挥手示意可能误导行人放松警惕直接冲出，被隔壁车道驶来的车辆撞上！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Subtle official BTD handbook rule! Simply bring your vehicle to a clear stop behind the line so the pedestrian knows YOU have yielded, letting the pedestrian check adjacent lanes for themselves rather than relying on your wave.',
      zh: '新加坡BTD官方教材经典细节考点！你在本道停稳礼让即可，切勿伸手招呼行人快走——因为你无法替隔壁车道的糊涂司机做保证，一旦行人信了你的手势不看旁道冲出去极易出事！',
    },
    btdReference: 'BTD Zebra Crossing Conduct — Do Not Beckon Pedestrians',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 3,
    tags: ['zebra-crossing', 'pedestrian-safety', 'btd-detail'],
  },
  {
    id: 'RMB-043',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What does a continuous single white line down the centre of a narrow two-way road signify?',
      zh: '在狭窄的双向两车道中央施划的一条“连续单白实线（Single Continuous White Centre Line）”表示什么？',
    },
    options: [
      {
        en: 'Keep to the left of the continuous white line; do not cross it to overtake or park on either side of the road opposite it.',
        zh: '保持在连续白实线左侧行驶；严禁越线超车，且不得在该实线对应的道路两侧路边泊车。',
      },
      {
        en: 'Motorcycles may overtake across it, whereas cars cannot.',
        zh: '摩托车可越线超车，仅汽车不可。',
      },
      {
        en: 'It marks a dedicated cycle path down the middle of the street.',
        zh: '标示路中央的脚踏车专用道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Like double white lines, a single continuous white centre line on bends or narrow stretches prohibits crossing/straddling to overtake AND prohibits parking along either side of the road opposite the solid line.',
      zh: '道路中央的连续单白实线常见于弯道、桥面或路口前段，同样禁止越线超车，且禁止在实线两侧对应的路边停放车辆。',
    },
    btdReference: 'BTD Road Markings — Continuous White Centre Line',
    visualId: 'marking-double-continuous-white',
    difficulty: 2,
    tags: ['continuous-white-line', 'no-overtaking', 'no-parking'],
  },
  {
    id: 'RMB-044',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Where two expressway carriageways MERGE together, white chevron markings point in the direction of traffic flow before broken lane lines begin. When should a merging driver cross into the main lane?',
      zh: '在两条快速公路车道合流处，地面先有一段白色斜纹导流区（Chevron markings），随后才变为白色分道虚线。汇入车辆应在何时变道并入主线？',
    },
    options: [
      {
        en: 'Cut immediately across the solid-bordered chevron stripes to get ahead of main-lane cars.',
        zh: '直接提前斜穿实线包围的白色斜纹导流区抢到主道车前面。',
      },
      {
        en: 'Stay in your acceleration lane past the solid-bordered chevron area, match traffic speed, check right mirror and blind spot, and merge only across the broken white lane lines.',
        zh: '在加速车道内沿导流区外侧完整驶过实线斜纹段，提速匹配主路车流、观察右后视镜和右肩盲点后，在白色虚线段安全并入。',
      },
      {
        en: 'Come to a full stop on top of the chevron nose and wait.',
        zh: '把车停在斜纹导流三角尖端上原地等待。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never cut across solid white borders or painted chevrons when merging! Build speed along the acceleration lane and merge smoothly only after the solid chevron border ends and broken lane markings begin.',
      zh: '汇入快速公路时严禁提前轧过导流斜纹实线区抢道！必须利用加速车道把车速提起来，驶过导流线进入白色虚线段后，再观察盲点平顺并入主线。',
    },
    btdReference: 'BTD Expressway Merging & Chevron Markings',
    visualId: 'marking-chevron-diverge',
    difficulty: 2,
    tags: ['chevron-markings', 'acceleration-lane', 'expressway'],
  },
  {
    id: 'RMB-045',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'At a T-junction where the minor road has double broken white lines across its lane and the major road has no transverse markings, who has priority?',
      zh: '在一个丁字路口，支路出口地面画有双排白色横向虚线（Give-way line），而横向主干道地面没有横向标线。此时谁享有优先通行权？',
    },
    options: [
      {
        en: 'Vehicles emerging from the minor road turning left.',
        zh: '从支路驶出准备左转的车辆。',
      },
      {
        en: 'Whoever arrives at the junction half a second earlier.',
        zh: '谁先早半秒到达路口谁优先。',
      },
      {
        en: 'All through and turning traffic travelling on the major road — vehicles behind the double broken give-way line must yield.',
        zh: '主干道上正常行驶的双向车辆享有优先通行权——双排白色让路虚线后的支路车辆必须让行。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Double broken white transverse lines mark the Give-Way threshold of a minor road: drivers behind those dashes must yield to all traffic on the major road.',
      zh: '路口横跨车道的双排白虚线即“让路线（Give-Way Line）”，线后支路车辆处于次要路权地位，必须礼让主干道上的双向车辆。',
    },
    btdReference: 'BTD Road Markings — Double Broken Give-Way Line',
    visualId: 'marking-give-way-triangles',
    difficulty: 1,
    tags: ['give-way-line', 't-junction', 'priority'],
  },
  {
    id: 'RMB-046',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What is the difference between a SINGLE solid transverse white line and DOUBLE broken transverse white lines across the mouth of a minor road?',
      zh: '支路路口横跨车道的“单条白色横向实线”与“双排白色横向虚线”有什么核心区别？',
    },
    options: [
      {
        en: 'The single solid white line is a STOP line requiring a complete halt (paired with a STOP sign or traffic lights), whereas double broken white lines are a GIVE-WAY line where you slow down and stop if necessary.',
        zh: '单条横向白实线是“停止线（Stop Line）”（配STOP牌或红绿灯，红灯/STOP时必须完全停稳）；双排横向白虚线是“让路线（Give-Way Line）”（配让路牌，需减速并在有车时停车让行）。',
      },
      {
        en: 'Double broken lines require a full 5-second stop, while a single solid line allows rolling through.',
        zh: '双排虚线要求停满5秒，单条实线允许滑行通过。',
      },
      {
        en: 'Single solid lines apply only at night.',
        zh: '单条白实线仅在夜间生效。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Solid white transverse line = Stop Line (used at STOP signs, traffic signals, and signalised crossings). Double dashed white transverse lines = Give-Way Line (used at GIVE WAY signs and roundabouts).',
      zh: '横向标线配对规律（中英新通用高频题）：单条白实线 = 停止线（配八角形STOP牌或红绿灯）；双排白虚线 = 让路线（配倒三角GIVE WAY牌或交通圈入口）。',
    },
    btdReference: 'BTD Road Markings — Stop Line vs Give-Way Line',
    visualId: 'marking-stop-line',
    difficulty: 2,
    tags: ['stop-line', 'give-way-line', 'comparison'],
  },
  {
    id: 'RMB-047',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'At a Yellow Box Junction where you intend to turn LEFT, your traffic light turns GREEN, but pedestrians crossing the side road hold up the cars ahead so the exit of the Yellow Box on the left is blocked. What should you do?',
      zh: '在画有黄格（Yellow Box）的信号灯路口你准备左转，此时绿灯亮起，但前车因礼让横路斑马线行人而停滞，导致黄格左侧出口被堵住。你应该怎么做？',
    },
    options: [
      {
        en: 'Enter the Yellow Box and stop inside it — the turning exception covers both left turns and right turns.',
        zh: '开进黄格内停车等待——转弯豁免同时适用于左转和右转。',
      },
      {
        en: 'Wait behind the stop line outside the Yellow Box until the left exit clears — the Yellow Box waiting exception applies ONLY to RIGHT turns obstructed by oncoming traffic!',
        zh: '停在黄格外的停止线后等待左侧出口腾空——黄格内合法待转豁免仅限“右转等待对向来车”，左转出口受阻严禁驶入黄格！',
      },
      {
        en: 'Overtake the waiting cars on the right and cut sharply left across their bows.',
        zh: '从右侧绕过前车并强行从其车头前急左转。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Trap alert! The Yellow Box waiting exception ONLY applies to vehicles turning RIGHT (waiting for oncoming traffic). It NEVER applies to going straight or turning LEFT when the exit is blocked!',
      zh: '经典文字陷阱！黄格内待转豁免只给“右转等对向车”（因为新加坡右转是大弯跨对向车道），左转是近侧小弯，一旦左转出口被前车或行人堵住，你必须停在黄格线外等候！',
    },
    cnDriverTrap: {
      en: 'Why ONLY right turns get the Yellow Box waiting exception in Singapore: because left-hand traffic makes RIGHT turns cross oncoming lanes, whereas LEFT turns are simple near-side turns!',
      zh: '用左行制底层逻辑秒懂：正因为新加坡靠左开，“右转”才需要进路口中央等对向直行车；“左转”贴着左路牙直接拐，出口堵了还往黄格里挤纯属添堵，所以左转绝无豁免！',
    },
    btdReference: 'BTD Road Markings — Yellow Box Left-Turn No Exception',
    visualId: 'marking-yellow-box-junction',
    difficulty: 3,
    tags: ['yellow-box', 'left-turn-trap', 'high-yield'],
  },
  {
    id: 'RMB-048',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Along a road marked with a single continuous yellow kerb line, a supplementary roadside sign reads "NO WAITING: MON–SAT 7AM–10PM". Which hours govern parking here?',
      zh: '在画有单黄实线的路边，额外竖有一块辅助标牌写着“NO WAITING: MON–SAT 7AM–10PM”。此处禁停时间应以哪个为准？',
    },
    options: [
      {
        en: '7:00 AM to 7:00 PM, because road paint always overrides upright signs.',
        zh: '早7:00至晚7:00，因为地面油漆标线优先于路边立牌。',
      },
      {
        en: '24 hours daily including Sundays.',
        zh: '包括周日在内全天24小时。',
      },
      {
        en: 'Monday to Saturday, 7:00 AM to 10:00 PM — posted supplementary time plates override the default 7:00 AM–7:00 PM single-yellow-line hours.',
        zh: '周一至周六早7:00至晚10:00——现场竖立的辅助时间牌优先于单黄实线的默认早7晚7时段。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Default single-yellow-line hours (7am–7pm Mon–Sat) apply "unless signs indicate otherwise". Always check nearby roadside plates, as busy dining/commercial streets often extend restrictions to 10:00 PM or include Sundays!',
      zh: '单黄线的“周一至周六7am–7pm”是无牌时的默认规则；只要路边竖有具体时间说明牌（如延长到晚10pm或含周日），一律以标牌注明的时间为准！',
    },
    btdReference: 'BTD Road Markings & Traffic Sign Priority — Supplementary Time Plates',
    visualId: 'marking-single-yellow-line',
    difficulty: 2,
    tags: ['single-yellow-line', 'supplementary-plate', 'priority'],
  },
  {
    id: 'RMB-049',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What do raised reflective road studs ("Cat’s eyes") mounted along lane markings help drivers do at night and in heavy rain?',
      zh: '镶嵌在车道标线上的反光突起道钉（俗称“猫眼 Cat’s eyes”）在夜间和暴雨中有什么作用？',
    },
    options: [
      {
        en: 'Reflect headlight beams clearly to delineate lane boundaries, road edges, and centre lines when painted markings are hard to see under wet glare.',
        zh: '清晰反射车头大灯光束，在雨夜反光看不清地面油漆标线时标示车道边界、路缘与道路中心线。',
      },
      {
        en: 'Measure tyre tread depth automatically via pressure sensors.',
        zh: '通过压力传感器自动测量轮胎花纹深度。',
      },
      {
        en: 'Allow cars to straddle lanes for extra traction.',
        zh: '供车辆骑压行驶以增加抓地力。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Reflective road studs supplement painted road markings in tropical downpours and darkness so motorists maintain strict lane discipline without drifting.',
      zh: '新加坡多热带夜雨，积水路面反光常使油漆标线模糊不清，反光道钉（Road studs）能清晰反射车灯勾勒出车道线、分流区与路肩边缘。',
    },
    btdReference: 'BTD Road Markings — Reflective Road Studs',
    difficulty: 1,
    tags: ['road-studs', 'night-driving', 'wet-weather'],
  },
  {
    id: 'RMB-050',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'While driving in the middle lane on a weekday at 6:15 PM alongside an active Normal Bus Lane, you spot an ambulance behind you with flashing beacons and sirens. All right lanes are jammed. May you pull carefully into the bus lane if needed to clear a path?',
      zh: '周二傍晚6:15晚高峰，你行驶在紧邻生效中普通巴士道的中间车道，后方救护车鸣笛闪灯急需通行而右侧已堵死。必要时你可以谨慎借用左侧巴士道避让救护车吗？',
    },
    options: [
      {
        en: 'Never — block the ambulance rather than touch the yellow bus lane line.',
        zh: '绝不可以——宁可堵住救护车也不能碰黄色巴士道线。',
      },
      {
        en: 'Yes — give way safely to emergency vehicles by pulling left when clear and safe (without endangering buses or cyclists), and avoid breaking red lights or endangering pedestrians.',
        zh: '可以——在观察左后视镜与盲点确认不危及巴士或脚踏车的前提下，谨慎靠左让出救援通道（但注意绝不可为让行而盲目冲闯红灯撞人）。',
      },
      {
        en: 'Accelerate down the bus lane ahead of the ambulance at 90 km/h.',
        zh: '驶入巴士道在救护车前面飙到90公里/小时带路。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Motorists must make every safe effort to pull to the left/side to clear a path for emergency vehicles sounding sirens, checking mirrors and blind spots first so cyclists or buses are not hit.',
      zh: '听到救护车、消防车或警车警笛时，驾驶者应在确保安全（观察左后视镜与左盲点，不撞及巴士或自行车）的前提下向左侧靠让清出通道，待紧急车辆通过后再安全并回原道。',
    },
    btdReference: 'BTD Emergency Vehicles & Bus Lane Safety',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['emergency-vehicles', 'bus-lane', 'give-way'],
  },
  {
    id: 'RMB-051',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You see white zig-zag lines ahead, and traffic in front of you queues back from a junction beyond the crossing. Where MUST you stop so you do not commit an offence?',
      zh: '前方有人行横道及白色曲折线，而横道对面的车流因前方堵车已排到了斑马线边。为了不违章阻挡行人，你必须停在哪里？',
    },
    options: [
      {
        en: 'Directly on top of the black-and-white zebra stripes.',
        zh: '直接停在黑白斑马线条纹正上方。',
      },
      {
        en: 'Straddling the stop line with half your car on the crossing.',
        zh: '半截车身跨过停止线停在过道上。',
      },
      {
        en: 'Wait behind the stop/give-way line BEFORE the pedestrian crossing until there is room beyond the crossing for your whole car, keeping the crossing completely clear.',
        zh: '在斑马线前的停止/让路线后方等待，直到斑马线对面腾出足够容纳整辆车的空间再跟进，确保绝不把车堵停在斑马线上！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Just like a Yellow Box Junction, you must NEVER allow queuing traffic to trap your vehicle stationary on top of a pedestrian crossing! Keep the zebra/Pelican crossing completely unobstructed.',
      zh: '堵车跟行过斑马线与过黄格同理：前方出口没腾出整车空位前，必须停在斑马线停止线后等候！把车堵停在斑马线上阻碍行人通行会被直接扣分罚款。',
    },
    btdReference: 'BTD Pedestrian Crossings — Keep Crossing Clear in Queues',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['pedestrian-crossing', 'white-zig-zag', 'queue-discipline'],
  },
  {
    id: 'RMB-052',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'What do continuous red "REDX / Red Road Surface" patches or transverse yellow rumble strips approaching an expressway exit, sharp bend, or school zone achieve?',
      zh: '在临近学校区、急弯或快速公路匝道前铺设的“红色防滑路面”或“黄色横向减速震荡标线（Yellow transverse rumble strips）”起什么作用？',
    },
    options: [
      {
        en: 'Alert drivers visually and tactilely (gentle vibration/sound) to check their speed and slow down early before the hazard.',
        zh: '通过鲜明视觉提示或轮胎压过时的轻微震动与声响，提醒驾驶者检查车速并在进入危险点前提前减速。',
      },
      {
        en: 'Indicate a bus-only parking zone.',
        zh: '标示仅供巴士停放的区域。',
      },
      {
        en: 'Allow vehicles to brake 50% later on wet roads without slowing down.',
        zh: '让车辆在雨天无需减速也能缩短一半刹车距离。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Transverse yellow strips (spaced progressively closer together) and high-visibility red surfacing alert drivers whose speed perception has dulled to decelerate before bends, roundabouts, or school/silver zones.',
      zh: '横向黄色减速标线（间距越往前越密）与红色醒目防滑路面，用于打破司机的视觉疲劳与速度麻痹，提示立即松油减速备刹。',
    },
    btdReference: 'BTD Road Markings — Transverse Yellow Strips & Red Surfacing',
    difficulty: 1,
    tags: ['rumble-strips', 'red-surface', 'speed-calming'],
  },
  {
    id: 'RMB-053',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Can a commercial van stop on double continuous yellow lines for 15 minutes to unload boxes of merchandise into a shop?',
      zh: '一辆商用货车可以在路边“双黄实线”上停靠15分钟向店铺搬运卸货吗？',
    },
    options: [
      {
        en: 'Yes, loading and unloading commercial goods is always exempt on double yellow lines.',
        zh: '可以，商业装卸货物在双黄实线上享有永久豁免。',
      },
      {
        en: 'No — double continuous yellow lines forbid waiting, parking, and loading/unloading at all times (only immediate passenger boarding/alighting is allowed, unless designated loading bays are provided).',
        zh: '不可以——路边双黄实线全天24小时禁止停放等候及占道装卸货物（仅允许人员即停即走上下车，装卸货须进入指定装卸货位Loading Bay）。',
      },
      {
        en: 'Yes, if a wooden stool or traffic cone is placed behind the van.',
        zh: '可以，只要在车尾摆一张木凳或锥桶即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under Singapore parking rules, stopping to load or unload goods on double continuous yellow lines is NOT covered by the immediate passenger alighting exception — goods vehicles must use designated Loading/Unloading bays.',
      zh: '新加坡双黄实线的唯一瞬停豁免仅限“乘客立即上下车（People）”，不包括“搬运装卸货物（Goods）”！停在双黄线上卸货15分钟属于违例泊车。',
    },
    btdReference: 'BTD Road Markings — Double Yellow Line Loading Restriction',
    visualId: 'marking-double-yellow-line',
    difficulty: 2,
    tags: ['double-yellow-line', 'loading-unloading', 'parking-law'],
  },
  {
    id: 'RMB-054',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'How can you tell on the road surface itself that a bus lane is about to allow left-turning private cars to enter for an upcoming side road?',
      zh: '仅观察地面标线，你如何判断前方的巴士专用道已经到了允许左转私家车合法借道进入的节点？',
    },
    options: [
      {
        en: 'The yellow line turns bright blue.',
        zh: '黄色标线会变成亮蓝色。',
      },
      {
        en: 'White zig-zag lines appear inside the bus lane.',
        zh: '巴士道内部出现白色锯齿曲折线。',
      },
      {
        en: 'The continuous solid yellow (or yellow + red) bus lane boundary transitions into a DASHED / BROKEN line accompanied by left-turn arrows.',
        zh: '原本连续不间断的黄色实线（或黄+红实线）变为“断续虚线（Broken/Dashed line）”，并配有左转导向箭头。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Solid bus lane line = STAY OUT during active hours. Dashed/broken bus lane line = Permitted entry/exit zone strictly for turning left into or emerging from a side road/property!',
      zh: '看线型一秒判断：连续实线 = 限行时段严禁跨入；变为断续虚线（Dashed line） = 左转进出支路/建筑的合法借道窗口！',
    },
    btdReference: 'BTD Bus Lanes — Solid vs Dashed Boundary',
    visualId: 'marking-bus-lane-normal',
    difficulty: 1,
    tags: ['bus-lane', 'dashed-line', 'visual-cue'],
  },
  {
    id: 'RMB-055',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'On a quiet residential two-way road with broken white centre lines and NO yellow lines, on which side of the road and facing which direction may you legally park (if no other restriction applies)?',
      zh: '在没有画黄线、允许路边停车的双向住宅小路上，你必须停在马路的哪一侧、车头朝向什么方向才合法？',
    },
    options: [
      {
        en: 'On the LEFT side of the road parallel to the kerb, facing WITH the direction of traffic flow.',
        zh: '紧靠你行车方向的左侧路缘平行停放，车头顺着该侧车流方向。',
      },
      {
        en: 'On the right side of the road facing against oncoming traffic.',
        zh: '逆向跨到马路右侧，车头迎着对向来车方向停放。',
      },
      {
        en: 'At a 45-degree angle sticking out into the traffic lane.',
        zh: '车尾斜插45度伸入行车道停放。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Singapore Highway Code Paragraph 91 forbids parking on the right-hand side facing against oncoming traffic! Always park close and parallel to the LEFT kerb facing in the direction of left-hand traffic flow.',
      zh: '《新加坡公路法典》严禁逆向停放！因为新加坡靠左行驶，路边顺向停车只能紧贴“左侧路缘（Left kerb）”且车头顺着去向车流停放；跨到右边逆向停车属直接违章！',
    },
    cnDriverTrap: {
      en: 'Left-hand traffic parking flip! In China roadside parallel parking is on the RIGHT facing forward; in Singapore it is on the LEFT facing forward!',
      zh: '路边侧方停车左右反转！国内顺向路边停车靠右停；新加坡顺向路边停车必须靠左停，跨到马路右边车头朝前就变成逆向违停了！',
    },
    btdReference: 'BTD Highway Code Paragraph 91 — Parking With Flow of Traffic',
    visualId: 'marking-broken-white-centre',
    difficulty: 2,
    tags: ['roadside-parking', 'traffic-flow', 'lht', 'cn-trap'],
  },
  {
    id: 'RMB-056',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You are waiting to turn RIGHT inside a Yellow Box Junction while oncoming cars stream past. Suddenly your traffic light turns Amber and then Red, and oncoming cars stop. What should you do?',
      zh: '你已合法驶入黄格路口（Yellow Box）内等待对向直行车流通过以便右转。此时信号灯由绿转黄再变红，对向来车均已停下。你应该怎么做？',
    },
    options: [
      {
        en: 'Reverse backwards across the stop line into the car queued behind you.',
        zh: '挂倒挡退回停止线后，撞向排在后面的车。',
      },
      {
        en: 'Check carefully that oncoming lanes and pedestrian crossings are completely clear and safe, then promptly complete your right turn to clear the Yellow Box.',
        zh: '仔细确认对向各车道无抢黄灯冲出的车辆且横路斑马线无行人后，迅速安全完成右转驶离清空黄格。',
      },
      {
        en: 'Switch off your engine and stay parked in the centre of the Yellow Box through the entire red cycle.',
        zh: '熄火停在黄格正中央等完整个红灯周期。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'If you legally entered the Yellow Box on green to wait to turn right, once oncoming traffic stops (watch out carefully for any oncoming car trying to beat the amber!), clear the intersection safely by completing your turn so cross-traffic is not obstructed.',
      zh: '绿灯时已合法驶入黄格待转的车辆，在信号变红、确认对向绝无抢黄灯冲出的车辆且右侧行人过道安全后，应及时完成右转清空路口，切勿原地滞留阻挡横向绿灯车流或危险倒车！（注：在有独立红绿箭头的“Red-Amber-Green”右转管控新路口，红右箭头亮时则根本不可越停止线进路口）。',
    },
    btdReference: 'BTD Yellow Box & Right-Turn Clearing Procedure',
    visualId: 'marking-yellow-box-junction',
    difficulty: 3,
    tags: ['yellow-box', 'right-turn', 'clearing-junction'],
  },
  {
    id: 'RMB-057',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'Which of the following kerbside road markings imposes the STRICTEST prohibition (banning even a 2-second stop to let a passenger step out)?',
      zh: '在下列路边路面标线中，哪一种禁停级别最严苛（甚至连靠边停2秒让乘客跨下车都属违法）？',
    },
    options: [
      {
        en: 'Single continuous yellow line.',
        zh: '单条连续黄实线。',
      },
      {
        en: 'Single yellow zig-zag line.',
        zh: '单条黄色曲折锯齿线。',
      },
      {
        en: 'White zig-zag lines at pedestrian crossings AND double yellow zig-zag lines.',
        zh: '人行横道两侧的“白色曲折锯齿线”以及路边的“双黄曲折锯齿线”。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Both White Zig-Zag crossing zones and Double Yellow Zig-Zag lines enforce a total 24/7 NO-STOPPING ban — not even immediate passenger boarding or alighting is allowed!',
      zh: '终极总结对比：单黄线、双黄线、单黄锯齿线都允许“即停即走上下客”；唯独“人行横道白锯齿线”和“路边双黄锯齿线”属于全天24小时绝对禁停区，连1秒钟上下客都违法！',
    },
    btdReference: 'BTD Road Markings — Complete Stopping Ban Hierarchy',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['white-zig-zag', 'double-yellow-zig-zag', 'hierarchy'],
  },
  {
    id: 'RMB-058',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'In Singapore, when a 3-lane expressway has NO bus lane, how are the lanes numbered by LTA and Traffic Police overhead signs?',
      zh: '在新加坡，一条单向三车道的快速公路上，陆交局（LTA）与交警电子屏是如何对这三条车道进行编号（Lane 1 / 2 / 3）的？',
    },
    options: [
      {
        en: 'Lane 1 is the extreme RIGHT overtaking/fast lane, Lane 2 is the middle lane, and Lane 3 is the leftmost lane.',
        zh: '第1车道（Lane 1）是最右侧超车快车道，第2车道是中间车道，第3车道是最左侧慢车/常行道。',
      },
      {
        en: 'Lane 1 is the leftmost slow lane and Lane 3 is the rightmost fast lane.',
        zh: '第1车道是最左侧慢车道，第3车道是最右侧快车道。',
      },
      {
        en: 'Lanes are numbered randomly depending on compass direction.',
        zh: '根据指南针东南西北方向随机编号。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Vital Singapore road knowledge! Lane numbering starts from the central divider (median) outward: Lane 1 = extreme RIGHT fast/overtaking lane, counting higher toward the left kerb (Lane 2, Lane 3, Lane 4)!',
      zh: '看懂新加坡高速EMAS电子屏必背常识：车道编号永远从中央隔离带往外数——Lane 1 永远是最右边第一条快车道/超车道，往左依次是Lane 2、Lane 3！（与国内最左为第一车道恰好镜像对称，都是快车道叫第1车道，但新加坡第1车道在最右边！）',
    },
    cnDriverTrap: {
      en: 'When an overhead EMAS gantry flashes "ACCIDENT ON LANE 1", that means the EXTREME RIGHT fast lane is blocked — NOT the leftmost lane!',
      zh: '头顶电子屏显示“Accident on Lane 1”时，指的是最右边超车道发生事故，千万别理解反了往最右道变！',
    },
    btdReference: 'BTD Lane Discipline & LTA Lane Numbering (Lane 1 = Extreme Right)',
    difficulty: 2,
    tags: ['lane-1', 'lane-numbering', 'expressway', 'lht', 'cn-trap'],
  },
  {
    id: 'RMB-059',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'You are driving at 10:00 AM on a Tuesday (off-peak) along a 2-lane road where the left lane is a Normal Bus Lane (solid yellow line only). Which lane should you normally drive in?',
      zh: '周二上午10:00（非高峰期），你行驶在一条单向两车道道路上，其中左道为普通纯黄线巴士道（当前未生效），右道为普通车道。你平时应当走哪条车道？',
    },
    options: [
      {
        en: 'Cruise continuously in the right lane all the way so you never touch a yellow bus lane line.',
        zh: '全程一直霸占右侧车道巡航，绝不触碰左侧黄色巴士道。',
      },
      {
        en: 'Keep left in the leftmost lane (the non-operational Normal Bus Lane) unless overtaking or preparing to turn right.',
        zh: '遵守“靠左行驶”原则使用最左侧车道（当前非限行期的普通巴士道），除非正在超车或准备右转。',
      },
      {
        en: 'Straddle the yellow line down the middle.',
        zh: '骑在黄实线正中间开。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Outside its restricted hours (9:30 AM – 5:00 PM weekdays, after 8:00 PM, and weekends/PH), a Normal Bus Lane functions as the normal leftmost lane — under Singapore’s Keep-Left rule (especially during practical tests!), you should keep left in it rather than hogging the right lane!',
      zh: '在非生效时段（如工作日上午9:30–下午5:00、晚8:00后及周末），普通纯黄线巴士道就恢复为普通最左车道！根据新加坡“靠左行驶（Keep Left）”铁律，此时应主动驶回左道，一直占着右道反而算霸占快车道（路考中不回左道还会被扣分）！',
    },
    cnDriverTrap: {
      en: 'Counter-intuitive pro tip: Outside operational hours, do NOT be scared of a Normal Bus Lane — keeping out of it unnecessarily leaves you hogging the right lane!',
      zh: '反直觉高阶考点：非限行时段不要“恐黄线症”不敢进普通巴士道——平峰期不回左道一直占着最右道，反而违背了新加坡Keep Left靠左行驶原则！',
    },
    btdReference: 'BTD Keep-Left Rule & Off-Peak Normal Bus Lanes',
    visualId: 'marking-bus-lane-normal',
    difficulty: 3,
    tags: ['normal-bus-lane', 'keep-left', 'road-hogging', 'cn-trap'],
  },
  {
    id: 'RMB-060',
    category: 'road-markings-bus-lanes',
    stem: {
      en: 'At a signalised junction WITHOUT a Yellow Box painted on the road, your light is green, yet congestion ahead means entering the intersection would leave your car stranded across the middle of the junction when lights change. Should you enter?',
      zh: '在一个地面“没有画黄色方格（Yellow Box）”的普通红绿灯路口，虽然绿灯亮着，但前方严重拥堵，驶入后你的车会被卡在路口正中央堵死横向车流。你应该驶入吗？',
    },
    options: [
      {
        en: 'Yes, without yellow criss-cross paint you are entitled to block the intersection on green.',
        zh: '可以，只要地上没画黄格油漆，绿灯时停在路口中央堵路完全合法。',
      },
      {
        en: 'Yes, if you sound your horn at the cars ahead.',
        zh: '可以，边进边按喇叭催前车即可。',
      },
      {
        en: 'No — even without a painted Yellow Box, you must never enter any junction unless your exit is clear enough not to obstruct cross-traffic or pedestrian crossings!',
        zh: '不可以——即使地面未画黄格，前方出口拥堵无法驶出路口时也绝不应盲目跟进停在路口中央阻碍横向交通或压占斑马线！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Good road sense and the Singapore Highway Code prohibit obstructing any junction or pedestrian crossing regardless of whether yellow criss-cross lines are painted — wait behind the stop line until space clears ahead!',
      zh: '《新加坡公路法典》明确规定：无论路口地面是否画有黄格，只要前方拥堵无法驶离路口，绿灯也应停在停止线后等候，严禁盲目跟车把路口中央或人行横道堵死！',
    },
    btdReference: 'BTD Junction Conduct — Do Not Block Unmarked Intersections',
    visualId: 'marking-stop-line',
    difficulty: 2,
    tags: ['junction-obstruction', 'stop-line', 'defensive-driving'],
  },
];
