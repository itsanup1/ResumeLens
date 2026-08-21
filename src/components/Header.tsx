import { ScanSearch, Plus, Clipboard, Printer, Sun, Moon } from 'lucide-react';
import type { AppState, AnalysisResult } from '../types/analysis';
import { copyReportToClipboard, exportPDF } from '../utils/export';
import { useState } from 'react';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  appState: AppState;
  result: AnalysisResult | null;
  onReset: () => void;
}

export default function Header({ appState, result, onReset }: HeaderProps) {
  const [copied, setCopied] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleCopy = async () => {
    if (!result) return;
    try {
      await copyReportToClipboard(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may fail in some contexts
    }
  };

  const showActions = appState === 'success' && result;

  return (
    <header className="print-header sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 dark:bg-white">
            <ScanSearch className="h-4.5 w-4.5 text-white dark:text-slate-900" size={18} />
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
            ResumeLens
          </span>
        </div>

        {/* Actions */}
        <div className="no-print flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-200"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {showActions && (
            <>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 active:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:active:bg-slate-600"
                title="Copy report to clipboard"
              >
                <Clipboard size={14} />
                <span className="hidden sm:inline">
                  {copied ? 'Copied!' : 'Copy report'}
                </span>
              </button>
              <button
                onClick={exportPDF}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 active:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:active:bg-slate-600"
                title="Export as PDF"
              >
                <Printer size={14} />
                <span className="hidden sm:inline">Export PDF</span>
              </button>
              <button
                onClick={onReset}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 active:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:active:bg-slate-200"
              >
                <Plus size={14} />
                <span className="hidden sm:inline">New analysis</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
