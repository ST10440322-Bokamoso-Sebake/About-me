import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiZap, FiBox, FiActivity, FiShoppingBag, FiMonitor, FiFolder } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'Binary Breakout',
      subtitle: 'Solo-Developed Game',
      description: 'A dedicated educational game created for student engagement with Emeris IT students. Designed as an icebreaker to help students practice binary logic while having fun.',
      tech: ['Javascript', 'Canvas', 'Game Logic', 'Education'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/BinaryGame.git',
      link: 'https://binarybreakout.netlify.app/',
      icon: <FiZap className="w-6 h-6 text-isaacblue" />
    },
    {
      title: 'Collision Point',
      subtitle: '3D Deep Space Runner',
      description: 'A high-fidelity, procedurally generated runner built with Godot 4.6. Features an adaptive gauntlet where intensity increases dynamically. Developed in collaboration with Fusion Studio GameForge.',
      tech: ['Godot 4.6', 'GDScript', '3D Graphics', 'Procedural Generation'],
      github: 'https://github.com/ST10264431/what.git',
      icon: <FiBox className="w-6 h-6 text-purple-500" />
    },
    {
      title: 'Library Management System',
      subtitle: 'Desktop Application',
      description: 'A comprehensive system with database integration, intuitive GUI, and automatic book data retrieval via API integration.',
      tech: ['Database', 'GUI Design', 'REST API', 'Architecture'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/Personal-Projects27.git',
      icon: <FiCode className="w-6 h-6 text-green-500" />
    },
    {
      title: 'fittrackerAI',
      subtitle: 'Hackathon Project',
      description: 'An AI-powered fitness tracking application developed during a hackathon to provide intelligent workout insights (currently in progress).',
      tech: ['AI/ML', 'Hackathon', 'Fitness Tech', 'Data Tracking'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/fittrackerAI.git',
      icon: <FiActivity className="w-6 h-6 text-red-500" />
    },
    {
      title: 'BokaMarket',
      subtitle: 'Premium E-Commerce Platform',
      description: 'A premium artisanal e-commerce platform for handcrafted items. Built with an ASP.NET Core Backend and Blazor WebAssembly Frontends, featuring JWT auth and Stripe checkout.',
      tech: ['ASP.NET Core', 'Blazor', 'Entity Framework', 'C#'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/boka.git',
      link: 'https://bym-xi.vercel.app',
      icon: <FiShoppingBag className="w-6 h-6 text-pink-500" />
    },
    {
      title: "Boka's Yarn Market",
      subtitle: 'Full-Stack Studio Platform',
      description: 'A full-stack website for a crochet yarn market and photography business. Features a boutique, custom order wizard, and protected admin dashboard.',
      tech: ['Next.js', 'Clerk', 'Supabase', 'React'],
      github: 'https://github.com/BYM1127/BYN-main.git',
      icon: <FiShoppingBag className="w-6 h-6 text-orange-500" />
    },
    {
      title: 'BMZtrial1',
      subtitle: 'Business Website',
      description: 'A dedicated website built for a friend\'s business to establish an online presence.',
      tech: ['Web Development', 'Business'],
      github: 'https://github.com/BYM1127/BMZtrial1.git',
      icon: <FiMonitor className="w-6 h-6 text-blue-500" />
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-black">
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
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight">Projects & Repository</h2>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl">
            A look into my technical journey, from solo games to collaborative hackathon work and premium full-stack web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-darkCard rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-50 dark:bg-gray-800 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-isaacblue transition-colors" aria-label="Github Repository">
                    <FiGithub size={20} />
                  </a>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-isaacblue transition-colors" aria-label="Live Demo">
                      <FiExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex-1">
                <span className="text-xs font-semibold tracking-wider text-isaacblue uppercase mb-2 block">{project.subtitle}</span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-isaacblue transition-colors">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tag, i) => (
                    <span key={i} className="text-xs font-medium px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-isaacblue hover:text-blue-700 transition-colors">
                  View Repository <FiGithub size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
