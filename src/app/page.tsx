'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  FiShield, FiHome, FiHeart, FiBriefcase, FiFileText, FiPercent,
  FiPhone, FiMail, FiMapPin, FiClock, FiStar, FiCheckCircle,
  FiAward, FiUsers, FiTrendingUp, FiChevronLeft, FiChevronRight,
} from 'react-icons/fi'
import { FaWhatsapp, FaBalanceScale, FaGavel } from 'react-icons/fa'
import {
  DEFAULT_FIRM, DEFAULT_ATTORNEYS, DEFAULT_PRACTICE_AREAS, DEFAULT_TESTIMONIALS,
  type FirmInfo, type PracticeArea, type Testimonial, type Attorney,
} from '@/types'
import { getFirmInfo, getAllPracticeAreas, getVisibleTestimonials } from '@/lib/firestore'

const ICON_MAP: Record<string, React.ElementType> = {
  FiShield, FiHome, FiHeart, FiBriefcase, FiFileText, FiPercent,
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
}

export default function HomePage() {
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM)
  const [areas, setAreas] = useState<PracticeArea[]>(DEFAULT_PRACTICE_AREAS)
  const [testimonials, setTestimonials] = useState<Testimonial[]>(DEFAULT_TESTIMONIALS)
  const [attorneys] = useState<Attorney[]>(DEFAULT_ATTORNEYS)
  const [testimonialIndex, setTestimonialIndex] = useState(0)

  useEffect(() => {
    getFirmInfo().then((f) => { if (f) setFirm(f) })
    getAllPracticeAreas().then((a) => { if (a.length) setAreas(a) })
    getVisibleTestimonials().then((t) => { if (t.length) setTestimonials(t) })
  }, [])

  const nextTestimonial = () => setTestimonialIndex((i) => (i + 1) % testimonials.length)
  const prevTestimonial = () => setTestimonialIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
        <Image
          src={firm.heroImage}
          alt="Law Office"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div initial="hidden" animate="visible" className="max-w-2xl">
            <motion.div variants={fadeUp} custom={0} className="badge-gold mb-5">
              <FaBalanceScale className="mr-1.5" size={12} /> Trusted Legal Counsel
            </motion.div>
            <motion.h1
              variants={fadeUp} custom={1}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
            >
              Justice.{' '}
              <span className="text-accent">Integrity.</span>{' '}
              Results.
            </motion.h1>
            <motion.p variants={fadeUp} custom={2} className="mt-6 text-lg text-white/80 max-w-xl leading-relaxed font-body">
              {firm.tagline}. We provide comprehensive legal services with a commitment to excellence,
              protecting your rights and fighting for the best outcome.
            </motion.p>
            <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${firm.phone}`} className="btn-accent">
                <FiPhone size={16} /> Free Consultation
              </a>
              <a href="#practice-areas" className="btn-outline border-white/40 text-white hover:bg-white/10 hover:text-white">
                Our Practice Areas
              </a>
              <a
                href={`https://wa.me/${firm.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hi, I need legal assistance.')}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-5 py-3 rounded-lg hover:bg-[#1ebe59] transition-all text-sm"
              >
                <FaWhatsapp size={16} /> WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating stats on desktop */}
        <div className="absolute bottom-10 right-10 hidden lg:flex gap-4">
          {[
            { value: `${firm.yearsExperience}+`, label: 'Years', icon: FiAward },
            { value: `${firm.casesHandled.toLocaleString()}+`, label: 'Cases', icon: FaGavel },
            { value: `${firm.successRate}%`, label: 'Success', icon: FiTrendingUp },
          ].map((s) => (
            <div key={s.label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-5 py-3 text-white text-center">
              <s.icon className="mx-auto mb-1 text-accent" size={18} />
              <div className="text-xl font-bold font-display">{s.value}</div>
              <div className="text-xs text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════ PRACTICE AREAS ═══════════ */}
      <section id="practice-areas" className="section-padding bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-gold mb-3">Our Expertise</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-dark">Practice Areas</h2>
            <p className="mt-3 text-muted font-body max-w-2xl mx-auto">
              Comprehensive legal services across all major areas of law. Every case gets our full attention and expertise.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.filter((a) => a.isAvailable).map((area, i) => {
              const Icon = ICON_MAP[area.icon] ?? FiFileText
              return (
                <motion.div
                  key={area.id}
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={fadeUp} custom={i}
                  className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all group"
                >
                  <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
                    <Icon className="text-primary group-hover:text-accent transition-colors" size={22} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-dark mb-2">{area.name}</h3>
                  <p className="text-sm text-muted font-body leading-relaxed">{area.description}</p>
                  <div className="mt-4">
                    <span className="badge-gold text-xs">{area.category}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ STATS ═══════════ */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: `${firm.yearsExperience}+`, label: 'Years of Experience', icon: FiAward },
              { value: `${firm.casesHandled.toLocaleString()}+`, label: 'Cases Handled', icon: FaGavel },
              { value: `${firm.happyClients.toLocaleString()}+`, label: 'Happy Clients', icon: FiUsers },
              { value: `${firm.successRate}%`, label: 'Success Rate', icon: FiTrendingUp },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon className="mx-auto mb-3 text-accent" size={28} />
                <div className="text-3xl lg:text-4xl font-bold text-white font-display">{stat.value}</div>
                <div className="mt-1 text-sm text-white/70 font-body">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ ABOUT ═══════════ */}
      <section id="about" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.span variants={fadeUp} custom={0} className="badge-gold mb-3">About Us</motion.span>
              <motion.h2 variants={fadeUp} custom={1} className="font-display text-3xl lg:text-4xl font-bold text-dark">
                Why Choose <span className="text-accent">{firm.name}</span>?
              </motion.h2>
              <motion.p variants={fadeUp} custom={2} className="mt-4 text-muted font-body leading-relaxed">
                {firm.description}
              </motion.p>
              <motion.div variants={fadeUp} custom={3} className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: FiCheckCircle, label: 'Experienced Advocates' },
                  { icon: FiCheckCircle, label: 'Client-First Approach' },
                  { icon: FiCheckCircle, label: 'Transparent Fees' },
                  { icon: FiCheckCircle, label: '24/7 Emergency Support' },
                  { icon: FiCheckCircle, label: 'High Court Practice' },
                  { icon: FiCheckCircle, label: 'Confidential & Discreet' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <item.icon className="text-accent flex-shrink-0" size={18} />
                    <span className="text-sm font-medium text-dark">{item.label}</span>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={fadeUp} custom={4} className="mt-8">
                <a href={`tel:${firm.phone}`} className="btn-primary">
                  <FiPhone size={16} /> Schedule a Consultation
                </a>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80"
                  alt="Law Office Interior"
                  width={800} height={500}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent text-white rounded-xl p-5 shadow-lg hidden lg:block">
                <div className="text-3xl font-bold font-display">{firm.yearsExperience}+</div>
                <div className="text-sm">Years of Trust</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════ TEAM ═══════════ */}
      <section id="team" className="section-padding bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-gold mb-3">Our Advocates</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-dark">Meet Our Legal Team</h2>
            <p className="mt-3 text-muted font-body max-w-2xl mx-auto">
              Seasoned advocates with decades of combined experience across diverse practice areas.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {attorneys.map((attorney, i) => (
              <motion.div
                key={attorney.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={i}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="relative h-64">
                  <Image
                    src={attorney.photo}
                    alt={attorney.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-dark">{attorney.name}</h3>
                  <p className="text-sm text-accent font-semibold mt-1">{attorney.designation}</p>
                  <p className="text-xs text-muted mt-1">Bar Council: {attorney.barCouncilNo}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {attorney.qualifications.map((q) => (
                      <span key={q} className="badge-gray text-xs">{q}</span>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {attorney.specializations.map((s) => (
                      <span key={s} className="badge-gold text-xs">{s}</span>
                    ))}
                  </div>
                  <p className="text-sm text-muted mt-3 leading-relaxed line-clamp-3">{attorney.bio}</p>
                  <div className="mt-4 flex gap-2">
                    <a href={`tel:${attorney.phone}`} className="flex-1 text-center btn-outline text-xs py-2">
                      <FiPhone size={13} /> Call
                    </a>
                    <a href={`mailto:${attorney.email}`} className="flex-1 text-center btn-primary text-xs py-2">
                      <FiMail size={13} /> Email
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section id="testimonials" className="section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-gold mb-3">Client Reviews</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-dark">What Our Clients Say</h2>
          </div>
          {testimonials.length > 0 && (
            <div className="max-w-2xl mx-auto text-center">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl p-8 lg:p-10 border border-gray-100 shadow-sm"
              >
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(testimonials[testimonialIndex].rating)].map((_, j) => (
                    <FiStar key={j} className="fill-accent text-accent" size={20} />
                  ))}
                </div>
                <p className="text-dark font-body text-lg leading-relaxed italic">
                  &ldquo;{testimonials[testimonialIndex].comment}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-display font-bold text-dark">{testimonials[testimonialIndex].clientName}</p>
                  <p className="text-sm text-muted">{testimonials[testimonialIndex].caseType} · {testimonials[testimonialIndex].location}</p>
                </div>
              </motion.div>
              <div className="flex justify-center gap-3 mt-6">
                <button onClick={prevTestimonial} className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <FiChevronLeft size={18} />
                </button>
                <div className="flex items-center gap-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setTestimonialIndex(idx)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${idx === testimonialIndex ? 'bg-accent w-6' : 'bg-gray-300'}`}
                    />
                  ))}
                </div>
                <button onClick={nextTestimonial} className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <FiChevronRight size={18} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ═══════════ CONTACT ═══════════ */}
      <section id="contact" className="section-padding bg-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="badge-gold mb-3">Get in Touch</span>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-dark">Contact Us</h2>
            <p className="mt-3 text-muted font-body max-w-2xl mx-auto">
              Need legal help? Reach out for a free initial consultation. We&apos;re here to protect your rights.
            </p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {[
                { icon: FiPhone, label: 'Phone', value: firm.phone, href: `tel:${firm.phone}` },
                { icon: FiMail, label: 'Email', value: firm.email, href: `mailto:${firm.email}` },
                { icon: FiMapPin, label: 'Office', value: firm.address, href: '#' },
                { icon: FiClock, label: 'Working Hours', value: `Mon–Fri: ${firm.workingHours.weekdays} | Sat: ${firm.workingHours.saturday}`, href: '#' },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 bg-white p-5 rounded-xl border border-gray-100 hover:shadow-md hover:border-accent/30 transition-all"
                >
                  <div className="w-11 h-11 bg-primary/5 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted font-semibold uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-medium text-dark mt-0.5">{item.value}</p>
                  </div>
                </a>
              ))}
              <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
                <p className="text-sm font-semibold text-dark mb-1">Need Urgent Legal Help?</p>
                <p className="text-xs text-muted mb-3">For emergency matters like arrest, bail, or injunctions, call us immediately.</p>
                <a href={`tel:${firm.phone}`} className="btn-accent text-xs py-2">
                  <FiPhone size={14} /> Call Now — Available 24/7 for Emergencies
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2!2d78.3817!3d17.4487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI2JzU1LjMiTiA3OMKwMjInNTQuMSJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ CTA BANNER ═══════════ */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <FaBalanceScale className="mx-auto mb-4 text-accent" size={36} />
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-white">
            Get the Legal Help You Deserve
          </h2>
          <p className="mt-4 text-white/70 font-body max-w-2xl mx-auto">
            Don&apos;t face legal challenges alone. Our experienced team is ready to fight for your rights. First consultation is always free.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={`tel:${firm.phone}`} className="btn-accent">
              <FiPhone size={16} /> Call for Free Consultation
            </a>
            <a
              href={`https://wa.me/${firm.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent('Hi, I would like to schedule a free legal consultation.')}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1ebe59] transition-all text-sm"
            >
              <FaWhatsapp size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
