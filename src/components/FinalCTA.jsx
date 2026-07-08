import { Suspense, lazy } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import FadeUp from './FadeUp'

const GoldParticles = lazy(() => import('./GoldParticles'))

function MagneticBtn({ href, children, filled = false }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 })
  const sy = useSpring(y, { stiffness: 200, damping: 15 })

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width  / 2) * 0.3)
    y.set((e.clientY - rect.top  - rect.height / 2) * 0.3)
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
      <motion.span
        initial={{ x: '-100%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.65, ease: 'easeInOut' }}
        className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12 pointer-events-none"
      />
      {children}
    </motion.a>
  )
}

export default function FinalCTA() {
  return (
    <section id="consultation" className="section-pad relative overflow-hidden bg-ivory">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      {/* Warm champagne atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-ivory to-parchment" />

      {/* Animated pulsing glow rings */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.14, 0.08] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold/20 pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold/15 pointer-events-none"
      />

      {/* Gold radial glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-gold/10 blur-[180px] pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-gold/8 blur-[80px] pointer-events-none" />

      {/* Gold particles */}
      <Suspense fallback={null}>
        <GoldParticles count={50} className="z-0 opacity-60" />
      </Suspense>

      <div className="relative z-10 max-w-3xl mx-auto px-8 md:px-16 text-center">
        <FadeUp>
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-6">
            Begin Your Journey
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="font-serif text-5xl md:text-6xl xl:text-7xl font-light text-charcoal leading-tight mb-8">
            Your Signature Piece{' '}
            <em className="text-gold not-italic">Awaits</em>
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="font-sans text-charcoal/50 text-sm leading-loose font-light mb-12 max-w-xl mx-auto">
            Step into the world of DIAVO FOR HIM. Book your private consultation
            today and let our experts guide you to a piece that is uniquely,
            unmistakably yours.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="flex flex-wrap justify-center gap-5">
            <MagneticBtn href="#" filled>Book Private Consultation</MagneticBtn>
            <MagneticBtn href="#collection">Explore Collection</MagneticBtn>
          </div>
        </FadeUp>

        <FadeUp delay={0.4}>
          {/* Animated gold divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
            className="w-24 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto mt-10 mb-6"
          />
          <p className="font-sans text-charcoal/30 text-[10px] tracking-widest uppercase">
            Complimentary consultation · No obligation · Fully confidential
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
