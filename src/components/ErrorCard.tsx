import { AlertTriangle, RotateCcw, FileUp } from 'lucide-react';
import type { AnalysisError } from '../types/analysis';

interface ErrorCardProps {
  error: AnalysisError;
  onRetry: () => void;
  onChooseAnother: () => void;
}

export default function ErrorCard({
  error,
  onRetry,
  onChooseAnother,
}: ErrorCardProps) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6 sm:py-24">
      <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm sm:p-8 dark:border-red-800 dark:bg-slate-800">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-900/30 dark:text-red-400">
          <AlertTriangle size={24} />
        </div>

        <h2 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">
          {error.title}
        </h2>
        <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">{error.message}</p>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
          >
            <RotateCcw size={14} />
            Try again
          </button>
          <button
            onClick={onChooseAnother}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
          >
            <FileUp size={14} />
            Choose another file
          </button>
        </div>
      </div>
    </div>
  );
}
