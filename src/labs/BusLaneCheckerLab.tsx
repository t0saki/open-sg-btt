import React, { useMemo, useState } from 'react';
import { AlertOctagon, CheckCircle2, Clock, Sparkles } from 'lucide-react';

type LangMode = 'zh' | 'en' | 'bilingual';
type DayType = 'mon-fri' | 'saturday' | 'sun-ph';
type BusLaneKind = 'normal' | 'fullday';
type ManoeuvreKind = 'straight' | 'dashed-left-turn';

const formatMinutes = (mins: number): string => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} (${h12}:${String(m).padStart(2, '0')} ${period})`;
};

export const BusLaneCheckerLab: React.FC<{ langMode: LangMode }> = ({ langMode }) => {
  const [day, setDay] = useState<DayType>('saturday');
  const [minutes, setMinutes] = useState<number>(14 * 60); // Default 14:00 Saturday trap!
  const [laneKind, setLaneKind] = useState<BusLaneKind>('fullday');
  const [manoeuvre, setManoeuvre] = useState<ManoeuvreKind>('straight');

  const ui = (zh: string, en: string) =>
    langMode === 'en' ? en : langMode === 'zh' ? zh : `${zh} · ${en}`;

  // Official SPF / LTA Bus Lane operational calculation:
  // Normal (Solid Yellow): Mon-Fri 07:30-09:30 (450..570) & 17:00-20:00 (1020..1200)
  // Full-Day (Yellow + Red): Mon-Sat 07:30-23:00 (450..1380)
  const result = useMemo(() => {
    const isNormalActiveWindow =
      day === 'mon-fri' &&
      ((minutes >= 450 && minutes < 570) || (minutes >= 1020 && minutes < 1200));

    const isFullDayActiveWindow =
      (day === 'mon-fri' || day === 'saturday') && minutes >= 450 && minutes < 1380;

    const isBusLaneRestrictedNow =
      laneKind === 'normal' ? isNormalActiveWindow : isFullDayActiveWindow;

    if (!isBusLaneRestrictedNow) {
      return {
        allowed: true,
        code: 'OPEN_OFF_HOURS' as const,
        headlineZh: '允许通行！当前处于巴士专用道非管制时段',
        headlineEn: 'ALLOWED! Outside Operational Hours — Private Cars May Use This Lane',
        detailZh:
          laneKind === 'normal'
            ? '普通黄实线巴士道仅在周一至周五 07:30–09:30 及 17:00–20:00 管制；其余平峰时段及周六、周日、公共假期全天对私家车免费开放。'
            : '黄+红全天巴士道在周日、公共假期全天，以及周一至周六晚 23:00 至次日早 07:30 之间不启用，私家车可正常靠左行驶。',
        detailEn:
          laneKind === 'normal'
            ? 'Normal Bus Lanes (solid yellow) only operate Mon–Fri 7:30–9:30 AM & 5:00–8:00 PM. Saturdays, Sundays, Public Holidays, and midday/night hours are unrestricted.'
            : 'Full-Day Bus Lanes (yellow + red) are inactive on Sundays, Public Holidays, and overnight between 11:00 PM and 7:30 AM.',
      };
    }

    if (manoeuvre === 'dashed-left-turn') {
      return {
        allowed: true,
        code: 'DASHED_TURN_ALLOWED' as const,
        headlineZh:
          laneKind === 'normal'
            ? '允许借道左转！仅限在支路前【黄色虚线断口处】切入左转进支路'
            : '允许借道左转！仅限在支路前【黄+红双虚线断口处】切入左转进支路',
        headlineEn: 'ALLOWED FOR LEFT TURN ONLY! Filter in at the Broken Yellow (or Yellow+Red) Line Break',
        detailZh:
          '虽然当前巴士道正在严管时段内，但法律允许准备左转进入支路/小区的私家车在接近路口的【黄色虚线（全天巴士道为黄+红双虚线）区段】打左灯礼让巴士与脚踏车后切入左转！严禁利用虚线区超车后继续直行！',
        detailEn:
          'Even during active bus-lane hours, private cars MAY filter into the bus lane where the solid yellow (or yellow + red) line becomes a BROKEN/DASHED line solely to turn left into a side road (never to overtake or go straight!).',
      };
    }

    return {
      allowed: false,
      code: 'ILLEGAL_FINE' as const,
      headlineZh:
        day === 'saturday' && laneKind === 'fullday'
          ? '违章抓拍！（S$130 罚款 + 4 分）头号巨坑：全天巴士道周六照常运行至晚 11 点！'
          : '违章抓拍！（S$130 罚款 + 4 分）当前为巴士专用道严管禁行时段！',
      headlineEn:
        day === 'saturday' && laneKind === 'fullday'
          ? 'ILLEGAL! ($130 Fine + 4 DIPS Pts) — Full-Day Bus Lanes Operate ALL SATURDAY 7:30 AM–11:00 PM!'
          : 'ILLEGAL! ($130 Fine + 4 DIPS Pts) — Bus Lane Active Right Now!',
      detailZh:
        laneKind === 'normal'
          ? '普通单黄线巴士道在周一至周五早高峰（07:30–09:30）与晚高峰（17:00–20:00）严禁私家车及网约车直行借道！'
          : '黄+红双实线全天巴士道在周一至【周六】07:30–23:00 连续 15.5 小时禁行私家车！请走右侧相邻普通车道。',
      detailEn:
        laneKind === 'normal'
          ? 'Normal Bus Lane (solid yellow) bars private cars during Mon–Fri 7:30–9:30 AM and 5:00–8:00 PM.'
          : 'Full-Day Bus Lane (yellow + red parallel lines) bars private cars continuously from 7:30 AM to 11:00 PM Monday through SATURDAY!',
    };
  }, [day, minutes, laneKind, manoeuvre]);

  const presets: {
    labelZh: string;
    labelEn: string;
    day: DayType;
    mins: number;
    kind: BusLaneKind;
    move: ManoeuvreKind;
  }[] = [
    {
      labelZh: '🔥 周六下午 2:00 黄红线（头号杀手题）',
      labelEn: '🔥 Sat 2:00 PM Full-Day (Killer Trap!)',
      day: 'saturday',
      mins: 14 * 60,
      kind: 'fullday',
      move: 'straight',
    },
    {
      labelZh: '周六下午 2:00 普通单黄线',
      labelEn: 'Sat 2:00 PM Normal Yellow',
      day: 'saturday',
      mins: 14 * 60,
      kind: 'normal',
      move: 'straight',
    },
    {
      labelZh: '周二中午 12:30 普通单黄线',
      labelEn: 'Tue 12:30 PM Normal Yellow',
      day: 'mon-fri',
      mins: 12 * 60 + 30,
      kind: 'normal',
      move: 'straight',
    },
    {
      labelZh: '周五晚 6:30 高峰虚线借道左转',
      labelEn: 'Fri 6:30 PM Dashed Left Turn',
      day: 'mon-fri',
      mins: 18 * 60 + 30,
      kind: 'fullday',
      move: 'dashed-left-turn',
    },
    {
      labelZh: '周六晚 10:30 黄红线（还没解禁！）',
      labelEn: 'Sat 10:30 PM Full-Day (Still Active!)',
      day: 'saturday',
      mins: 22 * 60 + 30,
      kind: 'fullday',
      move: 'straight',
    },
    {
      labelZh: '周日/公假早 9:00 黄红线',
      labelEn: 'Sun / PH 9:00 AM Full-Day',
      day: 'sun-ph',
      mins: 9 * 60,
      kind: 'fullday',
      move: 'straight',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Quick Exam Trap Presets */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>{ui('一键测试 BTT 高频考题时间点：', '1-Click BTT Exam Presets:')}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setDay(p.day);
                setMinutes(p.mins);
                setLaneKind(p.kind);
                setManoeuvre(p.move);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/50 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors"
            >
              {langMode === 'en' ? p.labelEn : p.labelZh}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Controls + Live Road Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
        <div className="lg:col-span-6 space-y-5">
          {/* 1. Day Selector */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {ui('1. 选择星期 / 公共假期', '1. Day of Week')}
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'mon-fri', zh: '周一至周五', en: 'Mon – Fri' },
                  { id: 'saturday', zh: '星期六 (高危!)', en: 'Saturday' },
                  { id: 'sun-ph', zh: '周日 / 公假', en: 'Sun / PH' },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDay(d.id)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                    day === d.id
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {langMode === 'en' ? d.en : d.zh}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Time Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-red-500" />
                {ui('2. 拖动当前时间滑块', '2. Live Time Slider')}
              </label>
              <span className="px-3 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-amber-300 font-mono text-xs md:text-sm font-extrabold">
                {formatMinutes(minutes)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1435}
              step={5}
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
              <span>00:00</span>
              <span>07:30</span>
              <span>09:30</span>
              <span>17:00</span>
              <span>20:00</span>
              <span>23:00</span>
              <span>23:55</span>
            </div>
          </div>

          {/* 3. Lane Marking Type */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {ui('3. 路面巴士专用道标线类型', '3. Bus Lane Road Marking')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setLaneKind('normal')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  laneKind === 'normal'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 ring-1 ring-amber-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-8 h-1.5 bg-yellow-400 rounded inline-block" />
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {ui('普通巴士道（单黄线）', 'Normal (Solid Yellow)')}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Mon–Fri: 7:30–9:30am &amp; 5:00–8:00pm
                </div>
              </button>

              <button
                type="button"
                onClick={() => setLaneKind('fullday')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  laneKind === 'fullday'
                    ? 'bg-red-50 dark:bg-red-950/40 border-red-500 ring-1 ring-red-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="flex flex-col gap-0.5">
                    <span className="w-8 h-1 bg-yellow-400 rounded block" />
                    <span className="w-8 h-1 bg-red-500 rounded block" />
                  </span>
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {ui('全天巴士道（黄+红双线）', 'Full-Day (Yellow + Red)')}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  Mon–Sat: 7:30am – 11:00pm
                </div>
              </button>
            </div>
          </div>

          {/* 4. Manoeuvre */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {ui('4. 你的驾驶动作', '4. Your Driving Manoeuvre')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setManoeuvre('straight')}
                className={`p-3 rounded-xl border text-xs font-bold text-left ${
                  manoeuvre === 'straight'
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-900 dark:text-indigo-100'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {ui('沿巴士专用道直行赶路', 'Drive Straight in Bus Lane')}
              </button>
              <button
                type="button"
                onClick={() => setManoeuvre('dashed-left-turn')}
                className={`p-3 rounded-xl border text-xs font-bold text-left ${
                  manoeuvre === 'dashed-left-turn'
                    ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-500 text-indigo-900 dark:text-indigo-100'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {ui('在路口虚线断口处借道左转进支路', 'Filter at Dashed Break to Turn Left')}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Dynamic SVG Bus Lane Diagram + Instant Verdict */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
          <svg viewBox="0 0 380 240" className="w-full h-auto rounded-xl bg-slate-900 border border-slate-700">
            {/* Side road branching left at top */}
            <rect x="0" y="38" width="140" height="62" fill="#334155" />
            {/* Main Left-Hand Traffic 2-lane carriageway going UP */}
            <rect x="95" y="0" width="210" height="240" fill="#334155" />
            {/* Left kerb */}
            <line x1="95" y1="0" x2="95" y2="38" stroke="#cbd5e1" strokeWidth="4" />
            <line x1="95" y1="100" x2="95" y2="240" stroke="#cbd5e1" strokeWidth="4" />

            {/* Bus Lane Line (x = 195): Solid bottom & top, DASHED break at y=85..148 for side road turn! */}
            <line x1="195" y1="148" x2="195" y2="240" stroke="#facc15" strokeWidth="5" />
            <line x1="195" y1="0" x2="195" y2="82" stroke="#facc15" strokeWidth="5" />
            {/* Dashed break before side road */}
            <line x1="195" y1="84" x2="195" y2="146" stroke="#facc15" strokeWidth="5" strokeDasharray="9 7" />

            {/* Inner Red Line when Full-Day Bus Lane is active */}
            {laneKind === 'fullday' && (
              <>
                <line x1="187" y1="148" x2="187" y2="240" stroke="#ef4444" strokeWidth="4" />
                <line x1="187" y1="0" x2="187" y2="82" stroke="#ef4444" strokeWidth="4" />
                <line x1="187" y1="84" x2="187" y2="146" stroke="#ef4444" strokeWidth="4" strokeDasharray="9 7" />
              </>
            )}

            <text
              x="142"
              y="218"
              textAnchor="middle"
              fill="#fde047"
              fontSize="13"
              fontWeight="900"
            >
              BUS LANE
            </text>
            <text x="252" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
              ↑ Regular Lane
            </text>

            {/* Car path */}
            {manoeuvre === 'dashed-left-turn' ? (
              <path
                d="M 248 195 Q 240 135 165 102 Q 125 78 35 69"
                fill="none"
                stroke="#34d399"
                strokeWidth="4"
                strokeDasharray="6 4"
              />
            ) : (
              <path
                d="M 142 195 L 142 22"
                fill="none"
                stroke={result.allowed ? '#34d399' : '#ef4444'}
                strokeWidth="4"
                strokeDasharray="6 4"
              />
            )}

            {/* Car icon */}
            <g
              transform={
                manoeuvre === 'dashed-left-turn'
                  ? 'translate(160, 102) rotate(-52)'
                  : 'translate(142, 165)'
              }
            >
              <rect x="-11" y="-18" width="22" height="36" rx="5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="4" cy="-3" r="2.2" fill="#fde047" />
            </g>

            {/* Status HUD Badge */}
            <rect
              x="212"
              y="14"
              width="154"
              height="46"
              rx="8"
              fill={result.allowed ? 'rgba(6, 78, 59, 0.92)' : 'rgba(127, 29, 29, 0.94)'}
              stroke={result.allowed ? '#34d399' : '#f87171'}
              strokeWidth="1.5"
            />
            <text x="289" y="33" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
              {result.allowed ? '✓ LEGAL PASS' : '✕ $130 + 4 PTS'}
            </text>
            <text x="289" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
              {formatMinutes(minutes).split(' ')[0]}
            </text>
          </svg>

          {/* Verdict Card */}
          <div
            className={`rounded-2xl p-4 border ${
              result.allowed
                ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
                : 'bg-red-50 dark:bg-red-950/35 border-red-300 dark:border-red-800 text-red-950 dark:text-red-100'
            }`}
          >
            <div className="flex items-start gap-2.5 font-extrabold text-sm md:text-base">
              {result.allowed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertOctagon className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
              )}
              <span>{langMode === 'en' ? result.headlineEn : result.headlineZh}</span>
            </div>
            <p className="text-xs md:text-sm mt-2 leading-relaxed opacity-90">
              {langMode === 'en' ? result.detailEn : result.detailZh}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
