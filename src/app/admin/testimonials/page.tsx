'use client'
import { useEffect, useState } from 'react'
import { getAllTestimonials, addTestimonial, updateTestimonial, deleteTestimonial } from '@/lib/firestore'
import { DEFAULT_TESTIMONIALS, type Testimonial } from '@/types'
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX, FiStar, FiEye, FiEyeOff } from 'react-icons/fi'
import { toast } from 'sonner'

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState({ clientName: '', comment: '', rating: 5, caseType: '', location: '' })

  useEffect(() => {
    getAllTestimonials().then((t) => { if (t.length) setTestimonials(t) })
  }, [])

  const resetForm = () => { setForm({ clientName: '', comment: '', rating: 5, caseType: '', location: '' }); setEditId(null); setShowForm(false) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editId) {
        await updateTestimonial(editId, form)
        setTestimonials((prev) => prev.map((t) => t.id === editId ? { ...t, ...form } : t))
        toast.success('Testimonial updated')
      } else {
        const ref = await addTestimonial({ ...form, isVisible: true, createdAt: new Date().toISOString() })
        setTestimonials((prev) => [...prev, { id: ref.id, ...form, isVisible: true, createdAt: new Date().toISOString() }])
        toast.success('Testimonial added')
      }
      resetForm()
    } catch { toast.error('Failed to save') }
  }

  const handleEdit = (t: Testimonial) => {
    setForm({ clientName: t.clientName, comment: t.comment, rating: t.rating, caseType: t.caseType, location: t.location })
    setEditId(t.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return
    try {
      await deleteTestimonial(id)
      setTestimonials((prev) => prev.filter((t) => t.id !== id))
      toast.success('Deleted')
    } catch { toast.error('Failed to delete') }
  }

  const toggleVisibility = async (t: Testimonial) => {
    try {
      await updateTestimonial(t.id, { isVisible: !t.isVisible })
      setTestimonials((prev) => prev.map((x) => x.id === t.id ? { ...x, isVisible: !x.isVisible } : x))
    } catch { toast.error('Failed to update') }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-bold text-dark">Testimonials</h1>
        <button onClick={() => { resetForm(); setShowForm(!showForm) }} className="btn-primary text-xs">
          {showForm ? <><FiX size={14} /> Cancel</> : <><FiPlus size={14} /> Add Testimonial</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="admin-card mb-6 space-y-4">
          <h2 className="font-display font-bold text-dark">{editId ? 'Edit' : 'Add'} Testimonial</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label-text">Client Name</label>
              <input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Case Type</label>
              <input value={form.caseType} onChange={(e) => setForm({ ...form, caseType: e.target.value })} className="input-field" placeholder="e.g. Property Dispute" required />
            </div>
            <div>
              <label className="label-text">Location</label>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input-field" placeholder="e.g. Hyderabad" required />
            </div>
          </div>
          <div>
            <label className="label-text">Comment</label>
            <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="input-field" rows={3} required />
          </div>
          <div>
            <label className="label-text">Rating</label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => setForm({ ...form, rating: star })}>
                  <FiStar className={`w-6 h-6 ${star <= form.rating ? 'fill-accent text-accent' : 'text-gray-300'}`} />
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn-primary">
            <FiSave size={14} /> {editId ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className={`admin-card ${!t.isVisible ? 'opacity-50' : ''}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="font-body font-semibold text-dark text-sm">{t.clientName}</span>
                  <span className="badge-gold text-xs">{t.caseType}</span>
                  <span className="text-xs text-muted">{t.location}</span>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <FiStar key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted line-clamp-2">&ldquo;{t.comment}&rdquo;</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => toggleVisibility(t)} className="p-2 text-muted hover:text-primary transition-colors" title={t.isVisible ? 'Hide' : 'Show'}>
                  {t.isVisible ? <FiEye size={15} /> : <FiEyeOff size={15} />}
                </button>
                <button onClick={() => handleEdit(t)} className="p-2 text-muted hover:text-primary transition-colors">
                  <FiEdit2 size={15} />
                </button>
                <button onClick={() => handleDelete(t.id)} className="p-2 text-muted hover:text-red-500 transition-colors">
                  <FiTrash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && <p className="text-center text-muted py-8 text-sm">No testimonials yet.</p>}
      </div>
    </div>
  )
}
