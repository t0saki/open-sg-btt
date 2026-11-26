import type { VisualItemMeta } from '../../types/schema';

export const MANDATORY_AND_PROHIBITORY_SIGNS: VisualItemMeta[] = [
  // =========================================================================
  // Mandatory Signs (11)
  // =========================================================================
  {
    id: 'sign-stop',
    group: 'mandatory-sign',
    title: {
      en: 'Stop Sign',
      zh: '停车让行标志 (STOP)',
    },
    sgTerm: 'Stop (停)',
    cnEquivalent: '停车让行 (八角红牌“停”)',
    meaning: {
      en: 'Come to a complete halt behind the solid white stop line, check left and right, and proceed only when the road is completely clear.',
      zh: '必须在白色实线停车线前完全停稳，左右观察主干道车流，确认绝对安全后方可通行。',
    },
    examTip: {
      en: 'Even if the main road looks completely empty, rolling slowly past a STOP sign without coming to a full stop is an immediate test failure / offence.',
      zh: 'BTT高频考点：即使主路看似没车，也严禁“减速滑行通过”，车轮必须完全静止（Complete Stop）！八角形是唯一形状，被积雪或污损遮挡也能识别。',
    },
  },
  {
    id: 'sign-give-way',
    group: 'mandatory-sign',
    title: {
      en: 'Give Way Sign',
      zh: '让路标志 (GIVE WAY)',
    },
    sgTerm: 'Give Way (让路)',
    cnEquivalent: '减速让行 (倒三角“让”)',
    meaning: {
      en: 'Slow down when approaching the double broken white give-way line, prepare to stop if necessary, and give priority to traffic on the major road.',
      zh: '接近双白色虚线让路线时必须减速，随时准备停车，优先礼让主干道上的所有车辆与行人。',
    },
    examTip: {
      en: 'Inverted red-bordered white triangle. Unlike STOP, you do not have to stop fully if the major road is clearly free of approaching traffic.',
      zh: '倒置红边白底三角形。与 STOP 的核心区别：若视线清晰且主路无来车，减速确认安全后可平顺驶入，无需强制死停。',
    },
  },
  {
    id: 'sign-keep-left',
    group: 'mandatory-sign',
    title: {
      en: 'Keep Left',
      zh: '靠左行驶标志',
    },
    sgTerm: 'Keep Left (靠左行驶)',
    cnEquivalent: '靠左侧道路行驶 (国内常见为“靠右侧道路行驶”)',
    meaning: {
      en: 'Vehicles must pass on the left side of the traffic island, bollard, or road divider.',
      zh: '指示车辆必须从安全岛、分道柱或中央分隔带的左侧绕行通过。',
    },
    examTip: {
      en: 'Blue circle = compulsory order. Commonly mounted on yellow illuminated bollards at traffic islands in Singapore.',
      zh: '蓝底白箭头圆牌代表“强制指令（Mandatory）”。新加坡靠左行驶，路口导流岛灯箱上最常见的就是斜向左下方的蓝牌。',
    },
  },
  {
    id: 'sign-keep-right',
    group: 'mandatory-sign',
    title: {
      en: 'Keep Right',
      zh: '靠右绕行标志',
    },
    sgTerm: 'Keep Right (靠右行驶)',
    cnEquivalent: '靠右侧道路行驶',
    meaning: {
      en: 'Vehicles must pass on the right side of the obstacle, roadworks barrier, or temporary divider.',
      zh: '指示车辆必须从障碍物、施工围挡或分隔设施的右侧通过。',
    },
    examTip: {
      en: 'Do not confuse downward-slanted Keep Right (pass to the right of an obstacle) with horizontal Turn Right Only.',
      zh: '注意区分：斜向右下方箭头是“从障碍物右侧绕过（Keep Right）”，水平向右箭头才是“只准右转（Turn Right）”。',
    },
  },
  {
    id: 'sign-turn-left',
    group: 'mandatory-sign',
    title: {
      en: 'Turn Left Only',
      zh: '只准左转标志',
    },
    sgTerm: 'Turn Left (只准左转)',
    cnEquivalent: '向左转弯',
    meaning: {
      en: 'You must turn left immediately at this junction; going straight or turning right is prohibited.',
      zh: '在此路口必须立即向左转弯，严禁直行、右转或掉头。',
    },
    examTip: {
      en: 'Horizontal arrow inside blue circle means turn AT the junction right where the sign stands.',
      zh: '水平指向左侧的白箭头表示在该标志所在路口立即左转；记住在新加坡红灯时若无绿箭头或辅道，仍须等绿灯才能左转！',
    },
  },
  {
    id: 'sign-turn-right',
    group: 'mandatory-sign',
    title: {
      en: 'Turn Right Only',
      zh: '只准右转标志',
    },
    sgTerm: 'Turn Right (只准右转)',
    cnEquivalent: '向右转弯',
    meaning: {
      en: 'You must turn right immediately at this junction; going straight or turning left is prohibited.',
      zh: '在此路口必须立即向右转弯，严禁直行或左转。',
    },
    examTip: {
      en: 'Remember: in Singapore right turns cross oncoming traffic ("big turn"), so signal right early and check oncoming vehicles.',
      zh: '新加坡右转属于跨越对向车道的“大转弯”，转弯时务必礼让对向直行及对向左转车辆。',
    },
  },
  {
    id: 'sign-ahead-only',
    group: 'mandatory-sign',
    title: {
      en: 'Ahead Only',
      zh: '只准直行标志',
    },
    sgTerm: 'Ahead Only (只准直行)',
    cnEquivalent: '直行 (蓝底白箭头圆牌)',
    meaning: {
      en: 'Proceed straight ahead only; turning left, turning right, and making a U-turn are all prohibited.',
      zh: '前方路口只准直行，严禁左转、右转或掉头。',
    },
    examTip: {
      en: 'Compare circular blue Ahead Only (mandatory rule at junction) vs rectangular blue One-Way Street (information sign).',
      zh: '必考对比：圆形蓝牌白箭头是“只准直行（强制标志）”；长方形蓝牌白箭头是“单行道（指示信息标志）”。',
    },
  },
  {
    id: 'sign-turn-left-ahead',
    group: 'mandatory-sign',
    title: {
      en: 'Turn Left Ahead',
      zh: '前方必须左转标志',
    },
    sgTerm: 'Turn Left Ahead (前方左转)',
    cnEquivalent: '前方路口向左转弯',
    meaning: {
      en: 'You must proceed slightly forward and turn left at the upcoming junction ahead.',
      zh: '车辆驶入前方即将到达的路口时必须向左转弯。',
    },
    examTip: {
      en: 'Curved stem going up then bending left indicates a compulsory left turn at the junction just ahead.',
      zh: '竖杆向上再折向左方，表示“前方路口必须左转”，请提前并入最左侧车道并打左转向灯。',
    },
  },
  {
    id: 'sign-turn-right-ahead',
    group: 'mandatory-sign',
    title: {
      en: 'Turn Right Ahead',
      zh: '前方必须右转标志',
    },
    sgTerm: 'Turn Right Ahead (前方右转)',
    cnEquivalent: '前方路口向右转弯',
    meaning: {
      en: 'You must proceed forward and turn right at the upcoming junction ahead.',
      zh: '车辆驶入前方即将到达的路口时必须向右转弯。',
    },
    examTip: {
      en: 'Get into the right-hand lane in good time and check your right blind spot before turning.',
      zh: '竖杆向上再折向右方，表示“前方路口必须右转”，提前观察右侧后视镜与右肩盲区并入右转车道。',
    },
  },
  {
    id: 'sign-split-way',
    group: 'mandatory-sign',
    title: {
      en: 'Split Way (Pass Either Side)',
      zh: '两侧通行标志 (分道通行)',
    },
    sgTerm: 'Split Way / Pass Either Side (左右两侧通行)',
    cnEquivalent: '两侧通行',
    meaning: {
      en: 'Traffic may pass on either the left side or the right side of the divider or island ahead to reach the same or diverging destinations.',
      zh: '允许车辆从前方分隔岛或桥墩的左侧或右侧任意一侧安全通过。',
    },
    examTip: {
      en: 'BTT favourite! Blue circle with two downward-slanted arrows (left and right) means "Split way — pass on either side".',
      zh: 'BTT常考原图！蓝底圆牌向左右斜下方分叉双箭头，官方英文名称为“Split Way”（可从分隔物左右任一侧通过）。',
    },
  },
  {
    id: 'sign-mini-roundabout',
    group: 'mandatory-sign',
    title: {
      en: 'Mini-Roundabout (Compulsory Clockwise)',
      zh: '小型交通圈标志 (顺时针环行)',
    },
    sgTerm: 'Mini-Roundabout (小型交通圈)',
    cnEquivalent: '环岛行驶 (国内为逆时针，新加坡为顺时针！)',
    meaning: {
      en: 'Approach slowly, give way to traffic approaching from your right, and circulate clockwise around the central marking.',
      zh: '减速接近小型交通圈，礼让来自右侧的车辆，并按顺时针方向绕中心标志行驶。',
    },
    examTip: {
      en: 'Notice the white arrows rotate CLOCKWISE! Never drive over the painted central disc unless vehicle size makes it unavoidable.',
      zh: '中国司机头号反转点：新加坡环岛箭头是【顺时针】旋转！入环向左转，先看右边让右侧来车！',
    },
  },

  // =========================================================================
  // Prohibitory Signs (20)
  // =========================================================================
  {
    id: 'sign-no-entry',
    group: 'prohibitory-sign',
    title: {
      en: 'No Entry for All Vehicles',
      zh: '禁止驶入标志',
    },
    sgTerm: 'No Entry (禁止驶入)',
    cnEquivalent: '禁止驶入 (红底白横杠)',
    meaning: {
      en: 'No vehicle of any kind is permitted to enter this road from this direction (typically the exit end of a one-way street or slip road).',
      zh: '严禁任何车辆从该方向驶入此道路（通常设在单行道出口或快速公路逆向匝道口）。',
    },
    examTip: {
      en: 'Solid red disc with a thick horizontal white bar — identical to Mainland China’s No Entry sign.',
      zh: '与国内“禁止驶入”完全一致（红圆白横杠），切勿与“禁止通行（白底红圈）”混淆；误闯单行道或逆行属严重违例。',
    },
  },
  {
    id: 'sign-no-left-turn',
    group: 'prohibitory-sign',
    title: {
      en: 'No Left Turn',
      zh: '禁止左转标志',
    },
    sgTerm: 'No Left Turn (禁止左转)',
    cnEquivalent: '禁止向左转弯',
    meaning: {
      en: 'Turning left at this junction is strictly prohibited.',
      zh: '前方或当前路口严禁向左转弯。',
    },
    examTip: {
      en: 'White circle, red border, black left-turn arrow with red diagonal slash.',
      zh: '红圈斜杠加黑色左转箭头，表示严禁左转。',
    },
  },
  {
    id: 'sign-no-right-turn',
    group: 'prohibitory-sign',
    title: {
      en: 'No Right Turn',
      zh: '禁止右转标志',
    },
    sgTerm: 'No Right Turn (禁止右转)',
    cnEquivalent: '禁止向右转弯',
    meaning: {
      en: 'Turning right at this junction is prohibited (also do not attempt a U-turn here).',
      zh: '在此路口严禁向右转弯（同时也绝不可掉头）。',
    },
    examTip: {
      en: 'In Singapore, U-turning is already prohibited everywhere UNLESS a "U-Turn Allowed" sign explicitly permits it!',
      zh: '重要延伸：在新加坡，哪怕没有挂禁止掉头牌，只要没有“U-Turn”允许标志，所有路口默认禁止掉头！',
    },
  },
  {
    id: 'sign-no-u-turn',
    group: 'prohibitory-sign',
    title: {
      en: 'No U-Turn',
      zh: '禁止掉头标志',
    },
    sgTerm: 'No U-Turn (禁止U转/掉头)',
    cnEquivalent: '禁止掉头 (注意新加坡掉头弧线向右弯！)',
    meaning: {
      en: 'Making a U-turn at this opening or stretch of road is strictly prohibited.',
      zh: '在此路口或中央分隔带开口处严禁掉头（U-Turn）。',
    },
    examTip: {
      en: 'Notice the U-arrow bends RIGHT (clockwise) because oncoming traffic in Singapore is on your right! Even without this sign, U-turns are illegal at junctions unless signed.',
      zh: '中国老司机极易踩坑：国内没禁掉头牌通常能掉头；新加坡【默认禁止掉头】，只有挂了蓝牌“U-Turn”才能掉头！此红牌常用于取消前方的允许掉头区间或特别警示。',
    },
  },
  {
    id: 'sign-no-overtaking',
    group: 'prohibitory-sign',
    title: {
      en: 'No Overtaking',
      zh: '禁止超车标志',
    },
    sgTerm: 'No Overtaking (禁止超车)',
    cnEquivalent: '禁止超车',
    meaning: {
      en: 'Do not overtake any moving motor vehicle along this stretch of road.',
      zh: '在此路段严禁超越前方行驶中的机动车。',
    },
    examTip: {
      en: 'In left-hand traffic, the normal car is on the left (black) and the overtaking car on the right is highlighted in red.',
      zh: '注意左行细节：左侧黑车正常行驶，右侧红车代表违规超车，配红圈斜杠表示禁止超车。',
    },
  },
  {
    id: 'sign-speed-limit-40',
    group: 'prohibitory-sign',
    title: {
      en: 'Speed Limit 40 km/h',
      zh: '最高限速 40 公里/小时',
    },
    sgTerm: 'Speed Limit 40 km/h (限速40)',
    cnEquivalent: '限制速度 40',
    meaning: {
      en: 'Do not drive faster than 40 km/h (commonly enforced in School Zones and Silver Zones).',
      zh: '车辆最高行驶速度不得超过每小时 40 公里（常见于学校区 School Zone 及乐龄安全区 Silver Zone）。',
    },
    examTip: {
      en: '40 km/h is the classic speed limit for Singapore Silver Zones and active School Zones.',
      zh: '必记数字：40 km/h 是新加坡学校区（School Zone）与乐龄区（Silver Zone）的标准限速！',
    },
  },
  {
    id: 'sign-speed-limit-50',
    group: 'prohibitory-sign',
    title: {
      en: 'Speed Limit 50 km/h',
      zh: '最高限速 50 公里/小时',
    },
    sgTerm: 'Speed Limit 50 km/h (默认道路限速50)',
    cnEquivalent: '限制速度 50',
    meaning: {
      en: 'Maximum permitted speed is 50 km/h. This is also Singapore’s statutory default speed limit on unmarked built-up roads.',
      zh: '最高车速不得超过 50 km/h；这也是新加坡无标志普通城市道路的法定默认最高限速。',
    },
    examTip: {
      en: 'Unless signs state otherwise, the default speed limit on all ordinary roads in Singapore is 50 km/h!',
      zh: 'BTT铁律：若普通道路没有任何限速牌，法定默认最高限速一律为【50 km/h】！',
    },
  },
  {
    id: 'sign-speed-limit-60',
    group: 'prohibitory-sign',
    title: {
      en: 'Speed Limit 60 km/h',
      zh: '最高限速 60 公里/小时',
    },
    sgTerm: 'Speed Limit 60 km/h (限速60)',
    cnEquivalent: '限制速度 60',
    meaning: {
      en: 'Maximum permitted speed is 60 km/h (typical on major arterial roads; also the statutory vehicle speed limit for many heavy goods vehicles/buses).',
      zh: '最高车速不得超过 60 km/h（常见于主干道，同时也是许多重型货车/巴士的车辆自身法定上限速度）。',
    },
    examTip: {
      en: 'Remember the lower of the road speed limit OR your vehicle’s own class speed limit always applies!',
      zh: '若道路限速 80 km/h，但你驾驶的是自身限速 60 km/h 的货车，必须按较低者（60 km/h）行驶！',
    },
  },
  {
    id: 'sign-speed-limit-70',
    group: 'prohibitory-sign',
    title: {
      en: 'Speed Limit 70 km/h',
      zh: '最高限速 70 公里/小时',
    },
    sgTerm: 'Speed Limit 70 km/h (限速70)',
    cnEquivalent: '限制速度 70',
    meaning: {
      en: 'Maximum permitted speed is 70 km/h (common on semi-expressways, major highways, and road tunnels such as CTE/KPE sections).',
      zh: '最高车速不得超过 70 km/h（常见于半快速公路、跨岛主干道及部分地下隧道如 KPE/CTE 路段）。',
    },
    examTip: {
      en: 'Watch closely when entering expressway tunnels — limits frequently step down to 70 km/h or 80 km/h with speed cameras.',
      zh: '驶入新加坡快速公路隧道（如 KPE/MCE/CTE 隧道）前务必留意限速牌，隧道常限速 70 或 80 km/h。',
    },
  },
  {
    id: 'sign-speed-limit-80',
    group: 'prohibitory-sign',
    title: {
      en: 'Speed Limit 80 km/h',
      zh: '最高限速 80 公里/小时',
    },
    sgTerm: 'Speed Limit 80 km/h (限速80)',
    cnEquivalent: '限制速度 80',
    meaning: {
      en: 'Maximum permitted speed is 80 km/h (widely posted on urban expressway stretches and tunnels).',
      zh: '最高车速不得超过 80 km/h（广泛用于市区段快速公路及多条快速公路隧道）。',
    },
    examTip: {
      en: 'Many Singapore expressways are signed at 80 km/h even though the statutory expressway ceiling is 90 km/h.',
      zh: '虽然快速公路未标示时默认上限是 90 km/h，但市区大量快速公路实际挂牌为 80 km/h，切勿按国内高速 120 km/h 习惯开！',
    },
  },
  {
    id: 'sign-speed-limit-90',
    group: 'prohibitory-sign',
    title: {
      en: 'Speed Limit 90 km/h',
      zh: '最高限速 90 公里/小时',
    },
    sgTerm: 'Speed Limit 90 km/h (快速公路默认上限90)',
    cnEquivalent: '限制速度 90 (国内高速通常为100-120)',
    meaning: {
      en: 'Maximum permitted speed is 90 km/h — the highest public road / expressway speed limit in Singapore.',
      zh: '最高车速不得超过 90 km/h —— 这是新加坡全境快速公路（Expressway）的最高法定限速！',
    },
    examTip: {
      en: '90 km/h is the maximum default expressway speed limit in Singapore (never 100 or 120 km/h!).',
      zh: 'BTT必考：新加坡全岛没有任何 100 或 120 km/h 的公路，快速公路默认最高限速就是【90 km/h】！',
    },
  },
  {
    id: 'sign-no-waiting',
    group: 'prohibitory-sign',
    title: {
      en: 'No Waiting',
      zh: '禁止停放等待标志 (可即停即走上下客)',
    },
    sgTerm: 'No Waiting (禁止等候)',
    cnEquivalent: '禁止长时停车 (蓝底红圈单斜杠)',
    meaning: {
      en: 'You must not wait or park here, EXCEPT briefly to pick up or set down passengers (immediate boarding/alighting).',
      zh: '禁止在此停放或等候，但允许乘客【即停即上/下车】（上下完必须立即驶离，不可熄火等客）。',
    },
    examTip: {
      en: 'SINGLE red diagonal bar on blue circle = No Waiting (immediate pick-up/drop-off allowed). DOUBLE red cross = No Stopping at all!',
      zh: '超重点区分！蓝底红圈【一条斜杠】= No Waiting（禁止等待，但允许即停即走上下客）；【红叉 X】= No Stopping（绝对禁停，连上下客都不行）！',
    },
  },
  {
    id: 'sign-no-stopping',
    group: 'prohibitory-sign',
    title: {
      en: 'No Stopping (Clearway)',
      zh: '禁止停车标志 (严禁临时或长时停车)',
    },
    sgTerm: 'No Stopping (严禁停车)',
    cnEquivalent: '禁止停车 (蓝底红圈红叉，连即停上下客也禁止)',
    meaning: {
      en: 'No stopping at any time for any reason (not even to pick up or drop off passengers), except in a genuine emergency or breakdown.',
      zh: '任何时间严禁以任何理由停车（连即停上下客、装卸货也一律违法），除非发生紧急事故或车辆抛锚。',
    },
    examTip: {
      en: 'Red X cross over blue circle = ZERO stopping, zero boarding/alighting!',
      zh: '记忆口诀：一杠禁等可上下（No Waiting），双杠红叉全禁停（No Stopping）！',
    },
  },
  {
    id: 'sign-no-horn',
    group: 'prohibitory-sign',
    title: {
      en: 'No Sounding of Horn',
      zh: '禁止鸣笛标志',
    },
    sgTerm: 'No Horn (禁止鸣喇叭)',
    cnEquivalent: '禁止鸣喇叭',
    meaning: {
      en: 'Do not sound your vehicle horn (commonly placed near hospitals, schools, and quiet zones), except to prevent an imminent accident.',
      zh: '严禁鸣按喇叭（常设于医院、学校及宁静住宅区周边），除非为了避免迫在眉睫的碰撞危险。',
    },
    examTip: {
      en: 'In BTT, horns must NEVER be used to scold slow drivers, signal arrival, or demand right of way.',
      zh: 'BTT安全原则：喇叭仅限警示碰撞危险，绝不可用于催促前车、表达不满或招呼行人。',
    },
  },
  {
    id: 'sign-height-limit-4-5m',
    group: 'prohibitory-sign',
    title: {
      en: 'Height Limit 4.5m',
      zh: '限制高度 4.5 米标志',
    },
    sgTerm: 'Height Limit 4.5m (限高4.5米)',
    cnEquivalent: '限制高度 4.5m',
    meaning: {
      en: 'Vehicles (including load) exceeding 4.5 metres in overall height are prohibited from proceeding past this sign.',
      zh: '车体连同所载货物总高度超过 4.5 米的车辆严禁驶入（新加坡无标志天桥标准净空界限也为 4.5m）。',
    },
    examTip: {
      en: 'Top and bottom black pointers = HEIGHT limit! Left and right pointers = WIDTH limit! Vehicles >4.5m tall need police/LTA escort permit.',
      zh: '看黑色三角尖头方向：上下尖头相对 = 限高（Height，4.5m 是新加坡标准无牌限高阈值）；左右尖头相对 = 限宽（Width）！',
    },
  },
  {
    id: 'sign-width-limit-2-3m',
    group: 'prohibitory-sign',
    title: {
      en: 'Width Limit 2.3m',
      zh: '限制宽度 2.3 米标志',
    },
    sgTerm: 'Width Limit 2.3m (限宽2.3米)',
    cnEquivalent: '限制宽度 2.3m',
    meaning: {
      en: 'Vehicles (including load or mirrors) wider than 2.3 metres must not enter this narrow road or lane.',
      zh: '总宽度（含货物及突出部分）超过 2.3 米的车辆禁止驶入该狭窄路段或车道。',
    },
    examTip: {
      en: 'Inward-pointing triangles on the LEFT and RIGHT sides always denote maximum vehicle WIDTH.',
      zh: '圆圈左右内侧各有一个黑色三角尖头指向中间数字 = 限宽（Width Limit）。',
    },
  },
  {
    id: 'sign-weight-limit-10t',
    group: 'prohibitory-sign',
    title: {
      en: 'Weight Limit 10 Tonnes',
      zh: '限制总重 10 吨标志',
    },
    sgTerm: 'Laden Weight Limit 10T (限重10吨)',
    cnEquivalent: '限制质量 10t',
    meaning: {
      en: 'Goods vehicles or buses whose total laden weight exceeds 10 tonnes are prohibited from using this bridge or road.',
      zh: '车货总质量（Laden Weight）超过 10 吨的车辆严禁驶上该桥梁或路段。',
    },
    examTip: {
      en: 'Applies to total LADEN weight (vehicle + cargo + passengers), not just unladen weight.',
      zh: '注意是总重（Laden weight = 空车重 + 载重），一旦超标严禁驶入。',
    },
  },
  {
    id: 'sign-no-pedestrians',
    group: 'prohibitory-sign',
    title: {
      en: 'No Pedestrians',
      zh: '禁止行人通行标志',
    },
    sgTerm: 'No Pedestrians (禁止行人进入)',
    cnEquivalent: '禁止行人进入',
    meaning: {
      en: 'Pedestrians are strictly prohibited from walking along this road, tunnel, or expressway.',
      zh: '严禁行人进入或沿此道路行走（常见于快速公路入口、汽车高架桥及地下行车隧道）。',
    },
    examTip: {
      en: 'Compare: Pedestrians in red-slashed circle = Prohibited; Pedestrians in red triangle = Warning (crossing ahead).',
      zh: '红圈斜杠行人 = 禁止行人进入；红边三角形行人 = 小心行人横过马路（警告标志）。',
    },
  },
  {
    id: 'sign-no-bicycles',
    group: 'prohibitory-sign',
    title: {
      en: 'No Bicycles / PabDs',
      zh: '禁止脚踏车通行标志',
    },
    sgTerm: 'No Bicycles (禁止脚踏车通行)',
    cnEquivalent: '禁止非机动车进入',
    meaning: {
      en: 'Pedal bicycles and power-assisted bicycles are prohibited from entering this expressway, tunnel, or viaduct.',
      zh: '禁止脚踏车（自行车）及电动助力脚踏车驶入此快速公路、隧道或高架立交桥。',
    },
    examTip: {
      en: 'Cyclists are strictly banned on all Singapore expressways and road tunnels.',
      zh: '新加坡华文称自行车为“脚踏车”，所有快速公路（Expressway）及隧道一律禁止脚踏车通行。',
    },
  },
  {
    id: 'sign-no-lorries',
    group: 'prohibitory-sign',
    title: {
      en: 'No Goods Vehicles (Lorries)',
      zh: '禁止货车通行标志',
    },
    sgTerm: 'No Goods Vehicles / Lorries (禁止罗厘/货车驶入)',
    cnEquivalent: '禁止载货汽车驶入',
    meaning: {
      en: 'Goods vehicles / lorries (often above a specified weight or all goods vehicles) are prohibited from entering this road or lane.',
      zh: '禁止载货汽车（新加坡俗称“罗厘 Lorry”）驶入该道路或特定车道。',
    },
    examTip: {
      en: 'In Singapore English & Mandarin, trucks are called "Lorries / Goods Vehicles" (罗厘 / 货车).',
      zh: '新加坡将卡车/货车称为 Lorry（罗厘）或 Goods Vehicle；在多车道快速公路上，罗厘也严禁驶入最右侧超车道（Lane 1）！',
    },
  },
];
