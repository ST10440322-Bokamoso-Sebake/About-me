import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode, FiZap, FiBox, FiActivity, FiShoppingBag, FiMonitor } from 'react-icons/fi';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Binary Breakout',
      subtitle: 'Solo-Developed Game',
      description: 'A dedicated educational game created for student engagement with Emeris IT students. Designed as an icebreaker to help students practice binary logic while having fun.',
      tech: ['Javascript', 'Canvas', 'Game Logic', 'Education'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/BinaryGame.git',
      link: 'https://binarybreakout.netlify.app/',
      icon: <FiZap />
    },
    {
      title: 'Collision Point',
      subtitle: '3D Deep Space Runner',
      description: 'A high-fidelity, procedurally generated runner built with Godot 4.6 (Compatibility Mode). Features an adaptive gauntlet where intensity increases dynamically. Developed in collaboration with Fusion Studio GameForge.',
      tech: ['Godot 4.6', 'GDScript', '3D Graphics', 'Procedural Generation'],
      github: 'https://github.com/ST10264431/what.git',
      icon: <FiBox />
    },
    {
      title: 'Library Management System',
      subtitle: 'Desktop Application',
      description: 'A comprehensive system with database integration, intuitive GUI, and automatic book data retrieval via API integration.',
      tech: ['Database', 'GUI Design', 'REST API', 'Software Architecture'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/Personal-Projects27.git',
      icon: <FiCode />
    },
    {
      title: 'fittrackerAI',
      subtitle: 'Hackathon Project',
      description: 'An AI-powered fitness tracking application developed during a hackathon to provide intelligent workout insights (currently in progress).',
      tech: ['AI/ML', 'Hackathon', 'Fitness Tech', 'Data Tracking'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/fittrackerAI.git',
      icon: <FiActivity />
    },
    {
      title: 'BokaMarket',
      subtitle: 'Premium E-Commerce Platform',
      description: 'A premium artisanal e-commerce platform for handcrafted items. Built with an ASP.NET Core Backend and Blazor WebAssembly Frontends, featuring JWT auth and Stripe checkout.',
      tech: ['ASP.NET Core', 'Blazor', 'Entity Framework', 'C#'],
      github: 'https://github.com/ST10440322-Bokamoso-Sebake/boka.git',
      link: 'https://bym-xi.vercel.app',
      icon: <FiShoppingBag />
    },
    {
      title: "Boka's Yarn Market",
      subtitle: 'Full-Stack Studio Platform',
      description: 'A full-stack website for a crochet yarn market and photography business. Features a boutique, custom order wizard, and protected admin dashboard.',
      tech: ['Next.js', 'Clerk', 'Supabase', 'React'],
      github: 'https://github.com/BYM1127/BYN-main.git',
      icon: <FiShoppingBag />
    },
    {
      title: 'BMZtrial1',
      subtitle: 'Business Website',
      description: 'A dedicated website built for a friend\'s business to establish an online presence.',
      tech: ['Web Development', 'Business'],
      github: 'https://github.com/BYM1127/BMZtrial1.git',
      icon: <FiMonitor />
    }
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div
          className="section-header scroll-reveal"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Projects & Repository</h2>
          <p className="section-subtitle">
            A look into my technical journey, from solo games to collaborative hackathon work.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card card scroll-reveal"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="Github Repository">
                    <FiGithub />
                  </a>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link" aria-label="Live Demo">
                      <FiExternalLink />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="project-content">
                <span className="project-subtitle">{project.subtitle}</span>
                <h3 className="project-title gradient-text">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tag, i) => (
                    <span key={i} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>
              
              <div className="project-footer">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="view-project-btn">
                  View Repository <FiGithub />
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
