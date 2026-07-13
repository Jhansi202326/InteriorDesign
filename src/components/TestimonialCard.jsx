import { motion } from 'framer-motion'
import { FaStar } from 'react-icons/fa'
import LazyImage from './LazyImage'

/**
 * Testimonial card component.
 * @param {object} testimonial - Testimonial data
 * @param {number} index - Animation delay
 */
export default function TestimonialCard({ testimonial, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full flex flex-col"
    >
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FaStar key={i} size={16} className="text-yellow-400" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-dark-400 leading-relaxed mb-6 flex-grow italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
        <LazyImage
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full flex-shrink-0"
        />
        <div>
          <h4 className="font-semibold text-dark-700">{testimonial.name}</h4>
          <p className="text-sm text-dark-300">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}
