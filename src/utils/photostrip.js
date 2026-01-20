// Photo Strip Generation Utilities

// Import custom template images (add your PNGs here!)
import pattysBooth from '../assets/templates/Patty\'s Booth.png';

/**
 * Available photo filters
 */
export const FILTERS = {
  color: {
    id: 'color',
    name: 'Color',
    icon: '🌈',
  },
  bw: {
    id: 'bw',
    name: 'B&W',
    icon: '⬛',
  },
  sepia: {
    id: 'sepia',
    name: 'Sepia',
    icon: '🟤',
  },
};

/**
 * Available strip templates
 * Each template defines colors, styles, and optionally a background image
 */
export const TEMPLATES = {
  classic: {
    id: 'classic',
    name: 'Classic',
    icon: '🖤',
    backgroundColor: '#000000',
    gradientStops: ['#000000', '#000000', '#000000'],
    borderColor: '#FFFFFF',
    accentColor: '#FFFFFF',
    textColor: '#FFFFFF',
    highlightColor: '#FFFFFF',
    photoBorderRadius: 0,
    headerText: 'PattyBooth',
    headerFont: 'bold 28px Bungee, sans-serif',
    decorations: [],
  },
  y2k: {
    id: 'y2k',
    name: 'Y2K Classic',
    icon: '💖',
    // Colors
    backgroundColor: '#1A1A2E',
    gradientStops: ['#1A1A2E', '#2D2D44', '#1A1A2E'],
    borderColor: '#FF69B4',
    accentColor: '#9D4EDD',
    textColor: '#FFB6D5',
    highlightColor: '#00D4FF',
    // Style
    photoBorderRadius: 12,
    headerText: 'PattyBooth',
    headerFont: 'bold 28px Bungee, sans-serif',
    decorations: ['stars', 'hearts'],
  },
  pastel: {
    id: 'pastel',
    name: 'Pastel Dream',
    icon: '🦋',
    backgroundColor: '#FFF0F5',
    gradientStops: ['#FFF0F5', '#E6E6FA', '#FFF0F5'],
    borderColor: '#FFB6C1',
    accentColor: '#DDA0DD',
    textColor: '#DB7093',
    highlightColor: '#87CEEB',
    photoBorderRadius: 16,
    headerText: 'PattyBooth',
    headerFont: 'bold 28px Pacifico, cursive',
    decorations: ['stars', 'hearts'],
  },
  filmstrip: {
    id: 'filmstrip',
    name: 'Film Strip',
    icon: '🎬',
    backgroundColor: '#1a1a1a',
    gradientStops: ['#1a1a1a', '#2a2a2a', '#1a1a1a'],
    borderColor: '#FFD700',
    accentColor: '#FFA500',
    textColor: '#FFFACD',
    highlightColor: '#FFD700',
    photoBorderRadius: 0,
    headerText: 'PattyBooth',
    headerFont: 'bold 24px Courier New, monospace',
    decorations: ['sprockets'],
  },
  cyber: {
    id: 'cyber',
    name: 'Cyber',
    icon: '🌐',
    backgroundColor: '#0a0a0a',
    gradientStops: ['#0a0a0a', '#1a0a2e', '#0a0a0a'],
    borderColor: '#00FF41',
    accentColor: '#00D4FF',
    textColor: '#00FF41',
    highlightColor: '#FF00FF',
    photoBorderRadius: 4,
    headerText: 'PattyBooth',
    headerFont: 'bold 26px Bungee, sans-serif',
    decorations: ['stars'],
  },
};

/**
 * Image-based templates (your custom PNG designs!)
 * To add a new template:
 * 1. Save your PNG (400x1400px) in /src/assets/templates/
 * 2. Import it at the top of this file
 * 3. Add an entry here with the image and photo slot positions
 * 
 * Photo slots define where photos will be placed on your template.
 * Default slots work for most 4-photo vertical strips.
 */
