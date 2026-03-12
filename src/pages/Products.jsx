import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp } from '../context/AppContext'
import SEOHelmet  from '../components/SEO/SEOHelmet'
import PageLayout from '../components/Layout/PageLayout'

export default function ProductsPage() {
  const { t }           = useTranslation()
  const { lang, products } = useApp()
  const [active, setActive] = useState('all')

  const cats = ['all','bedroom','office','kids','classic','modern']
  const filtered = active==='all' ? products : products.filter(p=>p.category===active)

  return (
    <>
      <SEOHelmet title={t('nav.products')} />
      <PageLayout>
        <div className="pt-28 pb-20 bg-[#1a1a1a] min-h-screen">
          <div className="max-w-7xl mx-auto px-4">

            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-black text-white font-['Cairo']">{t('products.title')}</h1>
              <p className="text-gray-400 mt-3">{t('products.subtitle')}</p>
              <div className="w-16 h-0.5 gold-gradient mx-auto mt-4"/>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {cats.map(c => (
                <button key={c} onClick={() => setActive(c)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    active===c
                      ? 'gold-gradient text-black shadow-lg shadow-[#C8973A]/20'
                      : 'border border-[#C8973A]/30 text-gray-400 hover:border-[#C8973A] hover:text-[#C8973A]'
                  }`}>
                  {t(`products.${c}`)}
                </button>
              ))}
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <p className="text-center text-gray-500 py-20">{t('products.noItems')}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map(p => (
                  <div key={p.id}
                    className="group overflow-hidden rounded-2xl border border-[#C8973A]/20 hover:border-[#C8973A]/60 transition-all duration-500 bg-[#111] hover:-translate-y-1 hover:shadow-xl hover:shadow-[#C8973A]/10">
                    <div className="overflow-hidden h-60">
                      <img src={p.image} alt={lang==='ar'?p.nameAr:p.nameEn}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"/>
                    </div>
                    <div className="p-4">
                      <span className="text-xs text-[#C8973A] bg-[#C8973A]/10 px-2 py-1 rounded-full">
                        {t(`products.${p.category}`)}
                      </span>
                      <h3 className="mt-2 text-white font-bold font-['Cairo'] text-base">
                        {lang==='ar' ? p.nameAr : p.nameEn}
                      </h3>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                        {lang==='ar' ? p.descAr : p.descEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageLayout>
    </>
  )
}
