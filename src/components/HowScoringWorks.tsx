import { HelpCircle } from 'lucide-react';
import AccordionPanel from './AccordionPanel';

export default function HowScoringWorks() {
  const items = [
    {
      title: 'ATS Formatting',
      description:
        'Evaluates structure and parser friendliness — things like single-column layout, standard section headings, and clean formatting that ATS systems can read reliably.',
    },
    {
      title: 'Keyword Match',
      description:
        'Measures alignment with the supplied job description. Identifies matched terms, missing keywords, and skill gaps. Requires a job description to analyze.',
    },
    {
      title: 'Bullet Quality',
      description:
        'Assesses clarity, use of strong action verbs, and presence of measurable outcomes in your experience bullet points.',
    },
    {
      title: 'Section Completeness',
      description:
        'Checks for expected resume sections like Summary, Experience, Education, Skills, and Certifications.',
    },
  ];

  return (
    <AccordionPanel
      title="How scoring works"
      icon={<HelpCircle size={16} />}
    >
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.title}>
            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {item.title}
            </h4>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
    </AccordionPanel>
  );
}
