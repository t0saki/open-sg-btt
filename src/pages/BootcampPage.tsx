import React, { useCallback, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ALL_QUESTIONS, VISUAL_CATALOG, VISUAL_MAP } from '../data';
import { useAppStore } from '../store/AppContext';
import { shuffleWithRng } from '../store/examGenerator';
import {
  curateGolden120Questions,
  HIGH_RISK_35_VISUAL_IDS,
} from '../store/golden120';
import { uiText } from '../store/i18n';
import type { NavTab } from '../store/types';
import type { VisualItemMeta } from '../types/schema';
import { VisualRenderer } from '../visuals/VisualRenderer';

interface BootcampPageProps {
  onNavigate: (tab: NavTab) => void;
}

type BootcampStage = 1 | 2 | 3 | 4;

interface FatalInversionCard {
  id: string;
  num: number;
  tagZh: string;
  tagEn: string;
  titleZh: string;
  titleEn: string;
  cnHabitZh: string;
  cnHabitEn: string;
  sgRuleZh: string;
  sgRuleEn: string;
  visualId?: string;
}

const FATAL_15_INVERSIONS: FatalInversionCard[] = [
  {
    id: 'inv-1',
    num: 1,
    tagZh: '车道反转 · 4分违例',
    tagEn: 'Lane Inversion · 4 Pts',
    titleZh: '靠左行驶 + 最右第 1 车道仅作超车道',
    titleEn: 'Keep Left + Extreme Right Lane 1 = Overtaking Only',
    cnHabitZh: '国内靠右行驶，最左侧是快车道，高速出口在右侧。',
    cnHabitEn: 'China: Keep right; leftmost lane is fast lane; highway exits on right.',
    sgRuleZh:
      '新加坡全靠左行！最右侧为 Lane 1（超车道），超车后必须回左道，霸占右道慢行属 Road Hogging（扣 4 分）！快速公路出口与路肩全部在最左侧！',
    sgRuleEn:
      'SG: Keep left! Extreme RIGHT is Lane 1 (overtaking only — hogging it = 4 demerit pts). Expressway exits and emergency shoulders are on the LEFT!',
    visualId: 'sign-keep-left',
  },
  {
    id: 'inv-2',
    num: 2,
    tagZh: '头号杀手 · 12分+$400',
    tagEn: '#1 Fail Trap · 12 Pts',
    titleZh: '红灯严禁直接左转（除非绿箭头或辅道让路牌）',
    titleEn: 'NO Left Turn on Red (Unless Green Arrow or Slip Road)',
    cnHabitZh: '国内无箭头红灯默认可以右转（小转弯）。',
    cnHabitEn: 'China: Turning right on a circular red light is allowed by default.',
    sgRuleZh:
      '新加坡红灯直接左转 = 闯红灯（扣 12 分 + 罚 $400，P 牌再犯一次直接吊销）！仅在①亮绿色左转箭头，或②红绿灯前有独立分流辅道（Slip Road + 倒三角 Give Way 让路牌）时才可减速让行左转！',
    sgRuleEn:
      'Turning left on red in SG = Beating Red Light (12 pts + $400)! Allowed ONLY on a Green Left Arrow OR via a channelised Slip Road before the signal governed by a Give Way sign.',
    visualId: 'scenario-red-light-no-left-turn',
  },
  {
    id: 'inv-3',
    num: 3,
    tagZh: '绝对反转 · 必考母题',
    tagEn: 'Default Banned',
    titleZh: '无牌默认严禁掉头（U-Turn）！见牌才可掉头',
    titleEn: 'U-Turn PROHIBITED by Default Unless U-Turn Sign Posted',
    cnHabitZh: '国内只要没有“禁止掉头”标志且非实线，路口默认允许掉头。',
    cnHabitEn: 'China: U-turns are permitted unless a No U-Turn sign forbids them.',
    sgRuleZh:
      '新加坡完全相反！所有路口与中央分界堤开口默认严禁掉头，只有立了蓝底白箭头的「允许掉头 U-Turn」标志才允许掉头！',
    sgRuleEn:
      'Complete opposite in SG: U-turns are ILLEGAL at all junctions/openings unless an explicit blue "U-Turn Permitted" sign is displayed!',
    visualId: 'sign-u-turn-allowed',
  },
  {
    id: 'inv-4',
    num: 4,
    tagZh: '方向反转 · 顺时针',
    tagEn: 'Clockwise Flow',
    titleZh: '交通圈（环岛）顺时针旋转 + 必须让右方来车',
    titleEn: 'Roundabouts Flow CLOCKWISE + Give Way to RIGHT',
    cnHabitZh: '国内环岛逆时针转，进环岛看左方来车。',
    cnHabitEn: 'China: Counter-clockwise roundabouts; yield to traffic from left.',
    sgRuleZh:
      '新加坡称环岛为「交通圈 Roundabout」：左转驶入、顺时针绕行！入圈前必须停车/减速让所有从你【右侧】驶来的圈内车辆先行；出圈前提前打左转向灯！',
    sgRuleEn:
      'Enter left, circulate CLOCKWISE, and ALWAYS give way to traffic approaching from your RIGHT! Signal LEFT before exiting.',
    visualId: 'scenario-roundabout-clockwise',
  },
  {
    id: 'inv-5',
    num: 5,
    tagZh: '大弯跨线 · 路权核心',
    tagEn: 'Wide Right Turn',
    titleZh: '右转是大转弯（跨对向车道）· 必须让直行与左转车',
    titleEn: 'Turning RIGHT Crosses Oncoming Lanes — Yield to Oncoming',
    cnHabitZh: '国内左转是大弯，右转是小弯。',
    cnHabitEn: 'China: Left turn is wide; right turn is tight.',
    sgRuleZh:
      '新加坡右转需横跨对向车道（大弯）！无绿箭头保护右转时，必须让对向直行车辆及对向左转车辆先行；无控十字路口/T字路口遵循「支路让主路、同级让右方来车」！',
    sgRuleEn:
      'In SG, turning RIGHT is the wide turn across oncoming traffic—you must yield to oncoming straight and left-turning vehicles. At uncontrolled junctions, give way to the RIGHT!',
  },
  {
    id: 'inv-6',
    num: 6,
    tagZh: '信号顺序 · 无红黄同亮',
    tagEn: 'Signal Sequence',
    titleZh: '红绿灯顺序：绿 → 黄 → 红 → 直接变绿！',
    titleEn: 'Traffic Light Cycle: Green → Amber → Red → Green Directly',
    cnHabitZh: '部分英联邦地区红变绿前有“红+黄”，国内有读秒倒计时。',
    cnHabitEn: 'UK/HK use Red+Amber before Green; China uses countdown timers.',
    sgRuleZh:
      '新加坡红灯直接跳绿灯（绝无红+黄同亮）！常亮黄灯 = 必须在停止线后停车（除非距离过近急刹会导致追尾）；路口闪烁黄灯（Flashing Amber）= 信号故障/警示，减速并让右方来车！',
    sgRuleEn:
      'SG goes Red -> Green directly (NO Red+Amber)! Steady Amber means STOP unless too close to brake safely. Flashing Amber = slow down & give way to the RIGHT.',
    visualId: 'sign-amber-beacon',
  },
  {
    id: 'inv-7',
    num: 7,
    tagZh: '周六陷阱 · 4分+$130',
    tagEn: 'Saturday Trap',
    titleZh: '全天巴士道（黄+红双线）周六早 7:30 至晚 11:00 照常抓拍！',
    titleEn: 'Full-Day Bus Lane (Yellow+Red) Operates ALL SATURDAY!',
    cnHabitZh: '误以为周末两天公交专用道都不限行。',
    cnHabitEn: 'Assuming bus lanes are free all weekend (Sat & Sun).',
    sgRuleZh:
      '① 普通巴士道（单黄实线）：周一至周五 7:30–9:30 AM 及 5:00–8:00 PM（周六/周日/公假不限）；② 全天巴士道（黄+红双实线）：周一至【周六】7:30 AM – 11:00 PM 连续 15.5 小时禁行（仅周日与公假豁免）！只有虚线段才可借道左转进支路。',
    sgRuleEn:
      'Normal (Yellow): Mon–Fri 7:30–9:30am & 5–8pm. Full-Day (Yellow+Red): Mon–SAT 7:30am–11:00pm (active all Saturday!). Enter dashed break ONLY to turn left into a side road.',
    visualId: 'marking-bus-lane-fullday',
  },
  {
    id: 'inv-8',
    num: 8,
    tagZh: '唯一例外 · 必考细节',
    tagEn: 'Sole Exception',
    titleZh: '黄格路口（Yellow Box）右转待转唯一合法例外',
    titleEn: 'Yellow Box Junction: Sole Exception When Turning RIGHT',
    cnHabitZh: '国内网状线区域任何情况下停车均算违章。',
    cnHabitEn: 'China: Stopping inside yellow mesh box is illegal in all cases.',
    sgRuleZh:
      '出口未清空严禁驶入黄格（罚 $100 / 0 记分）——但【唯一例外】：当你准备【右转】，且你的去路是畅通的，仅因等待对向直行车或前车右转而暂停在黄格内，完全合法！',
    sgRuleEn:
      'Never enter a Yellow Box unless your exit is clear ($100 fine, 0 pts)—SOLE EXCEPTION: waiting inside to turn RIGHT when blocked only by oncoming traffic or vehicles waiting to turn right!',
    visualId: 'marking-yellow-box-junction',
  },
  {
    id: 'inv-9',
    num: 9,
    tagZh: '行人过道 · 6分重罚',
    tagEn: 'Crossings · 6 Pts',
    titleZh: '白锯齿线严禁超车/停车 + 按钮过道「绿人闪烁」规则',
    titleEn: 'White Zig-Zags (No Overtaking/Stopping) & Flashing Green Man',
    cnHabitZh: '斑马线前变道超车，或看到绿人闪烁误以为行人还能上马路。',
    cnHabitEn: 'Changing lanes near crossings or misunderstanding flashing green man.',
    sgRuleZh:
      '斑马线（带闪烁黄球灯 Belisha Beacon）两侧【白色锯齿线】内严禁停车且严禁超越任何车辆！按钮过道（Pelican）【绿人闪烁】表示路边行人不可再踏入过道，已在路中的行人快步通过；距过道/天桥/地下道 50 米内行人必须使用过街设施！',
    sgRuleEn:
      'Inside White Zig-Zags: STRICTLY NO stopping AND NO overtaking! Flashing Green Man = pedestrians on kerb must NOT start crossing. Pedestrians within 50m of a crossing/bridge must use it.',
    visualId: 'marking-white-zig-zag-crossing',
  },
  {
    id: 'inv-10',
    num: 10,
    tagZh: '换证必知 · 吊销红线',
    tagEn: 'Converted QDL P-Plate',
    titleZh: '换证首年必须贴「无字母荧光橙三角牌」· 满 13 分直接吊销！',
    titleEn: '1-Year Probationary Triangle Plate & 13-Point Revocation',
    cnHabitZh: '以为国内老驾龄换证后不算新手，或以为 P 牌印有字母 P、不能上高速。',
    cnHabitEn: 'Thinking PRC veterans skip SG probation, or thinking P-plate has a letter P / highway ban.',
    sgRuleZh:
      '刚换出的新加坡驾照首年属【1 年试用期】！必须贴法定新手牌——黄绿底【荧光橙色等边三角形】（上面没有字母 P！），从车外看贴于前后挡风玻璃【右上角】（连续2次不贴可吊销）！12个月内扣分超过 12 分（即 ≥13 分）直接吊销驾照且不可二次换证！注：P 牌【可以】上快速公路，L 牌学车严禁上快速公路！',
    sgRuleEn:
      'Converted QDL holders have 1-year probation! Must display fluorescent orange triangle on yellow-green square plate (NO letter "P") at top-right of front & rear windscreens viewed from OUTSIDE. >12 pts (13+ pts) = REVOCATION! P-plate CAN use expressways; L-plate CANNOT.',
  },
  {
    id: 'inv-11',
    num: 11,
    tagZh: '加罚区域 · +2额外记分',
    tagEn: '+2 Extra Demerit Pts',
    titleZh: '学校区（School Zone）与乐龄安全区（Silver Zone）40 限速 + 额外加扣 2 分',
    titleEn: 'School & Silver Zones: 40 km/h + 2 Extra Demerit Points',
    cnHabitZh: '只注意减速，不知道区域内违章有额外记分叠加。',
    cnHabitEn: 'Unaware of extra demerit point surcharge inside special zones.',
    sgRuleZh:
      '学校区（红色防滑路面/闪琥珀灯）与乐龄区（Silver Zone，部分新街区签到 30 km/h）标准限速 40 km/h！在区内发生计分违例（如闯红灯 12 分），额外加扣 +2 分（直接 14 分秒吊销 P 牌）！',
    sgRuleEn:
      'School Zones (red road surface) & Silver Zones are 40 km/h (30 km/h where signed) AND add +2 EXTRA demerit points on top of any scheduled offence!',
    visualId: 'sign-silver-zone',
  },
  {
    id: 'inv-12',
    num: 12,
    tagZh: '带娃必考 · Grab不豁免',
    tagEn: 'Child <1.35m Law',
    titleZh: '身高不足 1.35 米儿童必须用安全座椅（德士后排豁免 vs Grab私召车不豁免！）',
    titleEn: 'Child < 1.35m Booster Seat: Taxis Exempt vs Grab/PHV NOT Exempt',
    cnHabitZh: '按年龄算安全座椅，或以为打网约车 Grab 也不用安全座椅。',
    cnHabitEn: 'Judging by age instead of 1.35m height, or thinking Grab is exempt like taxis.',
    sgRuleZh:
      '不论年龄，只要身高低于 1.35 米，乘私家车或私召车（Grab/Gojek PHV）必须使用合格儿童安全座椅/增高垫（违者罚 $150 + 扣 3 分）！传统街招德士（Taxi）仅在儿童坐后排时豁免。',
    sgRuleEn:
      'Anyone under 1.35m height MUST use an approved child restraint/booster (3 pts + $150). Traditional Taxis exempt in rear seat; Private Hire Cars (Grab/PHV) are NOT exempt!',
  },
  {
    id: 'inv-13',
    num: 13,
    tagZh: '精确米数 · 秒杀数字题',
    tagEn: '3m / 6m / 9m / 20m',
    titleZh: '禁停与安全距离黄金口诀：消 3 · 路 6 · 巴 9 · 牌 20 · 人 50 · 骑 1.5',
    titleEn: 'Exact Metres: 3m Hydrant · 6m Junction · 9m Bus Stop · 20m Triangle',
    cnHabitZh: '国内是“口五站三”（路口50米、公交站30米），直接套用必错！',
    cnHabitEn: 'China uses 50m junction / 30m bus stop ("口五站三") — guaranteed wrong in SG!',
    sgRuleZh:
      '背死这串数字：消防栓两侧【3米】内禁停、路口【6米】内禁停、巴士站【9米】内禁停！普通道路抛锚警示三角牌放车后至少【20米】！行人【50米】内必须走过街设施！超越自行车留至少【1.5米】横向间距！',
    sgRuleEn:
      'Memorize cold: 3m fire hydrant, 6m junction, 9m bus stop (NO parking); >=20m breakdown triangle; 50m pedestrian crossing rule; >=1.5m passing clearance for cyclists!',
  },
  {
    id: 'inv-14',
    num: 14,
    tagZh: '右舵实操 · 高频手势',
    tagEn: 'RHD Right-Arm Signals',
    titleZh: '右舵车驾驶员伸【右手】打手势 + 雨天水滑/涉水处置',
    titleEn: 'RHD Right-Arm Signals & Aquaplaning / Wet Brakes SOP',
    cnHabitZh: '国内左舵伸左手；水滑急踩刹车。',
    cnHabitEn: 'LHD left-arm signals; braking hard on water.',
    sgRuleZh:
      '新加坡右舵驾驶座在右侧，手势全部伸出【右车窗】：① 右臂平伸掌心向前 = 右转/向右变道；② 右臂平伸掌心向下慢速上下摆 = 减速或停车；③ 右臂低于肩前挥 = 让后车超车！水滑（Waterplaning）轻抬油门握稳方向盘绝不急刹；涉水后低速轻点刹车烘干制动片！',
    sgRuleEn:
      'RHD driver uses RIGHT arm: straight palm forward = Turn Right; palm down up-and-down = Slow/Stop; wave rear-to-front = Ready to be Overtaken. Aquaplaning = ease off gas, hold wheel straight (NO braking)!',
    visualId: 'signal-driver-slow-down-stop',
  },
  {
    id: 'inv-15',
    num: 15,
    tagZh: '换证避坑 · 官方新规',
    tagEn: 'Conversion & 2026 Fee',
    titleZh: '国内公证处/小白本无效！认准新加坡注册翻译公司 + 期限新规',
    titleEn: 'SG-Registered Translation Only + 12m/3m Conversion Deadlines',
    cnHabitZh: '拿国内公证处翻译件或某宝“国际驾照小白本”去交警总部被拒。',
    cnHabitEn: 'Bringing Mainland Notary translations or online "IDL booklets" (rejected!).',
    sgRuleZh:
      'SPF 交警只认【新加坡 ACRA 注册翻译公司】/ 新加坡法院认证翻译！长期准证须在首次入境 12 个月内换证（新 PR/公民 3 个月内）；若驾照在首张准证签发后考取，必须提供 12 个月内住满国内 6 个月证明！BTT 考费 $6.50（2026年3月13日起调至 $7.20），换发 QDL 费 $50。',
    sgRuleEn:
      'SPF accepts SG-registered translation companies / SG Court translators (Mainland Notary & online IDL booklets rejected!). Convert within 12m of entry (3m for new PR/SC). BTT fee $6.50 ($7.20 from 13 Mar 2026); QDL $50.',
  },
];

