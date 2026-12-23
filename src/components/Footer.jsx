import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone, Mail, ArrowRight } from 'lucide-react'
import { BUSINESS, NAV_LINKS, SERVICES } from '../data/siteData'
import { GoogleLogo, GoogleMapsLogo, WhatsAppLogo } from './BrandIcons'
import TreadRuler from './TreadRuler'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#FFFFFF] text-[#080808]">
      {/* Signature Precision Tread-Gauge Top Edge */}
      <TreadRuler theme="light" patternId="footer-ruler" />

      {/* 1. Compact High-Contrast CTA Strip */}
      <div className="bg-[#F5F5F5] border-b border-[#080808]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div
              className="hidden sm:block text-2xl text-[#E10613] -rotate-1 mb-1"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              day or night across Lancashire
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-[0.96] tracking-[-0.035em] text-[#080808] uppercase">
              Need a tyre? <span className="text-[#E10613]">Call direct.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-stretch sm:items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="group bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[4px_4px_0px_#080808] hover:shadow-[1px_1px_0px_#080808] hover:translate-x-[2px] hover:translate-y-[2px] px-7 py-4 inline-flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-150"
            >
              <Phone className="w-4 h-4 transition-transform group-hover:-rotate-12" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS.whatsappPrefill}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#080808] hover:bg-[#111111] text-[#FFFFFF] border border-[#080808] px-7 py-4 inline-flex items-center justify-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-150"
            >
              <WhatsAppLogo className="w-4 h-4" colored />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Clean White Footer (Full-Contrast Real Tyre Locked Beside Columns) */}
      <div className="relative overflow-hidden bg-[#FFFFFF]">
        {/* Mobile & Tablet Tyre (< lg) */}
        <img
          src="/images/performance-tyre-alloy.jpg"
          alt=""
          aria-hidden="true"
          className="lg:hidden pointer-events-none select-none absolute -right-[155px] sm:-right-[150px] top-[41%] sm:top-[45%] -translate-y-1/2 w-[450px] sm:w-[520px] max-w-none h-auto opacity-100 mix-blend-multiply"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          {/* Desktop Tyre Anchored Inside Container — Exact Gap on 1280px–1920px+ */}
          <img
            src="/images/performance-tyre-alloy.jpg"
            alt=""
            aria-hidden="true"
            className="hidden lg:block pointer-events-none select-none absolute lg:-right-[210px] xl:-right-[120px] top-1/2 -translate-y-1/2 w-[500px] xl:w-[560px] max-w-none h-auto opacity-100 mix-blend-multiply"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-6 xl:gap-8 gap-10 lg:pr-[275px] xl:pr-[420px]">
            {/* Brand Column */}
            <div className="lg:w-[270px] xl:w-[320px] shrink-0 space-y-5">
              <Link
                to="/"
                className="inline-flex items-center hover:opacity-85 transition-opacity"
                aria-label="Direct Mobile Tyres Home"
              >
                <img
                  src={BUSINESS.logoSrc}
                  alt="Direct Mobile Tyres — 24hr Mobile Tyre Service Lancashire"
                  className="h-14 w-auto object-contain"
                />
              </Link>

              <p className="text-sm leading-relaxed text-[#5A606D] max-w-sm">
                24/7 mobile tyre fitting, emergency roadside assistance, puncture
                repairs, and TPMS sensor fitting across Lancashire and surrounding
                areas.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={BUSINESS.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-[#F5F5F5] border border-[#080808] hover:bg-[#080808] hover:text-[#FFFFFF] text-[#080808] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <GoogleLogo className="w-4 h-4 shrink-0" />
                  <span>Google Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap bg-[#FFFFFF] border border-[#E5E5E5] hover:border-[#080808] text-[#080808] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <GoogleMapsLogo className="w-4 h-4 shrink-0" />
                  <span>Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Pages */}
            <div className="lg:w-[125px] shrink-0">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A8A8A] mb-5">
                <span className="bg-[#FFFFFF]/90 lg:bg-transparent pr-1.5 py-0.5">Pages</span>
              </h3>
              <ul className="space-y-3 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="group inline-flex items-center gap-2 bg-[#FFFFFF]/90 lg:bg-transparent pr-2 py-0.5 text-[#080808] hover:text-[#E10613] transition-colors"
                    >
                      <span className="w-0 group-hover:w-2.5 h-[1.5px] bg-[#E10613] transition-all duration-200" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:w-[190px] xl:w-[205px] shrink-0">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A8A8A] mb-5">
                <span className="bg-[#FFFFFF]/90 lg:bg-transparent pr-1.5 py-0.5">Services</span>
              </h3>
              <ul className="space-y-3 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-2 bg-[#FFFFFF]/90 lg:bg-transparent pr-2 py-0.5 text-[#080808] hover:text-[#E10613] transition-colors"
                    >
                      <span className="w-0 group-hover:w-2.5 h-[1.5px] bg-[#E10613] transition-all duration-200" />
                      <span>{service.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:w-[250px] xl:w-[265px] shrink-0">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A8A8A] mb-5">
                <span className="bg-[#FFFFFF]/95 lg:bg-transparent pr-2 py-0.5">Direct Contact</span>
              </h3>
              <ul className="space-y-4 text-sm">
                <li>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-block bg-[#FFFFFF]/95 lg:bg-transparent pr-2 py-0.5 font-display text-xl font-bold text-[#080808] hover:text-[#E10613] transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#5A606D] mt-0.5">
                    <span className="bg-[#FFFFFF]/95 lg:bg-transparent pr-2 py-0.5">
                      Phone &amp; WhatsApp · 24/7
                    </span>
                  </div>
                </li>
                <li>
                  <a
                    href={BUSINESS.emailHref}
                    className="inline-flex items-center gap-2 bg-[#FFFFFF]/95 lg:bg-transparent pr-2 py-0.5 text-[#080808] hover:text-[#E10613] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#E10613] shrink-0" />
                    <span>{BUSINESS.email}</span>
                  </a>
                </li>
                <li className="pt-1">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 bg-[#FFFFFF]/95 lg:bg-transparent pr-2 py-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] border-b border-[#E10613] pb-1 hover:text-[#E10613] transition-colors"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Crisp Black Bottom Bar */}
      <div className="bg-[#080808] text-[#8A8A8A]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
          <p className="text-white/80">
            &copy; {year} {BUSINESS.name}. All rights reserved.
          </p>
          <p>{BUSINESS.location} · 24/7 Emergency Mobile Tyre Service</p>
        </div>
      </div>
    </footer>
  )
}