export const IMAGE_TEMPLATES = {
  pattysBooth: {
    id: 'pattysBooth',
    name: "Patty's Booth",
    icon: '⭐',
    image: pattysBooth,
    photoSlots: [
      { x: 20, y: 80, width: 360, height: 270 },
      { x: 20, y: 365, width: 360, height: 270 },
      { x: 20, y: 650, width: 360, height: 270 },
      { x: 20, y: 935, width: 360, height: 270 },
    ],
  },
};

/**
 * Custom templates loaded from images
 * Each custom template needs: backgroundImage URL and photo slot positions
 */
export const CUSTOM_TEMPLATE_CONFIG = {
  width: 400,
  height: 1400,
  // Default photo positions (can be overridden per template)
  photoSlots: [
    { x: 20, y: 80, width: 360, height: 270 },
    { x: 20, y: 365, width: 360, height: 270 },
    { x: 20, y: 650, width: 360, height: 270 },
    { x: 20, y: 935, width: 360, height: 270 },
  ],
};

/**
 * Strip dimensions and styling config
 */
export const STRIP_CONFIG = {
  // Final strip dimensions (2:7 ratio approximately for 4 photos + header/footer)
  width: 400,
  height: 1400,
  
  // Photo dimensions within strip
  photoWidth: 360,
  photoHeight: 270,
  photoPadding: 20,
  photoGap: 15,
  photoBorderRadius: 12,
  
  // Header/Footer
  headerHeight: 80,
  footerHeight: 100,
  
  // Colors (Y2K theme)
  backgroundColor: '#1A1A2E',
  borderColor: '#FF69B4',
  accentColor: '#9D4EDD',
  textColor: '#FFB6D5',
  highlightColor: '#00D4FF',
};

/**
 * Format date for the date stamp
 */
export function formatDateStamp(date = new Date()) {
  const options = { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Apply filter to image data
 */
function applyFilter(ctx, x, y, width, height, filter) {
  if (filter === 'color') return; // No filter needed
  
  const imageData = ctx.getImageData(x, y, width, height);
  const data = imageData.data;
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    if (filter === 'bw') {
      // Grayscale using luminance formula
      const gray = 0.299 * r + 0.587 * g + 0.114 * b;
      data[i] = gray;
      data[i + 1] = gray;
      data[i + 2] = gray;
    } else if (filter === 'sepia') {
      // Sepia tone
      data[i] = Math.min(255, 0.393 * r + 0.769 * g + 0.189 * b);
      data[i + 1] = Math.min(255, 0.349 * r + 0.686 * g + 0.168 * b);
      data[i + 2] = Math.min(255, 0.272 * r + 0.534 * g + 0.131 * b);
    }
  }
  
  ctx.putImageData(imageData, x, y);
}

/**
 * Load an image from a data URL
 */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Draw a rounded rectangle
 */
function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Draw decorative stars
 */
function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius, color) {
  let rot = Math.PI / 2 * 3;
  let x = cx;
  let y = cy;
  const step = Math.PI / spikes;

  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerRadius;
    y = cy + Math.sin(rot) * outerRadius;
    ctx.lineTo(x, y);
    rot += step;

    x = cx + Math.cos(rot) * innerRadius;
    y = cy + Math.sin(rot) * innerRadius;
    ctx.lineTo(x, y);
    rot += step;
  }
  
  ctx.lineTo(cx, cy - outerRadius);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

/**
 * Draw decorative heart
 */
function drawHeart(ctx, x, y, size, color) {
  ctx.beginPath();
  ctx.moveTo(x, y + size / 4);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
  ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.75, x, y + size);
  ctx.bezierCurveTo(x, y + size * 0.75, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
  ctx.fillStyle = color;
  ctx.fill();
}

/**
 * Draw film strip sprocket holes
 */
