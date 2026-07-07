import FadeUp from './FadeUp'
import logo from '../assets/images/diavo-logo.png'

export default function Footer() {
  return (
    <footer className="bg-parchment border-t border-gold/15 py-20 px-8 md:px-16 relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-gold/8 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeUp>
          <div className="inline-block border border-gold/35 px-8 py-3 rounded mb-8">
            <img src={logo} alt="DIAVO Logo" />
          </div>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="font-serif text-charcoal/45 text-lg font-light italic mb-10 tracking-wide">
            "Crafted for the man who knows his worth."
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <a href="#consultation" className="btn-gold inline-block mb-12">
            Book Consultation
          </a>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mb-8" />
          <div className="flex flex-wrap justify-center items-center gap-6 text-charcoal/35 font-sans text-[10px] tracking-widest uppercase">
            <span>© {new Date().getFullYear()} DIAVO Jewels. All rights reserved.</span>
            <span className="w-px h-3 bg-gold/25" />
            <a href="#" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
            <span className="w-px h-3 bg-gold/25" />
            <a href="#" className="hover:text-gold transition-colors duration-300">Terms & Conditions</a>
          </div>
        </FadeUp>
      </div>
    </footer>
  )
}
