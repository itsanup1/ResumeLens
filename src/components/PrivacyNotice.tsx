import { Shield } from 'lucide-react';

export default function PrivacyNotice() {
  return (
    <div className="flex items-start gap-2 text-xs text-slate-400 dark:text-slate-500">
      <Shield size={14} className="mt-0.5 shrink-0" />
      <span>
        Your resume is analyzed for this report and is not saved by default.
      </span>
    </div>
  );
}
