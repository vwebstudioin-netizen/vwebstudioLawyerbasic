'use client'
import { useEffect, useState } from 'react'
import { getAllPracticeAreas, addPracticeArea, updatePracticeArea, deletePracticeArea } from '@/lib/firestore'
import { DEFAULT_PRACTICE_AREAS, type PracticeArea } from '@/types'
import { FiPlus, FiEdit2, FiTrash2, FiSave, FiX } from 'react-icons/fi'
import { toast } from 'sonner'

const CATEGORIES = ['Litigation', 'Corporate', 'Family', 'Property', 'Criminal', 'Tax'] as const
const ICONS = ['FiShield', 'FiHome', 'FiHeart', 'FiBriefcase', 'FiFileText', 'FiPercent']

export default function AdminPracticeAreasPage() {
  const [areas, setAreas] = useState<PracticeArea[]>(DEFAULT_PRACTICE_AREAS)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState({ name: '', description: '', icon: 'FiFileText', category: 'Litigation' as PracticeArea['category'], sortOrder: 1 })

  useEffect(() => {
    getAllPracticeAreas().then((a) => { if (a.length) setAreas(a) })
  }, [])

  const resetForm = () => { setForm({ name: '', description: '', icon: 'FiFileText', category: 'Litigation', sortOrder: areas.length + 1 }); setEditId(null); setShowForm(false) }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editId) {
        await updatePracticeArea(editId, form)
        setAreas((prev) => prev.map((a) => a.id === editId ? { ...a, ...form } : a))
        toast.success('Practice area updated')
      } else {
        const ref = await addPracticeArea({ ...form, isAvailable: true, createdAt: new Date().toISOString() })
        setAreas((prev) => [...prev, { id: ref.id, ...form, isAvailable: true, createdAt: new Date().toISOString() }])
        toast.success('Practice area added')
      }
      resetForm()
    } catch { toast.error('Failed to save') }
  }

  const handleEdit = (area: PracticeArea) => {
    setForm({ name: area.name, description: area.description, icon: area.icon, category: area.category, sortOrder: area.sortOrder })
    setEditId(area.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this practice area?')) return
    try {
      await deletePracticeArea(id)
      setAreas((prev) => prev.filter((a) => a.id !== id))
      toast.success('Deleted')
    } catch { toast.error('Failed to delete') }
  }

  const toggleAvailability = async (area: PracticeArea) => {
    try {
      await updatePracticeArea(area.id, { isAvailable: !area.isAvailable })
      setAreas((prev) => prev.map((a) => a.id === area.id ? { ...a, isAvailable: !a.isAvailable } : a))
    } catch { toast.error('Failed to update') }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-bold text-dark">Practice Areas</h1>
        <button onClick={() => { resetForm(); setShowForm(!showForm) }} className="btn-primary text-xs">
          {showForm ? <><FiX size={14} /> Cancel</> : <><FiPlus size={14} /> Add Practice Area</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="admin-card mb-6 space-y-4">
          <h2 className="font-display font-bold text-dark">{editId ? 'Edit' : 'Add'} Practice Area</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as PracticeArea['category'] })} className="input-field">
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label-text">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={3} required />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Icon</label>
              <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="input-field">
                {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text">Sort Order</label>
              <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="input-field" />
            </div>
          </div>
          <button type="submit" className="btn-primary">
            <FiSave size={14} /> {editId ? 'Update' : 'Save'}
          </button>
        </form>
      )}

      <div className="space-y-3">
        {areas.sort((a, b) => a.sortOrder - b.sortOrder).map((area) => (
          <div key={area.id} className={`admin-card flex items-center justify-between gap-4 ${!area.isAvailable ? 'opacity-50' : ''}`}>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-body font-semibold text-dark text-sm">{area.name}</span>
                <span className="badge-gold text-xs">{area.category}</span>
                {!area.isAvailable && <span className="badge-gray text-xs">Hidden</span>}
              </div>
              <p className="text-xs text-muted mt-1 line-clamp-1">{area.description}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button onClick={() => toggleAvailability(area)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${area.isAvailable ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {area.isAvailable ? 'Visible' : 'Hidden'}
              </button>
              <button onClick={() => handleEdit(area)} className="p-2 text-muted hover:text-primary transition-colors">
                <FiEdit2 size={15} />
              </button>
              <button onClick={() => handleDelete(area.id)} className="p-2 text-muted hover:text-red-500 transition-colors">
                <FiTrash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
