/**
 * Development-only demo fixture.
 * Used when VITE_DEMO_MODE=true to test the results UI without a live webhook.
 */
import type { AnalysisResult } from '../types/analysis';

export const DEMO_RESULT: AnalysisResult = {
  overallScore: 78,
  verdict: 'Strong foundation, with a few high-impact improvements.',
  summary:
    'Your resume is readable and relevant, but keyword alignment and achievement metrics can be stronger.',
  categoryScores: {
    atsFormatting: 88,
    keywordMatch: 67,
    bulletQuality: 74,
    sectionCompleteness: 82,
  },
  topFixes: [
    {
      priority: 1,
      title: 'Add missing role-specific keywords',
      description:
        'Include terms such as roadmap prioritization and stakeholder management where accurate.',
      impact: 'High',
    },
    {
      priority: 2,
      title: 'Quantify bullet points with metrics',
      description:
        'Add measurable outcomes (%, $, time saved) to at least 60% of your bullet points.',
      impact: 'High',
    },
    {
      priority: 3,
      title: 'Add a Certifications section',
      description:
        'If you hold relevant certifications, adding this section improves completeness.',
      impact: 'Medium',
    },
  ],
  atsFormatting: {
    status: 'Good',
    issues: [
      {
        severity: 'medium',
        title: 'Avoid multi-column layouts',
        description:
          'Some ATS systems may parse multi-column content in the wrong order.',
      },
      {
        severity: 'low',
        title: 'Consider removing header/footer content',
        description:
          'Text in headers and footers may be ignored by some parsers.',
      },
    ],
  },
  keywordMatch: {
    matchedKeywords: ['Product strategy', 'Agile', 'SQL', 'Cross-functional leadership'],
    missingKeywords: [
      'Roadmap prioritization',
      'A/B testing',
      'Stakeholder management',
    ],
    skillGaps: ['Experiment design'],
  },
  sectionCompleteness: {
    presentSections: ['Summary', 'Experience', 'Education', 'Skills'],
    missingSections: ['Certifications'],
  },
  bulletFeedback: [
    {
      section: 'Experience',
      original: 'Responsible for managing the product roadmap.',
      issues: ['Vague ownership', 'No measurable outcome'],
      rewrite:
        'Owned a 12-month product roadmap that improved activation by 18% and aligned five cross-functional teams.',
      severity: 'medium',
    },
    {
      section: 'Experience',
      original: 'Worked with engineering to build features.',
      issues: ['Passive voice', 'No impact described'],
      rewrite:
        'Partnered with a 10-person engineering team to ship 4 features in Q3, reducing churn by 12%.',
      severity: 'medium',
    },
  ],
  generatedAt: new Date().toISOString(),
};
