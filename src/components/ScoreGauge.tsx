import { useEffect, useState } from 'react';

interface ScoreGaugeProps {
  score: number;
  verdict?: string;
  summary?: string;
}

function getScoreColor(score: number): {
  stroke: string;
  strokeDark: string;
  text: string;
  bg: string;
  label: string;
} {
  if (score >= 80)
    return {
      stroke: '#10b981',
      strokeDark: '#34d399',
      text: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-900/30',
      label: 'Strong',
    };
  if (score >= 60)
    return {
      stroke: '#f59e0b',
      strokeDark: '#fbbf24',
      text: 'text-amber-600 dark:text-amber-400',
      bg: 'bg-amber-50 dark:bg-amber-900/30',
      label: 'Needs work',
    };
  return {
    stroke: '#ef4444',
    strokeDark: '#f87171',
    text: 'text-red-600 dark:text-red-400',
    bg: 'bg-red-50 dark:bg-red-900/30',
    label: 'Critical',
  };
}

export default function ScoreGauge({ score, verdict, summary }: ScoreGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const color = getScoreColor(score);

  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [score]);

  const size = 160;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center">
      {/* Gauge */}
      <div className="relative mb-4">
        <svg
          width={size}
          height={size}
          className="-rotate-90"
          aria-hidden="true"
        >
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            className="stroke-slate-100 dark:stroke-slate-700"
            strokeWidth={strokeWidth}
          />
          {/* Score arc — use CSS classes for dark mode */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000 ease-out"
            style={{ ['--score-stroke-dark' as string]: color.strokeDark }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold ${color.text}`}>
            {animatedScore}
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-500">out of 100</span>
        </div>
      </div>

      {/* Status badge */}
      <span
        className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-medium ${color.bg} ${color.text}`}
      >
        {color.label}
      </span>

      {/* Verdict + summary */}
      {verdict && (
        <h2 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">{verdict}</h2>
      )}
      {summary && (
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">{summary}</p>
      )}

      <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">Analysis complete</p>
    </div>
  );
}
