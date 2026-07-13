import { motion } from 'framer-motion'

import SectionTitle from '../components/SectionTitle'
import PricingCard from '../components/PricingCard'
import { pricingPlans } from '../data/pricing'

export default function Pricing() {
  return (
    <main>
      {/* Banner */}
      <section className="relative py-32 md:py-40 bg-dark-700">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&h=1080&fit=crop"
            alt="Pricing background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4"
          >
            Pricing Plans
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300"
          >
            Home / Pricing
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Pricing"
            title="Transparent Pricing Plans"
            description="Choose the plan that best fits your needs. All plans include our commitment to exceptional design quality."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <PricingCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom mx-auto max-w-3xl">
          <SectionTitle
            subtitle="FAQ"
            title="Frequently Asked Questions"
          />
          <div className="space-y-6">
            {[
              { q: 'How long does a typical interior design project take?', a: 'Project timelines vary based on scope. A single room may take 4-8 weeks, while a full home design can take 3-6 months. We provide a detailed timeline during your consultation.' },
              { q: 'Do you work with clients outside your city?', a: 'Yes! We work with clients nationwide and can manage projects remotely with our network of trusted local contractors and suppliers.' },
              { q: 'What is your design process?', a: 'We follow a structured process: consultation, concept development, design development, implementation, and final reveal. Each phase involves your input to ensure the result matches your vision.' },
              { q: 'Can I customize a pricing plan?', a: 'Absolutely. Our pricing serves as a starting point. We tailor our services to match your specific needs and budget during the initial consultation.' },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm"
              >
                <h3 className="font-heading font-semibold text-dark-700 mb-3">{faq.q}</h3>
                <p className="text-dark-300 text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
