import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Phone, Search, X } from 'lucide-react'
import { SITE_URL, BUSINESS, AREAS_SERVED, AREA_GROUPS } from '../data/siteData'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import { GoogleMapsLogo, WhatsAppLogo } from '../components/BrandIcons'
import TreadRuler from '../components/TreadRuler'

export default function AreasPage() {
  const [selectedSlug, setSelectedSlug] = useState(AREAS_SERVED[0].slug)
  const [query, setQuery] = useState('')

  const normalizedQuery = query.trim().toLowerCase()

  const activeArea =
    AREAS_SERVED.find((a) => a.slug === selectedSlug) || AREAS_SERVED[0]

  const filteredGroups = useMemo(() => {
    return AREA_GROUPS.map((group) => {
      const items = group.slugs
        .map((slug) => AREAS_SERVED.find((a) => a.slug === slug))
        .filter((area) => {
          if (!area) return false
          if (!normalizedQuery) return true
          return (
            area.name.toLowerCase().includes(normalizedQuery) ||
            area.postcodePrefixes.toLowerCase().includes(normalizedQuery) ||
            area.region.toLowerCase().includes(normalizedQuery) ||
            area.corridors.toLowerCase().includes(normalizedQuery)
          )
        })
      return { ...group, items }
    }).filter((group) => group.items.length > 0)
  }, [normalizedQuery])

  const schema = useMemo(
    () => ({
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
      ],
    }),
    []
  )

  useDocumentMeta({
    title: 'Areas We Cover | Mobile Tyre Fitting Lancashire | Direct Mobile Tyres',
    description:
      '24/7 mobile tyre fitting across Burnley, Nelson, Brierfield, Colne, Barrowford, Clitheroe, Accrington, Blackburn, Earby, Preston, Darwen, Padiham, Skipton, Lancaster, Longridge, and Wigan.',
    canonicalPath: '/areas',
    schema,
  })

  return (
    <>
      {/* 1. Editorial Masthead + Live Town / Postcode Filter */}
      <section className="bg-[#F5F5F5] text-[#080808]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] uppercase tracking-[0.16em] text-[#8A8A8A] mb-8"
          >
            <Link to="/" className="hover:text-[#080808]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#080808] font-semibold">Areas We Cover</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 relative">
              <div
                className="hidden sm:block text-2xl text-[#E10613] -rotate-2 mb-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                Lancashire, Pendle &amp; surrounding borders
              </div>
              <h1 className="font-display text-[48px] sm:text-[72px] xl:text-[88px] font-bold leading-[0.9] tracking-[-0.045em] uppercase">
                AREAS WE
                <br />
                <span className="text-[#E10613]">COVER.</span>
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm sm:text-base text-[#5A606D] leading-relaxed">
                Search by town, postcode prefix (e.g. BB11, BB1, PR1), or road
                corridor to check coverage and open your local dispatch page.
              </p>

              <div className="relative">
                <Search className="w-4 h-4 text-[#8A8A8A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search town or postcode (e.g. Burnley, BB11, M65)..."
                  aria-label="Search coverage areas by town or postcode"
                  className="w-full pl-11 pr-10 py-3.5 text-sm bg-[#FFFFFF] text-[#080808] border border-[#080808] shadow-[4px_4px_0px_#080808] placeholder:text-[#8A8A8A] focus:outline-none focus:border-[#E10613]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A8A8A] hover:text-[#080808] p-1 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Clean Typographic Town Selector (No Boxes, Zero Orphans) */}
          <div className="mt-10 pt-6 border-t border-[#080808]/15 flex flex-wrap items-center gap-x-6 gap-y-3">
            {AREAS_SERVED.map((area) => {
              const isSelected = area.slug === activeArea.slug
              return (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setSelectedSlug(area.slug)}
                  className={`relative py-1 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isSelected
                      ? 'text-[#E10613]'
                      : 'text-[#5A606D] hover:text-[#080808]'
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

        <TreadRuler theme="light" patternId="areas-hero-ruler" />
      </section>

      {/* 2. Split Live Google Map + Active Town Editorial Card */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24 border-b border-[#E5E5E5]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left: Live Embedded Google Map */}
          <div className="lg:col-span-7 border border-[#080808] shadow-[6px_6px_0px_#080808] bg-[#F5F5F5] min-h-[380px] sm:min-h-[460px] flex flex-col">
            <div className="px-5 py-3 bg-[#080808] text-[#FFFFFF] flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                <GoogleMapsLogo className="w-4 h-4" />
                <span>Live Map · {activeArea.name}</span>
              </div>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-white/80 hover:text-[#E10613]"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="flex-1 min-h-[340px]">
              <iframe
                key={activeArea.slug}
                title={`Direct Mobile Tyres coverage map for ${activeArea.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  activeArea.mapQuery
                )}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Active Town Dispatch Panel */}
          <div className="lg:col-span-5 bg-[#F5F5F5] border border-[#080808] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E10613]">
                {activeArea.region} · {activeArea.postcodePrefixes}
              </div>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#080808] tracking-tight">
                {activeArea.name}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5A606D] leading-relaxed">
                {activeArea.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E5E5]">
                <div className="text-[10px] uppercase tracking-[0.16em] text-[#8A8A8A] mb-1.5">
                  Key Road Corridors
                </div>
                <div className="text-sm font-semibold text-[#080808]">
                  {activeArea.corridors}
                </div>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#E5E5E5] space-y-2.5 text-sm text-[#080808]">
                {activeArea.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-2 h-[2px] bg-[#E10613] shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E5E5] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent(
                    `Hello Direct Mobile Tyres, I need mobile tyre assistance in ${activeArea.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#080808] hover:bg-[#111111] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-5 py-3.5 transition-colors"
                >
                  <WhatsAppLogo className="w-4 h-4" colored />
                  <span>WhatsApp</span>
                </a>
              </div>
              <Link
                to={`/areas/${activeArea.slug}`}
                className="w-full inline-flex items-center justify-between px-5 py-3.5 bg-[#FFFFFF] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] text-[#080808] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Open {activeArea.name} Coverage Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Balanced Full-Width Regional Ledger (Zero Uneven Gaps) */}
      <section className="bg-[#080808] text-[#FFFFFF] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/15">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Browse by Region
            </h2>
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E10613] hover:text-[#FFFFFF] cursor-pointer"
              >
                Reset Search ({query})
              </button>
            ) : (
              <span className="text-xs uppercase tracking-[0.16em] text-[#8A8A8A]">
                16 Covered Towns
              </span>
            )}
          </div>

          {filteredGroups.length === 0 ? (
            <div className="mt-10 p-10 border border-white/15 bg-[#111111]">
              <p className="font-display text-xl font-bold text-[#FFFFFF]">
                No direct match for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#8A8A8A]">
                We still cover surrounding lanes and motorway routes—call{' '}
                <a
                  href={BUSINESS.phoneHref}
                  className="text-[#E10613] font-semibold underline"
                >
                  {BUSINESS.phoneDisplay}
                </a>{' '}
                to check availability for your location.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/15 border-b border-white/15">
              {filteredGroups.map((group) => (
                <div
                  key={group.id}
                  className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                >
                  {/* Left Sticky Region Header */}
                  <div className="lg:col-span-4 lg:sticky lg:top-28">
                    <div className="w-8 h-[2px] bg-[#E10613] mb-4" />
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#FFFFFF] leading-tight">
                      {group.title}
                    </h3>
                    <div className="mt-2 text-xs uppercase tracking-[0.14em] text-[#8A8A8A]">
                      {group.corridor}
                    </div>
                  </div>

                  {/* Right Full-Width Balanced Town Ledger */}
                  <div className="lg:col-span-8 border-t border-white/10 divide-y divide-white/10">
                    {group.items.map((area) => (
                      <Link
                        key={area.slug}
                        to={`/areas/${area.slug}`}
                        onMouseEnter={() => setSelectedSlug(area.slug)}
                        className="group py-4 px-3 -mx-3 grid grid-cols-12 gap-4 items-center hover:bg-[#111111] transition-colors duration-150"
                      >
                        <div className="col-span-5 sm:col-span-4 font-display text-lg sm:text-xl font-bold text-[#FFFFFF] group-hover:text-[#E10613] group-hover:translate-x-1 transition-all duration-150">
                          {area.name}
                        </div>
                        <div className="col-span-5 sm:col-span-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#8A8A8A] group-hover:text-white/80">
                          {area.postcodePrefixes}
                        </div>
                        <div className="hidden sm:block sm:col-span-4 text-xs text-[#8A8A8A] truncate">
                          {area.corridors}
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex justify-end">
                          <ArrowUpRight className="w-4 h-4 text-[#8A8A8A] group-hover:text-[#E10613] transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
