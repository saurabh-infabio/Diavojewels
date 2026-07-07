import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const trustItems = [
  { title: 'Certified Diamonds', desc: 'GIA & IGI certified stones with full documentation.' },
  { title: 'Hallmarked Gold', desc: 'BIS hallmarked purity — guaranteed by the Bureau of Indian Standards.' },
  { title: 'Transparent Pricing', desc: 'No hidden charges. Full breakdown of material and making costs.' },
  { title: 'Expert Consultation', desc: 'Dedicated jewellery advisors with 10+ years of experience.' },
  { title: 'Secure Shopping', desc: 'End-to-end encrypted transactions and insured delivery.' },
  { title: 'After Sales Care', desc: 'Dedicated support team available for all post-purchase needs.' },
  { title: 'Professional Maintenance', desc: 'Complimentary annual servicing to keep your jewellery pristine.' },
]

export default function Trust() {
  return (
    <section className="section-pad bg-warmwhite relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute left-0 top-1/2 w-[500px] h-[500px] rounded-full bg-gold/7 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <FadeUp className="text-center mb-16">
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Our Promise
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            Built on{' '}
            <em className="text-gold not-italic">Trust & Integrity</em>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trustItems.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4, borderColor: 'rgba(184,150,62,0.35)', boxShadow: '0 12px 32px rgba(184,150,62,0.1)' }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 flex flex-col gap-4 h-full"
              >
                <div className="w-10 h-10 rounded-full border border-gold/30 bg-ivory flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-gold/40" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-charcoal font-light mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-charcoal/45 text-xs leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
