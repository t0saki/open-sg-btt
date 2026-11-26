import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CloudRain,
  Gauge,
  Play,
  RotateCcw,
  Sun,
  Timer,
  Waves,
} from 'lucide-react';

type LangMode = 'zh' | 'en' | 'bilingual';
type WeatherMode = 'dry' | 'wet' | 'aquaplaning';

export const StoppingDistanceLab: React.FC<{ langMode: LangMode }> = ({ langMode }) => {
  const [speedKmh, setSpeedKmh] = useState<number>(64);
  const [weather, setWeather] = useState<WeatherMode>('dry');
  const [driverFatigued, setDriverFatigued] = useState<boolean>(false);

  // Interactive 2s / 4s Landmark Drill state
  const [drillState, setDrillState] = useState<'idle' | 'lead-approaching' | 'counting' | 'done'>('idle');
  const [measuredGapSec, setMeasuredGapSec] = useState<number | null>(null);
  const [liveClockSec, setLiveClockSec] = useState<number>(0);
  const passTimestampRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  const ui = (zh: string, en: string) =>
    langMode === 'en' ? en : langMode === 'zh' ? zh : `${zh} · ${en}`;

  // Stopping Distance physics grounded in BTD textbook curves:
  // v (m/s) = speedKmh / 3.6
  // Alert reaction time ~0.75s (fatigued/distracted ~1.4s)
  // Dry deceleration ~6.8 m/s² -> d_brake = v² / (2*a)
  // Wet road DOUBLES braking distance (2.0x)!
  // Aquaplaning / bald tyre (<1.6mm) ~3.2x braking distance!
  const metrics = useMemo(() => {
    const vMs = speedKmh / 3.6;
    const reactionSec = driverFatigued ? 1.4 : 0.75;
    const thinkingDist = Math.round(vMs * reactionSec);

    const baseDryBraking = (vMs * vMs) / (2 * 6.8);
    const multiplier = weather === 'dry' ? 1.0 : weather === 'wet' ? 2.0 : 3.2;
    const brakingDist = Math.round(baseDryBraking * multiplier);
    const totalDist = thinkingDist + brakingDist;

    // BTD Car-Length Rule: 1 car length per 16 km/h (wet = double recommended)
    const baseCarLengths = Math.max(1, Math.ceil(speedKmh / 16));
    const recommendedCarLengths = weather === 'dry' ? baseCarLengths : baseCarLengths * 2;
    const requiredGapSec = weather === 'dry' ? 2 : 4;

    let speedZoneLabelZh = '普通城市干道常见车速';
    let speedZoneLabelEn = 'Typical Urban Road Speed';
    if (speedKmh <= 40) {
      speedZoneLabelZh = '学校区 / 乐龄安全区（Silver Zone）法定限速 40 km/h';
      speedZoneLabelEn = 'School Zone / Silver Zone Limit (40 km/h)';
    } else if (speedKmh === 50) {
      speedZoneLabelZh = '新加坡无标志普通道路默认限速（50 km/h）';
      speedZoneLabelEn = 'Default Unmarked Built-Up Speed Limit (50 km/h)';
    } else if (speedKmh >= 70 && speedKmh <= 80) {
      speedZoneLabelZh = '地下隧道（KPE/MCE/CTE）及部分快速公路限速区间';
      speedZoneLabelEn = 'Expressway Tunnel / Urban Expressway Limit (70–80 km/h)';
    } else if (speedKmh === 90) {
      speedZoneLabelZh = '新加坡快速公路最高默认法定限速（90 km/h 天花板！）';
      speedZoneLabelEn = 'Maximum Default Expressway Speed Limit in SG (90 km/h)';
    } else if (speedKmh > 90) {
      speedZoneLabelZh = '⚠️ 已超速违法！新加坡全境最高限速不超过 90 km/h！';
      speedZoneLabelEn = '⚠️ ILLEGAL SPEEDING! Max limit anywhere in SG is 90 km/h!';
    }

    return {
      thinkingDist,
      brakingDist,
      totalDist,
      baseCarLengths,
      recommendedCarLengths,
      requiredGapSec,
      speedZoneLabelZh,
      speedZoneLabelEn,
    };
  }, [speedKmh, weather, driverFatigued]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const startLandmarkDrill = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setMeasuredGapSec(null);
    setLiveClockSec(0);
    setDrillState('lead-approaching');

    // After 900ms, Lead Car passes the fixed tree landmark and timer starts!
    timerRef.current = window.setTimeout(() => {
      passTimestampRef.current = performance.now();
      setDrillState('counting');
      timerRef.current = window.setInterval(() => {
        const elapsed = (performance.now() - passTimestampRef.current) / 1000;
        setLiveClockSec(elapsed);
        if (elapsed >= 7.5) {
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          setMeasuredGapSec(7.5);
          setDrillState('done');
        }
      }, 50);
    }, 900);
  };

  const markPlayerReachedLandmark = () => {
    if (drillState !== 'counting') return;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    const gap = Number(((performance.now() - passTimestampRef.current) / 1000).toFixed(2));
    setMeasuredGapSec(gap);
    setLiveClockSec(gap);
    setDrillState('done');
  };

  const maxScaleMetres = 190;
  const thinkingPct = Math.min(100, (metrics.thinkingDist / maxScaleMetres) * 100);
  const brakingPct = Math.min(100 - thinkingPct, (metrics.brakingDist / maxScaleMetres) * 100);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-red-500" />
                {ui('1. 调节行驶车速', '1. Vehicle Speed')}
              </label>
              <span
                className={`px-3 py-1 rounded-lg font-mono text-sm font-extrabold ${
                  speedKmh > 90
                    ? 'bg-red-600 text-white'
                    : 'bg-slate-900 dark:bg-slate-800 text-emerald-300'
                }`}
              >
                {speedKmh} km/h
              </span>
            </div>
            <input
              type="range"
              min={30}
              max={110}
              step={2}
              value={speedKmh}
              onChange={(e) => setSpeedKmh(Number(e.target.value))}
              className="w-full accent-red-600 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[40, 48, 50, 64, 80, 90].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeedKmh(sp)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    speedKmh === sp
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {sp} km/h
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
              {langMode === 'en' ? metrics.speedZoneLabelEn : metrics.speedZoneLabelZh}
            </div>
          </div>

          {/* Road & Weather Selector */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {ui('2. 路面抓地力与天气条件', '2. Road Surface & Weather')}
            </label>
            <div className="grid grid-cols-1 gap-2">
              {(
                [
                  {
                    id: 'dry',
                    icon: <Sun className="w-4 h-4 text-amber-500" />,
                    zh: '干燥沥青路面（标准 2 秒跟车法则）',
                    en: 'Dry Road (2-Second Rule)',
                  },
                  {
                    id: 'wet',
                    icon: <CloudRain className="w-4 h-4 text-sky-500" />,
                    zh: '雨天湿滑路面（制动距离翻 2 倍 · 4 秒法则）',
                    en: 'Wet Rain Road (2x Braking · 4-Second Rule)',
                  },
                  {
                    id: 'aquaplaning',
                    icon: <Waves className="w-4 h-4 text-indigo-500" />,
                    zh: '积水暴雨 + 胎纹 <1.6mm（高危水滑浮水风险！）',
                    en: 'Heavy Standing Water + Worn Tyres (<1.6mm Aquaplaning!)',
                  },
                ] as const
              ).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setWeather(w.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs font-bold transition-all ${
                    weather === w.id
                      ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-900 dark:text-blue-100 ring-1 ring-blue-500'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {w.icon}
                  <span>{langMode === 'en' ? w.en : w.zh}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Fatigue / Distraction Toggle */}
          <label className="flex items-center justify-between p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 cursor-pointer">
            <span className="text-xs font-bold text-amber-950 dark:text-amber-200">
              {ui('模拟疲劳 / 饮酒 / 看手机（反应距离近乎翻倍）', 'Simulate Fatigue / Distraction (~2x Reaction Time)')}
            </span>
            <input
              type="checkbox"
              checked={driverFatigued}
              onChange={(e) => setDriverFatigued(e.target.checked)}
              className="w-4 h-4 accent-amber-600"
            />
          </label>
        </div>

        {/* Visual Physics Readout Column */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          {/* 3 Metric Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800 p-3.5">
              <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                {ui('反应距离 Reaction', 'Thinking Dist.')}
              </div>
              <div className="text-xl md:text-2xl font-extrabold text-amber-900 dark:text-amber-100 mt-1">
                {metrics.thinkingDist} m
              </div>
            </div>
            <div className="rounded-xl bg-red-50 dark:bg-red-950/35 border border-red-200 dark:border-red-800 p-3.5">
              <div className="text-[11px] font-bold text-red-700 dark:text-red-300">
                {ui('制动距离 Braking', 'Braking Dist.')}
              </div>
              <div className="text-xl md:text-2xl font-extrabold text-red-700 dark:text-red-300 mt-1">
                {metrics.brakingDist} m
              </div>
            </div>
            <div className="rounded-xl bg-slate-900 dark:bg-slate-800 text-white p-3.5">
              <div className="text-[11px] font-bold text-slate-300">
                {ui('总停车距离 Total', 'Total Stopping')}
              </div>
              <div className="text-xl md:text-2xl font-extrabold text-emerald-400 mt-1">
                {metrics.totalDist} m
              </div>
            </div>
          </div>

          {/* Stacked Stopping Distance Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>
                {ui(
                  '总停车距离 = 反应距离（黄）+ 制动刹车距离（红）',
                  'Stopping Distance = Reaction (Amber) + Braking (Red)'
                )}
              </span>
              <span>0m — 190m</span>
            </div>
            <div className="w-full h-9 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden flex items-center p-1 border border-slate-200 dark:border-slate-700">
              <div
                className="h-full bg-amber-400 rounded-l-lg flex items-center justify-center text-[11px] font-extrabold text-slate-900 transition-all duration-300"
                style={{ width: `${Math.max(8, thinkingPct)}%` }}
              >
                {metrics.thinkingDist}m
              </div>
              <div
                className="h-full bg-red-600 rounded-r-lg flex items-center justify-center text-[11px] font-extrabold text-white transition-all duration-300"
                style={{ width: `${Math.max(10, brakingPct)}%` }}
              >
                {metrics.brakingDist}m
              </div>
            </div>
          </div>

          {/* Car-Length Rule Visualizer (1 length per 16 km/h) */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 space-y-2.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs md:text-sm font-bold text-slate-900 dark:text-white">
                {ui(
                  `BTT 车身换算法（每 16 km/h 留 1 车身）：干地至少 ${metrics.baseCarLengths} 个车身`,
                  `BTD Car-Length Rule (1 per 16 km/h): Min ${metrics.baseCarLengths} car lengths (dry)`
                )}
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-extrabold">
                {metrics.requiredGapSec}-Second Rule
              </span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="px-2 py-1 rounded bg-blue-600 text-white text-[10px] font-extrabold">
                YOU
              </span>
              {Array.from({ length: Math.min(14, metrics.recommendedCarLengths) }).map((_, i) => (
                <span
                  key={i}
                  className="w-7 h-3.5 rounded-sm border border-dashed border-emerald-500 bg-emerald-500/15 inline-block"
                  title={`Gap Car #${i + 1}`}
                />
              ))}
              <span className="px-2 py-1 rounded bg-orange-500 text-white text-[10px] font-extrabold">
                LEAD CAR
              </span>
            </div>
          </div>

          {weather === 'aquaplaning' && (
            <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-800 p-3.5 flex items-start gap-2.5 text-xs text-indigo-950 dark:text-indigo-100">
              <AlertTriangle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <strong>{ui('水滑现象（Waterplaning）保命口诀：', 'Aquaplaning Exam Rule: ')}</strong>
                {ui(
                  '轮胎被水膜托起失去转向与制动力时，必须【轻柔松开油门 + 双手稳握方向盘走直线】，严禁猛踩脚刹或猛打方向！',
                  'Ease off the accelerator pedal gently and hold the steering wheel firm and straight — NEVER slam on the brakes!'
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interactive 2-Second / 4-Second Landmark Timing Mini-Game */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-sm md:text-base text-slate-900 dark:text-white">
              {ui(
                `实感跟车读秒训练器：目标 >= ${metrics.requiredGapSec}.00 秒（“One thousand and one...”）`,
                `Interactive ${metrics.requiredGapSec}-Second Landmark Timing Drill`
              )}
            </h3>
          </div>
          <span className="font-mono text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
            {drillState === 'counting' || drillState === 'done'
              ? `${liveClockSec.toFixed(2)} s`
              : '0.00 s'}
          </span>
        </div>

        <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300">
          {ui(
            '玩法：点击“启动前车过树计时”，当前车车尾越过路边大树标志杆瞬间秒表启动；你在心里默念口诀（干地两句 One thousand and one, one thousand and two；雨天四句），在觉得足够安全时按下“我的车头到达大树”检验你的时间感！',
            'Click Start: once the Lead Car passes the roadside tree landmark, count silently ("One thousand and one, one thousand and two...") and tap "My Car Reaches Tree!" when you think the safe gap has elapsed!'
          )}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {drillState !== 'counting' ? (
            <button
              type="button"
              onClick={startLandmarkDrill}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-bold"
            >
              <Play className="w-4 h-4" />
              <span>
                {drillState === 'lead-approaching'
                  ? ui('前车正在驶向路边大树...', 'Lead Car Approaching Tree...')
                  : ui('启动前车过树计时', 'Start Landmark Drill')}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={markPlayerReachedLandmark}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-extrabold animate-pulse"
            >
              <span>{ui('📍 我的车头到达大树！（点击停表）', '📍 My Car Reaches Tree! (Tap Now)')}</span>
            </button>
          )}

          {drillState === 'done' && measuredGapSec !== null && (
            <div
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold border ${
                measuredGapSec >= metrics.requiredGapSec
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-800 dark:text-red-200'
              }`}
            >
              {measuredGapSec >= metrics.requiredGapSec
                ? ui(
                    `合格！你的跟车时距为 ${measuredGapSec} 秒（>= ${metrics.requiredGapSec} 秒法定安全标准）！`,
                    `Safe Gap! ${measuredGapSec}s >= ${metrics.requiredGapSec}s rule!`
                  )
                : ui(
                    `跟车太贴（Tailgating）！仅隔 ${measuredGapSec} 秒，不足当前天气所需的 ${metrics.requiredGapSec} 秒！`,
                    `Tailgating! ${measuredGapSec}s is shorter than the required ${metrics.requiredGapSec}s gap!`
                  )}
            </div>
          )}

          {drillState !== 'idle' && (
            <button
              type="button"
              onClick={() => {
                if (timerRef.current !== null) window.clearInterval(timerRef.current);
                setDrillState('idle');
                setMeasuredGapSec(null);
                setLiveClockSec(0);
              }}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
