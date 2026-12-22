import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ATSChecker from '../components/ATSChecker.jsx';
import { normalizeData } from '../core/schema.js';
import { listCVs } from '../services/storage.js';

export default function ATSCheckerPage() {
  const [savedCVs, setSavedCVs] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [uploadedData, setUploadedData] = useState(null);
  const [uploadedName, setUploadedName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    listCVs().then((items) => {
      setSavedCVs(items);
      if (items.length) setSelectedId(items[0].id);
    }).catch(() => setError('Could not load saved CVs from this browser.'));
  }, []);

  const selectedCV = useMemo(() => savedCVs.find((cv) => cv.id === selectedId), [savedCVs, selectedId]);
  const data = uploadedData || (selectedCV ? normalizeData(selectedCV.data) : null);

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed?.data?.basics || typeof parsed.templateId !== 'string') throw new Error('This file is not a valid CV Maker JSON backup.');
      setUploadedData(normalizeData(parsed.data));
      setUploadedName(file.name);
      setSelectedId('');
    } catch (err) {
      setError(err instanceof SyntaxError ? 'Could not read this JSON file. Please choose a CV Maker JSON backup.' : err.message);
      setUploadedData(null);
    }
    event.target.value = '';
  }

  return (
    <div className="wrap career-tool-page">
      <div className="career-tool-hero">
        <span className="eyebrow">CAREER TOOL</span>
        <h1>ATS Checker</h1>
        <p>Review your CV against essential applicant-tracking-system-friendly content checks and get practical suggestions to improve it.</p>
      </div>

      <section className="career-source-card">
        <div>
          <h2>Choose a CV to check</h2>
          <p className="muted">Select a CV saved in this browser, or upload a CV Maker JSON backup. Your information stays in this browser.</p>
        </div>
        {savedCVs.length > 0 && (
          <label className="career-select-label">Saved CV
            <select value={selectedId} onChange={(event) => { setSelectedId(event.target.value); setUploadedData(null); setUploadedName(''); }}>
              {savedCVs.map((cv) => <option key={cv.id} value={cv.id}>{cv.data?.basics?.name || 'Untitled CV'} · {cv.data?.basics?.title || cv.templateId}</option>)}
            </select>
          </label>
        )}
        <div className="career-source-actions">
          <label className="btn file-btn">Upload CV JSON<input className="visually-hidden" type="file" accept=".json,application/json" onChange={handleFile} /></label>
          {uploadedData && <span className="career-file-name">Loaded: {uploadedName}</span>}
          <Link className="btn" to="/my-cvs">Manage My CVs</Link>
        </div>
        {error && <p className="career-error" role="alert">{error}</p>}
      </section>

      {data ? <ATSChecker data={data} /> : (
        <div className="empty career-empty">
          <h2>No CV selected yet</h2>
          <p>Create and save a CV first, or upload a CV Maker JSON backup to run the ATS checks.</p>
          <div className="actions" style={{ justifyContent: 'center' }}>
            <Link className="btn btn-primary" to="/templates">Choose a CV template</Link>
            <Link className="btn" to="/my-cvs">Open My CVs</Link>
          </div>
        </div>
      )}
    </div>
  );
}
