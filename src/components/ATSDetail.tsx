import { ScanLine, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import type { ATSFormatting } from '../types/analysis';
import AccordionPanel from './AccordionPanel';

interface ATSDetailProps {
  data?: ATSFormatting;
}

function severityConfig(severity?: string) {
  switch (severity) {
    case 'high':
      return {
        icon: AlertCircle,
        badge: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800',
        label: 'High',
        iconColor: 'text-red-500 dark:text-red-400',
      };
    case 'medium':
      return {
        icon: AlertTriangle,
        badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-800',
        label: 'Medium',
        iconColor: 'text-amber-500 dark:text-amber-400',
      };
    default:
      return {
        icon: Info,
        badge: 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:border-slate-600',
        label: 'Low',
        iconColor: 'text-slate-400 dark:text-slate-500',
      };
  }
}

function statusColor(status?: string) {
  switch (status) {
    case 'Good':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800';
    case 'Needs Improvement':
      return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800';
    case 'Poor':
      return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800';
    default:
      return 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:border-slate-600';
  }
}

export default function ATSDetail({ data }: ATSDetailProps) {
  if (!data) return null;

  return (
    <AccordionPanel
      title="ATS Formatting"
      icon={<ScanLine size={16} />}
    >
      {data.status && (
        <div className="mb-4">
          <span
            className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${statusColor(data.status)}`}
          >
            {data.status}
          </span>
        </div>
      )}

      {data.issues?.length ? (
        <div className="space-y-3">
          {data.issues.map((issue, i) => {
            const sev = severityConfig(issue.severity);
            const SevIcon = sev.icon;

            return (
              <div
                key={i}
                className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3.5 dark:border-slate-700 dark:bg-slate-700/30"
              >
                <SevIcon
                  size={16}
                  className={`mt-0.5 shrink-0 ${sev.iconColor}`}
                />
                <div>
                  <div className="mb-0.5 flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                      {issue.title}
                    </span>
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${sev.badge}`}
                    >
                      {sev.label}
                    </span>
                  </div>
                  {issue.description && (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {issue.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">No formatting issues found.</p>
      )}
    </AccordionPanel>
  );
}
