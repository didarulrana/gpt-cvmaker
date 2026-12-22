import { useMemo, useState } from 'react';
import { matchJobDescription } from '../core/jobMatcher.js';
import { t } from '../core/i18n.js';

export default function JobMatcher({ data, language = 'en' }) {
  const [description, setDescription] = useState('');
  const result = useMemo(() => matchJobDescription(data, description), [data, description]);
  const ready = description.trim().length >= 30 && result.total > 0;
  const tone = result.score >= 70 ? 'strong' : result.score >= 40 ? 'medium' : 'needs-work';

  return (
    <section className="job-matcher" aria-labelledby="job-matcher-title">
      <div className="job-matcher-heading">
        <div>
          <span className="ats-eyebrow">{t('CAREER TOOL', language)}</span>
          <h2 id="job-matcher-title">{t('Job description matcher', language)}</h2>
          <p>{t('Compare your CV with a job post to find relevant keywords.', language)}</p>
        </div>
        {ready && <div className={`ats-score ${tone}`} aria-label={`Keyword match: ${result.score} percent`}><strong>{result.score}%</strong></div>}
      </div>
      <label className="job-description-label" htmlFor="job-description">{t('Paste the job description', language)}</label>
      <textarea id="job-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder={t('Paste the job responsibilities and requirements here…', language)} rows={6} />
      {!ready ? <p className="job-matcher-hint">{t('Paste at least a few sentences (30 characters or more) to start matching.', language)}</p> : <>
        <div className="ats-meter" role="progressbar" aria-label="Job keyword match" aria-valuemin={0} aria-valuemax={100} aria-valuenow={result.score}><span style={{ width: `${result.score}%` }} /></div>
        <p className="job-match-count">{result.matched.length} {t('matched out of', language)} {result.total} {t('important keywords', language)}</p>
        <div className="job-keyword-columns">
          <div><h3>{t('Found in your CV', language)}</h3><div className="job-keywords">{result.matched.length ? result.matched.map((word) => <span className="job-keyword found" key={word}>{word}</span>) : <span className="job-keyword-empty">{t('No exact keyword matches yet.', language)}</span>}</div></div>
          <div><h3>{t('Consider adding', language)}</h3><div className="job-keywords">{result.missing.length ? result.missing.map((word) => <span className="job-keyword missing" key={word}>{word}</span>) : <span className="job-keyword-empty">{t('Great — all detected keywords appear in your CV.', language)}</span>}</div></div>
        </div>
        <p className="job-matcher-disclaimer">{t('Keyword overlap is a simple local estimate, not an employer ATS score. Only add skills or experience that genuinely reflect your background.', language)}</p>
      </>}
    </section>
  );
}
