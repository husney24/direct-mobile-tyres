import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import MobileStickyBar from './MobileStickyBar'

export default function Layout({ children }) {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#080808] pb-14 md:pb-0 overflow-x-clip">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileStickyBar />
    </div>
  )
}
