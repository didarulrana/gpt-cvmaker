import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import Gallery from './pages/Gallery.jsx';
import Home from './pages/Home.jsx';
import useSmoothLocation from './components/useSmoothLocation.js';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';
import Contact from './pages/Contact.jsx';
import ATSCheckerPage from './pages/ATSCheckerPage.jsx';
import SummaryCheckerPage from './pages/SummaryCheckerPage.jsx';

// Remounts the editor when the template or CV changes.
function EditorRoute() {
  const { templateId, cvId = 'new' } = useParams();
  return <Editor key={`${templateId}/${cvId}`} />;
}

export default function App() {
  const location = useSmoothLocation();
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const toolsActive = ['/', '/ats-checker', '/summary-checker'].includes(location.pathname);

  useEffect(() => {
    if (!toolsOpen) return undefined;
    const handlePointer = (event) => {
      if (!dropdownRef.current?.contains(event.target)) setToolsOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setToolsOpen(false);
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [toolsOpen]);

  const closeTools = () => setToolsOpen(false);

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand" onClick={closeTools}>CV Maker</Link>
        <nav aria-label="Main navigation">
          <div className="nav-tools-dropdown" ref={dropdownRef}>
            <button
              type="button"
              className={`nav-tools-trigger ${toolsActive ? 'is-active' : ''}`}
              aria-expanded={toolsOpen}
              aria-haspopup="true"
              onClick={() => setToolsOpen((open) => !open)}
            >
              Career Tools <span className="nav-chevron" aria-hidden="true" />
            </button>
            <div className={`nav-tools-menu ${toolsOpen ? 'is-open' : ''}`} aria-hidden={!toolsOpen}>
              <NavLink to="/" end onClick={closeTools} tabIndex={toolsOpen ? 0 : -1}>Career Tools Home</NavLink>
              <NavLink to="/ats-checker" onClick={closeTools} tabIndex={toolsOpen ? 0 : -1}>ATS Checker</NavLink>
              <NavLink to="/summary-checker" onClick={closeTools} tabIndex={toolsOpen ? 0 : -1}>Summary Checker</NavLink>
            </div>
          </div>
          <NavLink to="/templates" onClick={closeTools}>CV Templates</NavLink>
          <span className="nav-item">Career Guide</span>
          <span className="nav-item">About</span>
          <NavLink to="/contact" onClick={closeTools}>Contact</NavLink>
          <NavLink to="/my-cvs" onClick={closeTools}>My CVs</NavLink>
        </nav>
      </header>
      <main>
        <div className="page-in" key={location.pathname.split('/')[1]}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<Gallery />} />
            <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
            <Route path="/my-cvs" element={<MyCVs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/ats-checker" element={<ATSCheckerPage />} />
            <Route path="/summary-checker" element={<SummaryCheckerPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>
      </main>
      <footer className="footer">
        <p>Your CVs are saved only in this browser. Export JSON to keep a backup.</p>
        <p>Made by <a href="https://didarulrana.github.io/" target="_blank" rel="noopener noreferrer">Didarul Islam Rana</a></p>
      </footer>
    </>
  );
}
