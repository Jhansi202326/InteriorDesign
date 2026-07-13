import { motion } from 'framer-motion'

/**
 * Reusable section title component with animation.
 * @param {string} subtitle - Small text above the title
 * @param {string} title - Main heading
 * @param {string} description - Optional description below title
 * @param {boolean} light - Use light text for dark backgrounds
 */
export default function SectionTitle({ subtitle, title, description, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
    >
      {/* Subtitle */}
      <span className={`inline-block text-sm font-medium tracking-widest uppercase mb-3 ${
        light ? 'text-primary-300' : 'text-primary-500'
      }`}>
        {subtitle}
      </span>

      {/* Title */}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading font-semibold mb-4 ${
        light ? 'text-white' : 'text-dark-700'
      }`}>
        {title}
      </h2>

      {/* Decorative line */}
      <div className={`w-16 h-1 mx-auto rounded-full mb-6 ${
        light ? 'bg-primary-400' : 'bg-primary-500'
      }`} />

      {/* Description */}
      {description && (
        <p className={`text-base md:text-lg leading-relaxed ${
          light ? 'text-gray-300' : 'text-dark-300'
        }`}>
          {description}
        </p>
      )}
    </motion.div>
  )
}
