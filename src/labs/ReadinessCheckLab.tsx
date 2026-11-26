import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Eye,
  Plus,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';

type LangMode = 'zh' | 'en' | 'bilingual';

interface ColourPlate {
  id: string;
  answer: string;
  options: string[];
  bgDots: string[];
  fgDots: string[];
  noteZh: string;
  noteEn: string;
  // Simple 5x7 bitmap for clean Ishihara dot rendering
  bitmap: string[];
}

const PLATES: ColourPlate[] = [
  {
    id: 'plate-12',
    answer: '12',
    options: ['12', '17', '72', 'Nothing'],
    bgDots: ['#64748b', '#94a3b8', '#475569'],
    fgDots: ['#f97316', '#fb923c', '#ea580c'],
    noteZh: '标准对照图（所有人包括色弱者均应能清晰读出 12）',
    noteEn: 'Control demonstration plate (everyone should clearly see 12)',
    bitmap: [
      '.#..###.',
      '##....#.',
      '.#....#.',
      '.#..###.',
      '.#..#...',
      '.#..#...',
      '###.####',
    ],
  },
  {
    id: 'plate-8',
    answer: '8',
    options: ['3', '8', '6', 'Nothing'],
    bgDots: ['#65a30d', '#84cc16', '#4d7c0f'],
    fgDots: ['#ef4444', '#f97316', '#dc2626'],
    noteZh: '红绿色觉筛查盘：正常色觉读出 8（红绿色弱可能误读为 3）',
    noteEn: 'Red-green screening plate: normal colour vision reads 8',
    bitmap: [
      '..####..',
      '.#....#.',
      '.#....#.',
      '..####..',
      '.#....#.',
      '.#....#.',
      '..####..',
    ],
  },
  {
    id: 'plate-7',
    answer: '7',
    options: ['7', '1', '4', 'Nothing'],
    bgDots: ['#e11d48', '#f43f5e', '#fb7185'],
    fgDots: ['#16a34a', '#22c55e', '#15803d'],
    noteZh: '绿字红底反转盘：正常色觉清晰读出 7',
    noteEn: 'Green-on-rose screening plate: normal colour vision reads 7',
    bitmap: [
      '.######.',
      '.....##.',
      '....##..',
      '...##...',
      '..##....',
      '..##....',
      '..##....',
    ],
  },
];

// Deterministic dot layout inside r=88 circle mapped onto the 8x7 bitmap
const DOT_GRID = (() => {
  const dots: { x: number; y: number; r: number; colIdx: number; rowIdx: number; seed: number }[] = [];
  let idx = 0;
  for (let gy = -78; gy <= 78; gy += 13) {
    for (let gx = -78; gx <= 78; gx += 13) {
      const jitterX = ((idx * 17) % 7) - 3;
      const jitterY = ((idx * 29) % 7) - 3;
      const x = 100 + gx + jitterX;
      const y = 100 + gy + jitterY;
      const dist = Math.hypot(x - 100, y - 100);
      if (dist <= 84) {
        const colIdx = Math.floor(((x - 42) / 116) * 8);
        const rowIdx = Math.floor(((y - 46) / 108) * 7);
        dots.push({
          x,
          y,
          r: 4.5 + ((idx * 13) % 3) * 0.7,
          colIdx,
          rowIdx,
          seed: idx,
        });
      }
      idx++;
    }
  }
  return dots;
})();

interface OffenceItem {
  id: string;
  zh: string;
  en: string;
  basePoints: number;
  fine: string;
  zoneBonusEligible: boolean;
}