const MASTER_NUMBERS_TABLE: Array<{
  catZh: string;
  catEn: string;
  value: string;
  detailZh: string;
  detailEn: string;
}> = [
  {
    catZh: 'BTT 及格标准',
    catEn: 'BTT Pass Mark',
    value: '45 / 50 (90%)',
    detailZh: '50题3选1 · 50分钟 · 最多错5题 · 成绩终身有效',
    detailEn: '50 3-option MCQs · 50 mins · max 5 wrong · valid for life',
  },
  {
    catZh: '各级法定限速',
    catEn: 'Speed Limits',
    value: '50 / 90 / 40 km/h',
    detailZh: '无牌默认50 · 快速公路默认90(隧道70/80) · 学区/乐龄区40(部分30) · 重型车60',
    detailEn: 'Default 50 · Expressway 90 (Tunnel 70/80) · School/Silver 40 · Heavy 60',
  },
  {
    catZh: '巴士专用道时间',
    catEn: 'Bus Lane Hours',
    value: '五高峰 vs 六全天',
    detailZh: '单黄线: 周一至五 7:30-9:30 & 17:00-20:00 | 黄+红线: 周一至六 7:30-23:00',
    detailEn: 'Yellow: Mon–Fri 7:30–9:30am & 5–8pm | Yellow+Red: Mon–Sat 7:30am–11pm',
  },
  {
    catZh: '禁停红线米数',
    catEn: 'No-Parking Metres',
    value: '3m · 6m · 9m',
    detailZh: '消防栓3米 · 路口6米 · 巴士站9米 · 白锯齿线内禁停且禁超车',
    detailEn: '3m hydrant · 6m junction · 9m bus stop · White zig-zag no stop/overtake',
  },
  {
    catZh: '车距与车长法则',
    catEn: 'Following Gap',
    value: '2s / 4s · 16km/h',
    detailZh: '晴天2秒 · 雨天4秒 · 每16 km/h留1个车身长(80 km/h = 5车长)',
    detailEn: '2s dry / 4s wet · 1 car length per 16 km/h (80 km/h = 5 lengths)',
  },
  {
    catZh: '酒驾法定红线',
    catEn: 'Alcohol Limit',
    value: '35 µg / 80 mg',
    detailZh: '呼气 35微克/100ml 或 血液 80毫克/100ml（即使未超标失控仍违法）',
    detailEn: '35 µg/100ml breath OR 80 mg/100ml blood',
  },
  {
    catZh: '儿童座椅与轮胎灯光',
    catEn: 'Child, Tyre & Lights',
    value: '<1.35m · 1.6mm · 7-7',
    detailZh: '儿童<1.35m必用安全椅(Grab不豁免) · 胎纹≥1.6mm · 晚7:00至早7:00开近光灯',
    detailEn: 'Child <1.35m (Grab not exempt) · Tread >=1.6mm · Headlights 7pm–7am',
  },
  {
    catZh: 'DIPS 吊销与扣分',
    catEn: 'DIPS Demerit Pts',
    value: '13+吊销 / 24+停牌',
    detailZh: 'P牌首年≥13分吊销 · 正式24个月≥24分停牌 · 闯红灯/开车拿手机12分 · 学区乐龄区+2分',
    detailEn: 'P-plate 13+ revoke · Regular 24+ suspend · Red light/Phone 12 pts · Zone +2 pts',
  },
];

