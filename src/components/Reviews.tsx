import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Karen W.',
    location: 'Edina, MN',
    rating: 5,
    text: 'Scott and his team are incredible. They remodeled our guest bathroom in just three days — new tile, vanity, fixtures — everything. Quality work, fair price, and they cleaned up after themselves. 15 Super Service Awards are well deserved!',
  },
  {
    name: 'Tom R.',
    location: 'Plymouth, MN',
    rating: 5,
    text: 'We have been using Nicely Dunn for years. From hanging shelves to painting our entire main floor, Scott always delivers. Reliable, professional, and reasonably priced. The best handyman service in the Twin Cities.',
  },
  {
    name: 'Lisa M.',
    location: 'Minnetonka, MN',
    rating: 5,
    text: 'Called Scott about a leaky faucet and a broken storm door. He came out the next morning, diagnosed both issues quickly, and had everything fixed before lunch. No markup surprises — exactly what he quoted.',
  },
  {
    name: 'James P.',
    location: 'Bloomington, MN',
    rating: 5,
    text: 'After a frustrating experience with another company, a neighbor recommended Nicely Dunn. What a difference. Scott showed up on time, communicated clearly, and the deck staining job looks phenomenal. Highly recommend.',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-gold-400 fill-gold-400" />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-forest-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            Why Minneapolis Trusts Us
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-2">
            <div className="flex items-center gap-2">
              <Stars count={5} />
              <span className="text-slate-600 font-medium">4.9 on Angi</span>
            </div>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <div className="flex items-center gap-2">
              <Stars count={5} />
              <span className="text-slate-600 font-medium">5.0 on HomeAdvisor</span>
            </div>
          </div>
          <p className="text-slate-500">
            15x Angi Super Service Award Winner
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-gold-100" />
              <Stars count={review.rating} />
              <p className="text-slate-600 mt-4 mb-6 leading-relaxed relative">
                {review.text}
              </p>
              <div>
                <p className="font-bold text-slate-900">{review.name}</p>
                <p className="text-slate-400 text-sm">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
