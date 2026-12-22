import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CVForm from '../components/CVForm.jsx';
import Preview from '../components/Preview.jsx';
import { downloadCV } from '../components/download.js';
import { createCV, normalizeData } from '../core/schema.js';
import { exportPDF } from '../services/export.js';
import { getCV, saveCV } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';

const DEFAULT_LAYOUT = { fontSize: 10.5, lineHeight: 1.3, margin: 9 };

export default function Editor() {
  const { templateId, cvId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const template = getTemplate(templateId);
  const [cv, setCV] = useState(() => (cvId ? null : createCV(templateId)));
  const [status, setStatus] = useState(state?.saved ? 'Saved' : '');
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState('form');
  const [layout, setLayout] = useState(DEFAULT_LAYOUT);
  const [language, setLanguage] = useState('en');
  const checks = [
    ['Name', Boolean(cv?.data.basics.name?.trim())],
    ['Contact', Boolean(cv?.data.basics.email?.trim() || cv?.data.basics.phone?.trim())],
    ['Summary', Boolean(cv?.data.basics.summary?.trim())],
    ['Experience', cv?.data.experience.some((item) => item.role?.trim() || item.company?.trim())],
    ['Education', cv?.data.education.some((item) => item.degree?.trim() || item.school?.trim())],
    ['Skills', cv?.data.skills.some((item) => item.trim())],
  ];
  const completed = checks.filter(([, done]) => done).length;
  const progress = Math.round((completed / checks.length) * 100);

  useEffect(() => {
    if (!cvId) return;
    getCV(cvId).then((found) => {
      if (found) {
        setCV({ ...found, data: normalizeData(found.data) });
        setLayout({ ...DEFAULT_LAYOUT, ...(found.layoutSettings || {}) });
        setLanguage(found.language || 'en');
      } else setStatus('CV not found');
    });
  }, [cvId]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => {
    const shortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
        event.preventDefault();
        if (cv) save();
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [cv, templateId, cvId, layout]);

  if (!template) return <p className="wrap">Template not found.</p>;
  if (!cv) return <p className="wrap">{status || 'Loading...'}</p>;

  function change(data) {
    setCV({ ...cv, data });
    setDirty(true);
    setStatus('Unsaved changes');
  }

  function changeLayout(key, value) {
    const next = { ...layout, [key]: Number(value) };
    setLayout(next);
    setCV((current) => ({ ...current, layoutSettings: next }));
    setDirty(true);
    setStatus('Layout changed — save to keep it');
  }

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage);
    setCV((current) => ({ ...current, language: nextLanguage }));
    setDirty(true);
    setStatus('Language changed — save to keep it');
  }

  async function save() {
    try {
      const saved = await saveCV({ ...cv, templateId, layoutSettings: layout, language });
      setCV(saved);
      setDirty(false);
      setStatus('Saved');
      if (!cvId) navigate(`/editor/${templateId}/${saved.id}`, { replace: true, state: { saved: true } });
    } catch {
      setStatus('Save failed: browser storage is full or blocked');
    }
  }

  return (
    <div className={"wrap wrap-wide " + (language === "bn" ? "locale-bn" : "")} lang={language}>
      <div className="actions toolbar">
        <strong className="toolbar-name">{template.name}</strong>
        <span role="status">{status}</span>
        <label className="language-control">CV language<select value={language} onChange={(event) => changeLanguage(event.target.value)}><option value="en">English</option><option value="bn">বাংলা</option></select></label>
        <button type="button" className="btn" onClick={() => downloadCV({ ...cv, layoutSettings: layout, language })}>Export JSON</button>
        <button type="button" className="btn" onClick={save}>Save CV</button>
        <button type="button" className="btn btn-primary" onClick={() => exportPDF(`CV ${cv.data.basics.name}`.trim())}>Save PDF</button>
      </div>
      <section className="cv-progress" aria-label="CV completion">
        <div className="cv-progress-head"><strong>CV completeness</strong><span>{completed} of {checks.length} essentials</span></div>
        <div className="cv-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="CV completeness"><span style={{ width: `${progress}%` }} /></div>
        <div className="cv-progress-checks">{checks.map(([label, done]) => <span key={label} className={done ? 'is-done' : ''}>{done ? '✓' : '○'} {label}</span>)}</div>
      </section>
      <section className="layout-controls" aria-label="Page layout settings">
        <strong>Page layout</strong>
        <label>Font size
          <select value={layout.fontSize} onChange={(event) => changeLayout('fontSize', event.target.value)}>
            {[9, 9.5, 10, 10.5, 11, 11.5, 12].map((value) => <option key={value} value={value}>{value} pt</option>)}
          </select>
        </label>
        <label>Line spacing
          <select value={layout.lineHeight} onChange={(event) => changeLayout('lineHeight', event.target.value)}>
            {[1.15, 1.25, 1.3, 1.4, 1.5].map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        </label>
        <label>Page margin
          <select value={layout.margin} onChange={(event) => changeLayout('margin', event.target.value)}>
            {[5, 7, 9, 12, 15].map((value) => <option key={value} value={value}>{value} mm</option>)}
          </select>
        </label>
      </section>
      <div className="tabs">
        {['form', 'preview'].map((name) => <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>{name === 'form' ? 'Form' : 'Preview'}</button>)}
      </div>
      <div className={`editor show-${tab}`}>
        <CVForm data={cv.data} fields={template.fields} onChange={change} language={language} />
        <Preview template={template} data={cv.data} editing settings={layout} language={language} />
      </div>
    </div>
  );
}
