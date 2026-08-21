import type { AnalysisResult } from '../types/analysis';
import ScoreGauge from './ScoreGauge';
import CategoryBars from './CategoryBars';
import TopFixes from './TopFixes';
import ATSDetail from './ATSDetail';
import KeywordDetail from './KeywordDetail';
import SectionDetail from './SectionDetail';
import BulletDetail from './BulletDetail';
import HowScoringWorks from './HowScoringWorks';

interface ResultsViewProps {
  result: AnalysisResult;
  hadJobDescription: boolean;
}

export default function ResultsView({
  result,
  hadJobDescription,
}: ResultsViewProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Overall score */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-slate-800">
        <ScoreGauge
          score={result.overallScore ?? 0}
          verdict={result.verdict}
          summary={result.summary}
        />
      </div>

      {/* Category breakdown + Top fixes */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <CategoryBars
          scores={result.categoryScores}
          hadJobDescription={hadJobDescription}
        />
        <TopFixes fixes={result.topFixes} />
      </div>

      {/* Detail accordions */}
      <div className="space-y-4">
        <ATSDetail data={result.atsFormatting} />
        <KeywordDetail
          data={result.keywordMatch}
          hadJobDescription={hadJobDescription}
        />
        <SectionDetail data={result.sectionCompleteness} />
        <BulletDetail items={result.bulletFeedback} />
        <HowScoringWorks />
      </div>

      {/* Generated at */}
      {result.generatedAt && (
        <p className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          Report generated{' '}
          {new Date(result.generatedAt).toLocaleString()}
        </p>
      )}
    </div>
  );
}
