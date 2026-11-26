import type { VisualItemMeta } from '../../types/schema';

export const MARKINGS_SCENARIOS_SIGNALS_CATALOG: VisualItemMeta[] = [
  // =========================================================================
  // Road Markings (12)
  // =========================================================================
  {
    id: 'marking-single-yellow-line',
    group: 'road-marking',
    title: {
      en: 'Single Continuous Yellow Line',
      zh: '路侧单黄实线',
    },
    sgTerm: 'Single Continuous Yellow Line (单黄线)',
    cnEquivalent: '路边禁止长时停放标线 (限时禁停)',
    meaning: {
      en: 'No parking during restricted hours (7:00 AM to 7:00 PM Monday–Saturday, except Sundays and Public Holidays, unless roadside signs state otherwise). Immediate pick-up/drop-off without obstructing traffic is permitted.',
      zh: '在管制时段内（通常为周一至周六 7:00am–7:00pm，周日及公共假期除外，具体以路牌为准）禁止泊车；允许不阻碍交通的即停即走上下客。',
    },
    examTip: {
      en: 'Single yellow line = No parking 7am–7pm (except Sun & Public Holidays); immediate boarding/alighting allowed.',
      zh: '必记时间：单黄实线默认管制【7:00am – 7:00pm】（周日及公共假日可停），且允许即停即走上下客！',
    },
  },
  {
    id: 'marking-double-yellow-line',
    group: 'road-marking',
    title: {
      en: 'Double Continuous Yellow Lines',
      zh: '路侧双黄实线',
    },
    sgTerm: 'Double Continuous Yellow Lines (双黄线)',
    cnEquivalent: '全天禁止泊车线 (注意：国内路中双黄线分向，新加坡路边双黄线禁泊车！)',
    meaning: {
      en: 'No parking or waiting at ALL times (24 hours a day, including Sundays and Public Holidays), though brief immediate alighting/boarding without causing obstruction may occur unless accompanied by No Stopping signs/zig-zags.',
      zh: '全天候 24 小时（包括周日及公共假期！）严禁泊车或等候。注意：在新加坡，路中央分道用的是【双白实线】，画在路缘边上的【双黄线】是全天禁停线！',
    },
    examTip: {
      en: 'CHINA TRAP: In Singapore, double YELLOW lines are on the KERB EDGE (no parking 24/7, even on Sundays/PH!), while centre dividers use double WHITE lines!',
      zh: '【中美/中新大反转】国内马路正中间画双黄线；新加坡马路正中间画【双白线】，而【双黄线画在马路最左边路缘】，代表全天24小时（含周日公假）禁止泊车！',
    },
  },
  {
    id: 'marking-single-zig-zag-yellow',
    group: 'road-marking',
    title: {
      en: 'Single Yellow Zig-Zag Line',
      zh: '路侧单黄色锯齿线 (24小时禁泊车，仅可即停上下客)',
    },
    sgTerm: 'Single Yellow Zig-Zag Line (单黄折线/锯齿线)',
    cnEquivalent: '全天禁止停放等待线（对比：双黄锯齿线才是连上下客都禁！）',
    meaning: {
      en: 'No waiting or parking at ALL times (24/7, including Sundays and Public Holidays), EXCEPT for immediate boarding or alighting of passengers — after which you must move off immediately.',
      zh: '全天候 24 小时（含周日及公共假期）禁止泊车或等待，【仅允许乘客即停即上/下车】，上下完必须立即驶离！（对比：若是【双黄锯齿线 Double Yellow Zig-Zag】则是绝对禁止停车 No Stopping at all times，连上下客都不行！）',
    },
    examTip: {
      en: 'CRITICAL DISTINCTION: Single Yellow Zig-Zag = No Waiting 24/7 (immediate pick-up/drop-off ALLOWED). Double Yellow Zig-Zag = No Stopping 24/7 (zero pick-up/drop-off)!',
      zh: '【BTT满分必背对比】单黄锯齿线 = 全天禁等但【允许即停即走上下客】；双黄锯齿线（Double Yellow Zig-Zag）= 全天【绝对禁停】（连1秒上下客也违法）！',
    },
  },
  {
    id: 'marking-white-zig-zag-crossing',
    group: 'road-marking',
    title: {
      en: 'White Zig-Zag Lines at Pedestrian Crossing',
      zh: '人行横道前白色锯齿线',
    },
    sgTerm: 'White Zig-Zag Lines (行人过道白色锯齿线)',
    cnEquivalent: '人行横道预告标线 + 严禁超车/严禁停车区',
    meaning: {
      en: 'Painted on the approach to a Zebra or Pelican pedestrian crossing. Within the white zig-zag zone, drivers MUST NOT park, stop on the kerbside, OR overtake any moving/stationary vehicle!',
      zh: '施划于斑马线或行人过街信号灯前的接近区域。在白色锯齿线范围内：【1. 严禁超车】、【2. 严禁路边停车或上下客】，同时提醒提前减速礼让行人！',
    },
    examTip: {
      en: 'Three things tested for White Zig-Zags: (1) Pedestrian crossing ahead, (2) NO overtaking, (3) NO parking/stopping!',
      zh: 'BTT一图三考！看到白色锯齿线：① 前方有斑马线/人行过道；② 区内【绝对禁止超车】；③ 区内【绝对禁止泊车或临时停车】（以防遮挡行人视线）！',
    },
  },
  {
    id: 'marking-yellow-box-junction',
    group: 'road-marking',
    title: {
      en: 'Yellow Box Junction',
      zh: '黄色网格线禁停区 (黄格路口)',
    },
    sgTerm: 'Yellow Box Junction (黄格)',
    cnEquivalent: '网状线 (注意新加坡右转待转合法例外！)',
    meaning: {
      en: 'Do NOT enter the yellow crisscrossed box unless your exit road is completely clear — EXCEPT when turning RIGHT, where you MAY enter and wait inside the box if your exit is clear and you are only prevented from turning by oncoming traffic or other vehicles waiting to turn right!',
      zh: '若出口道路拥堵未清空，即使绿灯也严禁驶入黄格内停滞！但有唯一法定例外：【准备右转时】，只要右转后的出口道路畅通，仅因等待对向直行来车（或前方同样等待右转的车）而停在黄格内，完全合法！',
    },
    examTip: {
      en: 'CLASSIC CN-TO-SG TRAP! Going straight with blocked exit = ILLEGAL to enter even on Green. Turning RIGHT with clear exit while waiting for oncoming cars = LEGAL to wait inside Yellow Box!',
      zh: '【中国老司机巨坑】国内黄色网状线内任何情况停下都算违章；新加坡 Yellow Box 只要你是【右转】且右侧出口畅通，可以合法开进黄格内停着等对向直行车过完再转！',
    },
  },
  {
    id: 'marking-bus-lane-normal',
    group: 'road-marking',
    title: {
      en: 'Normal Bus Lane (Solid Yellow Line)',
      zh: '普通巴士专用道 (单黄实线)',
    },
    sgTerm: 'Normal Bus Lane (普通巴士道)',
    cnEquivalent: '限时公交专用道 (早晚高峰)',
    meaning: {
      en: 'Marked by a continuous solid YELLOW line along the extreme left lane. Restricted to public/scheduled buses Monday to Friday: 7:30 AM – 9:30 AM and 5:00 PM – 8:00 PM (excluding Saturdays, Sundays, and Public Holidays). Other vehicles may filter across short dashed yellow breaks ONLY to turn into/out of a side road.',
      zh: '最左侧车道内侧画【黄色粗实线】。管制时间：【周一至周五 7:30am–9:30am 及 5:00pm–8:00pm】（周六、周日及公共假期不限行！）。私家车仅可在临近支路口的【黄色虚线】缺口处借道左转进出支路。',
    },
    examTip: {
      en: 'Memorise cold: Normal Bus Lane (Yellow only) = Mon–Fri 7:30–9:30am & 5:00–8:00pm (FREE on Saturdays, Sundays & Public Holidays!).',
      zh: '死记硬背必考时段：纯黄线普通巴士道 = 周一至五【早 7:30-9:30、晚 5:00-8:00】，周六全天、周日及公假私家车均可正常走！',
    },
  },
  {
    id: 'marking-bus-lane-fullday',
    group: 'road-marking',
    title: {
      en: 'Full-Day Bus Lane (Yellow + Red Lines)',
      zh: '全天巴士专用道 (红线+黄线双实线)',
    },
    sgTerm: 'Full-Day Bus Lane (全天巴士道)',
    cnEquivalent: '全天公交专用道 (连周六早7:30至晚11:00都限行！)',
    meaning: {
      en: 'Marked by BOTH a continuous solid RED line and a solid YELLOW line along the left lane. Restricted Monday to Saturday continuously from 7:30 AM to 11:00 PM (excluding Sundays and Public Holidays ONLY!).',
      zh: '最左侧车道同时画有【一条红实线 + 一条黄实线】。管制时间长达【周一至周六 早上 7:30 至 晚上 11:00 连续禁行】（仅周日及法定公共假期可走！）。',
    },
    examTip: {
      en: 'KILLER SATURDAY TRAP! Red + Yellow line = Mon–SAT 7:30am–11:00pm! Driving in it on Saturday afternoon or 10pm is a costly offence!',
      zh: '【周六扣分重灾区】看到黄线旁边多了一条【红线】= 全天巴士道！周一到【周六】早 7:30 直通晚 11:00 全部禁行（周六不免费！只有周日和公假不限）！',
    },
  },
  {
    id: 'marking-double-continuous-white',
    group: 'road-marking',
    title: {
      en: 'Double Continuous White Centre Lines',
      zh: '道路中央双白实线',
    },
    sgTerm: 'Double Continuous White Lines (中央双白线)',
    cnEquivalent: '中心双黄实线 (新加坡路中分道用白色不用黄色！)',
    meaning: {
      en: 'Separates opposing traffic flows on hazardous stretches (bends, hills, tunnels). Strictly NO crossing, NO straddling, NO overtaking across the lines, NO U-turns, and NO parking on either side of the road!',
      zh: '用于分隔对向车流（常见于弯道、坡顶、隧道）。绝对严禁压线、越线超车或掉头，且道路两侧均【严禁路边停车】！',
    },
    examTip: {
      en: 'Double White Centre Lines = Virtual concrete wall! Never cross to overtake, never U-turn, and NO parking alongside either side of a road with double white lines.',
      zh: '记住三大禁令：中央双白实线 = 隐形水泥墙！① 严禁越线超车（哪怕跨在隧道同向车道间双白线也严禁变道）；② 严禁掉头；③ 沿线路段严禁泊车！',
    },
  },
  {
    id: 'marking-broken-white-centre',
    group: 'road-marking',
    title: {
      en: 'Broken White Centre / Lane Line',
      zh: '道路中央白色虚线 (普通与预告加长虚线)',
    },
    sgTerm: 'Broken White Line (白色分道虚线)',
    cnEquivalent: '可跨越中心虚线 / 车道分界虚线',
    meaning: {
      en: 'Marks traffic lanes or the centre of a two-way road. Keep to the left of the centre line; you may cross it to overtake or turn right ONLY when safe and clear. When dashes become LONGER with SHORTER gaps, a hazard is approaching ahead!',
      zh: '划分同向车道或双向道路中心线。正常靠左行驶，仅在视野清晰安全时可借道超车或右转。注意：当白色虚线变【更长、更粗且间隔变短】时，代表前方即将出现危险（路口/弯道/双白线），切勿再超车！',
    },
    examTip: {
      en: 'BTT Subtlety: Longer white strokes + narrower gaps = Hazard warning line ahead (slow down & stay in lane)!',
      zh: 'BTT细节题：当路中间的白色虚线突然“线段变长、空隙变窄”代表什么？答案：【警告前方接近危险路段或即将变成双白实线】，不要开始超车！',
    },
  },
  {
    id: 'marking-chevron-diverge',
    group: 'road-marking',
    title: {
      en: 'Diagonal / Chevron Markings',
      zh: '导流斑马斜纹线 (Chevron V形导流区)',
    },
    sgTerm: 'Chevron Markings (V形导流斜纹)',
    cnEquivalent: '导流线 (白色V字形禁入区)',
    meaning: {
      en: 'Painted V-shaped white chevrons bounded by solid white lines where lanes split (expressway exits) or merge. Drivers MUST NOT drive over, cross, stop, or park on chevron markings!',
      zh: '画在快速公路出口分流三角区或合流鼻端的白色 V 字斜纹导流线。任何车辆【严禁碾压、跨越、停留或倒车】！错过出口必须继续前行至下一出口！',
    },
    examTip: {
      en: 'Missed your expressway exit at the chevron gore? NEVER cut across the chevrons and NEVER reverse — proceed to the next exit!',
      zh: '高频考题：快到出口才发现走错车道，绝对不准强行横切白色 V 形导流线（Chevron Markings），更不准停下倒车，只能直行去下一个出口！',
    },
  },
  {
    id: 'marking-give-way-triangles',
    group: 'road-marking',
    title: {
      en: 'Give Way Line & Painted Triangle',
      zh: '双白虚线让路线与地面倒三角标线',
    },
    sgTerm: 'Double Broken White Give Way Line & Triangle (让路线与地面倒三角)',
    cnEquivalent: '减速让行标线 (双虚线+倒三角)',
    meaning: {
      en: 'Transverse double broken white lines across your lane preceded by a hollow white inverted triangle painted on the road surface. Slow down and give way to all traffic on the major road or roundabout.',
      zh: '横跨车道的双排白色虚线及地面白色空心倒三角形，提示前方汇入主干道或交通圈，必须减速并礼让主路车流。',
    },
    examTip: {
      en: 'Double broken white transverse line = Give Way line. Single solid white transverse line = Stop line.',
      zh: '横线秒辨：【双排白虚线 + 地面倒三角】= 让路线（Give Way）；【单条粗白实线 + 地面 STOP】= 停车线（必须死停）！',
    },
  },
  {
    id: 'marking-stop-line',
    group: 'road-marking',
    title: {
      en: 'Solid White Stop Line',
      zh: '白色实线停车线 (STOP)',
    },
    sgTerm: 'Stop Line (白色实线停车线)',
    cnEquivalent: '停止线',
    meaning: {
      en: 'Thick continuous white line painted across the left lane at a STOP sign or traffic signal. Your front bumper/wheels must come to a complete halt BEHIND this line.',
      zh: '配合 STOP 标志或红绿灯横跨左侧车道的粗白实线。停车时车头必须完全停在白线【后方】，严禁越线或压在人行横道上。',
    },
    examTip: {
      en: 'At a STOP sign + Stop Line: stop completely behind the line FIRST; if visibility is blocked, creep forward slowly only after stopping.',
      zh: '若在停车线后视线受阻怎么办？标准答案：必须【先在白线后完全停稳】，然后再缓慢探头观察，绝不能直接越过白线才停！',
    },
  },

  // =========================================================================
  // Left-Hand Traffic Scenarios (10)
  // =========================================================================
  {
    id: 'scenario-roundabout-clockwise',
    group: 'traffic-scenario',
    title: {
      en: 'Clockwise Roundabout Priority (Car A Gives Way to Car B)',
      zh: '顺时针交通圈让行场景 (A车礼让右侧环内B车)',
    },
    sgTerm: 'Roundabout Right-of-Way (交通圈顺时针与让右规则)',
    cnEquivalent: '环岛通行规则 (方向完全相反：左转入环、顺时针、看右让右！)',
    meaning: {
      en: 'In Singapore, roundabouts flow CLOCKWISE. Car A waiting at the Give Way line enters by turning LEFT, and MUST give way to Car B approaching from the RIGHT inside the roundabout. Always signal LEFT just before your exit!',
      zh: '新加坡交通圈一律【顺时针】行驶！准备入环的 Car A（靠左车道）向左转入环前，必须转头看【右方】，无条件礼让环内从右侧驶来的 Car B！驶出交通圈前务必打【左转向灯】！',
    },
    examTip: {
      en: '3 Roundabout Rules: (1) Flow CLOCKWISE, (2) Give way to traffic from your RIGHT, (3) Signal LEFT after passing the exit before yours.',
      zh: '交通圈三句保命口诀：① 顺时针转；② 入环先看右，礼让右侧车（Car B）；③ 出环前打左灯！',
    },
  },
  {
    id: 'scenario-right-turn-giveway',
    group: 'traffic-scenario',
    title: {
      en: 'Turning Right Across Oncoming Traffic',
      zh: '绿灯右转礼让对向直行车 (大转弯让行)',
    },
    sgTerm: 'Discretionary Right Turn / Right Turn Give Way (右转礼让对向车)',
    cnEquivalent: '左转转大弯让直行 (新加坡变成【右转】是跨对向车道大转弯！)',
    meaning: {
      en: 'Because vehicles keep left in Singapore, turning RIGHT crosses the oncoming lane. Unless a green right-turn arrow is lit, Car A turning right MUST give way to oncoming Car B going straight (or turning left) and pedestrians.',
      zh: '左行制下，【右转】需要横穿对向直行车道（大转弯）！在普通圆绿灯（无右转绿箭头）时，右转的 Car A 必须礼让对向直行的 Car B（以及对向左转车和行人）！',
    },
    examTip: {
      en: 'Note that most SG junctions are upgrading to Red-Amber-Green (RAG) arrows where you ONLY turn right when the green right arrow lights up!',
      zh: '肌肉记忆反转：国内是左转要让对向直行；新加坡是【右转（Car A）必须让对向直行（Car B）及对向左转车】！若有独立右转箭头灯，则必须等绿色右箭头亮起才能转。',
    },
  },
  {
    id: 'scenario-red-light-no-left-turn',
    group: 'traffic-scenario',
    title: {
      en: 'Red Light — NO Free Left Turn!',
      zh: '红灯严禁直接左转！(无绿箭头/无辅道等同闯红灯)',
    },
    sgTerm: 'No Turn on Red (红灯禁止左转)',
    cnEquivalent: '国内红灯可右转 vs 新加坡红灯【绝对禁止直接左转】(扣12分重罚！)',
    meaning: {
      en: 'At a red traffic light without a green left-turn arrow or a physical slip road before the signal, Car A MUST STOP behind the stop line and wait for green. Turning left on red is beating a red light (12 DIPS demerit points)!',
      zh: '【头号扣12分杀手】在没有左转绿箭头、也没有导流岛辅道（Slip Road）的红绿灯路口，红灯亮时 Car A 必须停在停止线后等绿灯！若像国内“红灯右转”一样顺手红灯左转，直接按【闯红灯扣12分】严惩（转换驾照P牌满13分直接吊销）！',
    },
    examTip: {
      en: 'NEVER turn left on a red light in Singapore! Beating a red light = 12 demerit points + hefty fine.',
      zh: '刻进DNA里：中国红灯能右转，新加坡【红灯绝对不能直接左转】！闯一次红灯扣 12 分，新手 P 牌一年内超 12 分（13分）驾照直接作废重考！',
    },
  },
  {
    id: 'scenario-slip-road-filter-left',
    group: 'traffic-scenario',
    title: {
      en: 'Left-Turn Slip Road (Filter Lane with Give Way)',
      zh: '专用左转辅道让行汇入 (Slip Road 无需看主灯)',
    },
    sgTerm: 'Left-Turn Slip Road / Filter Lane (左转支路/过滤车道)',
    cnEquivalent: '右转专用导流辅道',
    meaning: {
      en: 'When a physical triangular island channels Car A into a left-turn slip road BEFORE the main traffic light, Car A checks the zebra crossing first, slows at the double broken Give Way line, yields to Car B approaching from the right on the main road, and merges left when clear.',
      zh: '当路口在红绿灯前设有实体三角安全岛分流出【专用左转辅道（Slip Road）】时，Car A 先礼让辅道斑马线行人，再在双白虚线处转头看右方，礼让横向主路上从右侧驶来的 Car B，确认安全即可左转汇入（无需等主路红灯变绿）。',
    },
    examTip: {
      en: 'Two steps on a slip road: (1) Stop for pedestrians on the zebra crossing, then (2) Give way at the broken white line to Car B coming from your RIGHT!',
      zh: '这就是唯一能“绕开红灯左转”的合法通道：有导流岛隔开的 Slip Road！记住过两关：先让辅道斑马线行人，再看右边让主路来车 Car B！',
    },
  },
  {
    id: 'scenario-uncontrolled-t-junction',
    group: 'traffic-scenario',
    title: {
      en: 'Uncontrolled T-Junction Priority',
      zh: '无控丁字路口优先权 (支路A车礼让主路B车)',
    },
    sgTerm: 'Uncontrolled T-Junction (无灯无牌T字路口)',
    cnEquivalent: '无信号灯丁字路口（终止支路让直通干路）',
    meaning: {
      en: 'At an uncontrolled T-junction (no lights, signs, or markings), Car A on the terminating minor road MUST slow down and give way to Car B travelling along the continuing through road in either direction.',
      zh: '在没有任何信号灯、标志或标线的 T 字路口，行驶在尽头终止支路上的 Car A，必须无条件礼让横向贯通主干道上的 Car B（无论 Car B 直行还是转弯）！',
    },
    examTip: {
      en: 'Through road ALWAYS has right-of-way over the terminating stem of a T-junction!',
      zh: '判断秘诀：谁的路走到了尽头（Car A），谁就是支路，必须让横向一路畅通的主路车（Car B）先行！',
    },
  },
  {
    id: 'scenario-uncontrolled-crossroads',
    group: 'traffic-scenario',
    title: {
      en: 'Uncontrolled Crossroads — Give Way to the Right',
      zh: '无控同级十字路口 — 让右原则 (A车让右侧B车)',
    },
    sgTerm: 'Give Way to Traffic on the Right (无控路口让右原则)',
    cnEquivalent: '无交通信号同级十字路口（让右方道路来车先行）',
    meaning: {
      en: 'At an uncontrolled four-way intersection of equal roads, Car A MUST give way to Car B approaching from Car A’s RIGHT-hand side.',
      zh: '在没有红绿灯、也没有主次标志标线的同等级十字路口，Car A 必须礼让从自己【右手边道路】驶来的 Car B 先行！',
    },
    examTip: {
      en: 'Universal SG uncontrolled priority rule: Look RIGHT and give way to any vehicle on your RIGHT!',
      zh: '无论是交通圈还是无灯无牌的同级十字路口，新加坡黄金铁律统一都是：【礼让来自右侧（Right）的车辆】！',
    },
  },
  {
    id: 'scenario-yellow-box-right-turn',
    group: 'traffic-scenario',
    title: {
      en: 'Yellow Box Right-Turn Waiting Exception',
      zh: '黄格路口右转合法待转例外 (A车等对向B车)',
    },
    sgTerm: 'Yellow Box Right-Turn Exception (黄格右转合法待转)',
    cnEquivalent: '网状线禁停 vs 新加坡右转可在黄格内等待对向直行车！',
    meaning: {
      en: 'On a green light when the right-hand exit road is clear, Car A MAY legally enter the Yellow Box Junction and wait inside it ONLY because oncoming Car B is blocking the right turn. Once Car B passes, Car A completes the turn cleanly.',
      zh: '绿灯亮起且右侧目标出口车道【完全畅通】时，准备右转的 Car A【合法允许】驶入黄色网格线内停下等待，仅等对向直行的 Car B 通过后立即完成右转！',
    },
    examTip: {
      en: 'Check BOTH conditions for legal Yellow Box waiting: (1) You are turning RIGHT, AND (2) Your right-turn exit lane is CLEAR (blocked only by oncoming traffic or cars ahead also turning right)!',
      zh: '必背两大合法条件：① 你是要【右转】（直行绝对不行！）；② 你右转要去的那条出口路【没有堵死】（只是在等对向直行车 Car B 过完）！',
    },
  },
  {
    id: 'scenario-2-second-following',
    group: 'traffic-scenario',
    title: {
      en: 'Two-Second Following Distance Rule',
      zh: '两秒安全跟车距离法则 (干地2秒 / 雨天4秒)',
    },
    sgTerm: 'Two-Second Rule (两秒跟车法则)',
    cnEquivalent: '安全跟车距离法则（干路2秒、湿滑雨天4秒、每16km/h一车长）',
    meaning: {
      en: 'On dry roads at any speed, Car A should stay at least 2 seconds behind lead Car B: when Car B’s rear passes a fixed roadside object (lamp post/tree), count "one thousand and one, one thousand and two" before Car A’s front reaches that same point. Double to 4 seconds in wet weather!',
      zh: '在干燥路面上，后车 Car A 与前车 Car B 必须保持至少【2秒】跟车间距：当前车 Car B 车尾经过路边固定参照物（路灯/树）时开始默念两秒，读完前 Car A 车头不应越过该参照物。雨天湿滑路面必须翻倍至【4秒】！',
    },
    examTip: {
      en: 'Also memorise the car-length rule tested in BTT: allow at least ONE car length for every 16 km/h of your speed!',
      zh: '跟车距离双考法：① 时间法：干地【2秒】、雨天【4秒】；② 车长法：车速每增加【16 km/h】至少留出【1个车身长度】（如 80 km/h 留 5 个车长）！',
    },
  },
  {
    id: 'scenario-expressway-acceleration-lane',
    group: 'traffic-scenario',
    title: {
      en: 'Joining Expressway via Left Acceleration Lane',
      zh: '经左侧加速车道汇入快速公路 (A车加速匹配礼让B车)',
    },
    sgTerm: 'Acceleration Lane Merge (加速车道汇入主线)',
    cnEquivalent: '高速入口加速车道汇入 (注意新加坡入口在左侧，打右转向灯并线！)',
    meaning: {
      en: 'Car A uses the left-side Acceleration Lane to build up speed to match expressway traffic, signals RIGHT, checks right mirror AND right-shoulder blind spot, gives way to Car B already on Lane 3 of the expressway, and merges smoothly without crossing chevron markings.',
      zh: '新加坡快速公路入口位于最【左侧】！Car A 应在加速车道（Acceleration Lane）内充分提速以匹配主线车速，打【右转向灯】，观察右后视镜并转头查看【右肩盲区】，礼让主线最左道上的 Car B 后平顺向右并入主线！',
    },
    examTip: {
      en: 'Joining = Acceleration lane (build speed, signal RIGHT, check RIGHT blind spot, give way to expressway traffic). Leaving = Deceleration lane on the LEFT (slow down AFTER entering deceleration lane!).',
      zh: '左右全反请注意：国内上高速打左灯看左镜；新加坡上快速公路从左往右并，必须【打右转向灯 + 扭头看右肩盲区（Blind Spot）】，且汇入车 Car A 必须礼让主线车 Car B！',
    },
  },
  {
    id: 'scenario-zebra-belisha-beacon',
    group: 'traffic-scenario',
    title: {
      en: 'Zebra Crossing & Flashing Yellow Belisha Beacons',
      zh: '斑马线与闪烁黄球灯礼让场景 (禁止超车与必须停车)',
    },
    sgTerm: 'Zebra Crossing & Belisha Beacons (斑马线黄闪球灯)',
    cnEquivalent: '无信号灯斑马线绝对礼让行人（配英国式闪烁黄圆球灯）',
    meaning: {
      en: 'Zebra crossings are marked by black-and-white stripes, white zig-zag approach lines, and flashing yellow globe beacons (Belisha beacons). Car A MUST slow down and stop behind the line whenever a pedestrian steps onto or waits to cross, while Car B MUST NOT overtake or park in the zig-zag zone!',
      zh: '新加坡斑马线两侧立有闪烁黄色圆球灯（Belisha Beacons）及白色锯齿线。只要有行人踏上或站在路缘准备过斑马线，Car A【必须减速完全停在让路线后】；后方或旁侧的 Car B 在白色锯齿线区内【绝对严禁超车或停车】！',
    },
    examTip: {
      en: 'Never wave pedestrians across (another car might illegally overtake!), and wait until the pedestrian has safely cleared your side/crossing.',
      zh: 'BTT细节题：在斑马线停下让行人时，【不要用手势挥手催促或示意行人快过】（以防旁边车道有违规车窜出造成危险）！',
    },
  },

  // =========================================================================
  // Police & Driver Hand Signals (8)
  // =========================================================================
  {
    id: 'signal-police-stop-front',
    group: 'hand-signal',
    title: {
      en: 'Police Signal: Stop Traffic Approaching from Front',
      zh: '交警手势：前方正面来车停车',
    },
    sgTerm: 'Vehicles Approaching from Front to Stop (正面来车停止)',
    cnEquivalent: '交警停止信号（举手掌心向前 = 正面来车停车）',
    meaning: {
      en: 'Traffic Police officer raises right arm vertically with open palm facing FORWARD: all vehicles approaching the officer from the FRONT must STOP.',
      zh: '交通警察面向来车，右手高举过肩、掌心朝前：所有从交警【正前方】驶来的车辆必须立即在停止线后停车！',
    },
    examTip: {
      en: 'Open palm facing YOU = STOP! Traffic Police signals ALWAYS override green traffic lights and road signs.',
      zh: '秒记口诀：【看见交警手掌心对着你 = 让你停】！交警手势的法律优先级高于一切红绿灯和交通标志（哪怕绿灯亮也必须停）！',
    },
  },
  {
    id: 'signal-police-stop-behind',
    group: 'hand-signal',
    title: {
      en: 'Police Signal: Stop Traffic Approaching from Behind',
      zh: '交警手势：交警背后方向来车停车',
    },
    sgTerm: 'Vehicles Approaching from Behind to Stop (背后方向来车停止)',
    cnEquivalent: '交警后方来车停止信号（左臂平伸掌心向后）',
    meaning: {
      en: 'Traffic Police officer extends left arm horizontally at shoulder height with palm facing BACKWARDS: all vehicles approaching from BEHIND the officer must STOP.',
      zh: '交警左臂向左侧水平伸直，且手掌心朝向【交警背后】：所有从交警【正后方】驶来的车辆必须停车！',
    },
    examTip: {
      en: 'Look at which arm and palm direction: Left arm horizontal with palm facing rear = Traffic from BEHIND must stop.',
      zh: '区分技巧：右手高举掌心向前 = 停【前面】的车；左手平伸掌心向后 = 停【背后】驶来的车！',
    },
  },
  {
    id: 'signal-police-stop-front-and-behind',
    group: 'hand-signal',
    title: {
      en: 'Police Signal: Stop Traffic from Both Front & Behind',
      zh: '交警手势：前后双向来车同时停车',
    },
    sgTerm: 'Vehicles from Front and Behind to Stop (前后方向来车同时停止)',
    cnEquivalent: '交警前后禁行信号（右臂高举+左臂平伸组合）',
    meaning: {
      en: 'Traffic Police officer combines BOTH stop gestures — right arm raised vertically (palm forward) AND left arm extended horizontally (palm backward): traffic approaching from BOTH front and behind the officer must STOP (while cross traffic from sides may flow as directed).',
      zh: '交警同时做出两个停止动作 —— 右臂高举掌心朝前 + 左臂平伸掌心朝后：从交警【正前方和正后方】驶来的车辆全部必须停车！',
    },
    examTip: {
      en: 'Easy math: Right hand up (stop front) + Left arm out (stop behind) = Stop BOTH Front AND Behind!',
      zh: '组合秒杀公式：右手举起（停前）+ 左手平伸（停后）= 【前后两个方向的来车全部停车】！',
    },
  },
  {
    id: 'signal-police-beckon-right',
    group: 'hand-signal',
    title: {
      en: 'Police Signal: Beckoning Traffic from Right to Proceed',
      zh: '交警手势：示意右侧来车通行',
    },
    sgTerm: 'Beckoning Vehicles from Officer’s Right (招手示意右侧来车通行)',
    cnEquivalent: '交警示意右方车辆直行/通行手势',
    meaning: {
      en: 'Traffic Police officer faces/turns towards traffic on their right and sweeps right forearm in a beckoning arc across chest/shoulder: vehicles approaching from the officer’s RIGHT side may proceed.',
      zh: '交警朝向其右手边车道，右前臂向胸前/肩部方向挥动招手：指示从交警【右侧方向】驶来的车辆可以加速安全通过路口。',
    },
    examTip: {
      en: 'Sweeping forearm towards the body = "Come on / Beckon" from whichever side the arm reaches out toward!',
      zh: '手掌朝内往胸前摆动 = “招手放行（Beckon）”；右臂从交警右侧往内招手，即放行来自其右侧的车辆。',
    },
  },
  {
    id: 'signal-police-beckon-left',
    group: 'hand-signal',
    title: {
      en: 'Police Signal: Beckoning Traffic from Left to Proceed',
      zh: '交警手势：示意左侧来车通行',
    },
    sgTerm: 'Beckoning Vehicles from Officer’s Left (招手示意左侧来车通行)',
    cnEquivalent: '交警示意左方车辆通行手势',
    meaning: {
      en: 'Traffic Police officer turns towards traffic on their left and sweeps left forearm inward in a beckoning motion: vehicles approaching from the officer’s LEFT side may proceed.',
      zh: '交警朝向其左手边车道，左前臂向胸前/肩部挥动招手：指示从交警【左侧方向】驶来的车辆可以通行。',
    },
    examTip: {
      en: 'Left arm reaching left and sweeping inward = Beckoning traffic from the officer’s LEFT to proceed.',
      zh: '左臂从交警左侧往内摆动招手 = 放行来自其左侧的车辆（即使此时该方向红灯亮着，也应服从交警指挥观察安全后通行）。',
    },
  },
  {
    id: 'signal-driver-slow-down-stop',
    group: 'hand-signal',
    title: {
      en: 'Driver Hand Signal: Intend to Slow Down or Stop',
      zh: '驾驶员手势（右舵右窗）：准备减速或停车',
    },
    sgTerm: 'I Intend to Slow Down or Stop (右臂伸出右窗上下摆动—减速或停车)',
    cnEquivalent: '右舵车驾驶员减速/停车手势（伸出右侧车窗！）',
    meaning: {
      en: 'Driver (seated on the RIGHT in RHD Singapore cars) extends RIGHT arm straight out of the RIGHT window with palm facing DOWNWARDS and moves the arm slowly UP and DOWN to warn following vehicles of slowing down or stopping.',
      zh: '新加坡为右舵驾驶（驾驶座在车右侧），驾驶员将【右手臂】伸出【右侧车窗】，手掌心朝下，缓慢【上下摆动】，告知后车“我准备减速或停车”。',
    },
    examTip: {
      en: 'Right arm out RIGHT window, palm DOWN, moving UP & DOWN = Slowing down or stopping!',
      zh: '右舵车手势第一式：右臂伸出右窗，掌心向下【上下拍水式摆动】= 我要减速或停车（Slow down / Stop）！',
    },
  },
  {
    id: 'signal-driver-turn-right',
    group: 'hand-signal',
    title: {
      en: 'Driver Hand Signal: Intend to Move Out or Turn Right',
      zh: '驾驶员手势（右舵右窗）：准备向右变道或右转',
    },
    sgTerm: 'I Intend to Move Out to the Right or Turn Right (右臂水平伸直—右转或右并线)',
    cnEquivalent: '右舵车驾驶员右转弯手势（右臂水平直伸出右窗）',
    meaning: {
      en: 'Driver extends RIGHT arm horizontally straight out of the RIGHT window with open palm facing FORWARD (fingers together pointing right): indicates intention to pull out to the right, change to a right lane, or turn right.',
      zh: '驾驶员将【右手臂】从【右侧车窗】向右侧水平笔直伸出，掌心朝前（五指并拢指向右方）：表示“我准备向右起步驶出、向右变道或向右转弯”。',
    },
    examTip: {
      en: 'Right arm straight out horizontally, stationary, palm forward = Turning RIGHT or moving out to the RIGHT!',
      zh: '右舵车手势第二式：右臂水平笔直指向右边不动（掌心向前）= 我要向右转弯或向右变道（Turn right / Move out right）！',
    },
  },
  {
    id: 'signal-driver-ready-to-be-overtaken',
    group: 'hand-signal',
    title: {
      en: 'Driver Hand Signal: Ready to Be Overtaken',
      zh: '驾驶员手势（右舵右窗）：示意后车可安全超越',
    },
    sgTerm: 'I Am Ready to Be Overtaken (右臂在肩下前后挥动—示意可超车)',
    cnEquivalent: '右舵车让后车超越手势（伸出右侧车窗由后向前挥动）',
    meaning: {
      en: 'Driver (seated on the RIGHT) extends RIGHT arm out of the RIGHT window below shoulder level and waves it backward and forward (from rear toward front): signals "I am ready to be overtaken" (never increase speed while being overtaken!).',
      zh: '右舵车驾驶员将【右手臂】伸出【右侧车窗】置于肩膀高度以下，【由后向前来回挥动】：表示“我已准备好让后车超越”（被超车时切记严禁加速，应靠左保持或适当减速让行！）。',
    },
    examTip: {
      en: 'Right arm below shoulder waved backward & forward = "I am ready to be overtaken"! (Note: Overtaking driver must still independently verify the road ahead is clear.)',
      zh: '右舵车手势第三式：右臂伸出右窗在肩下【前后挥动】= 我准备好被超车（Ready to be overtaken）！注意：超车者仍须自行确认前方安全，被超车者绝对不准加速！',
    },
  },
];
