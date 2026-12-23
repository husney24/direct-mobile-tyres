import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone, ExternalLink } from 'lucide-react'
import { SITE_URL, BUSINESS } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import {
  GoogleLogo,
  GoogleMapsLogo,
  GoogleVerifiedBadge,
  WhatsAppLogo,
} from '../components/BrandIcons'
import TreadRuler from '../components/TreadRuler'

const REVIEW_NOTES = [
  {
    title: 'Zero Fake Quotes',
    desc: 'We never fabricate customer names, review counts, or star ratings on our website.',
  },
  {
    title: 'Verified on Google',
    desc: 'Every review on our Google Business Profile is posted directly by real customers.',
  },
  {
    title: 'Share Your Feedback',
    desc: 'Used Direct Mobile Tyres? Leave an honest review directly through Google Maps.',
  },
]

export default function ReviewsPage() {
  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Reviews',
          item: `${SITE_URL}/reviews`,
        },
      ],
    }),
    []
  )

  useDocumentMeta({
    title: 'Customer Reviews | Direct Mobile Tyres Lancashire',
    description:
      'Read verified customer reviews for Direct Mobile Tyres on our official Google Business Profile.',
    canonicalPath: '/reviews',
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
            <span className="text-[#080808] font-semibold">Reviews</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 mb-5">
                <GoogleLogo className="w-8 h-8" />
                <span className="font-display text-lg font-bold text-[#080808]">
                  Google Reviews
                </span>
                <GoogleVerifiedBadge className="w-5 h-5" />
              </div>
              <h1 className="font-display text-[48px] sm:text-[72px] xl:text-[86px] font-bold leading-[0.9] tracking-[-0.045em] uppercase">
                REAL
                <br />
                <span className="text-[#E10613]">REVIEWS.</span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[#5A606D] leading-relaxed">
                All customer feedback for Direct Mobile Tyres is hosted directly
                on our official Google Business Profile so every review you read
                is transparent and authentic.
              </p>
            </div>
          </div>
        </div>

        <TreadRuler theme="light" patternId="reviews-hero-ruler" />
      </section>

      <section className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 border border-[#080808] shadow-[6px_6px_0px_#080808] p-8 sm:p-12 bg-[#FFFFFF] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-3 pb-6 border-b border-[#E5E5E5] w-full">
                <GoogleLogo className="w-7 h-7 shrink-0" />
                <div>
                  <div className="font-display text-lg font-bold text-[#080808]">
                    {BUSINESS.name}
                  </div>
                  <div className="text-xs text-[#8A8A8A]">
                    Official Google Business Listing · {BUSINESS.location}
                  </div>
                </div>
              </div>

              <h2 className="mt-7 font-display text-2xl sm:text-3xl font-bold text-[#080808]">
                Read Customer Feedback Directly on Google
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5A606D] leading-relaxed">
                Browse verified reviews from drivers across Burnley, Blackburn,
                Preston, Pendle, and surrounding Lancashire routes—or leave your
                own review after a callout.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={BUSINESS.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
              >
                <GoogleLogo className="w-4 h-4" />
                <span>Read Reviews on Google</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#FFFFFF] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] text-[#080808] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
              >
                <GoogleMapsLogo className="w-4 h-4" />
                <span>Open on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#080808] text-[#FFFFFF] border border-[#080808] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Need a Mobile Tyre Fitter Now?
              </h2>
              <p className="mt-4 text-sm text-[#8A8A8A] leading-relaxed">
                Call our 24/7 line directly or send a WhatsApp message with your
                town and tyre size.
              </p>
            </div>

            <div className="mt-10 space-y-3">
              <a
                href={BUSINESS.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#E10613] hover:bg-[#FFFFFF] hover:text-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.whatsappPrefill}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 border border-white/25 hover:border-[#FFFFFF] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors"
              >
                <WhatsAppLogo className="w-4 h-4" colored />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Pillars */}
      <section className="bg-[#F5F5F5] py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEW_NOTES.map((item) => (
            <div
              key={item.title}
              className="bg-[#FFFFFF] border border-[#080808] p-7"
            >
              <div className="w-8 h-[3px] bg-[#E10613] mb-4" />
              <h3 className="font-display text-lg font-bold text-[#080808]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#5A606D] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
