import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiMapPin, FiCalendar, FiMaximize2, FiDollarSign, FiClock } from 'react-icons/fi'

import LazyImage from '../components/LazyImage'
import { projects } from '../data/projects'

export default function ProjectDetails() {
  const { id } = useParams()
  const [activeImage, setActiveImage] = useState(0)

  /* Find project by ID */
  const project = projects.find((p) => p.id === parseInt(id))

  /* Not found state */
  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-heading font-bold text-dark-700 mb-4">Project Not Found</h1>
          <p className="text-dark-300 mb-8">The project you're looking for doesn't exist.</p>
          <Link to="/portfolio" className="btn-primary">
            <FiArrowLeft className="mr-2" size={18} /> Back to Portfolio
          </Link>
        </div>
      </main>
    )
  }

  const details = [
    { icon: FiMapPin, label: 'Location', value: project.location },
    { icon: FiCalendar, label: 'Year', value: project.year },
    { icon: FiMaximize2, label: 'Area', value: project.area },
    { icon: FiDollarSign, label: 'Budget', value: project.budget },
    { icon: FiClock, label: 'Duration', value: project.duration },
  ]

  return (
    <main>
      {/* Hero Image */}
      <section className="relative h-[50vh] md:h-[70vh]">
        <LazyImage
          src={project.gallery[activeImage]}
          alt={project.title}
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-700/80 to-transparent" />

        {/* Back button */}
        <Link
          to="/portfolio"
          className="absolute top-24 left-4 sm:left-8 bg-white/20 backdrop-blur-md text-white
                     px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white/30 transition-colors"
        >
          <FiArrowLeft size={18} /> Back
        </Link>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container-custom mx-auto">
            <span className="text-primary-300 text-sm font-medium tracking-wider uppercase">
              {project.category}
            </span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-heading font-bold text-white mt-2"
            >
              {project.title}
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Gallery Thumbnails */}
      <section className="bg-dark-700 py-4">
        <div className="container-custom mx-auto px-4">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {project.gallery.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                  activeImage === i ? 'border-primary-500' : 'border-transparent'
                }`}
              >
                <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Project Info */}
      <section className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-heading font-semibold text-dark-700 mb-6">
                  Project Overview
                </h2>
                <p className="text-dark-300 leading-relaxed mb-6">{project.fullDescription}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-8">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-4 py-2 bg-cream-100 text-dark-400 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar Details */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-cream-50 rounded-2xl p-8"
              >
                <h3 className="text-xl font-heading font-semibold text-dark-700 mb-6">Project Details</h3>
                <ul className="space-y-4">
                  {details.map((d) => (
                    <li key={d.label} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                        <d.icon size={18} className="text-primary-500" />
                      </div>
                      <div>
                        <p className="text-xs text-dark-300 uppercase tracking-wider">{d.label}</p>
                        <p className="font-medium text-dark-700">{d.value}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-dark-700 mb-2">Client</h4>
                  <p className="text-dark-300">{project.client}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
