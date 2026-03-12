import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Phone, MessageCircle, Instagram, Facebook } from 'lucide-react'

const WA = '9963765347'

export default function Footer() {
  const { t } = useTranslation()
  const year  = new Date().getFullYear()

  return (
    <footer className="bg-[#111] border-t border-[#C8973A]/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Brand */}
        <div>
          <span className="text-2xl font-black gold-text font-['Cairo'] block mb-1">خبراء الخزائن</span>
          <span className="text-xs text-gray-500 tracking-widest block mb-4">KHOBARA AL-KHAZAEN</span>
          <p className="text-gray-400 text-sm leading-relaxed">{t('footer.desc')}</p>
          <div className="flex gap-3 mt-5">
            {[Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#"
                className="w-9 h-9 rounded-full border border-[#C8973A]/30 flex items-center justify-center text-[#C8973A] hover:bg-[#C8973A] hover:text-black transition-all">
                <Icon size={16}/>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-[#C8973A] font-bold mb-5 font-['Cairo']">{t('footer.links')}</h3>
          <ul className="space-y-2.5">
            {[
              ['/','nav.home'],['/products','nav.products'],
              ['/about','nav.about'],['/services','nav.services'],['/contact','nav.contact']
            ].map(([to, key]) => (
              <li key={to}>
                <Link to={to} className="text-gray-400 hover:text-[#C8973A] text-sm transition-colors">{t(key)}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-[#C8973A] font-bold mb-5 font-['Cairo']">{t('footer.contact')}</h3>
          <ul className="space-y-3">
            <li>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-[#C8973A] text-sm transition-colors">
                <MessageCircle size={16} className="text-[#C8973A]"/>
                {t('footer.whatsapp')}: +{WA}
              </a>
            </li>
            <li>
              <a href={`tel:+${WA}`}
                className="flex items-center gap-2 text-gray-400 hover:text-[#C8973A] text-sm transition-colors">
                <Phone size={16} className="text-[#C8973A]"/>
                {t('footer.phone')}: +{WA}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#C8973A]/10 mt-12 pt-6 text-center text-xs text-gray-600">
        © {year} خبراء الخزائن. {t('footer.rights')}
      </div>
    </footer>
  )
}
