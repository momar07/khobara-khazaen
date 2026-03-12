import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'
import { Plus, Pencil, Trash2, X, ToggleLeft, ToggleRight } from 'lucide-react'
import toast from 'react-hot-toast'

const EMPTY = { titleAr:'', titleEn:'', descAr:'', descEn:'', image:'', active:true }

export default function ManageAds() {
  const { t }                        = useTranslation()
  const { ads, addAd, updateAd, deleteAd } = useApp()
  const [showModal, setShowModal]    = useState(false)
  const [editItem,  setEditItem]     = useState(null)
  const [form,      setForm]         = useState(EMPTY)

  const openAdd  = ()  => { setEditItem(null); setForm(EMPTY); setShowModal(true) }
  const openEdit = (a) => { setEditItem(a);    setForm(a);     setShowModal(true) }

  const handleSave = () => {
    if (!form.titleAr || !form.image) { toast.error('يرجى ملء العنوان والصورة'); return }
    editItem ? updateAd({...editItem,...form}) : addAd(form)
    toast.success(editItem ? 'تم التعديل ✅' : 'تمت الإضافة ✅')
    setShowModal(false)
  }

  const toggleActive = (ad) => {
    updateAd({...ad, active:!ad.active})
    toast.success(ad.active ? 'تم إيقاف الإعلان' : 'تم تفعيل الإعلان')
  }

  const handleDelete = (id) => {
    if (window.confirm(t('dash.confirm'))) { deleteAd(id); toast.success('تم الحذف') }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-white font-['Cairo']">📢 {t('dash.ads')}</h1>
        <button onClick={openAdd}
          className="flex items-center gap-2 gold-gradient text-black font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition">
          <Plus size={18}/>{t('dash.addAd')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ads.map(ad => (
          <div key={ad.id} className={`bg-[#0d0d0d] border rounded-2xl overflow-hidden transition-all ${ad.active?'border-[#C8973A]/40':'border-gray-700/40 opacity-60'}`}>
            <div className="relative h-48 overflow-hidden">
              <img src={ad.image} alt={ad.titleAr} className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
              <span className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-bold ${ad.active?'bg-green-500 text-white':'bg-gray-600 text-gray-300'}`}>
                {ad.active ? t('dash.active') : t('dash.inactive')}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-white font-bold font-['Cairo']">{ad.titleAr}</h3>
              <p className="text-gray-500 text-sm mt-1">{ad.descAr}</p>
              <div className="flex items-center gap-2 mt-4">
                <button onClick={()=>toggleActive(ad)} className={`p-2 rounded-lg transition ${ad.active?'text-green-400 hover:bg-green-500/10':'text-gray-500 hover:bg-white/5'}`}>
                  {ad.active ? <ToggleRight size={20}/> : <ToggleLeft size={20}/>}
                </button>
                <button onClick={()=>openEdit(ad)} className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-lg transition"><Pencil size={18}/></button>
                <button onClick={()=>handleDelete(ad.id)} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition"><Trash2 size={18}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" dir="rtl">
          <div className="bg-[#1a1a1a] border border-[#C8973A]/30 rounded-3xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-white font-['Cairo']">{editItem?'✏️ تعديل':'➕ إضافة'} إعلان</h2>
              <button onClick={()=>setShowModal(false)} className="text-gray-500 hover:text-white"><X size={22}/></button>
            </div>
            <div className="space-y-4">
              {[
                {label:'العنوان بالعربي',    key:'titleAr'},
                {label:'العنوان بالإنجليزي', key:'titleEn'},
                {label:'الوصف بالعربي',      key:'descAr'},
                {label:'الوصف بالإنجليزي',   key:'descEn'},
                {label:'رابط الصورة',        key:'image'},
              ].map(f=>(
                <div key={f.key}>
                  <label className="block text-sm text-gray-400 mb-1.5 font-['Cairo']">{f.label}</label>
                  <input value={form[f.key]||''} onChange={e=>setForm({...form,[f.key]:e.target.value})}
                    className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-2.5 outline-none transition font-['Cairo']"/>
                </div>
              ))}
              <label className="flex items-center gap-3 cursor-pointer">
                <div onClick={()=>setForm({...form,active:!form.active})}
                  className={`w-12 h-6 rounded-full transition-colors ${form.active?'bg-green-500':'bg-gray-700'} relative`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${form.active?'right-1':'left-1'}`}/>
                </div>
                <span className="text-gray-300 text-sm font-['Cairo']">{form.active ? t('dash.active') : t('dash.inactive')}</span>
              </label>
            </div>
            {form.image && (
              <div className="mt-4 rounded-xl overflow-hidden h-32">
                <img src={form.image} alt="preview" className="w-full h-full object-cover" onError={e=>e.target.style.display='none'}/>
              </div>
            )}
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex-1 gold-gradient text-black font-bold py-3 rounded-xl hover:opacity-90 transition font-['Cairo']">{t('dash.save')}</button>
              <button onClick={()=>setShowModal(false)} className="flex-1 bg-[#111] text-gray-400 py-3 rounded-xl hover:bg-white/5 transition font-['Cairo']">{t('dash.cancel')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
