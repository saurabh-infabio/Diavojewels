import { motion } from 'framer-motion'
import FadeUp from './FadeUp'
import Visionary from '../assets/images/purposeimg1.png'
import connoisseur from '../assets/images/gentalman22.png'
import romantic from '../assets/images/gentalman4.png'
import achiever from '../assets/images/gentalman444.png'
import individualist from '../assets/images/gentalman5.png'

// ✅ Import your images here:
// import visionary from '../assets/images/gentleman-visionary.jpg'
// import connoisseur from '../assets/images/gentleman-connoisseur.jpg'
// import romantic from '../assets/images/gentleman-romantic.jpg'
// import achiever from '../assets/images/gentleman-achiever.jpg'
// import individualist from '../assets/images/gentleman-individualist.jpg'

const cards = [
  { title: 'The Visionary',     desc: 'For the man who leads with purpose. Pieces that command presence in every boardroom and beyond.',  img: Visionary, file: 'gentalmen1' },
  { title: 'The Connoisseur',   desc: 'Refined taste, impeccable standards. Jewellery that speaks the language of true luxury.',           img: connoisseur, file: 'gentleman-connoisseur.jpg' },
  { title: 'The Romantic',      desc: 'Emotion expressed in gold and diamonds. Timeless gifts that carry lifetimes of meaning.',           img: romantic, file: 'gentleman-romantic.jpg' },
  { title: 'The Achiever',      desc: 'Milestones deserve monuments. Mark your greatest moments with enduring craftsmanship.',             img: achiever, file: 'gentleman-achiever.jpg' },
  { title: 'The Individualist', desc: 'Bespoke by nature. Jewellery as unique as the man who wears it — crafted only for you.',           img: individualist, file: 'gentleman-individualist.jpg' },
]

export default function ModernGentleman() {
  return (
    <section className="section-pad bg-warmwhite relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gold/6 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <FadeUp className="text-center mb-16">
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-4">The Modern Gentleman</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            Jewellery for Every <em className="text-gold not-italic">Chapter of You</em>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {cards.map((card, i) => (
            <FadeUp key={card.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(184,150,62,0.12)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden">
                  {card.img ? (
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-[10px] tracking-widest uppercase">
                      {card.file}
                    </div>
                  )}
                </div>
                {/* Text */}
                <div className="p-5 flex flex-col gap-2">
                  <h3 className="font-serif text-lg text-charcoal font-light">{card.title}</h3>
                  <p className="font-sans text-charcoal/45 text-xs leading-relaxed font-light">{card.desc}</p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
