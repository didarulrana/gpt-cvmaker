import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import JobMatcher from '../components/JobMatcher.jsx';
import { normalizeData } from '../core/schema.js';
import { listCVs } from '../services/storage.js';

export default function JobMatcherPage() {
  const [savedCVs, setSavedCVs] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [uploadedData, setUploadedData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { listCVs().then((items) => { setSavedCVs(items); if (items.length) setSelectedId(items[0].id); }).catch(() => setError('Could not load saved CVs.')); }, []);
  const selected = useMemo(() => savedCVs.find((cv) => cv.id === selectedId), [savedCVs, selectedId]);
  const data = uploadedData || (selected ? normalizeData(selected.data) : null);
  async function handleFile(event) {
    const file = event.target.files?.[0]; if (!file) return;
    try { const parsed = JSON.parse(await file.text()); if (!parsed?.data?.basics || typeof parsed.templateId !== 'string') throw new Error('Choose a valid CV Maker JSON backup.'); setUploadedData(normalizeData(parsed.data)); setSelectedId(''); setError(''); }
    catch (err) { setUploadedData(null); setError(err instanceof SyntaxError ? 'Could not read this JSON file.' : err.message); }
    event.target.value = '';
  }
  return <div className="wrap career-tool-page">
    <div className="career-tool-hero"><span className="eyebrow">CAREER TOOL</span><h1>Job Description Matcher</h1><p>Compare your CV with a job description to identify matching and missing keywords. Use the results to tailor your application honestly.</p></div>
    <section className="career-source-card"><div><h2>Select your CV</h2><p className="muted">Choose a CV saved in this browser or upload a CV Maker JSON backup.</p></div>
      {savedCVs.length > 0 && <label className="career-select-label">Saved CV<select value={selectedId} onChange={(e) => { setSelectedId(e.target.value); setUploadedData(null); }}><option value="">Choose a CV</option>{savedCVs.map((cv) => <option key={cv.id} value={cv.id}>{cv.data?.basics?.name || 'Untitled CV'} · {cv.data?.basics?.title || cv.templateId}</option>)}</select></label>}
      <div className="career-source-actions"><label className="btn file-btn">Upload CV JSON<input className="visually-hidden" type="file" accept=".json,application/json" onChange={handleFile}/></label><Link className="btn" to="/my-cvs">Manage My CVs</Link></div>{error && <p className="career-error">{error}</p>}</section>
    {data ? <JobMatcher data={data}/> : <div className="empty career-empty"><h2>No CV selected</h2><p>Create and save a CV, or upload a CV Maker JSON backup to start matching.</p><Link className="btn btn-primary" to="/templates">Choose a CV template</Link></div>}
  </div>;
}
