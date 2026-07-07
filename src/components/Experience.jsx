import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

const steps = [
  { num: '01', title: 'Private Appointment', desc: 'Begin with an exclusive one-on-one session at a time and place of your choosing.' },
  { num: '02', title: 'Jewellery Consultant', desc: 'Your dedicated consultant guides you through every option with expert knowledge.' },
  { num: '03', title: 'Curated Selection', desc: 'A handpicked edit of pieces aligned to your taste, occasion, and budget.' },
  { num: '04', title: 'Diamond Education', desc: 'Understand the 4Cs and make an informed choice with complete transparency.' },
  { num: '05', title: 'Styling Guidance', desc: 'Expert advice on how to wear and pair your jewellery for maximum impact.' },
  { num: '06', title: 'Premium Packaging', desc: 'Every piece presented in signature DIAVO packaging — a gift in itself.' },
  { num: '07', title: 'Lifetime Aftercare', desc: 'Complimentary cleaning, polishing, and care for the life of your jewellery.' },
]

export default function Experience() {
  return (
    <section className="section-pad bg-warmwhite relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute right-0 top-1/2 w-[500px] h-[600px] rounded-full bg-gold/7 blur-[160px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-8 md:px-16">
        <FadeUp className="text-center mb-20">
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-4">
            The DIAVO Experience
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            Your Journey to{' '}
            <em className="text-gold not-italic">Perfection</em>
          </h2>
        </FadeUp>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-gold/40 via-gold/20 to-transparent" />

          <div className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <FadeUp key={step.num} delay={i * 0.07}>
                <motion.div
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-8 pb-12 relative"
                >
                  {/* Dot */}
                  <div className="relative flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full border border-gold/40 bg-warmwhite flex items-center justify-center shadow-sm">
                      <span className="font-sans text-gold text-[10px] tracking-widest">{step.num}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="pt-1 pb-2">
                    <h3 className="font-serif text-xl text-charcoal font-light mb-2">
                      {step.title}
                    </h3>
                    <p className="font-sans text-charcoal/45 text-xs leading-relaxed font-light max-w-md">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
