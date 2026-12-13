import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX, FiSun, FiMoon, FiDownload, FiChevronDown } from 'react-icons/fi';

const Header = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [cvDropdownOpen, setCvDropdownOpen] = useState(false);
  const cvRef = useRef(null);

  const navItems = [
    { num: '01', name: 'STACK', href: '#skills' },
    { num: '02', name: 'WORK', href: '#projects' },
    { num: '03', name: 'JOURNEY', href: '#journey' },
    { num: '04', name: 'ABOUT', href: '#about' },
    { num: '05', name: 'CONTACT', href: '#contact' },
  ];

  useEffect(() => {
    const sectionIds = ['#home', '#skills', '#projects', '#journey', '#about', '#contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.querySelector(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setCvDropdownOpen(false);
      }
    };

    const handleClickOutside = (e) => {
      if (cvRef.current && !cvRef.current.contains(e.target)) {
        setCvDropdownOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveSection(href);
    const element = document.querySelector(href);
    if (element) {
      const offset = 76;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#FAF7F2]/90 dark:bg-[#090610]/90 backdrop-blur-md border-[var(--border)] py-3'
          : 'bg-[#FAF7F2]/70 dark:bg-[#090610]/70 backdrop-blur-sm border-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-3 sm:px-6 md:px-10 flex justify-between items-center max-w-7xl gap-2">
        {/* Brand Terminal Tag */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-mono text-[11px] min-[375px]:text-xs sm:text-sm md:text-base font-bold tracking-wider flex items-center gap-1.5 sm:gap-2 text-[var(--text-primary)] hover:text-isaacblue transition-colors whitespace-nowrap shrink-0"
        >
          <span>[ BOKAMOSO.SEBAKE ]</span>
          <span className="inline-block w-2 sm:w-2.5 h-4 sm:h-5 bg-isaacblue animate-cursor" aria-hidden="true" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative font-mono text-xs tracking-widest py-1.5 transition-colors flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-isaacblue'
                }`}
              >
                <span className="text-isaacblue">{item.num}</span>
                <span>{item.name}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-isaacblue" />
                )}
              </a>
            );
          })}

          <Link
            to="/resume"
            className="font-mono text-xs tracking-widest px-3.5 py-2 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue text-[var(--text-primary)] transition-colors"
          >
            [ RESUME ]
          </Link>

          {/* CV Dropdown */}
          <div ref={cvRef} className="relative">
            <button
              type="button"
              onClick={() => setCvDropdownOpen(!cvDropdownOpen)}
              aria-label="Download CV"
              aria-expanded={cvDropdownOpen}
              className="font-mono text-xs tracking-widest px-3 py-2 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue text-[var(--text-secondary)] transition-colors flex items-center gap-1.5"
            >
              <FiDownload size={13} />
              <span>CV</span>
              <FiChevronDown size={13} className={`transition-transform ${cvDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {cvDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[var(--surface)] border border-[var(--border)] shadow-xl z-50">
                <a
                  href={`${process.env.PUBLIC_URL}/Bokamoso_Sebake_General_Resume.pdf`}
                  download="Bokamoso_Sebake_CV.pdf"
                  onClick={() => setCvDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] hover:bg-isaacblue/10 hover:text-isaacblue transition-colors"
                >
                  <span>Download PDF</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-isaacblue/15 text-isaacblue">PDF</span>
                </a>
                <div className="border-t border-[var(--border)]" />
                <a
                  href={`${process.env.PUBLIC_URL}/Bokamoso_Sebake_General.docx`}
                  download="Bokamoso_Sebake_CV.docx"
                  onClick={() => setCvDropdownOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 font-mono text-xs text-[var(--text-primary)] hover:bg-isaacblue/10 hover:text-isaacblue transition-colors"
                >
                  <span>Download Word</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/15 text-amber-600 dark:text-amber-400">DOCX</span>
                </a>
              </div>
            )}
          </div>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--text-primary)] hover:border-isaacblue hover:text-isaacblue transition-colors"
          >
            {theme === 'light' ? <FiMoon size={16} /> : <FiSun size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden w-9 h-9 border border-isaacblue bg-[var(--surface)] flex items-center justify-center text-isaacblue hover:bg-isaacblue hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer (sharp editorial style) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[var(--border)] bg-[#FAF7F2]/95 dark:bg-[#090610]/95 backdrop-blur-md max-h-[calc(100dvh-60px)] overflow-y-auto">
          <nav className="container mx-auto px-4 sm:px-5 py-4 flex flex-col gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`font-mono text-sm tracking-widest py-2.5 px-2 flex items-center gap-3 border-b border-[var(--border)]/50 ${
                    isActive ? 'text-isaacblue font-semibold' : 'text-[var(--text-primary)]'
                  }`}
                >
                  <span className="text-isaacblue">{item.num}</span>
                  <span>{item.name}</span>
                </a>
              );
            })}

            <div className="pt-3 flex flex-col gap-2">
              <Link
                to="/resume"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 border border-[var(--border)] hover:border-isaacblue text-center font-mono text-xs tracking-widest text-[var(--text-primary)]"
              >
                [ INTERACTIVE RESUME ]
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`${process.env.PUBLIC_URL}/Bokamoso_Sebake_General_Resume.pdf`}
                  download="Bokamoso_Sebake_CV.pdf"
                  className="py-2 border border-[var(--border)] text-center font-mono text-xs text-[var(--text-secondary)] hover:text-isaacblue"
                >
                  [ PDF CV ]
                </a>
                <a
                  href={`${process.env.PUBLIC_URL}/Bokamoso_Sebake_General.docx`}
                  download="Bokamoso_Sebake_CV.docx"
                  className="py-2 border border-[var(--border)] text-center font-mono text-xs text-[var(--text-secondary)] hover:text-isaacblue"
                >
                  [ DOCX CV ]
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
