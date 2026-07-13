import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import { FiArrowRight } from 'react-icons/fi'
import * as Icons from 'react-icons/lia'

import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import TestimonialCard from '../components/TestimonialCard'
import LazyImage from '../components/LazyImage'

import { services } from '../data/services'
import { projects } from '../data/projects'
import { testimonials } from '../data/testimonials'
import { stats, whyChooseUs } from '../data/info'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

/* Hero slides data */
const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&h=1080&fit=crop',
    title: 'Crafting Spaces\nThat Inspire',
    subtitle: 'Premium Interior Design Studio',
  },
  {
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&h=1080&fit=crop',
    title: 'Elegant Living\nRedefined',
    subtitle: 'Bespoke Design Solutions',
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=1080&fit=crop',
    title: 'Transform Your\nEnvironment',
    subtitle: 'Award-Winning Design Team',
  },
]

/* Stats Counter component */
function StatItem({ stat }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!started) return
    let startTime = null
    const duration = 2000
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * stat.number))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, stat.number])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setStarted(true)}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
        {count}{stat.suffix}
      </div>
      <p className="text-gray-300 text-sm md:text-base">{stat.label}</p>
    </motion.div>
  )
}

/* ============================================
   HOME PAGE
   ============================================ */
export default function Home() {
  return (
    <main>
      {/* Hero Section with Swiper */}
      <section className="relative h-screen min-h-[600px]">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="h-full"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full">
                {/* Background image */}
                <div className="absolute inset-0">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-dark-700/60" />
                </div>

                {/* Content */}
                <div className="relative h-full flex items-center">
                  <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="max-w-2xl"
                    >
                      <span className="inline-block text-primary-300 text-sm font-medium tracking-widest uppercase mb-4">
                        {slide.subtitle}
                      </span>
                      <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-8 whitespace-pre-line leading-tight">
                        {slide.title}
                      </h1>
                      <div className="flex flex-wrap gap-4">
                        <Link to="/portfolio" className="btn-primary">
                          View Our Work <FiArrowRight className="ml-2" size={18} />
                        </Link>
                        <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-dark-700">
                          Get a Quote
                        </Link>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Featured Services */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="What We Do"
            title="Our Premium Services"
            description="We offer comprehensive interior design solutions tailored to transform your vision into reality."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.slice(0, 3).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/services" className="btn-outline">
              View All Services <FiArrowRight className="ml-2" size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Our Portfolio"
            title="Recent Projects"
            description="Explore our latest work and see how we bring spaces to life with innovative design solutions."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/portfolio" className="btn-primary">
              See All Projects <FiArrowRight className="ml-2" size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-cream-50">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Why Choose Us"
            title="Design Excellence Delivered"
            description="We combine creativity, quality craftsmanship, and dedicated service to create extraordinary spaces."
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
                  className="text-center p-6"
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

      {/* Statistics */}
      <section
        className="section-padding bg-cover bg-center bg-fixed relative"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-dark-700/85" />
        <div className="relative container-custom mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat) => (
              <StatItem key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <SectionTitle
            subtitle="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it. Hear from our satisfied clients about their experience working with us."
          />
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-14"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={t.id} className="h-auto">
                <TestimonialCard testimonial={t} index={i} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-primary-100 text-lg max-w-xl mx-auto mb-8">
              Let's create something extraordinary together. Schedule a free consultation with our design experts today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn-primary bg-white text-primary-500 hover:bg-cream-100">
                Start Your Project <FiArrowRight className="ml-2" size={18} />
              </Link>
              <Link to="/portfolio" className="btn-outline border-white text-white hover:bg-white hover:text-primary-500">
                View Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
