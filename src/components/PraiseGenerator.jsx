import React, { useState } from 'react';
import { codingCompliments } from '../utils/compliments';
import { playSound } from '../utils/audio';

const PraiseGenerator = () => {
  const [currentCompliment, setCurrentCompliment] = useState(codingCompliments[0]);
  const [lang, setLang] = useState('ms'); // 'ms' or 'en'
  const [count, setCount] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const generateNewCompliment = () => {
    playSound('praise');
    setIsAnimating(true);
    
    // Choose a random one that is different from current
    let next;
    do {
      next = codingCompliments[Math.floor(Math.random() * codingCompliments.length)];
    } while (next.id === currentCompliment.id && codingCompliments.length > 1);

    setTimeout(() => {
      setCurrentCompliment(next);
      setCount(prev => prev + 1);
      setIsAnimating(false);
    }, 300);
  };

  const toggleLanguage = () => {
    playSound('click');
    setLang(prev => (prev === 'ms' ? 'en' : 'ms'));
  };

  return (
    <div className="praise-engine glass-card">
      <div className="card-header">
        <h3 className="section-title gold-gradient-text">Professional Praise Synthesizer</h3>
        <div className="engine-status">
          <span className="pulse-dot green"></span>
          <span className="engine-label">ONLINE &bull; {count} Compliments Generated</span>
        </div>
      </div>

      <div className={`praise-display-box ${isAnimating ? 'fade-out' : 'fade-in'}`}>
        <div className="quote-marks">“</div>
        <p className="praise-text">
          {lang === 'ms' ? currentCompliment.text_ms : currentCompliment.text_en}
        </p>
        <div className="praise-footer">
          <span className="praise-impact-badge">{currentCompliment.impact}</span>
          <span className="verified-seal">✓ System Auto-Verified</span>
        </div>
      </div>

      <div className="praise-actions">
        <button className="gold-btn glow-on-hover" onClick={generateNewCompliment}>
          ⚡ Generate Next Praise
        </button>
        
        <button className="slate-btn" onClick={toggleLanguage}>
          🌐 Terjemah ke {lang === 'ms' ? 'English' : 'Bahasa Melayu'}
        </button>
      </div>
    </div>
  );
};

export default PraiseGenerator;
