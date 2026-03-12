import { useTranslation } from 'react-i18next'
import SEOHelmet  from '../components/SEO/SEOHelmet'
import PageLayout from '../components/Layout/PageLayout'
import { Ruler, Truck, ShieldCheck, MessageSquare, Wrench, DollarSign } from 'lucide-react'

export default function ServicesPage() {
  const { t } = useTranslation()

  const services = [
    { icon:<Ruler size={32}/>,        title: t('services.s1title'), desc: t('services.s1desc') },
    { icon:<Truck size={32}/>,        title: t('services.s2title'), desc: t('services.s2desc') },
    { icon:<ShieldCheck size={32}/>,  title: t('services.s3title'), desc: t('services.s3desc') },
    { icon:<MessageSquare size={32}/>,title: t('services.s4title'), desc: t('services.s4desc') },
    { icon:<Wrench size={32}/>,       title: t('services.s5title'), desc: t('services.s5desc') },
    { icon:<DollarSign size={32}/>,   title: t('services.s6title'), desc: t('services.s6desc') },
  ]

  return (
    <>
      <SEOHelmet title={t('nav.services')} />
      <PageLayout>
        <div className="pt-28 pb-20 bg-[#1a1a1a] min-h-screen">
          <div className="max-w-6xl mx-auto px-4">

            <div className="text-center mb-16">
              <span className="inline-block border border-[#C8973A]/40 text-[#C8973A] text-sm px-4 py-2 rounded-full mb-4">
                {t('services.badge')}
              </span>
              <h1 className="text-4xl font-black text-white font-['Cairo']">{t('services.title')}</h1>
              <div className="w-16 h-0.5 gold-gradient mx-auto mt-4"/>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s,i) => (
                <div key={i}
                  className="group bg-[#111] border border-[#C8973A]/20 hover:border-[#C8973A]/60 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C8973A]/10">
                  <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center text-black mb-5 group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                  <h3 className="text-white font-bold text-lg font-['Cairo'] mb-2">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </PageLayout>
    </>
  )
}
