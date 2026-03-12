import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'
import { Package, Megaphone, Eye, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Overview() {
  const { t }              = useTranslation()
  const { products, ads }  = useApp()
  const activeAds          = ads.filter(a => a.active)

  const stats = [
    { icon:<Package size={24}/>,   label: t('dash.products'), value: products.length,  to:'/dashboard/products', color:'text-blue-400'  },
    { icon:<Megaphone size={24}/>, label: t('dash.ads'),      value: ads.length,        to:'/dashboard/ads',      color:'text-purple-400'},
    { icon:<Eye size={24}/>,       label:'إعلانات نشطة',      value: activeAds.length,  to:'/dashboard/ads',      color:'text-green-400' },
    { icon:<TrendingUp size={24}/>,label:'فئات المنتجات',     value: 5,                 to:'/dashboard/products', color:'text-[#C8973A]' },
  ]

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-black text-white font-['Cairo']">📊 {t('dash.overview')}</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s,i) => (
          <Link key={i} to={s.to}
            className="bg-[#0d0d0d] border border-[#C8973A]/20 hover:border-[#C8973A]/60 rounded-2xl p-6 transition-all hover:-translate-y-0.5 group">
            <div className={`${s.color} mb-3 group-hover:scale-110 transition-transform inline-block`}>{s.icon}</div>
            <p className="text-3xl font-black text-white">{s.value}</p>
            <p className="text-gray-500 text-sm mt-1 font-['Cairo']">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Products */}
      <div className="bg-[#0d0d0d] border border-[#C8973A]/20 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-white font-['Cairo']">آخر المنتجات</h2>
          <Link to="/dashboard/products" className="text-[#C8973A] text-sm hover:underline">{t('products.viewAll')}</Link>
        </div>
        <div className="space-y-3">
          {products.slice(0,5).map(p => (
            <div key={p.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#C8973A]/5 transition">
              <img src={p.image} alt={p.nameAr} className="w-12 h-12 rounded-lg object-cover"/>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium font-['Cairo'] truncate">{p.nameAr}</p>
                <p className="text-gray-500 text-xs">{p.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
