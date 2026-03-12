import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import SEOHelmet   from '../components/SEO/SEOHelmet'
import PageLayout  from '../components/Layout/PageLayout'
import { ArrowLeft, ArrowRight, Star, Award, Users } from 'lucide-react'

export default function Home() {
  const { t }    = useTranslation()
  const { lang, products, ads } = useApp()
  const isRTL    = lang === 'ar'
  const Arrow    = isRTL ? ArrowLeft : ArrowRight
  const activeAds = ads.filter(a => a.active)

  return (
    <>
      <SEOHelmet />
      <PageLayout>

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-[#111]">
          <div className="absolute inset-0"
               style={{backgroundImage:'radial-gradient(ellipse at 70% 50%, #C8973A15 0%, transparent 70%)' }}/>
          <div className="absolute inset-0"
               style={{backgroundImage:'radial-gradient(ellipse at 30% 80%, #C8973A08 0%, transparent 60%)' }}/>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 border border-[#C8973A]/40 text-[#C8973A] text-sm px-4 py-2 rounded-full mb-8 font-medium">
                <Star size={14} className="fill-[#C8973A]"/> {t('hero.badge')}
              </span>
              <h1 className="text-5xl sm:text-7xl font-black leading-tight font-['Cairo'] text-white mb-2">
                {t('hero.title1')}
              </h1>
              <h1 className="text-5xl sm:text-7xl font-black leading-tight font-['Cairo'] gold-text mb-8">
                {t('hero.title2')}
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
                {t('hero.subtitle')}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products"
                  className="flex items-center gap-2 gold-gradient text-black font-bold px-8 py-4 rounded-2xl hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-[#C8973A]/20">
                  {t('hero.cta1')} <Arrow size={20}/>
                </Link>
                <Link to="/contact"
                  className="flex items-center gap-2 border border-[#C8973A]/50 text-[#C8973A] font-bold px-8 py-4 rounded-2xl hover:bg-[#C8973A]/10 transition-all">
                  {t('hero.cta2')}
                </Link>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-10 mt-16 pt-10 border-t border-white/10">
                {[
                  { icon:<Award size={22}/>,  num:'10+',  label: t('hero.stat1') },
                  { icon:<Users size={22}/>,  num:'500+', label: t('hero.stat2') },
                  { icon:<Star  size={22}/>,  num:'50+',  label: t('hero.stat3') },
                ].map((s,i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-[#C8973A]">{s.icon}</span>
                    <div>
                      <p className="text-2xl font-black text-white">{s.num}</p>
                      <p className="text-xs text-gray-500">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── ADS SECTION ── */}
        {activeAds.length > 0 && (
          <section className="py-20 bg-[#111]">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-black text-white font-['Cairo']">{t('ads.title')}</h2>
                <p className="text-gray-400 mt-2">{t('ads.subtitle')}</p>
                <div className="w-16 h-0.5 gold-gradient mx-auto mt-4"/>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeAds.map(ad => (
                  <div key={ad.id}
                    className="relative overflow-hidden rounded-3xl group cursor-pointer border border-[#C8973A]/20 hover:border-[#C8973A]/60 transition-all duration-500">
                    <img src={ad.image} alt={lang==='ar'?ad.titleAr:ad.titleEn}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"/>
                    <div className="absolute bottom-0 p-6">
                      <h3 className="text-xl font-black text-white font-['Cairo']">
                        {lang==='ar' ? ad.titleAr : ad.titleEn}
                      </h3>
                      <p className="text-gray-300 text-sm mt-1">
                        {lang==='ar' ? ad.descAr : ad.descEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── FEATURED PRODUCTS ── */}
        <section className="py-20 bg-[#1a1a1a]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-white font-['Cairo']">{t('products.title')}</h2>
              <p className="text-gray-400 mt-2">{t('products.subtitle')}</p>
              <div className="w-16 h-0.5 gold-gradient mx-auto mt-4"/>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(0,6).map(p => (
                <div key={p.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#C8973A]/20 hover:border-[#C8973A]/60 transition-all duration-500 bg-[#111]">
                  <div className="overflow-hidden h-64">
                    <img src={p.image} alt={lang==='ar'?p.nameAr:p.nameEn}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-[#C8973A] bg-[#C8973A]/10 px-2 py-1 rounded-full">
                      {t(`products.${p.category}`)}
                    </span>
                    <h3 className="mt-2 text-white font-bold font-['Cairo']">
                      {lang==='ar' ? p.nameAr : p.nameEn}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {lang==='ar' ? p.descAr : p.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/products"
                className="inline-flex items-center gap-2 border border-[#C8973A] text-[#C8973A] font-bold px-8 py-3 rounded-2xl hover:bg-[#C8973A] hover:text-black transition-all">
                {t('products.viewAll')} <Arrow size={18}/>
              </Link>
            </div>
          </div>
        </section>

      </PageLayout>
    </>
  )
}
