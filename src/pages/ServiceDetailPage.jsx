import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Phone, ArrowRight, Check } from 'lucide-react'
import {
  SITE_URL,
  BUSINESS,
  SERVICES,
  AREAS_SERVED,
  HOW_IT_WORKS,
} from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { WhatsAppLogo } from '../components/BrandIcons'
import FaqAccordion from '../components/FaqAccordion'
import TreadRuler from '../components/TreadRuler'
import NotFoundPage from './NotFoundPage'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = SERVICES.find((item) => item.slug === slug)

  const schema = useMemo(() => {
    if (!service) return null
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        description: service.fullDesc,
        serviceType: service.title,
        provider: {
          '@type': 'AutoRepair',
          name: BUSINESS.name,
          telephone: BUSINESS.phoneDisplay,
          email: BUSINESS.email,
        },
        areaServed: AREAS_SERVED.map((a) => ({ '@type': 'Place', name: a.name })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${SITE_URL}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: `${SITE_URL}/services/${service.slug}`,
          },
        ],
      },
      ...(service.faqs?.length
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: service.faqs.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
              })),
            },
          ]
        : []),
    ]
  }, [service])

  useDocumentMeta({
    title: service ? service.seoTitle : 'Service Not Found | Direct Mobile Tyres',
    description: service
      ? service.seoDescription
      : 'Requested service page was not found.',
    canonicalPath: service ? `/services/${service.slug}` : '/services',
    ogImage: service ? service.image : BUSINESS.heroImageSrc,
    schema,
  })

  if (!service) {
    return <NotFoundPage />
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug)

  return (
    <>
      {/* Bespoke Editorial Service Hero */}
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
            <Link to="/services" className="hover:text-[#080808]">
              Services
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#080808] font-semibold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <div
                className="hidden sm:block text-2xl text-[#E10613] -rotate-2 mb-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                24/7 on-site across Lancashire
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.04em] text-[#080808] uppercase">
                {service.title}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#5A606D] leading-relaxed">
                {service.fullDesc}
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2.5 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent(
                    `Hello Direct Mobile Tyres, I need ${service.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#080808] hover:bg-[#111111] text-[#FFFFFF] border border-[#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                >
                  <WhatsAppLogo className="w-4 h-4" colored />
                  <span>WhatsApp Us</span>
                </a>
              </div>
              <div className="mt-5">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] border-b border-[#E10613] pb-1 hover:text-[#E10613] transition-colors"
                >
                  <span>Or send vehicle details via enquiry form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[4/3] bg-[#111111] overflow-hidden border border-[#080808] shadow-[8px_8px_0px_#080808]">
              <img
                src={service.image}
                alt={service.alt}
                fetchPriority="high"
                className={`w-full h-full object-cover ${service.imagePosition}`}
              />
            </div>
          </div>
        </div>

        <TreadRuler theme="light" patternId={`svc-${service.slug}-ruler`} />
      </section>

      {/* Included & Scenarios */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 border border-[#080808] shadow-[4px_4px_0px_#080808] p-8 sm:p-10 bg-[#FFFFFF]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
              What Is Included
            </h2>
            <ul className="mt-7 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-3.5 text-sm sm:text-base text-[#080808]"
                >
                  <Check className="w-4 h-4 text-[#E10613] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 border border-[#080808] p-8 sm:p-10 bg-[#F5F5F5]">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
              When Drivers Call Us
            </h2>
            <ul className="mt-7 divide-y divide-[#E5E5E5] border-t border-[#E5E5E5]">
              {service.situations.map((item) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-3.5 text-sm sm:text-base text-[#5A606D]"
                >
                  <span className="w-2 h-[2px] bg-[#E10613] shrink-0 mt-2.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Dark Contrast Process Band */}
      <section className="bg-[#080808] text-[#FFFFFF] py-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold mb-12">
            How Booking Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/15">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.title}
                className="p-8 border-r border-b border-white/15 bg-[#111111]"
              >
                <div className="w-8 h-[3px] bg-[#E10613] mb-5" />
                <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8A8A8A]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs?.length > 0 && (
        <section className="bg-[#FFFFFF] py-20 border-b border-[#E5E5E5]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
                {service.title} FAQs
              </h2>
              <p className="mt-3 text-sm text-[#5A606D]">
                Helpful details before booking your callout.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={service.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Other Services & Coverage */}
      <section className="bg-[#F5F5F5] py-20 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808] mb-8">
            Other Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className="group bg-[#FFFFFF] border border-[#080808] hover:shadow-[4px_4px_0px_#080808] p-6 flex flex-col justify-between transition-all"
              >
                <h3 className="font-display text-lg font-bold text-[#080808] group-hover:text-[#E10613] transition-colors">
                  {item.title}
                </h3>
                <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#8A8A8A] group-hover:text-[#080808]">
                  <span>View Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFFFF] py-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-xl font-bold text-[#080808] mb-6">
            Covered Towns for {service.title}
          </h2>
          <div className="flex flex-wrap gap-2">
            {AREAS_SERVED.map((area) => (
              <Link
                key={area.slug}
                to={`/areas/${area.slug}`}
                className="px-4 py-2 border border-[#E5E5E5] hover:border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] transition-colors"
              >
                {area.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
