import { useState } from 'react';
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

  const closeTools = () => setToolsOpen(false);

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">CV Maker</Link>
        <div className="nav-tools-dropdown">
          <button type="button" className="nav-tools-trigger" aria-expanded={toolsOpen} aria-haspopup="true" onClick={() => setToolsOpen((open) => !open)}>
            CV Tools <span aria-hidden="true">{toolsOpen ? '⌃' : '⌄'}</span>
          </button>
          {toolsOpen && (
            <div className="nav-tools-menu">
              <NavLink to="/" end onClick={closeTools}>CV Tools Home</NavLink>
              <NavLink to="/ats-checker" onClick={closeTools}>ATS Checker</NavLink>
              <NavLink to="/summary-checker" onClick={closeTools}>Summary Checker</NavLink>
            </div>
          )}
        </div>
        <nav aria-label="Main navigation">
          <NavLink to="/templates">CV Templates</NavLink>
          <span className="nav-item">Career Guide</span>
          <span className="nav-item">About</span>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/my-cvs">My CVs</NavLink>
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
