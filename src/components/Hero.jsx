import { useRef, useState, Suspense, lazy } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import FadeUp from './FadeUp'
import heroImg from '../assets/images/heroImage1.png'

const GoldParticles = lazy(() => import('./GoldParticles'))

export default function Hero() {
  const containerRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  // Mouse parallax
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 60, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 60, damping: 20 })
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6])
  const glowX   = useTransform(springX, [-0.5, 0.5], ['20%', '80%'])
  const glowY   = useTransform(springY, [-0.5, 0.5], ['20%', '80%'])

  function onMouseMove(e) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set((e.clientX - rect.left) / rect.width - 0.5)
    rawY.set((e.clientY - rect.top)  / rect.height - 0.5)
  }
  function onMouseLeave() {
    rawX.set(0); rawY.set(0)
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-warmwhite">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5EFE4] to-[#EDE5D8]" />
      <div className="absolute inset-0 bg-luxury-radial" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B8963E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
      />

      {/* Gold particles — lazy loaded */}
      <Suspense fallback={null}>
        <GoldParticles count={70} className="z-0" />
      </Suspense>

      {/* Radial glows */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-gold/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold/8 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — text */}
        <div>
          <FadeUp delay={0.1}>
            <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-6">
              The Art of Masculine Luxury
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl font-light leading-[1.1] text-charcoal mb-6">
              Jewellery Crafted{' '}
              <em className="text-gold not-italic">for the</em>
              <br />Modern Gentleman
            </h1>
          </FadeUp>
          <FadeUp delay={0.35}>
            <p className="font-sans text-charcoal/55 text-sm leading-relaxed tracking-wide max-w-md mb-10 font-light">
              DIAVO FOR HIM redefines masculine elegance — where timeless
              craftsmanship meets contemporary confidence. Each piece is a
              statement of who you are, before you say a word.
            </p>
          </FadeUp>
          <FadeUp delay={0.45}>
            <div className="flex flex-wrap gap-4">
              <MagneticBtn href="#consultation" filled>Book Private Consultation</MagneticBtn>
              <MagneticBtn href="#collection">Explore Collection</MagneticBtn>
            </div>
          </FadeUp>
          <FadeUp delay={0.55}>
            <div className="flex items-center gap-8 mt-14 pt-10 border-t border-gold/15">
              {[['500+','Bespoke Pieces'],['15+','Years of Craft'],['100%','Certified Diamonds']].map(([num, label]) => (
                <div key={label}>
                  <p className="font-serif text-2xl text-gold font-light">{num}</p>
                  <p className="font-sans text-charcoal/40 text-[10px] tracking-widest uppercase mt-1">{label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Right — 3D parallax image */}
        <FadeUp delay={0.3} className="w-full">
          <div
            ref={containerRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onMouseEnter={() => setHovered(true)}
            className="relative"
            style={{ perspective: '1000px' }}
          >
            {/* Outer glow ring */}
            <motion.div
              animate={{ opacity: hovered ? 1 : 0.5, scale: hovered ? 1.02 : 1 }}
              transition={{ duration: 0.6 }}
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-gold/20 via-transparent to-gold/10 blur-lg"
            />

            {/* 3D card */}
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              animate={{ y: [0, -8, 0] }}
              transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
              className="relative rounded-2xl overflow-hidden shadow-[0_40px_100px_rgba(184,150,62,0.18),0_8px_32px_rgba(0,0,0,0.1)]"
            >
              <img
                src={heroImg}
                alt="Hero"
                className="w-full aspect-[3/4] object-cover"
              />

              {/* Mouse-follow light sweep */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: useTransform(
                    [glowX, glowY],
                    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(212,175,106,0.18) 0%, transparent 60%)`
                  ),
                }}
              />

              {/* Gold reflection sweep on hover */}
              <motion.div
                initial={{ x: '-100%', opacity: 0 }}
                animate={hovered ? { x: '200%', opacity: [0, 0.4, 0] } : { x: '-100%', opacity: 0 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
                className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-gold/20 to-transparent skew-x-12 pointer-events-none"
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-4 -left-4 glass-card px-4 py-3 shadow-lg"
            >
              <p className="font-sans text-gold text-[9px] tracking-[0.25em] uppercase">Certified Diamond</p>
              <p className="font-serif text-charcoal text-sm font-light mt-0.5">GIA Certified</p>
            </motion.div>
          </div>
        </FadeUp>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}

// Magnetic CTA button
function MagneticBtn({ href, children, filled = false }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 })
  const sy = useSpring(y, { stiffness: 200, damping: 15 })

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width  / 2) * 0.25)
    y.set((e.clientY - rect.top  - rect.height / 2) * 0.25)
  }
  function onLeave() { x.set(0); y.set(0) }

  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.97 }}
      className={`relative overflow-hidden ${filled ? 'btn-gold-filled' : 'btn-gold'}`}
    >
      {/* Shine sweep */}
      <motion.span
        initial={{ x: '-100%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"
      />
      {children}
    </motion.a>
  )
}
