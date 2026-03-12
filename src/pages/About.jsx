import { useTranslation } from 'react-i18next'
import SEOHelmet  from '../components/SEO/SEOHelmet'
import PageLayout from '../components/Layout/PageLayout'
import { MapPin, Eye } from 'lucide-react'

export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <>
      <SEOHelmet title={t('nav.about')} />
      <PageLayout>
        <div className="pt-28 pb-20 bg-[#1a1a1a] min-h-screen">
          <div className="max-w-5xl mx-auto px-4">

            {/* Badge + Title */}
            <div className="text-center mb-16">
              <span className="inline-block border border-[#C8973A]/40 text-[#C8973A] text-sm px-4 py-2 rounded-full mb-4">
                {t('about.badge')}
              </span>
              <h1 className="text-4xl font-black text-white font-['Cairo']">{t('about.title')}</h1>
              <div className="w-16 h-0.5 gold-gradient mx-auto mt-4"/>
            </div>

            {/* Body */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="space-y-5">
                <p className="text-gray-300 leading-relaxed text-lg">{t('about.body1')}</p>
                <p className="text-gray-400 leading-relaxed">{t('about.body2')}</p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 gold-gradient opacity-10 rounded-3xl blur-2xl"/>
                <div className="relative bg-[#111] border border-[#C8973A]/30 rounded-3xl p-8 text-center">
                  <p className="text-6xl font-black gold-text mb-2">10+</p>
                  <p className="text-gray-400">{t('hero.stat1')}</p>
                </div>
              </div>
            </div>

            {/* Branches */}
            <h2 className="text-2xl font-black text-white font-['Cairo'] mb-6">{t('about.branches')}</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {[t('about.branch1'), t('about.branch2')].map((b,i) => (
                <div key={i} className="flex items-center gap-4 bg-[#111] border border-[#C8973A]/20 rounded-2xl p-6">
                  <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-black"/>
                  </div>
                  <div>
                    <h3 className="text-white font-bold font-['Cairo']">{b}</h3>
                    <p className="text-gray-500 text-sm">خبراء الخزائن</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Vision */}
            <div className="bg-[#111] border border-[#C8973A]/30 rounded-3xl p-10 text-center">
              <Eye size={40} className="text-[#C8973A] mx-auto mb-4"/>
              <h2 className="text-2xl font-black text-white font-['Cairo'] mb-3">{t('about.vision')}</h2>
              <p className="text-gray-300 text-lg leading-relaxed max-w-2xl mx-auto">{t('about.visionText')}</p>
            </div>

          </div>
        </div>
      </PageLayout>
    </>
  )
}
