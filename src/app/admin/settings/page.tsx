'use client'
import { useEffect, useState } from 'react'
import { getFirmInfo, updateFirmInfo } from '@/lib/firestore'
import { DEFAULT_FIRM, type FirmInfo } from '@/types'
import { FiSave } from 'react-icons/fi'
import { toast } from 'sonner'

export default function AdminSettingsPage() {
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getFirmInfo().then((f) => { if (f) setFirm(f) })
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateFirmInfo(firm)
      toast.success('Settings saved!')
    } catch { toast.error('Failed to save') }
    setSaving(false)
  }

  const update = (key: keyof FirmInfo, value: string | number) => {
    setFirm((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-dark mb-6">Firm Settings</h1>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Info */}
        <div className="admin-card space-y-4">
          <h2 className="font-display font-bold text-dark text-lg">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Firm Name</label>
              <input value={firm.name} onChange={(e) => update('name', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">Tagline</label>
              <input value={firm.tagline} onChange={(e) => update('tagline', e.target.value)} className="input-field" />
            </div>
          </div>
          <div>
            <label className="label-text">Description</label>
            <textarea value={firm.description} onChange={(e) => update('description', e.target.value)} className="input-field" rows={4} />
          </div>
        </div>

        {/* Contact */}
        <div className="admin-card space-y-4">
          <h2 className="font-display font-bold text-dark text-lg">Contact Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Phone</label>
              <input value={firm.phone} onChange={(e) => update('phone', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">WhatsApp</label>
              <input value={firm.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">Email</label>
              <input value={firm.email} onChange={(e) => update('email', e.target.value)} className="input-field" />
            </div>
          </div>
          <div>
            <label className="label-text">Address</label>
            <input value={firm.address} onChange={(e) => update('address', e.target.value)} className="input-field" />
          </div>
        </div>

        {/* Stats */}
        <div className="admin-card space-y-4">
          <h2 className="font-display font-bold text-dark text-lg">Firm Stats</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="label-text">Years Experience</label>
              <input type="number" value={firm.yearsExperience} onChange={(e) => update('yearsExperience', Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="label-text">Cases Handled</label>
              <input type="number" value={firm.casesHandled} onChange={(e) => update('casesHandled', Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="label-text">Happy Clients</label>
              <input type="number" value={firm.happyClients} onChange={(e) => update('happyClients', Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="label-text">Success Rate (%)</label>
              <input type="number" value={firm.successRate} onChange={(e) => update('successRate', Number(e.target.value))} className="input-field" />
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="admin-card space-y-4">
          <h2 className="font-display font-bold text-dark text-lg">Working Hours</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Weekdays</label>
              <input
                value={firm.workingHours.weekdays}
                onChange={(e) => setFirm((prev) => ({ ...prev, workingHours: { ...prev.workingHours, weekdays: e.target.value } }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Saturday</label>
              <input
                value={firm.workingHours.saturday}
                onChange={(e) => setFirm((prev) => ({ ...prev, workingHours: { ...prev.workingHours, saturday: e.target.value } }))}
                className="input-field"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="admin-card space-y-4">
          <h2 className="font-display font-bold text-dark text-lg">Social Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label-text">LinkedIn</label>
              <input
                value={firm.socialLinks.linkedin ?? ''}
                onChange={(e) => setFirm((prev) => ({ ...prev, socialLinks: { ...prev.socialLinks, linkedin: e.target.value } }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Facebook</label>
              <input
                value={firm.socialLinks.facebook ?? ''}
                onChange={(e) => setFirm((prev) => ({ ...prev, socialLinks: { ...prev.socialLinks, facebook: e.target.value } }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Twitter</label>
              <input
                value={firm.socialLinks.twitter ?? ''}
                onChange={(e) => setFirm((prev) => ({ ...prev, socialLinks: { ...prev.socialLinks, twitter: e.target.value } }))}
                className="input-field"
              />
            </div>
          </div>
        </div>

        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
          <FiSave size={16} /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  )
}
