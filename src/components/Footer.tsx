import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Instagram, MessageCircle } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

const Footer = ({ isDark }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${isDark ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} py-12`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-3 mb-4"
            >
              <img
                src="/ChatGPT Image Nov 3, 2025, 06_40_09 PM.png"
                alt="Advision Studio"
                className="h-12 w-auto"
              />
              <span className="text-2xl font-bold">Advision Studio</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}
            >
              Crafting Digital Experiences That Drive Results. We build websites that convert clicks into clients.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <a
                href="mailto:contact@advisionstudio.com"
                className={`flex items-center space-x-2 ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                } transition-colors`}
              >
                <Mail size={18} />
                <span>contact@advisionstudio.com</span>
              </a>
              <a
                href="tel:+917742074108"
                className={`flex items-center space-x-2 ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                } transition-colors`}
              >
                <Phone size={18} />
                <span>+91 77420 74108</span>
              </a>
              <div className={`flex items-center space-x-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <MapPin size={18} />
                <span>Shyamal Cross Road, Ahmedabad</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <motion.a
                href="https://www.linkedin.com/in/abhishek-joseph"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                href="https://www.instagram.com/advisionstudio"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="https://wa.me/917742074108"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className={`mt-8 pt-8 border-t ${
            isDark ? 'border-gray-800' : 'border-gray-200'
          } text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
        >
          <p>&copy; {currentYear} Advision Studio. All rights reserved. Crafted by Abhishek Joseph</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
