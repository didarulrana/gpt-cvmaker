import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TemplateViewer from '../components/TemplateViewer.jsx';
import Thumbnail from '../components/Thumbnail.jsx';
import { demoData } from '../core/demo.js';
import { templates } from '../templates/registry.js';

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
      <div className="wrap">
        <div className="template-heading" ref={list}>
          <div><span className="eyebrow">FIND YOUR FORMAT</span><h1 className="section-title">CV Templates</h1><p className="muted">Start with a format. You can edit every detail in the next step.</p></div>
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
