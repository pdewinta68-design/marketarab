export const PRODUCTS = [
  { id: 'apple', name: 'Apel Fuji', arabic: 'تُفَّاحٌ', emoji: '🍎', price: 8500, cost: 5200, color: '#e94d4b', stock: 12, type: 'apple', tag: 'Favorit' },
  { id: 'banana', name: 'Pisang Cavendish', arabic: 'مَوْزٌ', emoji: '🍌', price: 6500, cost: 3800, color: '#f6c945', stock: 14, type: 'banana', tag: 'Laris' },
  { id: 'orange', name: 'Jeruk Mandarin', arabic: 'بُرْتُقَالٌ', emoji: '🍊', price: 7000, cost: 4200, color: '#f39a38', stock: 10, type: 'orange', tag: 'Segar' },
  { id: 'strawberry', name: 'Stroberi', arabic: 'فَرَاوِلَةٌ', emoji: '🍓', price: 12000, cost: 7600, color: '#e94b65', stock: 8, type: 'strawberry', tag: 'Premium' },
  { id: 'grape', name: 'Anggur Ungu', arabic: 'عِنَبٌ', emoji: '🍇', price: 15000, cost: 9500, color: '#8060bd', stock: 9, type: 'grape', tag: 'Premium' },
  { id: 'watermelon', name: 'Semangka', arabic: 'بِطِّيخٌ', emoji: '🍉', price: 18000, cost: 11200, color: '#4aaf70', stock: 7, type: 'watermelon', tag: 'Favorit' },
  { id: 'pineapple', name: 'Nanas Madu', arabic: 'أَنَانَاسٌ', emoji: '🍍', price: 13500, cost: 8200, color: '#e6b83f', stock: 8, type: 'pineapple', tag: 'Segar' },
  { id: 'mango', name: 'Mangga Harum', arabic: 'مَانْجُو', emoji: '🥭', price: 11000, cost: 6700, color: '#f0a33d', stock: 10, type: 'mango', tag: 'Laris' },
  { id: 'lemon', name: 'Lemon', arabic: 'لَيْمُونٌ', emoji: '🍋', price: 9000, cost: 5500, color: '#e8d34e', stock: 9, type: 'lemon', tag: 'Segar' },
  { id: 'pear', name: 'Pir', arabic: 'كُمَّثْرَى', emoji: '🍐', price: 10500, cost: 6400, color: '#a9bd58', stock: 9, type: 'pear', tag: 'Manis' },
]

export const formatRupiah = (value) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
