import React, { useMemo, useState } from 'react'
import {
  Apple,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  Box,
  Check,
  ChevronRight,
  CircleHelp,
  Coins,
  Gamepad2,
  Leaf,
  Minus,
  PackagePlus,
  Plus,
  RotateCcw,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Users,
  Wallet,
  X,
  Languages,
} from 'lucide-react'
import GameScene from './components/GameScene.jsx'
import { PRODUCTS, formatRupiah } from './data/products.js'
import { CUSTOMERS } from './data/customers.js'

function makeCustomer(inventory) {
  const available = PRODUCTS.filter((product) => (inventory[product.id] ?? 0) > 0)
  if (available.length < 2) return null

  const shuffled = [...available].sort(() => Math.random() - 0.5)
  const chosen = shuffled.slice(0, Math.min(shuffled.length, Math.random() > 0.62 ? 3 : 2))
  const profile = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)]

  return {
    ...profile,
    order: chosen.map((product) => ({
      id: product.id,
      qty: Math.min(inventory[product.id], Math.random() > 0.82 ? 2 : 1),
    })),
  }
}

function StatCard({ icon: Icon, label, value, detail, tone = 'green' }) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <div className="stat-icon"><Icon size={18} strokeWidth={2.3} /></div>
      <div className="stat-copy">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  )
}

function ProductCard({ product, stock, cartQty, canAdd, onAdd, onRestock, money }) {
  const low = stock <= 3
  return (
    <article className="product-card">
      <div className="product-art" style={{ '--fruit-color': product.color }}>
        <span>{product.emoji}</span>
        <span className={`stock-pill ${low ? 'stock-low' : ''}`}>{stock} stok</span>
      </div>
      <div className="product-info">
        <div className="product-arabic" lang="ar" dir="rtl">{product.arabic}</div>
        <div className="product-name-row">
          <strong>{product.name}</strong>
          <span className="product-tag">{product.tag}</span>
        </div>
        <span className="product-price">{money(product.price)} <small>/ buah</small></span>
        <div className="product-actions">
          <button className="add-product" onClick={() => onAdd(product.id)} disabled={!canAdd} title={canAdd ? 'Ambil buah sesuai pesanan' : 'Panggil pelanggan dan pilih buah yang diminta'}>
            <Plus size={14} /> Ambil
          </button>
          <button className="restock-product" onClick={() => onRestock(product.id)} title="Beli stok tambahan 5 buah">
            <PackagePlus size={14} /> +5
          </button>
        </div>
        {cartQty > 0 && <span className="picked-stock">Di keranjang: {cartQty}</span>}
      </div>
    </article>
  )
}

