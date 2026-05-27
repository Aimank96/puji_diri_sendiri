import React from 'react';
import { playSound } from '../utils/audio';

const Header = () => {
  const handleBadgeClick = () => {
    playSound('click');
  };

  return (
    <header className="resume-header glass-card">
      <div className="profile-badge-outer">
        <img src="/aiman-solo.png" alt="aimanTheGreat" className="profile-avatar-img" />
        <div className="online-pulse"></div>
      </div>
      
      <div className="profile-info">
        <div className="name-container">
          <h1 className="glowing-name">aimanTheGreat</h1>
          <span className="established-badge">Est. 1996</span>
        </div>
        
        <p className="subtitle">
          Senior Full-Stack Software Engineer &bull; Certified Ultraman &bull; Loving Husband & Father
        </p>

        <div className="meta-badges">
          <span className="meta-badge" onClick={handleBadgeClick} title="Verified by Universe Safety Commission">
            🛡️ Planetary Defender
          </span>
          <span className="meta-badge" onClick={handleBadgeClick} title="Verified by his beloved wife">
            💖 100% Faithful Husband
          </span>
          <span className="meta-badge" onClick={handleBadgeClick} title="10 out of 10 babies agree">
            👶 Multi-Talented Father
          </span>
          <span className="meta-badge" onClick={handleBadgeClick} title="Pure Gold Melodic Audio Frequencies">
            🎤 Melodic Audio Engine
          </span>
        </div>
      </div>

      <div className="contact-card">
        <div className="contact-title">Secure Terminal</div>
        <div className="contact-item">
          <span className="label">E-Mail:</span>
          <span className="val glow-text">aimank96@gmail.com</span>
        </div>
        <div className="contact-item">
          <span className="label">GitHub:</span>
          <span className="val glow-text">github.com/aimanthegreat</span>
        </div>
        <div className="contact-item">
          <span className="label">Status:</span>
          <span className="val text-gold">Ready for Duty / Earth Saved</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
