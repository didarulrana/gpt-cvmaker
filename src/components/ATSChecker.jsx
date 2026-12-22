import { calculateATSScore } from '../core/ats.js';
import { t } from '../core/i18n.js';

export default function ATSChecker({ data, language = 'en' }) {
  const result = calculateATSScore(data);
  const tone = result.score >= 80 ? 'strong' : result.score >= 55 ? 'medium' : 'needs-work';
  const suggestions = result.checks.filter((item) => !item.done).map((item) => item.suggestion).filter(Boolean);

  return (
    <section className="ats-checker" aria-labelledby="ats-checker-title">
      <div className="ats-checker-head">
        <div>
          <span className="ats-eyebrow">{t('CAREER TOOL', language)}</span>
          <h2 id="ats-checker-title">{t('ATS readiness check', language)}</h2>
          <p>{t('A quick review of the information in your current CV.', language)}</p>
        </div>
        <div className={`ats-score ${tone}`} aria-label={`ATS readiness score: ${result.score} out of 100`}>
          <strong>{result.score}</strong><span>/ 100</span>
        </div>
      </div>
      <div className="ats-meter" role="progressbar" aria-label="ATS readiness score" aria-valuemin={0} aria-valuemax={100} aria-valuenow={result.score}>
        <span style={{ width: `${result.score}%` }} />
      </div>
      <div className="ats-check-summary">{result.completed} {t('of', language)} {result.total} {t('checks met', language)}</div>
      <ul className="ats-check-list">
        {result.checks.map((item) => (
          <li key={item.label} className={item.done ? 'is-complete' : ''}>
            <span aria-hidden="true">{item.done ? '✓' : '○'}</span>
            <span>{t(item.label, language)}</span>
            <strong>{item.points}/{item.max}</strong>
          </li>
        ))}
      </ul>
      {suggestions.length > 0 && (
        <div className="ats-suggestions">
          <strong>{t('Recommended improvements', language)}</strong>
          <ul>{suggestions.slice(0, 4).map((item) => <li key={item}>{t(item, language)}</li>)}</ul>
        </div>
      )}
      <p className="ats-disclaimer">{t('This is a general checklist, not a guarantee of passing any employer’s ATS. Tailor your CV to each job description.', language)}</p>
    </section>
  );
}
