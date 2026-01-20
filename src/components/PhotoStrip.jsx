import { useState, useEffect, useRef, useCallback } from 'react';
import { generatePhotoStrip, canvasToDataURL, downloadPhotoStrip, FILTERS, TEMPLATES, IMAGE_TEMPLATES } from '../utils/photostrip';
import './PhotoStrip.css';

function PhotoStrip({ photos, onBack, onStartOver }) {
  const [stripDataURL, setStripDataURL] = useState(null);
  const [isGenerating, setIsGenerating] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('color');
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [customTemplate, setCustomTemplate] = useState(null); // { image: dataURL, name: string }
  const canvasRef = useRef(null);
  const todayDate = useRef(new Date()); // Capture today's date once
  const hasGenerated = useRef(false);

  // Generate strip function
  const generateStrip = useCallback(async (filter, template, customImg = null) => {
    setIsGenerating(true);
    try {
      const options = { 
        date: todayDate.current,
        filter: filter,
        template: template,
      };
      
      // If using custom uploaded template image
      if (customImg) {
        options.customTemplateImage = customImg;
      }
      
      // If using a built-in image template
      const imageTemplate = IMAGE_TEMPLATES[template];
      if (imageTemplate) {
        options.customTemplateImage = imageTemplate.image;
        options.photoSlots = imageTemplate.photoSlots;
      }
      
      const canvas = await generatePhotoStrip(photos, options);
      canvasRef.current = canvas;
      const dataURL = canvasToDataURL(canvas);
      setStripDataURL(dataURL);
    } catch (err) {
      console.error('Failed to generate strip:', err);
    }
    setIsGenerating(false);
  }, [photos]);

  // Generate strip on initial load
  useEffect(() => {
    if (photos && photos.length === 4 && !hasGenerated.current) {
      hasGenerated.current = true;
      generateStrip(selectedFilter, selectedTemplate, customTemplate?.image);
    }
  }, [photos, selectedFilter, selectedTemplate, customTemplate, generateStrip]);

  // Regenerate when filter changes
  const handleFilterChange = (filterId) => {
    if (filterId !== selectedFilter) {
      setSelectedFilter(filterId);
      generateStrip(filterId, selectedTemplate, customTemplate?.image);
    }
  };

  // Regenerate when template changes
  const handleTemplateChange = (templateId) => {
    if (templateId !== selectedTemplate) {
      setSelectedTemplate(templateId);
      setCustomTemplate(null); // Clear custom template when selecting built-in
      generateStrip(selectedFilter, templateId, null);
    }
  };

  // Handle custom template upload
  const handleCustomTemplateUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const imageData = event.target.result;
      setCustomTemplate({ image: imageData, name: file.name });
      setSelectedTemplate('custom');
      generateStrip(selectedFilter, 'custom', imageData);
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (canvasRef.current) {
      const dateStr = todayDate.current.toISOString().split('T')[0];
      downloadPhotoStrip(canvasRef.current, `pattybooth-${dateStr}.png`);
    }
  };

  const handlePrint = () => {
    if (!stripDataURL) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>PattyBooth Photo Strip</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              display: flex; 
              justify-content: center; 
              align-items: center; 
              min-height: 100vh;
              background: #f0f0f0;
            }
            img { 
              max-height: 100vh; 
              max-width: 100vw;
              object-fit: contain;
            }
            @media print {
              body { background: white; }
              img { 
                max-height: 100%; 
                max-width: 100%;
                page-break-inside: avoid;
              }
            }
          </style>
        </head>
        <body>
          <img src="${stripDataURL}" alt="Photo Strip" />
          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 250);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="photo-strip-container">
      {/* Header */}
      <div className="strip-header">
        <button onClick={onBack} className="back-btn">
          ← Back
        </button>
        <h2 className="strip-title">Your Photo Strip ✨</h2>
      </div>

      {/* Main content */}
      <div className="strip-content">
        {/* Strip Preview */}
        <div className="strip-preview-wrapper">
          {isGenerating ? (
            <div className="strip-loading glass">
              <span className="loading-icon">🎞️</span>
              <p>Generating your strip...</p>
              <div className="loading-dots">
                <span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          ) : (
            <div className="strip-preview glass">
              {stripDataURL && (
                <img 
                  src={stripDataURL} 
                  alt="Photo Strip Preview" 
                  className="strip-image"
                />
              )}
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="strip-controls glass">
          {/* Filter Selection */}
          <div className="control-section">
            <label className="control-label">
              <span className="label-icon">🎨</span>
              Photo Filter
            </label>
            <div className="filter-buttons">
              {Object.values(FILTERS).map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`filter-btn ${selectedFilter === filter.id ? 'active' : ''}`}
                  disabled={isGenerating}
                >
                  <span className="filter-icon">{filter.icon}</span>
                  <span className="filter-name">{filter.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Template Selection */}
          <div className="control-section">
            <label className="control-label">
              <span className="label-icon">🖼️</span>
              Strip Template
            </label>
            <div className="template-buttons">
              {Object.values(TEMPLATES).map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateChange(template.id)}
                  className={`template-btn ${selectedTemplate === template.id && !customTemplate ? 'active' : ''}`}
                  disabled={isGenerating}
                >
                  <span className="template-icon">{template.icon}</span>
                  <span className="template-name">{template.name}</span>
                </button>
              ))}
              {/* Built-in image templates */}
              {Object.values(IMAGE_TEMPLATES).map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateChange(template.id)}
                  className={`template-btn template-image ${selectedTemplate === template.id && !customTemplate ? 'active' : ''}`}
                  disabled={isGenerating}
                >
                  <span className="template-icon">{template.icon}</span>
                  <span className="template-name">{template.name}</span>
                </button>
              ))}
              {/* Custom template upload */}
              <label 
                className={`template-btn template-upload ${customTemplate ? 'active' : ''}`}
                title="Upload your own template"
              >
                <span className="template-icon">📤</span>
                <span className="template-name">{customTemplate ? 'Custom' : 'Upload'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomTemplateUpload}
                  disabled={isGenerating}
                  hidden
                />
              </label>
            </div>
            {customTemplate && (
              <p className="custom-template-name">
                Using: {customTemplate.name}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="control-section">
            <label className="control-label">
              <span className="label-icon">💾</span>
              Save Your Strip
            </label>
            <div className="action-buttons">
              <button 
                onClick={handleDownload} 
                className="btn-y2k btn-download"
                disabled={isGenerating}
              >
                <span>⬇️</span> Download
              </button>
              <button 
                onClick={handlePrint} 
                className="btn-y2k btn-print"
                disabled={isGenerating}
              >
                <span>🖨️</span> Print
              </button>
            </div>
          </div>

          {/* Start Over */}
          <div className="control-section">
            <button 
              onClick={onStartOver} 
              className="btn-secondary btn-start-over"
            >
              📷 Take New Photos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhotoStrip;
