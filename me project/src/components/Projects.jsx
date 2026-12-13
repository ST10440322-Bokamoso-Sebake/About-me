import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight,
  FiCode, FiZap, FiBox, FiActivity, FiShoppingBag, FiMonitor, FiTruck, FiSmartphone
} from 'react-icons/fi';

const projectsData = [
  {
    code: 'BS-01',
    title: 'Binary Breakout',
    subtitle: 'Educational Game',
    category: 'Games & Mobile',
    year: '2026',
    description:
      'Solo-developed interactive educational game built for Emeris IT students to practice binary logic, deployed with custom telemetry tracking to evaluate engagement.',
    architecture: 'Canvas 2D game loop · Binary puzzle engine · Netlify telemetry',
    tech: ['JavaScript', 'HTML5 Canvas', 'Game Logic', 'Netlify'],
    github: 'https://github.com/ST10440322-Bokamoso-Sebake/BinaryGame.git',
    link: 'https://binarybreakout.netlify.app/',
    icon: FiZap,
  },
  {
    code: 'BS-02',
    title: 'Collision Point',
    subtitle: '3D Deep-Space Runner',
    category: 'Games & Mobile',
    year: '2025',
    description:
      '3D procedural deep-space runner co-developed with Fusion Studio GameForge featuring adaptive difficulty scaling, obstacle generation, and GDScript gameplay systems.',
    architecture: 'Godot 4.6 Compatibility · Procedural chunking · Git team workflow',
    tech: ['Godot 4.6', 'GDScript', '3D Graphics', 'Git'],
    icon: FiCode,
  },
  {
    code: 'BS-03',
    title: 'Virtual Pet & Match-3 Game',
    subtitle: 'Hybrid Mobile App',
    category: 'Games & Mobile',
    year: '2026',
    description:
      'Educational Android mobile application combining virtual pet biometric metrics with match-three puzzle state mechanics and local persistence.',
    architecture: 'Kotlin · Android Room DAOs · Live repository state sync',
    tech: ['Kotlin', 'Android Room', 'DAOs', 'Mobile Dev'],
    icon: FiSmartphone,
  },
  {
    code: 'BS-04',
    title: 'IMELA-PROJECTS',
    subtitle: 'Electrical Solutions Platform',
    category: 'Web & Full-Stack',
    year: '2025',
    description:
      'Modern responsive client website engineered for Imela Projects to showcase electrical services, technical capabilities, and project portfolio.',
    architecture: 'React SPA · TailwindCSS component system · Vercel edge hosting',
    tech: ['React', 'TailwindCSS', 'Vercel'],
    github: 'https://github.com/BYM1127/IMELA-PROJECTS.git',
    link: 'https://imela-projects.vercel.app/',
    icon: FiMonitor,
  },
  {
    code: 'BS-05',
    title: 'BokaMarket',
    subtitle: 'E-Commerce Platform',
    category: 'Web & Full-Stack',
    year: '2026',
    description:
      'Full-featured e-commerce web platform built with ASP.NET and Blazor, combining structured catalog management with a responsive storefront UI.',
    architecture: 'ASP.NET · Blazor WebAssembly/Server · C# domain layer',
    tech: ['ASP.NET', 'Blazor', 'C#', 'Vercel'],
    link: 'https://bym-xi.vercel.app',
    icon: FiShoppingBag,
  },
  {
    code: 'BS-06',
    title: "Boka's Yarn Network",
    subtitle: 'Full-Stack Storefront',
    category: 'Web & Full-Stack',
    year: '2026',
    description:
      'Full-stack website for an artisanal crochet yarn market and photography brand with Clerk authentication and Supabase database-backed product catalogs.',
    architecture: 'Next.js App Router · Clerk Auth · Supabase Postgres',
    tech: ['Next.js', 'React', 'Clerk', 'Supabase'],
    github: 'https://github.com/BYM1127/BYN.git',
    icon: FiShoppingBag,
  },
  {
    code: 'BS-07',
    title: 'Global Logistic Management System',
    subtitle: 'Enterprise Logistics Portal',
    category: 'Systems & AI',
    year: '2026',
    description:
      'Enterprise logistics administrator portal engineered with ASP.NET Core MVC, Entity Framework Core migrations, SQL Server, and Gang of Four design patterns.',
    architecture: 'ASP.NET Core MVC · EF Core · SQL Server · GoF Patterns',
    tech: ['ASP.NET Core MVC', 'EF Core', 'SQL Server', 'GoF Patterns'],
    icon: FiTruck,
  },
  {
    code: 'BS-08',
    title: 'Library Management System',
    subtitle: 'Desktop Application',
    category: 'Systems & AI',
    year: '2025',
    description:
      'Comprehensive desktop system with relational database integration, intuitive GUI, and automatic book metadata retrieval via REST API.',
    architecture: 'Desktop GUI · Relational DB · External REST API client',
    tech: ['Database', 'GUI Design', 'REST API', 'Architecture'],
    github: 'https://github.com/ST10440322-Bokamoso-Sebake/Personal-Projects27.git',
    icon: FiCode,
  },
  {
    code: 'BS-09',
    title: 'fittrackerAI',
    subtitle: 'AI Fitness Tracking',
    category: 'Systems & AI',
    year: '2025',
    description:
      'AI-powered fitness tracking application built to deliver intelligent workout insights, session logs, and progress monitoring.',
    architecture: 'AI workout analytics · Activity tracking pipeline',
    tech: ['AI/ML', 'Fitness Tech', 'Data Tracking'],
    github: 'https://github.com/ST10440322-Bokamoso-Sebake/fittrackerAI.git',
    icon: FiActivity,
  },
  {
    code: 'BS-10',
    title: 'DkLC',
    subtitle: 'Software Project',
    category: 'Web & Full-Stack',
    year: '2025',
    description:
      'Collaborative web application focused on streamlined user experiences, clean layout hierarchy, and smooth frontend interactions.',
    architecture: 'Modular JavaScript · Responsive frontend components',
    tech: ['JavaScript', 'Development', 'Frontend'],
    github: 'https://github.com/BYM1127/DkLC.git',
    icon: FiBox,
  },
  {
    code: 'BS-11',
    title: 'Hackathon-1',
    subtitle: 'Hackathon Submission',
    category: 'Systems & AI',
    year: '2025',
    description:
      'Rapid-prototyped solution built under tight competition deadlines during a collaborative student hackathon sprint.',
    architecture: 'Rapid sprint prototype · Team Git collaboration',
    tech: ['Hackathon', 'Prototyping', 'Teamwork'],
    github: 'https://github.com/ST10440322-Bokamoso-Sebake/Hackathon-1.git',
    icon: FiActivity,
  },
  {
    code: 'BS-12',
    title: 'Applepie',
    subtitle: 'Web Application',
    category: 'Web & Full-Stack',
    year: '2024',
    description:
      'Playful frontend web experience centered on crisp micro-interactions, custom animations, and approachable UI/UX design.',
    architecture: 'Frontend UI · Custom CSS transitions',
    tech: ['Frontend', 'UI/UX', 'Design'],
    github: 'https://github.com/ST10440322-Bokamoso-Sebake/Applepie.git',
    icon: FiMonitor,
  },
];

