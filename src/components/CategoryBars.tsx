import { ScanLine, Target, PenLine, LayoutList, Minus } from 'lucide-react';
import type { CategoryScores } from '../types/analysis';

interface CategoryBarsProps {
  scores?: CategoryScores;
  hadJobDescription: boolean;
}

interface CategoryDef {
  key: keyof CategoryScores;
  label: string;
  icon: React.ElementType;
}

const categories: CategoryDef[] = [
  { key: 'atsFormatting', label: 'ATS Formatting', icon: ScanLine },
  { key: 'keywordMatch', label: 'Keyword Match', icon: Target },
  { key: 'bulletQuality', label: 'Bullet Quality', icon: PenLine },
  { key: 'sectionCompleteness', label: 'Section Completeness', icon: LayoutList },
];

function getBarColor(score: number) {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 60) return 'bg-amber-500';
  return 'bg-red-500';
}

function getTextColor(score: number) {
  if (score >= 80) return 'text-emerald-600 dark:text-emerald-400';
  if (score >= 60) return 'text-amber-600 dark:text-amber-400';
  return 'text-red-600 dark:text-red-400';
}

function getLabel(score: number) {
  if (score >= 80) return 'Strong';
  if (score >= 60) return 'Needs improvement';
  return 'Critical';
}

export default function CategoryBars({ scores, hadJobDescription }: CategoryBarsProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-700 dark:bg-slate-800">
      <h3 className="mb-5 text-sm font-semibold text-slate-800 dark:text-slate-200">
        Category Breakdown
      </h3>
      <div className="space-y-4">
        {categories.map((cat) => {
          const isKeywordMatch = cat.key === 'keywordMatch';
          const notAnalyzed = isKeywordMatch && !hadJobDescription;
          const score = scores?.[cat.key];
          const hasScore = score !== undefined && !notAnalyzed;

          return (
            <div key={cat.key}>
              <div className="mb-1.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <cat.icon size={15} className="text-slate-400 dark:text-slate-500" />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {cat.label}
                  </span>
                </div>
                {notAnalyzed ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-700 dark:text-slate-400">
                    <Minus size={10} />
                    Not analyzed
                  </span>
                ) : hasScore ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {getLabel(score)}
                    </span>
                    <span
                      className={`text-sm font-semibold ${getTextColor(score)}`}
                    >
                      {score}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Bar */}
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                {notAnalyzed ? (
                  <div className="h-full w-0" />
                ) : hasScore ? (
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out ${getBarColor(score)}`}
                    style={{ width: `${score}%` }}
                  />
                ) : (
                  <div className="h-full w-0" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
