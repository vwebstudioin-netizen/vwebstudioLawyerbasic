// ── Firm Info ──

export interface FirmInfo {
  name: string
  tagline: string
  description: string
  phone: string
  whatsapp: string
  email: string
  address: string
  yearsExperience: number
  casesHandled: number
  happyClients: number
  successRate: number
  workingHours: { weekdays: string; saturday: string }
  socialLinks: { linkedin?: string; facebook?: string; twitter?: string }
  heroImage: string
  logo: string
}

// ── Practice Area ──

export interface PracticeArea {
  id: string
  name: string
  description: string
  icon: string
  category: 'Litigation' | 'Corporate' | 'Family' | 'Property' | 'Criminal' | 'Tax'
  isAvailable: boolean
  sortOrder: number
  createdAt: string
}

// ── Testimonial ──

export interface Testimonial {
  id: string
  clientName: string
  comment: string
  rating: number
  caseType: string
  location: string
  isVisible: boolean
  createdAt: string
}

// ── Attorney ──

export interface Attorney {
  id: string
  name: string
  designation: string
  qualifications: string[]
  barCouncilNo: string
  experience: number
  specializations: string[]
  bio: string
  photo: string
  phone: string
  email: string
}

// ── Defaults ──

export const DEFAULT_FIRM: FirmInfo = {
  name: 'Sharma & Associates',
  tagline: 'Trusted Legal Counsel Since 1998',
  description: 'Sharma & Associates is a premier law firm committed to delivering exceptional legal services. With over 25 years of experience, we have successfully represented thousands of clients across civil, criminal, corporate, and family matters. Our team of seasoned advocates combines deep legal expertise with a client-first approach.',
  phone: '+91 98765 43210',
  whatsapp: '+919876543210',
  email: 'contact@sharmalaw.in',
  address: 'Suite 401, Hitech City, Hyderabad, Telangana 500081',
  yearsExperience: 25,
  casesHandled: 5000,
  happyClients: 3000,
  successRate: 95,
  workingHours: { weekdays: '10:00 AM - 7:00 PM', saturday: '10:00 AM - 2:00 PM' },
  socialLinks: { linkedin: '#', facebook: '#', twitter: '#' },
  heroImage: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80',
  logo: '',
}

export const DEFAULT_ATTORNEYS: Attorney[] = [
  {
    id: '1',
    name: 'Adv. Rajesh Sharma',
    designation: 'Senior Advocate & Founding Partner',
    qualifications: ['B.A. LLB (Hons), Osmania University', 'LLM — Constitutional Law, NALSAR'],
    barCouncilNo: 'TS/1234/1998',
    experience: 25,
    specializations: ['Criminal Defence', 'Constitutional Law', 'Property Disputes'],
    bio: 'Adv. Rajesh Sharma is the founding partner of Sharma & Associates with over 25 years of distinguished legal practice. He has argued over 500 cases in the High Court and Supreme Court, securing landmark judgments in criminal and constitutional matters.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    phone: '+91 98765 43210',
    email: 'rajesh@sharmalaw.in',
  },
  {
    id: '2',
    name: 'Adv. Priya Reddy',
    designation: 'Partner — Family & Corporate Law',
    qualifications: ['B.A. LLB, Symbiosis Law School', 'LLM — Corporate Law, NLU Delhi'],
    barCouncilNo: 'TS/5678/2005',
    experience: 18,
    specializations: ['Family Law', 'Corporate Law', 'Real Estate'],
    bio: 'Adv. Priya Reddy specializes in family law and corporate matters. She has handled over 1,000 cases including complex divorce proceedings, child custody battles, and corporate restructuring. Known for her empathetic approach and sharp legal acumen.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    phone: '+91 98765 43211',
    email: 'priya@sharmalaw.in',
  },
]

export const DEFAULT_PRACTICE_AREAS: PracticeArea[] = [
  { id: '1', name: 'Criminal Defence', description: 'Expert criminal defence representation — bail applications, trial defence, appeals in sessions and high courts. We protect your rights at every stage.', icon: 'FiShield', category: 'Criminal', isAvailable: true, sortOrder: 1, createdAt: new Date().toISOString() },
  { id: '2', name: 'Property & Real Estate', description: 'Title verification, land disputes, RERA compliance, tenant-landlord issues, and property documentation. Secure your assets with proper legal guidance.', icon: 'FiHome', category: 'Property', isAvailable: true, sortOrder: 2, createdAt: new Date().toISOString() },
  { id: '3', name: 'Family Law', description: 'Divorce, child custody, maintenance, domestic violence cases, and mutual consent proceedings handled with sensitivity and confidentiality.', icon: 'FiHeart', category: 'Family', isAvailable: true, sortOrder: 3, createdAt: new Date().toISOString() },
  { id: '4', name: 'Corporate & Business', description: 'Company registration, GST compliance, contract drafting, partnership deeds, shareholder disputes, and business advisory services.', icon: 'FiBriefcase', category: 'Corporate', isAvailable: true, sortOrder: 4, createdAt: new Date().toISOString() },
  { id: '5', name: 'Civil Litigation', description: 'Money recovery suits, injunctions, specific performance, consumer disputes, and civil appeals in district and high courts.', icon: 'FiFileText', category: 'Litigation', isAvailable: true, sortOrder: 5, createdAt: new Date().toISOString() },
  { id: '6', name: 'Tax & GST', description: 'Income tax disputes, GST advisory, tax tribunal representation, and assistance with notices from tax authorities.', icon: 'FiPercent', category: 'Tax', isAvailable: true, sortOrder: 6, createdAt: new Date().toISOString() },
]

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { id: '1', clientName: 'Suresh Patel', comment: 'Sharma & Associates handled my property dispute with exceptional professionalism. Got a favorable verdict within 6 months. Highly recommended!', rating: 5, caseType: 'Property Dispute', location: 'Hyderabad', isVisible: true, createdAt: new Date().toISOString() },
  { id: '2', clientName: 'Anita Desai', comment: 'Adv. Priya Reddy guided me through my divorce proceedings with great empathy and legal expertise. She made a difficult time much easier to navigate.', rating: 5, caseType: 'Family Law', location: 'Secunderabad', isVisible: true, createdAt: new Date().toISOString() },
  { id: '3', clientName: 'Vikram Rao', comment: 'Got immediate bail thanks to the swift action of the criminal defence team. They were available 24/7 and kept me informed at every step.', rating: 5, caseType: 'Criminal Defence', location: 'Hyderabad', isVisible: true, createdAt: new Date().toISOString() },
  { id: '4', clientName: 'Lakshmi Enterprises', comment: 'Our company has relied on Sharma & Associates for corporate compliance and contract matters for 5 years. Thorough, reliable, and always on time.', rating: 5, caseType: 'Corporate', location: 'Hyderabad', isVisible: true, createdAt: new Date().toISOString() },
]
