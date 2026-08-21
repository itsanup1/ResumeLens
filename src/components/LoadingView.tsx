import { useEffect, useState } from 'react';
import { FileText, Loader2, Check, RotateCcw } from 'lucide-react';

interface LoadingViewProps {
  fileName: string;
  hasJobDescription: boolean;
  onReset: () => void;
}

interface Stage {
  label: string;
  requiresJD?: boolean;
}

const STAGES: Stage[] = [
  { label: 'Extracting resume text…' },
  { label: 'Checking ATS compatibility…' },
  { label: 'Analyzing resume structure…' },
  { label: 'Matching skills to the job description…', requiresJD: true },
  { label: 'Reviewing bullet points…' },
  { label: 'Preparing your report…' },
];

const STAGE_INTERVAL_MS = 3500;

export default function LoadingView({
  fileName,
  hasJobDescription,
  onReset,
}: LoadingViewProps) {
  const activeStages = STAGES.filter(
    (s) => !s.requiresJD || hasJobDescription,
  );

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= activeStages.length - 1) return prev;
        return prev + 1;
      });
    }, STAGE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [activeStages.length]);

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6 sm:py-24">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
        {/* File indicator */}
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-700/50">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
            <FileText size={18} />
          </div>
          <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-300">
            {fileName}
          </p>
        </div>

        {/* Progress stages */}
        <div className="space-y-3">
          {activeStages.map((stage, i) => {
            const isCompleted = i < currentIndex;
            const isCurrent = i === currentIndex;

            return (
              <div
                key={stage.label}
                className={`flex items-center gap-3 transition-opacity duration-300 ${
                  i > currentIndex ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <div className="flex h-6 w-6 shrink-0 items-center justify-center">
                  {isCompleted ? (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  ) : isCurrent ? (
                    <Loader2
                      size={18}
                      className="animate-spin text-blue-600 dark:text-blue-400"
                    />
                  ) : (
                    <div className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                  )}
                </div>

                <span
                  className={`text-sm ${
                    isCurrent
                      ? 'font-medium text-slate-800 dark:text-slate-200'
                      : isCompleted
                        ? 'text-slate-500 dark:text-slate-400'
                        : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-blue-600 transition-all duration-700 ease-out dark:bg-blue-500"
            style={{
              width: `${((currentIndex + 1) / activeStages.length) * 100}%`,
            }}
          />
        </div>

        {/* Reassuring copy */}
        <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
          Most analyses finish in under 30 seconds.
        </p>

        {/* Start over */}
        <div className="mt-4 text-center">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
          >
            <RotateCcw size={12} />
            Start over
          </button>
        </div>
      </div>
    </div>
  );
}
