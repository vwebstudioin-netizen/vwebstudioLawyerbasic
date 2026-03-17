import { db } from './firebase'
import {
  collection, doc, getDocs, getDoc, setDoc, addDoc, updateDoc, deleteDoc,
  query, orderBy, where,
} from 'firebase/firestore'
import type { FirmInfo, PracticeArea, Testimonial } from '@/types'

// ── Firm Info ──

export async function getFirmInfo(): Promise<FirmInfo | null> {
  try {
    const snap = await getDoc(doc(db, 'firm', 'info'))
    return snap.exists() ? (snap.data() as FirmInfo) : null
  } catch { return null }
}

export async function updateFirmInfo(data: Partial<FirmInfo>) {
  await setDoc(doc(db, 'firm', 'info'), data, { merge: true })
}

// ── Practice Areas ──

export async function getAllPracticeAreas(): Promise<PracticeArea[]> {
  try {
    const q = query(collection(db, 'practiceAreas'), orderBy('sortOrder'))
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as PracticeArea))
  } catch { return [] }
}

export async function addPracticeArea(data: Omit<PracticeArea, 'id'>) {
  return addDoc(collection(db, 'practiceAreas'), data)
}

export async function updatePracticeArea(id: string, data: Partial<PracticeArea>) {
  await updateDoc(doc(db, 'practiceAreas', id), data)
}

export async function deletePracticeArea(id: string) {
  await deleteDoc(doc(db, 'practiceAreas', id))
}

// ── Testimonials ──

export async function getAllTestimonials(): Promise<Testimonial[]> {
  try {
    const snap = await getDocs(collection(db, 'testimonials'))
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Testimonial))
  } catch { return [] }
}

export async function getVisibleTestimonials(): Promise<Testimonial[]> {
  try {
    const q = query(collection(db, 'testimonials'), where('isVisible', '==', true))
    const snap = await getDocs(q)
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Testimonial))
  } catch { return [] }
}

export async function addTestimonial(data: Omit<Testimonial, 'id'>) {
  return addDoc(collection(db, 'testimonials'), data)
}

export async function updateTestimonial(id: string, data: Partial<Testimonial>) {
  await updateDoc(doc(db, 'testimonials', id), data)
}

export async function deleteTestimonial(id: string) {
  await deleteDoc(doc(db, 'testimonials', id))
}
