import { motion } from 'framer-motion';
import { TrendingUp, Target, Award, ArrowRight } from 'lucide-react';
import { caseStudies } from '../data/portfolio';

interface CaseStudiesProps {
  isDark: boolean;
  onContactClick: () => void;
}

const CaseStudies = ({ isDark, onContactClick }: CaseStudiesProps) => {
  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-blue-600 to-purple-600 opacity-90" />

        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 70% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 30% 50%, rgba(255,255,255,0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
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
              <span className="text-white font-semibold">Success Stories</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Real Results, Real Growth
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover how we've helped businesses transform their digital presence and achieve measurable success
            </p>
          </motion.div>
        </div>
      </div>

      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`rounded-3xl overflow-hidden shadow-2xl ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                } border-2 ${isDark ? 'border-gray-700' : 'border-gray-100'}`}
              >
                <div className={`grid grid-cols-1 ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'} gap-0`}>
                  <motion.div
                    className={`relative h-96 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <span className="inline-block px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full mb-3">
                        {study.category}
                      </span>
                    </div>
                  </motion.div>

                  <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <motion.h2
                      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className={`text-3xl md:text-4xl font-bold mb-6 ${
                        isDark ? 'text-white' : 'text-gray-900'
                      }`}
                    >
                      {study.title}
                    </motion.h2>

                    <div className="space-y-6 mb-8">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="flex items-start space-x-3 mb-2">
                          <div className="p-2 bg-red-500/10 rounded-lg">
                            <Target className="text-red-500" size={20} />
                          </div>
                          <div>
                            <h3 className={`font-bold text-lg mb-1 ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>
                              The Challenge
                            </h3>
                            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                              {study.problem}
                            </p>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="flex items-start space-x-3 mb-2">
                          <div className="p-2 bg-blue-500/10 rounded-lg">
                            <TrendingUp className="text-blue-500" size={20} />
                          </div>
                          <div>
                            <h3 className={`font-bold text-lg mb-1 ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>
                              Our Strategy
                            </h3>
                            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                              {study.strategy}
                            </p>
                          </div>
                        </div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-green-500/10 rounded-lg">
                            <Award className="text-green-500" size={20} />
                          </div>
                          <div>
                            <h3 className={`font-bold text-lg mb-1 ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}>
                              The Results
                            </h3>
                            <p className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                              {study.result}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 }}
                      className={`grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-xl ${
                        isDark ? 'bg-gray-900/50' : 'bg-blue-50'
                      } border ${isDark ? 'border-gray-700' : 'border-blue-100'}`}
                    >
                      {study.metrics.map((metric, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0.8, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="text-center"
                        >
                          <p className="text-2xl md:text-3xl font-bold text-blue-500 mb-1">
                            {metric.split(' ')[0]}
                          </p>
                          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {metric.split(' ').slice(1).join(' ')}
                          </p>
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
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
              Ready to Write Your Success Story?
            </h2>
            <p className={`text-xl mb-8 max-w-3xl mx-auto ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Join our growing list of satisfied clients who've transformed their business with our digital solutions
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.button
                onClick={onContactClick}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-blue-500 text-white rounded-full font-bold text-xl shadow-xl hover:bg-blue-600 transition-all inline-flex items-center space-x-2"
              >
                <span>Start Your Project</span>
                <ArrowRight size={24} />
              </motion.button>

              <motion.a
                href="https://wa.me/917742074108"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-10 py-5 rounded-full font-bold text-xl border-2 transition-all inline-flex items-center space-x-2 ${
                  isDark
                    ? 'border-gray-600 text-white hover:bg-gray-800'
                    : 'border-gray-300 text-gray-900 hover:bg-gray-100'
                }`}
              >
                <span>Chat on WhatsApp</span>
              </motion.a>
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
            <h2 className={`text-3xl md:text-4xl font-bold mb-8 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              What Makes Our Approach Different?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  title: 'Data-Driven Decisions',
                  description: 'Every strategy is backed by data and analytics, not guesswork',
                },
                {
                  title: 'Custom Solutions',
                  description: 'No cookie-cutter templates — every project is tailored to your unique needs',
                },
                {
                  title: 'Transparent Reporting',
                  description: 'Regular updates and clear metrics so you always know your ROI',
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`p-8 rounded-2xl ${
                    isDark ? 'bg-gray-800' : 'bg-gray-50'
                  } shadow-lg`}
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

export default CaseStudies;
