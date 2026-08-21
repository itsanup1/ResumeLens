import { LayoutList, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { SectionCompletenessData } from '../types/analysis';
import AccordionPanel from './AccordionPanel';

interface SectionDetailProps {
  data?: SectionCompletenessData;
}

export default function SectionDetail({ data }: SectionDetailProps) {
  if (!data) return null;

  const hasSections =
    (data.presentSections?.length ?? 0) + (data.missingSections?.length ?? 0) > 0;

  return (
    <AccordionPanel
      title="Section Completeness"
      icon={<LayoutList size={16} />}
    >
      {!hasSections ? (
        <p className="text-sm text-slate-500 dark:text-slate-400">No section data available.</p>
      ) : (
        <div className="space-y-2">
          {data.presentSections?.map((s) => (
            <div
              key={s}
              className="flex items-center gap-2.5 rounded-lg border border-slate-100 bg-slate-50/50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-700/30"
            >
              <CheckCircle2 size={16} className="shrink-0 text-emerald-500 dark:text-emerald-400" />
              <span className="text-sm text-slate-700 dark:text-slate-300">{s}</span>
            </div>
          ))}
          {data.missingSections?.map((s) => (
            <div
              key={s}
              className="flex items-center gap-2.5 rounded-lg border border-amber-100 bg-amber-50/30 px-3.5 py-2.5 dark:border-amber-800/50 dark:bg-amber-900/10"
            >
              <AlertTriangle size={16} className="shrink-0 text-amber-500 dark:text-amber-400" />
              <span className="text-sm text-slate-700 dark:text-slate-300">
                {s}{' '}
                <span className="text-xs text-slate-400 dark:text-slate-500">— missing</span>
              </span>
            </div>
          ))}
        </div>
      )}
    </AccordionPanel>
  );
}
