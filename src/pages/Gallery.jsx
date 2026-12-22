import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import { showcaseData } from '../core/showcase.js';
import { templates } from '../templates/registry.js';

const steps = [
  ['Pick a CV type', 'Choose the format that fits your goal.'],
  ['Fill in your details', 'The preview updates as you type.'],
  ['Save as PDF', 'Download a clean, A4-ready CV.'],
];

const types = [
  { id: 'all', label: 'All CVs', description: 'Browse every available format.' },
  { id: 'ats', label: 'ATS Resume', description: 'Clean, readable layouts for online applications.' },
  { id: 'bangladesh', label: 'Bangladeshi CV', description: 'Includes personal details and declaration fields.' },
  { id: 'academic', label: 'Academic CV', description: 'For research, teaching and academic applications.' },
];

export default function Gallery() {
  const list = useRef(null);
  const first = templates[0];
  const [viewing, setViewing] = useState(null);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const visibleTemplates = templates.filter((template) => {
    const matchesType = type === 'all' || template.category === type;
    const matchesQuery = `${template.name} ${template.id} ${template.description || ''}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1>Your CV, ready to send today</h1>
            <p>Choose the right CV format, fill in your details, and download a professional PDF. Free, with no sign-up.</p>
            <div className="actions">
              {first && <Link className="btn btn-accent" to={`/editor/${first.id}`}>Create my CV</Link>}
              <button type="button" className="btn btn-ghost" onClick={() => list.current.scrollIntoView({ behavior: 'smooth' })}>See templates</button>
            </div>
          </div>
          {first && <div className="hero-sheet"><Thumbnail template={first} data={showcaseData} /></div>}
        </div>
      </section>

      <div className="wrap">
        <ol className="steps">
          {steps.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
        </ol>

        <div className="template-heading" ref={list}>
          <div><span className="eyebrow">FIND YOUR FORMAT</span><h2 className="section-title">Choose your CV type</h2><p className="muted">Start with a format. You can edit every detail in the next step.</p></div>
          <label className="template-search"><span className="visually-hidden">Search templates</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates..." /></label>
        </div>
        <div className="cv-type-filters" role="group" aria-label="Filter CV types">
          {types.map((item) => <button key={item.id} type="button" className={type === item.id ? 'is-active' : ''} aria-pressed={type === item.id} onClick={() => setType(item.id)}>{item.label}</button>)}
        </div>
        <p className="template-count" aria-live="polite">{visibleTemplates.length} {visibleTemplates.length === 1 ? 'template' : 'templates'} available</p>
        {visibleTemplates.length ? <div className="grid">
          {visibleTemplates.map((t) => (
            <article key={t.id} className="tile">
              <button type="button" className="tile-open" aria-label={`Preview ${t.name}`} onClick={() => setViewing(t)}><Thumbnail template={t} data={demoData} /></button>
              <span className="tile-name"><strong>{t.name}</strong><span className="badge">{t.category === 'ats' ? 'ATS Resume' : t.category === 'academic' ? 'Academic CV' : 'Bangladeshi CV'}</span></span>
              <p className="tile-description">{t.description}</p>
              <div className="tile-actions">
                <button type="button" className="btn" aria-label={`View ${t.name}`} onClick={() => setViewing(t)}>View</button>
                <Link className="btn btn-primary" aria-label={`Use ${t.name}`} to={`/editor/${t.id}`}>Use template</Link>
              </div>
            </article>
          ))}
        </div> : <div className="empty template-empty"><p>No templates match your search.</p><button type="button" className="btn" onClick={() => { setQuery(''); setType('all'); }}>Clear filters</button></div>}
      </div>
      {viewing && <TemplateViewer template={viewing} onClose={() => setViewing(null)} />}
    </>
  );
}
