import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

import craftsmanship from '../assets/images/makingImg1.png'
import diamonds from '../assets/images/dimandimg.png'
import bespoke from '../assets/images/sketchimg.png'
import hallmark from '../assets/images/hallmakimg.png'
import consultation from '../assets/images/consulttationimg.png'
import aftercare from '../assets/images/polisingimg.png'

const features = [
  { heading: 'Master Craftsmanship', desc: 'Every piece handcrafted by artisans with decades of goldsmithing heritage.',        img: craftsmanship, file: 'why-craftsmanship.jpg' },
  { heading: 'Certified Diamonds',   desc: 'Only GIA and IGI certified diamonds — transparency you can trust.',                  img: diamonds, file: 'why-diamonds.jpg' },
  { heading: 'Bespoke Design',       desc: 'Fully personalised pieces designed around your vision and lifestyle.',               img: bespoke, file: 'why-bespoke.jpg' },
  { heading: 'Hallmarked Gold',      desc: 'BIS hallmarked gold in every piece — purity guaranteed by law.',                    img: hallmark, file: 'why-hallmark.jpg' },
  { heading: 'Private Consultation', desc: 'One-on-one sessions with our jewellery experts at your convenience.',               img: consultation, file: 'why-consultation.jpg' },
  { heading: 'Lifetime Aftercare',   desc: 'Complimentary cleaning, polishing, and maintenance for life.',                      img: aftercare, file: 'why-aftercare.jpg' },
]

export default function WhyDiavo() {
  return (
    <section className="section-pad bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full bg-gold/7 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <FadeUp className="text-center mb-16">
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-4">Why DIAVO</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            The DIAVO <em className="text-gold not-italic">Difference</em>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <FadeUp key={f.heading} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -5, borderColor: 'rgba(184,150,62,0.35)', boxShadow: '0 16px 40px rgba(184,150,62,0.1)' }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  {f.img ? (
                    <img src={f.img} alt={f.heading} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-[10px] tracking-widest uppercase">
                      {f.file}
                    </div>
                  )}
                </div>
                {/* Text */}
                <div className="p-6">
                  <h3 className="font-serif text-xl text-charcoal font-light mb-2">{f.heading}</h3>
                  <p className="font-sans text-charcoal/45 text-xs leading-relaxed font-light">{f.desc}</p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
