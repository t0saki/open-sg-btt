import { BttQuestion } from '../../../types/schema';

export const KEEP_LEFT_OVERTAKING_QUESTIONS: BttQuestion[] = [
  {
    id: 'KLO-001',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Under Singapore’s Keep Left Rule, how should you position your vehicle when driving normally on a two-way undivided road?',
      zh: '根据新加坡“靠左行驶”规则，在双向无中央分隔带的普通道路上正常行驶时，车辆应处于什么位置？',
    },
    options: [
      {
        en: 'Keep close to the centre line so you have a wider view ahead.',
        zh: '尽量贴近道路中心线行驶，以获得更开阔的前方视野。',
      },
      {
        en: 'Drive in whichever position has the smoothest road surface.',
        zh: '选择路面最平整的任意位置行驶。',
      },
      {
        en: 'Keep well to the left side of the road unless overtaking or preparing to turn right.',
        zh: '除非正在超车或准备右转，否则应保持在道路左侧行驶。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In Singapore, all traffic keeps to the left. On a normal two-way road, you must stay well on the left side unless you are overtaking slower traffic or positioning to turn right.',
      zh: '新加坡实行靠左通行制度。在双向道路上正常行驶时，除非正在超车或准备右转，否则必须稳妥地靠道路左侧行驶。',
    },
    cnDriverTrap: {
      en: 'Mainland China uses right-hand traffic (“keep right”). Instinctively hugging the right side on an unmarked quiet street in Singapore puts you head-on into oncoming traffic!',
      zh: '中国内地实行“靠右行驶”。初到新加坡在小路或清晨无车路段最容易凭肌肉记忆靠右开，直接逆行迎头撞上对向来车！',
    },
    btdReference: 'BTD Chapter: Rule of the Road — Keep Left',
    visualId: 'sign-keep-left',
    difficulty: 1,
    tags: ['keep-left', 'lht-basics', 'cn-trap'],
  },
  {
    id: 'KLO-002',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'You are driving along a three-lane carriageway with light traffic and no intention of overtaking. Which lane should you use?',
      zh: '在车流稀少的三车道同向道路上行驶，且没有超车打算时，你应当使用哪条车道？',
    },
    options: [
      {
        en: 'The leftmost lane.',
        zh: '最左侧车道。',
      },
      {
        en: 'The middle lane at all times.',
        zh: '始终走中间车道。',
      },
      {
        en: 'The extreme right lane if you are driving at the speed limit.',
        zh: '只要达到最高限速，就可以一直走最右侧车道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When the road ahead is clear on a multi-lane carriageway, you should drive in the leftmost lane. The middle and right lanes are meant for overtaking slower traffic.',
      zh: '在多车道道路上，当前方畅通且无需超车时，应当使用最左侧车道；中间车道和最右侧车道用于超越慢车。',
    },
    cnDriverTrap: {
      en: 'In China, drivers often cruise continuously in the middle or leftmost fast lane. In Singapore, leftmost is the normal cruising lane and rightmost (Lane 1) is strictly for overtaking.',
      zh: '国内很多司机习惯长期走中间道或最左快车道；新加坡正常巡航应靠最左道，最右道（第1车道）专供超车。',
    },
    btdReference: 'BTD Chapter: Lane Discipline',
    difficulty: 1,
    tags: ['lane-discipline', 'multi-lane', 'keep-left'],
  },
  {
    id: 'KLO-003',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'On a three-lane Singapore expressway, what is the primary purpose of Lane 1 (the extreme right-hand lane)?',
      zh: '在新加坡三车道快速公路（Expressway）上，第1车道（最右侧车道）的主要用途是什么？',
    },
    options: [
      {
        en: 'Cruising comfortably if you hold a Qualified Driving Licence.',
        zh: '供持有正式驾照（QDL）的驾驶员匀速巡航。',
      },
      {
        en: 'Exclusive use by buses, taxis, and high-occupancy vehicles.',
        zh: '专供巴士、德士及多乘员车辆通行。',
      },
      {
        en: 'Overtaking slower vehicles and emergency vehicle passage.',
        zh: '用于超越慢车以及供紧急车辆快速通行。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'On Singapore expressways, lanes are numbered from right to left. Lane 1 (extreme right) is strictly the overtaking lane and allows emergency vehicles unimpeded passage; return left once overtaking is finished.',
      zh: '新加坡快速公路车道从右往左编号，第1车道（最右侧）专用于超车及紧急车辆通行，完成超车后必须驶回左侧车道。',
    },
    cnDriverTrap: {
      en: 'Lane numbering and fast-lane side are mirrored: China’s fast lane is on the extreme LEFT; Singapore’s Lane 1 (overtaking lane) is on the extreme RIGHT.',
      zh: '车道方向完全镜像：国内高速最左侧是快车道/超车道，而新加坡最右侧才是第1车道（超车道）。',
    },
    btdReference: 'BTD Chapter: Expressway Driving & Lane Discipline',
    difficulty: 1,
    tags: ['lane-1', 'overtaking-lane', 'expressway', 'cn-trap'],
  },
  {
    id: 'KLO-004',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'A driver stays continuously in the extreme right lane at 70 km/h on a 90 km/h expressway while the middle lane is completely empty. Under Singapore traffic law, this behaviour is:',
      zh: '在限速 90 km/h 的快速公路上，中间车道完全空旷，某司机却以 70 km/h 长期占用最右侧车道。根据新加坡交通法规，这种行为属于：',
    },
    options: [
      {
        en: 'Acceptable as long as faster vehicles can pass on the left.',
        zh: '只要后方快车能从左侧绕过，就不算违规。',
      },
      {
        en: 'Safe defensive driving because staying below the limit prevents accidents.',
        zh: '安全的防御性驾驶，因为低于限速行驶能预防事故。',
      },
      {
        en: 'Road hogging, which is a traffic offence carrying a fine and demerit points.',
        zh: '霸占车道（Road Hogging），属于违法行为，会被罚款并记扣分。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Travelling slowly in the extreme right lane and obstructing faster traffic when left lanes are clear constitutes road hogging, an offence enforced by the Traffic Police because it forces risky undertaking.',
      zh: '在左侧车道空闲时以低速长期占用最右侧超车道阻碍后车，构成“霸占快车道”（Road Hogging）违法行为，会迫使他车违规从左侧超车而引发危险。',
    },
    btdReference: 'BTD Chapter: Lane Discipline — Road Hogging',
    difficulty: 2,
    tags: ['road-hogging', 'lane-1', 'offence'],
  },
  {
    id: 'KLO-005',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'What must you do after using the right-hand lane to overtake a slower vehicle on a multi-lane road?',
      zh: '在多车道道路上借用右侧车道超越慢车之后，你必须怎么做？',
    },
    options: [
      {
        en: 'Continue in the right-hand lane until your exit is 200 metres away.',
        zh: '继续留在右侧车道，直到距离出口仅剩 200 米时再变道。',
      },
      {
        en: 'Brake immediately after pulling ahead to return to your previous speed.',
        zh: '刚超到前车车头前方就立即踩刹车恢复原速。',
      },
      {
        en: 'Check your mirrors and left blind spot, signal left, and return smoothly to the left lane once safely clear.',
        zh: '观察后视镜和左侧盲区，打左转向灯，确认拉开安全距离后平顺驶回左侧车道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Once safely past the overtaken vehicle (without cutting in sharply), check your mirrors and left blind spot, signal left, and move back to the left lane smoothly while maintaining speed.',
      zh: '超越前车并拉开足够安全距离后（切勿强行近距离别车），应观察后视镜与左肩盲区、打左灯，保持车速平顺驶回左侧车道。',
    },
    btdReference: 'BTD Chapter: Overtaking Procedure',
    difficulty: 1,
    tags: ['overtaking', 'keep-left', 'msb'],
  },
  {
    id: 'KLO-006',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'If your car is heavily loaded and moving noticeably slower than normal traffic on a dual carriageway, which lane must you keep to?',
      zh: '如果你的车辆满载重物，在双程分隔道路上行驶速度明显低于正常车流，你必须保持在哪条车道？',
    },
    options: [
      {
        en: 'The centre lane so vehicles can pass on either side.',
        zh: '中间车道，以便其他车辆从左右两侧超车。',
      },
      {
        en: 'The road shoulder so main lanes remain completely free.',
        zh: '路肩（Road Shoulder），把主车道完全让出来。',
      },
      {
        en: 'The extreme left-hand lane.',
        zh: '最左侧车道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Slow-moving vehicles must keep to the extreme left-hand lane so faster traffic can overtake safely on the right. Driving on the road shoulder is illegal.',
      zh: '慢速行驶的车辆必须靠最左侧车道行驶，方便快车从右侧安全超车；严禁在路肩上行驶。',
    },
    btdReference: 'BTD Chapter: Keep Left Rule',
    difficulty: 1,
    tags: ['slow-vehicle', 'keep-left'],
  },
  {
    id: 'KLO-007',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'You moved into the middle lane of a three-lane road to pass a lorry in the left lane. Ahead of the lorry, the left lane is completely clear for a long distance. What should you do?',
      zh: '你在三车道道路上变入中间车道超越最左道的一辆罗厘（货车）。超过后发现最左道前方很长一段都完全空旷，你应该怎么做？',
    },
    options: [
      {
        en: 'Stay in the middle lane permanently to avoid future lane changes.',
        zh: '一直留在中间车道，省去之后再次变道的麻烦。',
      },
      {
        en: 'Move further into the right lane to increase your safety buffer.',
        zh: '继续向右变入最右车道以留出更大安全余量。',
      },
      {
        en: 'Move back into the left lane after checking your left mirror, signalling, and checking your left blind spot.',
        zh: '观察左后视镜、打左转向灯并检查左侧盲区后，驶回最左车道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Good lane discipline means returning to the leftmost lane when it is clear rather than middle-lane hogging, keeping outer lanes free for overtaking.',
      zh: '良好的车道纪律要求在左侧车道畅通时及时驶回最左道，不长期占用中间车道，以便右侧车道保持超车通行效率。',
    },
    btdReference: 'BTD Chapter: Lane Discipline',
    difficulty: 2,
    tags: ['middle-lane', 'keep-left', 'msb'],
  },
  {
    id: 'KLO-008',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'When approaching a central traffic island displaying this blue circular white-arrow sign, what must you do?',
      zh: '接近设有此蓝底白箭头圆形标志的道路中央安全岛时，你必须怎么做？',
    },
    options: [
      {
        en: 'Turn 90 degrees left into the nearest side street.',
        zh: '立即左转 90 度驶入最近的支路。',
      },
      {
        en: 'Pass to the left-hand side of the traffic island.',
        zh: '从该交通岛的左侧绕行通过。',
      },
      {
        en: 'Change into a bus lane regardless of operating hours.',
        zh: '无论是否在运营时段，都必须驶入巴士道。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'The mandatory blue “Keep Left” sign with a downward-left diagonal arrow instructs drivers to pass on the left side of the obstacle, bollard, or refuge island.',
      zh: '蓝底左下斜白箭头属于强制性“靠左绕行”（Keep Left）标志，指示车辆必须从安全岛或障碍物的左侧通过，而非左转驶入路口。',
    },
    btdReference: 'BTD Chapter: Mandatory Signs & Keep Left',
    visualId: 'sign-keep-left',
    difficulty: 1,
    tags: ['sign-keep-left', 'traffic-island'],
  },
  {
    id: 'KLO-009',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'On an urban two-way road with two lanes in each direction, when is it appropriate to occupy the right-hand lane of your carriageway?',
      zh: '在单向设有两条车道的城市双向道路上，哪种情况下适合占用己方方向的右侧车道？',
    },
    options: [
      {
        en: 'Whenever you want to avoid bumpy drain covers near the kerb.',
        zh: '只要想避开路缘石旁颠簸的排水沟盖板时。',
      },
      {
        en: 'When driving below 40 km/h while looking for a building address.',
        zh: '以低于 40 km/h 的车速慢行寻找门牌号码时。',
      },
      {
        en: 'When overtaking slower vehicles or positioning early to turn right or make an authorised U-turn ahead.',
        zh: '当正在超越慢车，或提前为前方右转、允许掉头路口做准备时。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'On multi-lane urban roads, the right-hand lane is used for overtaking slower traffic or preparing in good time to turn right (or U-turn where signed). Slow searching traffic must stay left.',
      zh: '在城市多车道道路上，右侧车道用于超越慢车，或提前并线准备在前方右转（及在有允许标志处掉头）；慢速寻路应靠左行驶。',
    },
    btdReference: 'BTD Chapter: Positioning & Lane Discipline',
    difficulty: 1,
    tags: ['lane-positioning', 'right-lane'],
  },
  {
    id: 'KLO-010',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'While unsure whether your destination is on the left or right ahead, how should you drive along a marked multi-lane road?',
      zh: '在标有车道线的多车道道路上行驶，若不确定前方目的地在左还是在右，你应该怎样驾驶？',
    },
    options: [
      {
        en: 'Stay wholly within one lane at a safe speed rather than straddling the lane line.',
        zh: '以安全车速完全保持在单一车道内行驶，绝不骑跨车道分界线。',
      },
      {
        en: 'Drive along the broken white line between two lanes so you can turn either way quickly.',
        zh: '骑压在两条车道之间的白色虚线上行驶，以便随时向左或向右转向。',
      },
      {
        en: 'Stop immediately in the middle of the road with hazard lights on to check your phone map.',
        zh: '立即在路中间停下并打开双闪灯查看手机地图。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'You must always keep completely within a single lane. Straddling lane markings blocks two lanes and confuses following motorcyclists and drivers.',
      zh: '行驶时车辆必须完全处于单一车道标线之内。骑线行驶不仅同时侵占两条车道，还极易与后方电单车或汽车发生刮擦。',
    },
    btdReference: 'BTD Chapter: Lane Discipline',
    difficulty: 1,
    tags: ['lane-markings', 'straddling'],
  },
  {
    id: 'KLO-011',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Traffic is heavy across all lanes during evening peak hour. What is the safest and correct lane behaviour?',
      zh: '晚高峰时段所有车道车流都很密集，最安全且合规的车道驾驶行为是什么？',
    },
    options: [
      {
        en: 'Weave briskly between lanes whenever an adjacent gap opens up.',
        zh: '只要相邻车道出现一点空隙，就频繁穿插变道抢行。',
      },
      {
        en: 'Follow closely behind a motorcycle filtering between lanes to clear traffic faster.',
        zh: '紧跟在车道间穿行的电单车后面借道超车。',
      },
      {
        en: 'Remain patiently in your lane, maintain a safe following gap, and avoid unnecessary lane changes.',
        zh: '耐心留在当前车道内，保持安全跟车距离，避免不必要的频繁变道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'In congested traffic, weaving repeatedly between lanes saves negligible time while sharply increasing rear-end and blind-spot collisions. Stay in lane unless preparing for a turn.',
      zh: '在拥堵车流中频繁穿插变道（俗称“画龙”）几乎省不了时间，却大幅增加追尾与盲区擦碰风险；除非临近转向出口，否则应稳守本车道。',
    },
    btdReference: 'BTD Chapter: Lane Discipline in Heavy Traffic',
    difficulty: 1,
    tags: ['heavy-traffic', 'weaving', 'defensive-driving'],
  },
  {
    id: 'KLO-012',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Drivers newly switching from left-hand-drive (LHD) cars to Singapore’s right-hand-drive (RHD) cars commonly misjudge lane centring in which way?',
      zh: '刚从左舵车（LHD）切换到新加坡右舵车（RHD）的驾驶员，在车道居中感上最容易出现哪种偏差？',
    },
    options: [
      {
        en: 'Drifting unintentionally too close to the left kerb or left-adjacent lane because their body sits on the right side of the cabin.',
        zh: '因为身体坐在驾驶室右侧，潜意识把身体对准车道偏左位置，导致左车轮过分贴近左侧路缘或侵占左邻车道。',
      },
      {
        en: 'Having zero blind spot on the front-left passenger side.',
        zh: '左前方副驾一侧完全没有任何视野盲区。',
      },
      {
        en: 'Automatically steering faster when turning left than right.',
        zh: '左转时方向盘转速会自动比右转更快。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'When transitioning from LHD to RHD, drivers instinctively place their own seat where they used to sit relative to the lane, pushing the bulk of the car leftward towards the kerb or cyclists.',
      zh: '习惯左舵的司机初开右舵车时，常下意识把自己的座位放在原先进车道偏左的位置，结果车身左半边大幅偏左，极易蹭到左侧路缘（Kerb）或挤到左侧骑行者。',
    },
    cnDriverTrap: {
      en: 'Classic China-to-SG RHD habit trap: consciously align your right thigh slightly right of the lane centre and check your left side mirror briefly to confirm your left wheels aren’t hugging the kerb!',
      zh: '中国老司机换右舵头号空间感陷阱：要记住自己坐在车厢右侧，多瞄一眼左后视镜确认左车身与路缘距离，谨防左侧蹭马路牙子！',
    },
    btdReference: 'BTD Chapter: Vehicle Control & Positioning',
    difficulty: 2,
    tags: ['rhd-adaptation', 'lane-centring', 'cn-trap'],
  },
  {
    id: 'KLO-013',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'What is the correct sequence of actions (MSB routine) before changing lanes or pulling out to overtake?',
      zh: '在变道或驶出超车之前，正确的标准观察与操作顺序（MSB 流程）是什么？',
    },
    options: [
      {
        en: 'Signal first, steer halfway across the line, then check your mirrors.',
        zh: '先打转向灯，方向盘切入一半车道线后再看后视镜。',
      },
      {
        en: 'Sound the horn twice, check the interior mirror only, and accelerate.',
        zh: '鸣笛两声，只看车内中央后视镜，然后加速变道。',
      },
      {
        en: 'Check mirrors, give the appropriate turn signal, check your blind spot over your shoulder, then manoeuvre smoothly.',
        zh: '先看后视镜，打出相应转向灯，转头检查肩部盲区，确认安全后平顺变道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Always follow Mirrors -> Signal -> Blind Spot -> Manoeuvre. Assess traffic in your mirrors first, signal early to inform others, glance over your shoulder to clear the blind spot, then steer smoothly.',
      zh: '变道与超车必须严格遵循“后视镜（Mirrors）→ 转向灯（Signal）→ 盲区（Blind Spot）→ 平顺操作”顺序，缺一不可。',
    },
    btdReference: 'BTD Chapter: Mirrors, Signal & Blind Spot',
    difficulty: 1,
    tags: ['msb', 'lane-change', 'blind-spot'],
  },
  {
    id: 'KLO-014',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why must you still turn your head briefly to check your blind spot even after checking both your interior and side mirrors?',
      zh: '为什么在观察完车内后视镜和外后视镜之后，变道前仍必须短暂转头检查盲区（Blind Spot）？',
    },
    options: [
      {
        en: 'Side mirrors reverse left and right images.',
        zh: '外后视镜会把左右方向颠倒显示。',
      },
      {
        en: 'Motorcycles or cars travelling alongside your rear quarter can fall completely outside the field of view of all mirrors.',
        zh: '行驶在你车尾侧后方象限的电单车或轿车，可能完全处于所有后视镜的可视范围之外。',
      },
      {
        en: 'Traffic Police cameras check head movement at every junction.',
        zh: '交警摄像头会在每个路口抓拍驾驶员是否转头。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Even properly adjusted mirrors leave blind-spot zones beside the left and right rear quarters of your car where a motorcyclist or adjacent car cannot be seen without a shoulder check.',
      zh: '即使后视镜调得再标准，车身左右后侧方仍存在镜面覆盖不到的扇形视觉盲区，新加坡路面上穿行的电单车极易藏在其中，必须转头侧看确认。',
    },
    btdReference: 'BTD Chapter: Blind Spots',
    difficulty: 1,
    tags: ['blind-spot', 'motorcyclists', 'msb'],
  },
  {
    id: 'KLO-015',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'In a Singapore right-hand-drive car, how should you check your blind spot right before moving into the lane on your right?',
      zh: '在新加坡驾驶右舵车准备向右变道前，应当如何检查右侧盲区？',
    },
    options: [
      {
        en: 'Lean all the way forward over the steering wheel and stare only into the right wing mirror.',
        zh: '上半身大幅前倾趴在方向盘上，只盯着右侧外后视镜看。',
      },
      {
        en: 'Turn fully around in your seat for three seconds while releasing your left hand.',
        zh: '松开左手，整个身体向后转过去盯着后窗看三秒钟。',
      },
      {
        en: 'Make a quick glance over your right shoulder while keeping your hands steady on the steering wheel.',
        zh: '双手稳握方向盘保持直线，快速向右肩后方瞥视一眼。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Check the right blind spot with a brief glance over your right shoulder, ensuring your hands do not pull the steering wheel while your head turns.',
      zh: '向右变道前应稳住方向盘防止车头随转头偏移，同时快速向右肩后方转头一瞥，确认右侧盲区无车或电单车。',
    },
    cnDriverTrap: {
      en: 'In China (LHD), overtaking on the left means checking your LEFT shoulder. In Singapore (RHD), overtaking is on the RIGHT — build the habit of checking your RIGHT shoulder before pulling out!',
      zh: '国内左舵超车习惯看左肩盲区；新加坡右舵向右超车要先看右肩盲区，驶回左道时也别忘看左肩盲区！',
    },
    btdReference: 'BTD Chapter: Blind Spots & Overtaking',
    difficulty: 2,
    tags: ['rhd-blind-spot', 'msb', 'cn-trap'],
  },
  {
    id: 'KLO-016',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why is checking the LEFT blind spot especially critical when moving from the middle lane into the leftmost lane in Singapore?',
      zh: '在新加坡从中间车道向左变入最左车道时，为什么转头检查“左侧盲区”尤为关键？',
    },
    options: [
      {
        en: 'Because in a right-hand-drive car, the passenger-side B/C-pillars create a wider blind zone where cyclists or undertaking motorcycles may be present.',
        zh: '因为右舵车的左侧（副驾侧）B柱/C柱离驾驶员更远，盲区更大，极易遮挡左侧骑行者或电单车。',
      },
      {
        en: 'Because left mirrors are optional on Class 3A cars in Singapore.',
        zh: '因为新加坡 3A 级自动挡轿车不强制安装左侧外后视镜。',
      },
      {
        en: 'Because vehicles in the leftmost lane always travel faster than Lane 1.',
        zh: '因为最左车道的车速永远比第1车道更快。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Sitting on the right means the left side of the vehicle is further away, producing a larger blind spot where cyclists, motorcycles, or cars emerging from slip roads can be hidden.',
      zh: '驾驶座位于右侧时，左后方副驾侧立柱遮挡角更宽，骑行者、左侧穿行的电单车或刚从辅道汇入的车辆很容易藏在左盲区里。',
    },
    btdReference: 'BTD Chapter: Blind Spots',
    difficulty: 2,
    tags: ['left-blind-spot', 'rhd-adaptation', 'cyclists'],
  },
  {
    id: 'KLO-017',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'You switch on your right turn indicator to move into the adjacent lane where cars are approaching fast. What legal right does your signal give you?',
      zh: '你打开右转向灯准备并入右侧车流较快的相邻车道。此时你的转向灯赋予你什么权利？',
    },
    options: [
      {
        en: 'Priority over vehicles in the right lane once your indicator has flashed three times.',
        zh: '只要转向灯闪烁满三次，右侧车道来车就必须依法让你先行。',
      },
      {
        en: 'Permission to edge your front wheel over the white line so the car behind must brake.',
        zh: '允许先把前轮探过白线，迫使后车减速让行。',
      },
      {
        en: 'No right of way at all — it only informs others of your intention, and you must wait for a safe gap.',
        zh: '没有任何优先通行权——打灯仅表达变道意图，你必须等待安全空档并让直行本道车辆先行。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Signalling NEVER gives you right of way. It merely warns other road users of your intention; you may change lanes only when you will not force approaching vehicles to swerve or brake.',
      zh: '打转向灯绝不等于拥有路权！信号仅用于告知他人你的意图，变道车辆必须礼让目标车道内正常行驶的车辆，绝不能强行挤入迫使后车急刹。',
    },
    btdReference: 'BTD Chapter: Signals & Lane Changing',
    difficulty: 1,
    tags: ['signals', 'right-of-way', 'lane-change'],
  },
  {
    id: 'KLO-018',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'When intending to change lanes or overtake, when should you switch on your direction indicator?',
      zh: '准备变道或超车时，应当在什么时候打开转向指示灯？',
    },
    options: [
      {
        en: 'At the exact instant you turn the steering wheel.',
        zh: '在转动方向盘的同一瞬间打开。',
      },
      {
        en: 'Well in advance (at least about 3 seconds before manoeuvring) without misleading other road users.',
        zh: '提前充足时间（至少在动作前约 3 秒）打灯，且确保不会误导其他道路使用者。',
      },
      {
        en: 'Only if there is a car within 5 metres behind you.',
        zh: '只有当后方 5 米内有车跟随时才需要打灯。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Signals must be given clearly and in good time — typically at least 3 seconds before changing course — so surrounding drivers and riders have time to react.',
      zh: '转向信号必须清晰且提前发出（通常至少提前约 3 秒），以便周围汽车和电单车有充足反应时间；边打轮边打灯等于无效信号。',
    },
    btdReference: 'BTD Chapter: Signals',
    difficulty: 1,
    tags: ['signals', 'timing', 'msb'],
  },
  {
    id: 'KLO-019',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why must you check that your turn indicator has cancelled immediately after completing a gentle lane change?',
      zh: '完成平缓变道后，为什么必须立即确认转向灯已经自动或手动回位关闭？',
    },
    options: [
      {
        en: 'Because ERP gantries charge higher rates if turn signals are active.',
        zh: '因为开启转向灯通过 ERP 龙门架会被多扣费。',
      },
      {
        en: 'Because leaving an indicator on for more than 15 seconds drains the car battery.',
        zh: '因为转向灯持续闪烁超过 15 秒会耗尽汽车电瓶。',
      },
      {
        en: 'Because gentle steering angles often do not auto-cancel the stalk, and a blinking indicator can mislead vehicles at upcoming side roads into pulling out in front of you.',
        zh: '因为小角度变道往往不会触发拨杆自动回位，持续闪烁的转向灯会误导前方支路车辆以为你要转弯而抢行驶出。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Slight steering inputs during lane changes rarely trip the self-cancelling mechanism. A forgotten left signal can trick a driver waiting at a side road into thinking you are turning in, causing a T-bone crash.',
      zh: '平缓变道时方向盘转角小，转向灯常常不会自动回弹关闭。若左转向灯一直亮着，前方支路等待驶出的司机会误以为你要左转进支路而直接起步，引发严重碰撞！',
    },
    btdReference: 'BTD Chapter: Signals — Cancelling Indicators',
    difficulty: 2,
    tags: ['signals', 'hazard-awareness'],
  },
  {
    id: 'KLO-020',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'After entering a three-lane road from the left, you need to move from Lane 3 to Lane 1 to turn right further ahead. How should you move across?',
      zh: '从左侧汇入一条三车道道路后，你需要从第3车道变到最右边的第1车道以便在前方路口右转，应当如何变道？',
    },
    options: [
      {
        en: 'Sweep diagonally across all lanes in one continuous movement while holding the right signal.',
        zh: '打着右转向灯，一口气斜穿两条车道直接切入第1车道。',
      },
      {
        en: 'Move one lane at a time, stabilising in the middle lane and repeating the full Mirrors-Signal-Blindspot check before entering Lane 1.',
        zh: '逐条车道依次变更：先安全并入中间车道摆正车身，重新完成“镜—灯—盲区”确认后再变入第1车道。',
      },
      {
        en: 'Slow to a crawl in Lane 3 until all three lanes are completely empty.',
        zh: '在第3车道减速到近乎停车，等三条车道完全没车再横穿过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never cut across multiple lanes in a single diagonal sweep. Complete one lane change, establish yourself briefly in the middle lane, and perform a fresh MSB check before the next lane change.',
      zh: '严禁一次性连续横跨多条车道！必须每次只变一条车道，在中间车道稳住后，再次检查后视镜、转向灯与右侧盲区，确认安全后再进入最右道。',
    },
    btdReference: 'BTD Chapter: Multi-Lane Changing',
    difficulty: 2,
    tags: ['multi-lane', 'msb', 'lane-change'],
  },
  {
    id: 'KLO-021',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'After overtaking a car on a dual carriageway, what is a reliable visual cue that you have left enough space to pull safely back into the left lane?',
      zh: '在双程分隔道路上超越一辆轿车后，通过什么可靠的视觉参考可以判断已拉开足够安全距离驶回左车道？',
    },
    options: [
      {
        en: 'As soon as your rear bumper passes the front door of the overtaken car.',
        zh: '只要你的后保险杠刚越过被超车辆的前车门即可变道。',
      },
      {
        en: 'Count two seconds after drawing level with the driver.',
        zh: '与被超车辆驾驶员并排后默数两秒即可切回。',
      },
      {
        en: 'When you can clearly see the entire front (both headlights) of the overtaken vehicle in your interior rear-view mirror.',
        zh: '当你在车内中央后视镜中能够完整看到被超车辆的整个车头（两侧前大灯）时。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Seeing the full front of the overtaken vehicle in your interior rear-view mirror ensures you will not cut in too closely and compromise their two-second following gap.',
      zh: '在车内中央后视镜里能完整看到后车整个前脸（两个大灯），说明纵向间距已较为充足，此时打左灯并检查左盲区后驶回，不会构成恶意“别车”或破坏后车安全距离。',
    },
    btdReference: 'BTD Chapter: Overtaking — Returning to Left Lane',
    difficulty: 2,
    tags: ['overtaking', 'mirrors', 'following-distance'],
  },
  {
    id: 'KLO-022',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Two lanes merge into a single lane ahead due to road layout. Traffic is moving slowly in both lanes. How should drivers merge?',
      zh: '前方因道路收窄由两条车道合并为一条车道，且两条车道车流均缓慢移动。驾驶员应当如何合流？',
    },
    options: [
      {
        en: 'Accelerate hard to close the gap so nobody from the merging lane can slot in ahead.',
        zh: '猛踩油门紧贴前车，绝不让隔壁并道车辆插进自己前面。',
      },
      {
        en: 'Adjust speed courteously, match gaps, and take turns merging safely one by one without forcing alongside.',
        zh: '平顺调整车速、留出空档，礼貌交替依次合流，不并排强挤。',
      },
      {
        en: 'Sound the horn continuously to assert priority.',
        zh: '持续按喇叭宣示自己的优先通行权。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'When lanes merge in slow traffic, courteous alternate merging (“zipper merge”) with clear signalling and safe spacing prevents side-swipe collisions and bottlenecks.',
      zh: '车道收窄慢速合流时，应提前打灯、主动控速留缝，像拉链一样礼貌交替并入，切忌斗气顶牛抢道。',
    },
    btdReference: 'BTD Chapter: Merging Traffic & Courtesy',
    difficulty: 1,
    tags: ['merging', 'courtesy', 'defensive-driving'],
  },
  {
    id: 'KLO-023',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'As a general rule on Singapore roads, on which side must you overtake another moving vehicle?',
      zh: '作为新加坡道路通行的一般准则，你应当从前车的哪一侧进行超车？',
    },
    options: [
      {
        en: 'On the right-hand side of the vehicle ahead.',
        zh: '从前车的右侧超车。',
      },
      {
        en: 'On the left-hand side of the vehicle ahead.',
        zh: '从前车的左侧超车。',
      },
      {
        en: 'On either side depending on which indicator you prefer to use.',
        zh: '左右两侧均可，取决于你个人习惯。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Because traffic keeps left in Singapore, overtaking is normally carried out on the RIGHT-hand side of the slower vehicle, except in specific permitted situations.',
      zh: '由于新加坡实行靠左行驶，标准超车方向是从慢车的右侧超越（仅在法定特定例外情形下才允许从左侧超越）。',
    },
    cnDriverTrap: {
      en: 'China’s 科目一 teaches “左超车” (overtake on the left). In Singapore, normal overtaking is “右超车” (overtake on the right)!',
      zh: '中国科目一口诀是“左超车”；新加坡完全相反，常规超车必须是“从右侧超车”！',
    },
    btdReference: 'BTD Chapter: Overtaking Rules',
    difficulty: 1,
    tags: ['overtaking', 'right-side', 'cn-trap'],
  },
  {
    id: 'KLO-024',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'The driver immediately ahead of you gives a clear right-turn signal and positions near the centre line waiting to turn right. May you pass on the left?',
      zh: '正前方的车辆已打出清晰的右转向灯，并靠向道路中心线等待右转。此时你可以从它的左侧通过吗？',
    },
    options: [
      {
        en: 'No, you must always come to a complete stop behind any right-turning car.',
        zh: '不可以，任何情况下都必须停在右转车辆正后方等待。',
      },
      {
        en: 'Yes, provided there is ample safe space on the left without mounting the kerb or illegally entering an active bus lane.',
        zh: '可以，前提是左侧有充足安全空间，且不会驶上路缘或违规闯入运营时段内的巴士道。',
      },
      {
        en: 'No, you should swing across into the oncoming right lane to pass around its right side.',
        zh: '不可以，你应当借对向车道从它的右侧绕过去。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'One explicit exception allowing you to pass on the left is when the driver ahead has signalled an intention to turn right and there is safe clearance on their left.',
      zh: '当前车明确打右转向灯准备右转且左侧留有安全通行宽度时，属于法定的“允许从左侧超越”例外情形（注意不可借此压上人行路缘或违规占用生效中的巴士专用道）。',
    },
    btdReference: 'BTD Chapter: When Overtaking on the Left is Permitted',
    difficulty: 2,
    tags: ['overtaking-left-exception', 'right-turn'],
  },
  {
    id: 'KLO-025',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'In congested traffic where vehicles are moving slowly in queues across all lanes, vehicles in your left lane happen to move slightly faster than the queue in the right lane. Is this considered illegal overtaking on the left?',
      zh: '在多车道拥堵缓行路段，所有车道都在排队慢行，你所在的左侧车道队列恰好比右侧车道队列移动稍快而超过右车，这算违法左侧超车吗？',
    },
    options: [
      {
        en: 'No — in slow-moving traffic queues, keeping in your lane when it moves faster than the right-hand queue is permitted.',
        zh: '不算违法——在排队缓行的拥堵车流中，保持在本车道随队前进超过右侧慢队是允许的。',
      },
      {
        en: 'Yes — you must brake so your bumper never passes any car in the right-hand lane.',
        zh: '算违法——你必须踩刹车减速，确保车头绝不超过右侧车道的任何车辆。',
      },
      {
        en: 'Only permitted if you sound your horn before passing each vehicle.',
        zh: '只有在每超过一辆车前鸣笛示意才允许。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Passing vehicles on your right is permitted when traffic is moving slowly in queues and your left-hand queue moves faster — provided you stay safely in your lane and do not weave.',
      zh: '当多车道处于排队缓行状态时，左侧队列比右侧队列走得快而自然超越属于合法例外，但严禁为了抢快在队列间来回穿插。',
    },
    btdReference: 'BTD Chapter: When Overtaking on the Left is Permitted',
    difficulty: 2,
    tags: ['overtaking-left-exception', 'traffic-queues'],
  },
  {
    id: 'KLO-026',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Under which of the following conditions is passing another vehicle on its LEFT permitted in Singapore?',
      zh: '在新加坡，下列哪种情况下允许从前车的“左侧”超越？',
    },
    options: [
      {
        en: 'On a one-way street with multiple lanes where traffic in the right lane is slower or preparing to turn right, and it is safe to pass in your left lane.',
        zh: '在多车道单行道（One-way street）上，右侧车道车流较慢或准备右转，你在左侧车道内可安全通行时。',
      },
      {
        en: 'On an expressway whenever a car in Lane 1 is travelling at 85 km/h and you want to pass at 100 km/h.',
        zh: '在快速公路上，第1车道车辆开 85 km/h，你想以 100 km/h 从左道加速绕过并切回时。',
      },
      {
        en: 'Using the paved expressway road shoulder when main lanes are jammed.',
        zh: '快速公路堵车时，借用铺装路肩从左侧快速通过。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Passing on the left is allowed on multi-lane one-way streets when safe, when the vehicle ahead signals a right turn, or in slow-moving traffic queues — never by speeding or using road shoulders.',
      zh: '新加坡允许从左侧超越的典型情形包括：①前车打灯准备右转；②拥堵排队缓行时左队略快；③多车道单行道安全通行时。绝不允许超速强行左侧反超（Undertaking）或借路肩超车。',
    },
    btdReference: 'BTD Chapter: When Overtaking on the Left is Permitted',
    difficulty: 2,
    tags: ['overtaking-left-exception', 'one-way-street'],
  },
  {
    id: 'KLO-027',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'On a free-flowing expressway, why is swooping into the left lane at high speed to undercut a slower car and cut back right (“undertaking”) extremely dangerous?',
      zh: '在车流顺畅的快速公路上，高速切入左车道从左侧反超前车再切回右道（俗称 Undertaking），为什么极其危险且违规？',
    },
    options: [
      {
        en: 'The driver ahead expects to move left after finishing their overtake and has a much larger blind spot on their left passenger side.',
        zh: '前车完成超车后正准备向左变回原道，且右舵车驾驶员对左侧副驾方向的盲区更大，极易与你发生高速碰撞。',
      },
      {
        en: 'Left lanes on Singapore expressways have rough gravel surfaces.',
        zh: '新加坡快速公路左车道都是粗糙碎石路面。',
      },
      {
        en: 'Speed cameras only monitor the leftmost lane.',
        zh: '测速摄像头只抓拍最左侧车道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In left-hand traffic, drivers in outer lanes routinely pull left after overtaking; high-speed undertaking puts you straight into their wider passenger-side blind spot right as they move left.',
      zh: '在靠左行驶体系中，右侧车辆超完车后会按规矩向左回道，且右舵车左后盲区很大；此时你高速从左侧钻过去，极易在对方回道瞬间发生惨烈撞击！',
    },
    btdReference: 'BTD Chapter: Overtaking Hazards',
    difficulty: 2,
    tags: ['undertaking', 'expressway', 'blind-spot'],
  },
  {
    id: 'KLO-028',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'At 8:30 AM on a Wednesday (not a public holiday), traffic in regular lanes is slow while the Normal Bus Lane on your left is empty. May you enter the bus lane to overtake slow cars?',
      zh: '周三早上 8:30（非公共假期），普通车道车流缓慢，而左侧的普通巴士专用道空无一车。你可以借用巴士道从左侧超车吗？',
    },
    options: [
      {
        en: 'Yes, if you stay inside the bus lane for less than 50 metres.',
        zh: '可以，只要在巴士道内行驶不超过 50 米即可。',
      },
      {
        en: 'No — Normal Bus Lanes operate Mon–Fri 7:30 AM–9:30 AM and 5:00 PM–8:00 PM, and private cars are strictly prohibited from using them to overtake.',
        zh: '严禁驶入——普通巴士道在周一至周五 7:30–9:30 及 17:00–20:00 生效，私家车绝不可借道超车。',
      },
      {
        en: 'Yes, as long as no public bus is visible in your rear-view mirror.',
        zh: '可以，只要后视镜里看不到公共巴士就没问题。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'During operational hours (Mon–Fri 7:30 AM–9:30 AM & 5:00 PM–8:00 PM, excluding public holidays), private vehicles must not enter a solid-line Normal Bus Lane to bypass congestion.',
      zh: '在普通巴士专用道生效时段（周一至周五 7:30–9:30 及 17:00–20:00，公共假期除外），私家车严禁跨实线驶入巴士道超车或绕堵。',
    },
    btdReference: 'BTD Chapter: Bus Lanes & Overtaking',
    visualId: 'marking-bus-lane-normal',
    difficulty: 2,
    tags: ['bus-lane', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-029',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Traffic on an expressway slows down ahead of an exit. Can you drive onto the paved road shoulder on the far left to pass the queue and reach your exit?',
      zh: '快速公路出口前方出现排队缓行，为了赶去前方的出口，你可以驶上最左侧的路肩（Road Shoulder）超越排队车流吗？',
    },
    options: [
      {
        en: 'Yes, if the exit is within 100 metres and your left signal is on.',
        zh: '可以，只要距离出口不足 100 米且打着左转向灯即可。',
      },
      {
        en: 'Yes, provided your speed does not exceed 40 km/h.',
        zh: '可以，只要车速不超过 40 km/h 即可。',
      },
      {
        en: 'No — driving or overtaking on the expressway road shoulder is a serious offence that endangers broken-down vehicles and blocks ambulances.',
        zh: '绝对不可以——在快速公路路肩行驶或超车属严重违法，极易撞上故障停靠车辆并堵塞救护车生命通道。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The expressway road shoulder is strictly reserved for emergency breakdowns and emergency vehicles. Using it to bypass queues carries heavy fines and demerit points.',
      zh: '快速公路路肩仅限车辆紧急故障停靠及紧急救援车辆通行，借路肩超车排队在新加坡面临重罚与高额扣分。',
    },
    btdReference: 'BTD Chapter: Expressway Rules — Road Shoulder',
    difficulty: 1,
    tags: ['road-shoulder', 'expressway', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-030',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'A van in the right-hand lane slows down and stops just before a pedestrian crossing. Your left-hand lane looks clear directly ahead of your bonnet. What MUST you do?',
      zh: '右侧车道的一辆厢式货车在人行横道前减速停下，而你所在的左侧车道车头正前方看似空旷。此时你必须怎么做？',
    },
    options: [
      {
        en: 'Slow down and prepare to stop — NEVER overtake a vehicle stopped or slowing at a pedestrian crossing, as a pedestrian hidden by the van may be crossing into your lane.',
        zh: '立即减速并准备停车——严禁在人行横道前超越正在减速或停下的车辆，货车极可能挡住了正迈向你车道的行人！',
      },
      {
        en: 'Maintain your speed and pass quickly before any pedestrian reaches your lane.',
        zh: '保持原速快速通过，赶在行人走到你车道前驶过。',
      },
      {
        en: 'Sound your horn loudly while passing the van so pedestrians step back.',
        zh: '一边长按喇叭警告行人退回，一边从货车左侧超车通过。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A stopped high-sided vehicle next to a crossing screens pedestrians walking across from your right. Overtaking a stopped or leading vehicle at a pedestrian crossing is lethal and strictly illegal.',
      zh: '经典的“鬼探头/视线遮挡”致命场景！右侧大车停在斑马线前，极大概率是在礼让从右往左过马路的行人；在人行横道区域超越停驶或领头车辆既严重违法又极易撞人。',
    },
    btdReference: 'BTD Chapter: Pedestrian Crossings & Overtaking Prohibitions',
    visualId: 'scenario-zebra-belisha-beacon',
    difficulty: 2,
    tags: ['pedestrian-crossing', 'screened-pedestrian', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-031',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Ahead of you near a side-road junction, a long container trailer swings slightly towards the right lane while its LEFT turn indicator is flashing. What should you do?',
      zh: '在靠近支路路口时，前方一辆加长集装箱拖车打着“左转向灯”，但车身却略微向右车道外摆。你应该怎么做？',
    },
    options: [
      {
        en: 'Accelerate into the space opening up on its left side to pass before it turns.',
        zh: '趁它左侧空出大片位置，立即加速从它左侧钻过去。',
      },
      {
        en: 'Assume the driver hit the wrong signal stalk and overtake closely on its right.',
        zh: '认为司机打错了转向灯，紧贴其右侧超车。',
      },
      {
        en: 'Stay well behind the trailer and NEVER try to overtake on its left — long vehicles swing wide to clear the left corner and will crush anything on their inside!',
        zh: '稳稳留在拖车后方安全距离外，绝不从左侧抢超——加长车左转前常需借右外摆以避开路角，内轮差会瞬间挤压左侧车辆！',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Long heavy vehicles frequently swing wide to the right before turning left so their rear trailer wheels clear the kerb. Never squeeze into the left-side gap (the lethal “inner wheel difference” blind spot).',
      zh: '大型加长货车左转弯时为了防止后轮压上左侧路缘，车头往往需要先向右借道外摆；此时钻入其左侧空隙会直接陷入致命的“内轮差”盲区！',
    },
    btdReference: 'BTD Chapter: Heavy & Long Vehicles',
    difficulty: 2,
    tags: ['long-vehicle', 'blind-spot', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-032',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'You catch up to a cyclist riding along the left edge of your lane, while oncoming traffic is temporarily blocking you from moving right. What should you do?',
      zh: '你追上本车道左缘正常骑行的脚踏车骑士，但此时对向有来车，暂时无法向右借道。你应该怎么做？',
    },
    options: [
      {
        en: 'Squeeze past closely within the same lane as long as your mirror clears their handlebar by 20 cm.',
        zh: '只要后视镜离车把还有 20 厘米，就直接在本车道内贴身挤过去。',
      },
      {
        en: 'Slow down, stay patiently behind the cyclist at a safe distance, and wait until oncoming traffic clears so you can overtake with at least 1.5 metres clearance.',
        zh: '减速并耐心跟在骑行者后方保持安全距离，等待对向无车后再向右留出至少 1.5 米横向间距安全超车。',
      },
      {
        en: 'Sound a long blast on your horn so the cyclist dismounts onto the grass verge.',
        zh: '长按喇叭催促骑行者下车推到草坪上让路。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Singapore guidelines require at least 1.5 metres of lateral passing clearance when overtaking cyclists. If oncoming traffic prevents giving safe room, hold back patiently behind the cyclist.',
      zh: '新加坡规定超越脚踏车必须留出至少 1.5 米的横向安全间距！若对向有车无法留足间距，必须减速跟在后方耐心等待，严禁贴身强超或鸣笛惊吓骑行者。',
    },
    btdReference: 'BTD Chapter: Sharing the Road with Cyclists',
    difficulty: 2,
    tags: ['cyclists', '1.5m-clearance', 'overtaking'],
  },
  {
    id: 'KLO-033',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'What is strictly prohibited once your vehicle enters the road section painted with white zig-zag lines approaching a pedestrian crossing?',
      zh: '当车辆驶入人行横道前方画有白色锯齿线（White Zig-Zag Lines）的路段时，下列哪项行为被严格禁止？',
    },
    options: [
      {
        en: 'Overtaking the leading moving or stationary vehicle, as well as parking or waiting within the zig-zag zone.',
        zh: '超越前方的领头行驶车辆或停靠车辆，以及在白色锯齿线区域内停车或等候。',
      },
      {
        en: 'Shifting down to a lower gear while slowing down.',
        zh: '在减速过程中降入低速挡。',
      },
      {
        en: 'Checking your interior rear-view mirror before braking.',
        zh: '在踩刹车前观察车内后视镜。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Within white zig-zag markings at pedestrian crossings, both stopping/parking (except to yield to pedestrians or traffic ahead) and overtaking the leading vehicle are strictly forbidden.',
      zh: '人行横道前后的白色锯齿线区域内有两大铁律：严禁停放/临时上下客（礼让行人除外），且严禁超越最前方的车辆，以确保行人视线不被遮挡。',
    },
    btdReference: 'BTD Chapter: Pedestrian Crossing Zig-Zag Markings',
    visualId: 'marking-white-zig-zag-crossing',
    difficulty: 2,
    tags: ['white-zig-zag', 'overtaking-prohibited', 'pedestrian-crossing'],
  },
  {
    id: 'KLO-034',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why is overtaking strictly prohibited when approaching the brow (crest) of a hill on a two-way road?',
      zh: '在双向道路上接近坡顶（Brow of a hill）时，为什么严禁超车？',
    },
    options: [
      {
        en: 'Your engine loses fuel pressure when climbing steep gradients.',
        zh: '上坡时发动机燃油压力会下降。',
      },
      {
        en: 'The crest blocks your forward view of oncoming vehicles climbing from the opposite side, risking a high-speed head-on collision.',
        zh: '坡顶完全遮挡了你观察坡另一侧对向来车的视线，借道超车极易引发迎头相撞。',
      },
      {
        en: 'Speed limits automatically drop to 20 km/h on all hills.',
        zh: '所有坡道自动适用 20 km/h 限速。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Approaching the crest of a hill creates a blind summit where oncoming vehicles are invisible until the last split second. Never pull into the opposing lane near a hill crest.',
      zh: '接近坡顶存在严重的纵向视线盲区，对向爬坡来车直到最后一刻才会突然出现，此时借对向车道超车等同于盲开迎头撞击。',
    },
    btdReference: 'BTD Chapter: Places Where Overtaking is Prohibited',
    difficulty: 1,
    tags: ['hill-crest', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-035',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'You are stuck behind a slow lorry approaching a sharp bend on a single-carriageway two-way road. What should you do?',
      zh: '在单幅双向道路上接近急弯时，你被一辆慢速罗厘压在后面，此时应当怎么做？',
    },
    options: [
      {
        en: 'Edge across the centre line just enough to peek around the lorry while rounding the bend.',
        zh: '在过弯时压过中心线探出半个车头绕过货车观察。',
      },
      {
        en: 'Overtake briskly while sounding your horn continuously to warn hidden oncoming traffic.',
        zh: '一边连续按喇叭提醒弯道对向看不见的来车，一边猛踩油门超车。',
      },
      {
        en: 'Hold back in your left lane behind the lorry until you have completely cleared the bend and can see a long stretch of clear road ahead.',
        zh: '老实留在左侧车道跟在货车后方，直到完全驶出弯道并确认前方拥有足够长的清晰视野后再考虑超车。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Never overtake on or approaching a blind bend. Sounding your horn does not prevent a head-on crash with fast oncoming traffic around the corner; wait until the road straightens out.',
      zh: '在弯道或接近视线受阻的转弯处严禁超车，按喇叭并不能消除对向来车高速过弯相撞的风险，必须等完全出弯且前方视野清晰畅通后再超车。',
    },
    btdReference: 'BTD Chapter: Places Where Overtaking is Prohibited',
    difficulty: 1,
    tags: ['bend', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-036',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why must you NOT overtake another vehicle just before or within a road junction?',
      zh: '为什么在接近道路交叉口或在路口范围内严禁超车？',
    },
    options: [
      {
        en: 'Vehicles may unexpectedly emerge from side roads, or the vehicle you are overtaking may suddenly turn right across your path.',
        zh: '支路可能随时有车汇出，且被超车辆也可能在路口突然右转横切你的路线。',
      },
      {
        en: 'Road surfaces at junctions are made of unpainted concrete.',
        zh: '路口的路面全部由未上漆的水泥铺成。',
      },
      {
        en: 'Traffic lights turn red automatically whenever two cars pass side by side.',
        zh: '两车并排通过路口时红绿灯会自动变红。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At junctions, cross-traffic may pull out looking only for left-lane traffic, and the vehicle ahead may turn right across your overtaking path. Overtaking at junctions is prohibited.',
      zh: '在路口超车风险极高：前车可能突然右转与右侧超车的你相撞，两侧支路驶出的车辆也往往被被超车遮挡视线，因此路口严禁超车。',
    },
    btdReference: 'BTD Chapter: Places Where Overtaking is Prohibited',
    difficulty: 1,
    tags: ['junction', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-037',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'On a two-way road divided by double continuous white centre lines, a tractor ahead is travelling at 25 km/h. May you cross the double white lines to overtake it?',
      zh: '在画有中央双白实线的双向道路上，前方一辆拖拉机仅以 25 km/h 慢行。你可以跨越双白实线超车吗？',
    },
    options: [
      {
        en: 'Yes, whenever the vehicle ahead travels slower than 30 km/h.',
        zh: '可以，只要前车车速低于 30 km/h 就允许跨线。',
      },
      {
        en: 'No — you must not cross or straddle double continuous white lines to overtake moving vehicles.',
        zh: '不可以——严禁压越或跨过双白实线去超越行驶中的车辆。',
      },
      {
        en: 'Yes, if no Traffic Police officer is in sight.',
        zh: '可以，只要视线内没有交警执勤即可。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Double continuous white lines mark hazardous stretches with restricted visibility; crossing or straddling them to overtake moving traffic is strictly prohibited.',
      zh: '双白实线施画在视线不良或高危路段，像一堵无形的墙，任何行驶车辆均严禁压线或越线超车。',
    },
    btdReference: 'BTD Chapter: Road Markings & Overtaking',
    difficulty: 1,
    tags: ['double-white-lines', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-038',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Which of the following locations is a place where overtaking is STRICTLY PROHIBITED under the Highway Code?',
      zh: '根据新加坡《公路法典》（Highway Code），下列哪个地点严禁超车？',
    },
    options: [
      {
        en: 'Approaching a narrow bridge or roadworks where lanes narrow.',
        zh: '接近窄桥（Narrow Bridge）或车道收窄的道路施工区时。',
      },
      {
        en: 'Along a straight dual carriageway divided by broken white lane lines.',
        zh: '在由白色虚线分隔车道的笔直双程分隔干道上。',
      },
      {
        en: 'On an uphill three-lane expressway stretch with a dedicated climbing lane.',
        zh: '在设有爬坡多车道的三车道快速公路笔直路段上。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Overtaking is strictly prohibited at narrow bridges, roadworks bottlenecks, bends, hill crests, junctions, and pedestrian crossings.',
      zh: '窄桥、施工瓶颈路段、弯道、坡顶、交叉路口及人行横道均属于《公路法典》明令严禁超车的地点。',
    },
    btdReference: 'BTD Chapter: Places Where Overtaking is Prohibited',
    difficulty: 1,
    tags: ['narrow-bridge', 'roadworks', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-039',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Just as you think about overtaking a slow van ahead, your mirror check shows the car behind you has already signalled right and pulled out to overtake both of you. What must you do?',
      zh: '当你刚打算超越前方的慢速货车时，从后视镜发现你身后的轿车已经打右灯并驶出右侧车道准备超越你们两辆车。你必须怎么做？',
    },
    options: [
      {
        en: 'Signal right quickly and pull out first since you are closer to the van.',
        zh: '抢先打右灯切出去，因为你离前车更近、排在前面。',
      },
      {
        en: 'Hold your position in the left lane, do NOT signal right or pull out, and wait until the overtaking vehicle behind has completely passed.',
        zh: '保持在左侧本车道内，不要打右灯或向外挤，耐心等后方正在超车的车辆完全通过后再做打算。',
      },
      {
        en: 'Accelerate hard to close the gap behind the van so the car behind cannot merge.',
        zh: '猛踩油门贴紧前车车尾，不给后车留任何并入空隙。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never pull out to overtake when a vehicle behind has already started overtaking you. Stay left, maintain a safe gap ahead, and let them complete their manoeuvre first.',
      zh: '当后车已经开始超车动作时，严禁抢先向外变道超车！这也是“先看后视镜再打灯”的核心原因——必须保持靠左并留出前方安全空档让后车先完成超越。',
    },
    btdReference: 'BTD Chapter: Overtaking — Mirror Checks First',
    difficulty: 2,
    tags: ['overtaking', 'mirrors', 'being-overtaken'],
  },
  {
    id: 'KLO-040',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'A line of three cars ahead has stopped behind a roadworks flagman holding a “STOP” paddle. The opposing lane looks momentarily empty. What must you do?',
      zh: '前方有三辆车停在举着“STOP”牌的道路施工指挥员前等候，此时对向车道看似暂时无车。你必须怎么做？',
    },
    options: [
      {
        en: 'Join the back of the queue patiently and never overtake vehicles stopped for roadworks controls.',
        zh: '耐心停在车队末尾排队等候，绝不超越因施工管制而停下的车队。',
      },
      {
        en: 'Overtake the stopped queue briskly before opposing traffic is released.',
        zh: '趁对向车流还没放行，加速超越停着的车队冲过去。',
      },
      {
        en: 'Drive along the left footpath to bypass the flagman.',
        zh: '借左侧人行道绕过施工指挥员。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Overtaking a queue stopped at roadworks or temporary traffic controls will bring you head-on into single-lane shuttle traffic released from the other end or endanger workers.',
      zh: '施工单线交替放行区对向随时已有车辆获准驶入，超越停靠等待的车队会引发正面迎头相撞并危及施工人员安全，必须依次排队。',
    },
    btdReference: 'BTD Chapter: Roadworks & Overtaking Prohibitions',
    difficulty: 1,
    tags: ['roadworks', 'queue', 'overtaking-prohibited'],
  },
  {
    id: 'KLO-041',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why must you exercise extra caution — and avoid overtaking if in any doubt — on an unlit two-way road at night?',
      zh: '夜间在没有路灯照明的双向道路上行驶时，为什么必须格外谨慎，稍有拿不准就绝不超车？',
    },
    options: [
      {
        en: 'In darkness, it is much harder to judge the true distance and approaching speed of oncoming headlights, and unlit hazards or cyclists may lie ahead.',
        zh: '黑暗中极难准确判断对向车灯的真实距离与接近速度，且前方可能存在未亮灯的障碍物或骑行者。',
      },
      {
        en: 'Overtaking is legally banned across all Singapore roads between 7:00 PM and 7:00 AM.',
        zh: '新加坡法律禁止在晚 7 点至早 7 点之间在任何道路超车。',
      },
      {
        en: 'Car engines produce 30% less power after sunset.',
        zh: '日落后汽车发动机功率会下降 30%。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At night, depth perception based solely on oncoming headlights is deceptive — a fast motorcycle or car with one faulty headlight can be far closer than it appears. When in doubt, do not overtake.',
      zh: '夜间仅凭对向灯光很难精准判断来车距离和车速（甚至可能是坏了一只大灯的轿车或快速电单车）。BTT 核心原则：只要有一丝不确定（If in doubt, do not overtake），绝不超车！',
    },
    btdReference: 'BTD Chapter: Night Driving & Overtaking',
    difficulty: 2,
    tags: ['night-driving', 'overtaking', 'judgement'],
  },
  {
    id: 'KLO-042',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Once you have confirmed it is completely safe and legal to overtake a slow vehicle on a two-way road, how should you execute the overtake?',
      zh: '在双向道路上确认完全安全且合法可以超越慢车后，应当怎样执行超车动作？',
    },
    options: [
      {
        en: 'Creep past at just 2 km/h faster than the other vehicle so you spend 30 seconds in the oncoming lane.',
        zh: '仅以比前车快 2 km/h 的速度慢吞吞并排磨蹭，在对向车道停留半分钟。',
      },
      {
        en: 'Select a suitable gear if necessary and overtake briskly and smoothly (within the speed limit) so you minimise time spent in the opposing lane.',
        zh: '必要时选用合适挡位，在法定限速内果断、平顺地完成超越，尽量缩短借用对向车道的时间。',
      },
      {
        en: 'Exceed the road speed limit by 30 km/h since overtaking is exempt from speed limits.',
        zh: '超速 30 km/h 猛冲过去，因为超车时不受道路最高限速约束。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Overtaking on a two-way road should be completed briskly (selecting a lower gear if needed for responsive acceleration) without exceeding the legal speed limit, minimising exposure in the oncoming lane.',
      zh: '借对向车道超车切忌长时间与被超车并排磨蹭，应选用合适挡位果断平顺超越以缩短逆向借道时间；但请注意：超车同样不得超过该路段的法定最高限速！',
    },
    btdReference: 'BTD Chapter: Safe Overtaking Technique',
    difficulty: 2,
    tags: ['overtaking-technique', 'speed-limit', 'gears'],
  },
  {
    id: 'KLO-043',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Why is tailgating right behind a high-sided lorry BEFORE pulling out to overtake on a two-way road a poor and dangerous habit?',
      zh: '在双向道路准备超越大型厢式罗厘前，为什么紧贴货车车尾跟车是非常危险且错误的做法？',
    },
    options: [
      {
        en: 'Close tailgating severely blocks your forward angle of view down the oncoming lane and leaves no space to accelerate smoothly before pulling out.',
        zh: '跟得太近会被宽大的货车车厢完全挡住观察对向车道的视线角度，也失去了变道前平顺提速的空间。',
      },
      {
        en: 'Lorry exhaust fumes disable your turn signal bulbs.',
        zh: '货车尾气会导致你的转向灯灯泡失灵。',
      },
      {
        en: 'Tailgating makes the lorry heavier due to aerodynamic suction.',
        zh: '紧贴车尾产生的气流吸力会让货车变重。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Staying at a safe following distance behind a large vehicle actually gives you a much earlier, wider sightline past its right side to check oncoming traffic before committing.',
      zh: '离大货车越近，前方视野被遮挡得越死，往往要半个车身探入对向车道才能看清对面来车；保持安全跟车距离反而能提前获得更开阔的观察视角。',
    },
    btdReference: 'BTD Chapter: Overtaking Large Vehicles',
    difficulty: 2,
    tags: ['tailgating', 'visibility', 'overtaking'],
  },
  {
    id: 'KLO-044',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Halfway through starting an overtake on a two-way road, you realise an oncoming car is approaching much faster than you thought. What is the safest immediate action?',
      zh: '在双向道路刚驶出准备超车到一半时，突然发现对向来车速度远超预期、距离迅速拉近。此时最安全的应急操作是什么？',
    },
    options: [
      {
        en: 'Floor the accelerator and flash high beams to force the oncoming car onto its kerb.',
        zh: '油门踩到底并闪远光灯，逼迫对向来车避让到路肩上。',
      },
      {
        en: 'Abort the overtake immediately: ease off/brake smoothly and pull safely back into the left lane behind the vehicle you were trying to pass.',
        zh: '立即放弃超车：平顺收油/制动减速，安全退回原左侧车道、回到被超车辆后方。',
      },
      {
        en: 'Swerve onto the far-right footpath on the opposing side of the road.',
        zh: '猛打方向盘冲上对向车道最右侧的人行道避险。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'If an overtake turns out to be unsafe, abort promptly by slowing down smoothly and slotting back behind the vehicle in the left lane rather than gambling on a head-on squeeze.',
      zh: '发现超车条件不足时切忌硬拼赌命！最稳妥的保命操作是立即减速放弃超车，平顺退回原车道跟在前车后面。',
    },
    btdReference: 'BTD Chapter: Overtaking — Aborting Safely',
    difficulty: 2,
    tags: ['aborting-overtake', 'emergency-judgement'],
  },
  {
    id: 'KLO-045',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'What is your legal and safe duty when another driver is overtaking your vehicle on your right?',
      zh: '当其他车辆正在从你的右侧超越你时，你应履行的安全与法定义务是什么？',
    },
    options: [
      {
        en: 'Accelerate slightly to test whether they really need to overtake.',
        zh: '稍微踩点油门提速，看看对方是不是真的有必要超车。',
      },
      {
        en: 'Do NOT speed up; keep well to the left and maintain or slightly reduce speed so they can pass quickly and safely.',
        zh: '绝不加速；保持靠左行驶，维持原速或适当略微收油减速，让对方安全迅速地完成超越。',
      },
      {
        en: 'Move close to the centre line so they can see your side mirror clearly.',
        zh: '向道路中心线靠拢，好让对方看清你的外后视镜。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Under Singapore traffic rules, you must NEVER increase speed while being overtaken. Keep well left and ease off if needed so the overtaking car spends minimal time exposed.',
      zh: '被超车时严禁加速斗气阻挠！必须稳靠左侧行驶，维持或略微降低车速，协助超车车辆尽快安全并回。',
    },
    btdReference: 'BTD Chapter: Being Overtaken',
    difficulty: 1,
    tags: ['being-overtaken', 'keep-left'],
  },
  {
    id: 'KLO-046',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'A car overtaking you on a two-way road misjudges oncoming traffic and urgently signals left to cut in ahead of you. How should you respond?',
      zh: '在双向道路上超越你的一辆车误判了对向来车距离，紧急打左转向灯试图挤入你车头前方避险。你应当如何应对？',
    },
    options: [
      {
        en: 'Ease off the accelerator and brake smoothly to open up space ahead of you so they can merge in and avoid a head-on crash.',
        zh: '立即收油并平顺减速刹车，主动在车头前方让出充足空档，帮助其并入以避免迎头相撞惨剧。',
      },
      {
        en: 'Speed up to block them because they made a reckless mistake.',
        zh: '加速顶上去堵死空隙，因为是对方违规误判在先。',
      },
      {
        en: 'Slam your brakes to an emergency lock-up in the middle of the lane.',
        zh: '在车道中央一脚把刹车踩死停住。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Defensive driving prioritises preventing collisions even when another driver makes an error. Slowing smoothly creates a life-saving escape gap and avoids a multi-car pile-up involving you.',
      zh: '防御性驾驶的核心是“即便别人犯错，也要避免事故波及大家”。平顺减速让出空档不仅能救对方与对向无辜车辆一命，也能防止两车在你车头旁对撞后殃及你自己。',
    },
    btdReference: 'BTD Chapter: Defensive Driving — Being Overtaken',
    difficulty: 2,
    tags: ['being-overtaken', 'defensive-driving'],
  },
  {
    id: 'KLO-047',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'While you are in Lane 1 overtaking a row of slower cars on an expressway, a faster car approaches closely behind and flashes its headlights. What should you do?',
      zh: '当你在快速公路第1车道正在超越一排慢车时，后方一辆快车紧逼上来并闪大灯催促。你应该怎么做？',
    },
    options: [
      {
        en: 'Tap your brake pedal repeatedly (“brake-check”) to warn the tailgater to back off.',
        zh: '连续点踩刹车（“点刹警告”）教训后方跟车太近的司机。',
      },
      {
        en: 'Stay calm, complete overtaking the adjacent car safely without speeding, then check your left mirror and blind spot, signal left, and yield Lane 1.',
        zh: '保持冷静，在不超速的前提下安全超越旁车，随后观察左镜与左盲区、打左灯，平顺让出第1车道。',
      },
      {
        en: 'Swerve left immediately between two closely spaced lorries without checking your blind spot.',
        zh: '不看盲区立即猛向左打方向盘钻进两辆货车之间的窄缝。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never brake-check a tailgater or panic-swerve into an unsafe gap. Finish passing calmly, perform full MSB checks, and move left promptly so the faster vehicle can pass.',
      zh: '切勿斗气踩“点刹”（极易引发高速追尾且涉嫌危险驾驶），也不要慌乱盲目急切左道。应保持冷静完成超越后，按标准流程安全向左变道让行。',
    },
    btdReference: 'BTD Chapter: Expressway Courtesy & Tailgaters',
    difficulty: 2,
    tags: ['lane-1', 'tailgater', 'defensive-driving'],
  },
  {
    id: 'KLO-048',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'In slow-moving multi-lane traffic, you notice motorcyclists riding along the lane line on your right (filtering). What should you do?',
      zh: '在缓行的多车道车流中，你从右后视镜注意到有电单车正沿着你右侧的车道线穿行（Filtering）。你应该怎么做？',
    },
    options: [
      {
        en: 'Keep a steady, predictable course well within your lane (slightly left if safe) and always check mirrors and blind spots carefully before any steering adjustment.',
        zh: '在本车道内保持平稳可预期的行驶轨迹（安全前提下可略微偏左留出余量），任何微调方向或变道前务必仔细看镜查盲区。',
      },
      {
        en: 'Steer towards the right lane marking to block motorcycles from passing.',
        zh: '故意把车身往右侧车道线上贴，堵住电单车不让过。',
      },
      {
        en: 'Open your driver’s door slightly at red lights to stretch your leg.',
        zh: '等红灯时顺手推开一点右侧驾驶室车门透气伸腿。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Motorcyclists frequently filter between slow queues in Singapore. Hold a steady line, never block them spitefully, and double-check mirrors and blind spots before changing lanes or opening doors.',
      zh: '新加坡路面上电单车在慢速车流间穿行非常普遍。汽车驾驶员应保持轨迹平稳、切勿恶意挤占，变道或开车门前务必确认镜子与盲区！',
    },
    btdReference: 'BTD Chapter: Sharing the Road with Motorcyclists',
    difficulty: 2,
    tags: ['motorcyclists', 'lane-filtering', 'blind-spot'],
  },
  {
    id: 'KLO-049',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'On a wet expressway during heavy rain, a large express coach is overtaking you in the lane on your right. What hazards should you anticipate?',
      zh: '大雨天在湿滑的快速公路上，一辆大型长途巴士正从右侧车道超越你。你应当提前预判并应对哪些风险？',
    },
    options: [
      {
        en: 'Your headlights automatically switching off from moisture.',
        zh: '湿气会导致前大灯自动熄灭。',
      },
      {
        en: 'Complete silence inside the cabin causing drowsiness.',
        zh: '车厢内突然变得完全安静导致犯困。',
      },
      {
        en: 'Sudden heavy water spray blinding your windscreen and side wind buffeting — switch wipers to high speed early and grip the steering wheel firmly while keeping left.',
        zh: '大巴轮胎激起的浓重水雾瞬间糊住前挡风玻璃以及侧向气流冲击——应提前把雨刷调至高速挡，双手稳握方向盘并保持靠左。',
      },
    ],
    correctIndex: 2,
    explanation: {
      en: 'Large vehicles throw dense sheets of spray onto your windscreen and generate aerodynamic push/pull gusts. Turn wipers to high speed BEFORE they pass alongside and hold steering steady.',
      zh: '雨天大型客货车超车时会掀起剧烈水雾令你短暂“致盲”，同时伴随侧向横风推吸力。应在它并排前提前开大雨刷档位，双手稳握方向盘平顺控车。',
    },
    btdReference: 'BTD Chapter: Driving in Rain & Being Overtaken',
    difficulty: 2,
    tags: ['rain', 'water-spray', 'heavy-vehicle'],
  },
  {
    id: 'KLO-050',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'A slow lorry driver ahead extends their right arm out of the window and waves forward-and-backward to indicate they are ready to be overtaken. Who is legally responsible for ensuring the road ahead is safe?',
      zh: '前方慢速货车司机将右臂伸出窗外前后摆动，做手势示意“你可以超我了”。此时由谁承担确认前方道路安全的法律责任？',
    },
    options: [
      {
        en: 'The lorry driver who gave the hand signal.',
        zh: '发出让超手势的货车司机承担全部责任。',
      },
      {
        en: 'You alone — never overtake blindly on another driver’s signal without verifying independently that the road ahead and behind is completely clear.',
        zh: '完全由你自己承担——绝不能盲信前车手势，必须亲自独立确认前后方路况百分之百安全后才能超车。',
      },
      {
        en: 'Responsibility is split 50/50 under the Highway Code.',
        zh: '根据《公路法典》，双方各承担 50% 责任。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'A “ready to be overtaken” hand signal only means the driver ahead knows you are there and won’t speed up. You remain 100% legally responsible for verifying oncoming traffic and blind spots before overtaking.',
      zh: '前车司机的“可超车”右臂手势仅代表他已知晓你在后方且不会加速，但你作为超车方承担 100% 的安全核实义务，必须亲自看清对向无车及后方无车后再行动。',
    },
    btdReference: 'BTD Chapter: Driver Hand Signals & Overtaking Responsibility',
    difficulty: 2,
    tags: ['hand-signal', 'overtaking-responsibility'],
  },
  {
    id: 'KLO-051',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Which reversing manoeuvre at a T-junction between a minor side road and a busy main road is STRICTLY PROHIBITED in Singapore?',
      zh: '在支路（Minor Road）与繁忙主干道（Main Road）交汇的丁字路口，下列哪种倒车操作在新加坡被严格禁止？',
    },
    options: [
      {
        en: 'Reversing from a minor side road out into a main road.',
        zh: '从支路倒车驶出进入主干道。',
      },
      {
        en: 'Driving forward out of a minor road after giving way to main-road traffic.',
        zh: '让行主路车辆后，车头朝前从支路驶入主干道。',
      },
      {
        en: 'Stopping at the Give Way line before turning left onto the main road.',
        zh: '在让路线前停稳观察后再左转汇入主干道。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The Highway Code strictly forbids reversing from a side road out into a main road because your rear end enters fast-moving traffic long before your driver’s seat has a clear view.',
      zh: '新加坡《公路法典》明确严禁“从支路倒车进入主路”！因为车尾先探入快速车流时，驾驶员视线被两侧遮挡极易引发碰撞。（高频必考题！）',
    },
    btdReference: 'BTD Chapter: Reversing Rules',
    difficulty: 1,
    tags: ['reversing', 'side-road', 'main-road'],
  },
  {
    id: 'KLO-052',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'You are on a main road and need to use an empty quiet side road to turn your vehicle around so you face the opposite direction. Which way is safer and legal?',
      zh: '你在主路上行驶，需要借用一条安静无车的支路路口调转车头方向。下列哪种方式更安全且合规？',
    },
    options: [
      {
        en: 'Drive nose-first deep into the side road, then reverse blindly out onto the busy main road.',
        zh: '车头先进支路，然后再车尾朝外倒车退回到繁忙的主路上。',
      },
      {
        en: 'When traffic is completely clear, reverse carefully a short distance FROM the main road INTO the quiet side road so you can later emerge nose-first with full visibility.',
        zh: '确认前后及支路完全无车无行人后，从主路短距离小心倒进安静的支路，以便随后车头朝前拥有清晰视野驶回主路。',
      },
      {
        en: 'Perform a high-speed handbrake spin across all lanes of the main road.',
        zh: '直接在主路中央拉手刹原地调头。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Never reverse out into a main road. If safe and unobstructed, backing briefly into the quiet side road allows you to drive forward out into the main road with full sightlines in both directions.',
      zh: '牢记“宁可从主路看清后倒进安静支路，绝不可从支路盲倒进主路”！倒进支路后车头朝外，重新驶入主路时左右视野完全开阔。',
    },
    btdReference: 'BTD Chapter: Reversing Rules',
    difficulty: 2,
    tags: ['reversing', 'turnaround', 'visibility'],
  },
  {
    id: 'KLO-053',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Your car has been parked in a residential estate near a playground. Before reversing out of the lot, what precaution should you take?',
      zh: '你的车停在组屋区儿童游乐场附近的车位里。准备倒车驶出车位前，应当采取什么安全预防措施？',
    },
    options: [
      {
        en: 'Walk around the vehicle to check physically that no small children, pets, or low obstacles are hidden directly behind the rear bumper before getting in.',
        zh: '上车前先绕车观察一圈，亲自确认后保险杠下方盲区没有幼童、宠物或低矮障碍物。',
      },
      {
        en: 'Rely 100% on ultrasonic parking sensors because they detect every object without fail.',
        zh: '100% 依赖倒车雷达蜂鸣声，只要没响就踩油门快速倒出。',
      },
      {
        en: 'Sound the horn continuously for 10 seconds before starting the engine.',
        zh: '点火前先连续长按喇叭 10 秒钟。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Directly behind the boot lid is a low blind zone invisible from the driver’s seat where toddlers can crouch. Always check physically around the car before reversing, and reverse slowly.',
      zh: '车尾正下方存在驾驶员坐进车内看不到的低矮死角，住宅区幼童极易蹲在车后玩耍。上车前绕车检查并缓慢倒车是防止悲剧的关键准则。',
    },
    btdReference: 'BTD Chapter: Reversing — Blind Zones & Children',
    difficulty: 1,
    tags: ['reversing', 'children', 'blind-spot'],
  },
  {
    id: 'KLO-054',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'Under Singapore’s Highway Code, how far are you allowed to reverse your vehicle along a public road?',
      zh: '根据新加坡《公路法典》，在公共道路上允许倒车的距离有什么规定？',
    },
    options: [
      {
        en: 'Up to 500 metres as long as your hazard warning lights are switched on.',
        zh: '只要打开双闪危险警示灯，最多可以连续倒车 500 米。',
      },
      {
        en: 'Never reverse further than is strictly necessary for safety, and never reverse if it causes danger or obstruction to other road users.',
        zh: '倒车距离绝不可超过安全所需的最小必要限度，且不得危及或阻碍其他道路使用者。',
      },
      {
        en: 'Any distance in a 40 km/h zone if you reverse below 15 km/h.',
        zh: '在限速 40 km/h 区域内，只要倒车速度低于 15 km/h 就不限距离。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Reversing for an unnecessarily long distance along a road is an offence. Reverse only when safe and for the shortest distance strictly needed.',
      zh: '在公共道路上进行不必要或过长距离的倒车属于违规行为！错过门口或路口应继续前行绕圈回来，倒车仅限安全前提下的最短必要距离。',
    },
    btdReference: 'BTD Chapter: Reversing Rules',
    difficulty: 1,
    tags: ['reversing', 'highway-code'],
  },
  {
    id: 'KLO-055',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'When reversing a right-hand-drive car in a straight line or into a lot, how should you observe your surroundings?',
      zh: '驾驶右舵车直线倒车或倒车入库时，正确的观察方式是什么？',
    },
    options: [
      {
        en: 'Stare exclusively at the infotainment reverse-camera screen from start to finish.',
        zh: '从头到尾只低头盯着中控屏幕上的倒车影像画面。',
      },
      {
        en: 'Turn your head and upper body to look directly through the rear windscreen while scanning all mirrors and checking the front swing of your car.',
        zh: '转头与上半身直接透过后挡风玻璃观察后方，同时配合扫视各后视镜并兼顾车头外摆空间。',
      },
      {
        en: 'Open the driver’s door wide and lean halfway out of the moving car.',
        zh: '推开右侧驾驶室车门，把半个身子探出移动中的车外往后看。',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Reverse cameras have narrow fields of view and miss approaching cross-traffic or front-corner swing. Look directly out the rear window while scanning mirrors and front clearance.',
      zh: '倒车影像视角有限，无法兼顾两侧横向来车与车头外摆刮擦。BTT 标准要求转头直视后窗，并持续扫视左右后视镜与车头两侧余量；严禁开车门探身倒车。',
    },
    btdReference: 'BTD Chapter: Reversing Technique',
    difficulty: 2,
    tags: ['reversing', 'observation', 'rhd-adaptation'],
  },
  {
    id: 'KLO-056',
    category: 'keep-left-overtaking-lanes',
    stem: {
      en: 'In which of the following situations is performing a three-point turn strictly prohibited and dangerous?',
      zh: '在下列哪种情况下，进行三点式掉头（Three-Point Turn）是被严格禁止且极度危险的？',
    },
    options: [
      {
        en: 'Near the brow of a hill, on a sharp bend, on an expressway, or on a busy road where it obstructs oncoming and following traffic.',
        zh: '靠近坡顶、急弯处、快速公路上，或会阻碍双向车流的繁忙干道上。',
      },
      {
        en: 'Inside an authorised driving circuit during a practical lesson with an instructor.',
        zh: '在驾校训练场内由教练指导练习时。',
      },
      {
        en: 'At the dead end of an empty quiet cul-de-sac after checking all around.',
        zh: '在确认四周完全无车无行人的安静尽头路（死胡同）末端调头时。',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A three-point turn blocks both lanes for several seconds, so it must NEVER be attempted on expressways, tunnels, busy main roads, bends, hill crests, or near pedestrian crossings/junctions.',
      zh: '三点掉头需要横跨并短暂阻断双向车道，严禁在快速公路、隧道、繁忙主干道、弯道、坡顶、路口及人行横道附近进行！',
    },
    btdReference: 'BTD Chapter: Turning Around & Reversing',
    difficulty: 1,
    tags: ['three-point-turn', 'prohibited-manoeuvre'],
  },
];
