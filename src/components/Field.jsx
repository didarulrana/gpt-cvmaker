import { t } from '../core/i18n.js';

export default function Field({ label, value = '', onChange, multiline, type = 'text', language = 'en' }) {
  return (
    <label className="field">
      <span>{t(label, language)}</span>
      {multiline ? (
        <textarea rows="4" value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

// One item per line. Blank lines are kept while typing; templates skip them.
export function LinesField({ label, value = [], onChange, language = 'en' }) {
  return (
    <Field
      label={`${label} (one per line)`} language={language}
      multiline
      value={value.join('\n')}
      onChange={(text) => onChange(text === '' ? [] : text.split('\n'))}
    />
  );
}
