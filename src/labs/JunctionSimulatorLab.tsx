import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Play,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import type { LocalizedText } from '../types/schema';

type LangMode = 'zh' | 'en' | 'bilingual';

type ActionChoice = 'proceed' | 'give-way' | 'illegal-stop';
type LaneChoice = 'left-lane' | 'right-lane';

interface JunctionScenario {
  id: string;
  number: number;
  shortTitle: LocalizedText;
  title: LocalizedText;
  situation: LocalizedText;
  correctAction: ActionChoice;
  correctLane: LaneChoice;
  actionOptions: Record<ActionChoice, LocalizedText>;
  laneOptions: Record<LaneChoice, LocalizedText>;
  explanation: LocalizedText;
  cnHabitTrap: LocalizedText;
}

const SCENARIOS: JunctionScenario[] = [
  {
    id: 'red-light-vs-slip',
    number: 1,
    shortTitle: { zh: '1. 红灯左转 vs 独立支路', en: '1. Red Light vs Slip Road' },
    title: {
      zh: '场景 1：主信号灯亮红灯时，想左转 vs 走分叉左转支路（Slip Road）',
      en: 'Scenario 1: Turning Left at a Red Light vs Pre-Signal Filter Slip Road',
    },
    situation: {
      zh: '你是蓝车 A（靠左行驶向上）。前方主红绿灯为【红灯】，但你在灯前已进入左侧带倒三角“让路（Give Way）”标志的独立分叉支路，此时横向主路右侧正有橙车 B 直行驶来。你该怎么做并驶入哪条车道？',
      en: 'You are Blue Car A (driving on the LEFT lane heading up). The main traffic light is RED, and you took the channelised left-turn Slip Road (with Give Way sign) BEFORE the light. Orange Car B is approaching from your right on the crossroad. What do you do, and which lane do you enter?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '无需减速直接抢在橙车前左转', en: 'Proceed immediately before Car B' },
      'give-way': {
        zh: '在支路白色让路线后减速/停车让橙车 B 先过，安全后再左转（若在主停止线则禁转！）',
        en: 'Stop/yield at Slip Road Give-Way line for Car B, then filter left (at main stop line, wait for green!)',
      },
      'illegal-stop': {
        zh: '支路也受主红灯管辖，必须死等主灯变绿才能动',
        en: 'Wait in slip road until main red light turns green',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '驶入横向道路左侧车道（靠左小弯，y=192 西行左道）',
        en: 'Enter LEFT lane of crossroad (near-kerb westbound lane)',
      },
      'right-lane': {
        zh: '跨过中线驶入横向道路右侧逆向车道（y=128 东行道）',
        en: 'Cross centre line into RIGHT half (oncoming eastbound lane!)',
      },
    },
    explanation: {
      zh: '正解：独立左转支路（Slip Road）由倒三角让路牌管辖，不受主红灯约束，但必须让主路直行车 B 及行人先行后再贴左缘汇入左侧西行车道！切记：若没有分叉支路而停在主红绿灯停止线前，红灯直接左转属于闯红灯（扣 12 分 + 罚 $400）！',
      en: 'A channelised Slip Road before the signal is governed by the Give Way sign: yield to Car B on the main road, then merge into the LEFT westbound lane. Without a slip road (or green arrow), turning left on Red = 12 demerit points!',
    },
    cnHabitTrap: {
      zh: '国内习惯：红灯默认拐小弯 + 拐完靠右道走 → 在新加坡不仅闯红灯扣 12 分，还会直接逆行迎头撞车！',
      en: 'CN Trap: Assuming free turn on red + steering into the right-hand side of the road = head-on collision!',
    },
  },
  {
    id: 'roundabout-clockwise',
    number: 2,
    shortTitle: { zh: '2. 顺时针交通圈入圈', en: '2. Clockwise Roundabout' },
    title: {
      zh: '场景 2：驶入交通圈（Roundabout）顺时针绕行与让右铁律',
      en: 'Scenario 2: Clockwise Roundabout Entry & Yielding to the Right',
    },
    situation: {
      zh: '你是蓝车 A（6 点钟入口靠左接近交通圈，准备直行去 12 点钟出口）。此时圈内右侧（4–5 点钟方向）正有橙车 B 顺时针快速驶向你的入口前方。你该如何操作？',
      en: 'You are Blue Car A approaching the 6 o’clock roundabout entry (going straight to 12 o’clock). Inside the roundabout on your RIGHT, Orange Car B is circulating CLOCKWISE across your bow. What do you do?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '加速抢先向左冲入交通圈', en: 'Accelerate into roundabout ahead of Car B' },
      'give-way': {
        zh: '在入口让路线后停车礼让右侧圈内橙车 B 先通过，再向左顺时针入圈',
        en: 'Stop/yield at Give-Way line to Car B from your RIGHT, then enter LEFT clockwise',
      },
      'illegal-stop': {
        zh: '向右打方向盘逆时针绕过中心岛（国内环岛习惯！）',
        en: 'Turn RIGHT to go counter-clockwise around the island',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '向左顺时针入圈，直行至 12 点出口驶入北行【左侧车道】并提前打左灯',
        en: 'Circulate CLOCKWISE (left), signal LEFT before exiting into Northbound LEFT lane',
      },
      'right-lane': {
        zh: '出圈后驶入北行右侧对向车道',
        en: 'Exit into the right-hand oncoming lane',
      },
    },
    explanation: {
      zh: '正解：新加坡交通圈严格【顺时针（Clockwise）】旋转！入圈前观察并礼让【右侧】圈内来车 B；直行入圈时不打转向灯，绕过 9 点钟出口后打【左转向灯】，驶入 12 点钟方向的左侧北行车道！',
      en: 'Singapore roundabouts flow CLOCKWISE! Always give way to traffic from your RIGHT (Car B), enter turning LEFT, and signal LEFT just before exiting into the left northbound lane.',
    },
    cnHabitTrap: {
      zh: '国内环岛逆时针看左；新加坡交通圈顺时针看右、出圈打左灯！',
      en: 'CN roundabouts rotate counter-clockwise yielding left; SG rotates CLOCKWISE yielding RIGHT!',
    },
  },
  {
    id: 'right-turn-big-turn',
    number: 3,
    shortTitle: { zh: '3. 绿灯右转跨线大弯', en: '3. Wide Right Turn' },
    title: {
      zh: '场景 3：圆形绿灯亮（无右转绿箭头），右转横穿对向直行车道',
      en: 'Scenario 3: Solid Green Light Right Turn Across Oncoming Straight Car',
    },
    situation: {
      zh: '你是蓝车 A，前方亮起圆形绿灯（没有绿色右转箭头！），你打右灯准备右转往东走。此时对向（右侧车道向下）有橙车 B 正绿灯直行快速驶来。你该如何操作并驶入哪侧车道？',
      en: 'You are Blue Car A facing a solid circular GREEN light (NO green right arrow), intending to turn RIGHT (eastbound). Oncoming Orange Car B is driving straight south towards the junction. What must you do?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '趁绿灯一脚油门抢在对向直行车 B 之前右转切过去', en: 'Cut across sharply before oncoming Car B' },
      'give-way': {
        zh: '慢速推进待转但必须让对向直行车 B（及对向左转车）完全通过后再右转',
        en: 'Wait and GIVE WAY to oncoming straight Car B (and any oncoming left-turners) before turning right',
      },
      'illegal-stop': {
        zh: '圆形绿灯禁止右转，只能直行',
        en: 'Right turn is prohibited on a solid green ball',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '跨过路口后驶入东行方向的【左侧车道】（图上方 y=128 车道）',
        en: 'Turn into the LEFT side of the eastbound road (upper half y=128)',
      },
      'right-lane': {
        zh: '按国内习惯拐入图下方 y=192 车道（那是西行迎头逆行道！）',
        en: 'Turn into the lower half y=192 (head-on into westbound traffic!)',
      },
    },
    explanation: {
      zh: '正解：左行制下【右转】才是横跨对向车流的危险大弯！无右转绿箭头时必须让对向直行及对向左转车先行；转过去后，东行（向右开）的左侧车道在画面【上半幅（y=128）】，千万别拐进下半幅逆行！',
      en: 'In LHT, turning RIGHT is the wide turn across oncoming traffic! Yield to oncoming Car B, then enter the LEFT side of the eastbound carriageway (upper lane y=128).',
    },
    cnHabitTrap: {
      zh: '国内右转是贴边小弯几乎不用等对向车；新加坡右转等同国内左转大弯，抢行极易引发侧面重撞！',
      en: 'CN drivers treat "turn right" as a tiny kerb-hugging turn — in SG, turning right crosses oncoming traffic!',
    },
  },
  {
    id: 'uncontrolled-t-junction',
    number: 4,
    shortTitle: { zh: '4. T字路口支路让主路', en: '4. T-Junction Priority' },
    title: {
      zh: '场景 4：无红绿灯 T 字路口（支路汇入主干道）',
      en: 'Scenario 4: Uncontrolled T-Junction (Minor Road Emerging onto Main Road)',
    },
    situation: {
      zh: '你是尽头小支路上的蓝车 A，准备右转汇入横向主干道。主干道左侧与右侧均有车辆（橙车 B）正常行驶。谁有优先权？',
      en: 'You are Blue Car A on the terminating minor road of an uncontrolled T-junction, intending to turn right onto the through main road where Orange Car B is travelling. Who has priority?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '只要右侧没车就直接冲出去逼停左侧主路车', en: 'Pull out immediately forcing main-road Car B to brake' },
      'give-way': {
        zh: '小支路车辆必须停/减速，让主干道【左右两个方向所有车辆】先行！',
        en: 'Minor road MUST give way to ALL traffic (both left and right) on the through main road!',
      },
      'illegal-stop': {
        zh: '倒车退回小支路再掉头',
        en: 'Reverse back down the minor road',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '确认左右双向全清后，驶入东行【左侧车道】（上半幅 y=128）',
        en: 'Once BOTH directions are clear, enter the eastbound LEFT lane (upper half)',
      },
      'right-lane': {
        zh: '就近拐入下半幅西行逆向车道',
        en: 'Turn into the nearer lower lane (wrong-way westbound!)',
      },
    },
    explanation: {
      zh: '正解：在 T 字路口，尽头终止道路（支路）车辆地位最低，必须同时观察左右两侧，让主干道所有直行车先行！右转汇入东行道时务必跨过下半幅西行线，进入上半幅左侧东行道。',
      en: 'Traffic emerging from the terminating minor road at a T-junction must yield to ALL traffic from both directions on the main road, then enter the correct left-hand lane.',
    },
    cnHabitTrap: {
      zh: '从支路右转上主路时，国内左舵先穿左向再入右向；新加坡右舵先穿西行近端车道再入远端东行左道，左右双向都必须看清！',
      en: 'Turning right onto a two-way main road in SG requires crossing the near westbound lane to reach the far eastbound left lane!',
    },
  },
  {
    id: 'uncontrolled-crossroads',
    number: 5,
    shortTitle: { zh: '5. 无控十字路口让右', en: '5. Crossroads Yield Right' },
    title: {
      zh: '场景 5：无灯控无标志同等十字路口（或黄灯闪烁故障路口）',
      en: 'Scenario 5: Uncontrolled Crossroads — Give Way to Vehicles on Your RIGHT',
    },
    situation: {
      zh: '你是蓝车 A 准备直行通过无红绿灯、无让路牌的同等十字路口（或信号灯故障闪烁黄灯）。此时你的【右侧】横向道路正有橙车 B 向左直行驶近路口。你该怎么办？',
      en: 'You are Blue Car A going straight at an uncontrolled crossroads (or flashing amber out-of-order signals). Orange Car B is approaching simultaneously from your RIGHT. What do you do?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '我是直行车，加速抢在右侧橙车 B 前面冲过去', en: 'Speed up to beat Car B across the intersection' },
      'give-way': {
        zh: '减速并停车让【右侧】驶来的橙车 B 先行通过，确认安全后再直行',
        en: 'Slow down and GIVE WAY to Car B approaching from your RIGHT, then proceed straight',
      },
      'illegal-stop': {
        zh: '鸣喇叭示意右侧橙车 B 必须让我先行',
        en: 'Sound horn to claim right of way over Car B',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '保持在北行【左侧车道】（x=175）直行通过路口',
        en: 'Continue straight in the Northbound LEFT lane (x=175)',
      },
      'right-lane': {
        zh: '借右侧对向车道绕过路口',
        en: 'Swerve into the right-hand oncoming lane',
      },
    },
    explanation: {
      zh: '正解：新加坡铁律——在无交通灯/无标志十字路口，或红绿灯故障黄灯闪烁时，一律让【右侧（Right）】来车先行！因为左行制下右侧西行车第一时间直接切过你的左车道，且正对你的右侧驾驶座！',
      en: 'At uncontrolled intersections or flashing-amber junctions, ALWAYS give way to vehicles approaching from your RIGHT!',
    },
    cnHabitTrap: {
      zh: '记住三大“让右”场景大一统：进交通圈让右、无控十字让右、黄闪故障路口还是让右！',
      en: 'Unified SG Rule: Roundabouts, uncontrolled crossroads, and flashing amber signals ALL yield to the RIGHT!',
    },
  },
  {
    id: 'yellow-box-right-turn',
    number: 6,
    shortTitle: { zh: '6. 黄格路口右转特例', en: '6. Yellow Box Exception' },
    title: {
      zh: '场景 6：黄色方格路口（Yellow Box）——直行出口堵死 vs 右转出口畅通！',
      en: 'Scenario 6: Yellow Box Junction — Sole Legal Right-Turn Waiting Exception',
    },
    situation: {
      zh: '路口画有黄色交叉方格（Yellow Box）。前方直行出口已堵满车，但右侧东行出口【完全畅通】！你是蓝车 A 绿灯准备【右转】，仅因对向有橙车 B 直行而暂时转不过去。你能否驶入黄格内停车等待右转？',
      en: 'A Yellow Box covers the junction. Straight ahead is jammed, but the RIGHT-turn exit road IS CLEAR. You (Blue Car A) have a green light to turn RIGHT and are blocked ONLY by oncoming straight Car B. May you enter and wait inside the Yellow Box?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '不等对向车 B，直接硬拐冲出黄格', en: 'Force the right turn directly in front of oncoming Car B' },
      'give-way': {
        zh: '合法特例！可驶入黄格内停车等待对向橙车 B 过完，随即右转驶出畅通出口',
        en: 'LEGAL EXCEPTION! Enter Yellow Box, wait inside for oncoming Car B to clear, then complete right turn',
      },
      'illegal-stop': {
        zh: '绝对不可进黄格半步（按国内网状线逻辑死停在停止线后）',
        en: 'Never enter a Yellow Box under any circumstance (China grid rule)',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '待对向车清完后，驶入右侧畅通道路的【左侧东行道】（y=128）',
        en: 'Turn into the clear Eastbound LEFT lane (upper half)',
      },
      'right-lane': {
        zh: '改主意往前硬挤进已堵死的直行车道停在黄格里',
        en: 'Go straight instead and stop inside the box behind jammed traffic ($100 fine!)',
      },
    },
    explanation: {
      zh: '正解：这是 BTT 必考王牌题！黄格严禁出口拥堵时驶入，但【唯一法定例外】是：当你准备【右转】且右转后的出口畅通，仅因等待对向来车或前车同样待右转时，完全允许驶入黄格内停车待转！',
      en: 'Sole statutory Yellow Box exception: You MAY enter and wait inside the box when turning RIGHT if your exit lane is clear and you are only waiting for oncoming traffic!',
    },
    cnHabitTrap: {
      zh: '国内黄色网状线无论任何情况停在里面都违章；新加坡黄格专门为“右转待转”开了合法绿灯！',
      en: 'Unlike China’s 网状线 (zero stopping ever), SG explicitly permits right-turners with a clear exit to wait inside the Yellow Box!',
    },
  },
  {
    id: 'zebra-white-zigzag',
    number: 7,
    shortTitle: { zh: '7. 斑马线与白折线禁超', en: '7. Zebra & White Zig-Zag' },
    title: {
      zh: '场景 7：闪烁黄球灯斑马线 + 白色锯齿折线（White Zig-Zag）严禁超车',
      en: 'Scenario 7: Zebra Crossing (Belisha Beacons) & White Zig-Zag Overtaking Ban',
    },
    situation: {
      zh: '前方斑马线两端黄球灯闪烁，地面画有白色锯齿线（White Zig-Zag）。左侧路缘有行人正准备过街，前车 B 在白折线区内减速停下。此时右侧车道空旷，你能从右侧绕过前车 B 超车通过吗？',
      en: 'Approaching a Zebra Crossing with flashing yellow Belisha beacons and White Zig-Zag markings. Car B ahead slows/stops inside the zig-zag zone while a pedestrian waits at the left kerb. The right lane looks open — can you overtake Car B?',
    },
    correctAction: 'illegal-stop',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '趁行人还没走到右车道，打右灯从右侧快速超越前车 B', en: 'Overtake Car B quickly via the right lane before the pedestrian reaches it' },
      'give-way': {
        zh: '先把车靠在白折线边上临停放朋友下车，顺便等行人过街',
        en: 'Stop briefly at the kerb inside the white zig-zag to drop off a passenger',
      },
      'illegal-stop': {
        zh: '严禁超车也严禁临停上下客！老老实实留在原车道减速停在让路线/前车后礼让行人！',
        en: 'STRICTLY NO overtaking & NO passenger drop-off! Stay behind in lane and stop to yield to pedestrian!',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '全程保持在北行【左侧原车道】排队等待行人安全走完斑马线',
        en: 'Remain strictly in your LEFT lane until pedestrian completely clears crossing',
      },
      'right-lane': {
        zh: '在白色锯齿线区内变道超车（重罚 + 极易撞上被前车遮挡的行人！）',
        en: 'Change lanes to overtake inside White Zig-Zag zone (strict offence!)',
      },
    },
    explanation: {
      zh: '正解：斑马线前后的白色锯齿线（White Zig-Zag）受《行人过道条例》双重严管：① 绝对禁止超越区域内前方的车（前车挡住视线，超车极易撞飞正在过斑马线的行人！）；② 绝对禁止在白折线内泊车或临停上下客！不礼让斑马线行人直接扣 6 分！',
      en: 'Inside White Zig-Zag crossing zones, BOTH overtaking the leading vehicle AND stopping/parking to pick up/drop off passengers are strictly prohibited! Failing to yield to pedestrians = 6 demerit points.',
    },
    cnHabitTrap: {
      zh: '千万看清为什么前车在斑马线前减速——绝不能嫌前车慢就在白折线里变道超车（俗称“鬼探头杀手动作”）！',
      en: 'Never overtake a vehicle slowing/stopped before a crossing — it is almost certainly shielding a crossing pedestrian!',
    },
  },
  {
    id: 'expressway-merge-left',
    number: 8,
    shortTitle: { zh: '8. 快速公路左侧加速并线', en: '8. Expressway Left Merge' },
    title: {
      zh: '场景 8：从左侧加速车道（Acceleration Lane）汇入快速公路',
      en: 'Scenario 8: Joining an Expressway from the Left Acceleration Lane',
    },
    situation: {
      zh: '你是蓝车 A，正沿快速公路最左侧的加速匝道（Acceleration Lane）提速准备并入主路。主路左一慢车道（Lane 3）有橙车 B 行驶，最右侧为超车道（Lane 1）。你该如何安全汇入？',
      en: 'You are Blue Car A in the LEFT Acceleration Lane joining a 3-lane expressway. Orange Car B is cruising on the expressway’s leftmost lane, while the extreme RIGHT lane (Lane 1) is the fast overtaking lane. How do you merge?',
    },
    correctAction: 'give-way',
    correctLane: 'left-lane',
    actionOptions: {
      proceed: { zh: '直接一脚油门连跨三条道斜切冲进最右侧超车道（Lane 1）', en: 'Cut straight across all lanes into the extreme right fast lane (Lane 1)' },
      'give-way': {
        zh: '在加速车道提速匹配车流、打【右转向灯】、看右后视镜+转头看右肩死角，礼让主路车 B 后平顺并入最左主车道',
        en: 'Build speed in acceleration lane, signal RIGHT, check mirror & right blind spot, yield to Car B, and merge into LEFT lane',
      },
      'illegal-stop': {
        zh: '开到加速车道尽头直接急刹停死等空档',
        en: 'Drive to end of acceleration lane and slam brakes to a dead stop',
      },
    },
    laneOptions: {
      'left-lane': {
        zh: '先平顺汇入快速公路【最左侧主车道】（慢/常行道），站稳后再按需逐道变线',
        en: 'Merge cleanly into the LEFTMOST expressway lane first',
      },
      'right-lane': {
        zh: '一把方向横穿并入最右侧第 1 超车道（极度危险且违规！）',
        en: 'Sweep directly into the extreme right overtaking lane',
      },
    },
    explanation: {
      zh: '正解：新加坡快速公路入口在【左】，超车道在【右】！正确流程是在加速车道充分提速接近主路车速 → 打右转向灯 → 看右镜 + 回头瞥右肩盲点（MSB）→ 让主路车辆先行后平顺切入最左侧车道，绝不可一把连跨多车道冲进最右道！',
      en: 'In SG, ramps enter from the LEFT and fast traffic is on the RIGHT: match speed in the acceleration lane, use MSB (Mirrors -> Right Signal -> Right Shoulder Blind Spot), yield to main traffic, and merge into the leftmost lane first.',
    },
    cnHabitTrap: {
      zh: '国内高速从右侧进、打左灯看左肩；新加坡高速从左侧进、打【右灯】看【右肩】死角！完全镜像反转！',
      en: 'Mirror flip vs China: Enter on the LEFT, signal RIGHT, check RIGHT shoulder blind spot!',
    },
  },
];

