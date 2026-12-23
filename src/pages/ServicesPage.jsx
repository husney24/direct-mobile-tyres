import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import { SITE_URL, BUSINESS, SERVICES, AREAS_SERVED } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { WhatsAppLogo } from '../components/BrandIcons'
import TreadRuler from '../components/TreadRuler'

export default function ServicesPage() {
  const schema = useMemo(
    () => ({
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
      ],
    }),
    []
  )

  useDocumentMeta({
    title: 'Mobile Tyre Services Lancashire | Direct Mobile Tyres',
    description:
      'Explore mobile tyre fitting, cars and vans tyre fitting, 24/7 emergency tyre fitting, TPMS sensor fitting, and puncture repair across Lancashire. Call +44 7387 078309.',
    canonicalPath: '/services',
    schema,
  })

  return (
    <>
      {/* Monumental KADE-Style Editorial Hero */}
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
            <span className="text-[#080808] font-semibold">Services</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 relative">
              <h1 className="font-display text-[48px] sm:text-[72px] xl:text-[86px] font-bold leading-[0.9] tracking-[-0.045em] uppercase">
                MOBILE
                <br />
                <span className="text-[#E10613]">SERVICES.</span>
              </h1>
              <div
                className="hidden sm:block absolute -top-6 right-8 text-2xl text-[#080808] -rotate-3 pointer-events-none"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                brought straight to you
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm sm:text-base text-[#5A606D] leading-relaxed">
                On-site tyre fitting, puncture inspection, and TPMS sensor
                replacement for passenger cars and commercial vans across
                Lancashire—day and night.
              </p>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="px-3.5 py-2 bg-[#FFFFFF] border border-[#080808] hover:bg-[#E10613] hover:text-[#FFFFFF] hover:border-[#E10613] text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <TreadRuler theme="light" patternId="services-hero-ruler" />
      </section>

      {/* Alternating Full-Bleed Editorial Service Bands */}
      {SERVICES.map((service, idx) => {
        const isDark = idx % 2 === 1
        return (
          <section
            key={service.slug}
            className={`py-20 sm:py-24 border-b ${
              isDark
                ? 'bg-[#080808] text-[#FFFFFF] border-white/10'
                : 'bg-[#FFFFFF] text-[#080808] border-[#E5E5E5]'
            }`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
              >
                <div
                  className={`aspect-[4/3] w-full overflow-hidden border ${
                    isDark
                      ? 'border-white/20 shadow-[6px_6px_0px_#E10613]'
                      : 'border-[#080808] shadow-[6px_6px_0px_#080808]'
                  } bg-[#111111]`}
                >
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className={`w-full h-full object-cover ${service.imagePosition} hover:scale-[1.03] transition-transform duration-500`}
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h2
                  className={`font-display text-3xl sm:text-5xl font-bold leading-[1.02] tracking-tight ${
                    isDark ? 'text-[#FFFFFF]' : 'text-[#080808]'
                  }`}
                >
                  {service.title}
                </h2>
                <p
                  className={`mt-5 text-sm sm:text-base leading-relaxed ${
                    isDark ? 'text-[#8A8A8A]' : 'text-[#5A606D]'
                  }`}
                >
                  {service.fullDesc}
                </p>

                <ul
                  className={`mt-7 pt-6 border-t space-y-3 text-sm ${
                    isDark
                      ? 'border-white/15 text-white/90'
                      : 'border-[#E5E5E5] text-[#080808]'
                  }`}
                >
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-2 h-[2px] bg-[#E10613] mt-2.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors ${
                      isDark
                        ? 'bg-[#FFFFFF] text-[#080808] hover:bg-[#E10613] hover:text-[#FFFFFF]'
                        : 'bg-[#080808] text-[#FFFFFF] hover:bg-[#E10613]'
                    }`}
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#FFFFFF] hover:text-[#080808] text-[#FFFFFF] border border-[#E10613] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] px-4 py-4 border-b transition-colors ${
                      isDark
                        ? 'text-white/80 border-white/30 hover:text-[#E10613] hover:border-[#E10613]'
                        : 'text-[#080808] border-[#080808] hover:text-[#E10613] hover:border-[#E10613]'
                    }`}
                  >
                    <span>Enquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      {/* Areas Covered Quick Bar */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#080808]">
                Where We Operate
              </h2>
              <p className="mt-2 text-sm text-[#5A606D]">
                Select your town for dedicated mobile fitting coverage details.
              </p>
            </div>
            <a
              href={BUSINESS.whatsappPrefill}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
            >
              <WhatsAppLogo className="w-4 h-4" colored />
              <span>WhatsApp Tyre Photo</span>
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-t border-l border-[#080808]">
            {AREAS_SERVED.map((area) => (
              <Link
                key={area.slug}
                to={`/areas/${area.slug}`}
                className="p-4 border-r border-b border-[#080808] bg-[#FFFFFF] text-sm font-semibold text-[#080808] hover:bg-[#E10613] hover:text-[#FFFFFF] transition-colors"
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
