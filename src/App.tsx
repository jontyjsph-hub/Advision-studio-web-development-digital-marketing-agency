import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import CaseStudies from './pages/CaseStudies';
import Contact from './pages/Contact';

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'case-studies' | 'contact';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const pageTitles: Record<Page, string> = {
      home: 'Advision Studio - Website Development & Digital Marketing Agency',
      about: 'About Abhishek Joseph - Advision Studio',
      services: 'Digital Marketing & Web Development Services - Advision Studio',
      portfolio: 'Our Portfolio - Advision Studio',
      'case-studies': 'Success Stories & Case Studies - Advision Studio',
      contact: 'Contact Us - Advision Studio'
    };

    document.title = pageTitles[currentPage];
  }, [currentPage]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleContactClick = () => {
    setCurrentPage('contact');
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const pageVariants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.img
            src="/ChatGPT Image Nov 3, 2025, 06_40_09 PM.png"
            alt="Advision Studio"
            className="h-32 w-auto mx-auto mb-8"
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="flex space-x-2 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-4 h-4 bg-white rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </motion.div>
          <motion.p
            className="text-white text-xl font-semibold mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Loading Advision Studio...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          {currentPage === 'home' && (
            <Home isDark={isDark} onNavigate={handleNavigate} onContactClick={handleContactClick} />
          )}
          {currentPage === 'about' && <About isDark={isDark} onNavigate={handleNavigate} />}
          {currentPage === 'services' && <Services isDark={isDark} onContactClick={handleContactClick} />}
          {currentPage === 'portfolio' && <Portfolio isDark={isDark} />}
          {currentPage === 'case-studies' && (
            <CaseStudies isDark={isDark} onContactClick={handleContactClick} />
          )}
          {currentPage === 'contact' && <Contact isDark={isDark} />}
        </motion.div>
      </AnimatePresence>

      <Footer isDark={isDark} />
      <WhatsAppButton />
    </div>
  );
}

export default App;
