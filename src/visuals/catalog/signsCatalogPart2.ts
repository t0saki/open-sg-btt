import type { VisualItemMeta } from '../../types/schema';

export const WARNING_AND_INFO_SIGNS: VisualItemMeta[] = [
  // =========================================================================
  // Warning Signs (25)
  // =========================================================================
  {
    id: 'sign-roundabout-ahead',
    group: 'warning-sign',
    title: {
      en: 'Roundabout Ahead',
      zh: '前方交通圈警告标志 (顺时针)',
    },
    sgTerm: 'Roundabout Ahead (前方交通圈)',
    cnEquivalent: '注意环形交叉 (国内箭头逆时针，新加坡顺时针！)',
    meaning: {
      en: 'Warning of a roundabout ahead. Slow down, choose the correct approach lane, and prepare to give way to traffic from your right.',
      zh: '警告前方即将驶入交通圈（环岛）。请提前减速、选对车道，准备礼让来自右侧环内的车辆，并顺时针行驶。',
    },
    examTip: {
      en: 'Three black arrows inside a red triangle rotating CLOCKWISE. Slow down early and watch right!',
      zh: '注意红边白底三角牌代表“警告”，里面三个黑色箭头呈【顺时针】方向循环！蓝底白箭头圆牌则是小型交通圈强制标志。',
    },
  },
  {
    id: 'sign-two-way-traffic',
    group: 'warning-sign',
    title: {
      en: 'Two-Way Traffic Ahead',
      zh: '双向交通警告标志',
    },
    sgTerm: 'Two-Way Traffic Straight Ahead (双向交通)',
    cnEquivalent: '双向交通 (注意新加坡上行箭头在左、下行箭头在右！)',
    meaning: {
      en: 'A one-way road or dual carriageway is ending ahead and becoming a two-way single carriageway with oncoming traffic on your right.',
      zh: '警告前方单行道或分隔双程路即将结束，变为无中央护栏的双向车道，右侧车道将有对向来车！',
    },
    examTip: {
      en: 'Keep strictly to the LEFT lane! Look closely: ↑ is on the LEFT and ↓ is on the RIGHT (left-hand traffic!).',
      zh: '左行制精髓细节：左侧箭头向上（我方靠左前行），右侧箭头向下（对向来车在右）！切勿借右侧车道超车！',
    },
  },
  {
    id: 'sign-road-narrows-both',
    group: 'warning-sign',
    title: {
      en: 'Road Narrows on Both Sides',
      zh: '两侧变窄警告标志',
    },
    sgTerm: 'Road Narrows on Both Sides (道路两侧变窄)',
    cnEquivalent: '两侧变窄',
    meaning: {
      en: 'The carriageway ahead narrows symmetrically on both the left and right sides. Slow down and do not overtake.',
      zh: '警告前方车行道左右两侧同时收窄，应减速慢行，严禁强行并线或超车。',
    },
    examTip: {
      en: 'Never attempt to overtake at or just before a narrowing road section.',
      zh: '遇到任何道路变窄标志，核心原则都是：减速、保持安全车距、绝对禁止超车！',
    },
  },
  {
    id: 'sign-road-narrows-left',
    group: 'warning-sign',
    title: {
      en: 'Road Narrows on Left',
      zh: '左侧变窄警告标志',
    },
    sgTerm: 'Road Narrows on Left Side (左侧道路变窄)',
    cnEquivalent: '左侧变窄',
    meaning: {
      en: 'The left side of the road narrows or the extreme left lane ends ahead. Check right mirror and blind spot before merging safely.',
      zh: '警告前方道路左侧收窄或最左车道即将终止，左侧车辆需提前观察右后视镜与右盲区，礼让右侧直行车后安全汇入。',
    },
    examTip: {
      en: 'Left line bends inward while right line stays vertical = Road narrows on the LEFT.',
      zh: '哪一侧黑线向内折弯，就代表哪一侧车道收窄（左折=左侧变窄，需提前打右灯安全并线）。',
    },
  },
  {
    id: 'sign-road-narrows-right',
    group: 'warning-sign',
    title: {
      en: 'Road Narrows on Right',
      zh: '右侧变窄警告标志',
    },
    sgTerm: 'Road Narrows on Right Side (右侧道路变窄)',
    cnEquivalent: '右侧变窄',
    meaning: {
      en: 'The right side of the road narrows or the right lane ends ahead. Slow down and watch for vehicles merging left.',
      zh: '警告前方道路右侧收窄或右侧车道终止，应减速并留意从右侧汇入左侧车道的车辆。',
    },
    examTip: {
      en: 'Right line bends inward while left line stays vertical = Road narrows on the RIGHT.',
      zh: '右侧黑线向内折弯 = 右侧道路变窄，右道车辆需减速打左灯汇入左道，切勿抢行。',
    },
  },
  {
    id: 'sign-slippery-road',
    group: 'warning-sign',
    title: {
      en: 'Slippery Road Ahead',
      zh: '路面湿滑警告标志',
    },
    sgTerm: 'Slippery Road (路滑慢行)',
    cnEquivalent: '易滑路段',
    meaning: {
      en: 'The road surface ahead may become unusually slippery, especially in wet weather. Reduce speed gently and avoid harsh braking or sharp steering.',
      zh: '警告前方路面易打滑（尤其雨天易发生水滑现象 Waterplaning）。请平顺减速，拉大跟车距离至 4 秒以上，切忌急刹或猛打方向盘。',
    },
    examTip: {
      en: 'Wet braking distance is at least DOUBLE dry braking distance; use the 4-Second Rule in rain!',
      zh: '关联必考题：湿滑路面刹车距离至少翻倍，跟车须遵守【4秒法则】；若发生水滑（Aquaplaning），应松油门紧握方向盘，严禁急踩刹车！',
    },
  },
  {
    id: 'sign-road-hump',
    group: 'warning-sign',
    title: {
      en: 'Road Hump Ahead',
      zh: '前方路隆警告标志 (减速带)',
    },
    sgTerm: 'Road Hump (路隆)',
    cnEquivalent: '驼峰桥 / 减速丘 (新加坡华文称“路隆”)',
    meaning: {
      en: 'Physical speed-calming hump across the road ahead. Slow down before reaching the hump.',
      zh: '警告前方设有凸起的减速路隆（Road Hump），请提前减速平顺通过。',
    },
    examTip: {
      en: 'SINGLE dome = Road Hump (deliberate speed hump). DOUBLE domes = Uneven Road! Also: no parking near a road hump.',
      zh: '图形秒杀技巧：【一个凸包】= 路隆（Road Hump，减速带）；【两个连续凸包】= 路面不平（Uneven Road）！',
    },
  },
  {
    id: 'sign-uneven-road',
    group: 'warning-sign',
    title: {
      en: 'Uneven Road Ahead',
      zh: '路面不平警告标志',
    },
    sgTerm: 'Uneven Road (路面凹凸不平)',
    cnEquivalent: '路面不平',
    meaning: {
      en: 'Bumpy, undulating, or damaged road surface ahead. Reduce speed and keep firm control of the steering wheel.',
      zh: '警告前方路面颠簸或凹凸不平，请减速慢行并双手稳握方向盘，以防车辆失控或损坏悬挂。',
    },
    examTip: {
      en: 'Two humps/dips side by side = Uneven Road (do not confuse with single-dome Road Hump).',
      zh: '双波浪凸起代表“路面不平（Uneven Road）”，单凸起代表人工设置的“路隆（Road Hump）”。',
    },
  },
  {
    id: 'sign-steep-descent',
    group: 'warning-sign',
    title: {
      en: 'Steep Hill Downwards (Descent)',
      zh: '下陡坡警告标志',
    },
    sgTerm: 'Steep Descent (急下坡)',
    cnEquivalent: '下陡坡',
    meaning: {
      en: 'Steep downward gradient ahead. Slow down and engage a LOWER gear BEFORE descending so engine braking controls speed without overheating brakes.',
      zh: '警告前方为陡峭下坡路段。必须在下坡前换入【低速挡（Low Gear）】，利用发动机制动控制车速，防止长时间踩刹车导致制动热衰退失灵！',
    },
    examTip: {
      en: 'NEVER coast downhill in neutral or with the clutch pressed down! Always select a lower gear (even in automatics: L/2/S).',
      zh: 'BTT万年必考题：下陡坡必须挂【低速挡（Low Gear）】利用引擎牵阻制动，绝对严禁空挡滑行（Neutral）或踩死离合器滑行！',
    },
  },
  {
    id: 'sign-steep-ascent',
    group: 'warning-sign',
    title: {
      en: 'Steep Hill Upwards (Ascent)',
      zh: '上陡坡警告标志',
    },
    sgTerm: 'Steep Ascent (急上坡)',
    cnEquivalent: '上陡坡',
    meaning: {
      en: 'Steep upward climb ahead. Shift into an appropriate lower gear early to maintain sufficient engine power and never overtake near the brow of a hill.',
      zh: '警告前方为陡峭上坡路段。应提前换入合适低挡保持充足动力，且在接近坡顶（Brow of a hill）视线受阻处严禁超车或掉头。',
    },
    examTip: {
      en: 'Read slope left-to-right: rising left-to-right = Steep Ascent; falling left-to-right = Steep Descent.',
      zh: '从左往右看斜坡方向：从左向右往上爬 = 上陡坡（Ascent）；从左向右往下走 = 下陡坡（Descent）。',
    },
  },
  {
    id: 'sign-pedestrian-crossing-ahead',
    group: 'warning-sign',
    title: {
      en: 'Pedestrian Crossing Ahead',
      zh: '前方人行横道警告标志',
    },
    sgTerm: 'Pedestrian Crossing Ahead (前方行人过道)',
    cnEquivalent: '注意行人 / 前方人行横道',
    meaning: {
      en: 'Advance warning of a zebra or signalised pedestrian crossing ahead. Slow down, do not overtake, and be ready to stop for pedestrians.',
      zh: '提前警告前方设有斑马线或行人过街设施。必须减速，严禁在接近过道时超车，随时准备停车礼让行人。',
    },
    examTip: {
      en: 'Pedestrian walking on dashed crossing lines inside a red warning triangle = Pedestrian Crossing Ahead.',
      zh: '三角形内有虚线斑马线+行人 = 前方人行横道警告；准备减速停车，切勿超车遮挡视线。',
    },
  },
  {
    id: 'sign-children-crossing',
    group: 'warning-sign',
    title: {
      en: 'Children Ahead / School Crossing',
      zh: '注意儿童警告标志',
    },
    sgTerm: 'Children Ahead (小心学童)',
    cnEquivalent: '注意儿童',
    meaning: {
      en: 'Children frequently cross or walk near the road ahead (near schools or playgrounds). Drive slowly and watch for sudden movement from kerbs.',
      zh: '警告前方常有学童出入或横过马路（学校、游乐场附近）。务必减速慢行，高度警惕儿童突然从路缘或停靠车辆后冲出。',
    },
    examTip: {
      en: 'Children may dash onto the road unexpectedly — reduce speed well below the limit and cover the brake.',
      zh: '两个奔跑的学童剪影代表注意儿童；经过停靠的校车或巴士旁时更要减速提防儿童跑出。',
    },
  },
  {
    id: 'sign-elderly-blind-crossing',
    group: 'warning-sign',
    title: {
      en: 'Elderly / Disabled Pedestrians Ahead',
      zh: '注意年长者或残障行人标志',
    },
    sgTerm: 'Elderly / Blind / Disabled Pedestrians (小心年长/视障人士)',
    cnEquivalent: '注意残疾人 / 老人',
    meaning: {
      en: 'Frail, elderly, or visually/physically impaired pedestrians cross ahead and need extra time. Exercise patience, stop completely, and NEVER rev engine or honk.',
      zh: '警告前方常有行动缓慢的年长者、持白手杖视障人士或残障行人过街。必须耐心停车礼让，严禁按喇叭催促或轰油门惊吓他们！',
    },
    examTip: {
      en: 'BTT golden rule: Even if the light turns green for you while an elderly pedestrian is still crossing, WAIT patiently until they safely reach the kerb!',
      zh: 'BTT高分准则：即使你的信号灯已变绿，只要老人或持白手杖盲人仍在马路中间，必须耐心等待其安全上岸，严禁鸣笛催促！',
    },
  },
  {
    id: 'sign-traffic-signals-ahead',
    group: 'warning-sign',
    title: {
      en: 'Traffic Signals Ahead',
      zh: '前方交通信号灯警告标志',
    },
    sgTerm: 'Traffic Signals Ahead (前方红绿灯)',
    cnEquivalent: '注意信号灯',
    meaning: {
      en: 'Traffic lights ahead (often around a bend or on a fast road where signals might not be visible from afar). Prepare to slow down and stop.',
      zh: '警告前方设有红绿灯（常设在弯道后或车速较快路段），提醒驾驶员提前减速准备停车。',
    },
    examTip: {
      en: 'Remember Singapore’s traffic light sequence: RED goes DIRECTLY to GREEN (there is NO Red+Amber phase before Green!).',
      zh: '顺带牢记新加坡红绿灯顺序：绿 -> 黄 -> 红 -> 【直接变绿】（红灯变绿前没有“红+黄同亮”阶段）！黄灯亮表示必须停车，除非已太近急停会引发危险。',
    },
  },
  {
    id: 'sign-crossroads',
    group: 'warning-sign',
    title: {
      en: 'Crossroads Ahead',
      zh: '十字交叉路口警告标志',
    },
    sgTerm: 'Crossroads Ahead (前方十字路口)',
    cnEquivalent: '十字交叉路口',
    meaning: {
      en: 'Four-way intersection ahead. Slow down, look out for cross traffic from both left and right, and do not overtake.',
      zh: '警告前方为十字交叉路口。请减速慢行，密切观察左右横向来车，路口内严禁超车。',
    },
    examTip: {
      en: 'At an uncontrolled crossroads with equal roads, always give way to vehicles approaching from your RIGHT.',
      zh: '若前方是无灯无标志的同级十字路口（Uncontrolled Crossroads），必须遵循【让右原则】（礼让来自右侧的车辆）！',
    },
  },
  {
    id: 'sign-t-junction',
    group: 'warning-sign',
    title: {
      en: 'T-Junction Ahead',
      zh: '丁字路口警告标志 (T字路口)',
    },
    sgTerm: 'T-Junction Ahead (前方T字路口)',
    cnEquivalent: '丁字平面交叉',
    meaning: {
      en: 'Your road terminates at a through road ahead (T-junction). Slow down and give way to all traffic on the main road.',
      zh: '警告当前道路在前方尽头汇入横向主路（T字路口）。支路终止车必须减速并礼让横向直通主路上的所有车辆。',
    },
    examTip: {
      en: 'At any T-junction without signs, traffic on the terminating road MUST give way to traffic on the continuing main road.',
      zh: 'T字路口铁律：走到尽头的支路车辆，必须无条件礼让横向贯通主干道上的左右双向来车！',
    },
  },
  {
    id: 'sign-staggered-junction',
    group: 'warning-sign',
    title: {
      en: 'Staggered Junction Ahead',
      zh: '错位交叉路口警告标志',
    },
    sgTerm: 'Staggered Junction (前方错位支路路口)',
    cnEquivalent: 'T形交叉 (连续错位丁字路口)',
    meaning: {
      en: 'Two closely spaced side roads join your main road consecutively on opposite sides ahead. Watch for vehicles emerging or turning across traffic.',
      zh: '警告前方左右两侧先后紧邻各有一条支路接入主路（错位交叉口），警惕支路驶出及连续变道转弯的车辆。',
    },
    examTip: {
      en: 'Thick vertical trunk = your main priority road; smaller offset stubs = side roads joining left and right.',
      zh: '粗竖线代表你所在的主干道，左右一前一后两个短支叉代表连续错位支路（Staggered Junction）。',
    },
  },
  {
    id: 'sign-merging-left',
    group: 'warning-sign',
    title: {
      en: 'Traffic Merging from Left',
      zh: '左侧合流警告标志',
    },
    sgTerm: 'Merging Traffic from Left (小心左侧车辆汇入)',
    cnEquivalent: '注意左侧合流 (新加坡高速入口常在左侧！)',
    meaning: {
      en: 'A slip road joins your carriageway from the left ahead. Watch out for vehicles accelerating to merge into the left lane and adjust speed/lane courteously if safe.',
      zh: '警告前方左侧有匝道/辅道车流汇入。新加坡左行制下快速公路入口通常在左侧，请留意左侧加速汇入的车辆。',
    },
    examTip: {
      en: 'Because Singapore drives on the left, expressway slip roads normally merge in from the LEFT!',
      zh: '左行制特色：国内高速匝道从右侧汇入，新加坡快速公路入口绝大多数从【左侧】加速车道汇入！',
    },
  },
  {
    id: 'sign-merging-right',
    group: 'warning-sign',
    title: {
      en: 'Traffic Merging from Right',
      zh: '右侧合流警告标志',
    },
    sgTerm: 'Merging Traffic from Right (小心右侧车辆汇入)',
    cnEquivalent: '注意右侧合流',
    meaning: {
      en: 'Another traffic stream merges into your road from the right ahead (e.g., major flyover/viaduct split merge).',
      zh: '警告前方右侧有高架匝道或分流车道汇入主线，注意观察右侧并线车辆并保持安全间距。',
    },
    examTip: {
      en: 'Branch joining from the bottom-right into the upward arrow = Traffic merging from the right.',
      zh: '观察斜支箭头的来向：从右下方汇入主箭头代表“注意右侧合流”。',
    },
  },
  {
    id: 'sign-sharp-bend-left',
    group: 'warning-sign',
    title: {
      en: 'Sharp Bend to the Left',
      zh: '向左急弯警告标志',
    },
    sgTerm: 'Sharp Bend to the Left (前方左急转弯)',
    cnEquivalent: '向左急转弯',
    meaning: {
      en: 'Sharp left curve ahead. Brake BEFORE entering the bend (not harshly mid-bend), keep well to your left lane, and never overtake.',
      zh: '警告前方有向左急转弯。必须在【入弯前】完成减速（切忌在弯心急踩刹车导致侧滑），严格靠左保持本车道，严禁超车！',
    },
    examTip: {
      en: 'BTT Physics Rule: Slow down BEFORE the bend so centrifugal force does not push your car outward into the oncoming right lane!',
      zh: 'BTT动力学考点：过左急弯车速过快时，离心力会把车往外侧（右侧对向车道！）甩出，因此必须在入弯前提前减速！',
    },
  },
  {
    id: 'sign-sharp-bend-right',
    group: 'warning-sign',
    title: {
      en: 'Sharp Bend to the Right',
      zh: '向右急弯警告标志',
    },
    sgTerm: 'Sharp Bend to the Right (前方右急转弯)',
    cnEquivalent: '向右急转弯',
    meaning: {
      en: 'Sharp right curve ahead. Slow down before the bend, keep strictly within your left lane, and never cut across the centre line.',
      zh: '警告前方有向右急转弯。入弯前提前减速，严禁压越中央分道线“切弯”及超车。',
    },
    examTip: {
      en: 'Never overtake or park at or near any bend where visibility is restricted.',
      zh: '弯道视线盲区大，BTT明确规定弯道及接近弯道处严禁超车、掉头或停车。',
    },
  },
  {
    id: 'sign-double-bend-left',
    group: 'warning-sign',
    title: {
      en: 'Double Bend Ahead (First to Left)',
      zh: '连续弯路警告标志 (先左后右)',
    },
    sgTerm: 'Double Bend First to Left (连续急弯—先左后右)',
    cnEquivalent: '反向弯路 (先左后右)',
    meaning: {
      en: 'Two successive bends ahead, the first curving to the left and the second to the right. Maintain low speed and stay strictly in lane.',
      zh: '警告前方为连续反向弯道，第一个弯向左、第二个弯向右。全程保持低速稳控方向，严禁压线超车。',
    },
    examTip: {
      en: 'Trace the symbol from bottom to top: if it zigs LEFT first then RIGHT, it is "Double Bend — First to the Left".',
      zh: '识图口诀：从下往上顺着黑线走，先往左拐再往右拐 = 连续弯路（第一弯向左）。',
    },
  },
  {
    id: 'sign-road-works',
    group: 'warning-sign',
    title: {
      en: 'Road Works Ahead',
      zh: '前方道路施工警告标志',
    },
    sgTerm: 'Road Works Ahead (前方修路施工)',
    cnEquivalent: '施工 (红边三角或橙黄底施工牌)',
    meaning: {
      en: 'Construction or maintenance works ahead with workers, cones, or temporary lane closures. Slow down and obey temporary signs/flagmen.',
      zh: '警告前方正在进行道路施工或养护，可能有工人、雪糕筒改道及临时限速，请减速并服从现场指挥与临时标志。',
    },
    examTip: {
      en: 'Temporary roadworks speed limits and traffic marshals must be obeyed strictly; watch for loose gravel or uneven plates.',
      zh: '施工路段常伴随车道收窄、临时钢板湿滑及工地人员进出，务必提前减速慢行。',
    },
  },
  {
    id: 'sign-falling-rocks',
    group: 'warning-sign',
    title: {
      en: 'Falling Rocks / Debris',
      zh: '注意落石警告标志',
    },
    sgTerm: 'Falling Rocks (小心落石)',
    cnEquivalent: '注意落石',
    meaning: {
      en: 'Risk of rocks or earth falling onto the road from steep slopes ahead, including rocks already lying on the carriageway. Drive cautiously and do not stop under cliff faces.',
      zh: '警告前方山坡或陡壁可能有碎石滑落（路面上也可能已有散落石块），请谨慎观察路面，切勿在陡坡下停车逗留。',
    },
    examTip: {
      en: 'Watch not only the slope but also fallen rocks already obstructing your lane around blind corners!',
      zh: 'BTT理解题要点：不仅要防正在掉落的石头，更要提防路面上已经滚落停留在车道上的石块，且切勿在此处停车。',
    },
  },
  {
    id: 'sign-low-flying-aircraft',
    group: 'warning-sign',
    title: {
      en: 'Low-Flying Aircraft / Sudden Noise',
      zh: '小心低空飞行飞机警告标志',
    },
    sgTerm: 'Low-Flying Aircraft (小心低飞飞机及巨响)',
    cnEquivalent: '注意低飞飞机 (樟宜/实里达/巴耶利峇机场周边常见)',
    meaning: {
      en: 'Road passes close to an airport runway or military airbase (e.g., Changi, Paya Lebar, Tengah, Seletar). Do not be startled by sudden loud jet noise or low aircraft.',
      zh: '道路毗邻机场跑道或空军基地（如樟宜、巴耶利峇、登加、实里达）。提醒驾驶员切勿被突如其来的飞机低空掠过或巨大轰鸣声吓到而猛打方向盘！',
    },
    examTip: {
      en: 'BTT asks WHY this sign is placed: to warn drivers against sudden loud aircraft noise that could startle them into swerving!',
      zh: 'BTT经典考法：为什么公路上会挂飞机标志？答案是【防止驾驶员被突发的低空飞机巨响惊吓而失控】，而不是让汽车给飞机让路！',
    },
  },

  // =========================================================================
  // Info / Expressway / Zone Signs (15)
  // =========================================================================
  {
    id: 'sign-one-way-left',
    group: 'info-expressway-sign',
    title: {
      en: 'One-Way Street (Left)',
      zh: '单行道指示标志 (向左单向行驶)',
    },
    sgTerm: 'One-Way Traffic Left (单向车道)',
    cnEquivalent: '单行路 (向左)',
    meaning: {
      en: 'All lanes on the intersecting street flow exclusively in one direction (to the left).',
      zh: '指示横向道路为单行道，所有车道车辆一律只准向左单方向行驶。',
    },
    examTip: {
      en: 'Rectangular blue background with white arrow = One-Way Information Sign (all lanes travel in that direction).',
      zh: '长方形蓝底白箭头 = 单行道（One-Way）。在单行道上准备右转时，应提前并入该单行道的【最右侧】车道！',
    },
  },
  {
    id: 'sign-one-way-ahead',
    group: 'info-expressway-sign',
    title: {
      en: 'One-Way Street (Ahead)',
      zh: '单行道指示标志 (向前单向行驶)',
    },
    sgTerm: 'One-Way Traffic Ahead (单程路)',
    cnEquivalent: '单行路 (直行方向)',
    meaning: {
      en: 'This street carries one-way traffic moving forward across all its lanes; U-turns and reversing against flow are strictly illegal.',
      zh: '指示本道路所有车道均为向前同向行驶的单行道（单程路），严禁逆向行驶或掉头。',
    },
    examTip: {
      en: 'Difference check: Blue CIRCLE upward arrow = Ahead Only (no turning at junction); Blue RECTANGLE upward arrow = One-Way Street (turns into side streets may still be allowed).',
      zh: '高频辨析：蓝【圆牌】向上箭头 = 前方路口只准直行（禁左/右转）；蓝【竖长方牌】向上箭头 = 当前处于单行道（遇到可转支路仍允许转弯）！',
    },
  },
  {
    id: 'sign-u-turn-allowed',
    group: 'info-expressway-sign',
    title: {
      en: 'U-Turn Permitted Sign',
      zh: '允许掉头标志 (新加坡唯一合法掉头凭证！)',
    },
    sgTerm: 'U-Turn Allowed (准许U转/掉头)',
    cnEquivalent: '允许掉头 (新加坡无此牌一律禁止掉头！)',
    meaning: {
      en: 'Making a U-turn is permitted at this designated junction or median opening, subject to giving way to oncoming vehicles and pedestrians.',
      zh: '明确指示在此路口或分隔带开口处【允许掉头】，掉头时仍须礼让对向直行/左转车辆及过街行人，并确保不妨碍交通。',
    },
    examTip: {
      en: 'CRITICAL SG RULE: In Singapore, U-turns at junctions are ILLEGAL by default unless you see THIS blue U-Turn sign!',
      zh: '【全书第一防坑王】中国科目一：没挂禁掉头牌通常能掉头；新加坡BTT：没有看到这块蓝底白字白箭头 U-TURN 牌，【一律严禁掉头】！',
    },
  },
  {
    id: 'sign-expressway-start',
    group: 'info-expressway-sign',
    title: {
      en: 'Start of Expressway',
      zh: '快速公路起点标志',
    },
    sgTerm: 'Start of Expressway (进入快速公路)',
    cnEquivalent: '高速公路起点',
    meaning: {
      en: 'You are entering a Singapore Expressway (e.g., PIE, ECP, CTE, AYE). Expressway rules apply immediately: default 90 km/h limit (unless signed 80/70), no learners, no cyclists, no pedestrians, no stopping on road shoulder except breakdowns.',
      zh: '指示即将进入新加坡快速公路（Expressway）。立即适用快速公路法规：默认上限 90 km/h（有牌按 80/70）、严禁学车（L牌）/脚踏车/行人/三轮车/拖拉机驶入、路肩仅限紧急抛锚停靠！',
    },
    examTip: {
      en: 'Learner drivers (PDL / L-plate), bicycles, pedestrians, and slow/small vehicles are strictly prohibited past this sign.',
      zh: '注意：拿临时学车驾照（PDL 挂 L牌）绝不可上快速公路；但换证新手的【P牌（三角试用期牌）可以正常上快速公路】！',
    },
  },
  {
    id: 'sign-expressway-end',
    group: 'info-expressway-sign',
    title: {
      en: 'End of Expressway',
      zh: '快速公路终点标志',
    },
    sgTerm: 'End of Expressway (快速公路结束)',
    cnEquivalent: '高速公路终点',
    meaning: {
      en: 'Expressway regulations end ahead and you are returning to ordinary roads (default 50 km/h unless signed, expect traffic lights, junctions, and pedestrians).',
      zh: '指示快速公路即将结束并汇入普通城市道路。请立即主动减速（克服高速视觉惯性！普通道路默认限速 50 km/h），准备应对红绿灯与行人。',
    },
    examTip: {
      en: 'Check your speedometer! After long expressway driving, drivers often underestimate their speed ("velocitation") when exiting onto 50 km/h roads.',
      zh: '红斜杠划过快速公路图案 = 快速公路结束；驶出匝道后容易因视觉惯性超速，务必看一眼车速表降至 50 km/h（或匝道限速）。',
    },
  },
  {
    id: 'sign-erp-gantry',
    group: 'info-expressway-sign',
    title: {
      en: 'ERP (Electronic Road Pricing) Sign',
      zh: '电子道路收费龙门架标志 (ERP)',
    },
    sgTerm: 'Electronic Road Pricing / ERP (电子道路收费)',
    cnEquivalent: 'ETC不停车电子收费门架',
    meaning: {
      en: 'Electronic Road Pricing zone/gantry ahead where congestion charges are deducted automatically via your vehicle’s In-Vehicle Unit (IU) or OBU during operational hours.',
      zh: '指示前方设有电子道路收费（ERP）龙门架，在收费时段内系统会自动从车载阅卡器（IU / OBU）扣除拥堵费，无需减速停车。',
    },
    examTip: {
      en: 'NEVER stop, reverse, or brake suddenly before an ERP gantry to wait for charges to end — doing so is a serious traffic offence!',
      zh: 'BTT经典送分题：切勿为了逃避收费而在 ERP 龙门架前路肩停车等待免费时段，也切勿急刹，保持正常车速直接通过即可！',
    },
  },
  {
    id: 'sign-silver-zone',
    group: 'zone-supplementary-sign',
    title: {
      en: 'Silver Zone (40 km/h Senior Safety Zone)',
      zh: '乐龄安全区标志 (Silver Zone 限速40)',
    },
    sgTerm: 'Silver Zone (乐龄安全区)',
    cnEquivalent: '养老社区慢行安全区',
    meaning: {
      en: 'Entering an LTA residential Silver Zone with a high concentration of senior citizens, featuring narrowed lanes, chicanes, two-stage crossings, and a reduced 40 km/h (or 30 km/h signed) speed limit.',
      zh: '进入新加坡陆路交通管理局（LTA）设立的乐龄安全区（长者密集组屋区），路幅收窄并设有减速弯与分段过街岛，区内限速通常为 40 km/h（部分新区域标示 30 km/h）。',
    },
    examTip: {
      en: 'Silver Zone = Residential area with elderly pedestrians, 40 km/h limit (or 30 km/h signed), and +2 EXTRA demerit points for scheduled traffic offences!',
      zh: '新加坡特色必考词：Silver Zone = 乐龄安全区，标准限速【40 km/h】（部分新区域 30 km/h），且在区内违例会【额外加扣 2 分】！',
    },
  },
  {
    id: 'sign-school-zone',
    group: 'zone-supplementary-sign',
    title: {
      en: 'School Zone (40 km/h)',
      zh: '学校安全区标志 (School Zone 限速40)',
    },
    sgTerm: 'School Zone (学校区)',
    cnEquivalent: '学校区域慢行限速标志',
    meaning: {
      en: 'Entering a designated School Zone (often marked with crimson red high-skid-resistance road surface). Obey the 40 km/h speed limit (especially when amber lights on the sign flash during school hours) and watch keenly for children.',
      zh: '进入学校安全区（常配有醒目的暗红色防滑铺装路面与“SLOW SCHOOL”地标）。须遵守 40 km/h 限速（尤其在上下学时段标志黄灯闪烁时），严禁超车并警惕学童过街。',
    },
    examTip: {
      en: 'Red-painted road surface = School Zone (40 km/h), and scheduled traffic offences inside carry +2 EXTRA demerit points!',
      zh: 'BTT双考点：① 红色路面视觉提醒进入学校区减速至【40 km/h】；② 在学校区内发生记分违例将【额外加扣 2 分】！',
    },
  },
  {
    id: 'sign-hospital',
    group: 'info-expressway-sign',
    title: {
      en: 'Hospital Sign',
      zh: '医院指示标志',
    },
    sgTerm: 'Hospital (医院)',
    cnEquivalent: '急救站 / 医院',
    meaning: {
      en: 'Hospital nearby (24-hour Accident & Emergency). Drive quietly, avoid sounding your horn, and watch out for ambulances and patients.',
      zh: '提示附近设有医院（含急诊室）。经过周边路段请保持安静，切勿随意鸣笛，并随时注意礼让救护车及病患行人。',
    },
    examTip: {
      en: 'Blue rectangle with white "H" = Hospital nearby -> drive quietly and yield promptly to emergency ambulances.',
      zh: '蓝底白“H”表示医院，在考试题中常与“切勿鸣笛（No Horn）”及“礼让救护车”联合考查。',
    },
  },
  {
    id: 'sign-parking',
    group: 'info-expressway-sign',
    title: {
      en: 'Parking Place',
      zh: '停车场指示标志',
    },
    sgTerm: 'Car Park / Parking (停车场)',
    cnEquivalent: '停车场 (P)',
    meaning: {
      en: 'Designated vehicle parking area or car park entrance.',
      zh: '指示合法指定的车辆停放处或停车场入口。',
    },
    examTip: {
      en: 'Park cleanly within marked bays and obey supplementary plates showing vehicle type or coupon/EPS hours.',
      zh: '蓝底白字大“P”为合法停车场标志，注意查看下方附加牌限定的车型（如电单车/轿车/重型车）。',
    },
  },
  {
    id: 'sign-rain-shelter-motorcyclists',
    group: 'zone-supplementary-sign',
    title: {
      en: 'Rain Shelter for Motorcyclists',
      zh: '电单车骑士避雨亭标志',
    },
    sgTerm: 'Rain Shelter for Motorcyclists (电单车避雨处)',
    cnEquivalent: '摩托车专用避雨区 (新加坡特有高频考点！)',
    meaning: {
      en: 'Indicates a designated off-road rain shelter ahead for motorcyclists during heavy rain so they do not stop dangerously on expressway road shoulders under flyovers.',
      zh: '指示前方设有供摩托车手（新加坡称“电单车骑士”）在暴雨时安全驶离主线穿雨衣或避雨的专用避雨亭。',
    },
    examTip: {
      en: 'BTT TRAP: Motorcyclists must use designated Rain Shelters — NEVER stop on the road shoulder underneath an expressway overhead bridge to shelter from rain! Cars must NOT park in motorcyclist shelters.',
      zh: '【BTT必考陷阱】下大雨时电单车/汽车能不能停在快速公路高架天桥底下的路肩躲雨？绝对违法！必须驶入标有此标志的专用避雨亭或驶出出口！',
    },
  },
  {
    id: 'sign-dead-end',
    group: 'info-expressway-sign',
    title: {
      en: 'No Through Road (Dead End / Cul-de-sac)',
      zh: '此路不通标志 (死胡同)',
    },
    sgTerm: 'No Through Road / Cul-de-sac (此路不通)',
    cnEquivalent: '此路不通',
    meaning: {
      en: 'This road has no exit at the far end for motor vehicles (dead-end street), though vehicles may still enter to access properties along it.',
      zh: '信息提示标志：该道路尽头没有机动车出口（死胡同），但去往沿线建筑的车辆仍允许驶入（不同于禁止驶入红牌！）。',
    },
    examTip: {
      en: 'Blue rectangle with white stem + red top bar = Dead End (you MAY enter, unlike red circle No Entry!).',
      zh: '常考辨析：“此路不通（蓝底T形红顶）”允许车辆进入办事掉头出来；“禁止驶入（红圆白横杠）”则一米都不准进！',
    },
  },
  {
    id: 'sign-bus-stop',
    group: 'info-expressway-sign',
    title: {
      en: 'Bus Stop Sign',
      zh: '公共巴士站标志',
    },
    sgTerm: 'Bus Stop (巴士站)',
    cnEquivalent: '公交车站',
    meaning: {
      en: 'Designated public bus stop. Private vehicles are strictly prohibited from parking within 9 metres of a bus stop box, and you should give way to buses signalling right to pull out.',
      zh: '指示公共巴士停靠站。私家车严禁在巴士站区域前后【9米】内停放，且看到巴士打右转向灯准备出站时应主动减速礼让！',
    },
    examTip: {
      en: 'Memorise exact number: NO parking within 9 metres of a bus stop! Always give way to buses pulling out from bus bays.',
      zh: '必背数字：距离巴士站【9米】内严禁泊车！看到巴士贴有“Please Give Way”打右灯出站时，后方左道车辆应减速让行。',
    },
  },
  {
    id: 'sign-taxi-stand',
    group: 'info-expressway-sign',
    title: {
      en: 'Taxi Stand Sign',
      zh: '德士站标志 (出租车专用停靠站)',
    },
    sgTerm: 'Taxi Stand (德士站)',
    cnEquivalent: '出租车停靠站',
    meaning: {
      en: 'Designated stand exclusively for licensed taxis picking up or setting down passengers; private cars and PHVs must not stop or wait here.',
      zh: '仅供持牌出租车（新加坡称“德士 Taxi”）排队候客或上下客的专用站点，私家车及网约车（PHV）严禁在此停靠上下客！',
    },
    examTip: {
      en: 'Private cars (and even Private Hire Cars!) are NOT allowed to stop or pick up passengers at a Taxi Stand!',
      zh: '新加坡把出租车叫“德士（Taxi）”。注意：私家车乃至 Grab 等私召车（PHV）都严禁使用 Taxi Stand 上下客！',
    },
  },
  {
    id: 'sign-amber-beacon',
    group: 'zone-supplementary-sign',
    title: {
      en: 'Flashing Amber Signal / Beacon',
      zh: '闪烁黄灯警示标志 (路口故障或提醒)',
    },
    sgTerm: 'Flashing Amber Signal (闪烁琥珀色黄灯)',
    cnEquivalent: '闪光警告信号灯 (黄灯持续闪烁)',
    meaning: {
      en: 'Proceed with extreme caution, slow down, and give way to pedestrians and vehicles from the right (commonly indicates traffic lights are out of order or warns of a discretionary right-turn / crossing hazard).',
      zh: '提醒前方路口存在特殊风险或红绿灯处于黄闪故障模式。必须减速慢行、高度警惕，礼让行人并遵循无控路口让右原则谨慎通过。',
    },
    examTip: {
      en: 'Flashing amber at a signalised junction means signals are NOT controlling priority — slow right down and treat it like an uncontrolled junction (give way to right & pedestrians)!',
      zh: '区分【常亮黄灯】与【闪烁黄灯】：常亮黄灯=必须停车；闪烁黄灯（Flashing Amber）= 信号灯警示或故障，必须减速观察、礼让行人及右侧来车后谨慎通过！',
    },
  },
];
