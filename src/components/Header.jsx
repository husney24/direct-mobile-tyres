import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, ChevronDown, ArrowRight, Menu, X } from 'lucide-react'
import { BUSINESS, SERVICES } from '../data/siteData'
import { WhatsAppLogo } from './BrandIcons'

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimerRef = useRef(null)
  const { pathname } = useLocation()

  const isHome = pathname === '/'

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openDropdown = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    setServicesOpen(true)
  }

  const scheduleCloseDropdown = () => {
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false)
    }, 140)
  }

  const bgClass =
    isHome && !scrolled && !mobileOpen
      ? 'bg-[#F5F5F5] border-b border-[#E5E5E5]'
      : 'bg-[#FFFFFF] border-b border-[#080808]/12'

  const linkClass = (isActive) =>
    `relative py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 ${
      isActive ? 'text-[#080808]' : 'text-[#5A606D] hover:text-[#080808]'
    }`

  const underlineClass = (isActive) =>
    `absolute bottom-0 left-0 h-[2px] w-full bg-[#E10613] origin-left transition-transform duration-200 ${
      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
    }`

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${bgClass}`}
      onMouseLeave={scheduleCloseDropdown}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-[80px] flex items-center justify-between gap-6">
        {/* Original Transparent PNG Logo — Never Boxed */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label="Direct Mobile Tyres Home"
        >
          <img
            src={BUSINESS.logoSrc}
            alt="Direct Mobile Tyres"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Clean Single-Line Architectural Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 xl:gap-10"
        >
          <NavLink to="/" end className="group">
            {({ isActive }) => (
              <span className={`inline-block ${linkClass(isActive)}`}>
                Home
                <span className={underlineClass(isActive)} />
              </span>
            )}
          </NavLink>

          {/* Compact Services Dropdown (No Images, No Numbers) */}
          <div
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`group inline-flex items-center gap-1.5 cursor-pointer focus:outline-none ${linkClass(
                servicesOpen || pathname.startsWith('/services')
              )}`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#E10613]' : ''
                }`}
              />
              <span
                className={underlineClass(
                  servicesOpen || pathname.startsWith('/services')
                )}
              />
            </button>

            {servicesOpen && (
              <div className="hidden lg:block absolute left-0 top-full pt-3 z-50">
                <div className="w-[310px] bg-[#FFFFFF] text-[#080808] border border-[#080808] shadow-[4px_4px_0px_#080808]">
                  <div className="divide-y divide-[#E5E5E5]">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => setServicesOpen(false)}
                        className="group/item px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#F5F5F5] border-l-2 border-l-transparent hover:border-l-[#E10613] transition-colors"
                      >
                        <span className="font-display text-sm font-semibold text-[#080808] group-hover/item:text-[#E10613] transition-colors">
                          {service.title}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8A8A8A] group-hover/item:text-[#E10613] shrink-0 transition-colors" />
                      </Link>
                    ))}
                  </div>

                  <Link
                    to="/services"
                    onClick={() => setServicesOpen(false)}
                    className="px-5 py-3 bg-[#080808] hover:bg-[#E10613] text-[#FFFFFF] flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/areas" className="group">
            {({ isActive }) => (
              <span
                className={`inline-block ${linkClass(
                  isActive || pathname.startsWith('/areas')
                )}`}
              >
                Areas We Cover
                <span
                  className={underlineClass(
                    isActive || pathname.startsWith('/areas')
                  )}
                />
              </span>
            )}
          </NavLink>

          <NavLink to="/about" className="group">
            {({ isActive }) => (
              <span className={`inline-block ${linkClass(isActive)}`}>
                About Us
                <span className={underlineClass(isActive)} />
              </span>
            )}
          </NavLink>

          <NavLink to="/reviews" className="group">
            {({ isActive }) => (
              <span className={`inline-block ${linkClass(isActive)}`}>
                Reviews
                <span className={underlineClass(isActive)} />
              </span>
            )}
          </NavLink>

          <NavLink to="/contact" className="group">
            {({ isActive }) => (
              <span className={`inline-block ${linkClass(isActive)}`}>
                Contact
                <span className={underlineClass(isActive)} />
              </span>
            )}
          </NavLink>
        </nav>

        {/* Right Primary Call CTA */}
        <div className="flex items-center gap-3">
          <a
            href={BUSINESS.phoneHref}
            className="hidden sm:inline-flex items-center gap-2.5 bg-[#E10613] hover:bg-[#080808] text-[#FFFFFF] border border-[#080808] shadow-[3px_3px_0px_#080808] text-[11px] font-semibold uppercase tracking-[0.14em] px-5 py-3 transition-colors duration-150"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 text-[#080808] border border-[#080808] bg-[#FFFFFF]"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Matching Clean White Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] text-[#080808] border-t border-[#080808] px-5 py-5 max-h-[82vh] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-[#E5E5E5]"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${
                  isActive ? 'text-[#E10613]' : 'text-[#080808]'
                }`
              }
            >
              Home
            </NavLink>

            <div className="py-2">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="w-full py-2 flex items-center justify-between text-sm font-semibold uppercase tracking-[0.12em] text-[#080808]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180 text-[#E10613]' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pl-4 pb-2 space-y-2 border-l-2 border-[#E10613] ml-1 mt-1">
                  <Link
                    to="/services"
                    className="block py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#E10613]"
                  >
                    All Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="block py-1.5 text-sm text-[#080808]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/areas"
              className={({ isActive }) =>
                `py-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${
                  isActive ? 'text-[#E10613]' : 'text-[#080808]'
                }`
              }
            >
              Areas We Cover
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                `py-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${
                  isActive ? 'text-[#E10613]' : 'text-[#080808]'
                }`
              }
            >
              About Us
            </NavLink>

            <NavLink
              to="/reviews"
              className={({ isActive }) =>
                `py-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${
                  isActive ? 'text-[#E10613]' : 'text-[#080808]'
                }`
              }
            >
              Reviews
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `py-3.5 text-sm font-semibold uppercase tracking-[0.12em] ${
                  isActive ? 'text-[#E10613]' : 'text-[#080808]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="pt-5 grid grid-cols-1 gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E10613] text-[#FFFFFF] border border-[#080808] shadow-[3px_3px_0px_#080808] text-xs font-semibold uppercase tracking-[0.14em] py-4"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS.whatsappPrefill}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#080808] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] py-4"
            >
              <WhatsAppLogo className="w-4 h-4" colored />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
