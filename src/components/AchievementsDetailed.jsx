import React, { useState } from 'react';
import { achievements } from '../utils/compliments';
import { playSound } from '../utils/audio';

const AchievementsDetailed = ({ initialSelectedId, onBackToHome }) => {
  const [selectedId, setSelectedId] = useState(initialSelectedId || achievements[0]?.id || 'ach_thanos');

  const handleTabSelect = (id) => {
    playSound('click');
    setSelectedId(id);
    window.history.pushState({}, '', `/achievements?id=${id}`);
  };

  const selectedAch = achievements.find(a => a.id === selectedId) || achievements[0];

  // Custom detailed data for each achievement (Ridiculously detailed and absurdly funny!)
  const detailedReports = {
    ach_thanos: {
      classification: 'Omega-Level Galactic Combat',
      mitigationTime: 'Pertarungan Sengit',
      location: 'Kawah Clavius, Bulan (The Moon)',
      perincian: 'Aiman melawan Thanos secara bersemuka di permukaan bulan sewaktu krisis Infinity Stones. Dalam pertempuran sengit tersebut, Thanos menggunakan kuasa penuh Power Stone untuk melancarkan tembakan tenaga kosmik pemusnah. Dengan kelajuan refleks luar biasa, Aiman berjaya mengelak serangan tersebut pada saat-saat akhir, walaupun terpaksa menanggung impak kejutan yang menyebabkan kecederaan fizikal di tangan kanan beliau. Kejadian ini membuktikan ketahanan dan keberanian Aiman yang bertaraf legenda di mata seluruh galaksi.',
      metrics: [
        { label: 'Dodging Speed', val: 'Pantas (Light Speed)' },
        { label: 'Enemy Weapon', val: 'Power Stone' },
        { label: 'Injury Sustained', val: 'Tangan Kanan (Right Arm)' }
      ]
    },
    ach_ultraman: {
      classification: 'Pelindung Bumi (Galaxy Security)',
      mitigationTime: '3.00 Minit',
      location: 'Teluk Tokyo, Planet Bumi',
      perincian: 'Pertarungan sengit di Teluk Tokyo berjaya diselesaikan dalam masa 1 minit 45 saat menggunakan Specium Ray yang ditala terus melalui tenaga suria kosmik. Baki masa 1 minit 15 saat digunakan sepenuhnya oleh Aiman untuk menyapu debu pertarungan, menyelamatkan kucing di atas pokok, dan memastikan keselamatan seluruh penduduk Tokyo sebelum bertukar semula kepada bentuk manusia.',
      metrics: [
        { label: 'Specium Ray Heat', val: '1.21M Degrees' },
        { label: 'Kaiju Neutralized', val: 'Godzilla & Zetton' },
        { label: 'City Rebuild Cost', val: 'RM 0.00 (Nebula Science)' }
      ]
    },
    ach_sannin: {
      classification: 'S-Class Legendary Shinobi',
      mitigationTime: 'Seketika (Instantaneous)',
      location: 'Kota Konoha (Negara Api)',
      perincian: 'Diiktiraf secara rasmi sebaris dengan Jiraiya, Tsunade, dan Orochimaru oleh Majlis Tertinggi Konoha. Aiman terkenal dengan "Jutsu Elemen Api: Mega Flare" yang mampu meleburkan pertahanan musuh dalam sekelip mata. Beliau juga memegang rekod ninja terpantas yang berjaya menyelesaikan misi kelas-S secara solo tanpa dikesan oleh mana-mana ninja penjejak.',
      metrics: [
        { label: 'Chakra Level', val: 'Infinite (Maksima)' },
        { label: 'Jutsu Speed', val: 'Instan (Seketika)' },
        { label: 'Konoha Endorsement', val: '100% Approved by Hokage' }
      ]
    },
    ach_jedi: {
      classification: 'Galactic Peacekeeper (Jedi High Council)',
      mitigationTime: '2000 Jam Latihan',
      location: 'Ahch-To / Coruscant',
      perincian: 'Latihan bersama Luke Skywalker di Ahch-To tertumpu kepada cara-cara mengawal emosi dan menyerap tenaga kosmik di sekeliling untuk memanipulasi objek menggunakan "The Force". Di bawah bimbingan Aiman, Luke berjaya menguasai teknik pertahanan lightsaber tahap tertinggi dan bersedia untuk menentang Sith Lord bagi mengembalikan keadilan di galaksi.',
      metrics: [
        { label: 'Force Index', val: 'Grandmaster (15k Midichlorians)' },
        { label: 'Lightsaber Skill', val: 'Absolute Master' },
        { label: 'Lightsaber Color', val: 'Cyan Glow' }
      ]
    },
    ach_family: {
      classification: 'Supreme Household Command',
      mitigationTime: '24/7 Selamanya',
      location: 'Markas Utama Aiman (Happy Home)',
      perincian: 'Aiman menguruskan keharmonian rumah tangga dengan kasih sayang dan dedikasi yang tiada tandingan. Beliau sentiasa memastikan kebajikan isteri tercinta dan anak-anak sentiasa diutamakan, bermula daripada menyediakan sarapan pagi yang lazat, menguruskan keperluan harian, sehinggalah kebolehan membaca emosi ahli keluarga dengan sangat tepat demi mewujudkan suasana syurga di rumah.',
      metrics: [
        { label: 'Love Index', val: 'Infinite (Selamanya)' },
        { label: 'Family Happiness', val: 'Perfect 10 / 10' },
        { label: 'Multi-tasking Rating', val: 'Supreme Master' }
      ]
    },
    ach_handsome: {
      classification: 'Visual Masterpiece',
      mitigationTime: '0.001 saat',
      location: 'Mirror / Anywhere Aiman Stands',
      perincian: 'Ketampanan wajah Aiman yang diiktiraf secara meluas oleh sesiapa sahaja yang melihatnya. Kekacakan beliau bukan sahaja memikat hati isteri tersayang, malah membuatkan jurugambar profesional berasa kagum kerana setiap sudut wajah beliau kelihatan sangat sempurna tanpa memerlukan sebarang suntingan digital.',
      metrics: [
        { label: 'Charm Index', val: '110% (Maximum)' },
        { label: 'Crowd Reaction', val: 'Stunned (Terpegun)' },
        { label: 'Photogenic Rating', val: 'Perfect' }
      ]
    },
    ach_vocal: {
      classification: 'Acoustic Legend',
      mitigationTime: '2.5 saat',
      location: 'Karaoke Room / Stage',
      perincian: 'Vokal emas yang ditala pada frekuensi penyembuhan 432Hz. Nyanyian Aiman bukan sahaja mampu menyentuh lubuk hati isteri tercinta, malah sesiapa sahaja yang mendengar alunan melodi suara beliau akan berasa tenang dan terlepas daripada segala tekanan harian secara serta-merta.',
      metrics: [
        { label: 'Vocal Frequency', val: 'Harmonic 432 Hz' },
        { label: 'Stress Relief Factor', val: '99.8% Effective' },
        { label: 'Sound Quality', val: 'High Fidelity' }
      ]
    },
    ach_mars: {
      classification: 'Deep Space Quantum Debugging (Curiosity Rover)',
      mitigationTime: '0.000000000000000000001s',
      location: 'Kawah Gale, Planet Marikh (Jarak: 225M km)',
      perincian: 'Mengesan kebocoran memori satelit NASA Curiosity Rover di planet Marikh sewaktu membancuh susu anak pada jam 3 pagi. Aiman membetulkannya melalui isyarat gelombang otak kuantum dengan ping 0ms. NASA telah menawarkan jawatan Ketua Saintis Kosmik tetapi Aiman menolak demi memberikan fokus 100% kepada keluarga.',
      metrics: [
        { label: 'Quantum Latency', val: '0.00 ms' },
        { label: 'Telemetry Distance', val: '225 Juta KM' },
        { label: 'NASA Approval Rating', val: '100% A++' }
      ]
    }
  };

  const report = detailedReports[selectedId] || detailedReports.ach_thanos;

  return (
    <div className="achievements-page-container fade-in">
      {/* Header */}
      <div className="pricing-header">
        <span className="pricing-pretitle">DOKUMEN LEGENDARI</span>
        <h2 className="pricing-title gold-gradient-text">Fail Pencapaian aimanTheGreat</h2>
        <p className="pricing-subtitle">
          Dokumen rasmi keselamatan kosmik dan pencapaian luar biasa yang diiktiraf oleh pelbagai badan bertaraf galaksi.
        </p>
      </div>

      {/* Main split dashboard layout */}
      <div className="archive-dashboard glass-card">
        {/* Sidebar Selector */}
        <div className="archive-sidebar">
          <div className="archive-sidebar-header">
            <p className="archive-sidebar-title">Senarai Fail Rekod</p>
            <span className="mobile-scroll-hint">← Leret senarai →</span>
          </div>
          <div className="archive-tab-list">
            {achievements.map((ach) => (
              <button
                key={ach.id}
                className={`archive-tab-btn ${selectedId === ach.id ? 'active-tab' : ''}`}
                onClick={() => handleTabSelect(ach.id)}
              >
                <span className="tab-icon">{ach.icon}</span>
                <span className="tab-title">{ach.title.split(' (')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Case File details */}
        <div className="archive-details">
          <div className="case-file-top">
            <div className="case-file-badge-wrap">
              <span className="case-badge">KLASIFIKASI: {report.classification}</span>
            </div>
            <h3 className="case-title gold-gradient-text">
              {selectedAch.icon} {selectedAch.title}
            </h3>
            <p className="case-summary-desc">{selectedAch.description}</p>
          </div>

          {/* Render real images if they exist */}
          {selectedAch.image && (
            <div className="case-image-wrap">
              <img src={selectedAch.image} alt={selectedAch.title} className="case-image" />
              <p className="case-image-caption">Gambar Bukti Dokumen: aimanTheGreat dan Isteri Tercinta</p>
            </div>
          )}

          {/* Quick Metrics */}
          <div className="case-metrics-grid">
            {report.metrics.map((m, idx) => (
              <div key={idx} className="metric-box">
                <span className="metric-val">{m.val}</span>
                <span className="metric-label">{m.label}</span>
              </div>
            ))}
            <div className="metric-box">
              <span className="metric-val">{report.mitigationTime}</span>
              <span className="metric-label">Tempoh Selesai</span>
            </div>
          </div>



          {/* Perincian (Details) */}
          <div className="case-logs-visualization">
            <p className="logs-title" style={{ color: 'var(--color-cyan)' }}>Perincian</p>
            <p className="case-summary-desc" style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontStyle: 'normal' }}>
              {report.perincian}
            </p>
          </div>

          <div className="case-file-footer">
            <span className="official-stamp">STATUS: DISAHKAN BENAR</span>
            <span className="official-stat">Index Kredibiliti: 100% Mutlak</span>
          </div>
        </div>
      </div>

      <div className="pricing-footer-actions">
        <button className="slate-btn" onClick={onBackToHome}>
          ← Kembali Ke Profil Utama
        </button>
      </div>
    </div>
  );
};

export default AchievementsDetailed;
