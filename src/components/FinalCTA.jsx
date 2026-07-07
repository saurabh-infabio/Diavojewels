import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

export default function FinalCTA() {
  return (
    <section id="consultation" className="section-pad relative overflow-hidden bg-ivory">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

      {/* Warm champagne atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-ivory to-parchment" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full bg-gold/12 blur-[180px] pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-gold/10 blur-[80px] pointer-events-none" />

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
            <motion.a
              href="#"
              whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(184,150,62,0.3)' }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="btn-gold-filled"
            >
              Book Private Consultation
            </motion.a>
            <motion.a
              href="#collection"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="btn-gold"
            >
              Explore Collection
            </motion.a>
          </div>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="font-sans text-charcoal/30 text-[10px] tracking-widest uppercase mt-12">
            Complimentary consultation · No obligation · Fully confidential
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
