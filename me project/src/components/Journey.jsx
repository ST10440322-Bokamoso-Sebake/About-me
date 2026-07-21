import React, { useState } from 'react';
import { FiBook, FiCode, FiHeart, FiZap, FiAward, FiBriefcase, FiUsers, FiStar, FiTrendingUp, FiCpu, FiMusic } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Journey = () => {
  const [activeItem, setActiveItem] = useState(null);

  const milestones = [
    {
      year: '2019',
      title: 'A Creative Beginning',
      description: 'Discovered a passion for handmade crafts through crochet — building patience, precision, and an eye for detail that would later translate beautifully into software design.',
      icon: <FiHeart size={22} />,
      gradient: 'from-fuchsia-500 to-purple-600',
      glow: 'shadow-fuchsia-500/40',
      badge: 'Creative',
      highlight: '#f43f5e'
    },
    {
      year: '2020–2022',
      title: 'Growth & Exploration',
      description: 'Explored the intersection of technology and creativity. Began self-teaching programming concepts and built early projects while deepening interests in music, art, and storytelling.',
      icon: <FiTrendingUp size={22} />,
      gradient: 'from-violet-500 to-purple-600',
      glow: 'shadow-violet-500/40',
      badge: 'Discovery',
      highlight: '#8b5cf6'
    },
    {
      year: '2023',
      title: 'Academic Journey Begins',
      description: 'Enrolled in Computer Science at Emeris University Midrand. Hit the ground running — from data structures to first game builds, every lecture fueled the fire.',
      icon: <FiBook size={22} />,
      gradient: 'from-purple-400 to-fuchsia-500',
      glow: 'shadow-purple-500/40',
      badge: 'Academia',
      highlight: '#ec4899'
    },
    {
      year: '2024',
      title: 'Leadership & Real-World Impact',
      description: 'Became Student Head of IT at Emeris. Led tech-driven student initiatives, mentored peers, and stepped into roles that merged technical skill with people leadership.',
      icon: <FiUsers size={22} />,
      gradient: 'from-violet-500 to-purple-500',
      glow: 'shadow-violet-500/40',
      badge: 'Leadership',
      highlight: '#d946ef'
    },
    {
      year: '2024',
      title: 'First Professional Contracts',
      description: 'Delivered real-world freelance and organizational projects — from business websites to full-stack platforms. Each project sharpened skills and built genuine professional experience.',
      icon: <FiBriefcase size={22} />,
      gradient: 'from-purple-400 to-purple-500',
      glow: 'shadow-purple-500/40',
      badge: 'Professional',
      highlight: '#c084fc'
    },
    {
      year: 'Present',
      title: 'Building, Shipping & Growing',
      description: 'Continuously shipping projects across game dev, e-commerce, and electrical solutions. Balancing freelance work, studies, voice leadership, and crafting a path entirely my own.',
      icon: <FiZap size={22} />,
      gradient: 'from-isaacblue to-lavender',
      glow: 'shadow-purple-500/40',
      badge: 'Now',
      highlight: '#E91E8C'
    }
  ];

  const organizations = [
    {
      name: 'Emeris University Midrand',
      role: 'Student Head of IT & Computer Science Student',
      icon: <FiCpu size={20} />,
      color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
      iconColor: 'text-purple-400'
    },
    {
      name: 'Fusion Studio GameForge',
      role: 'Game Developer — Collision Point',
      icon: <FiCode size={20} />,
      color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
      iconColor: 'text-purple-400'
    },
    {
      name: 'EMCCA Voice Ensemble',
      role: 'Voice Member & Leader',
      icon: <FiMusic size={20} />,
      color: 'from-fuchsia-500/20 to-fuchsia-600/10 border-fuchsia-500/30',
      iconColor: 'text-fuchsia-400'
    },
    {
      name: 'Freelance & Contracting',
      role: 'Full-Stack Developer & UI Designer',
      icon: <FiBriefcase size={20} />,
      color: 'from-violet-500/20 to-violet-600/10 border-violet-500/30',
      iconColor: 'text-violet-400'
    },
    {
      name: "Boka's Yarn Market",
      role: 'Founder & Creative Director',
      icon: <FiHeart size={20} />,
      color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
      iconColor: 'text-purple-400'
    },
    {
      name: 'Imela Projects',
      role: 'Web Developer — Electrical Solutions Platform',
      icon: <FiAward size={20} />,
      color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
      iconColor: 'text-purple-400'
    }
  ];

  return (
    <section id="journey" className="py-24 bg-white dark:bg-black overflow-hidden relative scroll-mt-20">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 dark:opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 dark:opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-isaacblue rounded-full mix-blend-multiply filter blur-3xl opacity-5 dark:opacity-10 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 dark:bg-purple-900/20 text-isaacblue font-medium text-sm mb-6 border border-purple-100 dark:border-purple-800/50"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <FiStar size={14} />
            My Story
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">
            The{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-isaacblue via-purple-500 to-purple-400">
              Journey
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Every milestone shaped who I am — from creative sparks to professional contracts,
            this is the path I've walked and continue to build.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mb-24">
          {/* Center line (desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-200 dark:via-purple-900 to-transparent transform -translate-x-1/2" />

          <div className="space-y-8">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-0 md:gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Card */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <motion.div
                    className={`relative bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm cursor-pointer group transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-xl ${activeItem === index ? 'border-gray-300 dark:border-gray-600 shadow-xl' : ''}`}
                    onClick={() => setActiveItem(activeItem === index ? null : index)}
                    whileHover={{ y: -4 }}
                  >
                    {/* Gradient accent bar */}
                    <div className={`absolute top-0 ${index % 2 === 0 ? 'right-0' : 'left-0'} w-1 h-full rounded-full bg-gradient-to-b ${item.gradient} opacity-80`} />

                    <div className={`flex items-start gap-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                      <div className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-lg ${item.glow}`}>
                        {item.icon}
                      </div>
                      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <div className={`flex items-center gap-2 mb-2 ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                          <span className={`inline-block px-2.5 py-0.5 text-xs font-bold rounded-full text-white bg-gradient-to-r ${item.gradient}`}>
                            {item.badge}
                          </span>
                          <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 tracking-wider">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-isaacblue transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-5 h-5 rounded-full items-center justify-center z-10">
                  <motion.div
                    className={`w-4 h-4 rounded-full bg-gradient-to-br ${item.gradient} shadow-lg ${item.glow}`}
                    whileInView={{ scale: [0, 1.3, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                  />
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Organizations / Affiliations Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Organizations & Roles
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              Every team and organization where I've made an impact
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {organizations.map((org, index) => (
              <motion.div
                key={index}
                className={`relative p-5 rounded-2xl bg-gradient-to-br ${org.color} border backdrop-blur-sm group hover:scale-[1.02] transition-all duration-300 cursor-default`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className={`w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-900/60 flex items-center justify-center mb-4 ${org.iconColor} group-hover:scale-110 transition-transform`}>
                  {org.icon}
                </div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1">{org.name}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{org.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quote Block */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative bg-gradient-to-br from-isaacblue/5 via-purple-500/5 to-purple-400/5 dark:from-isaacblue/10 dark:via-purple-500/10 dark:to-purple-400/10 border border-purple-100 dark:border-purple-900/50 rounded-3xl p-10 md:p-14 text-center overflow-hidden">
            {/* Decorative large quote mark */}
            <div className="absolute top-4 left-6 text-8xl text-isaacblue/10 dark:text-isaacblue/20 font-serif leading-none select-none pointer-events-none">
              "
            </div>
            <div className="absolute bottom-4 right-6 text-8xl text-isaacblue/10 dark:text-isaacblue/20 font-serif leading-none select-none pointer-events-none rotate-180">
              "
            </div>
            
            <blockquote className="relative z-10 text-xl md:text-2xl font-medium text-gray-800 dark:text-gray-100 mb-6 italic leading-relaxed max-w-3xl mx-auto">
              Every step in my journey has taught me something valuable. I believe that personal growth
              comes from embracing all experiences — both successes and challenges — and using them to
              become a better version of myself.
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-isaacblue" />
              <p className="text-isaacblue font-bold tracking-wide">Bokamoso Sebake</p>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-isaacblue" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Journey;
