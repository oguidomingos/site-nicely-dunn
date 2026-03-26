import { Phone, Mail, Clock } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-forest-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(212,165,32,0.06)_0%,_transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">
            Get Started
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-6">
            Ready to Get It Nicely Dunn?
          </h2>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            Whether it&apos;s a small repair or a bigger project, Scott and his
            team are ready to help. Call today for a free, no-obligation estimate.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <a
              href="tel:+16127416407"
              className="inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-600 text-forest-950 font-bold px-10 py-4 rounded-xl transition-colors text-lg shadow-lg shadow-gold-500/20"
            >
              <Phone className="w-5 h-5" />
              (612) 741-6407
            </a>
            <a
              href="mailto:info@nicelydunn.com"
              className="inline-flex items-center justify-center gap-3 border-2 border-slate-600 hover:border-gold-400 text-white hover:text-gold-400 font-semibold px-10 py-4 rounded-xl transition-colors text-lg"
            >
              <Mail className="w-5 h-5" />
              Email Us
            </a>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 pt-10 border-t border-forest-800">
            <div className="text-center">
              <Phone className="w-6 h-6 text-gold-400 mx-auto mb-2" />
              <p className="text-white font-semibold">Call or Text</p>
              <p className="text-slate-400 text-sm">(612) 741-6407</p>
            </div>
            <div className="text-center">
              <Clock className="w-6 h-6 text-gold-400 mx-auto mb-2" />
              <p className="text-white font-semibold">Hours</p>
              <p className="text-slate-400 text-sm">Mon-Sat: 7am - 6pm</p>
            </div>
            <div className="text-center">
              <Mail className="w-6 h-6 text-gold-400 mx-auto mb-2" />
              <p className="text-white font-semibold">Email</p>
              <p className="text-slate-400 text-sm">info@nicelydunn.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
