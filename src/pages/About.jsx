import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import * as Icons from 'react-icons/lia'

import SectionTitle from '../components/SectionTitle'
import LazyImage from '../components/LazyImage'
import { team, whyChooseUs } from '../data/info'

/* Page banner component */
function PageBanner({ title, breadcrumb }) {
  return (
    <section className="relative py-32 md:py-40 bg-dark-700">
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop"
          alt="About background"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-300"
        >
          {breadcrumb}
        </motion.p>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <main>
      <PageBanner title="About Us" breadcrumb="Home / About" />

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <LazyImage
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=600&fit=crop"
                alt="Our design studio"
                className="rounded-2xl aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-6 rounded-2xl hidden md:block">
                <span className="text-3xl font-heading font-bold block">15+</span>
                <span className="text-sm">Years of Excellence</span>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary-500 text-sm font-medium tracking-widest uppercase">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-heading font-semibold text-dark-700 mt-3 mb-6">
                Creating Exceptional Spaces Since 2009
              </h2>
              <p className="text-dark-300 leading-relaxed mb-4">
                Luxe Interiors was founded with a simple mission: to create interior spaces that elevate
                everyday living. What started as a small design studio has grown into one of the most
                sought-after interior design firms, serving clients across the country.
              </p>
              <p className="text-dark-300 leading-relaxed mb-6">
                Our team of talented designers brings together diverse perspectives and expertise, united
                by a shared passion for beautiful, functional design. We believe that every space tells
                a story, and our job is to help you tell yours.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-cream-50 p-4 rounded-xl text-center">
                  <span className="text-2xl font-heading font-bold text-primary-500">500+</span>
                  <p className="text-sm text-dark-400 mt-1">Projects Completed</p>
                </div>
                <div className="bg-cream-50 p-4 rounded-xl text-center">
                  <span className="text-2xl font-heading font-bold text-primary-500">98%</span>
                  <p className="text-sm text-dark-400 mt-1">Client Satisfaction</p>
                </div>
              </div>
              <Link to="/contact" className="btn-primary">
                Work With Us <FiArrowRight className="ml-2" size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Why Us"
            title="What Sets Us Apart"
            description="Our commitment to excellence is reflected in every project we undertake."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {whyChooseUs.map((item, i) => {
              const IconComp = Icons[item.icon] || Icons.LiaCheckCircleSolid
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm text-center card-hover"
                >
                  <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <IconComp size={30} className="text-primary-500" />
                  </div>
                  <h3 className="text-lg font-heading font-semibold text-dark-700 mb-3">{item.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Our Team"
            title="Meet the Designers"
            description="Talented individuals passionate about creating extraordinary spaces."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group text-center"
              >
                <LazyImage
                  src={member.avatar}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-6 overflow-hidden border-4 border-cream-200 group-hover:border-primary-400 transition-colors"
                />
                <h3 className="text-xl font-heading font-semibold text-dark-700 mb-1">{member.name}</h3>
                <p className="text-primary-500 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-dark-300 text-sm leading-relaxed max-w-xs mx-auto">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
