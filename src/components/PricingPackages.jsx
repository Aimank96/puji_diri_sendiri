import React, { useState, useEffect } from 'react';
import { playSound } from '../utils/audio';

const PricingPackages = ({ onBackToHome }) => {
  const [cancerPrice, setCancerPrice] = useState('');
  const [cosmicPrice, setCosmicPrice] = useState('');

  // Menjana harga kosmik rawak bertaraf billion ringgit untuk Kemanusiaan & Kosmik
  useEffect(() => {
    const cancerVal = Math.floor(Math.random() * (9000000000 - 3000000000 + 1) + 3000000000);
    const formattedCancer = new Intl.NumberFormat('ms-MY', {
      style: 'currency',
      currency: 'MYR',
      maximumFractionDigits: 0
    }).format(cancerVal);
    setCancerPrice(formattedCancer);

    const cosmicVal = Math.floor(Math.random() * (30000000000 - 10000000000 + 1) + 10000000000);
    const formattedCosmic = new Intl.NumberFormat('ms-MY', {
      style: 'currency',
      currency: 'MYR',
      maximumFractionDigits: 0
    }).format(cosmicVal);
    setCosmicPrice(formattedCosmic);
  }, []);

  const handlePurchase = (packageName) => {
    playSound('praise');
    alert(`Terima kasih kerana memilih Pakej "${packageName}"! Aiman the Great sedang menyahkod transaksi kosmik anda.`);
  };

  // Kesemua 7 Pakej disatukan di bawah 1 grid utama
  const packages = [
    {
      id: 'pkg_dev',
      name: 'Full-Stack Developer',
      service: 'Pembangunan Web & Sistem',
      price: 'RM 85,000',
      period: 'project',
      tagline: 'Pembangunan aplikasi web moden berprestasi tinggi dengan kod ultra-bersih.',
      features: [
        'Pembangunan Frontend responsif menggunakan React / Next.js',
        'Pembinaan API backend yang selamat menggunakan Node.js',
        'Reka bentuk & optimasi database PostgreSQL / MongoDB',
        'Persediaan penyebaran awan (Cloud Deployment) ke AWS / Vercel',
        'Sistem integrasi berterusan CI/CD automatik dengan GitHub',
        'Pematuhan keselamatan gred industri & jaminan kod tanpa pepijat'
      ],
      badge: 'Real IT / Utama',
      btnText: 'Bincang Projek',
      color: 'cyan'
    },
    {
      id: 'pkg_career',
      name: 'Career & Economy Advisor',
      service: 'Bantuan Tambahan Pendapatan',
      price: 'RM 20',
      period: 'session',
      tagline: 'Khas untuk individu berpendapatan RM 5,000 ke bawah. Aiman sedia membantu anda menjana pendapatan sampingan!',
      features: [
        'Eksklusif untuk individu bergaji di bawah RM 5,000 sebulan sahaja',
        'Strategi & pelan tindakan menjana pendapatan sampingan (side income)',
        'Tips memantapkan profil kerjaya & persediaan temuduga profesional',
        'Konsultasi kewangan & pengurusan ekonomi peribadi yang bijak',
        'Bimbingan langsung (1-on-1 coaching) selama 1 jam bersama Aiman',
        'Niat murni Aiman untuk membantu komuniti membina masa depan kukuh'
      ],
      badge: 'Bantuan Komuniti',
      btnText: 'Tingkatkan Pendapatan',
      color: 'cyan'
    },
    {
      id: 'pkg_vocal',
      name: 'Silver Vocalist',
      service: 'Menyanyi di Pentas',
      price: 'RM 50,000',
      period: 'show',
      tagline: 'Menghiburkan tetamu dengan persembahan nyanyian bertaraf platinum.',
      features: [
        'Nyanyian secara langsung 5 lagu kegemaran ramai secara solo',
        'Alunan vokal emas bertaraf platinum ditala pada frekuensi 432Hz',
        'Sesuai untuk persembahan majlis korporat atau makan malam',
        'Percuma 1x encore (nyanyian semula jika diminta penonton)',
        'Sistem bunyi (PA System) premium dilaraskan secara profesional',
        'Interaksi pentas yang bertenaga & menghiburkan penonton'
      ],
      badge: 'Hiburan Premium',
      btnText: 'Tempah Persembahan',
      color: 'gold'
    },
    {
      id: 'pkg_hubby',
      name: 'Family Coordinator',
      service: 'Konsultasi Rumah Tangga',
      price: 'RM 15,000',
      period: 'month',
      tagline: 'Khidmat nasihat menguruskan keharmonian keluarga dengan dedikasi tertinggi.',
      features: [
        'Sesi konsultasi 1-ke-1 cara membahagiakan isteri tercinta',
        'Teknik membancuh susu bayi pada jam 3 pagi berkelajuan tinggi',
        'Pengurusan jadual harian keluarga tanpa pertindihan tarikh penting',
        'Resipi sarapan pagi kegemaran isteri yang lazat & sihat',
        'Analisis emosi keluarga pantas demi mewujudkan suasana ceria',
        'Jaminan kebahagiaan & keharmonian rumah tangga meningkat 200%'
      ],
      badge: 'Penasihat Mithali',
      btnText: 'Mulakan Konsultasi',
      color: 'cyan'
    },
    {
      id: 'pkg_spy',
      name: 'Golden Spy Special',
      service: 'Menyamar & Ceroboh Markas',
      price: 'RM 12,000,000',
      period: 'mission',
      tagline: 'Operasi sulit bertaraf ketenteraan dengan kerahsiaan 100%.',
      features: [
        'Penyusupan taktikal senyap 100% tanpa dikesan radar musuh',
        'Menyelamatkan sandera tebusan atau memulihkan maklumat sulit',
        'Penggunaan gajet perisikan gred ketenteraan yang serba canggih',
        'Sokongan helikopter menyelamat bersiap sedia 24 jam di lokasi',
        'Perlindungan insurans keselamatan perisikan bernilai RM 50 juta',
        'Laporan taktikal pasca-misi disediakan secara rahsia'
      ],
      badge: 'Operasi Sulit',
      btnText: 'Mulakan Misi',
      color: 'purple'
    },
    {
      id: 'pkg_healer',
      name: 'Global Healer',
      service: 'Merawat Kanser Global',
      price: cancerPrice || 'RM 5,000,000,000',
      period: 'lifetime',
      tagline: 'Formulasi terapeutik kanser global hasil simulasi AI Superkomputer demi kesembuhan manusia sejagat.',
      features: [
        'Formulasi ubat kanser 100% berkesan ditala sepenuhnya',
        'Hak cipta ubat dikongsi terbuka demi kesejahteraan sejagat (Lesen Awam)',
        'Penubuhan makmal onkologi global serba lengkap di 5 buah benua',
        'Sijil Penghargaan Kehormat Khas daripada Pertubuhan Kesihatan Sedunia (WHO)',
        'Pengiktirafan rasmi Nobel Prize dalam bidang Fisiologi / Perubatan',
        'Jaminan pemulihan kesihatan global bernilai komunitari tinggi'
      ],
      badge: 'Kemanusiaan',
      btnText: 'Sumbangan Kemanusiaan',
      color: 'gold'
    },
    {
      id: 'pkg_protector',
      name: 'Cosmic Protector',
      service: 'Menyelamatkan Bumi',
      price: cosmicPrice || 'RM 15,000,000,000',
      period: 'seumur hidup',
      tagline: 'Perisai pertahanan planetari berkuasa penuh bagi menghalang perlanggaran meteorit raksasa atau ancaman alien.',
      features: [
        'Pengesanan awal ancaman asteroid menggunakan telepati kuantum',
        'Pengaktifan perisai pelindung planet (Planetary Defense Shield)',
        'Rundingan damai secara diplomatik bersama wakil tamadun luar angkasa',
        'Jaminan bumi kekal di orbit selamat tanpa sebarang perlanggaran',
        'Keahlian kehormat seumur hidup di dalam Avengers Headquarters',
        'Kebolehan memanggil bantuan pertahanan angkasa dalam masa 2.5 saat'
      ],
      badge: 'Kosmik',
      btnText: 'Selamatkan Planet Bumi',
      color: 'purple'
    }
  ];

  return (
    <div className="pricing-page-container fade-in">
      <div className="pricing-header">
        <span className="pricing-pretitle">PELABURAN KOSMIK & KEMANUSIAAN</span>
        <h2 className="pricing-title gold-gradient-text">Pakej Perkhidmatan aimanTheGreat</h2>
        <p className="pricing-subtitle">
          Melabur dalam kepakaran legenda bertaraf kosmik untuk mengubah masa depan anda serta menyelamatkan alam semesta.
        </p>
      </div>

      {/* Grid Utama Menyatukan Kesemua 7 Pakej */}
      <div className="pricing-grid">
        {packages.map((pkg) => (
          <div 
            key={pkg.id} 
            className={`pricing-card glass-card hover-glow border-${pkg.color}`}
          >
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
              className={`pkg-btn btn-${pkg.color}`}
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