const OFFENCES: OffenceItem[] = [
  {
    id: 'red-light',
    zh: '闯红灯（含红灯直接左转！）',
    en: 'Beating Red Light (incl. illegal left turn on red)',
    basePoints: 12,
    fine: 'S$400',
    zoneBonusEligible: true,
  },
  {
    id: 'mobile-phone',
    zh: '行车途中手持使用手机',
    en: 'Holding & Using Mobile Phone While Driving',
    basePoints: 12,
    fine: 'Court / Fine',
    zoneBonusEligible: false,
  },
  {
    id: 'pedestrian-crossing',
    zh: '斑马线未礼让行人先行',
    en: 'Failing to Give Way at Pedestrian Crossing',
    basePoints: 6,
    fine: 'S$200',
    zoneBonusEligible: true,
  },
  {
    id: 'careless',
    zh: '不小心驾驶（无人员受伤）',
    en: 'Careless Driving (no hurt)',
    basePoints: 6,
    fine: 'S$200',
    zoneBonusEligible: true,
  },
  {
    id: 'bus-lane-hogging',
    zh: '闯巴士专用道 / 压双白实线 / 霸占右一快车道',
    en: 'Bus Lane / Double White Line / Road Hogging',
    basePoints: 4,
    fine: 'S$130–S$150',
    zoneBonusEligible: true,
  },
  {
    id: 'seatbelt-child',
    zh: '未系安全带 / <1.35m 儿童未坐安全座椅',
    en: 'No Seatbelt / Child <1.35m Unrestrained',
    basePoints: 3,
    fine: 'S$120–S$150',
    zoneBonusEligible: false,
  },
  {
    id: 'yellow-box',
    zh: '黄格路口违停阻碍交通（仅罚款不扣分）',
    en: 'Stopping in Yellow Box Blocking Traffic (Fine Only)',
    basePoints: 0,
    fine: 'S$100',
    zoneBonusEligible: false,
  },
];

