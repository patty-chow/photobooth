// Camera utility functions

/**
 * Request access to the user's camera
 * @returns {Promise<MediaStream>} The camera media stream
 */
export async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        width: { ideal: 1280 },
        height: { ideal: 720 },
        facingMode: 'user' // Front camera for selfies
      },
      audio: false
    });
    return stream;
  } catch (error) {
    console.error('Error accessing camera:', error);
    throw new Error(getCameraErrorMessage(error));
  }
}

/**
 * Stop all tracks in a media stream
 * @param {MediaStream} stream - The stream to stop
 */
export function stopCamera(stream) {
  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
}

/**
 * Capture a photo from a video element
 * @param {HTMLVideoElement} videoElement - The video element to capture from
 * @returns {string} Base64 data URL of the captured image
 */
export function capturePhoto(videoElement) {
  const canvas = document.createElement('canvas');
  canvas.width = videoElement.videoWidth;
  canvas.height = videoElement.videoHeight;
  
  const ctx = canvas.getContext('2d');
  
  // Mirror the image (since front camera is mirrored)
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(videoElement, 0, 0);
  
  return canvas.toDataURL('image/png');
}

/**
 * Get a user-friendly error message for camera errors
 * @param {Error} error - The error object
 * @returns {string} User-friendly error message
 */
function getCameraErrorMessage(error) {
  if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
    return 'Camera access denied. Please allow camera permissions and try again.';
  }
  if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
    return 'No camera found. Please connect a camera and try again.';
  }
  if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
    return 'Camera is in use by another application. Please close other apps using the camera.';
  }
  return 'Unable to access camera. Please check your camera settings.';
}
