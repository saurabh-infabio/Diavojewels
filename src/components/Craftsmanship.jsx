import FadeUp from './FadeUp'

// ✅ Import your image here:
import craftImg from '../assets/images/crafting-jewelry.png'
// const craftImg = craftImg

export default function Craftsmanship() {
  return (
    <section className="section-pad bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute left-0 top-1/2 w-[500px] h-[500px] rounded-full bg-gold/8 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left */}
        <div>
          <FadeUp>
            <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-5">The Craft</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal leading-tight mb-8">
              Forged in Tradition, <em className="text-gold not-italic">Perfected by Hand</em>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-sans text-charcoal/55 text-sm leading-loose font-light mb-6">
              Each DIAVO piece begins as a vision and is realised through hundreds of hours of meticulous handwork.
              Our artisans — trained in the finest goldsmithing traditions — bring an uncompromising eye to every detail.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="font-sans text-charcoal/40 text-sm leading-loose font-light mb-10">
              From the initial sketch to the final polish, every stage of creation is performed in-house,
              ensuring absolute quality control and a level of finish that simply cannot be mass-produced.
            </p>
          </FadeUp>
          <FadeUp delay={0.4}>
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-gold/15">
              {[
                ['Hand-Set Stones', 'Every diamond placed by master setters'],
                ['Hallmarked Purity', 'BIS certified gold in every piece'],
              ].map(([title, sub]) => (
                <div key={title}>
                  <p className="font-serif text-charcoal text-base font-light mb-1">{title}</p>
                  <p className="font-sans text-charcoal/40 text-[11px] leading-relaxed">{sub}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Right – Image */}
        <FadeUp delay={0.2}>
          <div className="rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(184,150,62,0.12),0_4px_16px_rgba(0,0,0,0.06)]">
            {craftImg ? (
              <img src={craftImg} alt="Craftsmanship" className="w-full aspect-[4/5] object-cover" />
            ) : (
              <div className="w-full aspect-[4/5] bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-xs tracking-widest uppercase">
                craftsmanship.jpg
              </div>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
