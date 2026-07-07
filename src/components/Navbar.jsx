import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import diavoLogo from '../assets/images/diavo-logo.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 transition-all duration-700 ${
        scrolled
          ? 'bg-warmwhite/90 backdrop-blur-xl border-b border-gold/15 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <div className="border border-gold/40 w-[6.5%] px-1 py-1 rounded">
        <img src={diavoLogo} alt="DIAVO Logo" className="w-full h-auto object-contain" />
      </div>

      {/* CTA */}
      <a href="#consultation" className="btn-gold text-[11px]">
        Book Private Consultation
      </a>
    </motion.nav>
  )
}
