import { useState } from 'react';
import Camera from '../components/Camera';
import Upload from '../components/Upload';
import PhotoStrip from '../components/PhotoStrip';
import '../styles/booth.css';

function Booth() {
  const [mode, setMode] = useState(null); // null, 'camera', 'upload', 'strip'
  const [photos, setPhotos] = useState([]);
  const [sourceMode, setSourceMode] = useState(null); // Track where photos came from

  const handlePhotosComplete = (capturedPhotos) => {
    setPhotos(capturedPhotos);
  };

  const handleContinueToStrip = (capturedPhotos) => {
    setPhotos(capturedPhotos);
    setSourceMode(mode); // Remember where we came from
    setMode('strip');
  };

  const handleBackToCamera = () => {
    setMode('camera');
  };

  const handleBackToUpload = () => {
    setMode('upload');
  };

  const handleStartOver = () => {
    setMode(null);
    setPhotos([]);
  };

  const handleBack = () => {
    setMode(null);
    setPhotos([]);
  };

  return (
    <div className="booth-page">
      <div className="booth-background" />

      <main className="booth-main">
        {/* Mode Selection */}
        {mode === null && (
          <div className="booth-container glass">
            <h2 className="booth-subtitle">Choose Your Vibe ✨</h2>
            
            <div className="mode-selector">
              <button className="mode-btn btn-y2k" onClick={() => setMode('camera')}>
                <span className="mode-icon">📷</span>
                <span className="mode-label">Use Camera</span>
                <span className="mode-desc">Take 4 pics</span>
              </button>
              
              <span className="mode-divider">or</span>
              
              <button className="mode-btn btn-y2k" onClick={() => setMode('upload')}>
                <span className="mode-icon">📁</span>
                <span className="mode-label">Upload Photos</span>
                <span className="mode-desc">Use existing pics</span>
              </button>
            </div>

          </div>
        )}

        {/* Camera Mode */}
        {mode === 'camera' && (
          <div className="booth-camera-view">
            <button onClick={handleBack} className="back-to-modes">
              ← Back
            </button>
            <Camera 
              onPhotosComplete={handlePhotosComplete} 
              onContinue={handleContinueToStrip}
            />
          </div>
        )}

        {/* Photo Strip Mode */}
        {mode === 'strip' && (
          <PhotoStrip 
            photos={photos}
            onBack={sourceMode === 'upload' ? handleBackToUpload : handleBackToCamera}
            onStartOver={handleStartOver}
          />
        )}

        {/* Upload Mode */}
        {mode === 'upload' && (
          <div className="booth-upload-view">
            <button onClick={handleBack} className="back-to-modes">
              ← Back
            </button>
            <Upload 
              onPhotosComplete={handlePhotosComplete}
              onContinue={handleContinueToStrip}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default Booth;
