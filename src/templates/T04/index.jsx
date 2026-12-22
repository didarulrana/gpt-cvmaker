import './style.css';
import { t } from '../../core/i18n.js';

export const meta = {
  id: 'T04',
  name: 'ATS Clean',
  tier: 'free',
  category: 'ats',
  description: 'A simple, single-column layout designed for clear reading and online applications.',
  fields: {
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'summary'],
    experience: ['role', 'company', 'location', 'start', 'end', 'bullets'],
    education: ['degree', 'school', 'location', 'start', 'end', 'result'],
    skills: true,
    projects: ['name', 'desc', 'link'],
    certifications: ['name', 'issuer', 'year'],
    languages: ['name', 'level'],
  },
};

const text = (value) => String(value || '').trim();
const join = (parts, separator = ' · ') => parts.map(text).filter(Boolean).join(separator);
const filled = (item) => [item].flatMap((value) => typeof value === 'string' ? value : Object.values(value).flat()).some(text);

function Section({ title, items, render, list = false }) {
  const shown = items.filter(filled);
  if (!shown.length) return null;
  const Tag = list ? 'ul' : 'div';
  const Item = list ? 'li' : 'div';
  return <section className="t04-section"><h2>{title}</h2><Tag>{shown.map((item, index) => <Item className="t04-item" key={index}>{render(item)}</Item>)}</Tag></section>;
}

export default function T04({ data, language = 'en' }) {
  const { basics } = data;
  return <article className="t04">
    <header>
      <h1>{basics.name}</h1>
      {text(basics.title) && <p className="t04-title">{basics.title}</p>}
      <p className="t04-contact">{join([basics.email, basics.phone, basics.address, ...(basics.links || [])], ' | ')}</p>
    </header>
    <Section title={t('Professional Summary', language)} items={[basics.summary]} render={(value) => <p>{value}</p>} />
    <Section title={t('Work Experience', language)} items={data.experience} render={(item) => <>
      <div className="t04-row"><strong>{item.role}</strong><span>{join([item.start, item.end], ' – ')}</span></div>
      <div className="t04-muted">{join([item.company, item.location])}</div>
      <ul>{(item.bullets || []).filter(text).map((line, index) => <li key={index}>{line}</li>)}</ul>
    </>} />
    <Section title={t('Education', language)} items={data.education} render={(item) => <>
      <div className="t04-row"><strong>{item.degree}</strong><span>{join([item.start, item.end], ' – ')}</span></div>
      <div>{join([item.school, item.location])}</div><div className="t04-muted">{item.result}</div>
    </>} />
    <Section title={t('Skills', language)} items={data.skills} list render={(item) => item} />
    <Section title={t('Projects', language)} items={data.projects} render={(item) => <><strong>{item.name}</strong><p>{item.desc}</p><span className="t04-muted">{item.link}</span></>} />
    <Section title={t('Certifications', language)} items={data.certifications} render={(item) => <div className="t04-row"><strong>{item.name}</strong><span>{join([item.issuer, item.year])}</span></div>} />
    <Section title={t('Languages', language)} items={data.languages} list render={(item) => join([item.name, item.level], ' — ')} />
  </article>;
}
