import { ScanLine, Target, PenLine } from 'lucide-react';
import FileDropZone from './FileDropZone';
import JobDescriptionInput from './JobDescriptionInput';
import PrivacyNotice from './PrivacyNotice';

interface UploadViewProps {
  file: File | null;
  jobDescription: string;
  jobUrl: string;
  onFileSelect: (file: File | null) => void;
  onJobDescriptionChange: (value: string) => void;
  onJobUrlChange: (value: string) => void;
  onAnalyze: () => void;
}

const benefits = [
  {
    icon: ScanLine,
    title: 'ATS compatibility',
    description: 'Format and structure checks',
  },
  {
    icon: Target,
    title: 'Keyword gaps',
    description: 'Match against the job description',
  },
  {
    icon: PenLine,
    title: 'Stronger bullets',
    description: 'Clearer, measurable rewrites',
  },
];

export default function UploadView({
  file,
  jobDescription,
  jobUrl,
  onFileSelect,
  onJobDescriptionChange,
  onJobUrlChange,
  onAnalyze,
}: UploadViewProps) {
  const canAnalyze = file !== null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Know exactly what's holding your resume back.
        </h1>
        <p className="mx-auto max-w-lg text-base text-slate-500 sm:text-lg dark:text-slate-400">
          Upload your resume for an ATS and recruiter-level analysis in under 30
          seconds.
        </p>
      </div>

      {/* Main card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
        <div className="space-y-6">
          {/* File upload */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Upload your resume
            </label>
            <FileDropZone file={file} onFileSelect={onFileSelect} />
          </div>

          {/* Divider */}
          <div className="border-t border-slate-100 dark:border-slate-700" />

          {/* Job description */}
          <JobDescriptionInput
            value={jobDescription}
            onChange={onJobDescriptionChange}
            jobUrl={jobUrl}
            onJobUrlChange={onJobUrlChange}
          />

          {/* CTA */}
          <button
            onClick={onAnalyze}
            disabled={!canAnalyze}
            className="w-full rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-slate-900 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 dark:active:bg-slate-200 dark:disabled:hover:bg-white"
          >
            Analyze Resume
          </button>

          {/* Privacy */}
          <PrivacyNotice />
        </div>
      </div>

      {/* Benefits row */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {benefits.map((b) => (
          <div
            key={b.title}
            className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400">
              <b.icon size={18} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{b.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{b.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* What you'll get label */}
      <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
        What you'll get with your analysis
      </p>
    </div>
  );
}
