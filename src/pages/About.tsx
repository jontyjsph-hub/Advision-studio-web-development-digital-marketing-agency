import { motion } from 'framer-motion';
import { Code, TrendingUp, Search, Palette, Award, Target } from 'lucide-react';

interface AboutProps {
  isDark: boolean;
  onNavigate: (page: string) => void;
}

const About = ({ isDark, onNavigate }: AboutProps) => {
  const skills = [
    { name: 'Web Development', percentage: 95, color: 'bg-blue-500' },
    { name: 'Google Ads', percentage: 90, color: 'bg-green-500' },
    { name: 'SEO Optimization', percentage: 88, color: 'bg-purple-500' },
    { name: 'Meta Ads', percentage: 85, color: 'bg-pink-500' }
  ];

  const expertise = [
    { icon: Code, title: 'Web Development', description: 'React, Next.js, TypeScript' },
    { icon: TrendingUp, title: 'Performance Marketing', description: 'Google & Meta Ads' },
    { icon: Search, title: 'SEO Expert', description: 'On-page & Technical SEO' },
    { icon: Palette, title: 'Brand Design', description: 'UI/UX & Visual Identity' }
  ];

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20" />
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-2xl opacity-30" />
                <img
                  src="/Cartoon Character Images - Free Download on Freepik.jpeg"
                  alt="Abhishek Joseph"
                  className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl border-4 border-blue-500 object-cover"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block px-4 py-2 bg-blue-500/20 rounded-full mb-6"
              >
                <span className="text-blue-500 font-semibold">About Me</span>
              </motion.div>

              <h1 className={`text-4xl md:text-6xl font-bold mb-6 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                I'm Abhishek Joseph
              </h1>

              <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-6">
                Certified Web Developer & Digital Marketing Expert
              </h2>

              <p className={`text-lg mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                With a passion for creating digital experiences that drive real business results, I founded{' '}
                <span className="font-bold text-blue-500">Advision Studio</span> to help businesses transform
                their online presence.
              </p>

              <p className={`text-lg mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                I specialize in building beautiful, high-converting websites and implementing data-driven digital
                marketing strategies that generate measurable ROI. Every project I take on is an opportunity to
                create something exceptional and help businesses grow.
              </p>

              <div className="flex flex-wrap gap-4">
                <div className={`px-6 py-3 rounded-lg ${
                  isDark ? 'bg-gray-800' : 'bg-gray-100'
                } flex items-center space-x-2`}>
                  <Award className="text-blue-500" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>5+ Years</p>
                  </div>
                </div>
                <div className={`px-6 py-3 rounded-lg ${
                  isDark ? 'bg-gray-800' : 'bg-gray-100'
                } flex items-center space-x-2`}>
                  <Target className="text-blue-500" size={24} />
                  <div>
                    <p className="text-sm text-gray-500">Projects</p>
                    <p className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>50+ Completed</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <section className={`py-20 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Skills & Expertise
            </h2>
            <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Proven expertise across multiple disciplines
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-8 mb-16">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {skill.name}
                  </span>
                  <span className={`font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    {skill.percentage}%
                  </span>
                </div>
                <div className={`h-3 rounded-full overflow-hidden ${
                  isDark ? 'bg-gray-700' : 'bg-gray-200'
                }`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                    className={`h-full ${skill.color} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className={`p-6 rounded-2xl text-center ${
                    isDark ? 'bg-gray-900' : 'bg-white'
                  } shadow-xl`}
                >
                  <div className="mb-4 inline-block p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className={`text-xl font-bold mb-2 ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}>
              Ready to Work Together?
            </h2>
            <p className={`text-xl mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Let's create something amazing that drives real results for your business
            </p>
            <motion.button
              onClick={() => onNavigate('portfolio')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-500 text-white rounded-full font-semibold text-lg hover:bg-blue-600 transition-colors"
            >
              View My Work
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
