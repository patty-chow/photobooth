import { useState, useRef, useEffect, useCallback } from 'react';
import { startCamera, stopCamera, capturePhoto } from '../utils/camera';
import Countdown from './Countdown';
import './Camera.css';

function Camera({ onPhotosComplete, onContinue }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  
  const [cameraState, setCameraState] = useState('initializing'); // initializing, ready, countdown, capturing, error
  const [error, setError] = useState(null);
  const [photos, setPhotos] = useState([null, null, null, null]);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showCountdown, setShowCountdown] = useState(false);
  const [flashEffect, setFlashEffect] = useState(false);
  const [isRetakingOne, setIsRetakingOne] = useState(false); // Track if we're retaking a single photo

  // Initialize camera on mount
  useEffect(() => {
    let mounted = true;
    
    const init = async () => {
      try {
        setCameraState('initializing');
        setError(null);
        const stream = await startCamera();
        streamRef.current = stream;
        
        if (mounted && videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        if (mounted) {
          setCameraState('ready');
        }
      } catch (err) {
        if (mounted) {
          setError(err.message);
          setCameraState('error');
        }
      }
    };
    
    init();
    
    return () => {
      mounted = false;
      if (streamRef.current) {
        stopCamera(streamRef.current);
      }
    };
  }, []);

  const retryCamera = async () => {
    try {
      setCameraState('initializing');
      setError(null);
      const stream = await startCamera();
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraState('ready');
    } catch (err) {
      setError(err.message);
      setCameraState('error');
    }
  };

  const startCapture = () => {
    setShowCountdown(true);
    setCameraState('countdown');
  };

  const takePhoto = useCallback(() => {
    if (!videoRef.current) return;

    // Flash effect
    setFlashEffect(true);
    setTimeout(() => setFlashEffect(false), 200);

    // Capture the photo
    const photoData = capturePhoto(videoRef.current);
    
    const newPhotos = [...photos];
    newPhotos[currentPhotoIndex] = photoData;
    setPhotos(newPhotos);

    // If we're retaking photos (not in initial sequential capture mode)
    if (isRetakingOne) {
      // Check if there are any remaining empty slots
      const emptyIndex = newPhotos.findIndex(p => p === null);
      
      if (emptyIndex === -1) {
        // All photos are filled, go to complete state
        setIsRetakingOne(false);
        setCameraState('complete');
        setTimeout(() => {
          onPhotosComplete(newPhotos);
        }, 500);
      } else {
        // There are still empty slots, update currentPhotoIndex to the first empty slot
        // Keep isRetakingOne = true so we don't auto-continue to next photos
        setCurrentPhotoIndex(emptyIndex);
        setCameraState('ready');
      }
      return;
    }

    // Check if we need more photos (initial sequential capture)
    if (currentPhotoIndex < 3) {
      setCurrentPhotoIndex(prev => prev + 1);
      // Small delay before next countdown
      setTimeout(() => {
        setShowCountdown(true);
        setCameraState('countdown');
      }, 1000);
    } else {
      // All photos taken
      setCameraState('complete');
      setTimeout(() => {
        onPhotosComplete(newPhotos);
      }, 500);
    }
  }, [photos, currentPhotoIndex, isRetakingOne, onPhotosComplete]);

  const handleCountdownComplete = useCallback(() => {
    setShowCountdown(false);
    takePhoto();
  }, [takePhoto]);

  const retakePhoto = (index) => {
    setPhotos(prev => {
      const newPhotos = [...prev];
      newPhotos[index] = null;
      return newPhotos;
    });
    setCurrentPhotoIndex(index);
    setIsRetakingOne(true); // Mark that we're only retaking one photo
    setCameraState('ready');
  };

  const retakeAll = () => {
    setPhotos([null, null, null, null]);
    setCurrentPhotoIndex(0);
    setIsRetakingOne(false); // Reset retake mode
    setCameraState('ready');
  };

  return (
    <div className="camera-container">
      {/* Camera Preview */}
      <div className="camera-preview-wrapper">
        <div className="camera-preview glass">
          {cameraState === 'error' ? (
            <div className="camera-error">
              <span className="error-icon">😅</span>
              <p>{error}</p>
              <button onClick={retryCamera} className="btn-y2k btn-small">
                Try Again
              </button>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="camera-video"
              />
              {flashEffect && <div className="flash-effect" />}
              <div className="camera-frame">
                <span className="frame-corner top-left" />
                <span className="frame-corner top-right" />
                <span className="frame-corner bottom-left" />
                <span className="frame-corner bottom-right" />
              </div>
              
              {/* Capture button inside preview */}
              {cameraState === 'ready' && (
                <button onClick={startCapture} className="btn-capture-overlay">
                  <span>📸</span>
                  {currentPhotoIndex === 0 && !isRetakingOne
                    ? 'Start' 
                    : `Photo ${currentPhotoIndex + 1}`}
                </button>
              )}

              {/* Complete state controls inside preview */}
              {cameraState === 'complete' && (
                <div className="complete-overlay">
                  <p className="complete-message">✨ All photos captured! ✨</p>
                  <div className="complete-buttons">
                    <button onClick={retakeAll} className="btn-overlay-secondary">
                      Start Over
                    </button>
                    {onContinue && (
                      <button onClick={() => onContinue(photos)} className="btn-overlay-primary">
                        Continue →
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Photo Thumbnails - Inside preview as vertical strip */}
              <div className="photo-thumbnails-overlay">
                {photos.map((photo, index) => (
                  <div 
                    key={index} 
                    className={`thumbnail-slot ${photo ? 'filled' : ''} ${index === currentPhotoIndex ? 'active' : ''}`}
                  >
                    {photo ? (
                      <>
                        <img src={photo} alt={`Photo ${index + 1}`} />
                        <button 
                          className="retake-btn"
                          onClick={() => retakePhoto(index)}
                          title="Retake this photo"
                        >
                          ↺
                        </button>
                      </>
                    ) : (
                      <span className="slot-number">{index + 1}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Photo counter */}
              <div className="photo-counter">
                <span className="counter-current">{Math.min(currentPhotoIndex + 1, 4)}</span>
                <span className="counter-separator">/</span>
                <span className="counter-total">4</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Countdown Overlay */}
      {showCountdown && (
        <Countdown count={3} onComplete={handleCountdownComplete} />
      )}
    </div>
  );
}

export default Camera;
