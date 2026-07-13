import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiHome } from 'react-icons/fi'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-cream-50 px-4">
      <div className="text-center">
        {/* Large 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[10rem] md:text-[14rem] font-heading font-bold text-primary-100 leading-none select-none">
            404
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-3xl md:text-4xl font-heading font-semibold text-dark-700 -mt-8 mb-4">
            Page Not Found
          </h1>
          <p className="text-dark-300 mb-8 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn-primary">
              <FiHome className="mr-2" size={18} /> Go Home
            </Link>
            <button onClick={() => window.history.back()} className="btn-outline">
              <FiArrowLeft className="mr-2" size={18} /> Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