export default function App() {
  const [inventory, setInventory] = useState(() => Object.fromEntries(PRODUCTS.map((product) => [product.id, product.stock])))
  const [cart, setCart] = useState({})
  const [customer, setCustomer] = useState(null)
  const [cash, setCash] = useState(250000)
  const [revenue, setRevenue] = useState(0)
  const [profit, setProfit] = useState(0)
  const [served, setServed] = useState(0)
  const [level, setLevel] = useState(1)
  const [xp, setXp] = useState(20)
  const [toast, setToast] = useState('')
  const [toastKind, setToastKind] = useState('success')
  const [showGuide, setShowGuide] = useState(true)
  const [day, setDay] = useState(1)

  const products = useMemo(
    () => PRODUCTS.map((product) => ({ ...product, stock: inventory[product.id] ?? 0 })),
    [inventory],
  )
  const cartLines = useMemo(
    () => PRODUCTS.filter((product) => cart[product.id]).map((product) => ({ ...product, qty: cart[product.id] })),
    [cart],
  )
  const cartTotal = cartLines.reduce((sum, product) => sum + product.price * product.qty, 0)
  const cartCount = cartLines.reduce((sum, product) => sum + product.qty, 0)
  const customerTotal = customer?.order.reduce((sum, line) => {
    const product = PRODUCTS.find((item) => item.id === line.id)
    return sum + (product?.price ?? 0) * line.qty
  }, 0) ?? 0
  const orderReady = Boolean(customer)
    && customer.order.every((line) => cart[line.id] === line.qty)
    && cartLines.length === customer.order.length
  const nextLevelXp = level * 100
  const progress = Math.min(100, (xp / nextLevelXp) * 100)
  const totalStock = products.reduce((sum, item) => sum + item.stock, 0)

  const notify = (message, kind = 'success') => {
    setToast(message)
    setToastKind(kind)
    window.clearTimeout(window.__fruitopiaToastTimer)
    window.__fruitopiaToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  const addToCart = (id) => {
    const product = PRODUCTS.find((item) => item.id === id)
    if (!product) return
    if (!customer) {
      notify('Panggil pelanggan terlebih dahulu untuk melihat daftar belanjanya.', 'error')
      return
    }
    const requestedLine = customer.order.find((line) => line.id === id)
    if (!requestedLine) {
      notify(`${product.name} tidak ada dalam daftar belanja ${customer.name}.`, 'error')
      return
    }
    const quantityInCart = cart[id] ?? 0
    if (quantityInCart >= requestedLine.qty) {
      notify(`Jumlah ${product.name} sudah sesuai pesanan.`, 'error')
      return
    }
    if (quantityInCart >= (inventory[id] ?? 0)) {
      notify(`Stok ${product.name} tidak mencukupi.`, 'error')
      return
    }
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
    notify(`${product.arabic} ditambahkan ke keranjang.`)
  }

  const toggleOrderItem = (line, checked) => {
    const product = PRODUCTS.find((item) => item.id === line.id)
    if (!product) return
    if (checked) {
      if ((inventory[line.id] ?? 0) < line.qty) {
        notify(`Stok ${product.name} tidak cukup untuk pesanan ini.`, 'error')
        return
      }
      setCart((current) => ({ ...current, [line.id]: line.qty }))
      notify(`${product.arabic} masuk ke keranjang.`)
    } else {
      setCart((current) => {
        const next = { ...current }
        delete next[line.id]
        return next
      })
      notify(`${product.name} dihapus dari keranjang.`)
    }
  }

  const changeCartQty = (id, change) => {
    const requestedLine = customer?.order.find((line) => line.id === id)
    if (!requestedLine) return
    setCart((current) => {
      const nextQty = (current[id] ?? 0) + change
      if (nextQty <= 0) {
        const next = { ...current }
        delete next[id]
        return next
      }
      if (nextQty > requestedLine.qty) {
        notify('Jumlah tidak boleh melebihi pesanan pelanggan.', 'error')
        return current
      }
      if (nextQty > (inventory[id] ?? 0)) {
        notify('Jumlah melebihi stok tersedia.', 'error')
        return current
      }
      return { ...current, [id]: nextQty }
    })
  }

  const callCustomer = () => {
    if (customer) {
      notify('Selesaikan pesanan pelanggan saat ini terlebih dahulu.', 'error')
      return
    }
    const nextCustomer = makeCustomer(inventory)
    if (!nextCustomer) {
      notify('Stok hampir habis. Isi ulang inventaris terlebih dahulu.', 'error')
      return
    }
    setCustomer(nextCustomer)
    setCart({})
    notify(`${nextCustomer.name} datang. Periksa daftar belanja berbahasa Arab.`)
  }

  const restock = (id) => {
    const product = PRODUCTS.find((item) => item.id === id)
    if (!product) return
    const quantity = 5
    const cost = product.cost * quantity
    if (cash < cost) {
      notify(`Saldo belum cukup untuk membeli ${quantity} ${product.name}.`, 'error')
      return
    }
    setCash((value) => value - cost)
    setInventory((current) => ({ ...current, [id]: (current[id] ?? 0) + quantity }))
    notify(`${quantity} ${product.name} berhasil ditambahkan ke stok.`)
  }

  const checkout = () => {
    if (!customer) {
      notify('Panggil pelanggan terlebih dahulu.', 'error')
      return
    }
    if (!orderReady) {
      notify('Centang dan lengkapi semua buah sesuai daftar belanja.', 'error')
      return
    }
    const soldRevenue = cartTotal
    const soldCost = cartLines.reduce((sum, product) => sum + product.cost * product.qty, 0)
    setInventory((current) => {
      const next = { ...current }
      cartLines.forEach((line) => { next[line.id] -= line.qty })
      return next
    })
    setCash((value) => value + soldRevenue)
    setRevenue((value) => value + soldRevenue)
    setProfit((value) => value + soldRevenue - soldCost)
    setServed((value) => value + 1)
    const earnedXp = xp + 35
    if (earnedXp >= nextLevelXp) {
      setLevel((value) => value + 1)
      setXp(earnedXp - nextLevelXp)
      notify(`Pesanan berhasil! Level naik menjadi ${level + 1}.`)
    } else {
      setXp(earnedXp)
      notify(`Pesanan ${customer.name} berhasil dibayar. +35 XP`)
    }
    setCart({})
    setCustomer(null)
  }

  const nextDay = () => {
    if (customer) {
      notify('Selesaikan pesanan pelanggan sebelum menutup hari.', 'error')
      return
    }
    setDay((value) => value + 1)
    setRevenue(0)
    setServed(0)
    setCart({})
    notify(`Hari ke-${day + 1} dimulai. Semangat membuka toko!`)
  }

  const clearCart = () => setCart({})

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark"><Apple size={24} fill="currentColor" strokeWidth={1.8} /></div>
          <div className="brand-text">
            <strong>fruitopia<span>.</span></strong>
            <small>ARABIC FRUIT SHOP SIMULATOR</small>
          </div>
        </div>
        <div className="topbar-center">
          <span className="open-indicator"><i /> TOKO BUKA</span>
          <span className="day-label">HARI {String(day).padStart(2, '0')}</span>
          <span className="weather-label">{CUSTOMERS.length} pelanggan berkeliling</span>
        </div>
        <div className="topbar-actions">
          <div className="wallet-chip"><Coins size={17} /><span>{formatRupiah(cash)}</span></div>
          <button className="icon-button" aria-label="Panduan" onClick={() => setShowGuide((value) => !value)}><CircleHelp size={19} /></button>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><Sparkles size={14} /> TOKO BUAH IMPIANMU</div>
            <h1>Selamat datang di <span>Fruitopia!</span></h1>
            <p>Layani pelanggan yang berkeliling, baca pesanan bahasa Arab, dan kumpulkan keuntungan.</p>
          </div>
          <div className="level-card">
            <div className="level-badge"><Leaf size={17} /> LVL {level}</div>
            <div className="level-progress-copy"><span>PROGRESS TOKO</span><b>{xp} / {nextLevelXp} XP</b></div>
            <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Statistik toko">
          <StatCard icon={Wallet} label="Saldo toko" value={formatRupiah(cash)} detail="Modal + hasil penjualan" tone="green" />
          <StatCard icon={TrendingUp} label="Omzet hari ini" value={formatRupiah(revenue)} detail={revenue > 0 ? 'Pendapatan penjualan' : 'Belum ada penjualan'} tone="orange" />
          <StatCard icon={Users} label="Pelanggan dilayani" value={served.toString()} detail="Hari ini" tone="blue" />
          <StatCard icon={ArrowUpRight} label="Estimasi laba" value={formatRupiah(profit)} detail="Akumulasi margin penjualan" tone="purple" />
        </section>

        <div className="workspace">
          <section className="scene-panel panel-surface">
            <div className="scene-heading">
              <div>
                <div className="section-kicker"><span className="live-dot" /> LIVE GAME VIEW</div>
                <h2>Area Toko <span className="scene-subtitle">/ Pelanggan berjalan 3D</span></h2>
              </div>
              <div className="scene-tools">
                <span className="scene-chip"><Gamepad2 size={14} /> SIMULATOR</span>
                <span className="scene-chip muted-chip"><span className="orbit-dot" /> DRAG UNTUK PUTAR</span>
              </div>
            </div>
            <div className="scene-viewport">
              <GameScene products={products} onSelectProduct={addToCart} activeCustomerId={customer?.id ?? null} />
              <div className="scene-overlay scene-overlay-top">
                <span><Store size={14} /> FRUITOPIA MARKET</span>
                <span className="scene-rating"><Sparkles size={13} /> {CUSTOMERS.length} pelanggan aktif</span>
              </div>
              <div className="scene-overlay scene-overlay-bottom">
                <div className="scene-tip-icon"><ShoppingBag size={17} /></div>
                <div><b>Jelajahi tokomu</b><small>Klik buah di rak atau centang daftar belanja pelanggan.</small></div>
              </div>
              <div className={`customer-bubble ${customer ? 'customer-bubble-active' : ''}`}>
                <span className="bubble-avatar">{customer ? customer.name.slice(0, 1) : CUSTOMERS.length}</span>
                <div>
                  <b>{customer ? `${customer.name} menuju kasir` : 'Pelanggan sedang berkeliling'}</b>
                  <small>{customer ? 'Sedang menunggu buah sesuai daftar belanja.' : 'Panggil salah satu pelanggan untuk memulai transaksi.'}</small>
                </div>
              </div>
            </div>
            <div className="scene-footer">
              <div className="interaction-hint"><span className="keycap">DRAG</span> Putar kamera <span className="hint-divider" /> <span className="keycap">SCROLL</span> Zoom <span className="hint-divider" /> <span className="keycap">KLIK</span> Ambil buah</div>
              <button className="end-day-button" onClick={nextDay}><RotateCcw size={15} /> Hari berikutnya</button>
            </div>
          </section>

          <aside className="management-column">
            <section className="customer-panel panel-surface">
              <div className="panel-title-row">
                <div><div className="section-kicker">CUSTOMER SERVICE</div><h2>Daftar belanja pelanggan</h2></div>
                <div className={`customer-status ${customer ? 'status-waiting' : ''}`}><i /> {customer ? 'Berbelanja' : 'Berkeliling'}</div>
              </div>
              {customer ? (
                <>
                  <div className="customer-profile">
                    <div className="customer-avatar" style={{ background: `linear-gradient(145deg, ${customer.shirt}, ${customer.pants})` }}>{customer.name.slice(0, 1)}</div>
                    <div className="customer-details"><b>{customer.name}</b><span>Pelanggan · {customer.mood}</span></div>
                    <span className="customer-smile">☺</span>
                  </div>
                  <div className="customer-speech">
                    <span className="speech-label">UCAPAN PELANGGAN</span>
                    <b lang="ar" dir="rtl">مَرْحَبًا! أُرِيدُ شِرَاءَ هَذِهِ الْفَوَاكِهِ.</b>
                    <small>Halo! Saya ingin membeli buah-buahan ini.</small>
                  </div>
                  <div className="order-instruction"><Languages size={14} /> Centang buah yang diminta pelanggan:</div>
                  <div className="order-list">
                    {customer.order.map((line) => {
                      const product = PRODUCTS.find((item) => item.id === line.id)
                      const picked = cart[line.id] ?? 0
                      const isChecked = picked === line.qty
                      return (
                        <label className={`order-line order-check-label ${isChecked ? 'order-line-picked' : ''}`} key={line.id}>
                          <span className="order-fruit">{product.emoji}</span>
                          <span className="order-item-copy">
                            <b className="order-arabic" lang="ar" dir="rtl">{product.arabic}</b>
                            <span className="order-indonesian">{product.name} · {line.qty} buah</span>
                            <small>{formatRupiah(product.price)} / buah · Subtotal {formatRupiah(product.price * line.qty)}</small>
                          </span>
                          <input
                            className="order-checkbox"
                            type="checkbox"
                            checked={isChecked}
                            onChange={(event) => toggleOrderItem(line, event.target.checked)}
                            aria-label={`Pilih ${product.name}, ${line.qty} buah`}
                          />
                        </label>
                      )
                    })}
                  </div>
                  <div className="order-total"><span>Total daftar belanja</span><b>{formatRupiah(customerTotal)}</b></div>
                  <div className="order-progress"><span>{customer.order.filter((line) => cart[line.id] === line.qty).length} dari {customer.order.length} jenis buah dipilih</span><div><i style={{ width: `${(customer.order.filter((line) => cart[line.id] === line.qty).length / customer.order.length) * 100}%` }} /></div></div>
                </>
              ) : (
                <div className="empty-customer">
                  <div className="empty-customer-icon"><Users size={23} /></div>
                  <b>{CUSTOMERS.length} pelanggan sedang berkeliling</b>
                  <span>Pilih tombol di bawah untuk melayani salah satu pelanggan dan melihat daftar belanjanya.</span>
                </div>
              )}
              <button className="customer-button" onClick={callCustomer} disabled={Boolean(customer)}>
                <Users size={16} /> {customer ? 'Selesaikan pesanan terlebih dahulu' : 'Panggil pelanggan'} <ChevronRight size={16} />
              </button>
            </section>

            <section className="cart-panel panel-surface">
              <div className="panel-title-row cart-heading-row">
                <div><div className="section-kicker">CHECKOUT COUNTER</div><h2><ShoppingCart size={18} /> Keranjang belanja</h2></div>
                <span className="cart-count">{cartCount} item</span>
              </div>
              {cartLines.length ? (
                <div className="cart-lines">
                  {cartLines.map((line) => (
                    <div className="cart-line" key={line.id}>
                      <span className="cart-fruit">{line.emoji}</span>
                      <div className="cart-line-copy">
                        <b lang="ar" dir="rtl">{line.arabic}</b>
                        <small>{line.name} · {formatRupiah(line.price)} / buah</small>
                      </div>
                      <div className="qty-control">
                        <button onClick={() => changeCartQty(line.id, -1)} aria-label={`Kurangi ${line.name}`}><Minus size={12} /></button>
                        <b>{line.qty}</b>
                        <button onClick={() => changeCartQty(line.id, 1)} aria-label={`Tambah ${line.name}`}><Plus size={12} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-cart"><ShoppingBag size={20} /><span>Centang daftar belanja pelanggan untuk mengambil buah.</span></div>
              )}
              <div className="cart-total-row"><span>Total pembayaran</span><b>{formatRupiah(cartTotal)}</b></div>
              <div className="checkout-actions">
                <button className="clear-cart-button" onClick={clearCart} disabled={!cartCount}><X size={14} /> Kosongkan</button>
                <button className={`checkout-button ${orderReady ? 'checkout-ready' : ''}`} onClick={checkout} disabled={!orderReady}><Banknote size={16} /> Bayar & layani</button>
              </div>
              {customer && !orderReady && <p className="checkout-note">Centang semua buah yang diminta untuk membuka kasir.</p>}
              {customer && orderReady && <p className="checkout-success-note"><Check size={13} /> Pesanan lengkap. Pelanggan siap membayar.</p>}
            </section>

            <section className="inventory-panel panel-surface">
              <div className="panel-title-row inventory-heading-row">
                <div><div className="section-kicker">FRESH DAILY · أَسْمَاءُ الْفَوَاكِهِ</div><h2><Box size={18} /> Inventaris buah</h2></div>
                <span className="inventory-count">{totalStock} stok</span>
              </div>
              <div className="inventory-grid">
                {products.map((product) => {
                  const requestedLine = customer?.order.find((line) => line.id === product.id)
                  const canAdd = Boolean(customer && requestedLine && (cart[product.id] ?? 0) < requestedLine.qty && product.stock > (cart[product.id] ?? 0))
                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      stock={product.stock}
                      cartQty={cart[product.id] ?? 0}
                      canAdd={canAdd}
                      onAdd={addToCart}
                      onRestock={restock}
                      money={formatRupiah}
                    />
                  )
                })}
              </div>
              <div className="restock-hint"><PackagePlus size={14} /> Isi ulang +5 buah · biaya sesuai harga modal.</div>
            </section>
          </aside>
        </div>

        <footer className="footer-note">
          <div><span className="footer-brand"><Leaf size={14} /> fruitopia.</span> Belajar bahasa Arab sambil bermain simulasi toko buah.</div>
          <span>Jumlah stok tersedia: {totalStock} buah</span>
        </footer>
      </main>

      {showGuide && (
        <div className="guide-card">
          <button className="guide-close" onClick={() => setShowGuide(false)} aria-label="Tutup panduan"><X size={14} /></button>
          <div className="guide-icon"><Sparkles size={17} /></div>
          <div><b>Cara bermain</b><p>1. Amati pelanggan yang berjalan di toko. 2. Panggil pelanggan. 3. Baca nama buah bahasa Arab dan centang semua pesanannya. 4. Tekan <strong>Bayar & layani</strong>.</p></div>
        </div>
      )}

      {toast && <div className={`toast toast-${toastKind}`}><span>{toastKind === 'error' ? <X size={16} /> : <BadgeCheck size={16} />}</span>{toast}</div>}
    </div>
  )
}
