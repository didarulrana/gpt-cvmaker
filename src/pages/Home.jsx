import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="wrap tools-home">
      <section className="tools-home-hero">
        <span className="eyebrow">YOUR CAREER WORKSPACE</span>
        <h1>CV Tools</h1>
        <p>Build a professional CV, manage your saved versions, and get ready for your next opportunity.</p>
      </section>
      <section className="tools-home-grid" aria-label="CV tools">
        <Link className="tools-home-card" to="/templates">
          <span className="tools-card-icon" aria-hidden="true">▤</span>
          <span className="tools-card-kicker">CV BUILDER</span>
          <strong>Choose a CV template</strong>
          <span>Browse all available formats and start creating your CV.</span>
          <span className="tools-card-action">Explore templates →</span>
        </Link>
        <Link className="tools-home-card" to="/my-cvs">
          <span className="tools-card-icon" aria-hidden="true">▣</span>
          <span className="tools-card-kicker">YOUR DOCUMENTS</span>
          <strong>My CVs</strong>
          <span>Open and manage CVs saved in this browser.</span>
          <span className="tools-card-action">View saved CVs →</span>
        </Link>
      </section>
    </div>
  );
}
