import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import FadeUp from './FadeUp'

import rings     from '../assets/images/dimandRingMen.png'
import bracelets from '../assets/images/breslate1.png'
import chains    from '../assets/images/chains1.png'
import pendants  from '../assets/images/pandents1.png'
import earrings  from '../assets/images/earing1.png'

const categories = [
  { name: 'Diamond Rings', desc: 'Symbols of power and commitment',      img: rings },
  { name: 'Bracelets',     desc: 'Understated luxury on the wrist',      img: bracelets },
  { name: 'Chains',        desc: 'Bold statements in gold and platinum',  img: chains },
  { name: 'Pendants',      desc: 'Personal emblems of distinction',       img: pendants },
  { name: 'Earrings',      desc: 'Refined accents for the modern man',    img: earrings },
]

function TiltCard({ cat, delay }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const sx = useSpring(rawX, { stiffness: 80, damping: 18 })
  const sy = useSpring(rawY, { stiffness: 80, damping: 18 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const glowX   = useTransform(sx, [-0.5, 0.5], ['10%', '90%'])
  const glowY   = useTransform(sy, [-0.5, 0.5], ['10%', '90%'])

  function onMove(e) {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    rawX.set((e.clientX - rect.left) / rect.width  - 0.5)
    rawY.set((e.clientY - rect.top)  / rect.height - 0.5)
  }
  function onLeave() { rawX.set(0); rawY.set(0); setHovered(false) }

  return (
    <FadeUp delay={delay}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onLeave}
        style={{ perspective: '900px' }}
        className="h-full"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          animate={{
            boxShadow: hovered
              ? '0 30px 70px rgba(184,150,62,0.18), 0 8px 24px rgba(0,0,0,0.1)'
              : '0 4px 24px rgba(184,150,62,0.06)',
          }}
          transition={{ duration: 0.4 }}
          className="glass-card overflow-hidden h-full flex flex-col rounded-2xl"
        >
          {/* Image with gold sweep */}
          <div className="aspect-[4/5] overflow-hidden relative">
            <motion.img
              src={cat.img}
              alt={cat.name}
              animate={{ scale: hovered ? 1.04 : 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
            />

            {/* Mouse-follow light */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: useTransform(
                  [glowX, glowY],
                  ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(212,175,106,0.22) 0%, transparent 55%)`
                ),
              }}
            />

            {/* Gold reflection sweep */}
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={hovered ? { x: '200%', opacity: [0, 0.5, 0] } : { x: '-100%', opacity: 0 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-gold/25 to-transparent skew-x-12 pointer-events-none"
            />
          </div>

          {/* Text */}
          <div className="p-6 flex flex-col gap-3" style={{ transform: 'translateZ(20px)' }}>
            <h3 className="font-serif text-xl text-charcoal font-light">{cat.name}</h3>
            <p className="font-sans text-charcoal/45 text-xs tracking-wide font-light">{cat.desc}</p>
            <motion.a
              href="#consultation"
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.3 }}
              className="font-sans text-gold text-[10px] tracking-[0.3em] uppercase mt-2 inline-flex items-center gap-2"
            >
              Discover Collection <span className="text-base leading-none">→</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </FadeUp>
  )
}

export default function Collection() {
  return (
    <section id="collection" className="section-pad bg-warmwhite relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-gold/7 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <FadeUp className="text-center mb-16">
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-4">Featured Collection</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            Curated for the <em className="text-gold not-italic">Discerning Man</em>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <TiltCard key={cat.name} cat={cat} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
