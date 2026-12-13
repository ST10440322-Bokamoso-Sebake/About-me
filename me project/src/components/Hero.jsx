import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiArrowRight, FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-20 sm:pt-24 pb-10 sm:pb-14 z-10"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full">
          {/* Left Editorial Column */}
          <motion.div
            className="lg:col-span-7 text-left min-w-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-2.5 sm:px-3.5 py-1.5 border border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-sm font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.18em] text-isaacblue mb-5 sm:mb-6 max-w-full">
              <span className="w-2 h-2 bg-isaacblue animate-pulse shrink-0" />
              <span className="truncate">CLASS OF MAY 2027 · FOCUSED ON DEGREE</span>
            </div>

            {/* Terminal Prompt */}
            <p className="font-mono text-xs md:text-sm text-[var(--text-secondary)] mb-2.5 sm:mb-3 tracking-wide">
              boka@studio:~$ <span className="text-isaacblue">whoami</span>
            </p>

            {/* Headline */}
            <h1 className="text-[clamp(2.1rem,8.5vw,4.5rem)] font-extrabold tracking-tight leading-[1.05] text-[var(--text-primary)] mb-4 sm:mb-5 break-words">
              Hi, I am <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-isaacblue via-purple-400 to-yarnRose">
                Bokamoso Sebake
              </span>
            </h1>

            {/* Subtitle */}
            <p className="font-mono text-xs sm:text-sm md:text-base text-[var(--text-secondary)] mb-5 sm:mb-6 leading-relaxed">
              {'// '}BSc Computer Science (App Dev) · Full-Stack Developer &amp; Maker
            </p>

            <p className="text-[var(--text-secondary)] text-sm sm:text-base md:text-lg max-w-xl mb-7 sm:mb-8 leading-relaxed bg-[var(--surface)]/70 dark:bg-transparent backdrop-blur-[2px] p-3 lg:p-0 border lg:border-0 border-[var(--border)]">
              Building software, games, and woven craft at the intersection of code and creativity.
              Former Student Head of IT — currently focused on completing my degree in{' '}
              <strong className="text-[var(--text-primary)] font-semibold">May 2027</strong> and
              growing personal projects rather than actively job hunting.
            </p>

            {/* Primary Bracketed Actions */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-7 sm:mb-8">
              <button
                type="button"
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 bg-isaacblue hover:bg-deepRose text-white font-mono text-xs md:text-sm font-semibold tracking-widest transition-all shadow-lg shadow-isaacblue/20"
              >
                <span>[ VIEW WORK</span>
                <FiArrowRight size={15} />
                <span>]</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 border border-[var(--border)] bg-[var(--surface)]/85 hover:border-isaacblue text-[var(--text-primary)] hover:text-isaacblue font-mono text-xs md:text-sm font-semibold tracking-widest transition-all"
              >
                [ LET&apos;S CONNECT ]
              </button>

              <Link
                to="/resume"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-3.5 border border-[var(--border)] bg-[var(--surface)]/85 hover:border-isaacblue text-[var(--text-secondary)] hover:text-isaacblue font-mono text-xs md:text-sm tracking-widest transition-all"
              >
                [ PAGE-FLIP RESUME ]
              </Link>
            </div>

            {/* Metadata + Social Strip */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 font-mono text-[11px] sm:text-xs text-[var(--text-secondary)]">
              <span className="px-2.5 py-1 border border-[var(--border)] bg-[var(--surface)]/80">
                GRADUATION: MAY 2027
              </span>
              <span className="px-2.5 py-1 border border-[var(--border)] bg-[var(--surface)]/80">
                STATUS: NOT JOB SEARCHING
              </span>
              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/ST10440322-Bokamoso-Sebake"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-8 h-8 border border-[var(--border)] bg-[var(--surface)]/80 flex items-center justify-center hover:border-isaacblue hover:text-isaacblue transition-colors"
                >
                  <FiGithub size={15} />
                </a>
                <a
                  href="https://www.linkedin.com/in/bokamoso-sebake"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-8 h-8 border border-[var(--border)] bg-[var(--surface)]/80 flex items-center justify-center hover:border-isaacblue hover:text-isaacblue transition-colors"
                >
                  <FiLinkedin size={15} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Open Canvas Stage for the Tangle-to-Thread Illustration */}
          <motion.div
            className="lg:col-span-5 hidden lg:flex flex-col items-end justify-end relative min-h-[440px] pointer-events-none select-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            <div className="px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-sm font-mono text-[10px] tracking-[0.22em] text-[var(--text-secondary)]">
              FIG. 00 // SCROLL TO UNTANGLE
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Prompt */}
      <div className="flex flex-col items-center justify-center gap-2 pt-4">
        <button
          type="button"
          onClick={() => scrollTo('#skills')}
          aria-label="Scroll to unravel yarn"
          className="flex flex-col items-center gap-2 text-[var(--text-secondary)] hover:text-isaacblue transition-colors group"
        >
          <div className="w-[1px] h-8 bg-gradient-to-b from-transparent via-isaacblue to-isaacblue/20" />
          <span className="font-mono text-[10px] tracking-[0.35em] uppercase flex items-center gap-1.5">
            SCROLL <FiArrowDown size={11} className="group-hover:translate-y-0.5 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
