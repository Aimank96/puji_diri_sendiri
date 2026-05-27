import React from 'react';
import { achievements } from '../utils/compliments';
import { playSound } from '../utils/audio';

const SkillsAchievements = ({ onNavigate }) => {
  const handleAchievementClick = (id) => {
    playSound('unlock');
    if (onNavigate) {
      onNavigate(`/achievements?id=${id}`);
    }
  };

  const skills = [
    { name: 'Full-Stack Web Engineering', level: 100, label: 'Pixel-Perfect Codes' },
    { name: 'Bugs Terminated (Visual Gaze Debugging)', level: 100, label: 'Instantaneous' },
    { name: 'Ketampanan Visual (Handsomeness)', level: 110, label: 'Wife-Approved (11/10)' },
    { name: 'Suara Merdu (Vocal Synthesis)', level: 120, label: '99.8% Stress-Relieving' },
    { name: 'Household Leadership (Husband & Father State)', level: 1000, label: 'Supreme Multi-tasking' }
  ];

  return (
    <div className="stats-achievements-container">
      {/* Power Stats Section */}
      <section className="skills-section glass-card">
        <h3 className="section-title gold-gradient-text">Statistik Kuasa Pembangun (Power Stats)</h3>
        <p className="section-desc">Hasil audit rasmi ke atas kebolehan koding dan peribadi Aiman the Greate.</p>
        
        <div className="skills-grid">
          {skills.map((skill, index) => {
            // Cap visual percentage bar at 100 for layout but show actual number
            const displayPercentage = Math.min(100, skill.level / 10);
            const isCrazySkill = skill.level > 100;
            return (
              <div key={index} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-label text-gold">{skill.label}</span>
                </div>
                <div className="skill-bar-container">
                  <div 
                    className="skill-bar-progress" 
                    style={{ width: `${isCrazySkill ? 100 : displayPercentage * 10}%` }}
                  >
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Absurd Achievements Grid */}
      <section className="achievements-section">
        <h3 className="section-title gold-gradient-text">Laporan Pencapaian Legenda (Official Achievements)</h3>
        <p className="section-desc">Pencapaian luar biasa yang diiktiraf oleh pelbagai badan bertaraf galaksi. (Klik kad untuk dengar kesan bunyi/SFX)</p>

        <div className="achievements-grid">
          {achievements.map((ach) => {
            // Custom verifiers to make it look official
            let verifier = "Verified by Universe Administration";
            if (ach.id === 'ach_ultraman') verifier = "Verified by Nebula M78 & Earth Defense Force";
            if (ach.id === 'ach_handsome') verifier = "Verified by Bathroom Mirror & Loving Wife";
            if (ach.id === 'ach_family') verifier = "Verified by Family Happiness Index Council";
            if (ach.id === 'ach_vocal') verifier = "Verified by Malaysian Choir & Git Merge Committee";
            if (ach.id === 'ach_mars') verifier = "Verified by NASA Jet Propulsion Lab";
            if (ach.id === 'ach_sannin') verifier = "Verified by Hokage Council & Konoha Shinobi Union";
            if (ach.id === 'ach_jedi') verifier = "Verified by Jedi High Council & Galactic Senate";
            if (ach.id === 'ach_thanos') verifier = "Verified by Avengers Headquarters & S.H.I.E.L.D.";

            return (
              <div 
                key={ach.id} 
                className="achievement-card glass-card hover-glow"
                onClick={() => handleAchievementClick(ach.id)}
              >
                {ach.image && (
                  <div className="achievement-image-container">
                    <img src={ach.image} alt={ach.title} className="achievement-image" />
                  </div>
                )}
                <div className="achievement-content-wrap">
                  <div className="achievement-icon-box">
                    <span className="achievement-icon">{ach.icon}</span>
                  </div>
                  <h4 className="achievement-title text-gold">{ach.title}</h4>
                  <p className="achievement-desc">{ach.description}</p>
                  
                  <div className="achievement-footer">
                    <span className="achievement-stat">{ach.stat}</span>
                    <span className="achievement-verifier">{verifier}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default SkillsAchievements;
