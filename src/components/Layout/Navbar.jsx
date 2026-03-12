import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'
import { Menu, X, Globe } from 'lucide-react'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { lang, setLang } = useApp()
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const toggleLang = () => {
    const next = lang === 'ar' ? 'en' : 'ar'
    setLang(next)
    i18n.changeLanguage(next)
    document.documentElement.dir  = next === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = next
  }

  const links = [
    { to:'/',         label: t('nav.home')     },
    { to:'/products', label: t('nav.products') },
    { to:'/about',    label: t('nav.about')    },
    { to:'/services', label: t('nav.services') },
    { to:'/contact',  label: t('nav.contact')  },
  ]

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#1a1a1a]/95 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex flex-col leading-tight">
            <span className="text-xl font-black gold-text font-['Cairo']">خبراء الخزائن</span>
            <span className="text-xs text-gray-400 tracking-widest">KHOBARA AL-KHAZAEN</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={`text-sm font-medium transition-colors hover:text-[#C8973A] ${
                  pathname===l.to ? 'text-[#C8973A]' : 'text-gray-300'
                }`}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            <button onClick={toggleLang}
              className="flex items-center gap-1.5 border border-[#C8973A]/50 text-[#C8973A] px-3 py-1.5 rounded-full text-xs font-bold hover:bg-[#C8973A] hover:text-black transition-all">
              <Globe size={14} />
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <Link to="/dashboard"
              className="hidden lg:block gold-gradient text-black text-xs font-bold px-4 py-2 rounded-full hover:opacity-90 transition">
              {t('nav.dashboard')}
            </Link>
            <button onClick={() => setOpen(!open)} className="lg:hidden text-gray-300">
              {open ? <X size={24}/> : <Menu size={24}/>}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden bg-[#1a1a1a] border-t border-[#C8973A]/20 py-4 space-y-1">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                className={`block px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname===l.to
                    ? 'text-[#C8973A] bg-[#C8973A]/10'
                    : 'text-gray-300 hover:text-[#C8973A] hover:bg-white/5'
                }`}>
                {l.label}
              </Link>
            ))}
            <Link to="/dashboard"
              className="block mx-4 mt-2 text-center gold-gradient text-black text-sm font-bold px-4 py-2.5 rounded-xl">
              {t('nav.dashboard')}
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
