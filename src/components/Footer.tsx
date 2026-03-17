import { DEFAULT_FIRM } from '@/types'
import { FiPhone, FiMail, FiMapPin, FiLinkedin, FiFacebook, FiTwitter } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Firm Info */}
          <div>
            <h3 className="font-display text-xl font-bold mb-4">{DEFAULT_FIRM.name}</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              {DEFAULT_FIRM.tagline}. Providing expert legal services across Hyderabad with integrity and dedication.
            </p>
            <div className="flex gap-3">
              {DEFAULT_FIRM.socialLinks.linkedin && (
                <a href={DEFAULT_FIRM.socialLinks.linkedin} className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                  <FiLinkedin size={16} />
                </a>
              )}
              {DEFAULT_FIRM.socialLinks.facebook && (
                <a href={DEFAULT_FIRM.socialLinks.facebook} className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                  <FiFacebook size={16} />
                </a>
              )}
              {DEFAULT_FIRM.socialLinks.twitter && (
                <a href={DEFAULT_FIRM.socialLinks.twitter} className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors">
                  <FiTwitter size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Practice Areas', href: '#practice-areas' },
                { label: 'About Us', href: '#about' },
                { label: 'Our Team', href: '#team' },
                { label: 'Testimonials', href: '#testimonials' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-white/70 hover:text-accent transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm">
              <a href={`tel:${DEFAULT_FIRM.phone}`} className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors">
                <FiPhone className="mt-0.5 flex-shrink-0" size={16} />
                <span>{DEFAULT_FIRM.phone}</span>
              </a>
              <a href={`mailto:${DEFAULT_FIRM.email}`} className="flex items-start gap-3 text-white/70 hover:text-accent transition-colors">
                <FiMail className="mt-0.5 flex-shrink-0" size={16} />
                <span>{DEFAULT_FIRM.email}</span>
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <FiMapPin className="mt-0.5 flex-shrink-0" size={16} />
                <span>{DEFAULT_FIRM.address}</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-white/5 rounded-lg text-xs text-white/50">
              <strong>Working Hours:</strong><br />
              Mon–Fri: {DEFAULT_FIRM.workingHours.weekdays}<br />
              Saturday: {DEFAULT_FIRM.workingHours.saturday}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
            <p>&copy; {new Date().getFullYear()} {DEFAULT_FIRM.name}. All rights reserved.</p>
            <p className="text-center">This website is for informational purposes only and does not constitute legal advice.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
