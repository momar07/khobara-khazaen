import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'
import { LayoutDashboard, Package, Megaphone, Settings, LogOut, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'

export default function DashboardLayout() {
  const { t }            = useTranslation()
  const { lang, logout } = useApp()
  const { pathname }     = useLocation()
  const navigate         = useNavigate()
  const isRTL            = lang === 'ar'
  const Chevron          = isRTL ? ChevronLeft : ChevronRight

  const navItems = [
    { path:'/dashboard',          icon:<LayoutDashboard size={20}/>, label: t('dash.overview')  },
    { path:'/dashboard/products', icon:<Package size={20}/>,         label: t('dash.products')  },
    { path:'/dashboard/ads',      icon:<Megaphone size={20}/>,       label: t('dash.ads')       },
    { path:'/dashboard/settings', icon:<Settings size={20}/>,        label: t('dash.settings')  },
  ]

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="flex h-screen bg-[#111]" dir="rtl">

      {/* Sidebar */}
      <aside className="w-64 bg-[#0d0d0d] border-l border-[#C8973A]/20 flex flex-col">
        <div className="p-6 border-b border-[#C8973A]/20">
          <span className="text-lg font-black gold-text font-['Cairo'] block">خبراء الخزائن</span>
          <span className="text-xs text-gray-600 mt-0.5 block">لوحة التحكم</span>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => {
            const active = pathname === item.path
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? 'gold-gradient text-black font-bold shadow-lg shadow-[#C8973A]/20'
                    : 'text-gray-400 hover:bg-[#C8973A]/10 hover:text-[#C8973A]'
                }`}>
                {item.icon}
                <span className="font-medium font-['Cairo']">{item.label}</span>
                {active && <Chevron size={16} className="mr-auto"/>}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-[#C8973A]/20 space-y-1">
          <Link to="/"
            className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-[#C8973A] hover:bg-[#C8973A]/10 rounded-xl transition">
            <ExternalLink size={20}/>
            <span className="font-['Cairo']">{t('dash.backToSite')}</span>
          </Link>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition">
            <LogOut size={20}/>
            <span className="font-['Cairo']">{t('dash.logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-[#0d0d0d] border-b border-[#C8973A]/20 px-8 py-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-white font-['Cairo']">{t('dash.welcome')} 👋</h2>
          <span className="text-xs text-gray-500">
            {new Date().toLocaleDateString('ar-SA',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}
          </span>
        </header>
        <div className="p-8"><Outlet /></div>
      </main>
    </div>
  )
}
