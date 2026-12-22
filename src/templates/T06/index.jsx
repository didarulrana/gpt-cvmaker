import './style.css';
import { t } from '../../core/i18n.js';

export const meta = {
  id: 'T06',
  name: 'Academic CV',
  tier: 'free',
  category: 'academic',
  description: 'An education-first format for lecturers, researchers, scholarships and academic roles.',
  fields: {
    basics: ['name', 'title', 'email', 'phone', 'address', 'links', 'summary'],
    education: ['degree', 'school', 'location', 'start', 'end', 'result'],
    experience: ['role', 'company', 'location', 'start', 'end', 'desc', 'bullets'],
    projects: ['name', 'desc', 'link'],
    certifications: ['name', 'issuer', 'year'],
    skills: true,
    languages: ['name', 'level'],
    references: ['name', 'role', 'email', 'phone'],
  },
};

const text = (value) => String(value || '').trim();
const join = (values) => values.map(text).filter(Boolean).join(' · ');
const filled = (item) => [item].flatMap((value) => typeof value === 'string' ? value : Object.values(value).flat()).some(text);

function Section({ title, items, render }) {
  const shown = items.filter(filled);
  if (!shown.length) return null;
  return <section className="t06-section"><h2>{title}</h2>{shown.map((item, index) => <div className="t06-item" key={index}>{render(item)}</div>)}</section>;
}

export default function T06({ data, language = 'en' }) {
  const { basics } = data;
  return <article className="t06">
    <header>
      <h1>{basics.name}</h1>
      {text(basics.title) && <h3>{basics.title}</h3>}
      <p>{join([basics.email, basics.phone, basics.address, ...(basics.links || [])])}</p>
    </header>
    <Section title={t('Academic Profile', language)} items={[basics.summary]} render={(item) => <p>{item}</p>} />
    <Section title={t('Education', language)} items={data.education} render={(item) => <>
      <div className="t06-row"><strong>{item.degree}</strong><span>{join([item.start, item.end])}</span></div>
      <div>{join([item.school, item.location])}</div><div className="t06-muted">{item.result}</div>
    </>} />
    <Section title={t('Teaching & Professional Experience', language)} items={data.experience} render={(item) => <>
      <div className="t06-row"><strong>{item.role}</strong><span>{join([item.start, item.end])}</span></div>
      <div>{join([item.company, item.location])}</div>
      {text(item.desc) && <p>{item.desc}</p>}
      <ul>{(item.bullets || []).filter(text).map((line, i) => <li key={i}>{line}</li>)}</ul>
    </>} />
    <Section title={t('Research & Projects', language)} items={data.projects} render={(item) => <><strong>{item.name}</strong><p>{item.desc}</p><span className="t06-muted">{item.link}</span></>} />
    <Section title={t('Skills & Research Tools', language)} items={data.skills} render={(item) => item} />
    <Section title={t('Training & Certifications', language)} items={data.certifications} render={(item) => <div className="t06-row"><strong>{item.name}</strong><span>{join([item.issuer, item.year])}</span></div>} />
    <Section title={t('Languages', language)} items={data.languages} render={(item) => join([item.name, item.level])} />
    <Section title={t('References', language)} items={data.references} render={(item) => <><strong>{item.name}</strong><div>{item.role}</div><div>{join([item.email, item.phone])}</div></>} />
  </article>;
}
