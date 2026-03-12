import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

const ADMIN = { username: 'admin', password: 'khobara2024' }

const DEFAULT_PRODUCTS = [
  { id:1, nameAr:'خزانة كلاسيك ملكية',   nameEn:'Royal Classic Wardrobe',  category:'classic', image:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', descAr:'خزانة فاخرة بتصميم كلاسيكي أنيق',   descEn:'Luxury wardrobe with elegant classic design' },
  { id:2, nameAr:'خزانة مودرن مينيمال',   nameEn:'Minimal Modern Wardrobe', category:'modern',  image:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600', descAr:'تصميم عصري بخطوط نظيفة وأناقة مودرن', descEn:'Contemporary design with clean lines' },
  { id:3, nameAr:'خزانة غرفة نوم فاخرة',  nameEn:'Luxury Bedroom Wardrobe', category:'bedroom', image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600', descAr:'مثالية لغرف النوم الفاخرة',            descEn:'Perfect for luxury bedrooms' },
  { id:4, nameAr:'خزانة مكتب تنفيذي',     nameEn:'Executive Office Cabinet', category:'office',  image:'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600', descAr:'خزانة مكتبية للمديرين التنفيذيين',  descEn:'Office cabinet for executives' },
  { id:5, nameAr:'خزانة أطفال ملونة',     nameEn:'Colorful Kids Wardrobe',  category:'kids',    image:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600', descAr:'خزانة مبهجة وعملية لغرف الأطفال',  descEn:'Fun and practical for kids rooms' },
  { id:6, nameAr:'خزانة كلاسيك ذهبية',   nameEn:'Golden Classic Wardrobe', category:'classic', image:'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600', descAr:'فخامة الذهب في تصميم خزانتك',       descEn:'Golden luxury in your wardrobe design' },
]

const DEFAULT_ADS = [
  { id:1, titleAr:'عرض الصيف 🌟',         titleEn:'Summer Sale 🌟',          descAr:'خصم 20% على جميع الخزائن الكلاسيكية', descEn:'20% off all classic wardrobes', image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', active:true },
  { id:2, titleAr:'تشكيلة جديدة وصلت ✨', titleEn:'New Collection Arrived ✨', descAr:'استكشف أحدث تصاميم الخزائن المودرن',  descEn:'Explore the latest modern wardrobe designs', image:'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800', active:true },
]

export const AppProvider = ({ children }) => {
  const [lang,     setLang]     = useState('ar')
  const [isAuth,   setIsAuth]   = useState(() => !!localStorage.getItem('kk_auth'))
  const [products, setProducts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kk_products')) || DEFAULT_PRODUCTS }
    catch { return DEFAULT_PRODUCTS }
  })
  const [ads, setAds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kk_ads')) || DEFAULT_ADS }
    catch { return DEFAULT_ADS }
  })

  useEffect(() => { localStorage.setItem('kk_products', JSON.stringify(products)) }, [products])
  useEffect(() => { localStorage.setItem('kk_ads',      JSON.stringify(ads))      }, [ads])

  const login  = (u, p) => { if (u===ADMIN.username && p===ADMIN.password) { localStorage.setItem('kk_auth','1'); setIsAuth(true); return true } return false }
  const logout = ()     => { localStorage.removeItem('kk_auth'); setIsAuth(false) }

  // Products CRUD
  const addProduct    = (p)  => setProducts(prev => [...prev, { ...p, id: Date.now() }])
  const updateProduct = (p)  => setProducts(prev => prev.map(x => x.id===p.id ? p : x))
  const deleteProduct = (id) => setProducts(prev => prev.filter(x => x.id!==id))

  // Ads CRUD
  const addAd    = (a)  => setAds(prev => [...prev, { ...a, id: Date.now() }])
  const updateAd = (a)  => setAds(prev => prev.map(x => x.id===a.id ? a : x))
  const deleteAd = (id) => setAds(prev => prev.filter(x => x.id!==id))

  return (
    <AppContext.Provider value={{
      lang, setLang,
      isAuth, login, logout,
      products, addProduct, updateProduct, deleteProduct,
      ads, addAd, updateAd, deleteAd,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
