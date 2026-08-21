import { Target, Info } from 'lucide-react';
import type { KeywordMatchData } from '../types/analysis';
import AccordionPanel from './AccordionPanel';

interface KeywordDetailProps {
  data?: KeywordMatchData;
  hadJobDescription: boolean;
}

export default function KeywordDetail({ data, hadJobDescription }: KeywordDetailProps) {
  return (
    <AccordionPanel
      title="Keyword Match"
      icon={<Target size={16} />}
    >
      {!hadJobDescription ? (
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
          <Info size={18} className="mt-0.5 shrink-0 text-blue-500 dark:text-blue-400" />
          <div>
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
              No job description provided
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Keyword matching requires a target job description. Add one in your
              next analysis to see which keywords are present, missing, or
              represent skill gaps.
            </p>
          </div>
        </div>
      ) : !data ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">No keyword data available.</p>
      ) : (
        <div className="space-y-5">
          {data.matchedKeywords?.length ? (
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Matched keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.matchedKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {data.missingKeywords?.length ? (
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Missing keywords
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.missingKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-400"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {data.skillGaps?.length ? (
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Skill gaps
              </h4>
              <div className="flex flex-wrap gap-2">
                {data.skillGaps.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-400"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </AccordionPanel>
  );
}
