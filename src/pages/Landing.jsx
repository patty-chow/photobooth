import { Link } from 'react-router-dom';
import '../styles/landing.css';

function Landing() {
  const decorations = ['🦋', '✨', '💖', '⭐', '🌸', '💫', '🦋', '✨'];

  return (
    <div className="landing">
      {/* Animated Background */}
      <div className="landing-background" />

      {/* Floating Decorations */}
      <div className="decorations">
        {decorations.map((item, index) => (
          <span key={index} className="decoration-item">
            {item}
          </span>
        ))}
      </div>

      {/* Main Content */}
      <div className="landing-content">
        <div className="landing-title-wrapper">
          <p className="landing-subtitle">~ welcome to my ~</p>
          <h1 className="landing-title">
            <span className="title-line title-photo">Photo</span>
            <span className="title-line title-booth">Booth</span>
          </h1>
          <div className="title-stars">
            <span className="title-star">✦</span>
            <span className="title-star">✦</span>
            <span className="title-star">✦</span>
          </div>
        </div>

        <p className="landing-tagline">
          Snap <span className="tagline-highlight">4 cute pics</span> and get a photo strip to  <span className="tagline-highlight">print or save!</span>
          ✨✨✨✨✨
        </p>

        <div className="landing-cta">
          <Link to="/booth" className="btn-y2k btn-start">
            <span className="camera-icon">📸</span>
            Start Booth
          </Link>
        </div>

        <div className="feature-pills">
          <span className="feature-pill"><span>📷</span> Camera & Upload</span>
          <span className="feature-pill"><span>🎞️</span> 4x1 Strip</span>
          <span className="feature-pill"><span>⬇️</span> Download</span>
          <span className="feature-pill"><span>🖨️</span> Print</span>
        </div>
      </div>

      <p className="nav-hint">made by patty 💖</p>
    </div>
  );
}

export default Landing;
