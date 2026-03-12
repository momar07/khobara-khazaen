import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'
import { Save, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Settings() {
  const { t }     = useTranslation()
  const { lang, setLang } = useApp()
  const [showPw, setShowPw] = useState(false)
  const [form, setForm]     = useState({ siteName:'خبراء الخزائن', whatsapp:'9963765347', newPass:'' })

  const handleSave = () => {
    toast.success('تم حفظ الإعدادات ✅')
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <h1 className="text-2xl font-black text-white font-['Cairo']">⚙️ {t('dash.settings')}</h1>

      <div className="bg-[#0d0d0d] border border-[#C8973A]/20 rounded-2xl p-8 space-y-6">

        {/* Site Name */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 font-['Cairo']">اسم الموقع</label>
          <input value={form.siteName} onChange={e=>setForm({...form,siteName:e.target.value})}
            className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-3 outline-none transition font-['Cairo']"/>
        </div>

        {/* WhatsApp */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 font-['Cairo']">رقم واتساب</label>
          <input value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})}
            className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-3 outline-none transition font-['Cairo']" dir="ltr"/>
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 font-['Cairo']">لغة الواجهة</label>
          <div className="flex gap-3">
            {['ar','en'].map(l => (
              <button key={l} onClick={()=>setLang(l)}
                className={`flex-1 py-3 rounded-xl font-bold transition-all font-['Cairo'] ${lang===l?'gold-gradient text-black':'bg-[#111] border border-[#C8973A]/20 text-gray-400 hover:border-[#C8973A]'}`}>
                {l==='ar' ? 'عربي' : 'English'}
              </button>
            ))}
          </div>
        </div>

        {/* New Password */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 font-['Cairo']">تغيير كلمة المرور</label>
          <div className="relative">
            <input type={showPw?'text':'password'} value={form.newPass}
              onChange={e=>setForm({...form,newPass:e.target.value})}
              placeholder="كلمة المرور الجديدة"
              className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl pr-4 pl-12 py-3 outline-none transition font-['Cairo'] placeholder:text-gray-600"/>
            <button onClick={()=>setShowPw(!showPw)} className="absolute left-4 top-3.5 text-gray-500 hover:text-[#C8973A]">
              {showPw?<EyeOff size={18}/>:<Eye size={18}/>}
            </button>
          </div>
        </div>

        <button onClick={handleSave}
          className="w-full flex items-center justify-center gap-2 gold-gradient text-black font-bold py-3.5 rounded-xl hover:opacity-90 transition font-['Cairo']">
          <Save size={18}/> {t('dash.save')}
        </button>
      </div>
    </div>
  )
}
