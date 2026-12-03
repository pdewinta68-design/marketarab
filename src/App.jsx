import React, { useEffect, useMemo, useState } from 'react'
import {
  Apple,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BookOpen,
  Box,
  Calculator,
  ClipboardList,
  Check,
  ChevronRight,
  CircleHelp,
  Coins,
  Leaf,
  Minus,
  Trophy,
  PackagePlus,
  Plus,
  RotateCcw,
  ScanLine,
  MessageCircle,
  Volume2,
  VolumeX,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Store,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import GameScene from './components/GameScene.jsx'
import SceneErrorBoundary from './components/SceneErrorBoundary.jsx'
import { CUSTOMERS } from './data/customers.js'
import { PRODUCTS, formatRupiah } from './data/products.js'

const INITIAL_INVENTORY = Object.fromEntries(PRODUCTS.map((product) => [product.id, product.stock]))
const CASH_DENOMINATIONS = [500, 1000, 2000, 5000, 10000, 20000, 50000, 100000]

const GAME_SLIDES = [
  { id: 'mission', label: 'Misi pelanggan', short: 'Misi', icon: ClipboardList },
  { id: 'market', label: 'Jelajahi toko', short: 'Toko 3D', icon: Store },
  { id: 'checkout', label: 'Kasir & pembayaran', short: 'Kasir', icon: ScanLine },
  { id: 'learn', label: 'Belajar Arab + matematika', short: 'Belajar', icon: BookOpen },
  { id: 'results', label: 'Hasil belajar', short: 'Hasil', icon: Trophy },
]

const LESSON_ROUNDS = [
  {
    customer: 'Sarah', emoji: '👧🏻',
    arabic: 'مَرْحَبًا، أَنَا سَارَةُ. أُرِيدُ تُفَّاحَةً وَمَوْزًا. أَضَعُهُمَا فِي السَّلَّةِ.',
    items: [{ id: 'apple', qty: 1 }, { id: 'banana', qty: 1 }],
  },
  {
    customer: 'Ahmad', emoji: '👦🏻',
    arabic: 'أَنَا أَحْمَدُ. أَشْتَرِي بُرْتُقَالَتَيْنِ وَعِنَبًا. أُحِبُّ الْفَوَاكِهَ الطَّازَجَةَ.',
    items: [{ id: 'orange', qty: 2 }, { id: 'grape', qty: 1 }],
  },
  {
    customer: 'Nadia', emoji: '👩🏻',
    arabic: 'نَادِيَا تُرِيدُ بِطِّيخًا وَأَنَانَاسًا. تَضَعُ الْفَوَاكِهَ فِي عَرَبَةِ التَّسَوُّقِ.',
    items: [{ id: 'watermelon', qty: 1 }, { id: 'pineapple', qty: 1 }],
  },
  {
    customer: 'Bima', emoji: '🧑🏻',
    arabic: 'يُرِيدُ بِيمَا مَانْجُو وَلَيْمُونَتَيْنِ. يَسْأَلُ عَنِ السِّعْرِ قَبْلَ الدَّفْعِ.',
    items: [{ id: 'mango', qty: 1 }, { id: 'lemon', qty: 2 }],
  },
  {
    customer: 'Alya', emoji: '👧🏽',
    arabic: 'أَلْيَا تَشْتَرِي فَرَاوِلَتَيْنِ وَكُمَّثْرَى. ثُمَّ تَدْفَعُ الْحِسَابَ وَتَأْخُذُ الْبَاقِيَ.',
    items: [{ id: 'strawberry', qty: 2 }, { id: 'pear', qty: 1 }],
  },
]

function makeCustomer(inventory, missionLevel = 1, profileOverride = null) {
  const available = PRODUCTS.filter((product) => (inventory[product.id] ?? 0) > 0)
  if (!available.length) return null

  const profile = profileOverride ?? CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)]
  const targetCount = Math.min(4, 2 + Math.floor((missionLevel - 1) / 2))
  const count = Math.min(available.length, targetCount)
  const chosen = [...available].sort(() => Math.random() - 0.5).slice(0, count)

  return {
    id: profile.id,
    name: profile.name,
    mood: profile.mood,
    skin: profile.skin,
    hair: profile.hair,
    shirt: profile.shirt,
    pants: profile.pants,
    bag: profile.bag,
    missionLevel,
    order: chosen.map((product) => ({
      id: product.id,
      qty: Math.min(inventory[product.id], missionLevel >= 4 && Math.random() > 0.62 ? 2 : 1),
    })),
  }
}

function createCustomerLineup(inventory) {
  const shuffled = [...CUSTOMERS].sort(() => Math.random() - 0.5)
  return {
    active: makeCustomer(inventory, 1, shuffled[0]),
    queue: shuffled.slice(1).map((profile) => makeCustomer(inventory, 1, profile)).filter(Boolean),
  }
}

function speakArabicSequence(lines) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return false
  const speech = window.speechSynthesis
  speech.cancel()
  const arabicVoices = speech.getVoices().filter((voice) => voice.lang?.toLowerCase().startsWith('ar'))
  const queue = lines.filter(Boolean)
  let index = 0
  const speakNext = () => {
    if (index >= queue.length) return
    const speakerIndex = index % 2
    const utterance = new window.SpeechSynthesisUtterance(queue[index++])
    utterance.lang = arabicVoices[speakerIndex]?.lang || arabicVoices[0]?.lang || 'ar-SA'
    if (arabicVoices.length) utterance.voice = arabicVoices[speakerIndex] ?? arabicVoices[0]
    utterance.rate = speakerIndex === 0 ? 0.9 : 0.84
    utterance.pitch = speakerIndex === 0 ? 1.08 : 0.92
    utterance.onend = () => window.setTimeout(speakNext, 180)
    speech.speak(utterance)
  }
  speakNext()
  return true
}

function toArabicDigits(value) {
  return String(value).replace(/[0-9]/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)])
}

function buildCustomerDialogue(customer, total, step, orderReady, cashTendered = 0, cashierOpen = false) {
  if (!customer) return null
  const lines = customer.order.map((line) => PRODUCTS.find((product) => product.id === line.id)).filter(Boolean)
  const arabicAccusative = {
    apple: 'تُفَّاحًا', banana: 'مَوْزًا', orange: 'بُرْتُقَالًا', strawberry: 'فَرَاوِلَةً',
    grape: 'عِنَبًا', watermelon: 'بِطِّيخًا', pineapple: 'أَنَانَاسًا', mango: 'مَانْجُو',
    lemon: 'لَيْمُونًا', pear: 'كُمَّثْرَى',
  }
  const arabicItems = lines.map((product) => arabicAccusative[product.id] ?? product.arabic).join(' وَ')
  const change = Math.max(0, cashTendered - total)
  const enoughCash = cashTendered >= total && total > 0

  const turns = {
    greeting: {
      buyerArabic: 'السَّلَامُ عَلَيْكُمْ',
      sellerArabic: 'وَعَلَيْكُمُ السَّلَامُ، أَهْلًا وَسَهْلًا!',
      actionLabel: 'Balas salam',
      actionDisabled: false,
    },
    request: {
      buyerArabic: `أُرِيدُ ${arabicItems} مِنْ فَضْلِكَ.`,
      sellerArabic: 'بِكُلِّ سُرُورٍ، سَأُسَاعِدُكَ فِي الْبَحْثِ عَنْهَا.',
      actionLabel: 'Bantu pelanggan berbelanja',
      actionDisabled: false,
    },
    shopping: {
      buyerArabic: 'هَلْ تُسَاعِدُنِي فِي الْعُثُورِ عَلَى هٰذِهِ الْفَوَاكِهِ؟',
      sellerArabic: 'تَفَضَّلْ، اخْتَرِ الْفَوَاكِهَ مِنْ قَائِمَةِ التَّسَوُّقِ.',
      actionLabel: orderReady ? 'Pesanan lengkap' : 'Pilih buah pada daftar belanja',
      actionDisabled: !orderReady,
    },
    price: {
      buyerArabic: 'كَمِ الْحِسَابُ؟',
      sellerArabic: `الْمَجْمُوعُ ${toArabicDigits(total)} رُوبِيَّةٍ.`,
      actionLabel: 'Sampaikan total harga',
      actionDisabled: false,
    },
    payment: {
      buyerArabic: 'تَفَضَّلْ، هٰذَا مَبْلَغُ الْحِسَابِ.',
      sellerArabic: enoughCash
        ? `شُكْرًا، وَهٰذَا بَاقِي مَبْلَغِكَ ${toArabicDigits(change)} رُوبِيَّةٍ.`
        : 'شُكْرًا، سَأَعُدُّ النُّقُودَ وَأَتَأَكَّدُ مِنَ الْمَبْلَغِ.',
      actionLabel: cashierOpen ? 'Kasir aktif · masukkan uang pembayaran' : 'Mulai mini game kasir',
      actionDisabled: cashierOpen,
    },
  }
  return turns[step] ?? turns.greeting
}

