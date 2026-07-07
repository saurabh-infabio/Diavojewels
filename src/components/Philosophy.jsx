import FadeUp from './FadeUp'
import philosophyImg from '../assets/images/philosofi.png'

export default function Philosophy() {
  return (
    <section className="section-pad bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      <div className="absolute right-0 top-1/2 w-[500px] h-[500px] rounded-full bg-gold/8 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left */}
        <div>
          <FadeUp>
            <p className="font-sans text-gold text-xs tracking-[0.4em] uppercase mb-5">Our Philosophy</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal leading-tight mb-8">
              Where Tradition Meets <em className="text-gold not-italic">Modern Mastery</em>
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-sans text-charcoal/55 text-sm leading-loose font-light mb-6">
              At DIAVO, we believe jewellery is not merely an accessory — it is an extension of identity.
              Every ring, bracelet, and chain we craft carries the weight of intention and the lightness of artistry.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="font-sans text-charcoal/40 text-sm leading-loose font-light mb-10">
              Our master craftsmen blend centuries-old goldsmithing techniques with contemporary design sensibility,
              creating pieces that are as enduring as the men who wear them.
            </p>
          </FadeUp>
          <FadeUp delay={0.4}>
            <div className="w-12 h-px bg-gold/50" />
          </FadeUp>
        </div>

        {/* Right – Image */}
        <FadeUp delay={0.2}>
          <div className="rounded-2xl overflow-hidden ]">
            {philosophyImg ? (
              <img src={philosophyImg} alt="Brand Philosophy" className="w-full aspect-[4/4] object-cover" />
            ) : (
              <div className="w-full aspect-[4/5] bg-[#EDE5D8] flex items-center justify-center text-gold/50 text-xs tracking-widest uppercase">
                philosophy.jpg
              </div>
            )}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
