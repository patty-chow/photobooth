import { Link } from 'react-router-dom';
import '../styles/about.css';

function About() {
  return (
    <div className="about-page">
      <div className="landing-background" />

      <main className="about-main">
        <div className="about-container glass">
          <h1 className="about-title">
            <span className="holographic">About</span> ✨
          </h1>

          <section className="about-section">
            <h2>🦋 What is this?</h2>
            <p>
              This is a totally free photobooth app! Take 4 adorable 
              photos (or upload your own), and get a photo strip!
            </p>
          </section>

          <section className="about-section">
            <h2>📸 Features</h2>
            <ul className="feature-list">
              <li>✨ Take photos with your camera</li>
              <li>📁 Or upload existing photos</li>
              <li>🎞️ Get a 4x1 vertical photo strip</li>
              <li>📅 Automatic date stamp</li>
              <li>⬇️ Download your creation</li>
              <li>🖨️ Print directly from the app</li>
            </ul>
          </section>

          <section className="about-section">
            <h2>🌸 Coming Soon</h2>
            <ul className="feature-list">
              <li>🎨 Fun photo filters</li>
              <li>🖼️ Custom frames & borders</li>
              <li>⭐ Sticker overlays</li>
              <li>🌈 More layout options</li>
            </ul>
          </section>

          <div className="about-cta">
            <Link to="/booth" className="btn-y2k">
              Start Taking Photos! 📸
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default About;
