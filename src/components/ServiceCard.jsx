import { motion } from 'framer-motion'
import * as Icons from 'react-icons/lia'

/**
 * Reusable service card component.
 * @param {object} service - Service data object
 * @param {number} index - Animation delay index
 */
export default function ServiceCard({ service, index }) {
  /* Dynamically get the icon component by name */
  const IconComponent = Icons[service.icon] || Icons.LiaHomeSolid

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover"
    >
      {/* Icon */}
      <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6
                      group-hover:bg-primary-500 transition-colors duration-300">
        <IconComponent
          size={28}
          className="text-primary-500 group-hover:text-white transition-colors duration-300"
        />
      </div>

      {/* Title */}
      <h3 className="text-xl font-heading font-semibold text-dark-700 mb-3">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-dark-300 leading-relaxed mb-5">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-2">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-dark-400">
            <div className="w-1.5 h-1.5 bg-primary-400 rounded-full flex-shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
