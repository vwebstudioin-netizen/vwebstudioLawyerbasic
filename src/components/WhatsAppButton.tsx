'use client'
import { FaWhatsapp } from 'react-icons/fa'
import { DEFAULT_FIRM } from '@/types'

export default function WhatsAppButton() {
  const phone = DEFAULT_FIRM.whatsapp.replace(/\D/g, '')
  const msg = encodeURIComponent(`Hi, I need legal assistance. I found your firm on your website.`)

  return (
    <a
      href={`https://wa.me/${phone}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} className="text-white" />
    </a>
  )
}
