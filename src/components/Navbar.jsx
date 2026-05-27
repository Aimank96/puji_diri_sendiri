import React from 'react';
import { playSound } from '../utils/audio';

const Navbar = ({ currentPath, onNavigate }) => {
  const handleItemClick = (path, sectionId = null) => {
    playSound('click');
    onNavigate(path, sectionId);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => handleItemClick('/', 'top')}>
          <span className="logo-text">aimanTheGreat</span><span className="logo-dot">.</span>
        </div>
        <ul className="navbar-menu">
          <li 
            className={`navbar-item ${currentPath === '/' ? 'active-page' : ''}`} 
            onClick={() => handleItemClick('/', 'profil')}
          >
            Profil
          </li>
          <li 
            className="navbar-item" 
            onClick={() => handleItemClick('/', 'pujian')}
          >
            Testimoni
          </li>
          <li 
            className={`navbar-item ${currentPath === '/achievements' ? 'active-page' : ''}`} 
            onClick={() => handleItemClick('/achievements')}
          >
            Pencapaian
          </li>
          <li 
            className="navbar-item" 
            onClick={() => handleItemClick('/', 'hubungi')}
          >
            Terminal
          </li>
          <li 
            className={`navbar-item highlight-nav-item ${currentPath === '/package' ? 'active-page' : ''}`} 
            onClick={() => handleItemClick('/package')}
          >
            Pakej & Harga
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
