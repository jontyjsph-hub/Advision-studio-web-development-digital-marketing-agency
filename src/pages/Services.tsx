import { motion, AnimatePresence } from 'framer-motion';
import { Code, Search, TrendingUp, Palette, Share2, ChevronDown, CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '../data/portfolio';
import { useState } from 'react';

interface ServicesProps {
  isDark: boolean;
  onContactClick: () => void;
}

const Services = ({ isDark, onContactClick }: ServicesProps) => {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const iconMap: Record<string, any> = {
    Code,
    Search,
    TrendingUp,
    Palette,
    Share2,
  };

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 opacity-90" />

        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
              'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
              'linear-gradient(225deg, rgba(255,255,255,0.05) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6"
            >
              <span className="text-white font-semibold">Our Services</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Comprehensive Digital Solutions
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              From stunning websites to data-driven marketing campaigns, we offer everything you need to succeed online
            </p>
          </motion.div>
        </div>
      </div>

      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Code;
              const isExpanded = expandedService === service.id;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`p-8 rounded-2xl backdrop-blur-xl shadow-2xl border cursor-pointer transition-all ${
                    isDark
                      ? isExpanded
                        ? 'bg-gradient-to-br from-blue-900/50 to-blue-800/50 border-blue-500'
                        : 'bg-gray-800/50 border-gray-700 hover:border-blue-500'
                      : isExpanded
                      ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-500'
                      : 'bg-white/50 border-gray-200 hover:border-blue-500'
                  }`}
                  onClick={() => setExpandedService(isExpanded ? null : service.id)}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                        <Icon size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className={`text-2xl font-bold mb-2 ${
                          isDark ? 'text-white' : 'text-gray-900'
                        }`}>
                          {service.title}
                        </h3>
                        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          {service.description}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className={isDark ? 'text-gray-400' : 'text-gray-600'} size={24} />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className={`pt-6 border-t ${
                          isDark ? 'border-gray-700' : 'border-gray-200'
                        }`}>
                          <h4 className={`text-lg font-semibold mb-4 ${
                            isDark ? 'text-white' : 'text-gray-900'
                          }`}>
                            What's Included:
                          </h4>
                          <ul className="space-y-3 mb-6">
                            {service.details.map((detail, i) => (
                              <motion.li
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`flex items-start space-x-3 ${
                                  isDark ? 'text-gray-300' : 'text-gray-700'
                                }`}
                              >
                                <CheckCircle size={20} className="text-blue-500 flex-shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </motion.li>
                            ))}
                          </ul>
                          <motion.button
                            onClick={(e) => {
                              e.stopPropagation();
                              onContactClick();
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                          >
                            <span>Book Free Consultation</span>
                            <ArrowRight size={18} />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`py-16 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`rounded-2xl p-8 md:p-12 text-center relative overflow-hidden ${
              isDark ? 'bg-gradient-to-r from-blue-900 to-blue-800' : 'bg-gradient-to-r from-blue-500 to-blue-600'
            }`}
          >
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 50%, white 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 50%, white 0%, transparent 50%)',
                ],
              }}
              transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
            />

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-4"
              >
                <span className="text-white font-semibold">⏳ Limited Availability</span>
              </motion.div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Only 2 Spots Open for November Projects
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Don't miss your chance to transform your online presence. Book your free consultation today!
              </p>
              <motion.button
                onClick={onContactClick}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-xl shadow-2xl hover:bg-blue-50 transition-all inline-flex items-center space-x-2"
              >
                <span>Get Started Now</span>
                <ArrowRight size={24} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Why Choose Advision Studio?
            </h2>
            <p className={`text-xl mb-12 max-w-3xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              We don't just build websites and run ads — we create digital experiences that drive measurable business growth
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  title: 'Results-Driven',
                  description: 'Every project is focused on delivering measurable ROI and business growth',
                },
                {
                  title: 'End-to-End Service',
                  description: 'From design to development to marketing — we handle everything for you',
                },
                {
                  title: 'Proven Track Record',
                  description: '50+ successful projects and countless satisfied clients',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className={`p-8 rounded-2xl ${
                    isDark ? 'bg-gray-800' : 'bg-gray-50'
                  }`}
                >
                  <h3 className={`text-2xl font-bold mb-4 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.title}
                  </h3>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
