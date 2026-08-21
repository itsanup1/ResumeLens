import { ArrowUp } from 'lucide-react';
import type { TopFix, ImpactLevel } from '../types/analysis';

interface TopFixesProps {
  fixes?: TopFix[];
}

function impactColor(impact?: ImpactLevel) {
  switch (impact) {
    case 'High':
      return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800';
    case 'Medium':
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800';
    case 'Low':
      return 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:border-slate-600';
    default:
      return 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:border-slate-600';
  }
}

export default function TopFixes({ fixes }: TopFixesProps) {
  if (!fixes?.length) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-4 flex items-center gap-2">
        <ArrowUp size={16} className="text-slate-500 dark:text-slate-400" />
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          Top Priority Fixes
        </h3>
      </div>
      <div className="space-y-3">
        {fixes.map((fix, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4 dark:border-slate-700 dark:bg-slate-700/30"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 dark:bg-slate-600 dark:text-slate-200">
              {fix.priority ?? i + 1}
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {fix.title}
                </span>
                {fix.impact && (
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${impactColor(
                      fix.impact,
                    )}`}
                  >
                    {fix.impact} impact
                  </span>
                )}
              </div>
              {fix.description && (
                <p className="text-sm text-slate-500 dark:text-slate-400">{fix.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
