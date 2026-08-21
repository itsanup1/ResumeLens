// ── Webhook response types ──────────────────────────────────────────

export type ImpactLevel = 'High' | 'Medium' | 'Low';
export type Severity = 'high' | 'medium' | 'low';
export type ATSStatus = 'Good' | 'Needs Improvement' | 'Poor';

export interface TopFix {
  priority?: number;
  title: string;
  description?: string;
  impact?: ImpactLevel;
}

export interface ATSIssue {
  severity?: Severity;
  title: string;
  description?: string;
}

export interface ATSFormatting {
  status?: ATSStatus;
  issues?: ATSIssue[];
}

export interface KeywordMatchData {
  matchedKeywords?: string[];
  missingKeywords?: string[];
  skillGaps?: string[];
}

export interface SectionCompletenessData {
  presentSections?: string[];
  missingSections?: string[];
}

export interface BulletFeedbackItem {
  section?: string;
  original?: string;
  issues?: string[];
  rewrite?: string;
  severity?: Severity;
}

export interface CategoryScores {
  atsFormatting?: number;
  keywordMatch?: number;
  bulletQuality?: number;
  sectionCompleteness?: number;
}

export interface AnalysisResult {
  overallScore?: number;
  verdict?: string;
  summary?: string;
  categoryScores?: CategoryScores;
  topFixes?: TopFix[];
  atsFormatting?: ATSFormatting;
  keywordMatch?: KeywordMatchData;
  sectionCompleteness?: SectionCompletenessData;
  bulletFeedback?: BulletFeedbackItem[];
  generatedAt?: string;
}

// ── App state types ─────────────────────────────────────────────────

export type AppState = 'idle' | 'loading' | 'success' | 'error';

export interface AnalysisError {
  title: string;
  message: string;
}
