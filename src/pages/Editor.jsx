import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CVForm from '../components/CVForm.jsx';
import Preview from '../components/Preview.jsx';
import { downloadCV } from '../components/download.js';
import { createCV, normalizeData } from '../core/schema.js';
import { exportPDF } from '../services/export.js';
import { getCV, saveCV } from '../services/storage.js';
import { getTemplate } from '../templates/registry.js';

export default function Editor() {
  const { templateId, cvId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const template = getTemplate(templateId);
  const [cv, setCV] = useState(() => (cvId ? null : createCV(templateId)));
  const [status, setStatus] = useState(state?.saved ? 'Saved' : '');
  const [dirty, setDirty] = useState(false);
  const [tab, setTab] = useState('form');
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
    getCV(cvId).then((found) =>
      found ? setCV({ ...found, data: normalizeData(found.data) }) : setStatus('CV not found'),
    );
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
  }, [cv, templateId, cvId]);

  if (!template) return <p className="wrap">Template not found.</p>;
  if (!cv) return <p className="wrap">{status || 'Loading...'}</p>;

  function change(data) {
    setCV({ ...cv, data });
    setDirty(true);
    setStatus('Unsaved changes');
  }

  async function save() {
    try {
      const saved = await saveCV({ ...cv, templateId });
      setCV(saved);
      setDirty(false);
      setStatus('Saved');
      if (!cvId) navigate(`/editor/${templateId}/${saved.id}`, { replace: true, state: { saved: true } });
    } catch {
      setStatus('Save failed: browser storage is full or blocked');
    }
  }

  return (
    <div className="wrap wrap-wide">
      <div className="actions toolbar">
        <strong className="toolbar-name">{template.name}</strong>
        <span role="status">{status}</span>
        <button type="button" className="btn" onClick={() => downloadCV(cv)}>Export JSON</button>
        <button type="button" className="btn" onClick={save}>Save CV</button>
        <button type="button" className="btn btn-primary" onClick={() => exportPDF(`CV ${cv.data.basics.name}`.trim())}>Save PDF</button>
      </div>
      <section className="cv-progress" aria-label="CV completion">
        <div className="cv-progress-head"><strong>CV completeness</strong><span>{completed} of {checks.length} essentials</span></div>
        <div className="cv-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="CV completeness"><span style={{ width: `${progress}%` }} /></div>
        <div className="cv-progress-checks">{checks.map(([label, done]) => <span key={label} className={done ? 'is-done' : ''}>{done ? '✓' : '○'} {label}</span>)}</div>
      </section>
      <div className="tabs">
        {['form', 'preview'].map((name) => (
          <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
            {name === 'form' ? 'Form' : 'Preview'}
          </button>
        ))}
      </div>
      <div className={`editor show-${tab}`}>
        <CVForm data={cv.data} fields={template.fields} onChange={change} />
        <Preview template={template} data={cv.data} editing />
      </div>
    </div>
  );
}