// Top-down car helper (strictly shows white/yellow headlights at FRONT and red brake lights at REAR!)
const TopDownCar: React.FC<{
  x: number;
  y: number;
  angleDeg: number; // 0 = UP (-y), 90 = RIGHT (+x), 180 = DOWN (+y), -90 = LEFT (-x)
  color: string;
  label: string;
}> = ({ x, y, angleDeg, color, label }) => (
  <g transform={`translate(${x}, ${y}) rotate(${angleDeg})`}>
    <rect x="-11" y="-19" width="22" height="38" rx="6" fill={color} stroke="#0f172a" strokeWidth="1.5" />
    {/* Windscreen & Roof */}
    <rect x="-8" y="-9" width="16" height="18" rx="3" fill="rgba(255,255,255,0.28)" />
    {/* RHD Driver indicator dot on RIGHT side inside cabin! */}
    <circle cx="4.5" cy="-3" r="2.2" fill="#fde047" />
    {/* Headlights at FRONT (y = -19) */}
    <rect x="-9" y="-20" width="5" height="2.5" rx="1" fill="#fef08a" />
    <rect x="4" y="-20" width="5" height="2.5" rx="1" fill="#fef08a" />
    {/* Taillights at REAR (y = +19) */}
    <rect x="-9" y="17.5" width="5" height="2.5" rx="1" fill="#ef4444" />
    <rect x="4" y="17.5" width="5" height="2.5" rx="1" fill="#ef4444" />
    {/* Label upright */}
    <g transform={`rotate(${-angleDeg})`}>
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="10"
        fontWeight="800"
      >
        {label}
      </text>
    </g>
  </g>
);