function RevenueTrendIcon({ size = 18, strokeWidth = 2.3 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 17.5 9 11.5l4 4L21 7.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 7.5H21V13" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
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

function ProductCard({ product, stock, cartQty, requestedQty, onAdd, onRestock, money }) {
  const low = stock <= 3
  const requested = requestedQty > 0
  const fullyPicked = requested && cartQty === requestedQty
  const cannotAdd = !requested || stock <= cartQty || cartQty >= requestedQty

  return (
    <article className="product-card">
      <div className="product-art" style={{ '--fruit-color': product.color }}>
        <span role="img" aria-label={product.name}>{product.emoji}</span>
        <span className={`stock-pill ${low ? 'stock-low' : ''}`}>{stock} stok</span>
      </div>
      <div className="product-info">
        <div className="product-arabic" lang="ar" dir="rtl">{product.arabic}</div>
        <div className="product-name-row">
          <strong>{product.name}</strong>
          <span className="product-tag">{product.tag}</span>
        </div>
        <span className="product-price">{money(product.price)} <small>/ buah</small></span>
        {requested && <small className="picked-stock">Pesanan: {cartQty}/{requestedQty} buah</small>}
        <div className="product-actions">
          <button className="add-product" onClick={() => onAdd(product.id)} disabled={cannotAdd} title="Pilih buah sesuai pesanan">
            {fullyPicked ? <Check size={13} /> : <Plus size={13} />}
            {fullyPicked ? 'Sudah diambil' : requested ? 'Ambil buah' : 'Tidak dipesan'}
          </button>
          <button className="restock-product" onClick={() => onRestock(product.id)} title="Tambah stok 5 buah">
            <PackagePlus size={14} /> +5
          </button>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY)
  const [cart, setCart] = useState({})
  const [initialLineup] = useState(() => createCustomerLineup(INITIAL_INVENTORY))
  const [customer, setCustomer] = useState(initialLineup.active)
  const [customerQueue, setCustomerQueue] = useState(initialLineup.queue)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [cashierOpen, setCashierOpen] = useState(false)
  const [scannedItems, setScannedItems] = useState([])
  const [cashTendered, setCashTendered] = useState(0)
  const [cashInput, setCashInput] = useState('0')
  const [showDayReport, setShowDayReport] = useState(false)
  const [daySummary, setDaySummary] = useState(null)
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
  const [dialogueStep, setDialogueStep] = useState('greeting')
  const [storeLayout, setStoreLayout] = useState('layout1')
  const [activeSlide, setActiveSlide] = useState('mission')
  const [learningRound, setLearningRound] = useState(1)
  const [learningScanned, setLearningScanned] = useState([])
  const [learningAnswer, setLearningAnswer] = useState(null)
  const [learningFeedback, setLearningFeedback] = useState('idle')
  const [learningScore, setLearningScore] = useState(0)

  const products = useMemo(
    () => PRODUCTS.map((product) => ({ ...product, stock: inventory[product.id] ?? 0 })),
    [inventory],
  )
  const requestedItems = useMemo(
    () => Object.fromEntries((customer?.order ?? []).map((line) => [line.id, line.qty])),
    [customer],
  )
  const cartLines = useMemo(
    () => PRODUCTS.filter((product) => cart[product.id]).map((product) => ({ ...product, qty: cart[product.id] })),
    [cart],
  )
  const cartTotal = cartLines.reduce((sum, product) => sum + product.price * product.qty, 0)
  const cartCount = cartLines.reduce((sum, product) => sum + product.qty, 0)
  const missionLevel = Math.min(5, 1 + Math.floor(served / 2))
  const scanTasks = useMemo(
    () => (customer?.order ?? []).flatMap((line) => Array.from({ length: cart[line.id] ?? 0 }, (_, index) => ({
      key: `${line.id}-${index + 1}`,
      id: line.id,
      unit: index + 1,
      totalUnits: cart[line.id] ?? 0,
    }))),
    [customer, cart],
  )
  const allScanned = scanTasks.length > 0 && scanTasks.every((task) => scannedItems.includes(task.key))
  const scannedTotal = scanTasks.filter((task) => scannedItems.includes(task.key)).reduce((sum, task) => {
    const product = PRODUCTS.find((item) => item.id === task.id)
    return sum + (product?.price ?? 0)
  }, 0)
  const cashChange = Math.max(0, cashTendered - cartTotal)
  const paymentCovered = cartTotal > 0 && cashTendered >= cartTotal
  const cashShortfall = Math.max(0, cartTotal - cashTendered)
  const customerConversation = useMemo(() => {
    const first = customerQueue[0] ?? customer
    const second = customerQueue[1] ?? (customer && customer.id !== first?.id ? customer : null)
    if (!first || !second || first.id === second.id) return null
    return {
      first,
      second,
      lines: [
        { speaker: first.name, arabic: 'السَّلَامُ عَلَيْكَ، هَلْ أَنْتَظِرُ مَعَكَ؟' },
        { speaker: second.name, arabic: 'نَعَمْ، أَنَا أَنْتَظِرُ دَوْرِي لِشِرَاءِ الْفَوَاكِهِ.' },
        { speaker: first.name, arabic: 'مَا الْفَاكِهَةُ الَّتِي تُرِيدُهَا؟' },
        { speaker: second.name, arabic: 'أُرِيدُ التُّفَّاحَ وَالْمَوْزَ. شُكْرًا.' },
      ],
    }
  }, [customerQueue, customer])
  const customerTotal = customer?.order.reduce((sum, line) => {
    const product = PRODUCTS.find((item) => item.id === line.id)
    return sum + (product?.price ?? 0) * line.qty
  }, 0) ?? 0
  const selectedLines = customer?.order.filter((line) => cart[line.id] === line.qty).length ?? 0
  const orderReady = Boolean(customer)
    && customer.order.every((line) => cart[line.id] === line.qty)
    && cartLines.length === customer.order.length
  const nextLevelXp = level * 100
  const progress = Math.min(100, (xp / nextLevelXp) * 100)
  const dialogue = useMemo(() => buildCustomerDialogue(customer, customerTotal, dialogueStep, orderReady, cashTendered, cashierOpen), [customer, customerTotal, dialogueStep, orderReady, cashTendered, cashierOpen])
  const currentLesson = LESSON_ROUNDS[learningRound - 1]
  const lessonTasks = useMemo(() => currentLesson.items.flatMap((line) => Array.from({ length: line.qty }, (_, index) => ({ key: `${line.id}-${index + 1}`, id: line.id, unit: index + 1, totalUnits: line.qty }))), [currentLesson])
  const lessonTotal = useMemo(() => currentLesson.items.reduce((sum, line) => sum + (PRODUCTS.find((product) => product.id === line.id)?.price ?? 0) * line.qty, 0), [currentLesson])
  const lessonAllScanned = lessonTasks.length > 0 && lessonTasks.every((task) => learningScanned.includes(task.key))
  const lessonBillChoices = useMemo(() => [...new Set([lessonTotal, lessonTotal + 1000, lessonTotal + 2000, Math.max(500, lessonTotal - 1000)])].sort((a, b) => a - b), [lessonTotal])
  const lessonTargetIds = useMemo(() => currentLesson.items.map((line) => line.id), [currentLesson])
  const activeSlideIndex = Math.max(0, GAME_SLIDES.findIndex((slide) => slide.id === activeSlide))
  const dailyCustomerGoal = 3
  const dailyRevenueGoal = 100000
  const customerGoalProgress = Math.min(100, (served / dailyCustomerGoal) * 100)
  const revenueGoalProgress = Math.min(100, (revenue / dailyRevenueGoal) * 100)
  const faceToFace = Boolean(customer && orderReady && ['price', 'payment'].includes(dialogueStep))

  const notify = (message, kind = 'success') => {
    setToast(message)
    setToastKind(kind)
    window.clearTimeout(window.__fruitopiaToastTimer)
    window.__fruitopiaToastTimer = window.setTimeout(() => setToast(''), 2800)
  }

  // The next person in the visible queue automatically moves to the shopping area.
  useEffect(() => {
    if (customer || served === 0 || activeSlide === 'results' || showDayReport) return undefined
    const timer = window.setTimeout(() => {
      const nextCustomer = customerQueue[0] ?? makeCustomer(inventory, missionLevel)
      if (nextCustomer) {
        setCustomer(nextCustomer)
        setCustomerQueue((current) => current.length ? current.slice(1) : current)
        setDialogueStep('greeting')
        setCashierOpen(false)
        setScannedItems([])
      }
    }, 1600)
    return () => window.clearTimeout(timer)
  }, [customer, served, activeSlide, showDayReport])

  // When Arabic voice is enabled, the buyer and seller speak each turn aloud.
  useEffect(() => {
    if (!voiceEnabled || !customer || !dialogue) return
    speakArabicSequence([dialogue.buyerArabic, dialogue.sellerArabic])
  }, [voiceEnabled, customer?.id, dialogueStep])

  useEffect(() => {
    if (!customer) return
    if (orderReady && dialogueStep === 'shopping') setDialogueStep('price')
    if (!orderReady && (dialogueStep === 'price' || dialogueStep === 'payment')) setDialogueStep('shopping')
  }, [customer, orderReady, dialogueStep])

  const addToCart = (id) => {
    const product = PRODUCTS.find((item) => item.id === id)
    const requestedQty = requestedItems[id] ?? 0
    const quantityInCart = cart[id] ?? 0
    if (!product) return
    if (!customer) {
      notify('Panggil pelanggan terlebih dahulu.', 'error')
      return
    }
    if (!requestedQty) {
      notify(`${product.name} tidak ada dalam daftar belanja pelanggan.`, 'error')
      return
    }
    if (quantityInCart >= requestedQty) {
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


  const changeCartQty = (id, change) => {
    const requestedQty = requestedItems[id] ?? 0
    setCashierOpen(false)
    setScannedItems([])
    setCashTendered(0)
    setCashInput('0')
    setCart((current) => {
      const nextQty = (current[id] ?? 0) + change
      if (nextQty <= 0) {
        const next = { ...current }
        delete next[id]
        return next
      }
      if (nextQty > (inventory[id] ?? 0) || (requestedQty && nextQty > requestedQty)) {
        notify('Jumlah melebihi pesanan atau stok tersedia.', 'error')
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
    const nextCustomer = customerQueue[0] ?? makeCustomer(inventory, missionLevel)
    if (!nextCustomer) {
      notify('Stok buah habis. Isi ulang inventaris terlebih dahulu.', 'error')
      return
    }
    setCustomer(nextCustomer)
    setCustomerQueue((current) => current.length ? current.slice(1) : current)
    setCart({})
    setCashierOpen(false)
    setScannedItems([])
    setCashTendered(0)
    setCashInput('0')
    setDialogueStep('greeting')
    notify(`${nextCustomer.name} maju dari antrean dan mulai menjalankan misi.`)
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
      notify('Centang semua buah sesuai daftar belanja pelanggan.', 'error')
      return
    }
    if (dialogueStep !== 'payment' || !cashierOpen) {
      notify('Buka mini game kasir terlebih dahulu.', 'error')
      return
    }
    if (!allScanned) {
      notify('Scan semua item satu per satu sebelum menerima pembayaran.', 'error')
      return
    }
    if (!paymentCovered) {
      notify(`Uang pelanggan masih kurang ${formatRupiah(cashShortfall)}.`, 'error')
      return
    }

    const soldRevenue = cartTotal
    const soldCost = cartLines.reduce((sum, product) => sum + product.cost * product.qty, 0)
    const nextInventory = { ...inventory }
    cartLines.forEach((line) => { nextInventory[line.id] = Math.max(0, nextInventory[line.id] - line.qty) })
    setInventory(nextInventory)
    // The till receives the tender and returns change; net cash is exactly the sale total.
    setCash((value) => value + cashTendered - cashChange)
    setRevenue((value) => value + soldRevenue)
    setProfit((value) => value + soldRevenue - soldCost)
    if (voiceEnabled) {
      speakArabicSequence([
        `شُكْرًا، وَهٰذَا بَاقِي مَبْلَغِكَ ${toArabicDigits(cashChange)} رُوبِيَّةٍ.`,
        'شُكْرًا جَزِيلًا، إِلَى اللِّقَاءِ.',
      ])
    }
    const nextServed = served + 1
    const nextMissionLevel = Math.min(5, 1 + Math.floor(nextServed / 2))
    const queuedProfiles = customerQueue.map((queued) => CUSTOMERS.find((profile) => profile.id === queued.id)).filter(Boolean)
    const completedProfile = CUSTOMERS.find((profile) => profile.id === customer.id)
    const refreshedQueue = queuedProfiles.map((profile) => makeCustomer(nextInventory, nextMissionLevel, profile)).filter(Boolean)
    if (completedProfile) refreshedQueue.push(makeCustomer(nextInventory, nextMissionLevel, completedProfile))
    setCustomerQueue(refreshedQueue.filter(Boolean))
    setServed(nextServed)

    const earnedXp = xp + 35
    if (earnedXp >= nextLevelXp) {
      setLevel((value) => value + 1)
      setXp(earnedXp - nextLevelXp)
      notify(`Pembayaran berhasil. Kembalian ${formatRupiah(cashChange)}. Level naik menjadi ${level + 1}.`)
    } else {
      setXp(earnedXp)
      notify(`Pembayaran ${customer.name} berhasil. Kembalian ${formatRupiah(cashChange)}. +35 XP.`)
    }
    setCart({})
    setCustomer(null)
    setCashierOpen(false)
    setScannedItems([])
    setCashTendered(0)
    setCashInput('0')
    setDialogueStep('greeting')
    setActiveSlide('results')
  }

  const scanItem = (task) => {
    if (scannedItems.includes(task.key)) return
    setScannedItems((current) => [...current, task.key])
    const product = PRODUCTS.find((item) => item.id === task.id)
    notify(`Terscan: ${product?.arabic ?? ''} · ${product?.name ?? ''}`)
    if (voiceEnabled && product) speakArabicSequence([`تَمَّ مَسْحُ ${product.arabic}`])
  }

  const addTender = (amount) => {
    if (!cashierOpen || !allScanned) {
      notify('Selesaikan scan semua barang terlebih dahulu.', 'error')
      return
    }
    const nextTender = cashTendered + amount
    setCashTendered(nextTender)
    setCashInput('0')
    if (voiceEnabled) {
      speakArabicSequence(nextTender >= cartTotal
        ? ['تَفَضَّلْ، هٰذَا مَبْلَغُ الْحِسَابِ.', `شُكْرًا، وَهٰذَا بَاقِي مَبْلَغِكَ ${toArabicDigits(Math.max(0, nextTender - cartTotal))} رُوبِيَّةٍ.`]
        : ['تَفَضَّلْ، هٰذَا مَبْلَغُ الْحِسَابِ.', 'شُكْرًا، سَأَعُدُّ النُّقُودَ.'])
    }
  }

  const pressCashKey = (key) => {
    if (!cashierOpen || !allScanned || paymentCovered) return
    setCashInput((current) => {
      if (key === 'clear') return '0'
      if (key === 'back') return current.length > 1 ? current.slice(0, -1) : '0'
      const next = current === '0' ? String(key) : `${current}${key}`
      return next.length > 9 ? current : next
    })
  }

  const confirmCashInput = () => {
    const amount = Number.parseInt(cashInput, 10) || 0
    if (!cashierOpen || !allScanned) {
      notify('Scan semua barang sebelum memasukkan pembayaran.', 'error')
      return
    }
    if (amount <= 0) {
      notify('Masukkan nominal pembayaran terlebih dahulu.', 'error')
      return
    }
    setCashTendered((current) => current + amount)
    setCashInput('0')
    notify(`Uang diterima: ${formatRupiah(amount)}.`)
    if (voiceEnabled) speakArabicSequence(['تَفَضَّلْ، هٰذَا مَبْلَغُ الْحِسَابِ.'])
  }

  const resetTender = () => {
    setCashTendered(0)
    setCashInput('0')
    notify('Uang pembayaran diatur ulang.')
  }

  const scanLessonProduct = (productId) => {
    const nextTask = lessonTasks.find((task) => task.id === productId && !learningScanned.includes(task.key))
    if (!nextTask) {
      notify(lessonTargetIds.includes(productId) ? 'Jumlah buah ini sudah sesuai teks.' : 'Buah ini tidak disebutkan dalam cerita. Coba baca kembali!', 'error')
      return
    }
    setLearningScanned((current) => [...current, nextTask.key])
    const product = PRODUCTS.find((item) => item.id === productId)
    notify(`Berhasil scan ${product?.arabic ?? ''} · ${product?.name ?? ''}`)
    if (voiceEnabled && product) speakArabicSequence([`هٰذَا ${product.arabic}`])
  }

  const submitLessonAnswer = (amount) => {
    setLearningAnswer(amount)
    if (amount === lessonTotal) {
      if (learningFeedback !== 'correct') setLearningScore((score) => score + 20)
      setLearningFeedback('correct')
      if (voiceEnabled) speakArabicSequence(['أَحْسَنْتَ! الْحِسَابُ صَحِيحٌ.', 'مُمْتَازٌ!'])
    } else {
      setLearningFeedback('wrong')
      if (voiceEnabled) speakArabicSequence(['حَاوِلْ مَرَّةً أُخْرَى.'])
    }
  }

  const continueLesson = () => {
    if (learningFeedback !== 'correct') return
    if (learningRound >= LESSON_ROUNDS.length) {
      setActiveSlide('results')
      notify('Semua ronde selesai. Lihat hasil belajar dan kosakata Arabmu!')
      return
    }
    setLearningRound((round) => round + 1)
    setLearningScanned([])
    setLearningAnswer(null)
    setLearningFeedback('idle')
  }

  const restartLearning = () => {
    setLearningRound(1)
    setLearningScanned([])
    setLearningAnswer(null)
    setLearningFeedback('idle')
    setLearningScore(0)
    setActiveSlide('learn')
  }

  const goToSlide = (slideId) => {
    setActiveSlide(slideId)
    if (slideId === 'checkout' && customer && orderReady && dialogueStep === 'payment') setCashierOpen(true)
  }

  const moveSlide = (direction) => {
    const nextIndex = Math.min(GAME_SLIDES.length - 1, Math.max(0, activeSlideIndex + direction))
    goToSlide(GAME_SLIDES[nextIndex].id)
  }

  const toggleVoice = () => {
    if (voiceEnabled) {
      window.speechSynthesis?.cancel()
      setVoiceEnabled(false)
      notify('Suara dialog Arab dimatikan.')
      return
    }
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
      notify('Browser ini belum mendukung suara otomatis. Dialog Arab tetap dapat dibaca.', 'error')
      return
    }
    setVoiceEnabled(true)
    notify('Suara dialog Arab diaktifkan. Gunakan tombol dengarkan untuk percakapan antrean.')
  }

  const playCustomerConversation = () => {
    if (!customerConversation) {
      notify('Belum ada dua pelanggan yang dapat bercakap-cakap.', 'error')
      return
    }
    const played = speakArabicSequence(customerConversation.lines.map((line) => line.arabic))
    if (!played) notify('Browser ini belum mendukung suara otomatis.', 'error')
  }

  const nextDay = () => {
    if (customer) {
      notify('Selesaikan pesanan pelanggan sebelum menutup hari.', 'error')
      return
    }
    setDaySummary({ day, revenue, profit, served, cash })
    setShowDayReport(true)
  }

  const startNextDay = () => {
    setDay((value) => value + 1)
    setRevenue(0)
    setProfit(0)
    setServed(0)
    setCart({})
    setCashierOpen(false)
    setScannedItems([])
    setCashTendered(0)
    setCashInput('0')
    setShowDayReport(false)
    setActiveSlide('mission')
    const nextCustomer = customerQueue[0] ?? makeCustomer(inventory, missionLevel)
    if (nextCustomer) {
      setCustomer(nextCustomer)
      setCustomerQueue((current) => current.length ? current.slice(1) : current)
      setDialogueStep('greeting')
    }
    notify(`Hari ke-${day + 1} dimulai. Misi pelanggan baru telah tersedia.`)
  }

  const clearCart = () => {
    setCart({})
    setCashierOpen(false)
    setScannedItems([])
    setCashTendered(0)
    setCashInput('0')
    if (customer) setDialogueStep('shopping')
  }

  const advanceDialogue = () => {
    if (!customer) return
    if (dialogueStep === 'greeting') setDialogueStep('request')
    else if (dialogueStep === 'request') setDialogueStep('shopping')
    else if (dialogueStep === 'shopping') {
      if (orderReady) setDialogueStep('price')
      else notify('Pilih semua buah yang diminta pelanggan terlebih dahulu.', 'error')
    } else if (dialogueStep === 'price') setDialogueStep('payment')
    else if (dialogueStep === 'payment') {
      setCashierOpen(true)
      setScannedItems([])
      setCashTendered(0)
      setCashInput('0')
      setActiveSlide('checkout')
      notify('Mini game kasir dimulai. Scan setiap buah, lalu pilih uang yang diserahkan pelanggan.')
    }
  }

  return (
    <div className={`app-shell slide-${activeSlide}`}>
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark"><Apple size={24} fill="currentColor" strokeWidth={1.8} /></div>
          <div className="brand-text">
            <strong>fruitopia<span>.</span></strong>
            <small>ARABIC SUPERMARKET SIMULATOR · BUILD V16</small>
          </div>
        </div>
        <div className="topbar-center">
          <span className="open-indicator"><i /> TOKO BUKA</span>
          <span className="day-label">HARI {String(day).padStart(2, '0')}</span>
          <span className="weather-label">ANTREAN {Math.min(3, customerQueue.length) + (customer ? 1 : 0)} PELANGGAN</span>
        </div>
        <div className="topbar-actions">
          <div className="wallet-chip"><Coins size={17} /><span>{formatRupiah(cash)}</span></div>
          <button className={`voice-toggle ${voiceEnabled ? 'voice-on' : ''}`} onClick={toggleVoice} title="Aktifkan atau matikan suara bahasa Arab">
            {voiceEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{voiceEnabled ? 'SUARA ON' : 'SUARA ARAB'}</span>
          </button>
          <button className="icon-button" aria-label="Panduan" onClick={() => setShowGuide((value) => !value)}><CircleHelp size={19} /></button>
        </div>
      </header>

      <nav className="game-slide-nav" aria-label="Tahapan permainan">
        <div className="game-slide-nav-inner">
          <div className="slide-nav-brand"><span className="slide-nav-mark"><ShoppingCart size={17} /></span><div><b>Petualangan Belanja</b><small>ARABIC MARKET QUEST</small></div></div>
          <ol className="game-slide-steps">
            {GAME_SLIDES.map((slide, index) => {
              const Icon = slide.icon
              const isActive = activeSlide === slide.id
              const isDone = (slide.id === 'mission' && dialogueStep !== 'greeting') || (slide.id === 'market' && orderReady) || (slide.id === 'checkout' && served > 0) || (slide.id === 'learn' && learningRound === LESSON_ROUNDS.length && learningFeedback === 'correct')
              return <li key={slide.id}>
                <button className={`game-slide-step ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}`} onClick={() => goToSlide(slide.id)} aria-current={isActive ? 'step' : undefined}>
                  <span className="step-icon">{isDone && !isActive ? <Check size={14} /> : <Icon size={15} />}</span>
                  <span className="step-label"><b>{slide.short}</b><small>{String(index + 1).padStart(2, '0')}</small></span>
                </button>
              </li>
            })}
          </ol>
        </div>
      </nav>

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <div className="eyebrow"><Sparkles size={14} /> مَتْجَرُ الْفَوَاكِهِ · TOKO BUAH IMPIANMU</div>
            <h1>Selamat datang di <span>Fruitopia!</span></h1>
            <p>Selesaikan misi belanja pelanggan, ikuti price list, dan latih percakapan bahasa Arab pembeli–penjual.</p>
          </div>
          <div className="level-card">
            <div className="level-badge"><Leaf size={17} /> LVL {level}</div>
            <div className="level-progress-copy"><span>PROGRESS TOKO</span><b>{xp} / {nextLevelXp} XP</b></div>
            <div className="progress-track"><i style={{ width: `${progress}%` }} /></div>
          </div>
        </section>

        <section className="stats-grid" aria-label="Statistik toko">
          <StatCard icon={Wallet} label="Saldo toko" value={formatRupiah(cash)} detail="Modal + hasil penjualan" tone="green" />
          <StatCard icon={RevenueTrendIcon} label="Omzet hari ini" value={formatRupiah(revenue)} detail={revenue > 0 ? 'Pendapatan penjualan' : 'Belum ada penjualan'} tone="orange" />
          <StatCard icon={Users} label="Pelanggan dilayani" value={served.toString()} detail="Hari ini" tone="blue" />
          <StatCard icon={ArrowUpRight} label="Estimasi laba" value={formatRupiah(profit)} detail="Margin penjualan hari ini" tone="purple" />
        </section>

        <section className="daily-goals-strip" aria-label="Target harian">
          <div className="daily-goals-heading"><span className="section-kicker">DAILY OBJECTIVES · أَهْدَافُ الْيَوْمِ</span><b>Target toko hari ini</b></div>
          <div className="daily-goal-item"><div><span>Layani 3 pelanggan</span><b>{Math.min(served, dailyCustomerGoal)}/{dailyCustomerGoal}</b></div><i><span style={{ width: `${customerGoalProgress}%` }} /></i></div>
          <div className="daily-goal-item"><div><span>Capai omzet Rp100.000</span><b>{formatRupiah(revenue)}</b></div><i><span style={{ width: `${revenueGoalProgress}%` }} /></i></div>
          <div className={`goal-status ${served >= dailyCustomerGoal && revenue >= dailyRevenueGoal ? 'goal-complete' : ''}`}>{served >= dailyCustomerGoal && revenue >= dailyRevenueGoal ? 'TARGET TERCAPAI' : 'SEDANG BERJALAN'}</div>
        </section>

        <div className="workspace">
          <section className="scene-panel panel-surface">
            <div className="scene-heading">
              <div>
                <div className="section-kicker"><span className="live-dot" /> LIVE GAME VIEW</div>
                <h2>Supermarket 3D <span className="scene-subtitle">/ Misi belanja · Face to face cashier · Kosakata Arab</span></h2>
              </div>
              <div className="scene-tools">
                <div className="layout-switcher" role="group" aria-label="Pilih tata letak toko">
                  <button className={storeLayout === 'layout1' ? 'layout-choice active' : 'layout-choice'} onClick={() => setStoreLayout('layout1')} aria-pressed={storeLayout === 'layout1'}>Layout 1</button>
                  <button className={storeLayout === 'layout2' ? 'layout-choice active' : 'layout-choice'} onClick={() => setStoreLayout('layout2')} aria-pressed={storeLayout === 'layout2'}>Layout 2</button>
                </div>
                <span className="scene-chip muted-chip"><span className="orbit-dot" /> DRAG UNTUK PUTAR</span>
              </div>
            </div>
            <div className="scene-viewport">
              <SceneErrorBoundary>
                <GameScene
                  products={products}
                  layout={storeLayout}
                  onSelectProduct={addToCart}
                  activeCustomerId={customer?.id ?? null}
                  queuedCustomerIds={customerQueue.slice(0, 3).map((person) => person.id)}
                  activeCustomerOrder={customer?.order ?? []}
                  customerOrderReady={orderReady}
                  customerDialogueStep={dialogueStep}
                  checkoutTotal={cartTotal}
                  scannedCount={scannedItems.length}
                  scanCount={scanTasks.length}
                  cashierOpen={cashierOpen}
                  cartItems={cartLines}
                  pickedItems={cart}
                  onAutoPickProduct={addToCart}
                  buyerDialogueArabic={dialogue?.buyerArabic ?? ''}
                  sellerDialogueArabic={dialogue?.sellerArabic ?? ''}
                  faceToFace={faceToFace}
                />
              </SceneErrorBoundary>
              <div className="scene-overlay scene-overlay-top">
                <span><Store size={14} /> FRUITOPIA MARKET</span>
                <span className="scene-rating"><Sparkles size={13} /> Freshness 100%</span>
              </div>
              <div className="scene-overlay scene-overlay-bottom">
                <div className="scene-tip-icon"><ShoppingBag size={17} /></div>
                <div><b>Bantu pelanggan mengambil buah</b><small>Pelanggan akan mendatangi rak dan mengambil buah sesuai misi. Klik buah untuk membantu mempercepat.</small></div>
              </div>
              {customer && (
                <div className="customer-bubble customer-bubble-active">
                  <span className="bubble-avatar">{customer.name.slice(0, 1)}</span>
                  <div><b>{dialogueStep === 'price' || dialogueStep === 'payment' ? `${customer.name} berhadapan dengan penjual` : orderReady ? `${customer.name} menuju kasir` : `${customer.name} menyelesaikan misi belanja`}</b><small dir="rtl" lang="ar">{dialogue?.buyerArabic}</small></div>
                </div>
              )}
              {customer && cashierOpen && (
                <div className="cashier-conversation-overlay cashier-closeup-hud">
                  <div className="cashier-focus-title"><span className="cashier-focus-dot" /> MODE KASIR · FACE TO FACE</div>
                  <div className="cashier-overlay-turn cashier-overlay-seller">
                    <b>الْبَائِع · PENJUAL</b>
                    <strong dir="rtl" lang="ar">{dialogue?.sellerArabic}</strong>
                  </div>
                  <div className="cashier-overlay-turn cashier-overlay-buyer">
                    <b>الْمُشْتَرِي · {customer.name}</b>
                    <strong dir="rtl" lang="ar">{dialogue?.buyerArabic}</strong>
                  </div>
                  <button className="cashier-return-button" onClick={() => setCashierOpen(false)}><ArrowLeft size={12} /> Kembali ke toko</button>
                </div>
              )}
            </div>
            <div className="scene-footer">
              <div className="interaction-hint"><span className="keycap">DRAG</span> Putar kamera <span className="hint-divider" /> <span className="keycap">SCROLL</span> Zoom <span className="hint-divider" /> <span className="keycap">KLIK</span> Pilih buah</div>
              <button className="end-day-button" onClick={nextDay}><RotateCcw size={15} /> Hari berikutnya</button>
            </div>
          </section>

          <aside className="management-column">
            <section className="customer-panel panel-surface">
              <div className="panel-title-row">
                <div><div className="section-kicker">SHOPPING MISSION</div><h2>Misi belanja pelanggan</h2></div>
                <div className={`customer-status ${customer ? 'status-waiting' : ''}`}><i /> {customer ? 'Misi aktif' : 'Menunggu'}</div>
              </div>
              {customer ? (
                <>
                  <div className="customer-profile">
                    <div className="customer-avatar">{customer.name.slice(0, 1)}</div>
                    <div className="customer-details"><b>{customer.name}</b><span>Pelanggan · {customer.mood}</span></div>
                    <span className="customer-smile">☺</span>
                  </div>
                  <div className="mission-hero">
                    <div>
                      <span className="mission-kicker">MISI LEVEL {missionLevel} / 5</span>
                      <b>{missionLevel < 3 ? 'Belanja dasar: temukan buah yang diminta' : missionLevel < 5 ? 'Belanja lanjutan: perhatikan jumlah setiap buah' : 'Belanja ahli: selesaikan semua item dengan tepat'}</b>
                      <small>{customer.order.length} jenis buah wajib · {cartCount} buah di keranjang · target {formatRupiah(customerTotal)}</small>
                    </div>
                    <div className="mission-badge">{selectedLines}/{customer.order.length}</div>
                  </div>
                  <div className="dialogue-card">
                    <div className="dialogue-heading"><span className="dialogue-live-dot" /> INTERAKSI BERHADAPAN · PEMBELI & PENJUAL</div>
                    <div className="dialogue-turn dialogue-buyer">
                      <span className="dialogue-role">PEMBELI · {customer.name}</span>
                      <b dir="rtl" lang="ar">{dialogue?.buyerArabic}</b>
                      </div>
                    <div className="dialogue-turn dialogue-seller">
                      <span className="dialogue-role">PENJUAL · KAMU</span>
                      <b dir="rtl" lang="ar">{dialogue?.sellerArabic}</b>
                      </div>
                    <div className="dialogue-actions-row">
                      <button className="dialogue-action" onClick={advanceDialogue} disabled={dialogue?.actionDisabled || (dialogueStep === 'payment' && cashierOpen)}>
                        {dialogueStep === 'payment' && cashierOpen ? 'Mini game kasir sedang berlangsung' : dialogue?.actionLabel} <ChevronRight size={14} />
                      </button>
                      <button className="dialogue-listen-button" onClick={() => {
                        const played = speakArabicSequence([dialogue?.buyerArabic, dialogue?.sellerArabic])
                        if (!played) notify('Browser ini belum mendukung suara otomatis.', 'error')
                      }} title="Dengarkan dialog pembeli dan penjual"><Volume2 size={14} /></button>
                    </div>
                    {(dialogueStep === 'price' || dialogueStep === 'payment') && <div className="checkout-face-note"><Banknote size={13} /> Pembeli dan penjual sedang berhadapan di area kasir.</div>}
                    <div className="dialogue-progress"><i className={dialogueStep === 'greeting' ? 'current' : 'done'} /><i className={dialogueStep === 'request' ? 'current' : ['shopping','price','payment'].includes(dialogueStep) ? 'done' : ''} /><i className={dialogueStep === 'shopping' ? 'current' : ['price','payment'].includes(dialogueStep) ? 'done' : ''} /><i className={dialogueStep === 'price' ? 'current' : dialogueStep === 'payment' ? 'done' : ''} /><i className={dialogueStep === 'payment' ? 'current' : ''} /></div>
                  </div>
                  <div className="order-instruction"><Check size={13} /> Pelanggan akan mengambil buah sesuai daftar. Klik buah pada rak 3D untuk membantu mempercepat:</div>
                  <div className="order-list">
                    {customer.order.map((line) => {
                      const product = PRODUCTS.find((item) => item.id === line.id)
                      if (!product) return null
                      const picked = cart[line.id] === line.qty
                      const stockEnough = (inventory[line.id] ?? 0) >= line.qty
                      return (
                        <label className={`order-line order-check-label ${picked ? 'order-line-picked' : ''}`} key={line.id}>
                          <span className="order-fruit" role="img" aria-label={product.name}>{product.emoji}</span>
                          <div className="order-item-copy">
                            <b className="order-arabic" dir="rtl" lang="ar">{product.arabic}</b>
                            <span className="order-indonesian">{product.name}</span>
                            <small>{line.qty} × {formatRupiah(product.price)} = {formatRupiah(product.price * line.qty)}{!stockEnough ? ' · Stok kurang' : ''}</small>
                          </div>
                          <span className={`order-picked-status ${picked ? 'is-picked' : ''}`}>
                            {picked ? '✓ Di troli' : stockEnough ? 'Belum diambil' : 'Stok kurang'}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                  <div className="order-progress">
                    <span>{selectedLines}/{customer.order.length} jenis buah dipilih</span>
                    <div><i style={{ width: `${(selectedLines / customer.order.length) * 100}%` }} /></div>
                  </div>
                  <div className="order-total"><span>Total price list</span><b>{formatRupiah(customerTotal)}</b></div>
                </>
              ) : (
                <div className="empty-customer">
                  <div className="empty-customer-icon"><Users size={23} /></div>
                  <b>Belum ada pelanggan</b>
                  <span>Panggil pelanggan berikutnya untuk menerima pesanan buah berbahasa Arab.</span>
                </div>
              )}
              <div className="queue-panel">
                <div className="queue-heading"><b><Users size={14} /> Antrean pelanggan</b><span>{Math.min(3, customerQueue.length)} menunggu</span></div>
                <div className="queue-list">
                  {customerQueue.slice(0, 3).map((person, index) => (
                    <div className="queue-person" key={`${person.id}-${index}`}>
                      <span className="queue-number">{index + 1}</span>
                      <span className="queue-avatar" style={{ background: person.shirt || '#6e9b78' }}>{person.name.slice(0, 1)}</span>
                      <span className="queue-person-copy">
                        <b>{person.name}</b>
                        <small dir="rtl" lang="ar">{person.order.map((line) => {
                          const item = PRODUCTS.find((product) => product.id === line.id)
                          return item ? `${item.arabic} × ${line.qty}` : null
                        }).filter(Boolean).join(' · ')}</small>
                        <small>{formatRupiah(person.order.reduce((sum, line) => sum + (PRODUCTS.find((item) => item.id === line.id)?.price ?? 0) * line.qty, 0))} · Menunggu</small>
                      </span>
                      <span className="queue-waiting">Menunggu</span>
                    </div>
                  ))}
                </div>
              </div>
              {customerConversation && (
                <div className="customer-chat-card">
                  <div className="queue-heading"><b><MessageCircle size={14} /> Obrolan antar pembeli</b><span>حِوَارٌ</span></div>
                  {customerConversation.lines.map((line, index) => (
                    <div className={`customer-chat-turn ${index % 2 ? 'customer-chat-reply' : ''}`} key={`${line.speaker}-${index}`}>
                      <b>{line.speaker}</b><strong dir="rtl" lang="ar">{line.arabic}</strong>
                    </div>
                  ))}
                  <button className="listen-chat-button" onClick={playCustomerConversation}><Volume2 size={14} /> Dengarkan percakapan Arab</button>
                  <small className="voice-support-note">Suara mengikuti ketersediaan voice Arab pada browser/perangkat.</small>
                </div>
              )}
              <button className="customer-button" onClick={callCustomer} disabled={Boolean(customer)}>
                <Users size={16} /> {customer ? 'Pelanggan sedang dilayani' : 'Panggil pelanggan'} <ChevronRight size={16} />
              </button>
            </section>

            <section className="cart-panel panel-surface">
              <div className="panel-title-row cart-heading-row">
                <div><div className="section-kicker">CHECKOUT COUNTER</div><h2><ShoppingCart size={18} /> Keranjang belanja</h2></div>
                <span className="cart-count">{cartCount} buah</span>
              </div>
              {cartLines.length ? (
                <div className="cart-lines">
                  {cartLines.map((line) => (
                    <div className="cart-line" key={line.id}>
                      <span className="cart-fruit">{line.emoji}</span>
                      <div className="cart-line-copy">
                        <b className="cart-arabic" dir="rtl" lang="ar">{line.arabic}</b>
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
                <div className="empty-cart"><ShoppingBag size={20} /><span>Pelanggan sedang mengambil buah sesuai misi. Klik rak atau tombol Ambil untuk membantu.</span></div>
              )}
              {cashierOpen && (
                <div className="scanner-game">
                  <div className="scanner-game-heading">
                    <div className="scanner-icon"><ScanLine size={18} /></div>
                    <div><b>Mini game kasir</b><small>Scan setiap buah satu per satu</small></div>
                    <strong>{scannedItems.length}/{scanTasks.length}</strong>
                  </div>
                  <div className="scanner-progress"><i style={{ width: `${scanTasks.length ? (scannedItems.length / scanTasks.length) * 100 : 0}%` }} /></div>
                  <div className="scanner-item-list">
                    {scanTasks.map((task) => {
                      const product = PRODUCTS.find((item) => item.id === task.id)
                      const scanned = scannedItems.includes(task.key)
                      if (!product) return null
                      return (
                        <div className={`scanner-item ${scanned ? 'scanner-item-done' : ''}`} key={task.key}>
                          <span className="scanner-fruit">{product.emoji}</span>
                          <div className="scanner-item-copy"><b dir="rtl" lang="ar">{product.arabic}</b><small>{product.name} · Unit {task.unit}/{task.totalUnits}</small></div>
                          <strong>{formatRupiah(product.price)}</strong>
                          <button onClick={() => scanItem(task)} disabled={scanned}><ScanLine size={13} /> {scanned ? 'Terscan' : 'Scan'}</button>
                        </div>
                      )
                    })}
                  </div>
                  <div className="scanner-total"><span>Total hasil scan</span><b>{formatRupiah(scannedTotal)}</b></div>
                  {allScanned ? <p className="scanner-complete"><Check size={13} /> Semua barang berhasil dipindai. Pembayaran siap diterima.</p> : <p className="scanner-hint">Tekan tombol Scan pada setiap unit barang hingga semuanya tercentang.</p>}
                </div>
              )}
              {cashierOpen && allScanned && (
                <div className="cash-payment-panel">
                  <div className="cash-payment-heading">
                    <div className="cash-payment-icon"><Banknote size={17} /></div>
                    <div><b>Pembayaran pelanggan</b><small dir="rtl" lang="ar">تَفَضَّلْ، هٰذَا مَبْلَغُ الْحِسَابِ</small></div>
                    <span className="cash-live-indicator">LIVE</span>
                  </div>
                  <div className="cash-payment-summary">
                    <div><small>Total belanja</small><b>{formatRupiah(cartTotal)}</b></div>
                    <div><small>Uang diterima</small><b>{formatRupiah(cashTendered)}</b></div>
                    <div className={paymentCovered ? 'cash-change-ready' : ''}><small>Kembalian</small><b>{paymentCovered ? formatRupiah(cashChange) : 'Belum dihitung'}</b></div>
                  </div>
                  <div className="cash-keypad-wrap">
                    <div className="cash-denomination-label">Masukkan nominal uang dari pelanggan:</div>
                    <div className="cash-keypad-display"><small>NOMINAL DITERIMA</small><b>{formatRupiah(Number.parseInt(cashInput, 10) || 0)}</b></div>
                    <div className="cash-keypad-grid">
                      {[1,2,3,4,5,6,7,8,9].map((digit) => <button key={digit} onClick={() => pressCashKey(String(digit))} disabled={paymentCovered}>{digit}</button>)}
                      <button className="keypad-clear" onClick={() => pressCashKey('clear')} disabled={paymentCovered}>C</button>
                      <button onClick={() => pressCashKey('0')} disabled={paymentCovered}>0</button>
                      <button className="keypad-back" onClick={() => pressCashKey('back')} disabled={paymentCovered}>⌫</button>
                    </div>
                    <button className="keypad-enter" onClick={confirmCashInput} disabled={paymentCovered || !allScanned}><Check size={14} /> TERIMA UANG</button>
                  </div>
                  <div className="cash-denomination-label quick-cash-label">Atau gunakan uang cepat:</div>
                  <div className="cash-denomination-grid">
                    {CASH_DENOMINATIONS.map((amount) => (
                      <button key={amount} onClick={() => addTender(amount)} disabled={paymentCovered}>
                        <span>Rp</span><b>{amount.toLocaleString('id-ID')}</b>
                      </button>
                    ))}
                  </div>
                  <div className="cash-payment-footer">
                    <button onClick={resetTender} disabled={!cashTendered}><RotateCcw size={12} /> Ulangi uang</button>
                    <span className={paymentCovered ? 'cash-covered' : 'cash-shortfall'}>
                      {paymentCovered ? 'Uang cukup · siap dibayar' : `Kurang ${formatRupiah(cashShortfall)}`}
                    </span>
                  </div>
                  {paymentCovered && <div className="cash-change-note" dir="rtl" lang="ar">الْبَاقِي: {toArabicDigits(cashChange)} رُوبِيَّةٍ</div>}
                </div>
              )}
              <div className="cart-total-row"><span>Total bayar</span><b>{formatRupiah(cartTotal)}</b></div>
              <div className="checkout-actions">
                <button className="clear-cart-button" onClick={clearCart} disabled={!cartCount}><X size={14} /> Kosongkan</button>
                <button className={`checkout-button ${paymentCovered ? 'checkout-ready' : ''}`} onClick={checkout} disabled={!orderReady || dialogueStep !== 'payment' || !cashierOpen || !allScanned || !paymentCovered}><Banknote size={16} /> {paymentCovered ? 'Terima pembayaran' : allScanned ? 'Pilih uang pelanggan' : cashierOpen ? 'Scan semua item' : 'Buka mini game kasir'}</button>
              </div>
              {customer && !orderReady && <p className="checkout-note">Centang semua buah, lalu lanjutkan dialog bahasa Arab hingga pembayaran.</p>}
              {orderReady && dialogueStep !== 'payment' && <p className="checkout-note">Pesanan lengkap. Lanjutkan percakapan dengan pembeli untuk menuju kasir.</p>}
              {orderReady && dialogueStep === 'payment' && !cashierOpen && <p className="checkout-note">Pembeli sudah berhadapan dengan penjual. Mulai mini game kasir dari tombol dialog.</p>}
              {allScanned && !paymentCovered && <p className="checkout-note">Barang sudah discan. Pilih pecahan uang sampai jumlahnya cukup untuk membayar.</p>}
              {allScanned && paymentCovered && <p className="checkout-success-note"><Check size={12} /> Uang cukup. Berikan kembalian lalu selesaikan transaksi.</p>}
            </section>

            <section className="inventory-panel panel-surface">
              <div className="panel-title-row inventory-heading-row">
                <div><div className="section-kicker">FRESH DAILY</div><h2><Box size={18} /> Inventaris buah</h2></div>
                <span className="inventory-count">{products.reduce((sum, item) => sum + item.stock, 0)} stok</span>
              </div>
              <p className="inventory-arabic-heading" dir="rtl" lang="ar">قَائِمَةُ الْفَوَاكِهِ</p>
              <div className="inventory-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    stock={product.stock}
                    cartQty={cart[product.id] ?? 0}
                    requestedQty={requestedItems[product.id] ?? 0}
                    onAdd={addToCart}
                    onRestock={restock}
                    money={formatRupiah}
                  />
                ))}
              </div>
              <div className="restock-hint"><PackagePlus size={14} /> Isi ulang +5 buah · biaya sesuai harga modal.</div>
            </section>
          </aside>
        </div>

        {activeSlide === 'learn' && (
          <section className="lesson-slide panel-surface page-enter" aria-label="Permainan belajar bahasa Arab dan matematika">
            <div className="lesson-header">
              <div><div className="section-kicker"><BookOpen size={13} /> READING + ARABIC VOCABULARY + MATH</div><h2>Belajar dari cerita belanja</h2><p>Baca cerita pelanggan, scan buah yang disebutkan, lalu pilih jumlah tagihan yang benar.</p></div>
              <div className="round-counter"><span>ROUND</span><b>{learningRound} <small>/ {LESSON_ROUNDS.length}</small></b></div>
            </div>
            <div className="lesson-round-track">{LESSON_ROUNDS.map((round, index) => <div key={round.customer} className={`lesson-round-dot ${index + 1 < learningRound ? 'done' : ''} ${index + 1 === learningRound ? 'current' : ''}`}><span>{index + 1 < learningRound ? <Check size={12} /> : index + 1}</span><small>Round {index + 1}</small></div>)}</div>
            <div className="lesson-content-grid">
              <article className="reading-story-card">
                <div className="story-card-top"><span className="story-avatar">{currentLesson.emoji}</span><div><b>{currentLesson.customer}</b><small>Customer story · اقرأ النص</small></div><span className="story-book-icon"><BookOpen size={17} /></span></div>
                <div className="story-paper">
                  <span className="story-paper-label">قِصَّةُ التَّسَوُّقِ · CERITA BELANJA</span>
                  <p className="story-arabic" dir="rtl" lang="ar">{currentLesson.arabic}</p>
                  <div className="story-divider" />
                </div>
                <button className="story-listen-button" onClick={() => { const played = speakArabicSequence([currentLesson.arabic]); if (!played) notify('Suara Arab tidak tersedia di browser ini.', 'error') }}><Volume2 size={15} /> Dengarkan cerita bahasa Arab</button>
                <div className="story-hint"><Sparkles size={14} /> Perhatikan nama buah dan jumlahnya. Kamu akan menghitung total harganya.</div>
              </article>
              <article className="lesson-scan-card">
                <div className="lesson-scan-heading"><div><span className="section-kicker">STEP 1 · TAP TO SCAN</span><h3>Scan buah dari cerita!</h3></div><b className="scan-count-pill">{learningScanned.length}/{lessonTasks.length}</b></div>
                <p className="lesson-instruction">Pilih ikon buah yang disebutkan pelanggan. Setiap buah yang benar akan masuk ke troli.</p>
                <div className="lesson-fruit-grid">
                  {PRODUCTS.map((product) => {
                    const totalQty = currentLesson.items.find((line) => line.id === product.id)?.qty ?? 0
                    const scannedQty = learningScanned.filter((key) => key.startsWith(`${product.id}-`)).length
                    const isTarget = totalQty > 0
                    const completed = isTarget && scannedQty === totalQty
                    return <button key={product.id} className={`lesson-fruit-choice ${completed ? 'scanned' : ''} ${isTarget ? 'is-target' : ''}`} onClick={() => scanLessonProduct(product.id)} disabled={completed || (lessonAllScanned && !completed)}>
                      <span className="lesson-fruit-emoji">{product.emoji}</span><b dir="rtl" lang="ar">{product.arabic}</b><small>{product.name}</small><span className="lesson-fruit-price">{formatRupiah(product.price)}</span><span className="lesson-fruit-status">{completed ? '✓ Terscan' : isTarget ? `${scannedQty}/${totalQty} dipilih` : 'Pilih buah'}</span>
                    </button>
                  })}
                </div>
                <div className="lesson-scan-progress"><div><span>Progress scan</span><b>{Math.round((learningScanned.length / Math.max(1, lessonTasks.length)) * 100)}%</b></div><i><span style={{ width: `${(learningScanned.length / Math.max(1, lessonTasks.length)) * 100}%` }} /></i></div>
                {lessonAllScanned && <div className="lesson-scan-success"><Check size={16} /> Semua buah pada cerita berhasil ditemukan. Lanjutkan ke tantangan menghitung tagihan.</div>}
              </article>
            </div>
            {lessonAllScanned && (
              <section className="bill-challenge-card">
                <div className="bill-challenge-title"><div className="bill-challenge-icon"><Calculator size={19} /></div><div><span className="section-kicker">STEP 2 · MATH CHALLENGE</span><h3>Total Correct Bill Amount</h3><p>Hitung total semua buah yang sudah discan.</p></div></div>
                <div className="bill-challenge-total"><small>Current total scanned</small><b>{formatRupiah(lessonTotal)}</b></div>
                <div className="bill-answer-grid">{lessonBillChoices.map((amount) => <button key={amount} className={`bill-answer ${learningAnswer === amount ? (amount === lessonTotal ? 'answer-correct' : 'answer-wrong') : ''}`} onClick={() => submitLessonAnswer(amount)}>{formatRupiah(amount)}</button>)}</div>
                {learningFeedback === 'correct' && <div className="perfect-register"><div><Check size={20} /></div><section><b>Perfect Register!</b><small>Hebat! Kamu menemukan buah yang tepat dan menghitung total {formatRupiah(lessonTotal)} dengan benar.</small></section><button onClick={continueLesson}>{learningRound === LESSON_ROUNDS.length ? 'Lihat hasil' : 'Continue'} <ArrowRight size={15} /></button></div>}
                {learningFeedback === 'wrong' && <div className="try-again-note">Belum tepat. Periksa kembali harga setiap buah, lalu coba lagi.</div>}
              </section>
            )}
            <div className="lesson-bottom-bar"><span><Trophy size={15} /> Skor belajar: <b>{learningScore}</b> / 100</span><span>Target ronde: {learningRound} dari 5</span></div>
          </section>
        )}

        {activeSlide === 'results' && (
          <section className="results-slide panel-surface page-enter">
            <div className="results-hero"><div className="results-trophy"><Trophy size={30} /></div><span className="section-kicker">FRUITOPIA LEARNING REPORT</span><h2>{served > 0 ? 'Transaksi berhasil diselesaikan!' : 'Siap menjadi ahli belanja Arab?'}</h2><p>{served > 0 ? `Kamu sudah melayani ${served} pelanggan dan mendapatkan pengalaman baru.` : 'Selesaikan lima ronde belajar untuk mengumpulkan skor kosakata dan matematika.'}</p><div className="results-score"><b>{learningScore}</b><span>POIN BELAJAR</span></div></div>
            <div className="results-stats"><div><small>Pelanggan dilayani</small><b>{served}</b></div><div><small>Omzet hari ini</small><b>{formatRupiah(revenue)}</b></div><div><small>Ronde belajar</small><b>{learningFeedback === 'correct' && learningRound === 5 ? '5/5' : `${learningRound - (learningFeedback === 'correct' ? 0 : 1)}/5`}</b></div><div><small>Skor maksimum</small><b>100</b></div></div>
            <div className="vocabulary-review"><div><span className="section-kicker">ARABIC WORD BANK</span><h3>Kosakata buah yang dipelajari</h3></div><div className="vocabulary-grid">{PRODUCTS.map((product) => <div className="vocabulary-card" key={product.id}><span>{product.emoji}</span><b dir="rtl" lang="ar">{product.arabic}</b><small>{product.name}</small></div>)}</div></div>
            <div className="results-actions"><button className="results-primary" onClick={() => goToSlide('mission')}><ClipboardList size={15} /> Kembali ke misi belanja</button><button className="results-secondary" onClick={restartLearning}><RotateCcw size={15} /> Ulangi 5 ronde belajar</button>{!customer && served > 0 && <button className="results-secondary" onClick={nextDay}><RotateCcw size={15} /> Tutup hari & lihat laporan</button>}</div>
          </section>
        )}

        <div className="slide-controls">
          <button onClick={() => moveSlide(-1)} disabled={activeSlideIndex === 0}><ArrowLeft size={15} /> Sebelumnya</button>
          <div><b>HALAMAN {activeSlideIndex + 1} / {GAME_SLIDES.length}</b><span>{GAME_SLIDES[activeSlideIndex].label}</span></div>
          <button onClick={() => moveSlide(1)} disabled={activeSlideIndex === GAME_SLIDES.length - 1}>Selanjutnya <ArrowRight size={15} /></button>
        </div>

        <footer className="footer-note">
          <div><span className="footer-brand"><Leaf size={14} /> fruitopia.</span> Fresh ideas, happy customers.</div>
          <span>Game edukasi kosakata buah bahasa Arab · BUILD V16 · Progres tersimpan selama tab terbuka</span>
        </footer>
      </main>

      {showDayReport && daySummary && (
        <div className="day-report-backdrop" role="presentation">
          <section className="day-report-modal" role="dialog" aria-modal="true" aria-labelledby="day-report-title">
            <div className="day-report-top"><span className="report-icon"><Trophy size={22} /></span><span className="section-kicker">END OF DAY · تَقْرِيرُ الْيَوْمِ</span><b>HARI {String(daySummary.day).padStart(2, '0')}</b></div>
            <h2 id="day-report-title">Laporan penutupan toko</h2>
            <p>Ringkasan aktivitas Fruitopia hari ini.</p>
            <div className="day-report-receipt">
              <div><span>Pelanggan dilayani</span><b>{daySummary.served}</b></div>
              <div><span>Total omzet</span><b>{formatRupiah(daySummary.revenue)}</b></div>
              <div><span>Laba kotor</span><b className="report-profit">{formatRupiah(daySummary.profit)}</b></div>
              <div><span>Saldo akhir</span><b>{formatRupiah(daySummary.cash)}</b></div>
              <div className="report-total"><span>Target pelanggan</span><b>{daySummary.served >= dailyCustomerGoal ? 'TERCAPAI' : `${daySummary.served}/${dailyCustomerGoal}`}</b></div>
            </div>
            <div className="day-report-tomorrow"><Sparkles size={15} /><span><b>Target besok</b><small>Layani lebih banyak pelanggan dan tingkatkan omzet toko.</small></span></div>
            <button className="start-next-day-button" onClick={startNextDay}>Mulai hari berikutnya <ArrowRight size={15} /></button>
          </section>
        </div>
      )}

      {showGuide && (
        <div className="guide-card">
          <button className="guide-close" onClick={() => setShowGuide(false)} aria-label="Tutup panduan"><X size={14} /></button>
          <div className="guide-icon"><Sparkles size={17} /></div>
          <div><b>Cara bermain</b><p>1. Balas salam dan permintaan pembeli dalam bahasa Arab. 2. Selesaikan price list sesuai level misi. 3. Temui pembeli di kasir, scan setiap item, pilih pecahan uang, hitung kembalian, lalu selesaikan pembayaran. Pelanggan dalam antrean juga dapat bercakap-cakap satu sama lain.</p></div>
        </div>
      )}

      {toast && <div className={`toast toast-${toastKind}`} role="status"><span>{toastKind === 'error' ? <X size={16} /> : <BadgeCheck size={16} />}</span>{toast}</div>}
    </div>
  )
}
