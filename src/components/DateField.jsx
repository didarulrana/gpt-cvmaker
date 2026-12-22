import { t } from '../core/i18n.js';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

// Calendar input. With allowPresent, the value can also be "Present".
export default function DateField({ label, value = '', onChange, allowPresent, language = 'en' }) {
  const present = allowPresent && value === 'Present';
  const picked = ISO.test(value);

  return (
    <div className="field">
      <label>
        <span>{t(label, language)}</span>
        <input type="date" value={picked ? value : ''} disabled={present} onChange={(e) => onChange(e.target.value)} />
      </label>
      {value && !picked && !present && <small>{t('Now shows a saved date. Pick a date to replace it.', language)}</small>}
      {allowPresent && (
        <label className="check">
          <input type="checkbox" checked={present} onChange={(e) => onChange(e.target.checked ? 'Present' : '')} />
          {t('Current / Present', language)}
        </label>
      )}
    </div>
  );
}
