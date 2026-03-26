import { Phone, Star, Shield, Award, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-forest-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,165,32,0.08)_0%,_transparent_60%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
        <div className="max-w-3xl">
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5">
              <Award className="w-4 h-4 text-gold-400" />
              <span className="text-gold-400 text-sm font-medium">15x Super Service Award</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5">
              <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
              <span className="text-gold-400 text-sm font-medium">A+ BBB Rating</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            18 Years of{' '}
            <span className="text-gold-400">Getting It Done</span>{' '}
            Right
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Scott Dunn and his team have earned the trust of Minneapolis
            homeowners with award-winning craftsmanship, honest pricing, and
            a commitment to doing every job <em>nicely</em>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="tel:+16127416407"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold px-8 py-4 rounded-xl transition-colors text-lg shadow-lg shadow-gold-500/20"
            >
              <Phone className="w-5 h-5" />
              Call Now — Free Estimate
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-slate-600 hover:border-gold-400 text-white hover:text-gold-400 font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
            >
              View Services
            </a>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10">
            <div className="flex items-center gap-2 text-slate-400">
              <Shield className="w-5 h-5 text-gold-400" />
              <span className="text-sm">Licensed &amp; Insured</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Clock className="w-5 h-5 text-gold-400" />
              <span className="text-sm">18+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Star className="w-5 h-5 text-gold-400" />
              <span className="text-sm">5.0 HomeAdvisor</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
