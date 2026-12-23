import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Phone, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { SITE_URL, BUSINESS, SERVICES, AREAS_SERVED } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  GoogleLogo,
  GoogleVerifiedBadge,
  WhatsAppLogo,
} from '../components/BrandIcons'
import TreadRuler from '../components/TreadRuler'

const WHO_WE_HELP = [
  {
    title: 'Private Motorists',
    desc: 'Convenient fitting on your driveway when a worn or flat tyre keeps you off the road.',
  },
  {
    title: 'Daily Commuters',
    desc: 'Workplace car park fitting and emergency assistance for early-morning or evening flats.',
  },
  {
    title: 'SUVs & 4x4s',
    desc: 'On-site replacement and TPMS sensor servicing for larger passenger vehicles.',
  },
  {
    title: 'Commercial Vans',
    desc: 'Mobile tyre support designed to keep tradespeople and working vans moving.',
  },
]

export default function AboutPage() {
  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'About Us',
          item: `${SITE_URL}/about`,
        },
      ],
    }),
    []
  )

  useDocumentMeta({
    title: 'About Us | Direct Mobile Tyres Lancashire',
    description:
      'Learn about Direct Mobile Tyres—providing 24/7 mobile tyre fitting, cars and vans tyre replacement, TPMS sensor fitting, and puncture repairs across Lancashire.',
    canonicalPath: '/about',
    schema,
  })

  return (
    <>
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
            <span className="text-[#080808] font-semibold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div
                className="hidden sm:block text-2xl text-[#E10613] -rotate-2 mb-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Lancashire, day &amp; night
              </div>
              <h1 className="font-display text-4xl sm:text-6xl xl:text-[72px] font-bold leading-[0.95] tracking-[-0.04em] uppercase">
                Your Local
                <br />
                Mobile Tyre
                <br />
                <span className="text-[#E10613]">Experts.</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-[#5A606D] max-w-xl leading-relaxed">
                Direct Mobile Tyres brings practical mobile tyre fitting,
                puncture inspection, and 24/7 emergency roadside assistance
                directly to drivers across Lancashire.
              </p>
            </div>

            <div className="lg:col-span-6 aspect-[4/3] bg-[#111111] border border-[#080808] shadow-[8px_8px_0px_#080808] overflow-hidden">
              <img
                src={BUSINESS.heroImageSrc}
                alt="Direct Mobile Tyres 24/7 mobile workshop van fitting a tyre on a Lancashire driveway"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <TreadRuler theme="light" patternId="about-hero-ruler" />
      </section>

      {/* Story & Principles */}
      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#080808] tracking-tight leading-[1.05]">
              Direct, Honest On-Site Tyre Care
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#5A606D]">
              Driving on a flat or damaged tyre risks both your wheel and your
              safety. Our mobile tyre service eliminates garage queues and
              unnecessary towing by coming straight to your driveway, workplace
              car park, or safe roadside location.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5A606D]">
              You speak directly with us by phone or WhatsApp—share your town or
              postcode, vehicle details, or a quick photo of your tyre sidewall
              and we confirm fitting directly with you.
            </p>
          </div>

          <div className="lg:col-span-6 border border-[#080808] shadow-[6px_6px_0px_#080808] p-8 sm:p-10 bg-[#F5F5F5]">
            <h3 className="font-display text-xl font-bold text-[#080808]">
              Confirmed Capabilities
            </h3>
            <ul className="mt-6 border-t border-[#E5E5E5] divide-y divide-[#E5E5E5] text-sm sm:text-base text-[#080808]">
              <li className="py-4 flex items-center gap-3">
                <Check className="w-4 h-4 text-[#E10613] shrink-0" />
                <span>Mobile tyre fitting at home, work, or roadside</span>
              </li>
              <li className="py-4 flex items-center gap-3">
                <Check className="w-4 h-4 text-[#E10613] shrink-0" />
                <span>Cars, SUVs, 4x4s, and light commercial vans</span>
              </li>
              <li className="py-4 flex items-center gap-3">
                <Check className="w-4 h-4 text-[#E10613] shrink-0" />
                <span>24/7 emergency tyre fitting day and night</span>
              </li>
              <li className="py-4 flex items-center gap-3">
                <Check className="w-4 h-4 text-[#E10613] shrink-0" />
                <span>TPMS sensor fitting &amp; puncture inspection/repair</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Who We Help — Dark Architectural Grid */}
      <section className="bg-[#080808] text-[#FFFFFF] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-10">
            Who We Help
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/15">
            {WHO_WE_HELP.map((item) => (
              <div
                key={item.title}
                className="p-8 border-r border-b border-white/15 bg-[#111111]"
              >
                <div className="w-8 h-[3px] bg-[#E10613] mb-5" />
                <h3 className="font-display text-xl font-bold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#8A8A8A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services + Official Google Profile */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080808]">
              Across {AREAS_SERVED.length} Lancashire &amp; Border Towns
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5A606D] leading-relaxed">
              Every service is delivered directly from our mobile unit.
            </p>
            <div className="mt-7 p-6 bg-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808]">
              <div className="inline-flex items-center gap-2">
                <GoogleLogo className="w-5 h-5" />
                <span className="font-display text-sm font-bold text-[#080808]">
                  Google Business Profile
                </span>
                <GoogleVerifiedBadge className="w-4 h-4" />
              </div>
              <p className="mt-2.5 text-xs text-[#5A606D] leading-relaxed">
                Read genuine customer reviews or leave feedback directly on
                Google.
              </p>
              <a
                href={BUSINESS.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E10613] hover:text-[#080808]"
              >
                <span>Open Google Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
              <a
                href={BUSINESS.whatsappPrefill}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#080808] hover:bg-[#111111] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" colored />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#080808] divide-y divide-[#E5E5E5] bg-[#FFFFFF]">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group p-6 flex items-center justify-between gap-4 hover:bg-[#F5F5F5] transition-colors"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#080808] group-hover:text-[#E10613] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5A606D]">
                    {service.shortDesc}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8A8A8A] group-hover:text-[#E10613] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
