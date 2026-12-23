import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { SITE_URL, BUSINESS, AREAS_SERVED } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  GoogleLogo,
  GoogleMapsLogo,
  WhatsAppLogo,
} from '../components/BrandIcons'
import ContactForm from '../components/ContactForm'
import TreadRuler from '../components/TreadRuler'

export default function ContactPage() {
  const [searchParams] = useSearchParams()
  const prefillService = searchParams.get('service') || ''
  const prefillArea = searchParams.get('area') || ''

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Contact',
          item: `${SITE_URL}/contact`,
        },
      ],
    }),
    []
  )

  useDocumentMeta({
    title: 'Contact Direct Mobile Tyres | 24/7 Lancashire Callout',
    description:
      'Contact Direct Mobile Tyres 24/7 by phone or WhatsApp on +44 7387 078309, or email Directmobiletyres@icloud.com for mobile tyre fitting across Lancashire.',
    canonicalPath: '/contact',
    schema,
  })

  return (
    <>
      <section className="bg-[#F5F5F5] text-[#080808]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A] mb-8"
          >
            <Link to="/" className="hover:text-[#080808]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#080808] font-semibold">Contact</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-display text-[48px] sm:text-[72px] xl:text-[86px] font-bold leading-[0.9] tracking-[-0.045em] uppercase">
                CONTACT
                <br />
                <span className="text-[#E10613]">DIRECT.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <a
                href={BUSINESS.phoneHref}
                className="block font-display text-3xl sm:text-4xl font-bold text-[#080808] hover:text-[#E10613] transition-colors tracking-tight"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <p className="text-sm text-[#5A606D] leading-relaxed">
                Available 24/7 across Lancashire and surrounding areas. Call
                directly or send your vehicle and tyre details via the form
                below.
              </p>
            </div>
          </div>
        </div>

        <TreadRuler theme="light" patternId="contact-hero-ruler" />
      </section>

      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-7 bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#E10613]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E10613]">
                <Clock className="w-4 h-4" />
                <span>24/7 Emergency Availability</span>
              </div>
              <p className="mt-3 text-sm text-white/85 leading-relaxed">
                Operating day and night across Lancashire, UK for home,
                workplace, and safe roadside mobile tyre callouts.
              </p>
            </div>

            <div className="border-t border-[#080808] divide-y divide-[#E5E5E5]">
              <div className="py-5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  Phone
                </div>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2.5 font-display text-2xl font-bold text-[#080808] hover:text-[#E10613] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#E10613]" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              <div className="py-5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  WhatsApp
                </div>
                <a
                  href={BUSINESS.whatsappPrefill}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2.5 text-base font-semibold text-[#080808] hover:text-[#E10613] transition-colors"
                >
                  <WhatsAppLogo className="w-5 h-5" colored />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>

              <div className="py-5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  Email
                </div>
                <a
                  href={BUSINESS.emailHref}
                  className="mt-1.5 inline-flex items-center gap-2.5 text-base font-semibold text-[#080808] hover:text-[#E10613] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E10613] shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </div>

              <div className="py-5">
                <div className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A]">
                  Location
                </div>
                <div className="mt-1.5 inline-flex items-center gap-2.5 text-base font-medium text-[#080808]">
                  <MapPin className="w-4 h-4 text-[#E10613]" />
                  <span>{BUSINESS.location}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BUSINESS.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <GoogleLogo className="w-4 h-4" />
                <span>Google Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <GoogleMapsLogo className="w-4 h-4" />
                <span>Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right 9-Field Contact Form */}
          <div className="lg:col-span-7 border border-[#080808] shadow-[6px_6px_0px_#080808] p-7 sm:p-11 bg-[#FFFFFF]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
              Send an Enquiry
            </h2>
            <p className="mt-2 text-sm text-[#5A606D] mb-8">
              Complete your details below to send directly via WhatsApp or
              email.
            </p>
            <ContactForm
              defaultLocation={prefillArea}
              defaultService={prefillService}
            />
          </div>
        </div>
      </section>

      {/* Dark Map + Covered Towns */}
      <section className="bg-[#080808] text-[#FFFFFF] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 border border-white/20 shadow-[6px_6px_0px_#E10613] bg-[#FFFFFF] h-[380px] overflow-hidden">
            <iframe
              title="Direct Mobile Tyres Lancashire Map"
              src="https://www.google.com/maps?q=Lancashire,UK&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <GoogleMapsLogo className="w-5 h-5" />
              <h2 className="font-display text-2xl font-bold text-[#FFFFFF]">
                Areas Covered
              </h2>
            </div>
            <p className="text-sm text-[#8A8A8A] mb-6">
              Select a town for dedicated local callout information:
            </p>
            <div className="grid grid-cols-2 border-t border-l border-white/15">
              {AREAS_SERVED.map((area) => (
                <Link
                  key={area.slug}
                  to={`/areas/${area.slug}`}
                  className="px-4 py-3 border-r border-b border-white/15 text-sm font-medium text-white/85 hover:bg-[#E10613] hover:text-[#FFFFFF] transition-colors"
                >
                  {area.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
