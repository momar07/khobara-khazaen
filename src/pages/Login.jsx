import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../context/AppContext'
import { Lock, User, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const { t }         = useTranslation()
  const { login }     = useApp()
  const navigate      = useNavigate()
  const [form, setForm]       = useState({ username:'', password:'' })
  const [showPw, setShowPw]   = useState(false)
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      if (login(form.username, form.password)) {
        navigate('/dashboard')
      } else {
        setError(t('login.error'))
      }
      setLoading(false)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-[#111] flex items-center justify-center px-4"
         style={{backgroundImage:'radial-gradient(ellipse at 50% 50%, #C8973A10 0%, transparent 70%)'}}>
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-10">
          <span className="text-3xl font-black gold-text font-['Cairo'] block">خبراء الخزائن</span>
          <span className="text-xs text-gray-500 tracking-widest">KHOBARA AL-KHAZAEN</span>
          <p className="text-gray-400 text-sm mt-3">{t('login.subtitle')}</p>
        </div>

        {/* Card */}
        <div className="bg-[#1a1a1a] border border-[#C8973A]/20 rounded-3xl p-8 shadow-2xl">
          <h1 className="text-xl font-black text-white font-['Cairo'] mb-6">{t('login.title')}</h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <User size={18} className="absolute right-4 top-3.5 text-gray-500"/>
              <input type="text" placeholder={t('login.user')} value={form.username}
                onChange={e=>setForm({...form,username:e.target.value})}
                className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl pr-12 pl-4 py-3 outline-none transition-colors font-['Cairo'] placeholder:text-gray-600"/>
            </div>
            <div className="relative">
              <Lock size={18} className="absolute right-4 top-3.5 text-gray-500"/>
              <input type={showPw?'text':'password'} placeholder={t('login.pass')} value={form.password}
                onChange={e=>setForm({...form,password:e.target.value})}
                className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl pr-12 pl-10 py-3 outline-none transition-colors font-['Cairo'] placeholder:text-gray-600"/>
              <button type="button" onClick={()=>setShowPw(!showPw)}
                className="absolute left-4 top-3.5 text-gray-500 hover:text-[#C8973A]">
                {showPw ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </div>

            {error && <p className="text-red-400 text-sm text-center font-['Cairo']">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full gold-gradient text-black font-bold py-3.5 rounded-xl hover:opacity-90 transition-all hover:scale-[1.02] disabled:opacity-60 font-['Cairo']">
              {loading ? '...' : t('login.btn')}
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-6 font-['Cairo']">
            admin / khobara2024
          </p>
        </div>
      </div>
    </div>
  )
}
