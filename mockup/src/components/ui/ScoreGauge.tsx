import { useEffect, useState } from 'react';
import { classNames, scoreColor } from '@/lib/ui';

interface ScoreGaugeProps {
  score: number;
  size?: number;
  label?: boolean;
  animated?: boolean;
}

export function ScoreGauge({ score, size = 140, label = true, animated = true }: ScoreGaugeProps) {
  const [display, setDisplay] = useState(animated ? 0 : score);
  const meta = scoreColor(score);
  const stroke = 10;
  const radius = (size - stroke) / 2;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (display / 100) * circ;

  useEffect(() => {
    if (!animated) {
      setDisplay(score);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const dur = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (score - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score, animated]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#eceef2" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={meta.stroke}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: 'stroke 0.4s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={classNames('text-3xl font-extrabold tabular-nums', meta.text)}>{display}</span>
        {label && <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400 mt-0.5">{meta.label}</span>}
      </div>
    </div>
  );
}
