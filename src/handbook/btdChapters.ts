import type { BtdChapter } from './types';

export const BTD_CHAPTERS: BtdChapter[] = [
  {
    chapterNumber: 1,
    id: 'btd-ch-01',
    title: {
      en: 'Chapter 1: Driving Licences & Classification in Singapore',
      zh: '第 1 章：新加坡驾驶执照分级、学车准证与外国驾照转换',
    },
    subtitle: {
      en: 'PDL vs QDL, Class 3 / 3A / 3C limits, L-Plate & Probationary P-Plate rules',
      zh: 'PDL 临时准证、QDL 正式驾照、Class 3/3A 准驾车型边界与 P 牌制度',
    },
    practiceCategory: 'licences-dips-laws',
    examWeightBadge: { en: '~6% of BTT (3 Qs)', zh: '约占考题 6%（约 3 题）' },
    cnTransferNote: {
      en: 'Chinese C1 maps to Class 3 (manual & auto), C2 maps to Class 3A (auto only). Know Class 3 weight/passenger numbers cold!',
      zh: '中国 C1 换 Class 3（手动+自动），C2 换 Class 3A（仅自动挡）。务必背熟 3000kg 空车重与 7 名乘客上限！',
    },
    keyPoints: [
      {
        heading: { en: 'Class 3 vs Class 3A Vehicle Limits', zh: 'Class 3 与 Class 3A 准驾车辆标准' },
        body: {
          en: 'Authorises driving motor cars of unladen weight NOT exceeding 3,000 kg with NOT more than 7 passengers (excluding the driver), plus motor tractors and other motor vehicles (e.g. light goods vans) of unladen weight NOT exceeding 2,500 kg. Class 3A restricts this to clutchless (automatic) transmission vehicles.',
          zh: '允许驾驶空车重量（Unladen weight）不超过 3,000 公斤、除驾驶员外乘客不超过 7 人的轿车；以及空车重不超过 2,500 公斤的轻型货车/牵引车。Class 3A 仅限驾驶无离合器踏板的自动挡车型。',
        },
        examHighlight: {
          en: 'Exam trap: "7 passengers EXCLUDING the driver" (not including!) and unladen weight 3,000 kg for cars vs 2,500 kg for vans.',
          zh: '审题陷阱：是“除司机外不超过 7 名乘客”，轿车空重 <=3,000 kg，轻型货车空重 <=2,500 kg。',
        },
      },
      {
        heading: { en: 'Provisional Driving Licence (PDL) & L-Plates', zh: '临时学车准证（PDL）与 L 牌禁区' },
        body: {
          en: 'Learner drivers must pass BTT and hold a valid PDL before taking practical lessons on public roads accompanied by a licensed instructor, displaying red-on-white "L" plates front and rear. Learner drivers are STRICTLY PROHIBITED from Expressways, parks, and restricted city zones during peak hours.',
          zh: '本地学车学员通过 BTT 后须申领 PDL 临时准证，在持牌教练陪同下前后悬挂白底红字 L 牌练车。学车车辆严禁驶入快速公路（Expressway）！注：持外国有效驾照直接换证者只考 BTT，无需申请 PDL。',
        },
      },
      {
        heading: { en: '1-Year Probationary Period & Triangular Probationary Plate (Includes Converted QDL!)', zh: '新司机及外国换证司机 1 年试用期与三角试用期标志牌规范' },
        body: {
          en: 'Newly qualified SG QDL holders — INCLUDING foreign licence conversion holders — undergo a 1-year probation from the date their Singapore QDL is granted. They must display the official probationary distinguishing mark (a fluorescent orange equilateral triangle on a yellow/yellow-green square plate, colloquially called a "P-plate", with no letter "P") at the top-right portion of the front windscreen AND top-right portion of the rear windscreen as viewed from OUTSIDE the vehicle (= passenger/left side viewed from inside). Failing to display it twice can lead to licence revocation! Note: Probationary drivers ARE allowed on expressways (unlike L-plate learners).',
          zh: '新获批新加坡正式驾照者（含持中国驾照成功换领新加坡 QDL 的司机！）自发证日起均有 1 年试用期，必须在【前挡风玻璃右上角及后挡风玻璃右上角（从车外向车看；前窗即副驾/左侧）】粘贴法定试用期标志牌（黄/黄绿方底上的荧光橙色三角形，俗称三角 P 牌，牌面无字母 P）。试用期内两次因未贴牌被罚即可被吊销驾照！注意：试用期司机允许上快速公路，L 牌学车严禁上快速公路。',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'BTT Exam Format', zh: 'BTT 考试规格' }, value: '50 Qs / 50 mins / 45 pass (90%)' },
      { label: { en: 'Class 3/3A Car Unladen Weight', zh: '3/3A 轿车空车重上限' }, value: '<= 3,000 kg' },
      { label: { en: 'Class 3/3A Max Passengers', zh: '除司机外最多乘客' }, value: '<= 7 passengers' },
      { label: { en: 'Probation Period', zh: '新司机试用期' }, value: '12 months (1 year)' },
    ],
  },
  {
    chapterNumber: 2,
    id: 'btd-ch-02',
    title: {
      en: 'Chapter 2: Driver Improvement Points System (DIPS) & Penalties',
      zh: '第 2 章：违例记分制度（DIPS）、吊销与停牌规则',
    },
    subtitle: {
      en: '13-point probationary revocation, 24-point suspension, School/Silver Zone +2 bonus penalty',
      zh: '试用期 13 分吊销、正式驾照 24 分停牌、学校区/乐龄区违章加罚 2 分',
    },
    practiceCategory: 'licences-dips-laws',
    examWeightBadge: { en: '~6% of BTT (3 Qs)', zh: '约占考题 6%（约 3 题）' },
    cnTransferNote: {
      en: 'Forget China’s annual 12-point reset! Singapore uses a rolling 24-month window (24 pts) for full licences and 13 pts in 1 year for P-plates.',
      zh: '彻底忘掉国内“每年清零 12 分”！新加坡正式驾照看连续 24 个月满 24 分停牌，新手试用期一年满 13 分直接吊销作废！',
    },
    keyPoints: [
      {
        heading: { en: 'Probationary vs Non-Probationary Thresholds', zh: '试用期吊销 vs 正式驾照停牌红线' },
        body: {
          en: '• Probationary Driver: Accumulating 13 or more demerit points ("more than 12 points") within the 1-year probation revokes the licence completely (must wait 1 year and retake all tests).\n• Full Licence Holder (No prior suspension): Accumulating 24 or more demerit points within 24 months triggers a 12-week first suspension. If already suspended before, accumulating 12 or more points within 12 months triggers a longer subsequent suspension (24 weeks, 1 year, etc.).',
          zh: '• 试用期新手：1 年内累计满 13 分（即超过 12 分）直接吊销作废（Revoked）；\n• 无停牌记录正式司机：24 个月内累计满 24 分首次停牌（Suspended）12 周；\n• 曾被停牌过的司机：此后门槛收紧为 12 个月内满 12 分即再次停牌（第 2 次停牌 24 周）！',
        },
        examHighlight: {
          en: 'Subsequent suspension threshold drops from 24 pts / 24 mths down to 12 pts / 12 mths!',
          zh: '进阶高频考点：曾被停牌过的司机，再次停牌触发线减半为“12 个月内满 12 分”！',
        },
      },
      {
        heading: { en: 'High-Yield Scheduled Offence Points', zh: 'BTT 必背常见违章扣分值' },
        body: {
          en: '• Reckless/dangerous driving: 24 pts + Court prosecution\n• Beating a red light: 12 pts (+ $400)\n• Holding & using a mobile phone while driving: 12 pts (+ $400)\n• Exceeding speed limit by >40–50 km/h: 12 pts (>50–60: 18 pts; >60: 24 pts)\n• Failing to give way to pedestrians at crossings: 6 pts\n• Failing to wear seatbelt / child <1.35m unrestrained: 3 pts',
          zh: '• 危险/鲁莽驾驶：24 分 + 控上法庭\n• 闯红灯：12 分\n• 行车途中手持使用手机：12 分\n• 不礼让行人过斑马线：6 分\n• 未系安全带或身高 <1.35m 儿童未用安全座椅：3 分\n• 在学校区（School Zone）或乐龄区（Silver Zone）发生特定违章：额外多加 2 分！',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Probationary Revocation', zh: '试用期吊销分数' }, value: '>= 13 pts in 12 months' },
      { label: { en: '1st Suspension (Full QDL)', zh: '正式驾照首次停牌' }, value: '>= 24 pts in 24 months (12 wks)' },
      { label: { en: 'Repeat Offender Suspension', zh: '有停牌史再次停牌' }, value: '>= 12 pts in 12 months (24 wks)' },
      { label: { en: 'Red Light / Mobile Phone', zh: '闯红灯 / 开车玩手机' }, value: '12 pts each' },
    ],
  },
  {
    chapterNumber: 3,
    id: 'btd-ch-03',
    title: {
      en: 'Chapter 3: Driver Fitness, Alcohol, Seatbelts & Vehicle Readiness',
      zh: '第 3 章：安全驾驶身心状态、酒驾法规、安全带与车辆检查',
    },
    subtitle: {
      en: 'Alcohol limits, medication drowsiness, <1.35m child restraints, 1.6mm tyres & 7pm–7am lights',
      zh: '呼气/血液酒精上限、感冒药嗜睡、1.35m 儿童座椅、1.6mm 胎纹与晚七早七车灯',
    },
    practiceCategory: 'licences-dips-laws',
    examWeightBadge: { en: '~8% of BTT (4 Qs)', zh: '约占考题 8%（约 4 题）' },
    cnTransferNote: {
      en: 'Memorise 35μg breath, 80mg blood, 1.35m child height, 1.6mm tyre tread, and 7:00 PM–7:00 AM headlights!',
      zh: '本章全是纯送分硬数字：35μg 呼气、80mg 血液、1.35m 身高、1.6mm 胎纹、7pm–7am 大灯！',
    },
    keyPoints: [
      {
        heading: { en: 'Alcohol, Medication & Fatigue', zh: '饮酒驾驶、药物反应与疲劳驾驶' },
        body: {
          en: 'Legal limit is 35 μg alcohol per 100 ml breath OR 80 mg per 100 ml blood. Alcohol slows reaction time, narrows peripheral vision (tunnel vision), and creates false overconfidence. Coffee or cold showers DO NOT speed up sobering! Do not drive after taking antihistamines/flu medicine causing drowsiness.',
          zh: '酒精会导致反应迟钝、视野变窄（管状视野）及盲目自信；喝浓茶、咖啡或冲冷水澡绝不能加速醒酒！即使未达 35μg/80mg 法定线，若已影响正常控车依然可被定罪。服用含嗜睡成分感冒药后严禁开车。',
        },
      },
      {
        heading: { en: 'Seatbelts & Child Restraints (< 1.35m)', zh: '前后排安全带与 1.35 米儿童安全座椅规定' },
        body: {
          en: 'Both front AND rear passengers must wear seatbelts. Any passenger below 1.35 metres in height must use an approved child restraint or booster cushion (applies to private cars and PHVs like Grab; street-hail taxis are exempted from carrying boosters, though children <1.35m must ride in the back seat).',
          zh: '前排与后排乘客均须全程系好安全带。任何身高不足 1.35 米的乘客必须使用合规安全座椅或增高垫（私家车及网约车均强制执行）。孕妇同样必须系安全带（腰带置于腹部隆起下方髋骨处，切勿免系）！',
        },
      },
      {
        heading: { en: 'Pre-Drive Checks, Tyres (1.6mm) & Headlights (7pm–7am)', zh: '日常出车检查、轮胎与车灯铁律' },
        body: {
          en: 'Adjust seat, steering, head restraint (top aligned with top of ears/head to prevent whiplash), and mirrors BEFORE moving off. Minimum tyre tread depth is 1.6 mm. Dipped headlights must be lit from 7:00 PM to 7:00 AM.',
          zh: '起步前调好座椅、头枕（中心对准后脑/耳顶高度以防追尾颈椎挥鞭伤）及后视镜。轮胎花纹深度不得低于 1.6 毫米；每晚 7:00 至早 7:00 行驶必须开启近光大灯。',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Breath Alcohol Limit', zh: '呼气酒精上限' }, value: '35 μg / 100 ml breath' },
      { label: { en: 'Blood Alcohol Limit', zh: '血液酒精上限' }, value: '80 mg / 100 ml blood' },
      { label: { en: 'Child Booster Threshold', zh: '儿童座椅身高线' }, value: 'Below 1.35 m' },
      { label: { en: 'Min Tyre Tread & Lights', zh: '胎纹底线与开灯时段' }, value: '1.6 mm | 7:00 PM – 7:00 AM' },
    ],
  },
  {
    chapterNumber: 4,
    id: 'btd-ch-04',
    title: {
      en: 'Chapter 4: Mandatory & Prohibitory Road Signs',
      zh: '第 4 章：指令性标志（蓝圆）与禁止性标志（红圈）',
    },
    subtitle: {
      en: 'STOP octagon, GIVE WAY inverted triangle, blue mandatory arrows, No Waiting vs No Stopping',
      zh: '八角停牌、倒三角让路牌、蓝底强制方向牌、禁止泊车 vs 绝对禁止停车',
    },
    practiceCategory: 'road-signs-mandatory-prohibitory',
    examWeightBadge: { en: '~12% of BTT (6 Qs)', zh: '约占考题 12%（约 6 题）' },
    cnTransferNote: {
      en: 'Distinguish single diagonal slash ("No Waiting / No Parking") from double cross X ("No Stopping at all")!',
      zh: '区分蓝圈红单斜杠（禁止泊车等待 No Waiting）与蓝圈红交叉 X（绝对禁止停车 No Stopping，即停即走也不行）！',
    },
    keyPoints: [
      {
        heading: { en: 'STOP vs GIVE WAY Signs', zh: 'STOP 停车标志 vs GIVE WAY 让路标志' },
        body: {
          en: '• Red Octagon STOP Sign: You MUST come to a COMPLETE HALT behind the solid white stop line — even if the main road looks completely empty!\n• Inverted Red-Border Triangle GIVE WAY Sign: Slow down behind the double broken white line, check traffic on the main road, and stop if necessary to yield.',
          zh: '• 八角形红底 STOP 牌：无论主路有没有车，车轮必须在白色实线停止线后【完全停死（Complete Stop）】观察后才能起步！\n• 倒三角形红边 GIVE WAY 让路牌：配合双排白色虚线，须减速观察，主路有车时停车让行，主路完全无车可低速汇入。',
        },
        examHighlight: {
          en: 'Unique shapes (Octagon & Inverted Triangle) allow drivers to recognise STOP and GIVE WAY even from behind!',
          zh: '为什么只有这两个牌形状特殊？为了让你哪怕从背面看到对向路口的牌形，也立刻知道对方是否有让行义务！',
        },
      },
      {
        heading: { en: 'Blue Mandatory Circles vs Red Prohibitory Circles', zh: '蓝底指令圆牌 vs 红边禁止圆牌' },
        body: {
          en: 'Blue circles command what you MUST do: Keep Left (arrow pointing down-left!), Turn Left Ahead vs Turn Left Immediately, Ahead Only, Split Way (pass on either side). Red-bordered white circles forbid actions: No Entry (solid red circle with horizontal white bar), No U-Turn, No Horn, Speed/Height/Width/Weight limits.',
          zh: '蓝底白图圆牌表示“必须按指示走”（注意 Keep Left 斜左下箭头代表从障碍物左侧绕行）；红圈白底表示“严禁做某事”；红底白横杠（No Entry）代表严禁一切车辆驶入（常设于单行道出口）。',
        },
      },
      {
        heading: { en: 'No Waiting (1 Slash) vs No Stopping (Red Cross X)', zh: '禁止等待泊车（单斜杠）vs 绝对禁止停车（红叉 X）' },
        body: {
          en: '• Blue circle with red border & SINGLE diagonal bar = No Waiting (no parking, though immediate pick-up/set-down of passengers may be allowed).\n• Blue circle with red border & DOUBLE cross (X) = No Stopping (clearway — zero stopping even for 1 second except breakdown/police order).',
          zh: '• 蓝底红圈【单斜杠】：禁止泊车等待（No Waiting）；\n• 蓝底红圈【双斜杠交叉 X】：绝对禁止停车（No Stopping，上下客也不准停）！',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'STOP Sign Action', zh: 'STOP 标志动作' }, value: '100% Complete Stop behind line' },
      { label: { en: 'No Waiting vs No Stopping', zh: '单斜杠 vs 红叉 X' }, value: '1 Slash = No Wait | X = No Stop' },
    ],
  },
  {
    chapterNumber: 5,
    id: 'btd-ch-05',
    title: {
      en: 'Chapter 5: Warning, Information, Zone & Expressway Signs',
      zh: '第 5 章：警告标志（红三角）、信息指示牌与特殊街区标志',
    },
    subtitle: {
      en: 'Red warning triangles, Road Narrows, Steep Descent, Expressway start/end, ERP, Silver & School Zones',
      zh: '红边正三角警告牌、道路变窄、陡坡换低挡、快速公路起止牌、ERP 与乐龄/学校区',
    },
    practiceCategory: 'road-signs-warning-info',
    examWeightBadge: { en: '~10% of BTT (5 Qs)', zh: '约占考题 10%（约 5 题）' },
    cnTransferNote: {
      en: 'Chinese warning signs are yellow triangles with black borders; Singapore warning signs are WHITE triangles with RED borders!',
      zh: '国内警告标志是“黄底黑边三角”，新加坡遵循欧洲维也纳公约采用“白底红边正三角形”（施工临时牌用橙黄底）！',
    },
    keyPoints: [
      {
        heading: { en: 'Key Red-Border Warning Triangles', zh: '高频红边三角警告标志应对措施' },
        body: {
          en: '• Roundabout Ahead: Three arrows rotating CLOCKWISE — slow down and prepare to yield right.\n• Road Narrows (Left / Right / Both sides): Check mirrors & blind spot early; do NOT accelerate to beat vehicles beside you!\n• Steep Descent: Engage a LOWER GEAR before going downhill so engine braking controls speed.\n• Two-Way Traffic Ahead (up & down arrows): One-way road is ending — keep strictly to your LEFT lane!',
          zh: '• 前方交通圈：三个顺时针旋转箭头；\n• 道路变窄（左侧缩窄/右侧缩窄/两侧缩窄）：提前减速礼让并道，切忌踩油门抢道；\n• 陡下坡（Steep Descent）：入坡前挂入低速挡利用引擎制动；\n• 双向交通警告（上下反向双箭头）：提醒前方由单行道变为双向道，务必靠左行驶！',
        },
      },
      {
        heading: { en: 'Expressway, ERP, School Zone & Silver Zone Signs', zh: '快速公路、ERP 闸门、学校区与乐龄安全区' },
        body: {
          en: 'Expressway Start sign enforces expressway rules immediately (no learners, cyclists, pedestrians, or stopping on shoulders); Expressway End sign warns to check your speedometer and adjust down to 50 km/h urban speed! School Zone & Silver Zone signs mandate 40 km/h vigilance and carry +2 extra demerit points for violations.',
          zh: '看到“快速公路终点（Expressway End）”斜杠标志后，容易因高速视觉惯性低估车速，应主动看速度表降至普通道路限速（50 km/h）。学校区与乐龄安全区（Silver Zone）限速 40 km/h，违章加罚 2 分。',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'School / Silver Zone Speed', zh: '学校区/乐龄区限速' }, value: '40 km/h (+2 extra DIPS pts)' },
      { label: { en: 'Steep Descent Action', zh: '陡下坡标准动作' }, value: 'Shift to Low Gear BEFORE slope' },
    ],
  },
  {
    chapterNumber: 6,
    id: 'btd-ch-06',
    title: {
      en: 'Chapter 6: Road Markings, Yellow Boxes & Bus Lanes',
      zh: '第 6 章：路面标线、黄格路口、锯齿线与巴士专用道',
    },
    subtitle: {
      en: 'Centre white lines, kerb yellow lines, Yellow Box exception, Normal vs Full-Day Bus Lanes',
      zh: '中央白线长短含义、路缘黄线、黄格右转特例、普通与全天巴士道时段',
    },
    practiceCategory: 'road-markings-bus-lanes',
    examWeightBadge: { en: '~12% of BTT (6 Qs)', zh: '约占考题 12%（约 6 题）' },
    cnTransferNote: {
      en: 'Master the Saturday Full-Day Bus Lane (7:30am–11:00pm) and the Yellow Box right-turn waiting exception!',
      zh: '本章是高分分水岭：拿下“周六全天巴士道照常罚”与“黄格右转合法待转特例”，直接稳拿 5–6 分！',
    },
    keyPoints: [
      {
        heading: { en: 'Broken vs Continuous White Centre Lines', zh: '白色中心虚线变长变密 vs 双白实线' },
        body: {
          en: '• Short broken white lines with wide gaps = normal lane divider.\n• Longer white strokes with narrower gaps = hazard/junction/bend approaching ahead — stay in lane and avoid overtaking!\n• Double continuous white lines = STRICTLY NO crossing, straddling, overtaking, or U-turning, AND NO parking on either side of the road!',
          zh: '• 细节考点：当道路中间的白色虚线【线条变长、间距变短】时，代表前方即将接近路口、弯道或危险路段，切勿贸然超车！\n• 中央双白实线：严禁压线超车或掉头，且道路两侧均禁止泊车！',
        },
        examHighlight: {
          en: 'Hidden rule: Parking is ALSO prohibited along any road divided by double continuous white lines!',
          zh: '冷门必考题：画有中央双白实线的路段，不仅禁超车，马路两边也一律禁止停车（因为别人绕过你的车就会被迫压双白实线）！',
        },
      },
      {
        heading: { en: 'Normal Bus Lane vs Full-Day Bus Lane & Dashed Breaks', zh: '两类巴士专用道时段与虚线借道左转规则' },
        body: {
          en: '• Normal Bus Lane (Solid Yellow): Mon–Fri 7:30–9:30 AM & 5:00–8:00 PM (excl. Sat/Sun/PH).\n• Full-Day Bus Lane (Yellow + Red): Mon–Sat 7:30 AM – 11:00 PM (excl. Sun/PH).\n• Private cars MAY filter into a bus lane ONLY where the yellow line becomes a BROKEN/DASHED line just before a junction in order to turn left into a side road!',
          zh: '• 普通巴士道（黄实线）：周一至周五 7:30–9:30am & 5:00–8:00pm。\n• 全天巴士道（黄+红线）：周一至周六 7:30am–11:00pm。\n• 借道左转唯一合法口子：仅当接近路口准备左转进入支路、且黄色实线变为【黄色虚线（Broken line）】处，私家车才可切入左转！',
        },
      },
      {
        heading: { en: 'Yellow Box Junction & White Zig-Zag Crossing Zones', zh: '黄格路口右转例外 & 斑马线白色锯齿线' },
        body: {
          en: 'Do not enter a Yellow Box unless your exit is clear — EXCEPT when turning right with a clear exit road and waiting only for oncoming traffic or other vehicles turning right. On White Zig-Zag lines at crossings: strictly NO overtaking and NO stopping/parking.',
          zh: '黄格路口仅限右转出口畅通、等待对向车流时可在格内停候；斑马线前后白折线区内严禁超车与临停。',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Normal Bus Lane (Yellow)', zh: '普通黄线巴士道' }, value: 'Mon–Fri 7:30–9:30am, 5–8pm' },
      { label: { en: 'Full-Day Bus Lane (Yellow+Red)', zh: '黄红双线全天巴士道' }, value: 'Mon–Sat 7:30am–11:00pm' },
      { label: { en: 'Single Yellow Kerb Line', zh: '路边单黄实线禁停' }, value: 'Mon–Sat 7:00am–7:00pm' },
    ],
  },
  {
    chapterNumber: 7,
    id: 'btd-ch-07',
    title: {
      en: 'Chapter 7: Traffic Signals, Crossings, Police & Driver Hand Signals',
      zh: '第 7 章：交通信号灯、过街设施、交警指挥手势与右舵司机手势',
    },
    subtitle: {
      en: 'Red->Green->Amber->Red cycle, Pelican vs Zebra crossings, 50m pedestrian rule, Police & RHD gestures',
      zh: '红绿灯顺序、鹈鹕灯与斑马线、行人50米规则、交警手势最优先原则与司机右手势',
    },
    practiceCategory: 'signals-police-driver',
    examWeightBadge: { en: '~8% of BTT (4 Qs)', zh: '约占考题 8%（约 4 题）' },
    cnTransferNote: {
      en: 'Traffic Police signals override ALL traffic lights and road signs! Memorise who stops when police raise front palm vs sideways arm.',
      zh: '交警现场手势优先级高于一切红绿灯和标志！背清交警手掌朝谁谁就停，以及右舵司机右手上下摆是减速停车！',
    },
    keyPoints: [
      {
        heading: { en: 'Traffic Light Order & Green Arrows', zh: '信号灯变换顺序与箭头灯规则' },
        body: {
          en: 'Cycle is strictly RED -> GREEN -> AMBER -> RED. Steady Amber = STOP behind stop line unless already so close that stopping suddenly would cause an accident. A green directional arrow permits proceeding in that arrow’s direction even if the main light is red; when a green right-turn arrow extinguishes back to solid green, you must yield to oncoming traffic.',
          zh: '顺序永远是【红 → 绿 → 黄 → 红】。黄灯常亮代表停车（除非已紧贴停止线急刹会致险）。当绿色右转箭头熄灭、仅剩圆形绿灯常亮时，右转不再享有受保护专属路权，必须让对向直行车先行。',
        },
      },
      {
        heading: { en: 'Traffic Police Hand Signals vs RHD Driver Hand Signals', zh: '新加坡交警指挥手势 vs 右舵驾驶员手势' },
        body: {
          en: '• Police Officer:\n  - Right arm raised vertically, palm facing front = Traffic approaching from FRONT must STOP.\n  - Left arm extended horizontally, palm facing behind = Traffic approaching from BEHIND must STOP.\n  - Both arms (right up + left horizontal) = Traffic from BOTH front and behind must STOP.\n  - Beckoning sweep across chest = Beckoning traffic from right/left/front to proceed.\n• RHD Driver (Right arm out of right window):\n  - Straight out = Turning right; Palm down moving up & down = Slowing/Stopping; Extended below shoulder level & waved backward and forward = Ready to be overtaken.',
          zh: '• 交警手势（看手掌心朝向阻挡哪方车流）：\n  - 右臂高举掌心向前 = 正前方来车停车；\n  - 左臂平伸掌心向后 = 身后方来车停车；\n  - 右臂高举 + 左臂平伸同时做出 = 前后方来车同时停车！\n• 右舵驾驶员右手手势：平伸 = 右转；掌心向下上下摆动 = 减速/停车；低于肩部伸出并由后向前来回挥动 = 让后车超越。',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Pedestrian Crossing Rule', zh: '行人强制走天桥/斑马线距离' }, value: 'Within 50 m' },
      { label: { en: 'Signal Hierarchy', zh: '通行指令最高优先级' }, value: 'Traffic Police > Lights > Signs > Rules' },
    ],
  },
  {
    chapterNumber: 8,
    id: 'btd-ch-08',
    title: {
      en: 'Chapter 8: Keep Left Rule, Lane Discipline, Overtaking & Reversing',
      zh: '第 8 章：靠左行驶原则、车道纪律、超车禁忌与倒车安全',
    },
    subtitle: {
      en: 'Keep Left, Road Hogging, MSB routine, when left-passing is legal, never reverse into main road',
      zh: '靠左通行、禁霸占右一超车道、MSB 镜灯死角流程、禁止超车地带与倒车铁律',
    },
    practiceCategory: 'keep-left-overtaking-lanes',
    examWeightBadge: { en: '~10% of BTT (5 Qs)', zh: '约占考题 10%（约 5 题）' },
    cnTransferNote: {
      en: 'In SG you overtake on the RIGHT! Also remember: NEVER reverse from a side road out into a busy main road!',
      zh: '新加坡一律右侧超车！必考倒车铁律：只允许从主路倒进小支路，绝对严禁从小支路倒车退入车流繁忙的大主路！',
    },
    keyPoints: [
      {
        heading: { en: 'MSB Routine (Mirrors -> Signal -> Blind Spot) & Overtaking', zh: 'MSB 变道三步曲与右侧超车规范' },
        body: {
          en: 'Before moving off, changing lanes, turning, or overtaking: check Mirrors -> give clear Signal for at least 3 seconds -> turn head to check shoulder Blind Spot -> manoeuvre smoothly. Always overtake on the RIGHT! Exceptions allowing passing on the left: (1) driver ahead signals a right turn; (2) slow-moving traffic queues where left lane moves faster; (3) one-way streets.',
          zh: '任何变道超车必做 MSB 流程：看后视镜 → 提前打转向灯（至少提前约 3 秒）→ 转头看肩后死角 → 平稳变道。正常必须从右侧超车；仅当前车打灯待右转、单行道或拥堵缓行队列左侧更快时才可从左侧超越。被别人超车时切勿加速抢行，应保持靠左必要时略松油门配合！',
        },
      },
      {
        heading: { en: 'Where Overtaking & Reversing Are Strictly Forbidden', zh: '严禁超车的六大险地与倒车规范' },
        body: {
          en: 'NEVER overtake at bends, brows of hills, road humps, pedestrian crossings / white zig-zag zones, junctions, narrow bridges, or where double white lines exist. NEVER reverse for an unnecessarily long distance, NEVER reverse on an expressway, and NEVER reverse from a minor side road into a major road!',
          zh: '弯道、坡顶（Brow of a hill）、路隆（Road hump）、斑马线及白锯齿线、交叉路口、窄桥、双白实线处严禁超车！倒车铁律：绝对禁止从小支路倒车退进主干道（应开进小路调头后再正向驶出主路）！',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Fast / Overtaking Lane', zh: '快速超车道位置' }, value: 'Extreme Right Lane (Lane 1)' },
      { label: { en: 'Reversing Rule', zh: '支路与主路倒车方向' }, value: 'NEVER reverse side road -> main road' },
    ],
  },
  {
    chapterNumber: 9,
    id: 'btd-ch-09',
    title: {
      en: 'Chapter 9: Junctions, Right-of-Way, Slip Roads & Roundabouts',
      zh: '第 9 章：交叉路口优先权、支路过滤道与顺时针交通圈',
    },
    subtitle: {
      en: 'T-junctions, uncontrolled crossroads (yield right), opposing right turns, clockwise roundabouts',
      zh: 'T字路口支让主、无控十字让右、右转跨线让直行、交通圈车道选择与顺时针让右',
    },
    practiceCategory: 'junctions-right-of-way-roundabouts',
    examWeightBadge: { en: '~12% of BTT (6 Qs)', zh: '约占考题 12%（约 6 题）' },
    cnTransferNote: {
      en: 'Highest concentration of RHT-to-LHT muscle-memory traps! Drill these scenarios in our Left-Hand Traffic Simulator Lab!',
      zh: '中国驾照换证高频易错重灾区！建议看完本章立即前往“左行路口交互实验室”亲手推演全部 8 大场景！',
    },
    keyPoints: [
      {
        heading: { en: 'Four Core Junction Priority Laws', zh: '路口四大优先通行权铁律' },
        body: {
          en: '1) Uncontrolled Crossroads: Give way to vehicles approaching from your RIGHT.\n2) T-Junction: Vehicles emerging from the terminating minor road MUST give way to ALL traffic (both left and right) on the through main road.\n3) Turning Right: Must give way to oncoming vehicles going straight OR turning left.\n4) Main road vehicle turning into minor road: Still yield to pedestrians already crossing the mouth of that side road!',
          zh: '① 无标志同等十字路口：让【右侧】来车先行；\n② T 字路口：尽头小支路车辆必须让主干道左右两侧所有车辆先行；\n③ 右转车辆：必须让对向直行车及对向左转车先行；\n④ 拐入支路时：必须让正在横过该支路路口的【行人】先行！',
        },
      },
      {
        heading: { en: 'Roundabout Lane Positioning & Signalling', zh: '顺时针交通圈选道与转向灯口诀' },
        body: {
          en: 'Approach a 2-lane roundabout correctly:\n• Turning Left (1st exit, 9 o’clock): Approach in LEFT lane, signal left on approach, stay left.\n• Going Straight (12 o’clock): Approach in LEFT (or designated) lane, NO signal on entry, signal LEFT just after passing the exit before yours!\n• Turning Right (3 o’clock) or U-turn (6 o’clock): Approach in RIGHT lane, signal RIGHT on approach, keep to inner lane clockwise, then signal LEFT before exiting!',
          zh: '双车道交通圈标准考法：\n• 左转（第1出口）：走左道，进圈打左灯，贴外圈左出；\n• 直行（12点方向出口）：进圈不打转向灯，绕过前一个出口后打【左灯】出圈；\n• 右转（3点方向）或掉头：走右道，进圈打【右灯】贴内圈顺时针绕行，临近目标出口前打【左灯】观察左外圈死角驶出！所有车辆入圈前一律让右侧圈内来车先行！',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Roundabout Circulation', zh: '交通圈绕行方向' }, value: 'CLOCKWISE + Yield RIGHT' },
      { label: { en: 'Roundabout Exit Signal', zh: '驶出交通圈打什么灯' }, value: 'ALWAYS Signal LEFT before exit' },
    ],
  },
  {
    chapterNumber: 10,
    id: 'btd-ch-10',
    title: {
      en: 'Chapter 10: Speed Limits, Following Distance & Stopping Physics',
      zh: '第 10 章：法定限速、两秒/四秒跟车法则与停车物理距离',
    },
    subtitle: {
      en: 'Reaction + Braking = Stopping distance, 2s/4s rule, 1 car length per 16 km/h, parking 3m/6m/9m bans',
      zh: '反应距离 + 制动距离、干地 2 秒雨天 4 秒、每 16 km/h 一车身、3/6/9 米禁停距离',
    },
    practiceCategory: 'defensive-driving-hazards',
    examWeightBadge: { en: '~8% of BTT (4 Qs)', zh: '约占考题 8%（约 4 题）' },
    cnTransferNote: {
      en: 'Know why doubling speed quadruples braking distance, and memorise 3m hydrant / 6m junction / 9m bus stop!',
      zh: '记住制动距离与车速平方成正比（车速翻倍刹车距离变 4 倍；雨天湿滑刹车距离翻 2 倍），以及 3-6-9 米禁停表！',
    },
    keyPoints: [
      {
        heading: { en: 'Reaction Distance + Braking Distance = Stopping Distance', zh: '总停车距离的构成与倍增因素' },
        body: {
          en: '• Reaction Distance depends on driver alertness & speed.\n• Braking Distance depends on speed squared, road wetness (doubles on wet roads!), downward gradient, tyre tread (<1.6mm worsens grip), and vehicle load.\n• Maintain 2-Second gap on dry roads, 4-Second gap on wet roads, or 1 car length per 16 km/h.',
          zh: '总停车距离 = 反应距离（受疲劳/酒精/分心影响）+ 制动距离（受车速、湿滑路面、下坡、胎纹磨损、重载影响）。湿滑路面制动距离约为干燥路面的 2 倍，因此跟车时距从 2 秒翻倍至 4 秒！',
        },
      },
      {
        heading: { en: 'Prohibited Parking Distances & Slope Parking', zh: '禁停米数红线与上下坡泊车防溜车细节' },
        body: {
          en: 'Never park within 3m of a fire hydrant, 6m of a junction, or 9m of a bus stop; nor opposite another parked car on a narrow road, on bends/brows/bridges, or along double white lines. When parking on a downhill slope beside a left kerb, turn front wheels LEFT towards the kerb and engage 1st/Reverse gear + handbrake!',
          zh: '消防栓 3 米、路口 6 米、巴士站 9 米内严禁泊车。高阶必考题：在路边（左侧有路缘石）下坡停车时，应将前轮向左打向路缘（万一溜车前轮顶住路缘石止停），拉紧手刹；手动挡下坡挂倒挡（上坡挂 1 挡），自动挡挂 P 挡！',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Following Time Gap', zh: '干/湿路面安全时距' }, value: '2 sec (Dry) | 4 sec (Wet)' },
      { label: { en: 'Car-Length Formula', zh: '车身长度估算公式' }, value: '1 car length per 16 km/h' },
      { label: { en: 'No-Parking Distances', zh: '禁停米数三连' }, value: '3m Hydrant | 6m Junction | 9m Bus Stop' },
    ],
  },
  {
    chapterNumber: 11,
    id: 'btd-ch-11',
    title: {
      en: 'Chapter 11: Expressways, Tunnels, Night Driving & Adverse Weather',
      zh: '第 11 章：快速公路、隧道行车、夜间防眩目与暴雨救车',
    },
    subtitle: {
      en: 'Acceleration/deceleration lanes, tunnel rules, oncoming high-beam dazzle, aquaplaning & skids',
      zh: '加减速车道并线、隧道铁律、夜间被远光晃眼看左路缘、水滑与爆胎应急',
    },
    practiceCategory: 'expressways-tunnels-speed',
    examWeightBadge: { en: '~10% of BTT (5 Qs)', zh: '约占考题 10%（约 5 题）' },
    cnTransferNote: {
      en: 'If dazzled by oncoming high beam at night, look towards the LEFT kerb (NOT right!), slow down, and never retaliate with high beam!',
      zh: '夜间被对向远光灯晃眼时，视线移向【左侧路缘（Left edge/kerb）】（国内是看右侧路肩，新加坡左行必须看左侧路缘！），绝不可开远光对射报复！',
    },
    keyPoints: [
      {
        heading: { en: 'Expressway & Road Tunnel Discipline', zh: '快速公路与地下隧道（如 KPE/MCE/CTE）规则' },
        body: {
          en: 'Prohibited on expressways: Learner drivers (L-plate), bicycles, pedestrians, handcarts, tractors/mobile cranes, three-wheelers, and very low-capacity bikes (<100cc/mopeds). Inside tunnels: switch ON dipped headlights (NOT high beam!), wear sunglasses OFF, NEVER cross double white lines to change lanes, NEVER stop/reverse, and follow overhead lane control signals (green arrow = open, red X = closed).',
          zh: '进入隧道前必须摘下墨镜、开启【近光前照灯】；隧道内多为双白实线禁止随意变道超车，严禁停车或掉头；抬头看车道灯：绿色向下箭头为正常开放，红色交叉 X 表示该车道关闭须尽快安全驶离。',
        },
      },
      {
        heading: { en: 'Night Glare, Aquaplaning, Skidding & Blowouts', zh: '夜间眩目、雨天水滑、侧滑与爆胎救车' },
        body: {
          en: '• Dazzled by oncoming headlights: Slow down and glance towards the LEFT kerb edge until vision recovers; if dazzled via rear-view mirror by car behind, flip mirror to anti-dazzle night mode.\n• Waterplaning: Ease off accelerator gently, hold wheel straight, NO sudden braking!\n• Tyre Blowout: Hold steering tightly with both hands, ease off gas gradually, brake gently only once speed is low and controlled.',
          zh: '• 对向远光晃眼：减速并看向【左侧路缘】；后车远光刺眼：拨动车内后视镜防眩目拨片；\n• 雨天水滑：轻松油门、稳住直线方向、禁急刹；\n• 爆胎：紧握方向盘走直线、缓松油门自然降速，车速稳住后再轻踩脚刹靠边。',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Default Expressway Limit', zh: '快速公路默认最高限速' }, value: '90 km/h (Tunnels 70–80 km/h)' },
      { label: { en: 'Night Glare Gaze Direction', zh: '对向远光眩目看哪边' }, value: 'Look to LEFT road edge/kerb' },
    ],
  },
  {
    chapterNumber: 12,
    id: 'btd-ch-12',
    title: {
      en: 'Chapter 12: Vulnerable Road Users, Emergencies & Breakdowns',
      zh: '第 12 章：弱势道路群体保护、特种车辆礼让与故障交通事故处置',
    },
    subtitle: {
      en: '1.5m cyclist clearance, motorcyclist blind spots, long vehicles, ambulances, >=20m breakdown triangle',
      zh: '脚踏车1.5米安全距、电单车盲区、长车转弯外摆、救护车避让与20米三角警示牌',
    },
    practiceCategory: 'defensive-driving-hazards',
    examWeightBadge: { en: '~8% of BTT (4 Qs)', zh: '约占考题 8%（约 4 题）' },
    cnTransferNote: {
      en: 'Check left blind spot before opening right/left car doors ("Dutch Reach"), leave 1.5m passing cyclists, and place triangle >=20m behind!',
      zh: '开门前务必看后方电单车与脚踏车，超越骑行者留足 1.5 米，抛锚放三角牌至少 20 米！',
    },
    keyPoints: [
      {
        heading: { en: 'Cyclists (1.5m), Motorcyclists, Heavy Vehicles & Pedestrians', zh: '脚踏车、电单车、重型加长车与老幼残障行人' },
        body: {
          en: '• Leave at least 1.5 metres lateral gap when passing cyclists.\n• Watch out for motorcyclists filtering in blind spots, especially in wet weather or junctions.\n• Never squeeze on the left or right alongside a long bus/trailer turning (wide swing!).\n• Give extra patience to children near ice-cream vans/school buses, elderly in Silver Zones, and visually impaired pedestrians with white canes.',
          zh: '• 超越脚踏车横向间距至少 1.5 米；\n• 时刻提防死角内穿行的电单车（摩托车）；\n• 大巴或重型拖车左转前常先向右借道外摆，绝不可钻入其内侧夹缝；\n• 听见救护车、消防车或警车警笛闪烁时，打灯安全靠边减速或停车让出通道（但切勿盲目闯红灯冲入危险路口撞车）！',
        },
      },
      {
        heading: { en: 'Expressway Breakdown & Traffic Accident SOP', zh: '快速公路抛锚处置流程与交通事故法定责任' },
        body: {
          en: 'Breakdown on expressway: Pull entirely onto left road shoulder -> switch ON hazard warning lights -> get ALL passengers out via LEFT doors behind safety guardrail -> place reflective warning triangle AT LEAST 20 METRES behind vehicle -> call EMAS recovery (1800-2255-582). In an injury accident: stop immediately, render aid, do not move vehicles unnecessarily unless ordered/blocking safety, call 995/999.',
          zh: '快速公路抛锚五步法：靠最左路肩停稳 → 开启双闪灯 → 全员从【左侧车门】下车撤到防撞护栏外侧（切勿站车后或车内逗留！）→ 车后【至少 20 米】放置反光三角警示牌 → 拨打 LTA EMAS 免费拖车热线。发生有人受伤事故必须立即停车报警救助，严禁肇事逃逸！',
        },
      },
    ],
    mustMemorizeNumbers: [
      { label: { en: 'Cyclist Passing Clearance', zh: '超越脚踏车最小横向间距' }, value: 'At least 1.5 m' },
      { label: { en: 'Breakdown Warning Triangle', zh: '故障车后三角牌距离' }, value: 'At least 20 m behind' },
    ],
  },
];