export const BootcampPage: React.FC<BootcampPageProps> = ({ onNavigate }) => {
  const {
    state,
    togglePlanStep,
    recordAnswer,
    toggleBookmark,
    recordSignQuizAnswer,
    activeMistakeIds,
  } = useAppStore();
  const { langMode, completedPlanSteps, records, bookmarks, examHistory } = state;

  const [activeStage, setActiveStage] = useState<BootcampStage>(1);

  // Curate Golden 120 deterministically from ALL_QUESTIONS
  const golden120 = useMemo(() => curateGolden120Questions(ALL_QUESTIONS, 120), []);

  // Curate High-Risk 35 Visuals
  const highRiskVisuals = useMemo(() => {
    const found = HIGH_RISK_35_VISUAL_IDS.map((id) => VISUAL_MAP[id]).filter(
      (v): v is VisualItemMeta => Boolean(v)
    );
    return found.length > 0 ? found : VISUAL_CATALOG.slice(0, 35);
  }, []);

  // Stage 1 checked cards progress (`inv-1`..`inv-15`)
  const checkedInversionsCount = useMemo(
    () =>
      FATAL_15_INVERSIONS.filter((c) => completedPlanSteps.includes(c.id)).length,
    [completedPlanSteps]
  );

  // Stage 2 Flash-Drill state (15 high-risk sign sprint)
  const [stage2Mode, setStage2Mode] = useState<'cheat-cards' | 'sprint'>('cheat-cards');
  const [sprintRound, setSprintRound] = useState(0);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintTarget, setSprintTarget] = useState<VisualItemMeta | null>(null);
  const [sprintChoices, setSprintChoices] = useState<VisualItemMeta[]>([]);
  const [sprintPicked, setSprintPicked] = useState<string | null>(null);

  const stage2Completed = completedPlanSteps.includes('bootcamp-stage-2-done');

  const nextSprintQuestion = useCallback(
    (roundIdx: number) => {
      if (highRiskVisuals.length < 4) return;
      const target = highRiskVisuals[roundIdx % highRiskVisuals.length];
      const pool = shuffleWithRng(
        VISUAL_CATALOG.filter((v) => v.id !== target.id)
      ).slice(0, 3);
      setSprintTarget(target);
      setSprintChoices(shuffleWithRng([target, ...pool]));
      setSprintPicked(null);
    },
    [highRiskVisuals]
  );

  const startStage2Sprint = () => {
    setStage2Mode('sprint');
    setSprintRound(0);
    setSprintScore(0);
    nextSprintQuestion(0);
  };

  const handleSprintPick = (id: string) => {
    if (!sprintTarget || sprintPicked !== null) return;
    setSprintPicked(id);
    const right = id === sprintTarget.id;
    if (right) setSprintScore((s) => s + 1);
    recordSignQuizAnswer(right ? sprintScore + 1 : 0);
  };

  // Stage 3 Golden 120 state
  const [g120Filter, setG120Filter] = useState<'all' | 'unseen' | 'wrong'>('all');
  const [g120Index, setG120Index] = useState(0);
  const [g120SessionAns, setG120SessionAns] = useState<Record<string, number>>({});
  const [peekChinese, setPeekChinese] = useState(false);

  const g120Stats = useMemo(() => {
    let practiced = 0;
    let right = 0;
    for (const q of golden120) {
      const r = records[q.id];
      if (r && r.attempts > 0) {
        practiced += 1;
        if (r.lastSelectedOption === q.correctIndex || r.mastered) right += 1;
      }
    }
    return { practiced, right, total: golden120.length };
  }, [golden120, records]);

  const filteredGolden = useMemo(() => {
    if (g120Filter === 'unseen') {
      return golden120.filter((q) => !(records[q.id]?.attempts > 0));
    }
    if (g120Filter === 'wrong') {
      return golden120.filter((q) => records[q.id]?.inMistakeBook);
    }
    return golden120;
  }, [golden120, g120Filter, records]);

  const safeG120Idx = Math.min(g120Index, Math.max(0, filteredGolden.length - 1));
  const activeG120Question = filteredGolden[safeG120Idx] ?? null;

  // Stage 4 Certification Criteria: >=2 exams with score >= 47/50 (94%) + 0 active mistakes
  const qualifying47Exams = useMemo(
    () => examHistory.filter((e) => e.total > 0 && e.score / e.total >= 0.94),
    [examHistory]
  );
  const passed45Exams = useMemo(
    () => examHistory.filter((e) => e.passed),
    [examHistory]
  );

  const stage1Done = checkedInversionsCount >= 12;
  const stage2Done = stage2Completed;
  const stage3Done = g120Stats.practiced >= Math.min(100, golden120.length);
  const stage4Done = qualifying47Exams.length >= 2 && activeMistakeIds.length === 0;

  const overallBootcampPct = Math.round(
    ((Math.min(1, checkedInversionsCount / 15) +
      (stage2Done ? 1 : 0) +
      Math.min(1, g120Stats.practiced / Math.max(1, golden120.length)) +
      Math.min(1, qualifying47Exams.length / 2)) /
      4) *
      100
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-3xl border border-amber-300/60 bg-gradient-to-br from-slate-950 via-slate-900 to-red-950 p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-black text-slate-950">
                <Zap className="h-3.5 w-3.5 fill-current" />
                {uiText(
                  langMode,
                  '2–5 小时极速通关特训营 · 专为中国驾照换证考生定制',
                  '2–5 Hour Express Pass Bootcamp · Zero-Fluff Fast Track'
                )}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-200">
                <Clock className="h-3.5 w-3.5" />
                {uiText(langMode, '总计约 2.8 小时（拒刷常识废题）', '~2.8 Hours Total')}
              </span>
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              {langMode === 'en'
                ? 'Pass SG BTT (45+/50) in 2–5 Hours Without Grinding 700 Filler Questions'
                : '不刷 700 道常识废题 · 3 小时打穿新加坡 BTT 全部致命反直觉考点'}
            </h1>

            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {langMode === 'en'
                ? 'You already know how to drive—what fails PRC drivers at 42–44/50 are Left-Hand Traffic muscle-memory inversions, Singapore statutory numbers, confusable signs, and wording traps. Complete all 4 timed stages below for >=95% pass confidence.'
                : '具备实际驾驶经验的换证考生备考新加坡 BTT，无需盲目通刷几百道基础常识题——真正决定能否跨过 45/50 (90%) 及格线的核心只有 4 件事：中新左行反转规则、新加坡法定数字、35 个高危易混标志手势，以及 120 道核心母题陷阱。按下方 4 关顺序突破，2.5–3.5 小时即可建立 95%+ 稳过把握！'}
            </p>
          </div>

          {/* Progress & Certification Badge */}
          <div className="min-w-[240px] rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>{uiText(langMode, '特训通关总进度', 'Bootcamp Progress')}</span>
              <span className="font-mono text-amber-300">{overallBootcampPct}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all"
                style={{ width: `${overallBootcampPct}%` }}
              />
            </div>

            <div className="mt-3 flex items-center gap-2">
              {stage4Done ? (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-500/20 px-3 py-2 text-xs font-black text-emerald-300 border border-emerald-400/30 w-full">
                  <Trophy className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>
                    {uiText(
                      langMode,
                      '已解锁：考场通关概率 ≥ 95% 认证！',
                      'UNLOCKED: >=95% Pass Probability!'
                    )}
                  </span>
                </div>
              ) : (
                <p className="text-[11px] text-slate-300">
                  {uiText(
                    langMode,
                    `通关认证条件：完成 2 套 ≥47/50 模考 (${qualifying47Exams.length}/2) + 错题清零 (余 ${activeMistakeIds.length})`,
                    `Target: 2x >=47/50 exams (${qualifying47Exams.length}/2) + 0 active mistakes (${activeMistakeIds.length})`
                  )}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 4 Stage Stepper Buttons */}
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              stage: 1 as BootcampStage,
              time: '~25 MIN',
              zh: 'Stage 1 · 15大左行反直觉破壁',
              en: 'Stage 1 · 15 Fatal CN→SG Flips',
              sub: `${checkedInversionsCount}/15`,
              done: stage1Done,
            },
            {
              stage: 2 as BootcampStage,
              time: '~30 MIN',
              zh: 'Stage 2 · 死记数字 & 35易混标',
              en: 'Stage 2 · Numbers & 35 Signs',
              sub: stage2Done ? 'DONE' : '35 SVGs',
              done: stage2Done,
            },
            {
              stage: 3 as BootcampStage,
              time: '~55 MIN',
              zh: 'Stage 3 · 黄金 120 母题精选',
              en: 'Stage 3 · Golden 120 Archetypes',
              sub: `${g120Stats.practiced}/${golden120.length}`,
              done: stage3Done,
            },
            {
              stage: 4 as BootcampStage,
              time: '~60 MIN',
              zh: 'Stage 4 · 双 47+ 模考清零认证',
              en: 'Stage 4 · 2x 47+/50 Exam Cert',
              sub: `${qualifying47Exams.length}/2 (94%+)`,
              done: stage4Done,
            },
          ].map((item) => {
            const active = activeStage === item.stage;
            return (
              <button
                key={item.stage}
                type="button"
                onClick={() => setActiveStage(item.stage)}
                className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-amber-400 bg-white text-slate-950 shadow-md'
                    : 'border-white/15 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-black ${
                      active
                        ? 'bg-red-600 text-white'
                        : 'bg-white/15 text-amber-300'
                    }`}
                  >
                    {item.time}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${
                      item.done
                        ? active
                          ? 'text-emerald-600'
                          : 'text-emerald-400'
                        : active
                        ? 'text-slate-600'
                        : 'text-slate-300'
                    }`}
                  >
                    {item.done && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {item.sub}
                  </span>
                </div>
                <p className="mt-2 text-xs font-black sm:text-sm">
                  {langMode === 'en' ? item.en : item.zh}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== STAGE 1: 15 FATAL CN->SG INVERSIONS ==================== */}
      {activeStage === 1 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white sm:text-lg">
                {uiText(
                  langMode,
                  `第一关（25分钟）：15 张卡片彻底扭转国内右行惯性 (${checkedInversionsCount}/15 已掌握)`,
                  `Stage 1 (~25m): 15 Fatal CN→SG Muscle-Memory Inversions (${checkedInversionsCount}/15 Mastered)`
                )}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {uiText(
                  langMode,
                  '逐张对比「国内习惯 vs 新加坡铁律」，读懂后点右上角「已吃透」打卡，满 12 张即解锁下一关！',
                  'Compare your Mainland instinct against Singapore law and check off each card once internalized.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveStage(2)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700"
            >
              <span>{uiText(langMode, '进入第二关：死数字与易混标', 'Go to Stage 2')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {FATAL_15_INVERSIONS.map((card) => {
              const checked = completedPlanSteps.includes(card.id);
              return (
                <div
                  key={card.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-all ${
                    checked
                      ? 'border-emerald-400/70 bg-emerald-50/30 dark:border-emerald-800/60 dark:bg-emerald-950/15'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-red-600 font-mono text-xs font-black text-white">
                          {card.num}
                        </span>
                        <span className="rounded-md bg-orange-500/15 px-2 py-0.5 text-[11px] font-extrabold text-orange-700 dark:text-orange-300">
                          {langMode === 'en' ? card.tagEn : card.tagZh}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => togglePlanStep(card.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors ${
                          checked
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-300 bg-slate-50 text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>
                          {checked
                            ? langMode === 'en'
                              ? 'Mastered'
                              : '已吃透'
                            : langMode === 'en'
                            ? 'Mark Got It'
                            : '标记已吃透'}
                        </span>
                      </button>
                    </div>

                    <h3 className="mt-3 text-base font-black text-slate-900 dark:text-white">
                      {langMode === 'en' ? card.titleEn : card.titleZh}
                    </h3>

                    {card.visualId && (
                      <div className="my-3 flex justify-center rounded-xl border border-slate-200/70 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                        <VisualRenderer
                          visualId={card.visualId}
                          showCaption={false}
                          className="max-h-36 w-auto"
                        />
                      </div>
                    )}

                    <div className="mt-3 space-y-2 text-xs leading-relaxed">
                      <div className="rounded-xl bg-rose-50/80 p-3 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
                        <span className="font-extrabold">
                          ❌ {langMode === 'en' ? 'CN Habit Trap: ' : '国内易错惯性：'}
                        </span>
                        {langMode === 'en' ? card.cnHabitEn : card.cnHabitZh}
                      </div>
                      <div className="rounded-xl bg-emerald-50/90 p-3 font-medium text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-100">
                        <span className="font-extrabold">
                          ✅ {langMode === 'en' ? 'SG Official Law: ' : '新加坡必考铁律：'}
                        </span>
                        {langMode === 'en' ? card.sgRuleEn : card.sgRuleZh}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ==================== STAGE 2: NUMBERS + 35 HIGH-RISK VISUALS ==================== */}
      {activeStage === 2 && (
        <section className="space-y-6">
          {/* Compact Numbers Cheat Table */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {uiText(
                    langMode,
                    '第二关 Part A（10分钟）：BTT 必考死记数字一表通关',
                    'Stage 2 Part A (10m): Every Exact Statutory Number Tested in BTT'
                  )}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {uiText(
                    langMode,
                    '已全部按新加坡 SPF 交警与《Highway Code》最新法条核准，背熟这 8 行稳拿 8–10 分：',
                    'Cross-verified against Singapore SPF & Highway Code — memorize these 8 rows for 8–10 guaranteed marks:'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={startStage2Sprint}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-red-700"
              >
                <Zap className="h-4 w-4" />
                <span>
                  {uiText(langMode, '开始 15 题高危标志闪电测验', 'Start 15-Sign Sprint Test')}
                </span>
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MASTER_NUMBERS_TABLE.map((row) => (
                <div
                  key={row.catEn}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <span className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400">
                    {langMode === 'en' ? row.catEn : row.catZh}
                  </span>
                  <p className="mt-1 font-mono text-base font-black text-red-600 dark:text-red-400">
                    {row.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {langMode === 'en' ? row.detailEn : row.detailZh}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Part B: 35 High-Risk Visuals */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {uiText(
                    langMode,
                    `第二关 Part B（20分钟）：35 个新加坡高危易混标志/标线/手势特训`,
                    `Stage 2 Part B (20m): 35 High-Risk Confusable Signs, Markings & Signals`
                  )}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {uiText(
                    langMode,
                    '自动剔除简单常识图标，只保留最易混淆的新加坡特色标志、黄白锯齿线、巴士道与右舵手势：',
                    'Filtered strictly to the 35 visuals that cause wrong answers in BTT:'
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStage2Mode('cheat-cards')}
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    stage2Mode === 'cheat-cards'
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {uiText(langMode, '35图速览卡片', '35 Cards')}
                </button>
                <button
                  type="button"
                  onClick={startStage2Sprint}
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    stage2Mode === 'sprint'
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {uiText(langMode, '15题闪电通关测', '15-Sign Sprint')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!stage2Done) togglePlanStep('bootcamp-stage-2-done');
                    setActiveStage(3);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-700"
                >
                  <span>{uiText(langMode, '完成并进黄金120题 →', 'Stage 3 →')}</span>
                </button>
              </div>
            </div>

            {stage2Mode === 'cheat-cards' ? (
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {highRiskVisuals.map((v) => (
                  <div
                    key={v.id}
                    className="flex gap-3.5 rounded-2xl border border-slate-200 p-3.5 dark:border-slate-800 dark:bg-slate-950/40"
                  >
                    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-900">
                      <VisualRenderer
                        visualId={v.id}
                        showCaption={false}
                        className="max-h-20 w-full"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <h3 className="text-xs font-black text-slate-900 dark:text-white sm:text-sm">
                        {langMode === 'en' ? v.title.en : v.title.zh}
                      </h3>
                      {v.cnEquivalent && langMode !== 'en' && (
                        <span className="inline-block rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                          国内：{v.cnEquivalent}
                        </span>
                      )}
                      <p className="text-xs leading-snug text-slate-600 dark:text-slate-300">
                        {langMode === 'en' ? v.examTip.en : v.examTip.zh}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : sprintTarget ? (
              <div className="mx-auto mt-6 max-w-xl space-y-4">
                <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 dark:text-slate-300">
                  <span>
                    Sprint {sprintRound + 1} / 15
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    Score: {sprintScore} / {sprintRound + (sprintPicked ? 1 : 0)}
                  </span>
                </div>

                <div className="flex justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
                  <VisualRenderer
                    visualId={sprintTarget.id}
                    showCaption={false}
                    className="max-h-48 w-auto"
                  />
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {sprintChoices.map((c) => {
                    const isRight = c.id === sprintTarget.id;
                    const isPicked = sprintPicked === c.id;
                    const done = sprintPicked !== null;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        disabled={done}
                        onClick={() => handleSprintPick(c.id)}
                        className={`flex items-center justify-between rounded-xl border-2 p-3 text-left text-xs font-extrabold ${
                          !done
                            ? 'border-slate-200 hover:border-red-500 dark:border-slate-800'
                            : isRight
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                            : isPicked
                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40'
                            : 'border-slate-200 opacity-60 dark:border-slate-800'
                        }`}
                      >
                        <span>{langMode === 'en' ? c.title.en : c.title.zh}</span>
                        {done && isRight && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {done && isPicked && !isRight && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {sprintPicked !== null && (
                  <div className="flex items-center justify-between rounded-xl bg-amber-50 p-3.5 text-xs dark:bg-amber-950/30">
                    <p className="font-semibold text-amber-950 dark:text-amber-100">
                      {langMode === 'en'
                        ? sprintTarget.examTip.en
                        : sprintTarget.examTip.zh}
                    </p>
                    {sprintRound < 14 ? (
                      <button
                        type="button"
                        onClick={() => {
                          const next = sprintRound + 1;
                          setSprintRound(next);
                          nextSprintQuestion(next);
                        }}
                        className="ml-3 shrink-0 rounded-lg bg-red-600 px-3.5 py-2 font-extrabold text-white"
                      >
                        {langMode === 'en' ? 'Next' : '下一张'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (!stage2Done) togglePlanStep('bootcamp-stage-2-done');
                          setActiveStage(3);
                        }}
                        className="ml-3 shrink-0 rounded-lg bg-emerald-600 px-3.5 py-2 font-extrabold text-white"
                      >
                        {langMode === 'en' ? 'Unlock Stage 3!' : '通关进第3关！'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </section>
      )}

      {/* ==================== STAGE 3: GOLDEN 120 CORE ARCHETYPES ==================== */}
      {activeStage === 3 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-500" />
                <h2 className="text-base font-black text-slate-900 dark:text-white sm:text-lg">
                  {uiText(
                    langMode,
                    `第三关（55分钟）：黄金 ${golden120.length} 母题无废话精选卷（已刷 ${g120Stats.practiced}/${golden120.length}）`,
                    `Stage 3 (~55m): Golden ${golden120.length} Zero-Fluff Core Archetypes (${g120Stats.practiced}/${golden120.length})`
                  )}
                </h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {uiText(
                  langMode,
                  '全库去重浓缩的 120 道高含金量母题（100% 聚焦左行陷阱、真题措辞坑、易混图形与法定数字），1 小时刷完顶盲刷 600 题！',
                  '120 deduplicated high-trap archetypes covering 100% of distinct BTT pitfalls in under 1 hour.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'unseen', 'wrong'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setG120Filter(f);
                    setG120Index(0);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-extrabold ${
                    g120Filter === f
                      ? 'bg-red-600 text-white'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {f === 'all'
                    ? uiText(langMode, `全部母题 (${golden120.length})`, `All (${golden120.length})`)
                    : f === 'unseen'
                    ? uiText(langMode, '只刷未做', 'Unseen Only')
                    : uiText(langMode, '母题错题', 'Mistakes')}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setActiveStage(4)}
                className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-extrabold text-white dark:bg-slate-100 dark:text-slate-900"
              >
                <span>{uiText(langMode, '进入第四关冲刺 →', 'Stage 4 →')}</span>
              </button>
            </div>
          </div>

          {!activeG120Question ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <p className="mt-2 text-base font-black text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '太强了！当前筛选下的黄金母题已全部刷完！',
                  'All Golden 120 questions in this filter are complete!'
                )}
              </p>
              <button
                type="button"
                onClick={() => setActiveStage(4)}
                className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white"
              >
                {uiText(langMode, '前往第四关：全真模考认证', 'Proceed to Stage 4 Exam Gate')}
              </button>
            </div>
          ) : (
            <>
              <QuestionCard
                question={activeG120Question}
                langMode={langMode}
                selectedOption={g120SessionAns[activeG120Question.id] ?? null}
                isSubmitted={g120SessionAns[activeG120Question.id] !== undefined}
                onSelectOption={(idx) => {
                  if (g120SessionAns[activeG120Question.id] !== undefined) return;
                  setG120SessionAns((prev) => ({
                    ...prev,
                    [activeG120Question.id]: idx,
                  }));
                  recordAnswer(
                    activeG120Question.id,
                    idx,
                    idx === activeG120Question.correctIndex
                  );
                }}
                isBookmarked={bookmarks.includes(activeG120Question.id)}
                onToggleBookmark={() => toggleBookmark(activeG120Question.id)}
                record={records[activeG120Question.id]}
                peekChinese={peekChinese}
                onTogglePeekChinese={() => setPeekChinese((p) => !p)}
                indexBadge={`Golden #${safeG120Idx + 1} / ${filteredGolden.length}`}
              />

              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  disabled={safeG120Idx === 0}
                  onClick={() => {
                    setG120Index((i) => Math.max(0, i - 1));
                    setPeekChinese(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold disabled:opacity-40 dark:border-slate-700"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{uiText(langMode, '上一母题', 'Prev')}</span>
                </button>

                <span className="text-xs font-bold text-slate-500">
                  {uiText(
                    langMode,
                    `总进度 ${g120Stats.practiced} / ${golden120.length}`,
                    `Mastered ${g120Stats.practiced} / ${golden120.length}`
                  )}
                </span>

                <button
                  type="button"
                  disabled={safeG120Idx >= filteredGolden.length - 1}
                  onClick={() => {
                    setG120Index((i) => Math.min(filteredGolden.length - 1, i + 1));
                    setPeekChinese(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-red-600 px-4 py-2 text-xs font-extrabold text-white disabled:opacity-40"
                >
                  <span>{uiText(langMode, '下一母题', 'Next')}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </section>
      )}

      {/* ==================== STAGE 4: 2x >=47/50 EXAM + ZERO MISTAKES GATE ==================== */}
      {activeStage === 4 && (
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-black text-slate-900 dark:text-white sm:text-2xl">
              {uiText(
                langMode,
                '第四关（60分钟）：双 47+/50 全真模考冲刺 + 错题清零认证',
                'Stage 4 (~60m): Final Gate — 2x 47+/50 Mock Exams + Mistake Zero'
              )}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {uiText(
                langMode,
                '正式考试 45/50 及格，我们在模拟考把安全线拉高到 47/50 (94%，最多错3题)！只要达成以下两项指标，明天去乌美 CDC / 武吉巴督 BBDC / 兀兰 SSDC 考场通过率 ≥ 95%：',
                'BTT requires 45/50 (90%). Hitting >=47/50 (94%) twice plus clearing your Mistake Notebook gives you a >=2-question safety buffer on test day!'
              )}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Gate 1: 2x >=47/50 Mock Exams */}
            <div
              className={`rounded-2xl border p-5 ${
                qualifying47Exams.length >= 2
                  ? 'border-emerald-400 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-red-600" />
                  {uiText(langMode, '认证指标 1 · 高分模考', 'Gate 1 · High-Margin Exams')}
                </span>
                <span className="font-mono text-sm font-black text-slate-900 dark:text-white">
                  {qualifying47Exams.length} / 2
                </span>
              </div>

              <h3 className="mt-2 text-base font-black text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '完成 2 套全真 50 题模考且得分 ≥ 47 / 50 (94%)',
                  'Score >= 47 / 50 (94%) on Two 50-Question Mock Exams'
                )}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {uiText(
                  langMode,
                  `当前已完成模考 ${examHistory.length} 次（及格45+共 ${passed45Exams.length} 次，高分47+共 ${qualifying47Exams.length} 次）。推荐使用「驾校触摸屏实机界面」测一套随机卷 + 一套老司机防坑卷！`,
                  `Completed ${examHistory.length} exams (${passed45Exams.length} passed >=45, ${qualifying47Exams.length} scored >=47).`
                )}
              </p>

              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-red-700"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{uiText(langMode, '前往全真模拟考场开考', 'Launch 50Q Mock Exam')}</span>
              </button>
            </div>

            {/* Gate 2: Zero Active Mistakes */}
            <div
              className={`rounded-2xl border p-5 ${
                activeMistakeIds.length === 0 && examHistory.length > 0
                  ? 'border-emerald-400 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20'
                  : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  <Target className="h-4 w-4 text-orange-600" />
                  {uiText(langMode, '认证指标 2 · 错题清零', 'Gate 2 · Mistake Zero')}
                </span>
                <span className="font-mono text-sm font-black text-slate-900 dark:text-white">
                  {activeMistakeIds.length === 0 ? 'CLEAR' : `${activeMistakeIds.length} LEFT`}
                </span>
              </div>

              <h3 className="mt-2 text-base font-black text-slate-900 dark:text-white">
                {uiText(
                  langMode,
                  '将智能错题本中所有错题全部斩题清零',
                  'Eliminate All Active Mistakes in Your Mistake Notebook'
                )}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {activeMistakeIds.length === 0
                  ? uiText(
                      langMode,
                      '当前待斩错题数为 0！保持清零状态即可安心赴考。',
                      'Zero active mistakes remaining!'
                    )
                  : uiText(
                      langMode,
                      `当前还有 ${activeMistakeIds.length} 道错题未斩掉，立即去复盘清零防止考场二错！`,
                      `You have ${activeMistakeIds.length} active mistake(s) left to clear.`
                    )}
              </p>

              <button
                type="button"
                onClick={() => onNavigate('mistakes')}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>{uiText(langMode, '打开智能错题本清零', 'Open Mistake Notebook')}</span>
              </button>
            </div>
          </div>

          {stage4Done && (
            <div className="rounded-2xl border-2 border-emerald-500 bg-gradient-to-r from-emerald-50 to-teal-50 p-6 text-center dark:from-emerald-950/40 dark:to-teal-950/30">
              <Sparkles className="mx-auto h-8 w-8 text-emerald-600 dark:text-emerald-400" />
              <h3 className="mt-2 text-xl font-black text-emerald-950 dark:text-emerald-100">
                {uiText(
                  langMode,
                  '🏆 恭喜解锁：新加坡 BTT 考场通关概率 ≥ 95% 认证！',
                  '🏆 Exam-Ready Certified: Estimated BTT Pass Probability >= 95%!'
                )}
              </h3>
              <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-200 sm:text-sm">
                {uiText(
                  langMode,
                  '记得携带护照 / NRIC 或 FIN 实体证件提前 15–30 分钟抵达驾校考场，祝一次高分拿下 QDL！',
                  'Remember to bring your physical NRIC/FIN & Passport 20 minutes early to CDC, BBDC, or SSDC. Good luck!'
                )}
              </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
