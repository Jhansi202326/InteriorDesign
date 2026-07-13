import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowUpRight } from 'react-icons/fi'
import LazyImage from './LazyImage'

/**
 * Project card component for the portfolio grid.
 * @param {object} project - Project data
 * @param {number} index - Animation delay
 */
export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 card-hover"
    >
      {/* Image */}
      <Link to={`/project/${project.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <LazyImage
          src={project.image}
          alt={project.title}
          className="w-full h-full group-hover:scale-110 transition-transform duration-700"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-700/80 via-dark-700/20 to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="flex items-center gap-2 text-white">
            <span className="text-sm font-medium">View Project</span>
            <FiArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-6">
        <span className="text-xs font-medium tracking-wider uppercase text-primary-500 mb-2 block">
          {project.category}
        </span>
        <h3 className="text-lg font-heading font-semibold text-dark-700 mb-2">
          <Link to={`/project/${project.id}`} className="hover:text-primary-500 transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="text-dark-300 text-sm leading-relaxed line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 bg-cream-100 text-dark-400 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
