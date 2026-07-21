import React from 'react';
import { FiUser, FiHeart, FiTarget, FiBook } from 'react-icons/fi';
import { motion } from 'framer-motion';

const About = () => {
  const aboutCards = [
    {
      icon: <FiUser size={24} />,
      title: 'Who I Am',
      description: 'A passionate Computer Science student with a love for creativity, technology, and animals. I believe in the power of combining different interests to create something unique.'
    },
    {
      icon: <FiBook size={24} />,
      title: 'My Studies',
      description: 'Currently pursuing Computer Science at Emeris University Midrand, where I\'m exploring programming, problem-solving, and the endless possibilities of technology.'
    },
    {
      icon: <FiHeart size={24} />,
      title: 'My Passions',
      description: 'I love crochet as a creative outlet, spending time with animals, and exploring how technology can enhance traditional crafts and hobbies.'
    },
    {
      icon: <FiTarget size={24} />,
      title: 'My Values',
      description: 'I value authenticity, continuous learning, creativity, and the importance of balancing work with personal interests and well-being.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-dark">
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
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">About Me</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl">
            Get to know the person behind the profile
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-gray-50 dark:bg-darkCard rounded-2xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm h-full">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-isaacblue to-lavender mb-6">My Story</h3>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>
                  I am <strong className="text-gray-900 dark:text-white font-semibold">Bokamoso Sebake</strong>, a dedicated Computer Science student based in Midrand, South Africa. 
                  I currently serve as the <strong className="text-gray-900 dark:text-white font-semibold">Student Head of IT in Computer Science</strong> and am a <strong className="text-gray-900 dark:text-white font-semibold">Voice member</strong>, 
                  actively involved in leadership within my academic community.
                </p>
                <p>
                  I'm someone who finds joy in the intersection of technology and leadership, and I believe that the best 
                  innovations come from combining technical expertise with a strong collaborative vision.
                </p>
                <p>
                  My journey has been shaped by a love for learning and creating. Whether I'm coding, working on a crochet project, 
                  or spending time with animals, I approach everything with curiosity and dedication. I've learned that personal 
                  growth comes from embracing all aspects of who you are, not just focusing on one area.
                </p>
                <p>
                  As a student, I'm constantly exploring new technologies and concepts. I see Computer Science not just as a field 
                  of study, but as a way of thinking that can be applied to solve problems in creative and innovative ways. This 
                  mindset extends beyond the classroom and into everything I do.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aboutCards.map((card, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-darkCard rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <div className="w-12 h-12 bg-purple-50 dark:bg-darkCard rounded-xl flex items-center justify-center text-isaacblue mb-6 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{card.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
