import React from 'react';
import { FiHeart, FiInstagram, FiMail } from 'react-icons/fi';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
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

  const socialLinks = [
    { icon: <FiInstagram size={20} />, link: 'https://www.instagram.com/bokamoso1127?igsh=aHA4dDkzem1tbHhu', label: 'Instagram', hoverClass: 'hover:text-[#E4405F]' },
    { icon: <FaTiktok size={20} />, link: 'https://www.tiktok.com/@rainbow27ghost?_r=1&_t=ZS-92hyWZQZRIO', label: 'TikTok', hoverClass: 'hover:text-gray-900 dark:hover:text-white' },
    { icon: <FaWhatsapp size={20} />, link: 'https://wa.me/27793200067', label: 'WhatsApp', hoverClass: 'hover:text-[#25D366]' }
  ];

  return (
    <footer className="bg-white dark:bg-black border-t border-gray-100 dark:border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-isaacblue to-lavender mb-4">Bokamoso Sebake</h3>
            <p className="text-gray-900 dark:text-white font-medium mb-4">
              Student Head of IT | Computer Science | Voice Member & Leader
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm leading-relaxed">
              A passionate individual exploring the intersection of technology, creativity, and personal growth.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className={`w-10 h-10 rounded-full bg-gray-50 dark:bg-darkCard flex items-center justify-center text-gray-500 dark:text-gray-400 transition-colors ${social.hoverClass}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} onClick={(e) => handleNavClick(e, link.href)} className="text-gray-600 dark:text-gray-400 hover:text-isaacblue dark:hover:text-isaacblue transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Get In Touch</h4>
            <ul className="space-y-4 mb-6">
              <li>
                <a href="mailto:bokamoso27sebake@gmail.com" className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-isaacblue dark:hover:text-isaacblue transition-colors">
                  <FiMail size={18} />
                  <span className="text-sm">bokamoso27sebake@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+27793200067" className="flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-isaacblue dark:hover:text-isaacblue transition-colors">
                  <FaWhatsapp size={18} />
                  <span className="text-sm">079 320 0067</span>
                </a>
              </li>
            </ul>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="inline-block px-6 py-2 bg-isaacblue hover:bg-deepRose text-white rounded-lg font-medium transition-colors shadow-sm">
              Let's Chat
            </a>
          </div>

        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-400 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Bokamoso Sebake. All rights reserved.
          </p>
          <p className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
            Made with <FiHeart className="text-red-500 animate-pulse" /> and passion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