export const JunctionSimulatorLab: React.FC<{ langMode: LangMode }> = ({ langMode }) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedAction, setSelectedAction] = useState<ActionChoice | null>(null);
  const [selectedLane, setSelectedLane] = useState<LaneChoice | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const sc = SCENARIOS[scenarioIdx];
  const isCorrect =
    submitted && selectedAction === sc.correctAction && selectedLane === sc.correctLane;

  const selectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedAction(null);
    setSelectedLane(null);
    setSubmitted(false);
  };

  const t = (text: LocalizedText) =>
    langMode === 'en' ? text.en : langMode === 'zh' ? text.zh : `${text.zh} / ${text.en}`;

  // Render strictly Left-Hand Traffic SVG scene (viewBox 0 0 420 300)
  // LHT Coordinates:
  // Vertical road: x=145..275, centre=210. Northbound (UP) = x=177, Southbound (DOWN) = x=243!
  // Horizontal road: y=95..225, centre=160. Eastbound (RIGHT) = y=127, Westbound (LEFT) = y=193!
  const renderSceneSvg = () => {
    if (sc.id === 'roundabout-clockwise') {
      return (
        <svg viewBox="0 0 420 300" className="w-full h-auto rounded-xl bg-emerald-950/90 border border-slate-700">
          {/* Approach roads */}
          <rect x="150" y="0" width="120" height="300" fill="#334155" />
          <rect x="0" y="95" width="420" height="120" fill="#334155" />
          {/* Centre dividers */}
          <line x1="210" y1="0" x2="210" y2="62" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="210" y1="248" x2="210" y2="300" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="0" y1="155" x2="115" y2="155" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="6 4" />
          <line x1="305" y1="155" x2="420" y2="155" stroke="#f8fafc" strokeWidth="2.5" strokeDasharray="6 4" />
          {/* Roundabout outer asphalt & central green island */}
          <circle cx="210" cy="155" r="95" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
          <circle cx="210" cy="155" r="42" fill="#15803d" stroke="#fde047" strokeWidth="3" />
          {/* CLOCKWISE circulation arrows around central island! */}
          {/* 12 o'clock -> pointing RIGHT (+x) */}
          <path d="M 192 98 A 58 58 0 0 1 232 98" fill="none" stroke="#fde047" strokeWidth="3" />
          <polygon points="236,99 227,92 228,104" fill="#fde047" />
          {/* 3 o'clock -> pointing DOWN (+y) */}
          <path d="M 268 138 A 58 58 0 0 1 268 175" fill="none" stroke="#fde047" strokeWidth="3" />
          <polygon points="267,180 262,170 274,171" fill="#fde047" />
          {/* 6 o'clock -> pointing LEFT (-x) */}
          <path d="M 228 213 A 58 58 0 0 1 188 213" fill="none" stroke="#fde047" strokeWidth="3" />
          <polygon points="184,212 194,207 193,219" fill="#fde047" />
          {/* 9 o'clock -> pointing UP (-y) */}
          <path d="M 152 172 A 58 58 0 0 1 152 135" fill="none" stroke="#fde047" strokeWidth="3" />
          <polygon points="153,130 147,140 159,139" fill="#fde047" />
          <text x="210" y="159" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
            CLOCKWISE ↻
          </text>
          {/* Give-Way dashed line at South 6 o'clock Left Entry */}
          <line x1="152" y1="246" x2="208" y2="246" stroke="#ffffff" strokeWidth="3" strokeDasharray="5 4" />
          {/* Correct Clockwise Path preview when submitted */}
          {submitted && (
            <path
              d="M 178 272 Q 140 215 140 155 Q 140 95 178 48 L 178 18"
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeDasharray="7 5"
            />
          )}
          {/* Car B circulating CLOCKWISE from RIGHT (4:30 -> 6:30 heading LEFT) */}
          <TopDownCar x={248} y={214} angleDeg={-105} color="#f97316" label="B" />
          {/* Car A at South LEFT lane entry */}
          <TopDownCar x={178} y={submitted && isCorrect ? 38 : 272} angleDeg={0} color="#2563eb" label="A" />
          <text x="16" y="22" fill="#cbd5e1" fontSize="11" fontWeight="700">
            LHT: Enter LEFT · Circulate CLOCKWISE · Yield RIGHT
          </text>
        </svg>
      );
    }

    if (sc.id === 'zebra-white-zigzag') {
      return (
        <svg viewBox="0 0 420 300" className="w-full h-auto rounded-xl bg-slate-900 border border-slate-700">
          <rect x="110" y="0" width="200" height="300" fill="#334155" />
          {/* Two northbound lanes on LEFT (110..210) + southbound on RIGHT (210..310) */}
          <line x1="160" y1="0" x2="160" y2="300" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="7 7" />
          {/* White Zig-Zag centre & kerb lines approaching Zebra Crossing! */}
          <polyline
            points="210,15 216,35 204,55 216,75 204,95"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <polyline
            points="210,150 216,172 204,194 216,216 204,238 216,260 204,282"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <polyline
            points="114,150 122,172 114,194 122,216 114,238 122,260 114,282"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          {/* Zebra stripes */}
          {[118, 142, 166, 190, 214, 238, 262, 286].map((zx) => (
            <rect key={zx} x={zx} y="106" width="14" height="34" fill="#f8fafc" />
          ))}
          {/* Flashing Yellow Belisha Beacons */}
          <circle cx="98" cy="123" r="9" fill="#facc15" stroke="#fef08a" strokeWidth="3" />
          <circle cx="322" cy="123" r="9" fill="#facc15" stroke="#fef08a" strokeWidth="3" />
          {/* Pedestrian at left kerb stepping onto crossing */}
          <circle cx="106" cy="142" r="6" fill="#38bdf8" />
          <text x="58" y="146" fill="#38bdf8" fontSize="10" fontWeight="700">
            Pedestrian
          </text>
          {/* Car B stopped/slowing in Left lane 1 before crossing */}
          <TopDownCar x={135} y={178} angleDeg={0} color="#f97316" label="B" />
          {/* Car A behind Car B */}
          <TopDownCar x={135} y={248} angleDeg={0} color="#2563eb" label="A" />
          {/* Illegal overtake X marker in lane 2 */}
          <text x="185" y="205" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="800">
            ✕ NO PASS
          </text>
          {/* Oncoming Car C on RIGHT half heading DOWN */}
          <TopDownCar x={260} y={55} angleDeg={180} color="#64748b" label="C" />
        </svg>
      );
    }

    if (sc.id === 'expressway-merge-left') {
      return (
        <svg viewBox="0 0 420 300" className="w-full h-auto rounded-xl bg-slate-900 border border-slate-700">
          {/* 3-lane expressway flowing UP (-y): x=145..325 */}
          <rect x="145" y="0" width="180" height="300" fill="#334155" />
          {/* Left acceleration ramp joining from bottom-left */}
          <polygon points="65,300 125,300 145,175 145,95 110,160" fill="#334155" />
          {/* Chevron gore markings */}
          <polygon points="118,245 143,245 143,185" fill="#1e293b" stroke="#ffffff" strokeWidth="2" />
          {/* Lane dividers: Lane 3 (left 145..205), Lane 2 (mid 205..265), Lane 1 Fast Right (265..325)! */}
          <line x1="205" y1="0" x2="205" y2="300" stroke="#ffffff" strokeWidth="2" strokeDasharray="8 8" />
          <line x1="265" y1="0" x2="265" y2="300" stroke="#ffffff" strokeWidth="2" strokeDasharray="8 8" />
          <line x1="145" y1="95" x2="145" y2="180" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="5 5" />
          {/* Direction arrows pointing UP */}
          <text x="175" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
            ↑ Slow (L3)
          </text>
          <text x="235" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
            ↑ Mid (L2)
          </text>
          <text x="295" y="34" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="800">
            ↑ FAST (L1)
          </text>
          {submitted && (
            <path
              d="M 102 262 Q 130 190 172 115 L 175 55"
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeDasharray="7 5"
            />
          )}
          {/* Car B on Expressway Left Lane 3 */}
          <TopDownCar x={175} y={195} angleDeg={0} color="#f97316" label="B" />
          {/* Car A in Left Acceleration Ramp */}
          <TopDownCar
            x={submitted && isCorrect ? 175 : 104}
            y={submitted && isCorrect ? 72 : 258}
            angleDeg={submitted && isCorrect ? 0 : 18}
            color="#2563eb"
            label="A"
          />
        </svg>
      );
    }

    // Standard 4-way / T-junction LHT canvas:
    // Northbound (UP) x=177, Southbound (DOWN) x=243
    // Eastbound (RIGHT) y=127, Westbound (LEFT) y=193
    const isT = sc.id === 'uncontrolled-t-junction';
    return (
      <svg viewBox="0 0 420 300" className="w-full h-auto rounded-xl bg-emerald-950/90 border border-slate-700">
        {/* Horizontal road */}
        <rect x="0" y="95" width="420" height="130" fill="#334155" />
        {/* Vertical road (bottom only if T-junction, else full) */}
        <rect x="145" y={isT ? 95 : 0} width="130" height={isT ? 205 : 300} fill="#334155" />

        {/* Pre-signal Left-Turn Slip Road for Scenario 1 */}
        {sc.id === 'red-light-vs-slip' && (
          <>
            <path d="M 155 280 Q 135 225 75 205" fill="none" stroke="#334155" strokeWidth="36" />
            {/* Traffic island triangle */}
            <polygon points="140,225 140,248 112,225" fill="#15803d" stroke="#cbd5e1" strokeWidth="2" />
            {/* Slip road Give-Way dashed line */}
            <line x1="92" y1="196" x2="112" y2="224" stroke="#ffffff" strokeWidth="3" strokeDasharray="4 3" />
            {/* Main RED Traffic Light */}
            <rect x="116" y="70" width="20" height="44" rx="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="126" cy="80" r="5.5" fill="#ef4444" />
            <circle cx="126" cy="92" r="5" fill="#334155" />
            <circle cx="126" cy="104" r="5" fill="#334155" />
          </>
        )}

        {/* Yellow Box criss-cross grid for Scenario 6 */}
        {sc.id === 'yellow-box-right-turn' && (
          <g>
            <rect
              x="148"
              y="98"
              width="124"
              height="124"
              fill="rgba(250, 204, 21, 0.12)"
              stroke="#facc15"
              strokeWidth="3"
            />
            <line x1="148" y1="98" x2="272" y2="222" stroke="#facc15" strokeWidth="2" />
            <line x1="272" y1="98" x2="148" y2="222" stroke="#facc15" strokeWidth="2" />
            <line x1="210" y1="98" x2="272" y2="160" stroke="#facc15" strokeWidth="2" />
            <line x1="148" y1="160" x2="210" y2="222" stroke="#facc15" strokeWidth="2" />
            <line x1="210" y1="98" x2="148" y2="160" stroke="#facc15" strokeWidth="2" />
            <line x1="272" y1="160" x2="210" y2="222" stroke="#facc15" strokeWidth="2" />
            {/* Blocked cars in straight Northbound exit */}
            <TopDownCar x={177} y={68} angleDeg={0} color="#64748b" label="Jam" />
            <TopDownCar x={177} y={24} angleDeg={0} color="#64748b" label="Jam" />
          </g>
        )}

        {/* Solid Green Light indicator for Scenario 3 & 6 */}
        {(sc.id === 'right-turn-big-turn' || sc.id === 'yellow-box-right-turn') && (
          <g>
            <rect x="116" y="66" width="20" height="44" rx="4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
            <circle cx="126" cy="76" r="5" fill="#334155" />
            <circle cx="126" cy="88" r="5" fill="#334155" />
            <circle cx="126" cy="100" r="5.5" fill="#22c55e" />
          </g>
        )}

        {/* Centre White Divider Lines */}
        {!isT && (
          <line x1="210" y1="0" x2="210" y2="95" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="7 5" />
        )}
        <line x1="210" y1="225" x2="210" y2="300" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="7 5" />
        <line x1="0" y1="160" x2="145" y2="160" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="7 5" />
        <line x1="275" y1="160" x2="420" y2="160" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="7 5" />

        {/* Subtle LHT Lane Direction Arrows */}
        <text x="52" y="131" fill="#94a3b8" fontSize="11" fontWeight="700">
          → Eastbound (Left)
        </text>
        <text x="305" y="198" fill="#94a3b8" fontSize="11" fontWeight="700">
          ← Westbound (Left)
        </text>
        {!isT && sc.id !== 'yellow-box-right-turn' && (
          <text x="243" y="22" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
            ↓ Oncoming
          </text>
        )}

        {/* Animated/Highlighted Correct Path when submitted */}
        {submitted && sc.id === 'red-light-vs-slip' && (
          <path
            d="M 164 265 Q 130 205 60 193"
            fill="none"
            stroke="#34d399"
            strokeWidth="4"
            strokeDasharray="6 4"
          />
        )}
        {submitted &&
          (sc.id === 'right-turn-big-turn' ||
            sc.id === 'uncontrolled-t-junction' ||
            sc.id === 'yellow-box-right-turn') && (
            <path
              d="M 177 262 L 177 165 Q 177 127 235 127 L 365 127"
              fill="none"
              stroke="#34d399"
              strokeWidth="4"
              strokeDasharray="6 4"
            />
          )}
        {submitted && sc.id === 'uncontrolled-crossroads' && (
          <path
            d="M 177 262 L 177 28"
            fill="none"
            stroke="#34d399"
            strokeWidth="4"
            strokeDasharray="6 4"
          />
        )}

        {/* Scenario-specific Car B (Hazard / Priority Vehicle) */}
        {sc.id === 'red-light-vs-slip' && (
          <TopDownCar x={235} y={193} angleDeg={-90} color="#f97316" label="B" />
        )}
        {(sc.id === 'right-turn-big-turn' || sc.id === 'yellow-box-right-turn') && (
          <TopDownCar x={243} y={62} angleDeg={180} color="#f97316" label="B" />
        )}
        {sc.id === 'uncontrolled-t-junction' && (
          <>
            <TopDownCar x={95} y={127} angleDeg={90} color="#f97316" label="B1" />
            <TopDownCar x={315} y={193} angleDeg={-90} color="#f97316" label="B2" />
          </>
        )}
        {sc.id === 'uncontrolled-crossroads' && (
          <TopDownCar x={305} y={193} angleDeg={-90} color="#f97316" label="B" />
        )}

        {/* Player Car A on Northbound LEFT lane (x=177) */}
        <TopDownCar
          x={
            submitted && isCorrect
              ? sc.id === 'red-light-vs-slip'
                ? 55
                : sc.id === 'uncontrolled-crossroads'
                  ? 177
                  : sc.id === 'yellow-box-right-turn'
                    ? 185
                    : 345
              : sc.id === 'red-light-vs-slip'
                ? 145
                : 177
          }
          y={
            submitted && isCorrect
              ? sc.id === 'red-light-vs-slip'
                ? 193
                : sc.id === 'uncontrolled-crossroads'
                  ? 42
                  : sc.id === 'yellow-box-right-turn'
                    ? 162
                    : 127
              : sc.id === 'red-light-vs-slip'
                ? 242
                : 262
          }
          angleDeg={
            submitted && isCorrect
              ? sc.id === 'red-light-vs-slip'
                ? -90
                : sc.id === 'uncontrolled-crossroads'
                  ? 0
                  : sc.id === 'yellow-box-right-turn'
                    ? 35
                    : 90
              : sc.id === 'red-light-vs-slip'
                ? -32
                : 0
          }
          color="#2563eb"
          label="A"
        />
      </svg>
    );
  };

  return (
    <div className="space-y-5">
      {/* 8 Scenario Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {SCENARIOS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectScenario(idx)}
            className={`px-3 py-2 rounded-xl text-left text-xs font-bold border transition-all ${
              scenarioIdx === idx
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
            }`}
          >
            {langMode === 'en' ? item.shortTitle.en : item.shortTitle.zh}
          </button>
        ))}
      </div>

      {/* Main Split Grid: Top-Down SVG Simulator + Interactive Decision Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
              <Compass className="w-4 h-4" />
              {langMode === 'en'
                ? 'Top-Down LHT Road View (Yellow Dot = Right-Side Driver)'
                : '俯视左行实景沙盘（车内黄点 = 右舵驾驶员位置）'}
            </span>
            <span>
              {scenarioIdx + 1} / {SCENARIOS.length}
            </span>
          </div>

          {renderSceneSvg()}

          <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-600 inline-block" />
              {langMode === 'en' ? 'Car A = You' : '蓝车 A = 你的车辆'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-orange-500 inline-block" />
              {langMode === 'en' ? 'Car B = Other Traffic' : '橙车 B = 相关方向来车'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-300 inline-block" />
              {langMode === 'en' ? 'RHD Driver Seat (Right)' : '右舵驾驶座（贴近中线）'}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div>
              <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white">
                {t(sc.title)}
              </h3>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {t(sc.situation)}
              </p>
            </div>

            {/* Decision 1: Right-of-Way Action */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {langMode === 'en'
                  ? 'Step 1 — Choose Right-of-Way Action:'
                  : '第一步：做出优先通行权判断'}
              </div>
              {(['proceed', 'give-way', 'illegal-stop'] as const).map((act) => (
                <button
                  key={act}
                  type="button"
                  onClick={() => {
                    setSelectedAction(act);
                    setSubmitted(false);
                  }}
                  className={`w-full text-left p-3 rounded-xl border text-xs md:text-sm font-medium transition-all ${
                    selectedAction === act
                      ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-500 text-blue-900 dark:text-blue-100 ring-1 ring-blue-500'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-blue-300'
                  }`}
                >
                  {t(sc.actionOptions[act])}
                </button>
              ))}
            </div>

            {/* Decision 2: Target Lane */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {langMode === 'en'
                  ? 'Step 2 — Pick Target Lane to Enter / Stay In:'
                  : '第二步：选择目标驶入/保持的车道（防逆行！）'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['left-lane', 'right-lane'] as const).map((ln) => (
                  <button
                    key={ln}
                    type="button"
                    onClick={() => {
                      setSelectedLane(ln);
                      setSubmitted(false);
                    }}
                    className={`text-left p-3 rounded-xl border text-xs font-medium transition-all ${
                      selectedLane === ln
                        ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-500 text-indigo-900 dark:text-indigo-100 ring-1 ring-indigo-500'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {t(sc.laneOptions[ln])}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Submit / Reset Bar */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              disabled={!selectedAction || !selectedLane}
              onClick={() => setSubmitted(true)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white text-xs md:text-sm font-bold shadow-sm"
            >
              <Play className="w-4 h-4" />
              <span>
                {langMode === 'en' ? 'Run LHT Simulation & Check' : '执行左行推演并验证答案'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedAction(null);
                setSelectedLane(null);
                setSubmitted(false);
              }}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Verdict & Explanation */}
          {submitted && (
            <div
              className={`rounded-xl p-4 border space-y-2 text-xs md:text-sm ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                  : 'bg-red-50 dark:bg-red-950/35 border-red-300 dark:border-red-800 text-red-950 dark:text-red-100'
              }`}
            >
              <div className="font-extrabold flex items-center gap-2">
                {isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                )}
                <span>
                  {isCorrect
                    ? langMode === 'en'
                      ? 'Spot On! Safe Left-Hand Traffic Execution!'
                      : '完美通过！你的左行路权与车道选择完全正确！'
                    : langMode === 'en'
                      ? 'Danger / Traffic Offence! Check the green LHT path on the map!'
                      : '危险或违章！请对照左侧沙盘绿色正确轨迹纠正肌肉记忆！'}
                </span>
              </div>
              <p className="leading-relaxed">{t(sc.explanation)}</p>
              <div className="pt-2 border-t border-black/10 dark:border-white/10 flex items-start gap-2 text-amber-800 dark:text-amber-300 font-semibold">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{t(sc.cnHabitTrap)}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
