import { useMemo, useState } from 'react';
import { checkProfessionalSummary } from '../core/summaryChecker.js';

export default function SummaryCheckerPage() {
  const [summary, setSummary] = useState('');
  const [role, setRole] = useState('');
  const [skills, setSkills] = useState('');
  const result = useMemo(() => checkProfessionalSummary(summary, role, skills), [summary, role, skills]);
  const tone = result.score >= 80 ? 'strong' : result.score >= 60 ? 'medium' : 'needs-work';

  return (
    <div className="wrap career-tool-page">
      <div className="career-tool-hero">
        <span className="eyebrow">CAREER TOOL</span>
        <h1>Professional Summary Checker</h1>
        <p>Check whether your CV summary is focused, readable and relevant to the role you want. Get an instant score and clear improvement suggestions.</p>
      </div>

      <div className="summary-checker-layout">
        <section className="career-source-card summary-input-card">
          <div>
            <h2>Your professional summary</h2>
            <p className="muted">Paste the summary from your CV. The review updates as you type.</p>
          </div>
          <label className="career-select-label">Target job title <span className="optional-label">Optional</span>
            <input type="text" value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. Digital Marketing Executive" />
          </label>
          <label className="career-select-label">Target skills <span className="optional-label">Optional · comma separated</span>
            <input type="text" value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="e.g. SEO, campaign management, analytics" />
          </label>
          <label className="career-select-label">Summary text
            <textarea className="summary-textarea" value={summary} onChange={(event) => setSummary(event.target.value)} rows={9} placeholder="Paste your professional summary here..." />
          </label>
          <div className="summary-input-footer">
            <span>{result.wordCount} words · {result.characterCount} characters</span>
            <button className="btn" type="button" onClick={() => { setSummary(''); setRole(''); setSkills(''); }}>Clear</button>
          </div>
        </section>

        <section className="career-source-card summary-results-card" aria-live="polite">
          <div className="summary-score-head">
            <div><span className="eyebrow">SUMMARY QUALITY</span><h2>Review results</h2></div>
            <div className={`ats-score ${tone}`}><strong>{result.score}</strong><span>/100</span></div>
          </div>
          <div className="ats-meter" role="progressbar" aria-label="Summary quality score" aria-valuemin="0" aria-valuemax="100" aria-valuenow={result.score}><span style={{ width: `${result.score}%` }} /></div>
          <p className="summary-score-caption">{summary.trim() ? 'Rule-based writing review — use the feedback to refine your summary.' : 'Add your summary to see a live review.'}</p>
          <div className="summary-stats">
            <div><strong>{result.wordCount}</strong><span>Words</span></div>
            <div><strong>{result.sentenceCount}</strong><span>Sentences</span></div>
            <div><strong>{result.characterCount}</strong><span>Characters</span></div>
          </div>
          <h3 className="summary-subhead">Quality checklist</h3>
          <ul className="ats-check-list summary-check-list">
            {result.checks.map((item) => <li key={item.label} className={item.points >= item.max * .7 ? 'is-complete' : ''}>
              <span aria-hidden="true">{item.points >= item.max * .7 ? '✓' : '○'}</span>
              <span><strong>{item.label}</strong><small>{item.detail}</small></span>
              <strong>{item.points}/{item.max}</strong>
            </li>)}
          </ul>
          {result.suggestions.length > 0 && <div className="ats-suggestions"><strong>What to improve</strong><ul>{result.suggestions.map((item) => <li key={item}>{item}</li>)}</ul></div>}
          <p className="ats-disclaimer">This is an automated writing checklist, not an assessment of your actual qualifications. Review all suggestions and keep your summary truthful.</p>
        </section>
      </div>
    </div>
  );
}