const pageVariants = {
  enter: (dir) => ({
    rotateY: dir >= 0 ? 70 : -70,
    opacity: 0,
    scale: 0.96,
    transformOrigin: dir >= 0 ? 'left center' : 'right center',
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transformOrigin: 'left center',
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (dir) => ({
    rotateY: dir >= 0 ? -70 : 70,
    opacity: 0,
    scale: 0.96,
    transformOrigin: dir >= 0 ? 'left center' : 'right center',
    transition: {
      duration: 0.38,
      ease: [0.4, 0, 1, 1],
    },
  }),
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const categories = ['All', 'Web & Full-Stack', 'Games & Mobile', 'Systems & AI'];

  const filtered =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const safeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));
  const currentProject = filtered[safeIdx] || filtered[0];
  const Icon = currentProject.icon;

  const handleCategoryChange = (cat) => {
    setDirection(1);
    setSelectedCategory(cat);
    setActiveIdx(0);
  };

  const turnToIndex = (nextIndex) => {
    if (nextIndex === safeIdx) return;
    setDirection(nextIndex > safeIdx ? 1 : -1);
    setActiveIdx(nextIndex);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % filtered.length);
  };

  return (
    <section id="projects" className="relative z-10 py-14 sm:py-20 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-isaacblue mb-3">
            / 02 — Selected Work
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Featured Projects
            </h2>
            <p className="font-mono text-[11px] sm:text-xs text-[var(--text-secondary)]">
              SELECT A YARN STITCH PIN OR FLIP PAGES TO EXPLORE
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
          {categories.map((cat) => {
            const count =
              cat === 'All'
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`font-mono text-[11px] sm:text-xs px-2.5 sm:px-3.5 py-1.5 sm:py-2 border transition-all ${
                  isActive
                    ? 'bg-isaacblue text-white border-isaacblue'
                    : 'bg-[var(--surface)]/90 text-[var(--text-secondary)] border-[var(--border)] hover:border-isaacblue hover:text-isaacblue'
                }`}
              >
                {cat.toUpperCase()} [ {String(count).padStart(2, '0')} ]
              </button>
            );
          })}
        </div>

        {/* Two-Column Interactive Layout: Yarn Stitch Map (Left) + 3D Page-Flip Book (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          {/* Left: Yarn Stitch Selector (compact scrollable drawer on mobile/tablet so book stays close) */}
          <div className="lg:col-span-5 bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] p-4 sm:p-5 flex flex-col">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-3 sm:mb-4">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-isaacblue font-semibold">
                YARN SKEIN // PATTERN INDEX
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] text-[var(--text-secondary)]">
                {String(filtered.length).padStart(2, '0')} PINS
              </span>
            </div>

            <div className="relative flex-1 space-y-2 max-h-[240px] sm:max-h-[290px] lg:max-h-none overflow-y-auto pr-1">
              {/* Vertical unraveled yarn line connecting stitch pins */}
              <div
                aria-hidden="true"
                className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-gradient-to-b from-isaacblue via-purple-400 to-yarnRose opacity-45"
              />

              {filtered.map((proj, idx) => {
                const isSelected = idx === safeIdx;
                return (
                  <button
                    key={proj.code}
                    type="button"
                    onClick={() => turnToIndex(idx)}
                    className={`relative w-full text-left pl-10 pr-3 py-2.5 border transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-isaacblue bg-isaacblue/10 text-[var(--text-primary)]'
                        : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--background)]/60 text-[var(--text-secondary)]'
                    }`}
                  >
                    {/* Yarn Knot Marker */}
                    <span
                      className={`absolute left-2 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-isaacblue border-white dark:border-[#090610] scale-110 shadow-[0_0_12px_rgba(124,58,237,0.6)]'
                          : 'bg-[var(--surface)] border-isaacblue/60'
                      }`}
                    >
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-isaacblue font-semibold">
                          {proj.code}
                        </span>
                        <span className="font-semibold text-sm truncate text-[var(--text-primary)]">
                          {proj.title}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)] block truncate">
                        {proj.subtitle}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] px-1.5 py-0.5 border border-[var(--border)] shrink-0">
                      PG {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Page-Turn Project Book */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="book-stage flex-1 flex flex-col">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={`${selectedCategory}-${currentProject.code}`}
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="book-page relative flex-1 bg-[var(--surface)] border border-[var(--border)] shadow-xl p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden"
                >
                  {/* Spine Binding Shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/10 dark:from-black/45 to-transparent"
                  />

                  {/* Clickable Top-Right Curled Page Corner */}
                  <button
                    type="button"
                    onClick={handleNext}
                    title="Turn to next project page"
                    aria-label="Turn to next project page"
                    className="group absolute top-0 right-0 w-14 h-14 overflow-hidden focus:outline-none"
                  >
                    <span
                      className="block w-full h-full bg-gradient-to-bl from-[var(--background)] via-[var(--border)] to-isaacblue/30 border-l border-b border-[var(--border)] group-hover:from-isaacblue/20 transition-all"
                      style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
                    />
                  </button>

                  <div>
                    {/* Folio Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4 mb-6 pr-10">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 bg-isaacblue text-white font-mono text-xs font-bold">
                          {currentProject.code}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)]">
                          {currentProject.category} · {currentProject.year}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-isaacblue">
                        PAGE {String(safeIdx + 1).padStart(2, '0')} OF{' '}
                        {String(filtered.length).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Title + Icon */}
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-12 h-12 border border-[var(--border)] bg-isaacblue/10 flex items-center justify-center text-isaacblue shrink-0">
                        <Icon size={22} />
                      </div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest text-isaacblue mb-1">
                          {currentProject.subtitle}
                        </p>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
                          {currentProject.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-6">
                      {currentProject.description}
                    </p>

                    {/* Specification Table */}
                    <div className="border border-[var(--border)] bg-[var(--background)]/60 p-4 mb-6 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[var(--border)]/70 pb-2.5">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                          ARCHITECTURE // FLOW
                        </span>
                        <span className="font-mono text-xs text-[var(--text-primary)]">
                          {currentProject.architecture}
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)] block mb-2">
                          MATERIALS &amp; STACK
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {currentProject.tech.map((t) => (
                            <span
                              key={t}
                              className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Links + Page Flip Controls */}
                  <div className="pt-4 border-t border-[var(--border)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {currentProject.github && (
                        <a
                          href={currentProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue font-mono text-xs transition-colors"
                        >
                          <FiGithub size={14} /> [ SOURCE CODE ]
                        </a>
                      )}
                      {currentProject.link && (
                        <a
                          href={currentProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-isaacblue hover:bg-deepRose text-white font-mono text-xs transition-colors"
                        >
                          [ LIVE DEMO <FiExternalLink size={13} /> ]
                        </a>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous project page"
                        className="inline-flex items-center gap-1 px-3 py-2 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue font-mono text-xs transition-colors"
                      >
                        <FiChevronLeft size={14} /> PREV
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next project page"
                        className="inline-flex items-center gap-1 px-3 py-2 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue font-mono text-xs transition-colors"
                      >
                        NEXT PAGE <FiChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
