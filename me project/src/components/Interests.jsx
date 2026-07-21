import React from 'react';
import { FiCode, FiHeart, FiCamera, FiMusic, FiBookOpen, FiCoffee } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Interests = () => {
  const interests = [
    {
      icon: <FiCode size={24} />,
      title: 'Programming',
      description: 'I love exploring new programming languages and building projects that solve real problems.',
      colorClass: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30'
    },
    {
      icon: <FiHeart size={24} />,
      title: 'Crochet',
      description: 'A creative hobby that allows me to make beautiful handmade items and express my artistic side.',
      colorClass: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30'
    },
    {
      icon: <FiCamera size={24} />,
      title: 'Photography',
      description: 'Capturing moments and finding beauty in everyday life through the lens of a camera.',
      colorClass: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30'
    },
    {
      icon: <FiMusic size={24} />,
      title: 'Music',
      description: 'Music is a big part of my life - I enjoy discovering new artists and genres that inspire me.',
      colorClass: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30'
    },
    {
      icon: <FiBookOpen size={24} />,
      title: 'Reading',
      description: 'I love reading books about technology, personal development, and creative pursuits.',
      colorClass: 'text-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-900/30'
    },
    {
      icon: <FiCoffee size={24} />,
      title: 'Coffee & Cafés',
      description: 'Enjoying a good cup of coffee while working or studying is one of my favorite simple pleasures.',
      colorClass: 'text-violet-500 bg-violet-50 dark:bg-violet-900/30'
    }
  ];

  const personalFacts = [
    'Animal lover - I have a soft spot for all kinds of animals',
    'Always curious - I love learning about new topics and ideas',
    'Creative problem solver - I enjoy finding unique solutions',
    'Balance seeker - I believe in maintaining a healthy work-life balance'
  ];

  return (
    <section id="interests" className="py-20 bg-white dark:bg-black scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          className="text-center md:text-left mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
            <span className="h-[2px] w-12 bg-isaacblue hidden md:block"></span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">Interests & Hobbies</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl">
            The things that make me who I am outside of the code
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {interests.map((interest, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 dark:bg-darkCard rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${interest.colorClass}`}>
                {interest.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{interest.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{interest.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-purple-50 dark:bg-darkCard rounded-2xl p-8 border border-purple-100 dark:border-gray-800 shadow-sm max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-isaacblue to-lavender mb-6 text-center">A Few Things About Me</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {personalFacts.map((fact, index) => (
                <motion.li
                  key={index}
                  className="flex items-center gap-3 bg-white dark:bg-black p-4 rounded-xl border border-gray-100 dark:border-gray-800"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <span className="text-xl">✨</span>
                  <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{fact}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Interests;
