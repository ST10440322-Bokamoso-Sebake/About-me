import React from 'react';
import { FiBook, FiCode, FiHeart, FiTarget, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Journey = () => {
  const timeline = [
    {
      year: '2019',
      title: 'A Creative Beginning',
      description: 'Started exploring my creative side through crochet, discovering a passion for handmade crafts and creative expression.',
      icon: <FiHeart size={20} />,
      colorClass: 'bg-red-500 shadow-red-500/50'
    },
    {
      year: '2020-2022',
      title: 'Growth & Learning',
      description: 'Continued developing my creative skills while exploring technology and discovering my interest in Computer Science.',
      icon: <FiBook size={20} />,
      colorClass: 'bg-blue-500 shadow-blue-500/50'
    },
    {
      year: '2023',
      title: 'Academic Journey',
      description: 'Enrolled in Computer Science at Emeris University Midrand, beginning my formal education in technology and programming.',
      icon: <FiCode size={20} />,
      colorClass: 'bg-green-500 shadow-green-500/50'
    },
    {
      year: '2024',
      title: 'Balancing Act',
      description: 'Successfully balancing my studies with personal interests, learning the importance of maintaining a well-rounded life.',
      icon: <FiTarget size={20} />,
      colorClass: 'bg-purple-500 shadow-purple-500/50'
    },
    {
      year: 'Present',
      title: 'Continuous Growth',
      description: 'Continuing to learn, grow, and explore new opportunities while staying true to my values and interests.',
      icon: <FiZap size={20} />,
      colorClass: 'bg-yellow-500 shadow-yellow-500/50'
    }
  ];

  return (
    <section id="journey" className="py-20 bg-gray-50 dark:bg-darkCard">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4 justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">My Journey</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            A timeline of personal growth and experiences
          </p>
        </motion.div>

        <div className="relative border-l-2 border-gray-200 dark:border-gray-800 ml-4 md:ml-0 md:pl-0">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              className={`mb-12 relative ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} md:flex items-center justify-between w-full`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Timeline dot/icon */}
              <div className={`absolute left-[-29px] md:left-1/2 md:-ml-5 w-10 h-10 rounded-full text-white flex items-center justify-center shadow-lg z-10 ${item.colorClass}`}>
                {item.icon}
              </div>

              {/* Content box */}
              <div className={`ml-8 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                <div className="bg-white dark:bg-black rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow">
                  <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-800 text-isaacblue font-bold text-sm rounded-full mb-3">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="bg-white dark:bg-black rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 text-9xl text-gray-100 dark:text-gray-900 opacity-50 font-serif leading-none transform -translate-x-4 -translate-y-4">"</div>
            <blockquote className="relative z-10 text-xl md:text-2xl font-medium text-gray-800 dark:text-gray-200 mb-6 italic">
              Every step in my journey has taught me something valuable. I believe that personal growth 
              comes from embracing all experiences - both successes and challenges - and using them to 
              become a better version of myself.
            </blockquote>
            <p className="text-isaacblue font-bold">— Bokamoso Sebake</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Journey;
