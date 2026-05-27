import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import PraiseGenerator from './components/PraiseGenerator';
import SkillsAchievements from './components/SkillsAchievements';
import PricingPackages from './components/PricingPackages';
import AchievementsDetailed from './components/AchievementsDetailed';
import { playSound } from './utils/audio';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname); // Menyokong '/', '/package', '/achievements'
  const [searchQuery, setSearchQuery] = useState(window.location.search);

  // Play a welcoming chime when the application loads!
  useEffect(() => {
    const handleFirstInteraction = () => {
      playSound('praise');
      window.removeEventListener('click', handleFirstInteraction);
    };
    
    window.addEventListener('click', handleFirstInteraction);
    return () => window.removeEventListener('click', handleFirstInteraction);
  }, []);

  // Dengarkan butang back/forward pelayar web
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      setSearchQuery(window.location.search);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigateTo = (path, sectionId = null) => {
    const [pathname, search] = path.split('?');
    const fullSearch = search ? `?${search}` : '';

    if (window.location.pathname !== pathname || window.location.search !== fullSearch) {
      window.history.pushState({}, '', path);
      setCurrentPath(pathname);
      setSearchQuery(fullSearch);
    }

    if (sectionId) {
      if (pathname === '/') {
        // Tunggu komponen utama dirender sekiranya baru ditukar halaman
        setTimeout(() => {
          if (sectionId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const element = document.getElementById(sectionId);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }, 50);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Ambil ID pencapaian daripada query param (?id=ach_thanos)
  const getSelectedAchievementId = () => {
    const params = new URLSearchParams(searchQuery);
    return params.get('id');
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <Navbar currentPath={currentPath} onNavigate={navigateTo} />

      {/* Main Container */}
      <main className="app-container">
        
        {currentPath === '/package' ? (
          /* Dedicated Pricing Page (100% Focus) */
          <PricingPackages onBackToHome={() => navigateTo('/', 'top')} />
        ) : currentPath === '/achievements' ? (
          /* Dedicated Achievements Detail Page (100% Focus) */
          <AchievementsDetailed 
            initialSelectedId={getSelectedAchievementId()} 
            onBackToHome={() => navigateTo('/', 'pencapaian')} 
          />
        ) : (
          <>
            {/* Sleek Professional Profile Header */}
            <section id="profil" className="scroll-section">
              <Header />
            </section>

            {/* Compliment Generator Engine */}
            <section id="pujian" className="scroll-section">
              <PraiseGenerator />
            </section>

            {/* Capabilities and Hilarious Absurd Achievements */}
            <section id="pencapaian" className="scroll-section">
              <SkillsAchievements onNavigate={navigateTo} />
            </section>
          </>
        )}

        {/* Professional Verification Footer */}
        <section id="hubungi" className="scroll-section">
          <footer className="resume-footer">
            <p>
              &copy; {new Date().getFullYear()} <span className="footer-highlight">aimanTheGreat</span>. All rights, galaxies, and servers successfully defended.
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Built with React &bull; Optimized for <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Vercel Instant Deployment</span>
            </p>
          </footer>
        </section>
      </main>
    </>
  );
}

export default App;
