import { useState } from 'react';
import { Link2 } from 'lucide-react';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  jobUrl: string;
  onJobUrlChange: (value: string) => void;
}

const MAX_CHARS = 5000;

export default function JobDescriptionInput({
  value,
  onChange,
  jobUrl,
  onJobUrlChange,
}: JobDescriptionInputProps) {
  const [showUrl, setShowUrl] = useState(false);

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor="job-description"
          className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Target job description{' '}
          <span className="font-normal text-slate-400 dark:text-slate-500">(optional)</span>
        </label>
        <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          Paste a job description to unlock keyword-match and skill-gap insights.
        </p>
        <div className="relative">
          <textarea
            id="job-description"
            value={value}
            onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
            rows={4}
            placeholder="Paste the job description here…"
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 shadow-sm transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-700/50 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-900/30"
          />
          <span className="absolute bottom-2 right-3 text-xs text-slate-400 dark:text-slate-500">
            {value.length.toLocaleString()}/{MAX_CHARS.toLocaleString()}
          </span>
        </div>
      </div>

      {/* URL toggle */}
      <div>
        <button
          type="button"
          onClick={() => setShowUrl(!showUrl)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
        >
          <Link2 size={13} />
          {showUrl ? 'Hide job URL' : 'Or add a job URL'}
        </button>

        {showUrl && (
          <div className="mt-2">
            <input
              type="url"
              value={jobUrl}
              onChange={(e) => onJobUrlChange(e.target.value)}
              placeholder="https://example.com/job/12345"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 shadow-sm transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-700/50 dark:text-slate-200 dark:placeholder-slate-500 dark:focus:border-blue-500 dark:focus:ring-blue-900/30"
            />
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              The URL is passed to the analysis service. It is not fetched by this app.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
