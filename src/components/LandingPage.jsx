import React, { useState } from 'react'
import { PRODUCTS, formatRupiah } from '../data/products.js'

export function LandingPage({ onStart, onVocabulary }) {
  const [panel, setPanel] = useState('')

  return (
    <main className="landing-screen">
      <div className="landing-glow landing-glow-one" />
      <div className="landing-glow landing-glow-two" />
      <header className="landing-topbar">
        <div className="landing-brand"><span className="landing-brand-icon">🍎</span><span>FRUITOPIA<small>ARABIC MARKET SIMULATOR</small></span></div>
        <div className="landing-top-pill"><span className="landing-live-dot" /> GAME EDUKASI 3D</div>
      </header>

      <section className="landing-hero">
        <div className="landing-copy">
          <div className="landing-kicker">مَرْحَبًا بِكُمْ فِي سُوقِ الْفَوَاكِهِ</div>
          <h1>Belanja, Layani,<br /><span>Belajar Bahasa Arab!</span></h1>
          <p className="landing-description">Kelola supermarket buah 3D, temui pelanggan, penuhi daftar belanja, dan praktikkan percakapan bahasa Arab dari rak sampai kasir.</p>
          <div className="landing-actions">
            <button className="landing-play-button" onClick={onStart}><span>▶</span> MULAI BERMAIN</button>
            <button className="landing-secondary-button" onClick={() => setPanel('modes')}>PILIH MODE <span>⌄</span></button>
          </div>
          <div className="landing-shortcuts">
            <button onClick={onVocabulary}><span>📚</span> Kosakata Buah</button>
            <button onClick={() => setPanel('guide')}><span>🎮</span> Cara Bermain</button>
          </div>
          <div className="landing-feature-row">
            <div><b>🛒</b><span>Simulator toko 3D</span></div>
            <div><b>🗣️</b><span>Dialog bahasa Arab</span></div>
            <div><b>🍇</b><span>10 buah untuk dipelajari</span></div>
          </div>
        </div>

        <div className="landing-art-wrap">
          <div className="landing-art-badge badge-top">✨ SIMULASI SUPERMARKET</div>
          <div className="landing-art-frame">
            <img src="/supermarket-sort-landing.webp" alt="Referensi tampilan menu game supermarket" />
            <div className="landing-art-overlay">
              <span>FRUITOPIA MARKET</span>
              <b>READY TO SHOP?</b>
              <small>اِبْدَأِ التَّسَوُّقَ الآنَ</small>
            </div>
          </div>
          <div className="landing-art-badge badge-bottom">🍏 Fresh fruit · Happy customers</div>
          <div className="landing-floating-fruit fruit-one">🍊</div>
          <div className="landing-floating-fruit fruit-two">🍌</div>
          <div className="landing-floating-fruit fruit-three">🍓</div>
        </div>
      </section>

      <footer className="landing-footer"><span>© FRUITOPIA ARABIC MARKET</span><span>LEARN ARABIC THROUGH PLAY</span></footer>

      {panel && (
        <div className="landing-modal-backdrop" role="presentation" onClick={() => setPanel('')}>
          <section className="landing-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <button className="landing-modal-close" onClick={() => setPanel('')} aria-label="Tutup">×</button>
            {panel === 'modes' ? (
              <>
                <span className="landing-modal-kicker">PILIH PENGALAMAN</span>
                <h2>Mau bermain mode apa?</h2>
                <div className="landing-mode-grid">
                  <button onClick={onStart}><b>🛒</b><strong>Simulator Toko</strong><small>Jelajahi toko, layani pelanggan, dan proses pembayaran.</small><span>MAIN SEKARANG →</span></button>
                  <button onClick={onVocabulary}><b>📚</b><strong>Belajar Kosakata</strong><small>Pelajari nama buah Arab, arti, dan harga satuannya.</small><span>BUKA KOSAKATA →</span></button>
                  <button onClick={onStart}><b>🗣️</b><strong>Latihan Percakapan</strong><small>Praktikkan dialog pembeli dan penjual saat bermain.</small><span>MULAI LATIHAN →</span></button>
                </div>
              </>
            ) : (
              <>
                <span className="landing-modal-kicker">PANDUAN SINGKAT</span>
                <h2>Bagaimana cara bermain?</h2>
                <ol className="landing-guide-list">
                  <li><b>Masuk ke toko.</b> Klik Mulai Bermain untuk membuka supermarket 3D.</li>
                  <li><b>Sapa pelanggan.</b> Ikuti dialog Arab pembeli dan penjual pada panel layanan.</li>
                  <li><b>Penuhi pesanan.</b> Perhatikan daftar belanja Arab, lalu centang buah atau klik buah pada rak.</li>
                  <li><b>Antar ke kasir.</b> Setelah pesanan lengkap, lanjutkan dialog harga dan pembayaran.</li>
                  <li><b>Kembangkan toko.</b> Gunakan hasil penjualan untuk menambah stok dan menaikkan level.</li>
                </ol>
                <button className="landing-play-button modal-play" onClick={onStart}>MULAI BERMAIN →</button>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  )
}

export function VocabularyPage({ onBack }) {
  return (
    <main className="vocabulary-screen">
      <header className="vocabulary-header">
        <button onClick={onBack}>← KEMBALI</button>
        <div><span>قَائِمَةُ الْفَوَاكِهِ</span><h1>Kamus Buah Fruitopia</h1><p>Kenali nama buah dalam bahasa Arab sebelum melayani pelanggan.</p></div>
        <span className="vocabulary-count">{PRODUCTS.length} KOSAKATA</span>
      </header>
      <section className="vocabulary-grid">
        {PRODUCTS.map((product, index) => (
          <article className="vocabulary-card" key={product.id}>
            <span className="vocabulary-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="vocabulary-emoji">{product.emoji}</span>
            <b dir="rtl" lang="ar">{product.arabic}</b>
            <strong>{product.name}</strong>
            <small>{formatRupiah(product.price)} / buah</small>
          </article>
        ))}
      </section>
      <div className="vocabulary-bottom"><span>Tip: baca tulisan Arab dari kanan ke kiri.</span><button onClick={onBack}>LANJUT KE TOKO →</button></div>
    </main>
  )
}
