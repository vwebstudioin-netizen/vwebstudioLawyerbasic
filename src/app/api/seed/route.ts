import { NextResponse } from 'next/server'
import { db } from '@/lib/firebase'
import { doc, setDoc, collection, addDoc } from 'firebase/firestore'
import { DEFAULT_FIRM, DEFAULT_PRACTICE_AREAS, DEFAULT_TESTIMONIALS } from '@/types'

export async function POST() {
  try {
    // Seed firm info
    await setDoc(doc(db, 'firm', 'info'), DEFAULT_FIRM)

    // Seed practice areas
    for (const area of DEFAULT_PRACTICE_AREAS) {
      const { id, ...data } = area
      await addDoc(collection(db, 'practiceAreas'), data)
    }

    // Seed testimonials
    for (const testimonial of DEFAULT_TESTIMONIALS) {
      const { id, ...data } = testimonial
      await addDoc(collection(db, 'testimonials'), data)
    }

    return NextResponse.json({ success: true, message: 'Database seeded successfully' })
  } catch (err) {
    console.error('Seed error:', err)
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 })
  }
}
