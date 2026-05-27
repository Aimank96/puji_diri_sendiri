import React from 'react';
import { playSound } from '../utils/audio';

const PricingPackages = ({ onBackToHome }) => {
  const handlePurchase = (packageName) => {
    playSound('praise');
    alert(`Terima kasih kerana memilih Pakej "${packageName}"! Aiman the Great sedang menyahkod transaksi kosmik anda.`);
  };

  const packages = [
    {
      id: 'pkg_vocal',
      name: 'Silver Vocalist',
      service: 'Menyanyi di Pentas',
      price: 'RM 50,000',
      period: 'per show',
      tagline: 'Menenangkan jiwa, menstabilkan pelayan.',
      features: [
        '99.8% frekuensi vokal pembasmi stres',
        'Nyanyian 5 lagu hits bertaraf platinum',
        'Mengurangkan compiler warnings semasa persembahan',
        'Percuma 1x encore (nyanyian semula)',
        'Sesuai untuk majlis korporat atau migrasi database'
      ],
      badge: 'Paling Merdu',
      btnText: 'Tempah Persembahan',
      color: 'cyan'
    },
    {
      id: 'pkg_spy',
      name: 'Golden Spy Special',
      service: 'Menyamar & Ceroboh Markas Musuh',
      price: 'RM 12,000,000',
      period: 'per mission',
      tagline: 'Operasi sulit berkelajuan tinggi. Sifar jejak.',
      features: [
        '100% penyusupan senyap tanpa desan radar musuh',
        'Menyamar sebagai blok ulasan (comments) di dalam kod',
        'Sifar log ditinggalkan di dalam Git History',
        'Menyelamatkan token API & pangkalan data tebusan',
        'Sokongan penuh helikopter melarikan diri'
      ],
      badge: 'Operasi Sulit',
      btnText: 'Mulakan Misi',
      color: 'gold'
    },
    {
      id: 'pkg_savior',
      name: 'Cosmic Savior',
      service: 'Merawat Kanser Global',
      price: 'RM 5,000,000,000',
      period: 'lifetime achievement',
      tagline: 'Pelaburan terunggul demi kelangsungan manusia sejagat.',
      features: [
        'Formulasi ubat kanser 100% berkesan untuk dunia',
        'Kod sumber ubat dipublikasikan secara open-source di GitHub',
        'Sijil Penghargaan Khas dari Pertubuhan Bangsa-Bangsa Bersatu',
        'Pengiktirafan Nobel Prize dalam Fisiologi/Perubatan',
        'Keahlian seumur hidup dalam Avengers'
      ],
      badge: 'Paling Laris & Kosmik',
      btnText: 'Selamatkan Dunia',
      color: 'purple',
      popular: true
    }
  ];

  return (
    <div className="pricing-page-container fade-in">
      <div className="pricing-header">
        <span className="pricing-pretitle">PELABURAN KOSMIK</span>
        <h2 className="pricing-title gold-gradient-text">Pakej Perkhidmatan aimanTheGreat</h2>
        <p className="pricing-subtitle">
          Melabur dalam kepakaran legenda bertaraf kosmik untuk mengubah masa depan anda serta menyelamatkan alam semesta.
        </p>
      </div>

      <div className="pricing-grid">
        {packages.map((pkg) => (
          <div 
            key={pkg.id} 
            className={`pricing-card glass-card hover-glow ${pkg.popular ? 'popular-card' : ''} border-${pkg.color}`}
          >
            {pkg.popular && (
              <div className="popular-badge">
                <span>🔥 TERLARIS</span>
              </div>
            )}
            <div className="card-top">
              <span className={`pkg-badge badge-${pkg.color}`}>{pkg.badge}</span>
              <h3 className="pkg-name">{pkg.name}</h3>
              <p className="pkg-service">{pkg.service}</p>
              <div className="pkg-price-wrap">
                <span className="pkg-price">{pkg.price}</span>
                <span className="pkg-period">/{pkg.period}</span>
              </div>
              <p className="pkg-tagline">{pkg.tagline}</p>
            </div>
            
            <div className="card-features">
              <p className="features-title">Ciri-ciri Termasuk:</p>
              <ul>
                {pkg.features.map((feat, idx) => (
                  <li key={idx}>
                    <span className="check-icon">✓</span> {feat}
                  </li>
                ))}
              </ul>
            </div>

            <button 
              className={`pkg-btn btn-${pkg.color} ${pkg.popular ? 'btn-popular' : ''}`}
              onClick={() => handlePurchase(pkg.name)}
            >
              {pkg.btnText}
            </button>
          </div>
        ))}
      </div>

      <div className="pricing-footer-actions">
        <button className="slate-btn" onClick={onBackToHome}>
          ← Kembali Ke Profil Utama
        </button>
      </div>
    </div>
  );
};

export default PricingPackages;
