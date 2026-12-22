import './style.css';
import { t } from '../../core/i18n.js';

export const meta = {
  id: 'T05',
  name: 'Bangladesh Standard',
  tier: 'free',
  category: 'bangladesh',
  description: 'A traditional local CV format with personal information, references and declaration.',
  fields: {
    basics: ['name', 'title', 'email', 'phone', 'address', 'photo', 'summary', 'declaration'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    education: ['degree', 'school', 'location', 'start', 'end', 'result'],
    skills: true,
    personal: true,
    languages: ['name', 'level'],
    references: ['name', 'role', 'email', 'phone'],
    certifications: ['name', 'issuer', 'year'],
  },
};

const text = (value) => String(value || '').trim();
const filled = (item) => [item].flatMap((value) => typeof value === 'string' ? value : Object.values(value).flat()).some(text);
const join = (parts) => parts.map(text).filter(Boolean).join(' | ');

function Section({ title, items, render, className = '' }) {
  const shown = items.filter(filled);
  if (!shown.length) return null;
  return <section className={`t05-section ${className}`}><h2>{title}</h2>{shown.map((item, index) => <div className="t05-item" key={index}>{render(item)}</div>)}</section>;
}

export default function T05({ data, language = 'en' }) {
  const { basics } = data;
  return <article className="t05">
    <header className="t05-header">
      {basics.photo && <img src={basics.photo} alt="" />}
      <div><h1>{basics.name}</h1>{text(basics.title) && <h3>{basics.title}</h3>}
        <p>{join([basics.phone, basics.email, basics.address])}</p>
      </div>
    </header>
    <Section title={t('Career Objective / Summary', language)} items={[basics.summary]} render={(item) => <p>{item}</p>} />
    <Section title={t('Employment History', language)} items={data.experience} render={(item) => <>
      <div className="t05-row"><strong>{item.role}</strong><span>{join([item.start, item.end])}</span></div>
      <strong>{item.company}</strong>{text(item.location) && <span> · {item.location}</span>}
      {text(item.desc) && <p>{item.desc}</p>}<ul>{(item.bullets || []).filter(text).map((line, i) => <li key={i}>{line}</li>)}</ul>
    </>} />
    <Section title={t('Academic Qualification', language)} items={data.education} render={(item) => <>
      <div className="t05-row"><strong>{item.degree}</strong><span>{join([item.start, item.end])}</span></div>
      <div>{join([item.school, item.location, item.result])}</div>
    </>} />
    <Section title={t('Skills', language)} items={data.skills} render={(item) => <span>{item}</span>} />
    <Section title={t('Personal Information', language)} items={data.personal} render={(item) => <div className="t05-row"><strong>{t(item.label, language)}</strong><span>{item.value}</span></div>} />
    <Section title={t('Languages', language)} items={data.languages} render={(item) => join([item.name, item.level])} />
    <Section title={t('Training & Certifications', language)} items={data.certifications} render={(item) => <div className="t05-row"><strong>{item.name}</strong><span>{join([item.issuer, item.year])}</span></div>} />
    <Section title={t('References', language)} items={data.references} render={(item) => <><strong>{item.name}</strong><div>{item.role}</div><div>{join([item.email, item.phone])}</div></>} />
    <Section title={t('Declaration', language)} items={[basics.declaration]} render={(item) => <><p>{item}</p><div className="t05-sign"><span>{t('Date:', language)} __________________</span><span>{t('Signature:', language)} __________________</span></div></>} />
  </article>;
}
