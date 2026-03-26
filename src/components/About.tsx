import { CheckCircle, MapPin, Award, Star, Shield } from 'lucide-react'

const highlights = [
  '18 years of professional handyman experience',
  '15x Angi Super Service Award winner',
  '4.9 rating on Angi — 5.0 on HomeAdvisor',
  'A+ Better Business Bureau rating',
  'Licensed, bonded, and fully insured',
  'Serving the entire Minneapolis-St. Paul metro',
]

const badges = [
  { icon: Award, label: '15x Super Service', sub: 'Angi Award' },
  { icon: Star, label: '5.0 Rating', sub: 'HomeAdvisor' },
  { icon: Shield, label: 'A+ Rated', sub: 'BBB' },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="aspect-[4/3] bg-gradient-to-br from-forest-800 to-forest-950 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-forest-950 font-extrabold text-3xl">SD</span>
                  </div>
                  <p className="text-white font-bold text-xl">Scott Dunn</p>
                  <p className="text-slate-400 text-sm">Owner &amp; Master Craftsman</p>
                  <div className="flex items-center justify-center gap-1 mt-2 text-slate-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    Minneapolis, MN
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              {badges.map((badge) => (
                <div
                  key={badge.label}
                  className="bg-forest-950 rounded-xl p-4 text-center"
                >
                  <badge.icon className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                  <p className="text-white font-bold text-sm">{badge.label}</p>
                  <p className="text-slate-400 text-xs">{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-forest-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-6">
              When It&apos;s Dunn,{' '}
              <span className="text-forest-600">It&apos;s Done Right</span>
            </h2>
            <p className="text-slate-600 text-lg mb-4 leading-relaxed">
              For 18 years, Scott Dunn has been the go-to handyman in the
              Minneapolis-St. Paul metro. What started as a one-man operation
              has grown into one of the most awarded handyman services in
              Minnesota.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              With 15 Angi Super Service Awards, a perfect 5.0 HomeAdvisor
              rating, and an A+ from the Better Business Bureau, Nicely Dunn
              Handyman Services has earned a reputation for excellence that
              speaks for itself.
            </p>

            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-forest-600 mt-0.5 shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