function drawSprockets(ctx, width, height, color) {
  const sprocketSize = 12;
  const sprocketGap = 30;
  const margin = 6;
  
  ctx.fillStyle = color;
  
  // Left side sprockets
  for (let y = 40; y < height - 40; y += sprocketGap) {
    roundRect(ctx, margin, y, sprocketSize, sprocketSize * 0.6, 2);
    ctx.fill();
  }
  
  // Right side sprockets
  for (let y = 40; y < height - 40; y += sprocketGap) {
    roundRect(ctx, width - margin - sprocketSize, y, sprocketSize, sprocketSize * 0.6, 2);
    ctx.fill();
  }
}

/**
 * Generate the photo strip canvas
 */
export async function generatePhotoStrip(photos, options = {}) {
  const templateId = options.template || 'classic';
  const template = TEMPLATES[templateId] || TEMPLATES.classic;
  
  const config = { ...STRIP_CONFIG, ...options };
  const { 
    width, height, 
    photoWidth, photoHeight, photoPadding, photoGap,
    headerHeight, footerHeight,
  } = config;
  
  // Use template colors
  const borderColor = template.borderColor;
  const accentColor = template.accentColor;
  const textColor = template.textColor;
  const highlightColor = template.highlightColor;
  const photoBorderRadius = template.photoBorderRadius;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Check if using custom image template
  if (options.customTemplateImage) {
    // Draw custom background image
    try {
      const bgImg = await loadImage(options.customTemplateImage);
      ctx.drawImage(bgImg, 0, 0, width, height);
    } catch (err) {
      console.error('Failed to load custom template:', err);
      // Fall back to solid color
      ctx.fillStyle = template.backgroundColor;
      ctx.fillRect(0, 0, width, height);
    }
  } else {
    // Background with gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    const stops = template.gradientStops;
    gradient.addColorStop(0, stops[0]);
    gradient.addColorStop(0.5, stops[1]);
    gradient.addColorStop(1, stops[2]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Decorative border
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    roundRect(ctx, 8, 8, width - 16, height - 16, 20);
    ctx.stroke();

    // Inner border with accent
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 2;
    roundRect(ctx, 14, 14, width - 28, height - 28, 16);
    ctx.stroke();

    // Template-specific decorations
    if (template.decorations.includes('sprockets')) {
      drawSprockets(ctx, width, height, highlightColor);
    }
    
    if (template.decorations.includes('stars')) {
      drawStar(ctx, 40, 40, 5, 12, 6, highlightColor);
      drawStar(ctx, width - 40, 40, 5, 12, 6, borderColor);
    }

    // Header text
    ctx.font = template.headerFont;
    ctx.fillStyle = borderColor;
    ctx.textAlign = 'center';
    ctx.fillText(template.headerText, width / 2, 55);
  }

  // Draw photos (works for both built-in and custom templates)
  const photoSlots = options.photoSlots || null;
  const startY = headerHeight;
  
  for (let i = 0; i < 4; i++) {
    // Use custom slots if provided, otherwise calculate
    let photoX, photoY, slotWidth, slotHeight;
    
    if (photoSlots && photoSlots[i]) {
      photoX = photoSlots[i].x;
      photoY = photoSlots[i].y;
      slotWidth = photoSlots[i].width;
      slotHeight = photoSlots[i].height;
    } else {
      photoX = photoPadding;
      photoY = startY + i * (photoHeight + photoGap);
      slotWidth = photoWidth;
      slotHeight = photoHeight;
    }
    
    // Only draw frame for built-in templates
    if (!options.customTemplateImage) {
      // Photo frame background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      roundRect(ctx, photoX - 4, photoY - 4, slotWidth + 8, slotHeight + 8, photoBorderRadius + 4);
      ctx.fill();
      
      // Photo border
      ctx.strokeStyle = i % 2 === 0 ? borderColor : accentColor;
      ctx.lineWidth = 3;
      roundRect(ctx, photoX - 4, photoY - 4, slotWidth + 8, slotHeight + 8, photoBorderRadius + 4);
      ctx.stroke();
    }

    if (photos[i]) {
      // Load and draw the photo
      try {
        const img = await loadImage(photos[i]);
        
        // Save context for clipping
        ctx.save();
        
        // Create clipping path for rounded corners
        roundRect(ctx, photoX, photoY, slotWidth, slotHeight, photoBorderRadius);
        ctx.clip();
        
        // Calculate aspect ratio to cover
        const imgAspect = img.width / img.height;
        const frameAspect = slotWidth / slotHeight;
        
        let drawWidth, drawHeight, drawX, drawY;
        
        if (imgAspect > frameAspect) {
          // Image is wider
          drawHeight = slotHeight;
          drawWidth = slotHeight * imgAspect;
          drawX = photoX - (drawWidth - slotWidth) / 2;
          drawY = photoY;
        } else {
          // Image is taller
          drawWidth = slotWidth;
          drawHeight = slotWidth / imgAspect;
          drawX = photoX;
          drawY = photoY - (drawHeight - slotHeight) / 2;
        }
        
        ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
        
        // Apply filter if specified
        if (options.filter && options.filter !== 'color') {
          applyFilter(ctx, photoX, photoY, slotWidth, slotHeight, options.filter);
        }
        
        ctx.restore();
      } catch (err) {
        console.error('Failed to load photo:', err);
        // Draw placeholder
        ctx.fillStyle = 'rgba(255, 105, 180, 0.2)';
        roundRect(ctx, photoX, photoY, slotWidth, slotHeight, photoBorderRadius);
        ctx.fill();
      }
    } else if (!options.customTemplateImage) {
      // Empty slot placeholder (only for built-in templates)
      ctx.fillStyle = 'rgba(255, 105, 180, 0.2)';
      roundRect(ctx, photoX, photoY, slotWidth, slotHeight, photoBorderRadius);
      ctx.fill();
      
      ctx.font = '24px Fredoka, sans-serif';
      ctx.fillStyle = textColor;
      ctx.textAlign = 'center';
      ctx.fillText(`Photo ${i + 1}`, width / 2, photoY + slotHeight / 2 + 8);
    }
  }

  // Footer section (only for built-in templates)
  if (!options.customTemplateImage) {
    const footerY = height - footerHeight;

    // Decorative line
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 4]);
    ctx.beginPath();
    ctx.moveTo(photoPadding, footerY + 10);
    ctx.lineTo(width - photoPadding, footerY + 10);
    ctx.stroke();
    ctx.setLineDash([]);

    // Date stamp
    const dateText = formatDateStamp(options.date);
    ctx.font = '20px Fredoka, sans-serif';
    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.fillText(dateText, width / 2, footerY + 45);

    // Footer decorations
    if (template.decorations.includes('stars')) {
      drawStar(ctx, 50, footerY + 45, 4, 8, 4, highlightColor);
      drawStar(ctx, width - 50, footerY + 45, 4, 8, 4, highlightColor);
    }

    // "made by patty 💖" text
    ctx.font = '14px Fredoka, sans-serif';
    ctx.fillStyle = textColor.replace(')', ', 0.6)').replace('rgb', 'rgba');
    ctx.fillText('made with 💖', width / 2, footerY + 75);

    // Corner decorations
    if (template.decorations.includes('hearts')) {
      drawHeart(ctx, 35, height - 35, 16, borderColor);
      drawHeart(ctx, width - 35, height - 35, 16, accentColor);
    }
  }

  return canvas;
}

/**
 * Convert canvas to data URL
 */
export function canvasToDataURL(canvas, format = 'image/png', quality = 0.92) {
  return canvas.toDataURL(format, quality);
}

/**
 * Download the photo strip
 */
export function downloadPhotoStrip(canvas, filename = 'pattybooth-strip.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
