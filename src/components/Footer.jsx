import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaPinterestP, FaTwitter } from 'react-icons/fa'
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from 'react-icons/fi'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark-700 text-white">
      {/* Main Footer */}
      <div className="section-padding">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-heading font-bold text-xl">L</span>
                </div>
                <span className="font-heading text-xl font-semibold text-white">Luxe Interiors</span>
              </Link>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Creating exceptional interior spaces that inspire and elevate everyday living since 2009.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Instagram">
                  <FaInstagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Facebook">
                  <FaFacebookF size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Pinterest">
                  <FaPinterestP size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors" aria-label="Twitter">
                  <FaTwitter size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-heading text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {['About', 'Services', 'Portfolio', 'Pricing', 'Testimonials', 'Contact'].map((item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase()}`}
                      className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-1 group"
                    >
                      {item}
                      <FiArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-heading text-lg font-semibold mb-6">Services</h3>
              <ul className="space-y-3">
                {['Interior Design', 'Space Planning', 'Renovation', 'Custom Furniture', 'Lighting Design', 'Project Management'].map((item) => (
                  <li key={item}>
                    <Link to="/services" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center gap-1 group">
                      {item}
                      <FiArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-heading text-lg font-semibold mb-6">Get in Touch</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FiMapPin className="text-primary-400 mt-1 flex-shrink-0" size={18} />
                  <span className="text-gray-400">123 Design Avenue, Suite 500<br />Los Angeles, CA 90001</span>
                </li>
                <li className="flex items-center gap-3">
                  <FiPhone className="text-primary-400 flex-shrink-0" size={18} />
                  <a href="tel:+1234567890" className="text-gray-400 hover:text-primary-400 transition-colors">+1 (234) 567-890</a>
                </li>
                <li className="flex items-center gap-3">
                  <FiMail className="text-primary-400 flex-shrink-0" size={18} />
                  <a href="mailto:hello@luxeinteriors.com" className="text-gray-400 hover:text-primary-400 transition-colors">hello@luxeinteriors.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} Luxe Interiors. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
