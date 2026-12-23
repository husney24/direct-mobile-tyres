import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Phone, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { SITE_URL, BUSINESS, AREAS_SERVED, SERVICES } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { GoogleMapsLogo, WhatsAppLogo } from '../components/BrandIcons'
import FaqAccordion from '../components/FaqAccordion'
import TreadRuler from '../components/TreadRuler'
import NotFoundPage from './NotFoundPage'

export default function AreaDetailPage() {
  const { slug } = useParams()
  const area = AREAS_SERVED.find((item) => item.slug === slug)

  const areaFaqs = useMemo(() => {
    if (!area) return []
    return [
      {
        q: `Do you offer 24/7 mobile tyre fitting in ${area.name}?`,
        a: `Yes. Direct Mobile Tyres provides mobile tyre fitting, puncture repairs, TPMS sensor fitting, and emergency callouts serving ${area.name} (${area.postcodePrefixes}) and surrounding routes. Call ${BUSINESS.phoneDisplay} to confirm availability.`,
      },
      {
        q: `Can you fit car and van tyres at my home or workplace in ${area.name}?`,
        a: `Yes. We come directly to residential driveways, workplace car parks, and safe roadside stops across ${area.name} and nearby corridors including ${area.corridors}.`,
      },
      {
        q: `How do I request a mobile tyre fitter in ${area.name}?`,
        a: `Call ${BUSINESS.phoneDisplay} directly or send your ${area.name} postcode, vehicle model, and tyre size (or a sidewall photo) via WhatsApp.`,
      },
    ]
  }, [area])

  const schema = useMemo(() => {
    if (!area) return null
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `Mobile Tyre Fitting in ${area.name}`,
        description: area.summary,
        serviceType: 'Mobile Tyre Fitting',
        provider: {
          '@type': 'AutoRepair',
          name: BUSINESS.name,
          telephone: BUSINESS.phoneDisplay,
          email: BUSINESS.email,
        },
        areaServed: {
          '@type': 'Place',
          name: `${area.name}, ${area.region}`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Areas We Cover',
            item: `${SITE_URL}/areas`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: area.name,
            item: `${SITE_URL}/areas/${area.slug}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: areaFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ]
  }, [area, areaFaqs])

  useDocumentMeta({
    title: area ? area.seoTitle : 'Area Not Found | Direct Mobile Tyres',
    description: area
      ? area.seoDescription
      : 'Requested service area page was not found.',
    canonicalPath: area ? `/areas/${area.slug}` : '/areas',
    schema,
  })

  if (!area) {
    return <NotFoundPage />
  }

  const nearbyAreas = AREAS_SERVED.filter((a) => a.slug !== area.slug).slice(
    0,
    8
  )

  return (
    <>
      {/* Bespoke Local SEO Hero */}
      <section className="bg-[#F5F5F5] text-[#080808]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A] mb-8"
          >
            <Link to="/" className="hover:text-[#080808]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/areas" className="hover:text-[#080808]">
              Areas We Cover
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#080808] font-semibold">{area.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div
                className="hidden sm:block text-2xl text-[#E10613] -rotate-2 mb-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                {area.region} · {area.postcodePrefixes}
              </div>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-[72px] font-bold leading-[0.95] tracking-[-0.04em] text-[#080808] uppercase">
                Mobile Tyres
                <br />
                <span className="text-[#E10613]">{area.name}.</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#5A606D] leading-relaxed max-w-2xl">
                {area.summary}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent(
                    `Hello Direct Mobile Tyres, I need mobile tyre assistance in ${area.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#080808] hover:bg-[#111111] text-[#FFFFFF] border border-[#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                >
                  <WhatsAppLogo className="w-4 h-4" colored />
                  <span>WhatsApp ({area.name})</span>
                </a>
              </div>
              <div className="mt-5">
                <Link
                  to={`/contact?area=${encodeURIComponent(area.name)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] border-b border-[#E10613] pb-1 hover:text-[#E10613]"
                >
                  <span>Pre-fill enquiry form for {area.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#080808] shadow-[8px_8px_0px_#080808] bg-[#FFFFFF] h-[350px] overflow-hidden">
              <iframe
                title={`Mobile tyre fitting coverage map for ${area.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  area.mapQuery
                )}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <TreadRuler theme="light" patternId={`area-${area.slug}-ruler`} />
      </section>

      {/* Local Coverage Details */}
      <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#080808] tracking-tight">
              Local Support Across {area.name}
            </h2>
            <p className="mt-5 text-base text-[#5A606D] leading-relaxed">
              {area.localDetail}
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#F5F5F5] border border-[#E5E5E5] text-xs uppercase tracking-[0.12em] text-[#080808]">
              <GoogleMapsLogo className="w-4 h-4 shrink-0" />
              <span>
                Corridors: <strong>{area.corridors}</strong>
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F5F5F5] border border-[#080808] shadow-[4px_4px_0px_#080808] p-8 sm:p-10">
            <h3 className="font-display text-xl font-bold text-[#080808]">
              Typical Callouts in {area.name}
            </h3>
            <ul className="mt-6 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
              {area.idealFor.map((item) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-3 text-sm sm:text-base text-[#080808]"
                >
                  <Check className="w-4 h-4 text-[#E10613] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dark Contrast Services Band */}
      <section className="bg-[#080808] text-[#FFFFFF] py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold mb-10">
            Services in {area.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group border border-white/15 bg-[#111111] hover:border-[#E10613] overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] bg-[#080808] overflow-hidden border-b border-white/15">
                    <img
                      src={service.image}
                      alt={`${service.title} in ${area.name}`}
                      loading="lazy"
                      className={`w-full h-full object-cover ${service.imagePosition} group-hover:scale-[1.03] transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold text-[#FFFFFF] group-hover:text-[#E10613] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#8A8A8A] leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                  <span>View Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Area FAQs */}
      <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
              {area.name} FAQs
            </h2>
            <p className="mt-3 text-sm text-[#5A606D]">
              Common questions from drivers in {area.name} and {area.region}.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={areaFaqs} />
          </div>
        </div>
      </section>

      {/* Nearby Towns */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-[#080808]">
              Other Areas We Cover
            </h2>
            <Link
              to="/areas"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] hover:text-[#E10613]"
            >
              <span>View All 16 Towns</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#080808]">
            {nearbyAreas.map((item) => (
              <Link
                key={item.slug}
                to={`/areas/${item.slug}`}
                className="p-5 bg-[#FFFFFF] hover:bg-[#E10613] hover:text-[#FFFFFF] border-r border-b border-[#080808] transition-colors font-display font-bold text-base"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
