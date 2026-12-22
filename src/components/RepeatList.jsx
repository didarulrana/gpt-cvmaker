import DateField from './DateField.jsx';
import Field, { LinesField } from './Field.jsx';
import { t } from '../core/i18n.js';

export default function RepeatList({ title, fields, items, onChange, language = 'en' }) {
  const update = (index, key, value) =>
    onChange(items.map((item, i) => (i === index ? { ...item, [key]: value } : item)));

  const move = (index, step) => {
    const next = [...items];
    [next[index], next[index + step]] = [next[index + step], next[index]];
    onChange(next);
  };

  const add = () =>
    onChange([...items, Object.fromEntries(fields.map((f) => [f.key, f.lines ? [] : '']))]);

  return (
    <fieldset>
      <legend>{t(title, language)}</legend>
      {items.map((item, index) => (
        <div className="entry" key={index}>
          {fields.map((f) =>
            f.lines ? (
              <LinesField key={f.key} label={f.label} language={language} value={item[f.key]} onChange={(v) => update(index, f.key, v)} />
            ) : f.date ? (
              <DateField key={f.key} label={f.label} value={item[f.key]} allowPresent={f.present} language={language} onChange={(v) => update(index, f.key, v)} />
            ) : (
              <Field key={f.key} type={f.type} label={f.label} language={language} value={item[f.key]} onChange={(v) => update(index, f.key, v)} />
            ),
          )}
          <div className="actions">
            <button type="button" disabled={index === 0} onClick={() => move(index, -1)}>{t('Up', language)}</button>
            <button type="button" disabled={index === items.length - 1} onClick={() => move(index, 1)}>{t('Down', language)}</button>
            <button type="button" onClick={() => onChange(items.filter((_, i) => i !== index))}>{t('Remove', language)}</button>
          </div>
        </div>
      ))}
      <button type="button" onClick={add}>{t('+ Add', language)}</button>
    </fieldset>
  );
}
