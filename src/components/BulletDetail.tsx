import { useState } from 'react';
import { PenLine, Copy, Check, ArrowRight } from 'lucide-react';
import type { BulletFeedbackItem, Severity } from '../types/analysis';
import AccordionPanel from './AccordionPanel';

interface BulletDetailProps {
  items?: BulletFeedbackItem[];
}

function severityBadge(severity?: Severity) {
  switch (severity) {
    case 'high':
      return 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400';
    case 'medium':
      return 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
    default:
      return 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-400';
  }
}

function BulletCard({ item }: { item: BulletFeedbackItem }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!item.rewrite) return;
    try {
      await navigator.clipboard.writeText(item.rewrite);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may not be available
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800/50">
      {/* Section + severity */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {item.section && (
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {item.section}
          </span>
        )}
        {item.severity && (
          <span
            className={`inline-flex rounded-full border px-2 py-0.5 text-[11px] font-medium ${severityBadge(item.severity)}`}
          >
            {item.severity}
          </span>
        )}
      </div>

      {/* Original */}
      {item.original && (
        <div className="mb-3">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Original
          </p>
          <p className="rounded-lg border border-red-100 bg-red-50/30 px-3 py-2 text-sm text-slate-700 dark:border-red-900/50 dark:bg-red-900/10 dark:text-slate-300">
            {item.original}
          </p>
        </div>
      )}

      {/* Issues */}
      {item.issues?.length ? (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {item.issues.map((issue) => (
            <span
              key={issue}
              className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-400"
            >
              {issue}
            </span>
          ))}
        </div>
      ) : null}

      {/* Arrow */}
      {item.original && item.rewrite && (
        <div className="mb-3 flex items-center gap-2 text-slate-300 dark:text-slate-600">
          <ArrowRight size={14} />
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Suggested rewrite
          </span>
        </div>
      )}

      {/* Rewrite */}
      {item.rewrite && (
        <div className="relative">
          <p className="rounded-lg border border-emerald-100 bg-emerald-50/30 px-3 py-2 pr-10 text-sm font-medium text-slate-800 dark:border-emerald-900/50 dark:bg-emerald-900/10 dark:text-slate-200">
            {item.rewrite}
          </p>
          <button
            onClick={handleCopy}
            className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-300"
            title="Copy rewrite"
            aria-label="Copy suggested rewrite"
          >
            {copied ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>
      )}
    </div>
  );
}

export default function BulletDetail({ items }: BulletDetailProps) {
  if (!items?.length) return null;

  return (
    <AccordionPanel
      title="Bullet Point Feedback"
      icon={<PenLine size={16} />}
    >
      <div className="space-y-3">
        {items.map((item, i) => (
          <BulletCard key={i} item={item} />
        ))}
      </div>
    </AccordionPanel>
  );
}
