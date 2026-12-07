import { useEffect, useState } from 'react';
import { Activity, Pause, Play, Server, ShieldAlert, Zap } from 'lucide-react';

interface TickPoint {
  price: number;
  adx: number;
  atr: number;
  volumeSpike: boolean;
}

export function DecisionEngineSandbox() {
  const [running, setRunning] = useState(true);
  const [adxThreshold, setAdxThreshold] = useState(25);
  const [maxAtr, setMaxAtr] = useState(1.8);
  const [ticks, setTicks] = useState<TickPoint[]>(() =>
    Array.from({ length: 24 }, (_, i) => ({
      price: 2450 + Math.sin(i * 0.45) * 18 + (i % 3) * 2,
      adx: 24 + Math.cos(i * 0.4) * 8,
      atr: 1.1 + Math.abs(Math.sin(i * 0.3)) * 0.9,
      volumeSpike: i % 5 === 0,
    }))
  );

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setTicks((prev) => {
        const last = prev[prev.length - 1];
        const delta = (Math.random() - 0.48) * 14;
        const nextPrice = Math.max(2400, Math.min(2520, last.price + delta));
        const nextAdx = Math.max(14, Math.min(42, last.adx + (Math.random() - 0.5) * 5));
        const nextAtr = Math.max(0.6, Math.min(2.5, last.atr + (Math.random() - 0.5) * 0.35));
        return [
          ...prev.slice(1),
          {
            price: Number(nextPrice.toFixed(2)),
            adx: Number(nextAdx.toFixed(1)),
            atr: Number(nextAtr.toFixed(2)),
            volumeSpike: Math.random() > 0.65,
          },
        ];
      });
    }, 900);
    return () => clearInterval(timer);
  }, [running]);

  const latest = ticks[ticks.length - 1];
  const riskBlocked = latest.atr > maxAtr;
  const trendStrong = latest.adx >= adxThreshold;

  let signal: 'EXECUTE_SIGNAL' | 'RISK_GATE_BLOCKED' | 'HOLD_MONITOR' = 'HOLD_MONITOR';
  if (riskBlocked) {
    signal = 'RISK_GATE_BLOCKED';
  } else if (trendStrong && latest.volumeSpike) {
    signal = 'EXECUTE_SIGNAL';
  }

  // Build SVG polyline path
  const minP = Math.min(...ticks.map((t) => t.price)) - 5;
  const maxP = Math.max(...ticks.map((t) => t.price)) + 5;
  const points = ticks
    .map((t, i) => {
      const x = (i / (ticks.length - 1)) * 100;
      const y = 100 - ((t.price - minP) / Math.max(1, maxP - minP)) * 85 - 7;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="rounded-xl border border-amber-500/25 bg-[#080d14] p-4 sm:p-5 space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-300">
            <Activity className={`h-3 w-3 ${running ? 'animate-pulse' : ''}`} />
            WebSocket Stream: {running ? 'CONNECTED' : 'PAUSED'}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
            <Server className="h-3 w-3 text-emerald-400" />
            Linux VPS · systemd auto-restart: ON
          </span>
        </div>

        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200 hover:border-amber-500/40"
        >
          {running ? <Pause className="h-3.5 w-3.5 text-amber-400" /> : <Play className="h-3.5 w-3.5 text-emerald-400" />}
          {running ? 'Pause Feed' : 'Resume Feed'}
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Live SVG Chart */}
        <div className="lg:col-span-2 rounded-lg border border-slate-800 bg-[#0b1018] p-3.5 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-slate-400">Tick Price Stream (Swing + Volume Detection)</span>
            <span className="text-amber-300 font-semibold">${latest.price.toFixed(2)}</span>
          </div>

          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-32 w-full overflow-visible">
            <defs>
              <linearGradient id="engineGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(245, 158, 11, 0.35)" />
                <stop offset="100%" stopColor="rgba(245, 158, 11, 0.0)" />
              </linearGradient>
            </defs>
            <polyline
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1.6"
              strokeLinejoin="round"
              points={points}
            />
          </svg>

          <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[11px]">
            <div className="rounded bg-slate-900/80 px-2.5 py-1.5">
              <span className="text-slate-500 block">ADX</span>
              <span className={trendStrong ? 'text-emerald-400 font-semibold' : 'text-slate-300'}>
                {latest.adx} {trendStrong ? '(Trend OK)' : '(Weak)'}
              </span>
            </div>
            <div className="rounded bg-slate-900/80 px-2.5 py-1.5">
              <span className="text-slate-500 block">ATR Volatility</span>
              <span className={riskBlocked ? 'text-rose-400 font-semibold' : 'text-slate-300'}>
                {latest.atr} {riskBlocked ? '(High!)' : '(Safe)'}
              </span>
            </div>
            <div className="rounded bg-slate-900/80 px-2.5 py-1.5">
              <span className="text-slate-500 block">Volume</span>
              <span className={latest.volumeSpike ? 'text-amber-300 font-semibold' : 'text-slate-400'}>
                {latest.volumeSpike ? 'SPIKE DETECTED' : 'Normal'}
              </span>
            </div>
          </div>
        </div>

        {/* Risk Control Sliders & Decision Output */}
        <div className="space-y-3 rounded-lg border border-slate-800 bg-[#0b1018] p-3.5 flex flex-col justify-between">
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Min ADX Threshold</span>
                <span className="font-mono text-amber-300">{adxThreshold}</span>
              </div>
              <input
                type="range"
                min={15}
                max={38}
                step={1}
                value={adxThreshold}
                onChange={(e) => setAdxThreshold(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">Max ATR Risk Gate</span>
                <span className="font-mono text-amber-300">{maxAtr.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0.8}
                max={2.4}
                step={0.1}
                value={maxAtr}
                onChange={(e) => setMaxAtr(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <div
            className={`rounded-lg border p-3 font-mono text-xs ${
              signal === 'EXECUTE_SIGNAL'
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                : signal === 'RISK_GATE_BLOCKED'
                ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                : 'border-slate-700 bg-slate-900/80 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold">
              {signal === 'EXECUTE_SIGNAL' ? (
                <Zap className="h-4 w-4 text-emerald-400" />
              ) : signal === 'RISK_GATE_BLOCKED' ? (
                <ShieldAlert className="h-4 w-4 text-rose-400" />
              ) : (
                <Activity className="h-4 w-4 text-slate-400" />
              )}
              {signal}
            </div>
            <p className="mt-1 text-[11px] opacity-85">
              {signal === 'EXECUTE_SIGNAL'
                ? 'ADX + Volume aligned within ATR risk bounds. Rule-based action triggered.'
                : signal === 'RISK_GATE_BLOCKED'
                ? `ATR (${latest.atr}) exceeded Max Risk Gate (${maxAtr.toFixed(1)}). Execution halted.`
                : 'Monitoring WebSocket ticks for swing + volume confirmation.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
