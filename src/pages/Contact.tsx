import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { useState } from 'react';

interface ContactProps {
  isDark: boolean;
}

const Contact = ({ isDark }: ContactProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className={`min-h-screen pt-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800" />

        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 75% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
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
              <span className="text-white font-semibold">Get In Touch</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Let's Build Something Amazing
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-4">
              Ready to transform your digital presence? Get in touch for a free consultation
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block px-6 py-3 bg-yellow-400 text-gray-900 rounded-full font-bold text-lg"
            >
              ⏳ Only 2 spots left for November projects
            </motion.div>
          </motion.div>
        </div>
      </div>

      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}>
                Send Us a Message
              </h2>
              <p className={`text-lg mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Fill out the form and we'll get back to you within 24 hours
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      className={`peer w-full px-4 py-4 rounded-xl border-2 transition-all outline-none ${
                        isDark
                          ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                          : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                      }`}
                    />
                    <label className={`absolute left-4 transition-all pointer-events-none ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    } peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:bg-gradient-to-b ${
                      isDark ? 'peer-focus:from-gray-900 peer-focus:to-gray-900' : 'peer-focus:from-white peer-focus:to-white'
                    } peer-focus:px-2 peer-focus:text-blue-500 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-gradient-to-b ${
                      isDark ? 'peer-[:not(:placeholder-shown)]:from-gray-900 peer-[:not(:placeholder-shown)]:to-gray-900' : 'peer-[:not(:placeholder-shown)]:from-white peer-[:not(:placeholder-shown)]:to-white'
                    } peer-[:not(:placeholder-shown)]:px-2 top-4`}>
                      Your Name
                    </label>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      className={`peer w-full px-4 py-4 rounded-xl border-2 transition-all outline-none ${
                        isDark
                          ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                          : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                      }`}
                    />
                    <label className={`absolute left-4 transition-all pointer-events-none ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    } peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:bg-gradient-to-b ${
                      isDark ? 'peer-focus:from-gray-900 peer-focus:to-gray-900' : 'peer-focus:from-white peer-focus:to-white'
                    } peer-focus:px-2 peer-focus:text-blue-500 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-gradient-to-b ${
                      isDark ? 'peer-[:not(:placeholder-shown)]:from-gray-900 peer-[:not(:placeholder-shown)]:to-gray-900' : 'peer-[:not(:placeholder-shown)]:from-white peer-[:not(:placeholder-shown)]:to-white'
                    } peer-[:not(:placeholder-shown)]:px-2 top-4`}>
                      Email Address
                    </label>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="relative">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      className={`peer w-full px-4 py-4 rounded-xl border-2 transition-all outline-none ${
                        isDark
                          ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                          : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                      }`}
                    />
                    <label className={`absolute left-4 transition-all pointer-events-none ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    } peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:bg-gradient-to-b ${
                      isDark ? 'peer-focus:from-gray-900 peer-focus:to-gray-900' : 'peer-focus:from-white peer-focus:to-white'
                    } peer-focus:px-2 peer-focus:text-blue-500 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-gradient-to-b ${
                      isDark ? 'peer-[:not(:placeholder-shown)]:from-gray-900 peer-[:not(:placeholder-shown)]:to-gray-900' : 'peer-[:not(:placeholder-shown)]:from-white peer-[:not(:placeholder-shown)]:to-white'
                    } peer-[:not(:placeholder-shown)]:px-2 top-4`}>
                      Phone Number
                    </label>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="relative">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      rows={5}
                      className={`peer w-full px-4 py-4 rounded-xl border-2 transition-all outline-none resize-none ${
                        isDark
                          ? 'bg-gray-800 border-gray-700 text-white focus:border-blue-500'
                          : 'bg-white border-gray-200 text-gray-900 focus:border-blue-500'
                      }`}
                    />
                    <label className={`absolute left-4 transition-all pointer-events-none ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    } peer-focus:-top-2 peer-focus:left-3 peer-focus:text-xs peer-focus:bg-gradient-to-b ${
                      isDark ? 'peer-focus:from-gray-900 peer-focus:to-gray-900' : 'peer-focus:from-white peer-focus:to-white'
                    } peer-focus:px-2 peer-focus:text-blue-500 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-gradient-to-b ${
                      isDark ? 'peer-[:not(:placeholder-shown)]:from-gray-900 peer-[:not(:placeholder-shown)]:to-gray-900' : 'peer-[:not(:placeholder-shown)]:from-white peer-[:not(:placeholder-shown)]:to-white'
                    } peer-[:not(:placeholder-shown)]:px-2 top-4`}>
                      Your Message
                    </label>
                  </div>
                </motion.div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-4 bg-blue-500 text-white rounded-xl font-bold text-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 shadow-xl"
                >
                  <span>Send Message</span>
                  <Send size={20} />
                </motion.button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <h2 className={`text-3xl md:text-4xl font-bold mb-6 ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  Contact Information
                </h2>
                <p className={`text-lg mb-8 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Prefer to reach out directly? Use any of the methods below
                </p>

                <div className="space-y-6">
                  <motion.a
                    href="mailto:contact@advisionstudio.com"
                    whileHover={{ x: 10 }}
                    className={`flex items-center space-x-4 p-6 rounded-xl ${
                      isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-gray-50 hover:bg-gray-100'
                    } transition-all group`}
                  >
                    <div className="p-3 bg-blue-500 rounded-lg group-hover:scale-110 transition-transform">
                      <Mail size={24} className="text-white" />
                    </div>
                    <div>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Email</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        contact@advisionstudio.com
                      </p>
                    </div>
                  </motion.a>

                  <motion.a
                    href="tel:+917742074108"
                    whileHover={{ x: 10 }}
                    className={`flex items-center space-x-4 p-6 rounded-xl ${
                      isDark ? 'bg-gray-800 hover:bg-gray-750' : 'bg-gray-50 hover:bg-gray-100'
                    } transition-all group`}
                  >
                    <div className="p-3 bg-green-500 rounded-lg group-hover:scale-110 transition-transform">
                      <Phone size={24} className="text-white" />
                    </div>
                    <div>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Phone</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        +91 77420 74108
                      </p>
                    </div>
                  </motion.a>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className={`flex items-center space-x-4 p-6 rounded-xl ${
                      isDark ? 'bg-gray-800' : 'bg-gray-50'
                    } transition-all group`}
                  >
                    <div className="p-3 bg-purple-500 rounded-lg group-hover:scale-110 transition-transform">
                      <MapPin size={24} className="text-white" />
                    </div>
                    <div>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Location</p>
                      <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        Shyamal Cross Road, Ahmedabad
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>

              <div>
                <h3 className={`text-2xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Connect With Us
                </h3>
                <div className="flex space-x-4">
                  <motion.a
                    href="https://www.linkedin.com/in/abhishek-joseph"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                  >
                    <Linkedin size={28} />
                  </motion.a>
                  <motion.a
                    href="https://www.instagram.com/advisionstudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-colors"
                  >
                    <Instagram size={28} />
                  </motion.a>
                  <motion.a
                    href="https://wa.me/917742074108"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
                  >
                    <MessageCircle size={28} />
                  </motion.a>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className={`p-8 rounded-2xl ${
                  isDark ? 'bg-gradient-to-br from-blue-900/50 to-purple-900/50' : 'bg-gradient-to-br from-blue-50 to-purple-50'
                } border-2 ${isDark ? 'border-blue-500/30' : 'border-blue-200'}`}
              >
                <h4 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Business Hours
                </h4>
                <div className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p>Saturday: 10:00 AM - 5:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          className="fixed bottom-8 right-8 z-50 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center space-x-3"
        >
          <div className="text-3xl">🎉</div>
          <div>
            <p className="font-bold text-lg">Message Sent!</p>
            <p className="text-sm">We'll get back to you within 24 hours</p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Contact;
