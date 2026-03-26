import {
  Paintbrush,
  Hammer,
  Droplets,
  DoorOpen,
  Lightbulb,
  Fence,
  Wrench,
  Home,
} from 'lucide-react'

const services = [
  {
    icon: Hammer,
    title: 'General Repairs',
    description:
      'Drywall repair, trim carpentry, shelving, and all-around household fixes done right the first time.',
  },
  {
    icon: Paintbrush,
    title: 'Painting & Finishing',
    description:
      'Interior and exterior painting, staining, and finish work with clean lines and lasting results.',
  },
  {
    icon: Droplets,
    title: 'Plumbing Repairs',
    description:
      'Faucet and fixture installs, toilet repairs, garbage disposals, and minor plumbing work.',
  },
  {
    icon: Lightbulb,
    title: 'Electrical Work',
    description:
      'Light fixtures, ceiling fans, outlet and switch replacement, and smart home device installation.',
  },
  {
    icon: DoorOpen,
    title: 'Doors & Windows',
    description:
      'Door installation, lock replacement, window repair, weatherstripping, and storm door fitting.',
  },
  {
    icon: Fence,
    title: 'Outdoor Projects',
    description:
      'Deck repair, fence work, power washing, gutter maintenance, and seasonal prep.',
  },
  {
    icon: Home,
    title: 'Kitchen & Bath',
    description:
      'Backsplash tile, vanity installs, fixture upgrades, and small-scale remodeling projects.',
  },
  {
    icon: Wrench,
    title: 'Home Maintenance',
    description:
      'Caulking, weather-proofing, smoke detector installs, and preventative maintenance plans.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-forest-600 font-semibold text-sm uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            Award-Winning Handyman Services
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            From quick fixes to full projects — 18 years of experience means
            every job gets done nicely, on time, and on budget.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="w-12 h-12 bg-gold-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold-100 transition-colors">
                <service.icon className="w-6 h-6 text-forest-600" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
