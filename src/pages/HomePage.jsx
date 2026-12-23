import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import {
  SITE_URL,
  BUSINESS,
  SERVICES,
  AREAS_SERVED,
  AREA_GROUPS,
  HOW_IT_WORKS,
  HOME_FAQS,
} from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import TyreBlueprintHero from '../components/TyreBlueprintHero'
import FaqAccordion from '../components/FaqAccordion'
import TreadRuler from '../components/TreadRuler'
import {
  GoogleLogo,
  GoogleMapsLogo,
  GoogleVerifiedBadge,
  WhatsAppLogo,
} from '../components/BrandIcons'

export default function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0)
  const [activeAreaIdx, setActiveAreaIdx] = useState(0)

  const homeSchema = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: BUSINESS.name,
        url: SITE_URL,
        inLanguage: 'en-GB',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
    []
  )

  useDocumentMeta({
    title: 'Direct Mobile Tyres | 24/7 Mobile Tyre Fitting Across Lancashire',
    description:
      'Professional mobile tyre fitting at your home, workplace or roadside across Burnley, Blackburn, Preston, Nelson, Colne, Clitheroe and Lancashire. 24/7 cars & vans, TPMS and puncture repair. Call +44 7387 078309.',
    canonicalPath: '/',
    schema: homeSchema,
  })

  const activeService = SERVICES[activeServiceIdx]
  const activeArea = AREAS_SERVED[activeAreaIdx]

  return (
    <>
      {/* 1. KADE-INSPIRED TYRE BLUEPRINT HERO */}
      <section className="relative bg-[#F5F5F5] text-[#080808] overflow-hidden border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-6 sm:pt-10 pb-20 sm:pb-24 min-h-[calc(100vh-80px)] flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Far-Left Editorial Stamp (Desktop) */}
            <div className="hidden xl:flex xl:col-span-1 flex-col justify-between h-full py-12">
              <div className="w-11 h-11 rounded-full border-2 border-[#080808] flex items-center justify-center font-display text-lg font-bold text-[#080808]">
                D
              </div>
              <div className="space-y-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A8A8A]">
                <div className="text-[#E10613]">(24/7)</div>
                <div>MOBILE FITTING</div>
                <div>CARS &amp; VANS</div>
              </div>
            </div>

            {/* Center-Left: Bespoke Tyre & Alloy Blueprint Illustration */}
            <div className="lg:col-span-6 xl:col-span-5 flex items-center justify-center">
              <TyreBlueprintHero />
            </div>

            {/* Right: Monumental Stacked Typography + Crimson Action Bar */}
            <div className="lg:col-span-6 xl:col-span-6 lg:pl-8">
              <div className="flex items-start justify-between gap-4">
                <h1 className="font-display text-[56px] sm:text-[84px] xl:text-[104px] font-bold leading-[0.88] tracking-[-0.05em] text-[#080808] uppercase">
                  FLAT
                  <br />
                  <span className="text-[#E10613]">TYRE?</span>
                </h1>
                <span className="hidden sm:inline-block pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A8A8A] shrink-0">
                  24/7 · LANCASHIRE
                </span>
              </div>

              <div className="mt-7 max-w-md space-y-6">
                <p className="text-sm sm:text-base leading-relaxed text-[#5A606D]">
                  We come to you. Professional mobile tyre fitting, puncture
                  repairs, and TPMS servicing at your home, workplace or
                  roadside—day and night.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="flex-1 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] px-6 py-4 flex items-center justify-between gap-4 transition-colors duration-200"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                      Call Now
                    </span>
                    <span className="font-display text-sm font-bold tracking-tight">
                      {BUSINESS.phoneDisplay}
                    </span>
                  </a>

                  <a
                    href={BUSINESS.whatsappPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#080808] hover:bg-[#111111] text-[#FFFFFF] border border-[#080808] px-6 py-4 inline-flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200"
                  >
                    <WhatsAppLogo className="w-4 h-4" colored />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Precision Tyre-Tread Gauge Ruler */}
        <TreadRuler theme="light" patternId="home-hero-ruler" />
      </section>

      {/* 2. SERVICES SHOWCASE (NO BADGES, NO NUMBERS) */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#080808]">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#080808] tracking-tight">
              Mobile Tyre Services
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] hover:text-[#E10613] transition-colors"
            >
              <span>All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 divide-y divide-[#E5E5E5] border-b border-[#E5E5E5]">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx
                return (
                  <div
                    key={service.slug}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`py-6 px-5 cursor-pointer transition-colors duration-200 border-l-4 ${
                      isActive
                        ? 'bg-[#F5F5F5] border-l-[#E10613]'
                        : 'bg-[#FFFFFF] border-l-transparent hover:bg-[#F5F5F5]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className={`font-display text-2xl sm:text-[28px] font-bold transition-colors ${
                          isActive
                            ? 'text-[#080808]'
                            : 'text-[#8A8A8A] hover:text-[#080808]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <ArrowUpRight
                        className={`w-5 h-5 shrink-0 transition-colors ${
                          isActive ? 'text-[#E10613]' : 'text-[#E5E5E5]'
                        }`}
                      />
                    </div>

                    {isActive && (
                      <div className="mt-3.5 space-y-5">
                        <p className="text-sm sm:text-base leading-relaxed text-[#5A606D]">
                          {service.shortDesc}
                        </p>

                        <div className="lg:hidden aspect-[16/10] bg-[#F5F5F5] overflow-hidden border border-[#080808]">
                          <img
                            src={service.image}
                            alt={service.alt}
                            className={`w-full h-full object-cover ${service.imagePosition}`}
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-6 pt-1">
                          <Link
                            to={`/services/${service.slug}`}
                            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] hover:text-[#E10613] transition-colors"
                          >
                            <span>View Service</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          <a
                            href={BUSINESS.phoneHref}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E10613] hover:text-[#080808] transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call Now</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
              <div className="aspect-[4/3] w-full bg-[#111111] overflow-hidden border border-[#080808] shadow-[6px_6px_0px_#080808]">
                <img
                  key={activeService.slug}
                  src={activeService.image}
                  alt={activeService.alt}
                  className={`w-full h-full object-cover ${activeService.imagePosition} transition-transform duration-500`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="bg-[#F5F5F5] py-20 sm:py-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#080808] tracking-tight mb-12">
            How Mobile Fitting Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] p-8 flex flex-col"
              >
                <div className="w-10 h-[3px] bg-[#E10613] mb-6" />
                <h3 className="font-display text-xl font-bold text-[#080808]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A606D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT US SPLIT */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 aspect-[4/3] bg-[#111111] overflow-hidden border border-[#080808] shadow-[6px_6px_0px_#080808]">
            <img
              src={BUSINESS.nightImageSrc}
              alt="Nighttime 24/7 emergency mobile tyre fitting callout on a white SUV in Lancashire"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#080808] leading-[1.06] tracking-tight">
              Your Local Mobile Tyre Experts.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#5A606D]">
              Direct Mobile Tyres brings reliable tyre fitting and emergency
              roadside assistance straight to drivers across Lancashire and
              surrounding areas. No garage queues or driving on a damaged tyre—we
              come directly to your home, workplace, or safe roadside location,
              day and night.
            </p>

            <div className="mt-8 border-t border-[#E5E5E5] divide-y divide-[#E5E5E5] text-sm font-medium text-[#080808]">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span>Cars, SUVs, 4x4s &amp; Commercial Vans</span>
                <span className="text-[#8A8A8A] text-xs uppercase tracking-[0.12em]">
                  On-Site
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span>24/7 Emergency Callout Service</span>
                <span className="text-[#E10613] text-xs uppercase tracking-[0.12em] font-semibold">
                  Day &amp; Night
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span>TPMS Sensor Fitting &amp; Puncture Repair</span>
                <span className="text-[#8A8A8A] text-xs uppercase tracking-[0.12em]">
                  Inspection First
                </span>
              </div>
            </div>

            <div className="mt-9">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.16em] px-8 py-4 transition-colors duration-200"
              >
                <span>About Direct Mobile Tyres</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FRESH REGIONAL COVERAGE SECTION — GROUPED TYPOGRAPHY + LIVE MAP */}
      <section className="bg-[#080808] text-[#FFFFFF] py-20 sm:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight">
                Areas We Cover
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#8A8A8A] max-w-xl">
                Hover or select any town to preview local routes and jump to
                dedicated mobile tyre fitting details.
              </p>
            </div>
            <Link
              to="/areas"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] hover:text-[#E10613] transition-colors shrink-0"
            >
              <span>Explore Coverage Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: Grouped Regional Typographic Town Index */}
            <div className="lg:col-span-6 space-y-10">
              {AREA_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="pt-6 border-t border-white/15"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E10613]">
                      {group.title}
                    </h3>
                    <span className="text-[11px] text-[#8A8A8A] uppercase tracking-[0.12em]">
                      {group.corridor}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
                    {group.slugs.map((slug) => {
                      const idx = AREAS_SERVED.findIndex((a) => a.slug === slug)
                      const area = AREAS_SERVED[idx]
                      if (!area) return null
                      const isSelected = idx === activeAreaIdx
                      return (
                        <button
                          key={area.slug}
                          type="button"
                          onMouseEnter={() => setActiveAreaIdx(idx)}
                          onClick={() => setActiveAreaIdx(idx)}
                          className={`relative font-display text-2xl sm:text-3xl font-bold tracking-tight cursor-pointer transition-colors duration-150 pb-1 ${
                            isSelected
                              ? 'text-[#E10613]'
                              : 'text-[#FFFFFF] hover:text-[#E10613]'
                          }`}
                        >
                          {area.name}
                          <span
                            className={`absolute left-0 bottom-0 h-[2px] w-full bg-[#E10613] origin-left transition-transform duration-200 ${
                              isSelected ? 'scale-x-100' : 'scale-x-0'
                            }`}
                          />
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Live Embedded Google Map + Active Town Card */}
            <div className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="bg-[#FFFFFF] text-[#080808] border border-[#080808] shadow-[6px_6px_0px_#E10613]">
                <div className="h-[250px] sm:h-[280px] w-full bg-[#F5F5F5] border-b border-[#080808] overflow-hidden">
                  <iframe
                    key={activeArea.slug}
                    title={`Coverage map for ${activeArea.name}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      activeArea.mapQuery
                    )}&output=embed`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A8A8A]">
                        <GoogleMapsLogo className="w-4 h-4" />
                        <span>
                          {activeArea.region} · {activeArea.postcodePrefixes}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#080808] tracking-tight">
                        {activeArea.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-[#5A606D] leading-relaxed">
                    {activeArea.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#E5E5E5] text-xs uppercase tracking-[0.12em] text-[#8A8A8A]">
                    Routes:{' '}
                    <span className="text-[#080808] font-semibold">
                      {activeArea.corridors}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={BUSINESS.phoneHref}
                      className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now</span>
                    </a>
                    <Link
                      to={`/areas/${activeArea.slug}`}
                      className="inline-flex items-center gap-2 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
                    >
                      <span>{activeArea.name} Page</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS (GOOGLE SEO RICH RESULTS) */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#080808] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5A606D] leading-relaxed">
              Clear answers about how our mobile tyre fitting service operates
              across Lancashire.
            </p>
            <div className="mt-7">
              <a
                href={BUSINESS.whatsappPrefill}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" colored />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 7. VERIFIED GOOGLE REVIEWS & CONTACT STRIP */}
      <section className="bg-[#F5F5F5] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <GoogleLogo className="w-6 h-6" />
                <span className="font-display text-lg font-bold text-[#080808]">
                  Google Business Profile
                </span>
                <GoogleVerifiedBadge className="w-4 h-4" />
              </div>
              <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#080808]">
                Read Verified Customer Reviews on Google
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5A606D] leading-relaxed max-w-xl">
                We link directly to our official Google listing so you can view
                genuine feedback from motorists across Lancashire or share your
                own experience.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <GoogleLogo className="w-4 h-4" />
                <span>View Google Reviews</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] text-[#080808] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <GoogleMapsLogo className="w-4 h-4" />
                <span>Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#080808] text-[#FFFFFF] border border-[#080808] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
                Direct 24/7 Dispatch
              </h2>
              <p className="mt-3 text-sm text-[#8A8A8A] leading-relaxed">
                Call anytime or send your vehicle details via WhatsApp or email.
              </p>
              <div className="mt-7 space-y-4">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-3 font-display text-2xl font-bold text-[#FFFFFF] hover:text-[#E10613] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#E10613]" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={BUSINESS.emailHref}
                  className="flex items-center gap-3 text-sm text-white/80 hover:text-[#FFFFFF] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#8A8A8A] shrink-0" />
                  <span>{BUSINESS.email}</span>
                </a>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#FFFFFF] hover:text-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <span>Open Enquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