export const ReadinessCheckLab: React.FC<{ langMode: LangMode }> = ({ langMode }) => {
  // Part 1: Colour & Signal Light Check
  const [plateIdx, setPlateIdx] = useState(0);
  const [plateAnswers, setPlateAnswers] = useState<Record<string, string>>({});
  const [signalLightQuiz, setSignalLightQuiz] = useState<'red' | 'amber' | 'green'>('amber');
  const [signalGuess, setSignalGuess] = useState<string | null>(null);

  // Part 2: DIPS Probationary vs Full Licence Simulator
  const [driverMode, setDriverMode] = useState<'probationary' | 'regular'>('probationary');
  const [inSilverOrSchoolZone, setInSilverOrSchoolZone] = useState<boolean>(false);
  const [log, setLog] = useState<{ uid: number; offence: OffenceItem; zoneBonus: boolean }[]>([]);

  const ui = (zh: string, en: string) =>
    langMode === 'en' ? en : langMode === 'zh' ? zh : `${zh} · ${en}`;

  const currentPlate = PLATES[plateIdx];
  const chosenAnswer = plateAnswers[currentPlate.id];

  const totalPoints = useMemo(
    () =>
      log.reduce(
        (sum, entry) =>
          sum +
          entry.offence.basePoints +
          (entry.zoneBonus && entry.offence.zoneBonusEligible ? 2 : 0),
        0
      ),
    [log]
  );

  const threshold = driverMode === 'probationary' ? 13 : 24;
  const isTriggered = totalPoints >= threshold;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT PANEL: Driving Centre Ishihara Colour & Signal Screening Preview */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {ui('驾校开户色觉与信号灯预检', 'Driving Centre Colour & Signal Self-Check')}
            </h3>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {ui(
              'CDC / BBDC / SSDC 现场开户时会测视力与石原氏色盲图谱。注：即便红绿色弱读不出部分数字，只要能准确分辨红、黄、绿三色交通信号灯，依然可合法考取/换领驾照！',
              'Driving centres screen eyesight & Ishihara plates upon enrolment. Even if you have partial red-green deficiency, accurately identifying Red, Amber, and Green traffic lights still qualifies you!'
            )}
          </p>

          {/* Plate Tabs */}
          <div className="flex gap-2">
            {PLATES.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlateIdx(i)}
                className={`px-3 py-1 rounded-lg text-xs font-bold ${
                  plateIdx === i
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                Plate #{i + 1}
              </button>
            ))}
          </div>

          {/* SVG Ishihara Dot Plate */}
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 200 200" className="w-48 h-48">
              <circle cx="100" cy="100" r="92" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
              {DOT_GRID.map((d, idx) => {
                const inBounds =
                  d.rowIdx >= 0 &&
                  d.rowIdx < 7 &&
                  d.colIdx >= 0 &&
                  d.colIdx < 8 &&
                  currentPlate.bitmap[d.rowIdx]?.[d.colIdx] === '#';
                const palette = inBounds ? currentPlate.fgDots : currentPlate.bgDots;
                const fill = palette[d.seed % palette.length];
                return <circle key={idx} cx={d.x} cy={d.y} r={d.r} fill={fill} />;
              })}
            </svg>

            <div className="grid grid-cols-4 gap-2 w-full mt-3">
              {currentPlate.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() =>
                    setPlateAnswers((prev) => ({ ...prev, [currentPlate.id]: opt }))
                  }
                  className={`py-2 rounded-xl text-xs font-extrabold border ${
                    chosenAnswer === opt
                      ? opt === currentPlate.answer
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {chosenAnswer && (
              <div className="mt-2.5 text-xs text-center text-slate-600 dark:text-slate-300 font-medium">
                {chosenAnswer === currentPlate.answer ? '✓ ' : 'ℹ️ '}
                {langMode === 'en' ? currentPlate.noteEn : currentPlate.noteZh}
              </div>
            )}
          </div>

          {/* Traffic Signal Pure Hue Fallback Check */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                {ui('实灯三色辨识二次核验：', 'Traffic Signal Pure-Colour Check:')}
              </span>
              <button
                type="button"
                onClick={() => {
                  const order: ('red' | 'amber' | 'green')[] = ['red', 'amber', 'green'];
                  const next = order[(order.indexOf(signalLightQuiz) + 1) % 3];
                  setSignalLightQuiz(next);
                  setSignalGuess(null);
                }}
                className="text-xs font-bold text-blue-600 dark:text-blue-400"
              >
                {ui('换一盏灯', 'Switch Lamp')}
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 flex gap-2">
                <span
                  className={`w-5 h-5 rounded-full ${
                    signalLightQuiz === 'red' ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-slate-800'
                  }`}
                />
                <span
                  className={`w-5 h-5 rounded-full ${
                    signalLightQuiz === 'amber'
                      ? 'bg-amber-400 shadow-[0_0_10px_#fbbf24]'
                      : 'bg-slate-800'
                  }`}
                />
                <span
                  className={`w-5 h-5 rounded-full ${
                    signalLightQuiz === 'green'
                      ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                      : 'bg-slate-800'
                  }`}
                />
              </div>

              <div className="flex gap-1.5 flex-1">
                {(['red', 'amber', 'green'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSignalGuess(c)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold border uppercase ${
                      signalGuess === c
                        ? c === signalLightQuiz
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-red-600 text-white border-red-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT PANEL: DIPS Probationary vs Full Licence Demerit Simulator */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
                {ui(
                  '新加坡 DIPS 违例记分与“首年 13 分吊销”模拟器',
                  'DIPS Probationary (13 Pts) vs Regular (24 Pts) Calculator'
                )}
              </h3>
              <button
                type="button"
                onClick={() => setLog([])}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-red-600"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {ui('清空记分', 'Clear Points')}
              </button>
            </div>

            {/* Driver Status Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDriverMode('probationary')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  driverMode === 'probationary'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 ring-1 ring-amber-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  🔺 {ui('换证首年 / 新手试用期（三角牌）', '1st-Year Probationary (Includes Converted QDL!)')}
                </div>
                <div className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5 font-semibold">
                  {ui('12个月内超过12分（满 13 分）= 直接吊销作废！', '>12 pts (13+ pts) in 12 months = REVOKED!')}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDriverMode('regular')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  driverMode === 'regular'
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 ring-1 ring-blue-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                  🪪 {ui('满 1 年后正式驾照持有人（无停牌史）', 'Non-Probationary Full QDL (>1 Year)')}
                </div>
                <div className="text-[11px] text-blue-700 dark:text-blue-300 mt-0.5 font-semibold">
                  {ui('24个月内满 24 分 = 首次停牌 12 周', '24+ pts in 24 months = 12-Week Suspension')}
                </div>
              </button>
            </div>

            {/* School / Silver Zone +2 Toggle */}
            <label className="flex items-center justify-between p-3 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-800/70 cursor-pointer">
              <span className="text-xs font-bold text-red-900 dark:text-red-200">
                {ui(
                  '⚠️ 违章发生在学校区（School Zone）或乐龄安全区（Silver Zone）→ 额外 +2 分！',
                  '⚠️ Committed inside School Zone or Silver Zone (+2 Extra Demerit Points!)'
                )}
              </span>
              <input
                type="checkbox"
                checked={inSilverOrSchoolZone}
                onChange={(e) => setInSilverOrSchoolZone(e.target.checked)}
                className="w-4 h-4 accent-red-600"
              />
            </label>

            {/* Offence Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {OFFENCES.map((off) => {
                const pts =
                  off.basePoints + (inSilverOrSchoolZone && off.zoneBonusEligible ? 2 : 0);
                return (
                  <button
                    key={off.id}
                    type="button"
                    onClick={() =>
                      setLog((prev) => [
                        ...prev,
                        { uid: Date.now() + Math.random(), offence: off, zoneBonus: inSilverOrSchoolZone },
                      ])
                    }
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 hover:border-red-400 text-left transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {langMode === 'en' ? off.en : off.zh}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400">
                        {off.fine}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 text-xs font-extrabold shrink-0">
                      <Plus className="w-3 h-3" />
                      {pts} pts
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live DIPS Gauge & Consequence Readout */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {ui('累计违例记分：', 'Accumulated Demerit Points:')}
              </span>
              <span
                className={`text-lg font-extrabold ${
                  isTriggered ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white'
                }`}
              >
                {totalPoints} / {threshold} pts
              </span>
            </div>

            <div className="w-full h-3.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  isTriggered
                    ? 'bg-red-600'
                    : totalPoints >= 6
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, (totalPoints / threshold) * 100)}%` }}
              />
            </div>

            {log.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {log.map((entry) => {
                  const pts =
                    entry.offence.basePoints +
                    (entry.zoneBonus && entry.offence.zoneBonusEligible ? 2 : 0);
                  return (
                    <span
                      key={entry.uid}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-200"
                    >
                      <span>
                        {langMode === 'en' ? entry.offence.en.split('(')[0] : entry.offence.zh.split('（')[0]}{' '}
                        <strong>+{pts}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setLog((prev) => prev.filter((x) => x.uid !== entry.uid))}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            )}

            <div
              className={`rounded-xl p-3.5 border text-xs md:text-sm ${
                isTriggered
                  ? 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-950 dark:text-red-100'
                  : totalPoints >= 6 && driverMode === 'probationary'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100'
                    : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100'
              }`}
            >
              <div className="font-extrabold flex items-center gap-2">
                {isTriggered ? (
                  <AlertOctagon className="w-5 h-5 text-red-600 shrink-0" />
                ) : totalPoints >= 6 && driverMode === 'probationary' ? (
                  <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                )}
                <span>
                  {isTriggered
                    ? driverMode === 'probationary'
                      ? ui(
                          '💀 驾照直接吊销作废（REVOKED）！禁驾 1 年且终身不可二次换证，须花 ~$3,000 重考全科！',
                          '💀 LICENCE REVOKED! 1-Year Ban & Cannot Re-Convert — Must Retake BTT + FTT + Practical!'
                        )
                      : ui(
                          '⛔ 触发停牌（SUSPENDED）！首次满 24 分暂停驾照 12 周（曾停牌者 12 个月满 12 分即停 24 周）！',
                          '⛔ LICENCE SUSPENDED (12 Weeks for 1st Suspension; 24 Weeks if Repeat Offender at 12 pts)!'
                        )
                    : totalPoints >= 6 && driverMode === 'probationary'
                      ? ui(
                          `高危预警（已扣 ${totalPoints} 分）：交警将在 6 分寄发书面警告信，距 13 分吊销仅剩 ${13 - totalPoints} 分！`,
                          `Warning Letter Sent at 6+ pts! Only ${13 - totalPoints} pts away from Probationary Revocation!`
                        )
                      : ui(
                          '当前驾照状态安全：保持连续 12 个月零违章可清零已记分数！',
                          'Licence Safe: 12 consecutive offence-free months wipes accumulated points clean!'
                        )}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
