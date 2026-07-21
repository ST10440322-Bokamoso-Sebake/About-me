import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiZap, FiBox, FiActivity, FiShoppingBag, FiMonitor, FiImage } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      title: 'IMELA-PROJECTS',
      subtitle: 'Portfolio Website',
      description: 'A modern, responsive portfolio designed to showcase projects and technical journey.',
      tech: ['React', 'TailwindCSS', 'Web Design'],
      github: 'https://github.com/BYM1127/IMELA-PROJECTS.git',
      image: '',
      icon: <FiMonitor className="w-16 h-16 text-isaacblue" />
    },
    {
      title: "Boka's Yarn Network",
      subtitle: 'Full-Stack Platform',
      description: 'A full-stack website for a crochet yarn market and photography business.',
      tech: ['Next.js', 'React', 'Full-stack'],
      github: 'https://github.com/BYM1127/BYN.git',
      image: '',
      icon: <FiShoppingBag className="w-16 h-16 text-fuchsia-500" />
    },
    {
      title: 'DkLC',
      subtitle: 'Software Project',
      description: 'A collaborative application focused on streamlined user experiences and smooth interactions.',
      tech: ['Javascript', 'Development', 'Frontend'],
      github: 'https://github.com/BYM1127/DkLC.git',
      image: '',
      icon: <FiBox className="w-16 h-16 text-purple-500" />
    },
    {
      title: 'Hackathon-1',
      subtitle: 'Hackathon Submission',
      description: 'An innovative project developed under tight deadlines during a collaborative hackathon event.',
      tech: ['Hackathon', 'Prototyping', 'Teamwork'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/Hackathon-1.git',
      image: '',
      icon: <FiActivity className="w-16 h-16 text-rose-500" />
    },
    {
      title: 'Library Management System',
      subtitle: 'Desktop Application',
      description: 'A comprehensive system with database integration, intuitive GUI, and automatic book data retrieval via API.',
      tech: ['Database', 'GUI Design', 'REST API', 'Architecture'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/Personal-Projects27.git',
      image: '',
      icon: <FiCode className="w-16 h-16 text-pink-400" />
    },
    {
      title: 'Applepie',
      subtitle: 'Web Application',
      description: 'A delightful frontend web application focusing on smooth animations and UI/UX design.',
      tech: ['Frontend', 'UI/UX', 'Design'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/Applepie.git',
      image: '',
      icon: <FiMonitor className="w-16 h-16 text-pink-500" />
    },
    {
      title: 'fittrackerAI',
      subtitle: 'AI Fitness Tracking',
      description: 'An AI-powered fitness tracking application developed to provide intelligent workout insights.',
      tech: ['AI/ML', 'Fitness Tech', 'Data Tracking'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/fittrackerAI.git',
      image: '',
      icon: <FiActivity className="w-16 h-16 text-purple-400" />
    },
    {
      title: 'Binary Breakout',
      subtitle: 'Educational Game',
      description: 'A dedicated educational game created for student engagement to practice binary logic.',
      tech: ['Javascript', 'Canvas', 'Game Logic', 'Education'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/BinaryGame.git',
      link: 'https://binarybreakout.netlify.app/',
      image: '',
      icon: <FiZap className="w-16 h-16 text-isaacblue" />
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
            A look into my technical journey across various repositories. Screenshots coming soon!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-darkCard rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Project Image Banner / Placeholder */}
              <div className="h-48 w-full bg-pink-50 dark:bg-gray-800 relative overflow-hidden flex items-center justify-center">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 opacity-70 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-110 transform">
                    {project.icon}
                    <span className="text-xs font-medium mt-2 flex items-center gap-1"><FiImage /> No Screenshot Yet</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-semibold tracking-wider text-isaacblue uppercase">{project.subtitle}</span>
                  <div className="flex gap-2">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-isaacblue transition-colors p-1 bg-gray-50 dark:bg-gray-800 rounded-md" aria-label="Github Repository">
                      <FiGithub size={16} />
                    </a>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-isaacblue transition-colors p-1 bg-gray-50 dark:bg-gray-800 rounded-md" aria-label="Live Demo">
                        <FiExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-isaacblue transition-colors">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tag, i) => (
                      <span key={i} className="text-[10px] font-medium px-2 py-1 bg-pink-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
