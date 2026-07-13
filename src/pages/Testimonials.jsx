import { motion } from 'framer-motion'

import SectionTitle from '../components/SectionTitle'
import TestimonialCard from '../components/TestimonialCard'
import { testimonials } from '../data/testimonials'

export default function TestimonialsPage() {
  return (
    <main>
      {/* Banner */}
      <section className="relative py-32 md:py-40 bg-dark-700">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&h=1080&fit=crop"
            alt="Testimonials background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4"
          >
            Testimonials
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300"
          >
            Home / Testimonials
          </motion.p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Reviews"
            title="What Our Clients Say"
            description="Real feedback from clients who have experienced the Luxe Interiors difference."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
