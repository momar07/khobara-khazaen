import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react'
import toast from 'react-hot-toast'

const EMPTY = { nameAr:'', nameEn:'', category:'classic', image:'', descAr:'', descEn:'' }
const CATS  = ['classic','modern','bedroom','office','kids']

export default function ManageProducts() {
  const { t }                               = useTranslation()
  const { products, addProduct, updateProduct, deleteProduct } = useApp()
  const [search,    setSearch]    = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editItem,  setEditItem]  = useState(null)
  const [form,      setForm]      = useState(EMPTY)

  const filtered = products.filter(p =>
    p.nameAr.includes(search) || p.nameEn.toLowerCase().includes(search.toLowerCase()) || p.category.includes(search)
  )

  const openAdd  = ()    => { setEditItem(null); setForm(EMPTY); setShowModal(true) }
  const openEdit = (p)   => { setEditItem(p);    setForm(p);     setShowModal(true) }

  const handleSave = () => {
    if (!form.nameAr || !form.image) { toast.error('يرجى ملء الاسم والصورة'); return }
    editItem ? updateProduct({...editItem,...form}) : addProduct(form)
    toast.success(editItem ? 'تم التعديل ✅' : 'تمت الإضافة ✅')
    setShowModal(false)
  }

  const handleDelete = (id) => {
    if (window.confirm(t('dash.confirm'))) {
      deleteProduct(id)
      toast.success('تم الحذف')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-white font-['Cairo']">📦 {t('dash.products')}</h1>
        <button onClick={openAdd}
          className="flex items-center gap-2 gold-gradient text-black font-bold px-5 py-2.5 rounded-xl hover:opacity-90 transition">
          <Plus size={18}/>{t('dash.addProduct')}
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute right-4 top-3.5 text-gray-500"/>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="بحث..."
          className="w-full bg-[#0d0d0d] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl pr-12 pl-4 py-3 outline-none transition font-['Cairo'] placeholder:text-gray-600"/>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(p => (
          <div key={p.id} className="bg-[#0d0d0d] border border-[#C8973A]/20 rounded-2xl overflow-hidden group">
            <div className="relative overflow-hidden h-44">
              <img src={p.image} alt={p.nameAr} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
              <div className="absolute top-2 left-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={()=>openEdit(p)} className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white hover:bg-blue-600 transition"><Pencil size={14}/></button>
                <button onClick={()=>handleDelete(p.id)} className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white hover:bg-red-600 transition"><Trash2 size={14}/></button>
              </div>
            </div>
            <div className="p-4">
              <span className="text-xs text-[#C8973A] bg-[#C8973A]/10 px-2 py-1 rounded-full">{p.category}</span>
              <p className="text-white font-bold font-['Cairo'] mt-2 text-sm">{p.nameAr}</p>
              <p className="text-gray-500 text-xs mt-0.5">{p.nameEn}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" dir="rtl">
          <div className="bg-[#1a1a1a] border border-[#C8973A]/30 rounded-3xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-white font-['Cairo']">{editItem?'✏️ تعديل':'➕ إضافة'} منتج</h2>
              <button onClick={()=>setShowModal(false)} className="text-gray-500 hover:text-white"><X size={22}/></button>
            </div>
            <div className="space-y-4">
              {[
                {label:'الاسم بالعربي',  key:'nameAr', type:'text'},
                {label:'الاسم بالإنجليزي',key:'nameEn',type:'text'},
                {label:'رابط الصورة',    key:'image',  type:'url'},
                {label:'الوصف بالعربي',  key:'descAr', type:'text'},
                {label:'الوصف بالإنجليزي',key:'descEn',type:'text'},
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-sm text-gray-400 mb-1.5 font-['Cairo']">{f.label}</label>
                  <input type={f.type} value={form[f.key]||''} onChange={e=>setForm({...form,[f.key]:e.target.value})}
                    className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-2.5 outline-none transition font-['Cairo'] placeholder:text-gray-600"/>
                </div>
              ))}
              <div>
                <label className="block text-sm text-gray-400 mb-1.5 font-['Cairo']">الفئة</label>
                <select value={form.category||'classic'} onChange={e=>setForm({...form,category:e.target.value})}
                  className="w-full bg-[#111] border border-[#C8973A]/20 focus:border-[#C8973A] text-white rounded-xl px-4 py-2.5 outline-none transition font-['Cairo']">
                  {CATS.map(c=><option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            {form.image && (
              <div className="mt-4 rounded-xl overflow-hidden h-32">
                <img src={form.image} alt="preview" className="w-full h-full object-cover" onError={e=>e.target.style.display='none'}/>
              </div>
            )}
            <div className="flex gap-3 mt-6">
              <button onClick={handleSave} className="flex-1 gold-gradient text-black font-bold py-3 rounded-xl hover:opacity-90 transition font-['Cairo']">{t('dash.save')}</button>
              <button onClick={()=>setShowModal(false)} className="flex-1 bg-[#111] text-gray-400 font-medium py-3 rounded-xl hover:bg-white/5 transition font-['Cairo']">{t('dash.cancel')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
