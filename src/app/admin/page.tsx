'use client'
import { useEffect, useState } from 'react'
import { getAllPracticeAreas, getAllTestimonials, getFirmInfo } from '@/lib/firestore'
import { DEFAULT_FIRM, DEFAULT_PRACTICE_AREAS, DEFAULT_TESTIMONIALS } from '@/types'
import { FiGrid, FiMessageSquare, FiUsers, FiTrendingUp } from 'react-icons/fi'

export default function AdminDashboard() {
  const [areaCount, setAreaCount] = useState(DEFAULT_PRACTICE_AREAS.length)
  const [testimonialCount, setTestimonialCount] = useState(DEFAULT_TESTIMONIALS.length)
  const [firm, setFirm] = useState(DEFAULT_FIRM)

  useEffect(() => {
    getAllPracticeAreas().then((a) => { if (a.length) setAreaCount(a.length) })
    getAllTestimonials().then((t) => { if (t.length) setTestimonialCount(t.length) })
    getFirmInfo().then((f) => { if (f) setFirm(f) })
  }, [])

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-dark mb-2">Dashboard</h1>
      <p className="text-muted text-sm mb-8">Welcome back. Here&apos;s an overview of your law firm website.</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Practice Areas', value: areaCount, icon: FiGrid, color: 'text-primary' },
          { label: 'Testimonials', value: testimonialCount, icon: FiMessageSquare, color: 'text-accent' },
          { label: 'Happy Clients', value: `${firm.happyClients.toLocaleString()}+`, icon: FiUsers, color: 'text-green-600' },
          { label: 'Success Rate', value: `${firm.successRate}%`, icon: FiTrendingUp, color: 'text-blue-600' },
        ].map((stat) => (
          <div key={stat.label} className="admin-card">
            <stat.icon className={stat.color} size={22} />
            <p className="font-display text-2xl font-bold text-dark mt-2">{stat.value}</p>
            <p className="text-xs text-muted mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <h2 className="font-display text-lg font-bold text-dark mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a href="/admin/practice-areas" className="p-4 bg-primary/5 rounded-xl text-center hover:bg-primary/10 transition-colors">
            <FiGrid className="mx-auto text-primary mb-2" size={24} />
            <p className="text-sm font-semibold text-dark">Manage Practice Areas</p>
          </a>
          <a href="/admin/testimonials" className="p-4 bg-accent/5 rounded-xl text-center hover:bg-accent/10 transition-colors">
            <FiMessageSquare className="mx-auto text-accent" size={24} />
            <p className="text-sm font-semibold text-dark mt-2">Manage Testimonials</p>
          </a>
          <a href="/admin/settings" className="p-4 bg-green-50 rounded-xl text-center hover:bg-green-100 transition-colors">
            <FiUsers className="mx-auto text-green-600" size={24} />
            <p className="text-sm font-semibold text-dark mt-2">Firm Settings</p>
          </a>
        </div>
      </div>
    </div>
  )
}
