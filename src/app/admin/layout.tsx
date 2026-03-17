'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import Link from 'next/link'
import { FiHome, FiGrid, FiMessageSquare, FiSettings, FiLogOut } from 'react-icons/fi'
import { FaBalanceScale } from 'react-icons/fa'

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: FiHome },
  { href: '/admin/practice-areas', label: 'Practice Areas', icon: FiGrid },
  { href: '/admin/testimonials', label: 'Testimonials', icon: FiMessageSquare },
  { href: '/admin/settings', label: 'Settings', icon: FiSettings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [authed, setAuthed] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAuthed(true)
      } else if (pathname !== '/admin/login') {
        router.push('/admin/login')
      }
      setLoading(false)
    })
    return () => unsub()
  }, [router, pathname])

  if (pathname === '/admin/login') return <>{children}</>

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!authed) return null

  return (
    <div className="min-h-screen bg-slate flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white hidden lg:flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <FaBalanceScale className="text-accent" size={18} />
            </div>
            <div>
              <p className="font-display font-bold text-sm">Admin Panel</p>
              <p className="text-xs text-white/50">Sharma & Associates</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => signOut(auth).then(() => router.push('/admin/login'))}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all w-full"
          >
            <FiLogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="flex-1 flex flex-col">
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaBalanceScale className="text-primary" size={20} />
            <span className="font-display font-bold text-primary text-sm">Admin</span>
          </div>
          <button
            onClick={() => signOut(auth).then(() => router.push('/admin/login'))}
            className="text-muted hover:text-dark"
          >
            <FiLogOut size={18} />
          </button>
        </header>

        {/* Mobile Nav */}
        <nav className="lg:hidden bg-white border-b border-gray-200 px-2 py-2 flex gap-1 overflow-x-auto">
          {NAV.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive ? 'bg-primary text-white' : 'text-muted hover:bg-gray-100'
                }`}
              >
                <item.icon size={14} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
