import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SEOHelmet  from '../components/SEO/SEOHelmet'
import PageLayout from '../components/Layout/PageLayout'
import { MessageCircle, Phone, Send } from 'lucide-react'
import toast from 'react-hot-toast'

const WA = '9963765347'

export default function ContactPage() {
  const { t } = useTranslation()
  const [form, setForm]       = useState({ name:'', phone:'', message:'' })
  const [loading, setLoading] = useState(false)

  const handleSend = (e) => {
    e.preventDefault()
    if (!form.name || !form.message) {
      toast.error('يرجى ملء جميع الحقول')
      return
    }
    setLoading(true)
    const text = `مرحباً، أنا ${form.name}%0aرقمي: ${form.phone}%0aرسالتي: ${form.message}`
    setTimeout(() => {
      window.open(`https://wa.me/${WA}?text=${text}`, '_blank')
      toast.success('تم فتح واتساب!')
      setForm({ name:'', phone:'', message:'' })
      setLoading(false)
    }, 500)
  }

  return (
    <>
      <SEOHelmet title={t('nav.contact')} />
      <PageLayout>
        <div className="pt-28 pb-20 bg-[#1a1a1a] min-h-screen">
          <div className="max-w-4xl mx-auto px-4">

            <div className="text-center mb-12">
              <span className="inline-block border border-[#C8973A]/40 text-[#C8973A] text-sm px-4 py-2 rounded-full mb-4">
                {t('contact.badge')}
              </span>
              <h1 className="text-4xl font-black text-white font-['Cairo']">{t('contact.title')}</h1>
              <p className="text-gray-400 mt-3">{t('contact.subtitle')}</p>
              <div className="w-16 h-0.5 gold-gradient mx-auto mt-4"/>
            </div>

            <div className="grid md:grid-cols-2 gap-8">

              {/* Form */}
              <form onSubmit={handleSend}
                className="bg-[#111] border border-[#C8973A]/20 rounded-3xl p-8 space-y-5">
                {[
                  { key:'name',    label: t('contact.name'),    type:'text',  ph: t('contact.name') },
                  { key:'phone',   label: t('contact.phone'),   type:'tel',   ph: '+966...' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-medium text-gray-300 mb-2 font-['Cairo']">{f.label}</label>
                    <input type={f.type} placeholder={f.ph} value={form[f.key]}
                      onChange={e=>setForm({...form,[f.key]:e.target.value})}
                      className="w-full bg-[#1a1a1a] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-3 outline-none transition-colors font-['Cairo'] placeholder:text-gray-600"/>
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2 font-['Cairo']">{t('contact.message')}</label>
                  <textarea rows={4} placeholder={t('contact.messagePH')} value={form.message}
                    onChange={e=>setForm({...form,message:e.target.value})}
                    className="w-full bg-[#1a1a1a] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-3 outline-none transition-colors resize-none font-['Cairo'] placeholder:text-gray-600"/>
                </div>
                <button type="submit" disabled={loading}
                  className="w-full flex items-center justify-center gap-3 gold-gradient text-black font-bold py-4 rounded-2xl hover:opacity-90 transition-all hover:scale-[1.02] disabled:opacity-60">
                  {loading ? t('contact.sending') : <><MessageCircle size={20}/>{t('contact.send')}</>}
                </button>
              </form>

              {/* Info */}
              <div className="space-y-5">
                <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer"
                  className="flex items-center gap-4 bg-[#111] border border-[#C8973A]/20 hover:border-[#C8973A]/60 rounded-2xl p-6 transition-all group">
                  <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MessageCircle size={26} className="text-black"/>
                  </div>
                  <div>
                    <p className="text-white font-bold font-['Cairo']">{t('contact.send')}</p>
                    <p className="text-gray-400 text-sm">+{WA}</p>
                  </div>
                </a>

                <a href={`tel:+${WA}`}
                  className="flex items-center gap-4 bg-[#111] border border-[#C8973A]/20 hover:border-[#C8973A]/60 rounded-2xl p-6 transition-all group">
                  <div className="w-14 h-14 rounded-2xl gold-gradient flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone size={26} className="text-black"/>
                  </div>
                  <div>
                    <p className="text-white font-bold font-['Cairo']">{t('contact.callUs')}</p>
                    <p className="text-gray-400 text-sm">+{WA}</p>
                  </div>
                </a>

                <div className="bg-[#111] border border-[#C8973A]/20 rounded-2xl p-6">
                  <p className="text-[#C8973A] font-bold font-['Cairo'] mb-2">{t('contact.visitUs')}</p>
                  <p className="text-gray-400 text-sm">📍 الفرع الأول</p>
                  <p className="text-gray-400 text-sm mt-1">📍 الفرع الثاني</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    </>
  )
}
