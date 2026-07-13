import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function Services() {
  return (
    <main>
      {/* Banner */}
      <section className="relative py-32 md:py-40 bg-dark-700">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&h=1080&fit=crop"
            alt="Services background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300"
          >
            Home / Services
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="What We Offer"
            title="Comprehensive Design Solutions"
            description="From initial concept to final installation, we provide end-to-end interior design services tailored to your unique vision."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Our Process"
            title="How We Work"
            description="A streamlined process designed to bring your vision to life with precision and care."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'We begin with an in-depth discussion to understand your vision, lifestyle, and requirements.' },
              { step: '02', title: 'Concept Design', desc: 'Our team creates mood boards, sketches, and 3D visualizations to bring ideas to life.' },
              { step: '03', title: 'Development', desc: 'Detailed plans, material selection, and contractor coordination to execute the design.' },
              { step: '04', title: 'Reveal', desc: 'The final reveal of your transformed space, exceeding expectations at every detail.' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                <span className="text-6xl font-heading font-bold text-primary-100">{item.step}</span>
                <h3 className="text-xl font-heading font-semibold text-dark-700 mt-2 mb-3">{item.title}</h3>
                <p className="text-dark-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-primary-100 mb-8 max-w-lg mx-auto">
              Let's discuss how we can transform your space into something extraordinary.
            </p>
            <Link to="/contact" className="btn-primary bg-white text-primary-500 hover:bg-cream-100">
              Get in Touch <FiArrowRight className="ml-2" size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
