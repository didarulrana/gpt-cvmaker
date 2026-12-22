import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import Gallery from './pages/Gallery.jsx';
import useSmoothLocation from './components/useSmoothLocation.js';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';

// Remounts the editor when the template or CV changes.
function EditorRoute() {
  const { templateId, cvId = 'new' } = useParams();
  return <Editor key={`${templateId}/${cvId}`} />;
}

export default function App() {
  const location = useSmoothLocation();

  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">CV Maker</Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>CV Tools</NavLink>
          <a href="https://www.banglacv.net/en/templates" target="_blank" rel="noopener noreferrer">CV Templates</a>
          <a href="https://www.banglacv.net/en/guides" target="_blank" rel="noopener noreferrer">Career Guide</a>
          <a href="https://www.banglacv.net/en/about" target="_blank" rel="noopener noreferrer">About</a>
          <a href="https://www.banglacv.net/en/contact" target="_blank" rel="noopener noreferrer">Contact</a>
          <NavLink to="/my-cvs">My CVs</NavLink>
        </nav>
      </header>
      <main>
        {/* The key replays the fade-in on browsers without View Transitions. */}
        <div className="page-in" key={location.pathname.split('/')[1]}>
          <Routes location={location}>
            <Route path="/" element={<Gallery />} />
            <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
            <Route path="/my-cvs" element={<MyCVs />} />
            <Route path="*" element={<Gallery />} />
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
