import { useState, useRef } from 'react';
import './Upload.css';

function Upload({ onPhotosComplete, onContinue }) {
  const [photos, setPhotos] = useState([null, null, null, null]);
  const fileInputRef = useRef(null);
  const [activeSlot, setActiveSlot] = useState(0);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    // Process each file
    files.forEach((file, index) => {
      if (!file.type.startsWith('image/')) return;
      
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          // Create canvas to resize/crop image
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          
          // Target aspect ratio (4:3 like webcam)
          const targetRatio = 4 / 3;
          const imgRatio = img.width / img.height;
          
          let sourceX = 0, sourceY = 0, sourceWidth = img.width, sourceHeight = img.height;
          
          if (imgRatio > targetRatio) {
            // Image is wider - crop sides
            sourceWidth = img.height * targetRatio;
            sourceX = (img.width - sourceWidth) / 2;
          } else {
            // Image is taller - crop top/bottom
            sourceHeight = img.width / targetRatio;
            sourceY = (img.height - sourceHeight) / 2;
          }
          
          // Set canvas size (same as webcam capture)
          canvas.width = 640;
          canvas.height = 480;
          
          ctx.drawImage(img, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);
          
          const dataURL = canvas.toDataURL('image/jpeg', 0.9);
          
          setPhotos(prev => {
            const newPhotos = [...prev];
            // Find next empty slot starting from activeSlot
            let slotIndex = activeSlot + index;
            
            // If uploading multiple, fill sequentially
            if (files.length > 1) {
              // Find empty slots
              const emptySlots = newPhotos.map((p, i) => p === null ? i : -1).filter(i => i !== -1);
              if (index < emptySlots.length) {
                slotIndex = emptySlots[index];
              } else {
                return prev; // No more empty slots
              }
            }
            
            if (slotIndex < 4) {
              newPhotos[slotIndex] = dataURL;
            }
            return newPhotos;
          });
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });
    
    // Reset file input
    e.target.value = '';
  };

  const handleSlotClick = (index) => {
    setActiveSlot(index);
    fileInputRef.current?.click();
  };

  const handleRemovePhoto = (index, e) => {
    e.stopPropagation();
    setPhotos(prev => {
      const newPhotos = [...prev];
      newPhotos[index] = null;
      return newPhotos;
    });
  };

  const handleAddMore = () => {
    // Find first empty slot
    const emptyIndex = photos.findIndex(p => p === null);
    if (emptyIndex !== -1) {
      setActiveSlot(emptyIndex);
      fileInputRef.current?.click();
    }
  };

  const isComplete = photos.every(p => p !== null);
  const photoCount = photos.filter(p => p !== null).length;

  const handleContinue = () => {
    if (isComplete && onContinue) {
      onContinue(photos);
    }
  };

  const handleStartOver = () => {
    setPhotos([null, null, null, null]);
    setActiveSlot(0);
  };

  return (
    <div className="upload-container">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileSelect}
        className="file-input-hidden"
      />

      {/* Upload area */}
      <div className="upload-area glass">
        <div className="upload-header">
          <h3 className="upload-title">Select Your Photos</h3>
          <p className="upload-hint">Click a slot to add a photo, or drag & drop</p>
        </div>

        {/* Photo grid */}
        <div className="upload-grid">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`upload-slot ${photo ? 'filled' : ''} ${activeSlot === index ? 'active' : ''}`}
              onClick={() => handleSlotClick(index)}
            >
              {photo ? (
                <>
                  <img src={photo} alt={`Photo ${index + 1}`} />
                  <button
                    className="remove-btn"
                    onClick={(e) => handleRemovePhoto(index, e)}
                    title="Remove photo"
                  >
                    ✕
                  </button>
                  <span className="slot-number-badge">{index + 1}</span>
                </>
              ) : (
                <div className="empty-slot">
                  <span className="plus-icon">+</span>
                  <span className="slot-label">Photo {index + 1}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Status and actions */}
        <div className="upload-status">
          <span className="photo-count">
            {photoCount}/4 photos selected
          </span>
        </div>

        {/* Action buttons */}
        <div className="upload-actions">
          {!isComplete && photoCount > 0 && (
            <button onClick={handleAddMore} className="btn-add-more">
              + Add More
            </button>
          )}
          
          {photoCount > 0 && (
            <button onClick={handleStartOver} className="btn-secondary btn-reset">
              Start Over
            </button>
          )}
          
          {isComplete && (
            <button onClick={handleContinue} className="btn-y2k btn-continue">
              Continue →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Upload;
