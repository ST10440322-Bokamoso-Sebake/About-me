import React from 'react';
import { FiMail, FiArrowDown, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { motion } from 'framer-motion';
import profilePhotoImage from '../assets/images/hero-image2.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white dark:bg-black">
      {/* Background Gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-isaacblue rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-7xl">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8">
          
          {/* Content */}
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-gray-800/50 text-isaacblue dark:text-blue-400 font-medium text-sm mb-6 border border-blue-100 dark:border-gray-700"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <span className="w-2 h-2 rounded-full bg-isaacblue animate-pulse"></span>
              Welcome to my personal space
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-isaacblue to-blue-600">Bokamoso Sebake</span>
            </motion.h1>

            <motion.h2
              className="text-xl md:text-2xl font-medium text-gray-600 dark:text-gray-300 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Student Head of IT | Computer Science
            </motion.h2>

            <motion.p
              className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-2xl mx-auto md:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              I'm a passionate individual who loves exploring the intersection of technology and creativity. 
              When I'm not coding or studying, you'll find me pursuing my hobbies, spending time with animals, 
              or working on personal projects that fuel my curiosity.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center justify-center md:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <button 
                onClick={scrollToContact} 
                className="flex items-center gap-2 px-6 py-3 bg-isaacblue hover:bg-blue-600 text-white rounded-lg font-medium transition-all shadow-lg shadow-isaacblue/30 hover:shadow-isaacblue/50 transform hover:-translate-y-1"
              >
                <FiMail /> Get In Touch
              </button>
              
              <div className="flex items-center gap-4 ml-4">
                <a href="#" className="p-2 text-gray-500 hover:text-isaacblue dark:text-gray-400 dark:hover:text-isaacblue transition-colors">
                  <FiGithub size={24} />
                </a>
                <a href="#" className="p-2 text-gray-500 hover:text-isaacblue dark:text-gray-400 dark:hover:text-isaacblue transition-colors">
                  <FiLinkedin size={24} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual/Image */}
          <motion.div
            className="flex-1 relative max-w-md mx-auto md:max-w-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              {/* Decorative rings */}
              <div className="absolute inset-0 border-2 border-isaacblue/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 border-2 border-dashed border-isaacblue/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              
              {/* Profile image container */}
              <div className="absolute inset-8 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
                <img 
                  src={profilePhotoImage} 
                  alt="Bokamoso Sebake" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating badges */}
              <motion.div 
                className="absolute -right-4 top-10 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-3"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-isaacblue">💻</div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">IT Head</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">In CS</p>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -left-4 bottom-10 bg-white dark:bg-gray-800 p-3 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-3"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600">🎵</div>
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">Voice</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Member</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 hover:text-isaacblue transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        aria-label="Scroll down"
      >
        <FiArrowDown size={32} className="animate-bounce" />
      </motion.button>
    </section>
  );
};

export default Hero;
