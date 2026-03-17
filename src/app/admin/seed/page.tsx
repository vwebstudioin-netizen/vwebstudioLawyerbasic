'use client'
import { useState } from 'react'
import { FiDatabase } from 'react-icons/fi'
import { toast } from 'sonner'

export default function SeedPage() {
  const [loading, setLoading] = useState(false)

  const handleSeed = async () => {
    if (!confirm('This will seed demo data into your Firestore. Continue?')) return
    setLoading(true)
    try {
      const res = await fetch('/api/seed', { method: 'POST' })
      const data = await res.json()
      if (data.success) {
        toast.success('Database seeded successfully!')
      } else {
        toast.error(data.error || 'Failed to seed')
      }
    } catch { toast.error('Failed to seed database') }
    setLoading(false)
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-dark mb-2">Seed Database</h1>
      <p className="text-muted text-sm mb-8">Populate Firestore with sample data for the law firm website.</p>

      <div className="admin-card max-w-md">
        <FiDatabase className="text-primary mb-4" size={32} />
        <h2 className="font-display font-bold text-dark text-lg mb-2">Seed Demo Data</h2>
        <p className="text-sm text-muted mb-4">
          This will add firm info, 6 practice areas, and 4 testimonials to your Firestore database.
        </p>
        <button onClick={handleSeed} disabled={loading} className="btn-primary disabled:opacity-60">
          <FiDatabase size={14} /> {loading ? 'Seeding...' : 'Seed Database'}
        </button>
      </div>
    </div>
  )
}
