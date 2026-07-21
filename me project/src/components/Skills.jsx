import React from 'react';
import { FiCode, FiUsers, FiPenTool, FiTrendingUp } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      icon: <FiCode size={24} />,
      title: 'Technical Mastery',
      colorClass: 'text-isaacblue bg-purple-50 dark:bg-purple-900/30',
      skills: [
        'Advanced Programming',
        'Data Structures & Algorithms',
        'Web Development',
        'Database Management',
        'API Integration'
      ]
    },
    {
      icon: <FiUsers size={24} />,
      title: 'IT Leadership',
      colorClass: 'text-purple-600 bg-purple-50 dark:bg-purple-900/30',
      skills: [
        'Team Management',
        'Strategic Planning',
        'IT Operations',
        'Conflict Resolution',
        'Student Advocacy'
      ]
    },
    {
      icon: <FiTrendingUp size={24} />,
      title: 'Professional Skills',
      colorClass: 'text-fuchsia-500 bg-fuchsia-50 dark:bg-fuchsia-900/30',
      skills: [
        'Active Leadership',
        'Public Speaking',
        'Critical Thinking',
        'Project Management',
        'Community Engagement'
      ]
    },
    {
      icon: <FiPenTool size={24} />,
      title: 'Creative Interests',
      colorClass: 'text-violet-500 bg-violet-50 dark:bg-violet-900/30',
      skills: [
        'Crochet Design',
        'Pattern Innovation',
        'Artistic Expression',
        'Creative Problem Solving',
        'Handmade Crafting'
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-black scroll-mt-20">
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
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">Skills & Abilities</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl">
            A mix of technical knowledge and personal strengths
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className="bg-gray-50 dark:bg-darkCard rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-shadow group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${category.colorClass}`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{category.title}</h3>
              </div>

              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skillIndex}
                    className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: skillIndex * 0.1 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-isaacblue/50"></span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
