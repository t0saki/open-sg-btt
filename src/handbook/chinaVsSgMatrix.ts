import type { ChinaVsSgComparison } from './types';

export const CHINA_VS_SG_COMPARISONS: ChinaVsSgComparison[] = [
  {
    id: 'cmp-01',
    dangerLevel: 'critical',
    topicTag: { en: 'Core Direction', zh: '通行方向总纲' },
    title: {
      en: '1. Left-Hand Traffic (Keep Left) vs Right-Hand Traffic',
      zh: '1. 靠左行驶（左行右舵）vs 靠右行驶（右行左舵）',
    },
    chinaRule: {
      en: 'Drive on the RIGHT side of two-way roads; driver sits on the LEFT.',
      zh: '双向道路靠右行驶，驾驶员坐在驾驶室左侧，右侧为慢车道/非机动车道。',
    },
    sgRule: {
      en: 'Drive on the LEFT side of two-way roads; driver sits on the RIGHT (near the road centre line!).',
      zh: '双向道路严格靠左行驶，驾驶员坐在右侧！无论在双车道还是右舵车内，永远记住“司机身体贴近道路中线”！',
    },
    memoryHook: {
      en: 'Universal Rule across CN & SG: "The driver’s seat ALWAYS hugs the centre line of the road!"',
      zh: '保命黄金定律：无论中国还是新加坡，“司机自己的身体永远贴着马路中线走”！左转拐小弯贴左缘，右转跨对向拐大弯！',
    },
    relatedCategory: 'keep-left-overtaking-lanes',
    visualId: 'sign-keep-left',
  },
  {
    id: 'cmp-02',
    dangerLevel: 'critical',
    topicTag: { en: 'Traffic Lights', zh: '红绿灯致命反转' },
    title: {
      en: '2. Red Light Turn — NO Free Left Turn on Red!',
      zh: '2. 红灯绝对禁止直接左转（除非走独立让路支路）！',
    },
    chinaRule: {
      en: 'Turning right (small turn) on a red light is allowed by default unless a red arrow prohibits it.',
      zh: '国内红灯默认允许右转（拐小弯），除非有红色右转箭头灯或禁令牌明确禁止。',
    },
    sgRule: {
      en: 'Turning LEFT at a red traffic light is STRICTLY ILLEGAL (12 demerit points + $400 fine!), UNLESS there is a green left-turn arrow OR a pre-signalised filter slip road with a Give Way sign.',
      zh: '新加坡主红绿灯亮红灯时，直接左转等同闯红灯（扣 12 分 + 罚 S$400）！只有两种合法情形：① 亮起绿色左转箭头灯；② 提前进入红绿灯前的独立左转支路（Slip Road），按倒三角“让路”线让主路车先行后汇入。',
    },
    memoryHook: {
      en: 'Red Light at Main Stop Line = FULL STOP! Only a separate Slip Road before the light lets you filter left on Give Way.',
      zh: '顺口溜：“主灯见红死死停，别把国内右转套左行；想不看灯往左拐，认准灯前分叉让路牌！”',
    },
    relatedCategory: 'junctions-right-of-way-roundabouts',
    visualId: 'scenario-red-light-no-left-turn',
  },
  {
    id: 'cmp-03',
    dangerLevel: 'critical',
    topicTag: { en: 'U-Turns', zh: '掉头规则完全相反' },
    title: {
      en: '3. U-Turn Default Rule — Prohibited Unless Signed!',
      zh: '3. 路口掉头：新加坡“无牌默认禁止” vs 国内“无禁牌默认允许”',
    },
    chinaRule: {
      en: 'U-turn is generally allowed at intersections/gaps where there is no "No U-Turn" sign or solid line.',
      zh: '国内只要没有“禁止掉头”标志且虚线/停止线条件允许，路口默认可以掉头。',
    },
    sgRule: {
      en: 'U-turns are STRICTLY PROHIBITED at all junctions and road openings UNLESS a blue/white "U-Turn" sign explicitly permits it!',
      zh: '新加坡 180° 大反转：任何路口、中央分隔带缺口，只要没挂“U-Turn 允许掉头”标志牌，一律禁止掉头！',
    },
    memoryHook: {
      en: 'No U-Turn Sign = NO U-Turn! Never assume silence means permission in Singapore.',
      zh: '记忆锚点：“国内法无禁止即可掉，狮城没见 U 牌绝不掉！”',
    },
    relatedCategory: 'road-signs-mandatory-prohibitory',
    visualId: 'sign-u-turn-allowed',
  },
  {
    id: 'cmp-04',
    dangerLevel: 'critical',
    topicTag: { en: 'Roundabouts', zh: '环岛/交通圈反转' },
    title: {
      en: '4. Roundabouts — Clockwise Flow & Give Way to the RIGHT!',
      zh: '4. 交通圈（环岛）：顺时针绕行 + 让右侧圈内来车先行！',
    },
    chinaRule: {
      en: 'Enter right, circulate COUNTER-CLOCKWISE, watch traffic coming from your LEFT inside the ring.',
      zh: '国内环岛逆时针绕行，进环岛前看左前方环岛内来车。',
    },
    sgRule: {
      en: 'Turn LEFT to enter, circulate CLOCKWISE around the island, GIVE WAY to traffic approaching from your RIGHT, and always signal LEFT just before your exit!',
      zh: '新加坡叫“交通圈”：向左打轮顺时针绕行！进圈前在白色让路线后观察【右侧】来车并让行；准备出圈前必须提前打【左转向灯】！',
    },
    memoryHook: {
      en: 'Follow clock hands (12 -> 3 -> 6 -> 9): Look RIGHT to enter, steer LEFT to join, signal LEFT to leave!',
      zh: '口诀：“顺着钟表转，进圈先看右，出圈必打左！”连警告牌上的三个箭头也是顺时针画的！',
    },
    relatedCategory: 'junctions-right-of-way-roundabouts',
    visualId: 'scenario-roundabout-clockwise',
  },
  {
    id: 'cmp-05',
    dangerLevel: 'critical',
    topicTag: { en: 'Right-of-Way', zh: '大小弯路权反转' },
    title: {
      en: '5. Turning Right = Dangerous "Big Turn" Across Oncoming Traffic',
      zh: '5. 右转才是跨对向车道的“夺命大弯”（须让直行与对向左转）！',
    },
    chinaRule: {
      en: 'Left turn is the wide turn across oncoming traffic; right turn hugs the near kerb.',
      zh: '国内左转是大弯，右转是贴边小弯。',
    },
    sgRule: {
      en: 'In SG, RIGHT turn crosses oncoming lanes! When turning right on a solid green ball, you MUST yield to oncoming straight vehicles AND oncoming left-turning vehicles.',
      zh: '新加坡左转是贴边小弯，【右转】才是横穿对向车道的大弯！圆形绿灯亮但无绿色右转箭头时，右转车必须让对向直行车及对向左转车先行！',
    },
    memoryHook: {
      en: 'Solid green ball != protected right turn! Wait for a clear gap or dedicated green right arrow.',
      zh: '千万别用国内“右转小弯直接走”的肌肉记忆开新加坡右转——右转横跨对向直行车流，抢行必撞！',
    },
    relatedCategory: 'junctions-right-of-way-roundabouts',
    visualId: 'scenario-right-turn-giveway',
  },
  {
    id: 'cmp-06',
    dangerLevel: 'critical',
    topicTag: { en: 'Lane Discipline', zh: '快慢车道左右互换' },
    title: {
      en: '6. Fast / Overtaking Lane is on the Extreme RIGHT (Lane 1)',
      zh: '6. 最右侧第 1 车道才是超车道（禁止长期霸道巡航）！',
    },
    chinaRule: {
      en: 'Leftmost lane is the fast/overtaking lane; slower traffic keeps right.',
      zh: '国内最左侧为快车道/超车道，慢车靠右。',
    },
    sgRule: {
      en: 'Extreme RIGHT lane (Lane 1) is exclusively for overtaking or preparing to turn right. Cruising slowly in Lane 1 is an offence ("Road Hogging") — move back left after overtaking!',
      zh: '新加坡车道从右往左编号：最右侧 Lane 1 为超车道！平时必须靠左行驶，从右侧完成超车后须驶回左侧车道，长期占最右道巡航属违法“霸道（Road Hogging）”！',
    },
    memoryHook: {
      en: 'Keep Left by default; Pass on the Right, then Return Left.',
      zh: '记忆口诀：“日常靠左走，超车借最右，超完回左道，占右叫霸道！”',
    },
    relatedCategory: 'keep-left-overtaking-lanes',
  },
  {
    id: 'cmp-07',
    dangerLevel: 'critical',
    topicTag: { en: 'Expressways', zh: '快速公路出入口在左' },
    title: {
      en: '7. Expressway Entry & Exit Ramps Are on the LEFT',
      zh: '7. 快速公路出入口均在最左侧（错过出口严禁倒车/停靠路肩）',
    },
    chinaRule: {
      en: 'Highway ramps merge in and exit from the right side.',
      zh: '国内高速匝道统一在最右侧汇入或驶出。',
    },
    sgRule: {
      en: 'Expressway acceleration & deceleration lanes are typically on the LEFT! Build speed in acceleration lane, signal RIGHT & check right blind spot to merge; move LEFT early into deceleration lane before braking to exit.',
      zh: '新加坡快速公路绝大多数匝道位于最左侧！进主路需在左侧加速车道提速后向右并线；下高速需提前变回最左道进入减速车道再踩刹车。错过出口绝不可停路肩或倒车，必须开往下一出口！',
    },
    memoryHook: {
      en: 'Left kerb = slow lane = exit ramp side; merge right into faster traffic.',
      zh: '慢车道在左，匝道自然在左：进高速向右并，出高速向左靠！',
    },
    relatedCategory: 'expressways-tunnels-speed',
    visualId: 'scenario-expressway-acceleration-lane',
  },
  {
    id: 'cmp-08',
    dangerLevel: 'critical',
    topicTag: { en: 'Bus Lanes', zh: '周六全天巴士道巨坑' },
    title: {
      en: '8. Normal Bus Lane vs Full-Day Bus Lane (Saturday Trap!)',
      zh: '8. 普通黄线巴士道 vs 黄红双线全天巴士道（周六照常罚！）',
    },
    chinaRule: {
      en: 'Bus lanes usually display exact time ranges directly on overhead signs; weekends are often free.',
      zh: '国内公交道多直接标明具体几点到几点，周末大多免费开放。',
    },
    sgRule: {
      en: '• Normal Bus Lane (Solid Yellow): Mon–Fri 7:30–9:30 AM & 5:00–8:00 PM (Sat/Sun/PH free).\n• Full-Day Bus Lane (Yellow + Red line): Mon–Sat 7:30 AM – 11:00 PM continuously! Only Sundays & Public Holidays are free! Filter in ONLY at broken yellow (or broken yellow + red) dashed breaks before side roads to turn left.',
      zh: 'BTT 必背两组铁时间：\n① 普通巴士道（单黄实线）：周一至周五 7:30–9:30am 及 5:00–8:00pm（周六日及公假不限）。\n② 全天巴士道（黄线旁加一条红线）：周一至【周六】早 7:30 直通晚 11:00！周六全天照常抓拍！仅可在支路前的【黄色虚线（或黄+红虚线）断口处】借道左转进支路！',
    },
    memoryHook: {
      en: 'See RED line beside yellow = DANGER till 11 PM INCLUDING SATURDAY!',
      zh: '保命预警：“单黄只管工作日早晚两头；见红连管周一到周六早七点半到晚十一点！”',
    },
    relatedCategory: 'road-markings-bus-lanes',
    visualId: 'marking-bus-lane-fullday',
  },
  {
    id: 'cmp-09',
    dangerLevel: 'critical',
    topicTag: { en: 'Traffic Signals', zh: '红绿灯变化顺序题' },
    title: {
      en: '9. Traffic Light Sequence — NO "Red + Amber" Before Green!',
      zh: '9. 交通灯顺序必考题：红灯直接跳绿灯（绝无“红+黄同亮”预备灯）！',
    },
    chinaRule: {
      en: 'Countdown timers are common; sequences are rarely tested as trick order traps.',
      zh: '国内多带读秒倒计时（红→绿→黄→红），港英系则常见红黄同亮。',
    },
    sgRule: {
      en: 'Official SG Traffic Light Cycle: RED -> GREEN -> AMBER -> RED! There is NEVER a Red+Amber phase! Steady Amber means STOP behind the stop line (proceed ONLY if already so close that sudden braking would cause an accident).',
      zh: 'BTT 高频送分/送命题：新加坡信号灯顺序严格为【红 → 绿 → 黄 → 红】！红灯变绿灯之间没有任何黄灯过渡！黄灯亮起代表“停车”，仅当车身已极近停止线、急刹会引发追尾危险时才可继续通过。',
    },
    memoryHook: {
      en: 'Red jumps straight to Green; Green goes Amber then Red.',
      zh: '死记顺序：Red → Green → Amber → Red！凡选项出现“Red and Amber”直接秒排除！',
    },
    relatedCategory: 'signals-police-driver',
  },
  {
    id: 'cmp-10',
    dangerLevel: 'critical',
    topicTag: { en: 'Uncontrolled Junctions', zh: '无灯控路口让右原则' },
    title: {
      en: '10. Uncontrolled Crossroads — Give Way to Vehicles on Your RIGHT',
      zh: '10. 无灯控无标志十字路口/黄闪故障路口：一律让【右侧】来车先行！',
    },
    chinaRule: {
      en: 'Although Mainland Subject 1 also teaches "yield to vehicles from the right" at unmarked junctions, reversed RHT/LHT lane paths often confuse converting drivers at Singapore intersections.',
      zh: '国内无灯控路口虽也有“让右先行”，但因左右行车轨迹反转，在新加坡路口更容易判断失误。',
    },
    sgRule: {
      en: 'At uncontrolled crossroads or when traffic lights are out of order / flashing amber, ALWAYS give way to vehicles approaching from your RIGHT (because they cross your path immediately and sit closest to your driver side!).',
      zh: '在无红绿灯、无让路牌的同等十字路口，或红绿灯故障闪烁黄灯时，一律让【右侧】驶来的车辆先行（左行制下右侧来车第一时间直接切入你的左车道，且正撞右侧驾驶座）！',
    },
    memoryHook: {
      en: 'Roundabout = yield RIGHT; Uncontrolled crossroads = yield RIGHT; Broken traffic lights = yield RIGHT!',
      zh: '三大场景统一铁律：进交通圈看右、无控十字路口让右、信号灯坏了黄闪还是让右！',
    },
    relatedCategory: 'junctions-right-of-way-roundabouts',
    visualId: 'scenario-uncontrolled-crossroads',
  },
  {
    id: 'cmp-11',
    dangerLevel: 'critical',
    topicTag: { en: 'Pedestrian Crossings', zh: '斑马线与白折线严规' },
    title: {
      en: '11. Zebra Crossing + White Zig-Zag Lines (Zero Overtaking & Zero Stopping)',
      zh: '11. 黄球灯斑马线 + 白色之字锯齿线（禁超车、禁临停、见人必停）',
    },
    chinaRule: {
      en: 'Slow down and stop for pedestrians in crosswalks; longitudinal approach markings differ.',
      zh: '国内礼让斑马线抓拍严，但地面白色菱形预告标线区不像英联邦白折线那样有独立禁超禁停双铁律。',
    },
    sgRule: {
      en: 'Zebra crossings have flashing yellow Belisha beacons. Once entering the White Zig-Zag zone: (1) NEVER overtake the leading moving vehicle; (2) NEVER stop/park (even briefly!) except to yield to pedestrians or traffic blockage ahead.',
      zh: '斑马线配闪烁黄圆灯（Belisha beacon），前后画有白色锯齿线（White Zig-Zag）：进入锯齿线区域内①绝对禁止超车；②绝对禁止靠边临停上下客；③见路边有人准备过街必须提前减速停车！',
    },
    memoryHook: {
      en: 'White Zig-Zag = "No Pass, No Park, Pedestrians are Boss!"',
      zh: '白折线三字经：“不超车、不泊车、人优先！”',
    },
    relatedCategory: 'road-markings-bus-lanes',
    visualId: 'marking-white-zig-zag-crossing',
  },
  {
    id: 'cmp-12',
    dangerLevel: 'high',
    topicTag: { en: 'Road Markings', zh: '黄格右转特例（必考）' },
    title: {
      en: '12. Yellow Box Junction — The Crucial Right-Turn Waiting Exception!',
      zh: '12. 黄色方格路口（Yellow Box）：唯一合法停在格内的“右转特例”！',
    },
    chinaRule: {
      en: 'Stopping inside yellow grid markings (网状线) for ANY reason is strictly illegal.',
      zh: '国内黄色网状线区域内无论直行还是转弯，任何情况下停车等待均属违章。',
    },
    sgRule: {
      en: 'Never enter a Yellow Box unless your exit road is clear — EXCEPT when turning RIGHT, your exit road IS clear, and you are ONLY prevented from completing the turn by oncoming traffic or other vehicles waiting to turn right!',
      zh: 'BTT 超级经典高频题！直行或左转出口拥堵时绝不可驶入黄格；但若你要【右转】且右转后的目标出口畅通，仅因等待对向直行车流或前车同样在等右转，允许驶入黄格内停车待转！',
    },
    memoryHook: {
      en: 'Straight/Left blocked = Stay OUT of box. Turning Right with clear exit, waiting for oncoming = ALLOWED inside box!',
      zh: '对比秒记：“国内网状线寸步不能停；狮城大黄格，出口通畅等右转合法停！”',
    },
    relatedCategory: 'road-markings-bus-lanes',
    visualId: 'scenario-yellow-box-right-turn',
  },
  {
    id: 'cmp-13',
    dangerLevel: 'high',
    topicTag: { en: 'Pedestrian Signals', zh: '绿人闪烁规则' },
    title: {
      en: '13. Pelican Crossing — Flashing Green Man Meaning',
      zh: '13. 按钮式过街灯（Pelican Crossing）：绿人闪烁到底该怎么走？',
    },
    chinaRule: {
      en: 'Pedestrian green light flashes before turning red while vehicle light stays red.',
      zh: '国内人行绿灯闪烁用于提醒行人加快脚步，未踏入者勿再进入。',
    },
    sgRule: {
      en: 'For Pedestrians: Flashing Green Man = DO NOT start crossing (finish quickly if already on crossing). For Drivers: When your signal permits proceeding (or flashing amber where applicable), give way to any pedestrian still on the crossing before moving off.',
      zh: 'BTT 双视角考法：① 站在路边的行人见“绿人闪烁”严禁再踏上马路；② 驾驶员即使等到本方绿灯亮起，只要斑马线上仍有尚未走完的行人（如老人小孩），必须耐心让其走完才能起步！',
    },
    memoryHook: {
      en: 'Flashing Green Man = Kerb pedestrians WAIT; road pedestrians FINISH; drivers YIELD till clear.',
      zh: '岸上行人停步，路中行人快走，绿灯司机也得等行人清空再踩油！',
    },
    relatedCategory: 'signals-police-driver',
  },
  {
    id: 'cmp-14',
    dangerLevel: 'high',
    topicTag: { en: 'Exam Format', zh: '考试题型与容错率' },
    title: {
      en: '14. Exam Format — 50 MCQs (3 Options Only!), 90% Pass (Max 5 Wrong!)',
      zh: '14. 考制对比：50 题三选一、50 分钟、45 分及格（最多只能错 5 题！）',
    },
    chinaRule: {
      en: 'Subject 1: 100 questions (4-option MCQs + True/False), 45 mins, 90/100 to pass (can miss 10).',
      zh: '科目一：100 题（四选一 + 判断题），45 分钟，90 分及格（可错 10 题）。',
    },
    sgRule: {
      en: 'SG BTT: 50 Multiple-Choice Questions, 3 options per question (A/B/C), 50 minutes, pass mark 45/50 (90%) — missing 6 questions = FAIL!',
      zh: '新加坡 BTT：50 道三选一单选题（无判断题、无多选题），时间充裕达 50 分钟，但及格线同样是 90%（45/50）——意味着整张卷子最多只能错 5 题，错第 6 题直接挂科重约！',
    },
    memoryHook: {
      en: '3 options make guessing easier (33%), so TP sets 90% pass — read EVERY word ("NOT", "EXCEPT", "MUST") twice!',
      zh: '时间绝对够用（平均 1 分钟 1 题），挂科全栽在审题漏看“NOT / 除…以外”和国内习惯思维！',
    },
    relatedCategory: 'cn-to-sg-special-traps',
  },
  {
    id: 'cmp-15',
    dangerLevel: 'high',
    topicTag: { en: 'Child Safety Law', zh: '1.35米儿童座椅铁律' },
    title: {
      en: '15. Child Booster / Restraint Law — Strictly by Height (< 1.35m)!',
      zh: '15. 儿童安全座椅按【身高 < 1.35 米】强制划分（网约车 Grab 不豁免！）',
    },
    chinaRule: {
      en: 'Often framed by age (e.g., under 4 / under 12 cannot sit in front seat); enforcement in ride-hail varies.',
      zh: '国内常按周岁（如未满 12 周岁禁坐副驾、未满 4 岁用安全座椅）宣传，打车软件常未严格配备。',
    },
    sgRule: {
      en: 'ANY passenger below 1.35 metres in height MUST be secured with an approved child restraint or booster seat (driver penalty: 3 demerit points + $150 fine). Private Hire Vehicles (Grab/Gojek) are NOT exempt; street-hail Taxis are exempt ONLY if no restraint is available, and children <1.35m in taxis must sit in the rear!',
      zh: '新加坡铁律不看几岁只看身高：凡身高低于【1.35 米】必须使用合规安全座椅或增高垫（违者罚司机 3 分 + S$150）！注意：私家车与网约车（PHV 如 Grab）均无豁免；仅传统德士（Taxi）豁免但未满 1.35 米儿童必须坐后排！',
    },
    memoryHook: {
      en: '1.35m is the magic number — bring a child or book GrabFamily if under 1.35m!',
      zh: '牢记 1.35 米红线！无论 5 岁还是 11 岁，不到 1.35 米不坐增高垫就扣司机 3 分！',
    },
    relatedCategory: 'licences-dips-laws',
  },
  {
    id: 'cmp-16',
    dangerLevel: 'high',
    topicTag: { en: 'Drink Driving', zh: '酒驾呼吸与血液阈值' },
    title: {
      en: '16. Legal Alcohol Limit — 35 μg / 100ml Breath OR 80 mg / 100ml Blood',
      zh: '16. 酒驾法定红线：呼气 35 微克/100ml 或 血液 80 毫克/100ml',
    },
    chinaRule: {
      en: '20 mg/100ml blood = Drink Driving; 80 mg/100ml blood = Drunk Driving (criminal).',
      zh: '国内血液 20mg/100ml 即饮酒驾驶，80mg/100ml 为醉驾入刑。',
    },
    sgRule: {
      en: 'Legal limit is 35 micrograms of alcohol per 100 ml of breath OR 80 milligrams per 100 ml of blood. CRITICAL BTT TRAP: Even BELOW 35μg/80mg, you CAN STILL BE PROSECUTED if you cannot control your vehicle properly!',
      zh: 'BTT 必背双数字：每 100ml 呼气【35 微克（35μg）】或每 100ml 血液【80 毫克（80mg）】。必考陷阱题：即便测试结果低于法定上限，只要酒精导致你无法正常控车，依然构成酒驾违法！',
    },
    memoryHook: {
      en: '35 Breath (μg), 80 Blood (mg) — and "Under the limit is NOT a free pass if impaired!"',
      zh: '口诀：“气 35 微、血 80 毫；喝少失控照样坐牢！”',
    },
    relatedCategory: 'licences-dips-laws',
  },
  {
    id: 'cmp-17',
    dangerLevel: 'high',
    topicTag: { en: 'Following Distance', zh: '跟车时距与车身换算' },
    title: {
      en: '17. Following Distance — 2s Dry / 4s Wet & "1 Car Length per 16 km/h"',
      zh: '17. 安全跟车距离：干地 2 秒 / 雨天 4 秒 + “每 16 km/h 留 1 个车身”！',
    },
    chinaRule: {
      en: 'Subject 1 tests ">100 km/h keep >=100m; <100 km/h keep >=50m".',
      zh: '国内科一背的是高速车速超 100km/h 保持 100 米以上、低于 100km/h 不少于 50 米。',
    },
    sgRule: {
      en: 'Two formulas tested heavily in SG BTT:\n1) Time rule: 2-Second Rule on dry roads, 4-Second Rule on wet roads.\n2) Distance estimate: At least 1 car length gap for every 16 km/h of speed (e.g., 48 km/h = 3 car lengths, 80 km/h = 5 car lengths)!',
      zh: '新加坡 BTT 考两套专属公式（必出计算题！）：\n① 时间法：干燥路面【2 秒法则】，湿滑雨天翻倍为【4 秒法则】；\n② 车身换算法：车速每增加【16 km/h】至少留 1 个车身距离（如 48 km/h 留 3 车位，64 km/h 留 4 车位，80 km/h 留 5 车位）！',
    },
    memoryHook: {
      en: '16 km/h = 10 mph (British legacy!) -> Speed ÷ 16 = Minimum Car Lengths!',
      zh: '秒算公式：车速 ÷ 16 = 至少几个车身长度！（源于英制每 10 英里留 1 车身：10 mph = 16 km/h）。',
    },
    relatedCategory: 'defensive-driving-hazards',
    visualId: 'scenario-2-second-following',
  },
  {
    id: 'cmp-18',
    dangerLevel: 'high',
    topicTag: { en: 'Speed Limits', zh: '默认限速与特殊街区' },
    title: {
      en: '18. Default Speed Limits — 50 Built-Up, 90 Expressway, 40 School/Silver Zone',
      zh: '18. 法定默认限速：普通道路 50、快速公路 90、学校区/乐龄区 40 km/h',
    },
    chinaRule: {
      en: 'Unmarked city roads 30/40/50/70 depending on centre lines; expressways max 120 km/h.',
      zh: '国内按有无中心线分 30/40/50/70 km/h，高速公路最高 120 km/h。',
    },
    sgRule: {
      en: '• Unmarked roads in Singapore: 50 km/h default!\n• Expressways default: 90 km/h (many sections signed 80 or 70 km/h; tunnels typically 70–80 km/h).\n• School Zones (when amber lights flash) & Silver Zones: 40 km/h (some Silver Zones signed 30 km/h).',
      zh: '新加坡全岛面积紧凑，绝无 120 km/h！必记四档：\n• 无标志普通道路默认：【50 km/h】\n• 快速公路最高默认：【90 km/h】（大量路段标 80，隧道常标 70 或 80）\n• 学校区（黄灯闪时）/ 乐龄区（Silver Zone）：【40 km/h】',
    },
    memoryHook: {
      en: '40 Zone, 50 Street, 70/80 Tunnel, 90 Max Expressway — NEVER above 90 in SG!',
      zh: '新加坡全境天花板就是 90 km/h！无牌一律答 50 km/h！',
    },
    relatedCategory: 'expressways-tunnels-speed',
    visualId: 'sign-speed-limit-50',
  },
  {
    id: 'cmp-19',
    dangerLevel: 'high',
    topicTag: { en: 'Headlights', zh: '晚7早7强制开大灯' },
    title: {
      en: '19. Mandatory Headlight Hours — 7:00 PM to 7:00 AM Sharp!',
      zh: '19. 晚 7:00 至早 7:00 强制开启近光大灯（仅开示廓灯违法！）',
    },
    chinaRule: {
      en: 'Turn on lights at dusk/low visibility; no fixed clock window across timezones.',
      zh: '国内因跨纬度大，按日落/能见度规定开灯，无全国统一钟点。',
    },
    sgRule: {
      en: 'Near the equator, Singapore mandates switching on dipped headlights between 7:00 PM and 7:00 AM on ALL moving vehicles — even on brightly lit city streets! Driving with small side/parking lights alone is an offence.',
      zh: '新加坡地处赤道日落极准，法律硬性规定【19:00 至次日 07:00】任何行驶车辆必须开启近光前照灯（即便街道灯火通明也必须开）！只开小灯/示廓灯或日行灯不开大灯直接违法！进隧道与暴雨天同理必开近光灯。',
    },
    memoryHook: {
      en: '7 PM to 7 AM = Dipped Headlights ON!',
      zh: '赤道铁钟点：“晚七到早七，近光灯必启！”',
    },
    relatedCategory: 'licences-dips-laws',
  },
  {
    id: 'cmp-20',
    dangerLevel: 'high',
    topicTag: { en: 'Hand Signals & RHD', zh: '右舵驾驶员手势与盲区' },
    title: {
      en: '20. RHD Driver Hand Signals & Shoulder Blind-Spot Checks',
      zh: '20. 右舵车司机【右手伸出右窗】打手势 & 转头看死角方向反转',
    },
    chinaRule: {
      en: 'Driver sits left, so left arm extends out left window; check left shoulder to merge into fast lane.',
      zh: '国内左舵伸左手；并入快车道回头看左肩盲区。',
    },
    sgRule: {
      en: 'Driver sits on RIGHT, extending RIGHT arm out of RIGHT window:\n• Arm straight out to right = Turning Right / Moving Right\n• Arm extended, palm down, moving up & down = Slowing Down / Stopping\n• Arm extended below shoulder level, waved backward and forward = Ready to be Overtaken (anti-clockwise circular motion means turning left!)',
      zh: '新加坡司机坐右边，伸【右手】出右车窗打三种必考手势：\n① 右臂平伸掌心向前 = 准备右转或向右变道；\n② 右臂伸出掌心向下【上下摆动】 = 减速或停车（千万别误认成左转！）；\n③ 右臂低于肩部伸出、由后向前来回挥动 = 示意后车可以超车（逆时针画圈才是左转手势）！',
    },
    memoryHook: {
      en: 'Right arm up-and-down patting the air = "Calm down / Slow down & Stop!"',
      zh: '右臂上下拍空气 = “慢下来停车”；右臂平指右 = “我要右转”！此外右舵车变快车道看右肩，靠边左转防单车看左肩！',
    },
    relatedCategory: 'signals-police-driver',
    visualId: 'signal-driver-slow-down-stop',
  },
  {
    id: 'cmp-21',
    dangerLevel: 'high',
    topicTag: { en: 'Demerit Points (DIPS)', zh: '违例记分与试用期吊销' },
    title: {
      en: '21. DIPS Demerit System — 24 Pts Regular vs 13 Pts Probationary Revocation!',
      zh: '21. 记分制（DIPS）：正式驾照 24 个月 24 分停牌 vs 试用期 1 年 13 分吊销！',
    },
    chinaRule: {
      en: '12-point annual cycle; Subject 1 retraining restores points if <12.',
      zh: '国内每记分周期 12 分，一年清零。',
    },
    sgRule: {
      en: '• Probationary (1st-year new SG QDL — INCLUDES newly converted foreign licence holders!): Must display fluorescent orange-on-yellow triangular probationary plates at top-right of front & rear windscreens (viewed from outside); >12 demerit points (13+ pts) in 12 months = LICENCE REVOKED! (Allowed on expressways; L-plates banned.)\n• Non-probationary QDL: 24+ points within 24 months = 12-week suspension (1st time). Red light = 12 pts, Mobile phone = 12 pts!',
      zh: 'BTT 及换证人必背红线：\n① 1 年试用期（贴黄底荧光橙三角试用期牌，车外看前后挡风玻璃右上角——注意：中国驾照刚换出新加坡 QDL 的首年【同样受 1 年试用期约束】！）：12 个月内累计超过 12 分（即满【13 分】）直接吊销作废，且无法二次换证必须重头学车！试用期可上快速公路，L 牌禁上。\n② 正式满一年驾驶人：24 个月内累计满【24 分】首次停牌 12 周。闯红灯 12 分、开车手持手机 12 分！',
    },
    memoryHook: {
      en: 'More than 12 (= 13 pts) kills a P-plate; 24 pts in 24 months suspends a full licence!',
      zh: '审题看清“more than 12 points”还是“at least 13 points”——两者说的都是 13 分触发吊销！',
    },
    relatedCategory: 'licences-dips-laws',
  },
  {
    id: 'cmp-22',
    dangerLevel: 'high',
    topicTag: { en: 'Prohibited Parking', zh: '3-6-9米禁停黄金数列' },
    title: {
      en: '22. Prohibited Parking Distances — The "3m / 6m / 9m" Golden Rule!',
      zh: '22. 禁停距离秒杀口诀：消防栓 3 米、路口 6 米、巴士站 9 米（国内是 30/50米！）',
    },
    chinaRule: {
      en: 'Subject 1 "口五站三": Within 50m of intersections/railways and 30m of bus stops/fire hydrants!',
      zh: '国内科一背烂了“口五站三”（路口 50 米内、公交站/消火栓/加油站 30 米内禁停）！千万别带进新加坡考场！',
    },
    sgRule: {
      en: 'Singapore Highway Code exact numbers:\n• Within 3 metres of a Fire Hydrant\n• Within 6 metres of a Road Junction / Intersection\n• Within 9 metres of a Bus Stop\n• Pedestrians must use crossing/bridge/underpass if within 50 metres!',
      zh: '把国内“口五站三”彻底清零，换成新加坡超工整【3 - 6 - 9 等差数列】：\n• 消防栓（Fire Hydrant）两侧：【3 米】内禁停\n• 道路交叉路口（Junction）：【6 米】内禁停\n• 巴士站（Bus Stop）前后：【9 米】内禁停\n（唯一考 50 米的是：行人距斑马线/天桥/地下道 50 米内必须走过街设施！）',
    },
    memoryHook: {
      en: 'Forget China’s 30m/50m! In SG it’s 3m Hydrant -> 6m Junction -> 9m Bus Stop!',
      zh: '神级口诀：“栓三、口六、巴九，行人五十过天桥！”',
    },
    relatedCategory: 'licences-dips-laws',
  },
  {
    id: 'cmp-23',
    dangerLevel: 'high',
    topicTag: { en: 'Breakdown & Emergencies', zh: '抛锚三角牌距离与雨天双闪' },
    title: {
      en: '23. Breakdown Warning Triangle (>= 20m) & NO Moving Hazard Lights in Rain!',
      zh: '23. 故障三角牌放车后【至少 20 米】 & 暴雨正常行车【严禁开双闪】！',
    },
    chinaRule: {
      en: 'Warning triangle 50–100m on ordinary roads, 150m on highways; heavy rain visibility <100m turns on hazard lights.',
      zh: '国内普通路放 50–100 米、高速 150 米；国内暴雨低能见度要求同时开启雾灯与双闪灯。',
    },
    sgRule: {
      en: '1) Place reflective warning triangle AT LEAST 20 METRES behind broken-down vehicle (+ switch on hazard lights, move passengers behind guardrail).\n2) In heavy rain while moving, turn ON dipped headlights — NEVER drive with hazard warning lights on (hazard lights are strictly for stationary breakdowns/obstructions)!',
      zh: '两大极易按国内科一选错的陷阱：\n① 新加坡 BTD 规定三角警示牌放在故障车后【至少 20 米（at least 20m）】处；\n② 热带暴雨行车应开启近光大灯减速拉大跟车距至 4 秒，【严禁】边开车边开双闪危险灯（双闪仅限故障停靠静止车辆，行驶中开双闪会废掉转向灯信号）！',
    },
    memoryHook: {
      en: 'Triangle >= 20m behind; Moving in rain = Headlights ON, Hazard lights OFF!',
      zh: '三角牌认准 20 米；暴雨行车开大灯不开双闪！',
    },
    relatedCategory: 'expressways-tunnels-speed',
  },
  {
    id: 'cmp-24',
    dangerLevel: 'medium',
    topicTag: { en: 'RHD Cockpit Controls', zh: '右舵雨刷与转向拨杆乌龙' },
    title: {
      en: '24. RHD Indicator vs Wiper Stalk & Left-Hand Gear Lever',
      zh: '24. 右舵车实操肌肉记忆：右拨杆打转向灯、左手挂挡（别大晴天刷雨刮！）',
    },
    chinaRule: {
      en: 'Left stalk = turn signals; Right stalk = windshield wipers; Right hand = gear shifter.',
      zh: '国内左舵车统一“左灯右雨刷”，右手操作排挡杆。',
    },
    sgRule: {
      en: 'On most Japanese/Asian RHD cars in Singapore (Toyota, Honda, Mazda, Nissan), the Indicator Stalk is on the RIGHT and Wipers on the LEFT (ISO European cars like BMW/VW/Tesla keep indicator left). Gear lever & handbrake are operated with your LEFT hand!',
      zh: '新加坡主流日系车（丰田、本田、马自达等，含驾校车与多数租车）遵循右舵 JIS 标准：【右手拨杆是转向灯，左手拨杆是雨刷】（欧系车除外），挂挡与拉手刹全靠左手！刚换证上路前 3 天每次变道默念“右手打灯”！',
    },
    memoryHook: {
      en: 'Outer hand near the window (Right hand in RHD) works the turn indicator on Japanese cars!',
      zh: '记住“靠车窗那只手管转向灯”：左舵靠左窗用左手，右舵日系靠右窗用右手！',
    },
    relatedCategory: 'cn-to-sg-special-traps',
  },
  {
    id: 'cmp-25',
    dangerLevel: 'medium',
    topicTag: { en: 'Sharing the Road', zh: '超越脚踏车1.5米间距' },
    title: {
      en: '25. Overtaking Cyclists (1.5m Clearance) & Mandatory Give-Way Bus Bays',
      zh: '25. 超越骑行者须留【至少 1.5 米】横向间距 & 强制礼让巴士出站',
    },
    chinaRule: {
      en: 'Separated non-motorized bike lanes are common in Chinese cities; no universal 1.5m BTT number.',
      zh: '国内城市多设独立非机动车道，科一未考 1.5 米具体数字。',
    },
    sgRule: {
      en: 'Cyclists ride on the left edge of roadways (and in bus lanes where permitted). When overtaking a cyclist, maintain at least 1.5 METRES of side clearance! Also yield to public buses signalling right at Bus Priority Boxes.',
      zh: '新加坡许多道路无独立非机动车道，公路脚踏车在最左道靠边骑行。BTT 最新常考数字：超越脚踏车时车身侧面必须留出【至少 1.5 米】安全间距；空间不足时应在后方耐心减速跟随，切勿贴身硬挤！',
    },
    memoryHook: {
      en: '1.5m side gap for cyclists — about one full car door width plus buffer!',
      zh: '见脚踏车必想 1.5 米！宁可等对向没车借右道超，绝不贴身擦过！',
    },
    relatedCategory: 'defensive-driving-hazards',
  },
  {
    id: 'cmp-26',
    dangerLevel: 'medium',
    topicTag: { en: 'Heavy Rain & Tunnels', zh: '天桥底下禁停与水滑救车' },
    title: {
      en: '26. Never Stop Under Flyovers in Rain & Aquaplaning Recovery',
      zh: '26. 暴雨严禁停在天桥下躲雨 & 水滑（Aquaplaning）标准救车动作',
    },
    chinaRule: {
      en: 'Stopping on highway underpasses is banned, while hydroplaning questions overlap.',
      zh: '国内同样禁止桥下违停，但新加坡热带强降雨题占比极高。',
    },
    sgRule: {
      en: '1) Motorcyclists have dedicated off-road Rain Shelters; NEVER stop cars or bikes on carriageways/shoulders under flyovers!\n2) If Waterplaning occurs: ease off accelerator gently and hold steering wheel firmly straight — NEVER slam the footbrake!',
      zh: '新加坡午后雷暴必考双连击：① 蓝色雨伞标志是路外“电单车专用避雨亭”，任何车辆严禁停在天桥正下方的车道或路肩躲雨；② 轮胎浮水发生“水滑”时，唯一正确操作是【轻轻松开油门 + 双手稳握方向盘走直线】，严禁急踩刹车或猛打方向！',
    },
    memoryHook: {
      en: 'Aquaplaning = Foot OFF gas, Foot OFF brake, Hands FIRM on wheel!',
      zh: '水滑六字真言：“松油门、不踩刹、稳方向！”',
    },
    relatedCategory: 'defensive-driving-hazards',
    visualId: 'sign-rain-shelter-motorcyclists',
  },
  {
    id: 'cmp-27',
    dangerLevel: 'medium',
    topicTag: { en: 'Tyres & Floodwater', zh: '1.6毫米胎纹与涉水烘刹' },
    title: {
      en: '27. Minimum Tyre Tread (1.6 mm) & Drying Wet Brakes After Floods',
      zh: '27. 轮胎最低花纹深度【1.6 毫米】 & 涉水后轻踩刹车烘干制动片',
    },
    chinaRule: {
      en: 'Car tyre wear indicator is also 1.6mm, rarely tested with exact decimal in quick cram.',
      zh: '国标轿车胎纹磨损极限同为 1.6mm，但平时较少刷到。',
    },
    sgRule: {
      en: 'Minimum legal tread depth is 1.6 mm across the tyre circumference. After driving through deep water, check behind you and apply the footbrake lightly/intermittently at slow speed to dry the brake linings.',
      zh: 'BTT 必背小数：【1.6 mm】最低法定胎纹深度！此外驶过积水路面后刹车鼓/碟沾水制动力骤降，应在低速安全前提下间歇轻踩几次脚刹，用摩擦热量把刹车片烘干。',
    },
    memoryHook: {
      en: '1.6 mm tread keeps water away; gentle brake taps dry wet pads!',
      zh: '胎纹底线 1.6mm；过水之后低速轻点脚刹烤干刹车！',
    },
    relatedCategory: 'defensive-driving-hazards',
    visualId: 'sign-slippery-road',
  },
  {
    id: 'cmp-28',
    dangerLevel: 'medium',
    topicTag: { en: 'Kerb Yellow Lines', zh: '路边黄线体系差异' },
    title: {
      en: '28. Kerbside Yellow Lines — Single / Double / Single Zig-Zag / Double Zig-Zag',
      zh: '28. 路边黄线四兄弟：单黄、双黄、单黄折线、双黄折线（谁连上下客都禁？）',
    },
    chinaRule: {
      en: 'Double yellow lines are usually in the CENTRE of the road dividing opposite flows; solid yellow kerb = no parking/stopping.',
      zh: '国内双黄实线通常画在【马路正中央】分隔对向车流；路缘单黄实线禁停。',
    },
    sgRule: {
      en: 'In SG, centre lines are WHITE (4 pts for crossing double white)! Yellow lines on the KERB regulate waiting/stopping:\n• Single Yellow Line: No waiting/parking Mon–Sat 7am–7pm (Sun/PH free; immediate pick-up/drop-off OK).\n• Double Yellow / Single Yellow Zig-Zag: No waiting/parking 24/7 (immediate pick-up/drop-off OK).\n• Double Yellow Zig-Zag: STRICTLY NO STOPPING 24/7 (not even 1 second to drop off passengers!).',
      zh: '超级高频图形辨析！新加坡马路中央分隔线是【白色】（压双白实线扣 4 分），黄色线画在【路缘】管停车：\n① 单黄直线：周一至六 7am–7pm 禁泊车等待（周日公假可停，可即停即走上下客）；\n② 双黄直线 / 单黄锯齿线：全天候 24/7 禁泊车等待（仅允许即停即走上下客）；\n③ 双黄锯齿线（及斑马线白锯齿线）：全天候【绝对禁止停车】，连停一秒放人下车都违法！',
    },
    memoryHook: {
      en: 'White = Lanes (Centre); Single/Double Yellow = No Waiting (Kerb); Double Yellow Zig-Zag = Zero Stopping Ever!',
      zh: '白线画路中管车道，单双黄管禁泊等待，双黄折线与白折线连停一秒下客都不行！',
    },
    relatedCategory: 'road-markings-bus-lanes',
    visualId: 'marking-single-zig-zag-yellow',
  },
];
