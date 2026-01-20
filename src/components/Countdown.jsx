import { useState, useEffect } from 'react';
import './Countdown.css';

function Countdown({ count, onComplete }) {
  const [currentCount, setCurrentCount] = useState(count);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    if (currentCount > 0) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setTimeout(() => {
          setCurrentCount(currentCount - 1);
          setIsAnimating(true);
        }, 100);
      }, 900);
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [currentCount, onComplete]);

  if (currentCount === 0) return null;

  return (
    <div className="countdown-overlay">
      <div className="countdown-container">
        <span className={`countdown-number ${isAnimating ? 'animate' : ''}`}>
          {currentCount}
        </span>
        <div className="countdown-ring" />
        <div className="countdown-sparkles">
          <span className="sparkle">✨</span>
          <span className="sparkle">⭐</span>
          <span className="sparkle">✨</span>
          <span className="sparkle">⭐</span>
        </div>
      </div>
      <p className="countdown-text">Get ready! 📸</p>
    </div>
  );
}

export default Countdown;
