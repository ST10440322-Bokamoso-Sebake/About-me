import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

const Header = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Interests', href: '#interests' },
    { name: 'Journey', href: '#journey' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm dark:shadow-none border-b border-gray-200 dark:border-gray-800 py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center max-w-7xl">
          <div className="flex items-center">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="text-xl md:text-2xl font-bold tracking-tighter flex items-center gap-2">
              <span className="bg-isaacblue text-white w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center font-bold">
                BS
              </span>
              <span className="hidden sm:block text-gray-900 dark:text-white">
                Bokamoso Sebake
              </span>
            </a>
          </div>

          <nav className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-isaacblue dark:text-gray-300 dark:hover:text-isaacblue transition-colors px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800/50"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-2 md:space-x-4">
            <button
              className="p-2 rounded-full text-gray-600 hover:text-isaacblue hover:bg-gray-100 dark:text-gray-300 dark:hover:text-isaacblue dark:hover:bg-gray-800 transition-colors"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FiMoon size={20} /> : <FiSun size={20} />}
            </button>

            <button
              className="md:hidden p-2 rounded-full text-gray-600 hover:text-isaacblue hover:bg-gray-100 dark:text-gray-300 dark:hover:text-isaacblue dark:hover:bg-gray-800 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          ></div>
          <div className="fixed top-0 right-0 h-full w-64 bg-white dark:bg-black shadow-2xl z-50 md:hidden transform transition-transform border-l border-gray-200 dark:border-gray-800">
            <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-800">
              <span className="font-bold text-gray-900 dark:text-white">Menu</span>
              <button
                className="p-2 text-gray-600 hover:text-isaacblue dark:text-gray-300 dark:hover:text-isaacblue transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <FiX size={24} />
              </button>
            </div>

            <nav className="flex flex-col p-4 space-y-2">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="text-base font-medium text-gray-600 hover:text-isaacblue dark:text-gray-300 dark:hover:text-isaacblue transition-colors px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
