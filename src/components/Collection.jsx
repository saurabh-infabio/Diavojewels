import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

// ✅ Import your images here:
import rings from '../assets/images/dimandRingMen.png'
import bracelets from '../assets/images/breslate1.png'
import chains from '../assets/images/chains1.png'
import pendants from '../assets/images/pandents1.png'
import earrings from '../assets/images/earing1.png'

const categories = [
  { name: 'Diamond Rings', desc: 'Symbols of power and commitment',    img: rings, file: 'collection-rings.jpg' },
  { name: 'Bracelets',     desc: 'Understated luxury on the wrist',    img: bracelets, file: 'collection-bracelets.jpg' },
  { name: 'Chains',        desc: 'Bold statements in gold and platinum', img: chains, file: 'collection-chains.jpg' },
  { name: 'Pendants',      desc: 'Personal emblems of distinction',    img: pendants, file: 'collection-pendants.jpg' },
  { name: 'Earrings',      desc: 'Refined accents for the modern man', img: earrings, file: 'collection-earrings.jpg' },
]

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
            <FadeUp key={cat.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(184,150,62,0.12)' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card overflow-hidden"
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[4/5] overflow-hidden"
                >
                  {cat.img ? (
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-[10px] tracking-widest uppercase">
                      {cat.file}
                    </div>
                  )}
                </motion.div>
                {/* Text */}
                <div className="p-6 flex flex-col gap-3">
                  <h3 className="font-serif text-xl text-charcoal font-light">{cat.name}</h3>
                  <p className="font-sans text-charcoal/45 text-xs tracking-wide font-light">{cat.desc}</p>
                  <motion.a
                    href="#consultation"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.3 }}
                    className="font-sans text-gold text-[10px] tracking-[0.3em] uppercase mt-2 inline-flex items-center gap-2"
                  >
                    Discover Collection <span className="text-base leading-none">→</span>
                  </motion.a>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
