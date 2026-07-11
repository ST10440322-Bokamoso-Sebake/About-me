import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiInstagram } from 'react-icons/fi';
import { FaFacebook, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Contact = () => {
  const contactInfo = [
    {
      icon: <FiMail size={24} />,
      title: 'Email',
      value: 'bokamoso27sebake@gmail.com',
      link: 'mailto:bokamoso27sebake@gmail.com',
      colorClass: 'text-blue-500 bg-blue-50 dark:bg-blue-900/30'
    },
    {
      icon: <FiPhone size={24} />,
      title: 'Phone / WhatsApp',
      value: '079 320 0067',
      link: 'tel:+27793200067',
      colorClass: 'text-green-500 bg-green-50 dark:bg-green-900/30'
    },
    {
      icon: <FiMapPin size={24} />,
      title: 'Location',
      value: 'Midrand, South Africa',
      link: '#',
      colorClass: 'text-red-500 bg-red-50 dark:bg-red-900/30'
    }
  ];

  const socialLinks = [
    {
      icon: <FiInstagram size={24} />,
      name: 'Instagram',
      handle: '@bokamoso1127',
      link: 'https://www.instagram.com/bokamoso1127?igsh=aHA4dDkzem1tbHhu',
      hoverClass: 'hover:text-[#E4405F]'
    },
    {
      icon: <FaTiktok size={24} />,
      name: 'TikTok',
      handle: '@rainbow27ghost',
      link: 'https://www.tiktok.com/@rainbow27ghost?_r=1&_t=ZS-92hyWZQZRIO',
      hoverClass: 'hover:text-gray-900 dark:hover:text-white'
    },
    {
      icon: <FaFacebook size={24} />,
      name: 'Facebook',
      handle: 'Bokamoso Sebake',
      link: 'https://facebook.com/bokasyarnmarket',
      hoverClass: 'hover:text-[#1877F2]'
    },
    {
      icon: <FaWhatsapp size={24} />,
      name: 'WhatsApp',
      handle: '079 320 0067',
      link: 'https://wa.me/27793200067',
      hoverClass: 'hover:text-[#25D366]'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-dark">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-4">Get In Touch</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            I'd love to hear from you! Whether you want to chat, collaborate, or just say hello.
          </p>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-black rounded-3xl p-8 md:p-12 border border-gray-100 dark:border-gray-800 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-isaacblue to-blue-600 mb-6">Contact Information</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                Feel free to reach out through any of these channels. I typically respond within 24 hours.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-darkCard transition-colors group"
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                  >
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${item.colorClass}`}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm group-hover:text-isaacblue transition-colors">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">Follow Me</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-darkCard border border-gray-100 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-all group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className={`text-gray-500 dark:text-gray-400 transition-colors ${social.hoverClass}`}>
                      {social.icon}
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-gray-900 dark:text-white">{social.name}</span>
                      <span className="block text-xs text-gray-500 dark:text-gray-400">{social.handle}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
