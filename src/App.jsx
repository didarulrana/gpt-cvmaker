import { Link, NavLink, Route, Routes, useParams } from 'react-router-dom';
import Gallery from './pages/Gallery.jsx';
import Home from './pages/Home.jsx';
import useSmoothLocation from './components/useSmoothLocation.js';
import Editor from './pages/Editor.jsx';
import MyCVs from './pages/MyCVs.jsx';
import Contact from './pages/Contact.jsx';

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
          <NavLink to="/templates">CV Templates</NavLink>
          <span className="nav-item">Career Guide</span>
          <span className="nav-item">About</span>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/my-cvs">My CVs</NavLink>
        </nav>
      </header>
      <main>
        {/* The key replays the fade-in on browsers without View Transitions. */}
        <div className="page-in" key={location.pathname.split('/')[1]}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/templates" element={<Gallery />} />
            <Route path="/editor/:templateId/:cvId?" element={<EditorRoute />} />
            <Route path="/my-cvs" element={<MyCVs />} />
            <Route path="/contact" element={<Contact />} />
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
