'use client'
import { useState } from 'react'
import Link from 'next/link'
import { DEFAULT_FIRM } from '@/types'
import { FiMenu, FiX, FiPhone } from 'react-icons/fi'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Practice Areas', href: '#practice-areas' },
  { label: 'About', href: '#about' },
  { label: 'Our Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-accent font-display font-bold text-lg">S</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-display font-bold text-primary text-lg leading-tight">{DEFAULT_FIRM.name}</p>
              <p className="text-xs text-muted">Advocates & Legal Consultants</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-dark hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href={`tel:${DEFAULT_FIRM.phone}`} className="btn-accent text-xs py-2.5 px-5">
              <FiPhone size={14} /> Free Consultation
            </a>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-dark">
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-3 text-sm font-medium text-dark hover:bg-primary/5 hover:text-primary rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${DEFAULT_FIRM.phone}`}
              className="block text-center btn-accent mt-3"
            >
              <FiPhone size={14} /> Free Consultation
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
