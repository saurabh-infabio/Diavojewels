import { motion } from 'framer-motion'
import FadeUp from './FadeUp'
import heroImg from '../assets/images/heroImage.png'


export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-warmwhite">
      {/* Warm layered background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-[#F5EFE4] to-[#EDE5D8]" />
      <div className="absolute inset-0 bg-luxury-radial" />

      {/* Subtle linen texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B8963E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm radial glows */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-gold/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-gold/8 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 md:px-16 pt-32 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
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
              <br />
              Modern Gentleman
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
              <a href="#consultation" className="btn-gold-filled">
                Book Private Consultation
              </a>
              <a href="#collection" className="btn-gold">
                Explore Collection
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.55}>
            <div className="flex items-center gap-8 mt-14 pt-10 border-t border-gold/15">
              {[['500+', 'Bespoke Pieces'], ['15+', 'Years of Craft'], ['100%', 'Certified Diamonds']].map(
                ([num, label]) => (
                  <div key={label}>
                    <p className="font-serif text-2xl text-gold font-light">{num}</p>
                    <p className="font-sans text-charcoal/40 text-[10px] tracking-widest uppercase mt-1">
                      {label}
                    </p>
                  </div>
                )
              )}
            </div>
          </FadeUp>
        </div>

        {/* Right – Hero Image */}
        <FadeUp delay={0.3} className="w-full">
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(184,150,62,0.15),0_8px_32px_rgba(0,0,0,0.08)]"
          >
            {heroImg ? (
              <img src={heroImg} alt="Hero" className="w-full aspect-[3/4] object-cover" />
            ) : (
              <div className="w-full aspect-video bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-xs tracking-widest uppercase">
                
              </div>
            )}
          </motion.div>
        </FadeUp>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
    </section>
  )
}
