import { motion } from 'framer-motion'
import FadeUp from './FadeUp'

// ✅ Import your images here:
import story1 from '../assets/images/proposeimg1.png'
import story2 from '../assets/images/familyimg11.png'
import story3 from '../assets/images/jewelaryshop111.png'
import story4 from '../assets/images/coins.png'

const stories = [
  { title: 'The Proposal That Changed Everything', desc: 'A custom solitaire ring, designed over three private sessions, became the centrepiece of a moment he will never forget.', img: story1, file: 'story-1.jpg' },
  { title: 'A Legacy in Gold',                     desc: 'Three generations of a family, each marked by a DIAVO piece — a tradition of excellence passed down with pride.',        img: story2, file: 'story-2.jpg' },
  { title: 'The Boardroom Statement',              desc: 'A discreet gold bracelet that speaks volumes without saying a word — worn by a CEO who understands the power of detail.', img: story3, file: 'story-3.jpg' },
  { title: 'Crafted for the Milestone',            desc: 'A diamond-set chain commissioned to mark a decade of entrepreneurial success — a monument to ambition realised.',        img: story4, file: 'story-4.jpg' },
]

export default function Stories() {
  return (
    <section className="section-pad bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-gold/7 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <FadeUp className="text-center mb-16">
          <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-4">Stories</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal">
            Moments Made <em className="text-gold not-italic">Eternal</em>
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((story, i) => (
            <FadeUp key={story.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(184,150,62,0.12)' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card overflow-hidden flex flex-col"
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[3/4] overflow-hidden"
                >
                  {story.img ? (
                    <img src={story.img} alt={story.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-[10px] tracking-widest uppercase">
                      {story.file}
                    </div>
                  )}
                </motion.div>
                {/* Text */}
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-serif text-lg text-charcoal font-light leading-snug">{story.title}</h3>
                  <p className="font-sans text-charcoal/45 text-xs leading-relaxed font-light">{story.desc}</p>
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
