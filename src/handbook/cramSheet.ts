import type { NightBeforeCramSheetData } from './types';

export const NIGHT_BEFORE_CRAM_SHEET: NightBeforeCramSheetData = {
  cramStrategyBanner: {
    en: 'Designed for Mainland China & Right-Hand-Traffic licence holders preparing for the Singapore BTT: Set aside RHT instincts ("口五站三", "Red Light Turn", and "120 km/h") and master the exact statutory numbers & 20 core reflexes below to target 48+/50!',
    zh: '专为持有中国驾照准备换领新加坡驾照的驾驶人定制：先把原有的右行习惯（“红灯拐小弯、口五站三、高速120、无牌可掉头”）暂时归零，集中掌握下方新加坡法定精确数字速记表与 20 条核心条件反射，稳冲 48+ 高分通过！',
  },
  tables: [
    {
      id: 'cram-speed-bus',
      badge: 'SPEED & BUS LANES',
      title: {
        en: '1. Speed Limits & Bus Lane Exact Hours',
        zh: '一、限速红线与巴士专用道铁时刻表（必考 4–6 题）',
      },
      rows: [
        {
          item: { en: 'Default Unmarked Road Limit', zh: '无标志普通道路默认限速' },
          sgValue: { en: '50 km/h', zh: '50 km/h' },
          trapNote: { en: 'Default built-up speed across SG unless signed 60/70', zh: '全岛无牌路段统一答 50 km/h' },
        },
        {
          item: { en: 'Expressway Default Maximum', zh: '快速公路默认最高限速' },
          sgValue: { en: '90 km/h (80 / 70 signed)', zh: '90 km/h（常见标志 80/70）' },
          trapNote: { en: 'NEVER >90 km/h anywhere in Singapore!', zh: '新加坡天花板就是 90，绝无 100/120！' },
        },
        {
          item: { en: 'Road / Expressway Tunnels', zh: '地下快速公路隧道（KPE/MCE/CTE）' },
          sgValue: { en: '70 or 80 km/h (Height < 4.5m)', zh: '70 或 80 km/h（限高 < 4.5m）' },
          trapNote: { en: 'Dipped headlights ON, sunglasses OFF, no lane change over double white', zh: '必开近光灯、禁压双白实线变道、超高>=4.5m禁入' },
        },
        {
          item: { en: 'School Zone & Silver Zone', zh: '学校区 / 乐龄安全区（Silver Zone）' },
          sgValue: { en: '40 km/h (30 km/h newer Silver Zones)', zh: '40 km/h（部分新乐龄区标 30）' },
          trapNote: { en: 'Offences inside carry +2 EXTRA demerit points!', zh: '红路面/黄灯闪，区内违章统统【额外加扣 2 分】！' },
        },
        {
          item: { en: 'Heavy Goods Vehicles / Buses', zh: '重型货车 / 巴士 / 拖车自身限速' },
          sgValue: { en: '60 km/h (or road limit if lower!)', zh: '60 km/h（进 40 学校区须按更低的 40 走！）' },
          trapNote: { en: 'Always obey whichever is LOWER: vehicle vs road limit', zh: '车辆限速与道路限速冲突时，永远取【更低值】！' },
        },
        {
          item: { en: 'Normal Bus Lane (Solid Yellow)', zh: '普通巴士专用道（单黄实线）' },
          sgValue: { en: 'Mon–Fri: 7:30–9:30 AM & 5:00–8:00 PM', zh: '周一至周五：7:30–9:30am 及 5:00–8:00pm' },
          trapNote: { en: 'FREE on Saturdays, Sundays & Public Holidays!', zh: '周六、周日及公共假期全天不限行（违者 $130 / 4分）' },
        },
        {
          item: { en: 'Full-Day Bus Lane (Yellow + Red)', zh: '全天巴士专用道（黄+红双实线）' },
          sgValue: { en: 'Mon–Sat: 7:30 AM – 11:00 PM', zh: '周一至【周六】：早 7:30 – 晚 11:00 连续禁行！' },
          trapNote: { en: 'KILLER TRAP: Active ALL DAY SATURDAY! Only Sun & PH free!', zh: '头号大坑：周六照常抓拍到晚 11 点！仅虚线口可借道左转' },
        },
      ],
    },
    {
      id: 'cram-distances-parking',
      badge: '3-6-9m & FOLLOWING',
      title: {
        en: '2. Following, Clearance & Prohibited Parking Distances',
        zh: '二、车距公式与“3-6-9-20-50”黄金米数表（必考 4–6 题）',
      },
      rows: [
        {
          item: { en: 'Following Time Gap (Dry / Wet)', zh: '跟车时间间隔法则（干地 / 雨天）' },
          sgValue: { en: '2 Seconds (Dry) | 4 Seconds (Wet)', zh: '干燥 2 秒法则 | 雨天湿滑 4 秒法则' },
          trapNote: { en: 'Wet braking distance DOUBLES (~2x dry)', zh: '雨天制动距离翻 2 倍；车速翻倍制动距离翻 4 倍' },
        },
        {
          item: { en: 'Car-Length Following Rule', zh: '车身长度换算跟车公式' },
          sgValue: { en: '1 car length per 16 km/h', zh: '每 16 km/h 车速至少留 1 个车身长度' },
          trapNote: { en: '32->2, 48->3, 64->4, 80->5, 96->6 car lengths!', zh: '速算：48km/h=3车位，64=4车位，80=5车位！' },
        },
        {
          item: { en: 'Overtaking a Cyclist', zh: '超越道路上的脚踏车骑行者' },
          sgValue: { en: 'At least 1.5 metres side clearance', zh: '侧面至少保留 1.5 米安全横向间距' },
          trapNote: { en: 'Wait behind if unable to leave >=1.5m safely', zh: '不够 1.5 米绝不可硬挤擦身超车' },
        },
        {
          item: { en: 'No Parking — Fire Hydrant', zh: '消防栓（Fire Hydrant）禁停距离' },
          sgValue: { en: 'Within 3 metres (either side)', zh: '两侧 3 米内禁停（口诀：栓三）' },
          trapNote: { en: 'NOT China’s 30m!', zh: '千万别选国内的 30 米！' },
        },
        {
          item: { en: 'No Parking — Road Junction', zh: '交叉路口（Junction）禁停距离' },
          sgValue: { en: 'Within 6 metres', zh: '6 米内禁停（口诀：口六）' },
          trapNote: { en: 'NOT China’s 50m!', zh: '千万别选国内的 50 米！' },
        },
        {
          item: { en: 'No Parking — Bus Stop', zh: '巴士站（Bus Stop）禁停距离' },
          sgValue: { en: 'Within 9 metres (either side)', zh: '前后 9 米内禁停（口诀：巴九）' },
          trapNote: { en: 'Measured from edge of bus bay / yellow bus box', zh: '3m栓 - 6m口 - 9m巴，等差数列一眼秒杀！' },
        },
        {
          item: { en: 'Breakdown Warning Triangle', zh: '车辆抛锚反光三角警示牌距离' },
          sgValue: { en: 'At least 20 metres behind vehicle', zh: '放置于车后至少 20 米处（>= 20m）' },
          trapNote: { en: 'Switch ON hazard lights immediately (day or night)', zh: '国内考 50/150m，新加坡 BTD 官方标准是 >=20 米！' },
        },
        {
          item: { en: 'Pedestrian Mandatory Crossing Zone', zh: '行人强制使用天桥/地下道/斑马线范围' },
          sgValue: { en: 'Within 50 metres', zh: '距离过街设施两侧 50 米以内' },
          trapNote: { en: 'Within 50m pedestrians MUST use crossing/bridge/underpass', zh: '50 米内横穿马路属乱穿马路（Jaywalking）违法' },
        },
        {
          item: { en: 'Single Yellow Kerb Line', zh: '路边单黄实线禁泊时段' },
          sgValue: { en: 'Mon–Sat: 7:00 AM – 7:00 PM', zh: '周一至周六 7:00am – 7:00pm 禁泊等待' },
          trapNote: { en: 'Double yellow = 24/7 no waiting; Double yellow zig-zag = 24/7 NO STOPPING!', zh: '双黄全天禁泊；双黄锯齿线及斑马线白锯齿线全天连上下客都禁！' },
        },
      ],
    },
    {
      id: 'cram-legal-vehicle',
      badge: 'ALCOHOL, VEHICLE & LICENCE',
      title: {
        en: '3. Alcohol, Child Booster, Tyres, Headlights & Licence Limits',
        zh: '三、酒驾、儿童身高、车况与准驾车型硬指标（必考 4–5 题）',
      },
      rows: [
        {
          item: { en: 'Breath Alcohol Legal Limit', zh: '呼气酒精法定上限' },
          sgValue: { en: '35 μg per 100 ml of breath', zh: '35 微克（μg）/ 100 毫升呼气' },
          trapNote: { en: 'Still prosecutable BELOW 35μg if control is impaired!', zh: '即使低于 35μg，只要无法正常控车照样判酒驾！' },
        },
        {
          item: { en: 'Blood Alcohol Legal Limit', zh: '血液酒精法定上限' },
          sgValue: { en: '80 mg per 100 ml of blood', zh: '80 毫克（mg）/ 100 毫升血液' },
          trapNote: { en: '1st conviction: $2k–$10k fine / jail + >=2 yrs ban', zh: '气 35 微克 vs 血 80 毫克，注意单位 μg 与 mg！' },
        },
        {
          item: { en: 'Child Booster / Restraint Threshold', zh: '强制使用儿童安全座椅/增高垫标准' },
          sgValue: { en: 'Height below 1.35 metres (< 1.35 m)', zh: '身高低于 1.35 米（不论年龄！）' },
          trapNote: { en: 'PHVs (Grab) NOT exempt! Taxis exempt ONLY in rear seat', zh: '网约车 Grab 无豁免；仅传统 Taxi 豁免但须坐后排（违者扣3分）' },
        },
        {
          item: { en: 'Minimum Tyre Tread Depth', zh: '轮胎最低法定花纹深度' },
          sgValue: { en: '1.6 mm', zh: '1.6 毫米（1.6 mm）' },
          trapNote: { en: 'Worn tyres cause skidding, blowouts & aquaplaning', zh: '低于 1.6mm 违法且暴雨极易发生水滑（Aquaplaning）' },
        },
        {
          item: { en: 'Mandatory Headlight Hours', zh: '夜间强制开启近光大灯时段' },
          sgValue: { en: '7:00 PM to 7:00 AM', zh: '晚 7:00 PM 至次日早 7:00 AM' },
          trapNote: { en: 'Driving on sidelights/parking lights alone is ILLEGAL!', zh: '赤道准点晚七早七必开近光灯，只开示廓小灯违法！' },
        },
        {
          item: { en: 'Class 3 / 3A Car & Van Limits', zh: 'Class 3 / 3A 准驾重量与人数上限' },
          sgValue: { en: 'Cars <= 3,000 kg ULW & <= 7 pax (excl. driver)', zh: '轿车空重 <= 3,000 kg 且乘客 <= 7 人（不含司机）' },
          trapNote: { en: 'Non-electric LGVs/tractors <= 2,500 kg ULW; Rear load overhang <= 1.8m', zh: '轻型非电货车空重 <= 2,500 kg；货物后悬不超 1.8 米' },
        },
        {
          item: { en: 'BTT Exam & Pass Validity', zh: 'BTT 题量、及格线与成绩有效期' },
          sgValue: { en: '50 Qs (3 options) / 50 mins / 45 pass (Lifetime)', zh: '50 题三选一 / 50 分钟 / 45 分及格 / 终身有效' },
          trapNote: { en: 'FTT expires in 2 years, but BTT never expires!', zh: 'BTT 一旦考过终身有效（FTT 高级理论才只有 2 年有效期）' },
        },
      ],
    },
    {
      id: 'cram-dips-points',
      badge: 'DIPS DEMERIT POINTS',
      title: {
        en: '4. DIPS Demerit Points, Revocation & Suspension Cheat Table',
        zh: '四、违例记分制（DIPS）吊销、停牌与常见扣分一览',
      },
      rows: [
        {
          item: { en: '1st-Year Probationary (`P-Plate`) Revocation', zh: '首年试用期（含换证新QDL）吊销线' },
          sgValue: { en: 'More than 12 pts (13+ pts) in 12 months', zh: '12 个月内超过 12 分（即累计满 13 分）直接吊销！' },
          trapNote: { en: 'Failing to display P-plates TWICE also revokes licence!', zh: '两次未贴三角 P 牌同样可吊销！（注：2027年起收紧至12分）' },
        },
        {
          item: { en: 'Full QDL — 1st Suspension', zh: '非试用期正式驾照首次停牌线' },
          sgValue: { en: '24 or more pts within 24 months -> 12 weeks', zh: '24 个月内累计满 24 分 → 首次停牌 12 周' },
          trapNote: { en: 'Points wiped clean after 12 offence-free months', zh: '连续 12 个月零违章可清零已记分数' },
        },
        {
          item: { en: 'Full QDL — Repeat Suspension', zh: '曾有停牌记录者再次停牌线' },
          sgValue: { en: '12 or more pts within 12 months -> 24 weeks+', zh: '12 个月内累计满 12 分 → 再次停牌（二犯 24 周）' },
          trapNote: { en: 'Suspension >= 1 year revokes licence completely!', zh: '一旦单次停牌期满 1 年及以上，驾照直接作废需重考！' },
        },
        {
          item: { en: 'Reckless Driving / Speeding >60 km/h', zh: '鲁莽危险驾驶 / 超速 60 km/h 以上' },
          sgValue: { en: '24 points + Mandatory Court', zh: '一次直接扣 24 分 + 强制控上法庭' },
          trapNote: { en: 'Speeding 51–60 km/h over = 18 pts + Court', zh: '一次直接干穿正式驾照停牌线！' },
        },
        {
          item: { en: 'Beating Red Light / Mobile Phone While Driving', zh: '闯红灯（含红灯左转）/ 行车手持玩手机' },
          sgValue: { en: '12 points each', zh: '各扣 12 分！（学校/乐龄区闯红灯 12+2=14 分秒吊销 P 牌）' },
          trapNote: { en: 'Holding phone while car moves = 12 pts + court/fine', zh: '红灯停稳看手机也违法（虽非12分条款但仍属违规），行车必放支架免提！' },
        },
        {
          item: { en: 'Careless Driving / Not Yielding at Crossing', zh: '不小心驾驶 / 斑马线不让行人' },
          sgValue: { en: '6 pts (Careless w/ hurt = 9 pts)', zh: '斑马线不让行人 6 分；不小心驾驶 6 分（致伤 9 分）' },
          trapNote: { en: 'Bus lane / Double white line / Road hogging = 4 pts', zh: '压双白实线、霸占右一快车道、闯巴士道均为 4 分' },
        },
        {
          item: { en: 'Seatbelt / Child <1.35m Unrestrained', zh: '未系安全带 / <1.35m 儿童未坐安全椅' },
          sgValue: { en: '3 points (+ $120–$150 fine)', zh: '扣司机 3 分（前后排乘客不系安全带均罚司机！）' },
          trapNote: { en: 'Yellow Box obstruction = $100 fine, 0 demerit points', zh: '黄格违停罚 $100（0 扣分），但理论题必考右转合法待转例外！' },
        },
      ],
    },
  ],
  handSignals: [
    {
      actor: 'police',
      gesture: {
        en: 'Officer faces you, RIGHT arm raised vertically (palm forward)',
        zh: '交警面向你，右臂垂直高举（掌心朝前对着你）',
      },
      meaning: {
        en: 'STOP — Traffic approaching from the FRONT of the officer must stop.',
        zh: '停车！交警【正前方】驶来的车辆必须停车。',
      },
      cnContrast: {
        en: 'Look at who faces the open palm — palm blocks front!',
        zh: '看掌心挡哪边：掌心朝前即挡住前方来车。',
      },
    },
    {
      actor: 'police',
      gesture: {
        en: 'Officer has back to you, LEFT arm extended horizontally sideways (palm backward)',
        zh: '交警背对你，左臂水平向侧伸出（掌心朝后对着你）',
      },
      meaning: {
        en: 'STOP — Traffic approaching from BEHIND the officer must stop.',
        zh: '停车！从交警【背后方向】驶来的车辆必须停车。',
      },
      cnContrast: {
        en: 'Horizontal arm acts like a barrier gate behind the officer’s back.',
        zh: '平伸的左臂就像一道闸杆挡住交警身后的车流。',
      },
    },
    {
      actor: 'police',
      gesture: {
        en: 'Right arm raised vertically + Left arm extended horizontally simultaneously',
        zh: '交警同时做出“右臂高举 + 左臂水平侧伸”',
      },
      meaning: {
        en: 'STOP — Traffic approaching from BOTH FRONT and BEHIND must stop!',
        zh: '交警【正前方与正后方】双向来车必须同时停车！（左右两侧车流待招手通行）',
      },
      cnContrast: {
        en: 'Combines the first two signals at once!',
        zh: '前两个手势合二为一 = 前后全停！',
      },
    },
    {
      actor: 'police',
      gesture: {
        en: 'Officer turns to right/left and sweeps arm across chest (beckoning)',
        zh: '交警侧身看向右方/左方，手臂在胸前向内挥动招手',
      },
      meaning: {
        en: 'PROCEED — Traffic from the beckoned side (right or left) may move forward.',
        zh: '通行！被招手一侧（右侧或左侧）的车辆可以驶入通过（哪怕此时红灯亮也听交警的！）。',
      },
      cnContrast: {
        en: 'Police signals override ALL traffic lights and STOP signs!',
        zh: '交警手势优先级永远大于红绿灯与停牌！',
      },
    },
    {
      actor: 'driver',
      gesture: {
        en: 'Driver’s RIGHT arm extended straight out horizontally (palm forward)',
        zh: '驾驶员将【右臂】从右窗水平伸直（掌心向前）',
      },
      meaning: {
        en: 'Intend to TURN RIGHT or move out to the RIGHT.',
        zh: '准备【右转】或向右变道超车。',
      },
      cnContrast: {
        en: 'RHD driver sits on the RIGHT — all hand signals use the RIGHT arm!',
        zh: '右舵车司机坐右边，所有手势一律伸右手！',
      },
    },
    {
      actor: 'driver',
      gesture: {
        en: 'Driver’s RIGHT arm extended out, palm DOWN, moved slowly UP and DOWN',
        zh: '驾驶员【右臂】伸出窗外，掌心向下，缓慢【上下摆动】',
      },
      meaning: {
        en: 'Intend to SLOW DOWN or STOP.',
        zh: '准备【减速或停车】（千万别猜成左转！）。',
      },
      cnContrast: {
        en: 'Most tested driver hand signal in BTT!',
        zh: 'BTT 手势题出镜率第一名：右手上下拍空气 = 减速停车！',
      },
    },
    {
      actor: 'driver',
      gesture: {
        en: 'Driver’s RIGHT arm extended below shoulder, waved backward-to-forward',
        zh: '驾驶员【右臂】低于肩部伸出，由后向前挥动',
      },
      meaning: {
        en: 'READY TO BE OVERTAKEN (safe for vehicle behind to pass).',
        zh: '示意后方车辆“你可以超越我了”（注意：被超车时严禁加速！）。',
      },
      cnContrast: {
        en: 'Waving traffic past you on your right.',
        zh: '向后车往前招手 = 让后车从右侧超车通过。',
      },
    },
  ],
  top20Traps: [
    {
      rank: 1,
      trigger: { en: 'Red traffic light + want to turn LEFT', zh: '主路口亮红灯，想向左转（拐小弯）' },
      correctReflex: {
        en: 'STOP & WAIT! Illegal unless Green Arrow or separate pre-signal Slip Road with Give Way sign.',
        zh: '死死刹停！除非亮绿色左转箭头，或提前进了灯前带倒三角让路牌的独立左转支路！',
      },
    },
    {
      rank: 2,
      trigger: { en: 'Want to U-turn at a junction with NO U-turn sign', zh: '路口没有挂任何掉头相关标志，问能否掉头' },
      correctReflex: {
        en: 'STRICTLY NO! U-turns are banned everywhere unless a "U-Turn" permitted sign is shown.',
        zh: '绝对禁止！新加坡无“U-Turn 允许牌”一律禁止掉头！',
      },
    },
    {
      rank: 3,
      trigger: { en: 'Entering a Roundabout (交通圈)', zh: '准备驶入交通圈（环岛）' },
      correctReflex: {
        en: 'Steer LEFT (CLOCKWISE), GIVE WAY to traffic from your RIGHT, signal LEFT before exiting!',
        zh: '向左顺时针绕行，入圈前让【右侧】来车，出圈前必打【左转向灯】！',
      },
    },
    {
      rank: 4,
      trigger: { en: 'Saturday 2:00 PM + Yellow & Red double-line Bus Lane', zh: '周六下午看到“黄+红双实线”全天巴士道' },
      correctReflex: {
        en: 'STAY OUT! Full-Day Bus Lane runs Mon–Sat 7:30 AM – 11:00 PM (active all Saturday!).',
        zh: '严禁驶入！黄红全天巴士道管周一至【周六】7:30am–11:00pm，周六照罚不误！',
      },
    },
    {
      rank: 5,
      trigger: { en: 'Traffic light sequence after RED', zh: '考题问红灯（Red）之后的下一个灯色是什么' },
      correctReflex: {
        en: 'GREEN directly! Singapore NEVER has a "Red + Amber" phase!',
        zh: '直接变绿灯（Green）！新加坡绝无“红黄同亮”，看到 Red+Amber 直接排除！',
      },
    },
    {
      rank: 6,
      trigger: { en: 'Turning RIGHT at a Yellow Box Junction when oncoming cars block you', zh: '在黄色方格路口准备右转，出口畅通但被对向直行车挡住' },
      correctReflex: {
        en: 'ALLOWED to enter and wait inside the Yellow Box! (Sole legal exception to Yellow Box rule).',
        zh: '合法！右转出口畅通、仅等对向直行车或前车右转时，允许停在黄格内待转！',
      },
    },
    {
      rank: 7,
      trigger: { en: 'Turning RIGHT on a solid circular Green light (no green arrow)', zh: '圆形绿灯亮（无右转绿箭头），准备右转' },
      correctReflex: {
        en: 'MUST GIVE WAY to oncoming straight vehicles AND oncoming left-turning vehicles!',
        zh: '必须让对向直行车及对向左转车先行！右转在新加坡是跨线大弯！',
      },
    },
    {
      rank: 8,
      trigger: { en: 'Uncontrolled crossroads OR traffic lights flashing amber / out of order', zh: '无标志十字路口，或红绿灯故障闪烁黄灯' },
      correctReflex: {
        en: 'Slow down and GIVE WAY to vehicles approaching from your RIGHT!',
        zh: '减速谨慎观察，一律让【右侧】驶来的车辆先行！',
      },
    },
    {
      rank: 9,
      trigger: { en: 'White Zig-Zag lines approaching a Zebra Crossing', zh: '驶入斑马线前后的白色锯齿折线（White Zig-Zag）区' },
      correctReflex: {
        en: 'ZERO overtaking AND ZERO parking/stopping (except yielding to pedestrians)!',
        zh: '绝对禁止超车 + 绝对禁止靠边临停上下客！',
      },
    },
    {
      rank: 10,
      trigger: { en: 'Pelican Crossing shows Flashing Green Man', zh: '行人过道“绿人闪烁”时' },
      correctReflex: {
        en: 'Pedestrians on pavement must NOT start crossing; drivers yield until crossing is clear.',
        zh: '路边行人不可再踏上马路；司机须耐心让已在路中的行人走完再起步。',
      },
    },
    {
      rank: 11,
      trigger: { en: 'Waterplaning / Aquaplaning in heavy rain', zh: '暴雨积水路面发生“水滑现象（轮胎浮水）”' },
      correctReflex: {
        en: 'Ease off accelerator gently + hold steering straight/firm — NEVER slam brakes!',
        zh: '轻柔松开油门 + 双手稳握方向盘走直线，绝对不可急踩刹车或猛打方向！',
      },
    },
    {
      rank: 12,
      trigger: { en: 'Just drove through deep floodwater / puddle', zh: '车辆刚涉水驶过较深积水路段后' },
      correctReflex: {
        en: 'Test & dry wet brakes by pumping/applying footbrake lightly at slow speed!',
        zh: '确认后方安全后，在低速下轻踩（间歇轻点）脚刹利用摩擦热烘干刹车片！',
      },
    },
    {
      rank: 13,
      trigger: { en: 'Dazzled by oncoming high-beam headlights at night', zh: '夜间会车被对向远光高灯晃得看不清' },
      correctReflex: {
        en: 'Slow down and glance towards the LEFT kerb/road edge (never stare at lights or flash high beam back!).',
        zh: '减速并将视线移向【左侧路缘】（左行制左侧才是路边！），严禁开远光对射！',
      },
    },
    {
      rank: 14,
      trigger: { en: 'Cruising at the speed limit (90 km/h) in the extreme RIGHT lane (Lane 1)', zh: '以最高限速 90 km/h 一直开在快速公路最右侧第 1 车道' },
      correctReflex: {
        en: 'ILLEGAL Road Hogging (4 pts)! Lane 1 is strictly for overtaking — return left afterwards!',
        zh: '照样算霸占超车道（Road Hogging 扣 4 分）！超完车必须回左侧车道！',
      },
    },
    {
      rank: 15,
      trigger: { en: 'Missed your exit on an Expressway', zh: '在快速公路上不小心错过了出口匝道' },
      correctReflex: {
        en: 'Carry on to the NEXT exit! NEVER stop on road shoulder or reverse!',
        zh: '继续往前开到下一个出口绕回！严禁停路肩、急刹变道或倒车！',
      },
    },
    {
      rank: 16,
      trigger: { en: 'Steep downhill slope ahead (`sign-steep-descent`)', zh: '看到前方陡下坡警告标志' },
      correctReflex: {
        en: 'Shift into a LOWER GEAR before descending (engine braking prevents brake fade); never coast in neutral!',
        zh: '入坡前提前挂入【低速挡】利用引擎制动，严禁空挡或踩死离合滑行！',
      },
    },
    {
      rank: 17,
      trigger: { en: 'Child 10 years old, height 1.30 m riding in a car or Grab PHV', zh: '10 岁儿童身高 1.30 米乘坐私家车或网约车 Grab' },
      correctReflex: {
        en: 'MUST use approved booster seat / child restraint (< 1.35 m rule)! Driver gets 3 pts otherwise.',
        zh: '不足 1.35 米必须用增高垫/安全座椅！网约车不豁免，违者罚司机 3 分！',
      },
    },
    {
      rank: 18,
      trigger: { en: 'Breath test = 28 μg/100ml (below 35 μg limit), but car is weaving erratically', zh: '呼气酒精测出 28μg（未达 35μg 上限），但开车摇晃失控' },
      correctReflex: {
        en: 'CAN STILL BE CHARGED & CONVICTED of drink driving! Being under 35μg is no defence if impaired.',
        zh: '依然会被控酒驾定罪！未超标但丧失正常控车能力照样违法！',
      },
    },
    {
      rank: 19,
      trigger: { en: 'Another vehicle is overtaking you on your right', zh: '后车正在从你右侧超车时' },
      correctReflex: {
        en: 'Keep left and maintain or slightly reduce speed — NEVER accelerate!',
        zh: '保持靠左行驶、不加速（必要时略减速配合），绝不可踩油门阻挠超车！',
      },
    },
    {
      rank: 20,
      trigger: { en: 'Heavy rain on expressway — should you stop under an overhead bridge or drive with hazard lights?', zh: '快速公路突遇倾盆暴雨，能否停在天桥下或开着双闪继续走？' },
      correctReflex: {
        en: 'NEITHER! Keep moving safely at reduced speed with dipped headlights ON & 4-second gap (hazard lights ONLY if stationary!).',
        zh: '全错！严禁停天桥下，也严禁边开边打双闪！正确做法是开近光大灯、减速并拉大至 4 秒跟车距！',
      },
    },
  ],
};
