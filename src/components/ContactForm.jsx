import { useState, useEffect } from 'react'
import { Mail, Loader2, Check, AlertCircle } from 'lucide-react'
import { BUSINESS, SERVICES } from '../data/siteData'
import { WhatsAppLogo } from './BrandIcons'

const INITIAL_STATE = {
  fullName: '',
  phone: '',
  email: '',
  vehicleMake: '',
  vehicleModel: '',
  tyreSize: '',
  location: '',
  serviceRequired: SERVICES[0].title,
  message: '',
}

export default function ContactForm({ defaultLocation = '', defaultService = '' }) {
  const [form, setForm] = useState({
    ...INITIAL_STATE,
    location: defaultLocation,
    serviceRequired: defaultService || SERVICES[0].title,
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | ready | error
  const [errorBanner, setErrorBanner] = useState('')

  useEffect(() => {
    if (defaultLocation) {
      setForm((prev) => ({ ...prev, location: defaultLocation }))
    }
  }, [defaultLocation])

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, serviceRequired: defaultService }))
    }
  }, [defaultService])

  const validate = () => {
    const nextErrors = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.'
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      nextErrors.phone = 'Enter a valid UK phone number.'
    }
    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Town or postcode is required.'
    }
    return nextErrors
  }

  const buildMessageBody = () => {
    return [
      'Direct Mobile Tyres — Service Enquiry',
      `Full Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      form.vehicleMake.trim() ? `Vehicle Make: ${form.vehicleMake.trim()}` : null,
      form.vehicleModel.trim() ? `Vehicle Model: ${form.vehicleModel.trim()}` : null,
      form.tyreSize.trim() ? `Tyre Size: ${form.tyreSize.trim()}` : null,
      `Location: ${form.location.trim()}`,
      `Service Required: ${form.serviceRequired}`,
      form.message.trim() ? `Message: ${form.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleDispatch = (channel) => {
    setErrorBanner('')
    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error')
      setErrorBanner(
        'Please complete the highlighted required fields before sending.'
      )
      return
    }

    setStatus('submitting')

    setTimeout(() => {
      const body = buildMessageBody()
      if (channel === 'whatsapp') {
        const waUrl = `${BUSINESS.whatsappHref}?text=${encodeURIComponent(body)}`
        const opened = window.open(waUrl, '_blank', 'noopener,noreferrer')
        if (!opened) {
          setStatus('error')
          setErrorBanner(
            'Your browser blocked the WhatsApp window. Please allow pop-ups or call +44 7387 078309 directly.'
          )
          return
        }
      } else {
        const subject = encodeURIComponent(
          `Mobile Tyre Enquiry — ${form.serviceRequired} (${form.location.trim()})`
        )
        const mailUrl = `${BUSINESS.emailHref}?subject=${subject}&body=${encodeURIComponent(body)}`
        window.location.href = mailUrl
      }
      setStatus('ready')
    }, 300)
  }

  const handleChange = (field) => (e) => {
    const value = e.target.value
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const inputBase =
    'w-full px-4 py-3 text-sm bg-[#FFFFFF] text-[#080808] border border-[#E5E5E5] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#080808] transition-colors rounded-none'
  const labelBase =
    'block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808] mb-2'

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleDispatch('whatsapp')
      }}
      noValidate
      className="space-y-6"
    >
      {status === 'error' && errorBanner && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-[#F5F5F5] border-l-4 border-[#E10613] text-sm text-[#080808]"
        >
          <AlertCircle className="w-4 h-4 text-[#E10613] shrink-0 mt-0.5" />
          <span>{errorBanner}</span>
        </div>
      )}

      {status === 'ready' && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 bg-[#F5F5F5] border-l-4 border-[#080808] text-sm text-[#080808]"
        >
          <Check className="w-4 h-4 text-[#080808] shrink-0 mt-0.5" />
          <span>
            Your enquiry has been prepared. Complete sending in the opened
            WhatsApp or email app, or call{' '}
            <a href={BUSINESS.phoneHref} className="underline font-semibold">
              {BUSINESS.phoneDisplay}
            </a>{' '}
            for immediate voice dispatch.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="fullName" className={labelBase}>
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange('fullName')}
            placeholder="Your full name"
            className={`${inputBase} ${errors.fullName ? 'border-[#E10613]' : ''}`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#E10613]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelBase}>
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange('phone')}
            placeholder="+44 7..."
            className={`${inputBase} ${errors.phone ? 'border-[#E10613]' : ''}`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#E10613]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" className={labelBase}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="name@example.com"
            className={`${inputBase} ${errors.email ? 'border-[#E10613]' : ''}`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#E10613]">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="location" className={labelBase}>
            Location (Town or Postcode) *
          </label>
          <input
            id="location"
            type="text"
            value={form.location}
            onChange={handleChange('location')}
            placeholder="e.g. Burnley, BB11"
            className={`${inputBase} ${errors.location ? 'border-[#E10613]' : ''}`}
          />
          {errors.location && (
            <p className="mt-1.5 text-xs text-[#E10613]">{errors.location}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div>
          <label htmlFor="vehicleMake" className={labelBase}>
            Vehicle Make
          </label>
          <input
            id="vehicleMake"
            type="text"
            value={form.vehicleMake}
            onChange={handleChange('vehicleMake')}
            placeholder="e.g. Audi, Ford"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="vehicleModel" className={labelBase}>
            Vehicle Model
          </label>
          <input
            id="vehicleModel"
            type="text"
            value={form.vehicleModel}
            onChange={handleChange('vehicleModel')}
            placeholder="e.g. A4, Transit"
            className={inputBase}
          />
        </div>

        <div>
          <label htmlFor="tyreSize" className={labelBase}>
            Tyre Size
          </label>
          <input
            id="tyreSize"
            type="text"
            value={form.tyreSize}
            onChange={handleChange('tyreSize')}
            placeholder="e.g. 225/45 R17"
            className={inputBase}
          />
        </div>
      </div>

      <div>
        <label htmlFor="serviceRequired" className={labelBase}>
          Service Required
        </label>
        <select
          id="serviceRequired"
          value={form.serviceRequired}
          onChange={handleChange('serviceRequired')}
          className={inputBase}
        >
          {SERVICES.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelBase}>
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={handleChange('message')}
          placeholder="Describe your tyre issue, wheel position, or access instructions"
          className={inputBase}
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2.5 bg-[#E10613] hover:bg-[#080808] disabled:opacity-60 text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] text-xs font-semibold uppercase tracking-[0.14em] px-8 py-4 transition-colors duration-200 cursor-pointer"
        >
          {status === 'submitting' ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <WhatsAppLogo className="w-4 h-4" />
          )}
          <span>Send via WhatsApp</span>
        </button>

        <button
          type="button"
          disabled={status === 'submitting'}
          onClick={() => handleDispatch('email')}
          className="inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] disabled:opacity-60 text-[#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors duration-200 cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Send via Email</span>
        </button>
      </div>
    </form>
  )
}
