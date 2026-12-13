import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-sm py-8">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 font-mono text-xs text-isaacblue mb-1">
            <span className="w-2 h-2 bg-isaacblue animate-pulse" />
            <span>SYSTEM ONLINE · CLASS OF MAY 2027</span>
          </div>
          <p className="font-mono text-[11px] sm:text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} Bokamoso Sebake — Computer Science &amp; Craft — end of spool_
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link
            to="/resume"
            className="px-3 h-9 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue font-mono text-xs flex items-center justify-center transition-colors"
          >
            [ RESUME ]
          </Link>
          <a
            href="https://github.com/ST10440322-Bokamoso-Sebake"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue flex items-center justify-center transition-colors"
          >
            <FiGithub size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/bokamoso-sebake"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue flex items-center justify-center transition-colors"
          >
            <FiLinkedin size={15} />
          </a>
          <a
            href="mailto:bokamoso27sebake@gmail.com"
            aria-label="Email"
            className="w-9 h-9 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue flex items-center justify-center transition-colors"
          >
            <FiMail size={15} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue flex items-center justify-center transition-colors"
          >
            <FiArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
