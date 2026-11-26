import type { CategoryId, LocalizedText } from '../types/schema';

export interface CategoryMeta {
  id: CategoryId;
  code: string;
  part: 1 | 2;
  order: number;
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  examWeight: number; // Out of 50 questions in stratified BTT mock exam
  btdChapters: string;
  cnDangerLevel: 'critical' | 'high' | 'medium';
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'road-signs-mandatory-prohibitory',
    code: 'MSP',
    part: 1,
    order: 1,
    title: {
      en: 'Mandatory & Prohibitory Road Signs',
      zh: '强制性与禁止性交通标志',
    },
    shortTitle: {
      en: 'Mandatory & Prohibitory',
      zh: '强制/禁令标志',
    },
    description: {
      en: 'Blue mandatory circles, red prohibitory rings, STOP vs GIVE WAY, speed/dimension limits, No Waiting vs No Stopping, and default U-turn prohibition.',
      zh: '蓝底强制标志、红圈禁令标志、停(STOP)与让路(GIVE WAY)、限速限高限重、禁止等待与禁止停车，以及无牌默认禁止掉头规则。',
    },
    examWeight: 6,
    btdChapters: 'BTD Ch. 3',
    cnDangerLevel: 'critical',
    accentBg: 'bg-red-500/10 dark:bg-red-500/15',
    accentText: 'text-red-700 dark:text-red-300',
    accentBorder: 'border-red-500/30',
  },
  {
    id: 'road-signs-warning-info',
    code: 'WIS',
    part: 1,
    order: 2,
    title: {
      en: 'Warning, Information & Zone Signs',
      zh: '警告、指示与特殊区域标志',
    },
    shortTitle: {
      en: 'Warning & Info Signs',
      zh: '警告/区域标志',
    },
    description: {
      en: 'Red warning triangles (clockwise roundabout, road narrows, road humps, bends), expressway signs, ERP gantries, School Zones, and Silver Zones.',
      zh: '红边三角警告标志（顺时针交通圈、道路收窄、路隆、急弯）、快速公路起止、ERP闸门、学区与乐龄安全区(Silver Zone)。',
    },
    examWeight: 5,
    btdChapters: 'BTD Ch. 3',
    cnDangerLevel: 'high',
    accentBg: 'bg-amber-500/10 dark:bg-amber-500/15',
    accentText: 'text-amber-700 dark:text-amber-300',
    accentBorder: 'border-amber-500/30',
  },
  {
    id: 'road-markings-bus-lanes',
    code: 'RMB',
    part: 1,
    order: 3,
    title: {
      en: 'Road Markings, Box Junctions & Bus Lanes',
      zh: '路面标线、黄格路口与巴士专用道',
    },
    shortTitle: {
      en: 'Markings & Bus Lanes',
      zh: '标线与巴士道',
    },
    description: {
      en: 'Single/double yellow lines, white & yellow zig-zags, Yellow Box right-turn exception, Normal vs Full-Day (Mon–Sat) Bus Lanes.',
      zh: '单双黄线、白色与黄色锯齿线、黄格路口右转待转例外、普通巴士道（周一至五高峰）与全天候巴士道（周一至六早7:30-晚11:00）。',
    },
    examWeight: 6,
    btdChapters: 'BTD Ch. 4',
    cnDangerLevel: 'critical',
    accentBg: 'bg-yellow-500/10 dark:bg-yellow-500/15',
    accentText: 'text-yellow-700 dark:text-yellow-300',
    accentBorder: 'border-yellow-500/30',
  },
  {
    id: 'signals-police-driver',
    code: 'SPD',
    part: 1,
    order: 4,
    title: {
      en: 'Traffic Lights, Crossings & Hand Signals',
      zh: '交通信号灯、行人过道与交警/驾驶手势',
    },
    shortTitle: {
      en: 'Signals & Crossings',
      zh: '信号灯与手势',
    },
    description: {
      en: 'SG traffic light sequence (Red -> Green directly), Pelican flashing green man, Zebra Belisha beacons, Police signals & RHD right-arm driver signals.',
      zh: '新加坡红绿灯顺序（红直接变绿）、行人按钮过道绿人闪烁、斑马线黄球灯、交警指挥手势及右舵车右手车窗手势。',
    },
    examWeight: 4,
    btdChapters: 'BTD Ch. 5',
    cnDangerLevel: 'high',
    accentBg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    accentBorder: 'border-emerald-500/30',
  },
  {
    id: 'licences-dips-laws',
    code: 'LDL',
    part: 1,
    order: 5,
    title: {
      en: 'Licences, DIPS Demerit Points & Traffic Laws',
      zh: '驾照法规、DIPS记分制与法定数值',
    },
    shortTitle: {
      en: 'Licences, DIPS & Laws',
      zh: '法规与记分制',
    },
    description: {
      en: 'Class 3/3A rules, 1-year P-plate (>12 pts revocation), DIPS 24-pt threshold, drink driving (35μg/80mg), child <1.35m, headlights 7pm–7am, parking distances.',
      zh: '3/3A级驾照、换证后1年P牌期（超12分即吊销）、DIPS记分制、酒驾标准(35μg/80mg)、儿童1.35米安全座椅、晚7至早7开灯及禁停距离。',
    },
    examWeight: 5,
    btdChapters: 'BTD Ch. 1, 2 & 12',
    cnDangerLevel: 'high',
    accentBg: 'bg-purple-500/10 dark:bg-purple-500/15',
    accentText: 'text-purple-700 dark:text-purple-300',
    accentBorder: 'border-purple-500/30',
  },
  {
    id: 'keep-left-overtaking-lanes',
    code: 'KLO',
    part: 2,
    order: 6,
    title: {
      en: 'Keep Left Rule, Lane Discipline & Overtaking',
      zh: '靠左行驶、车道纪律与右侧超车规则',
    },
    shortTitle: {
      en: 'Keep Left & Overtaking',
      zh: '靠左与超车',
    },
    description: {
      en: 'Keep-left rule, Lane 1 (extreme right) as overtaking lane, road hogging, overtaking bans, MSB blindspot checks, and reversing rules.',
      zh: '靠左行驶铁律、最右道（第1车道）仅作超车道、霸占快车道违例、禁止超车路段、MSB观察盲点流程及倒车禁令。',
    },
    examWeight: 5,
    btdChapters: 'BTD Ch. 6 & 7',
    cnDangerLevel: 'critical',
    accentBg: 'bg-blue-500/10 dark:bg-blue-500/15',
    accentText: 'text-blue-700 dark:text-blue-300',
    accentBorder: 'border-blue-500/30',
  },
  {
    id: 'junctions-right-of-way-roundabouts',
    code: 'JRR',
    part: 2,
    order: 7,
    title: {
      en: 'Junctions, Right-of-Way & Clockwise Roundabouts',
      zh: '路口优先权、右转大弯与顺时针交通圈',
    },
    shortTitle: {
      en: 'Junctions & Roundabouts',
      zh: '路口与交通圈',
    },
    description: {
      en: 'Uncontrolled junctions (give way to RIGHT), right turn across oncoming lanes, NO left turn on red, slip roads, and clockwise roundabouts.',
      zh: '无控路口让右方来车、右转大弯让直行与左转车、红灯严禁直接左转、辅道(Slip Road)让路合流，以及顺时针交通圈让右方车。',
    },
    examWeight: 6,
    btdChapters: 'BTD Ch. 8',
    cnDangerLevel: 'critical',
    accentBg: 'bg-rose-500/10 dark:bg-rose-500/15',
    accentText: 'text-rose-700 dark:text-rose-300',
    accentBorder: 'border-rose-500/30',
  },
  {
    id: 'expressways-tunnels-speed',
    code: 'ETS',
    part: 2,
    order: 8,
    title: {
      en: 'Expressways, Road Shoulders, Tunnels & Speed',
      zh: '快速公路、路肩禁令、隧道与各级限速',
    },
    shortTitle: {
      en: 'Expressways & Tunnels',
      zh: '快速公路/隧道',
    },
    description: {
      en: 'Acceleration/deceleration lanes, missed exits, prohibited vehicles on expressways, breakdown SOP, road shoulder bans, tunnel rules & speed limits.',
      zh: '加减速车道汇入驶出、错过出口严禁倒车、禁上快速公路车辆、抛锚应急流程、路肩严禁行车/通话、隧道规则及各级限速。',
    },
    examWeight: 4,
    btdChapters: 'BTD Ch. 9 & 11',
    cnDangerLevel: 'medium',
    accentBg: 'bg-sky-500/10 dark:bg-sky-500/15',
    accentText: 'text-sky-700 dark:text-sky-300',
    accentBorder: 'border-sky-500/30',
  },
  {
    id: 'defensive-driving-hazards',
    code: 'DDH',
    part: 2,
    order: 9,
    title: {
      en: 'Defensive Driving, 2s/4s Rule & Hazard Recovery',
      zh: '防御性驾驶、2秒/4秒车距与险情处置',
    },
    shortTitle: {
      en: 'Defensive & Hazards',
      zh: '防御驾驶/险情',
    },
    description: {
      en: '2-second / 4-second rule, stopping distance, aquaplaning/waterplaning, wet brakes, tyre blowouts, night dazzle, and 1.5m cyclist passing gap.',
      zh: '干燥2秒/雨天4秒跟车法则、反应距离与制动距离、水滑现象(Waterplaning)、涉水干燥刹车、爆胎处置、夜间防炫目及超越骑行者1.5米间距。',
    },
    examWeight: 5,
    btdChapters: 'BTD Ch. 10',
    cnDangerLevel: 'medium',
    accentBg: 'bg-teal-500/10 dark:bg-teal-500/15',
    accentText: 'text-teal-700 dark:text-teal-300',
    accentBorder: 'border-teal-500/30',
  },
  {
    id: 'cn-to-sg-special-traps',
    code: 'CNS',
    part: 2,
    order: 10,
    title: {
      en: 'China-to-Singapore Muscle-Memory Killer Traps',
      zh: '中国老司机换证必考反直觉防坑特训',
    },
    shortTitle: {
      en: 'CN→SG Killer Traps',
      zh: '老司机防坑特训',
    },
    description: {
      en: 'High-frequency muscle-memory traps specifically targeting PRC Class C1/C2 drivers converting to Singapore Class 3/3A.',
      zh: '专为国内C1/C2老司机打造的高频肌肉记忆反转考题：红灯左转、默认禁掉头、顺时针环岛、全天巴士道周六陷阱、右舵盲区与P牌吊销线。',
    },
    examWeight: 4,
    btdChapters: 'CN→SG Special',
    cnDangerLevel: 'critical',
    accentBg: 'bg-orange-500/10 dark:bg-orange-500/15',
    accentText: 'text-orange-700 dark:text-orange-300',
    accentBorder: 'border-orange-500/30',
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryMeta>;
