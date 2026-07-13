import { motion } from 'framer-motion'
import { FiCheck, FiX } from 'react-icons/fi'

/**
 * Pricing card component.
 * @param {object} plan - Pricing plan data
 * @param {number} index - Animation delay
 */
export default function PricingCard({ plan, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative bg-white rounded-2xl p-8 shadow-sm border-2 h-full flex flex-col ${
        plan.popular
          ? 'border-primary-500 shadow-lg shadow-primary-500/10'
          : 'border-gray-100'
      }`}
    >
      {/* Popular badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-primary-500 text-white text-sm font-medium px-6 py-1.5 rounded-full">
            Most Popular
          </span>
        </div>
      )}

      {/* Plan name */}
      <h3 className="text-xl font-heading font-semibold text-dark-700 mb-2">
        {plan.name}
      </h3>
      <p className="text-dark-300 text-sm mb-6">{plan.description}</p>

      {/* Price */}
      <div className="mb-8">
        <span className="text-sm text-dark-400">Starting from</span>
        <div className="flex items-baseline gap-1">
          <span className="text-sm text-dark-400">$</span>
          <span className="text-5xl font-heading font-bold text-dark-700">{plan.price}</span>
        </div>
        <span className="text-dark-300 text-sm">{plan.period}</span>
      </div>

      {/* Included features */}
      <ul className="space-y-3 mb-8 flex-grow">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <FiCheck className="text-primary-500 mt-0.5 flex-shrink-0" size={18} />
            <span className="text-dark-400 text-sm">{feature}</span>
          </li>
        ))}
        {plan.excluded.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <FiX className="text-dark-200 mt-0.5 flex-shrink-0" size={18} />
            <span className="text-dark-200 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <a
        href="/contact"
        className={plan.popular ? 'btn-primary w-full text-center' : 'btn-outline w-full text-center'}
      >
        Get Started
      </a>
    </motion.div>
  )
}
