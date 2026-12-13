import React, { useState } from 'react';
import { FiMail, FiPhone, FiInstagram, FiGithub, FiLinkedin, FiSend, FiCheck, FiCopy } from 'react-icons/fi';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const contactCards = [
    {
      icon: FiMail,
      label: 'EMAIL',
      value: 'bokamoso27sebake@gmail.com',
      href: 'mailto:bokamoso27sebake@gmail.com',
    },
    {
      icon: FiPhone,
      label: 'PHONE / WHATSAPP',
      value: '079 320 0067',
      href: 'https://wa.me/27793200067',
    },
    {
      icon: FiGithub,
      label: 'GITHUB',
      value: 'ST10440322-Bokamoso-Sebake',
      href: 'https://github.com/ST10440322-Bokamoso-Sebake',
    },
  ];

  const socialLinks = [
    { icon: FiLinkedin, name: 'LinkedIn', handle: 'bokamoso-sebake', href: 'https://www.linkedin.com/in/bokamoso-sebake' },
    { icon: FiInstagram, name: 'Instagram', handle: '@bokamoso1127', href: 'https://www.instagram.com/bokamoso1127?igsh=aHA4dDkzem1tbHhu' },
    { icon: FaTiktok, name: 'TikTok', handle: '@rainbow27ghost', href: 'https://www.tiktok.com/@rainbow27ghost?_r=1&_t=ZS-92hyWZQZRIO' },
    { icon: FaWhatsapp, name: 'WhatsApp', handle: '079 320 0067', href: 'https://wa.me/27793200067' },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bokamoso27sebake@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:bokamoso27sebake@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative z-10 py-14 sm:py-20 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-isaacblue mb-3">
            / 05 — Contact
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)] mb-4">
            Get In Touch
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg max-w-2xl mx-auto">
            Currently focused on completing my Computer Science degree (graduating{' '}
            <strong className="text-[var(--text-primary)]">May 2027</strong>) rather than actively searching for work—but always glad to connect, exchange ideas, or chat about code and crochet!
          </p>
        </div>

        {/* Top 3 Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {contactCards.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="bg-[var(--surface)]/95 backdrop-blur-sm border border-[var(--border)] hover:border-isaacblue p-4 flex items-center gap-3.5 transition-colors group"
              >
                <div className="w-10 h-10 bg-isaacblue/15 border border-isaacblue/30 flex items-center justify-center text-isaacblue shrink-0 group-hover:bg-isaacblue group-hover:text-white transition-colors">
                  <Icon size={17} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[10px] tracking-widest text-[var(--text-secondary)] block">
                    {card.label}
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-primary)] truncate block">
                    {card.value}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Terminal Message Composer */}
        <div className="bg-[var(--surface)]/95 backdrop-blur-sm border border-[var(--border)] p-4 sm:p-6 md:p-8 mb-6 sm:mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 mb-6 font-mono text-xs">
            <span className="text-isaacblue font-semibold">boka@studio:~/compose$ send-note</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[var(--border)] hover:border-isaacblue text-[var(--text-secondary)] hover:text-isaacblue transition-colors"
            >
              {copied ? <FiCheck size={12} /> : <FiCopy size={12} />}
              {copied ? 'EMAIL COPIED' : 'COPY EMAIL'}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="font-mono text-xs text-isaacblue block mb-1.5">
                  &gt; NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 bg-[var(--background)] border border-[var(--border)] focus:border-isaacblue focus:outline-none text-sm text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="font-mono text-xs text-isaacblue block mb-1.5">
                  &gt; EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-[var(--background)] border border-[var(--border)] focus:border-isaacblue focus:outline-none text-sm text-[var(--text-primary)]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="font-mono text-xs text-isaacblue block mb-1.5">
                &gt; MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Say hello, share an idea, or chat about tech & crochet..."
                className="w-full px-3.5 py-2.5 bg-[var(--background)] border border-[var(--border)] focus:border-isaacblue focus:outline-none text-sm text-[var(--text-primary)] resize-y"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-isaacblue hover:bg-deepRose text-white font-mono text-xs font-semibold tracking-widest transition-colors flex items-center justify-center gap-2"
            >
              <span>[ SEND MESSAGE</span>
              <FiSend size={13} />
              <span>]</span>
            </button>
          </form>
        </div>

        {/* Socials Strip */}
        <div className="grid grid-cols-1 min-[380px]:grid-cols-2 sm:grid-cols-4 gap-3">
          {socialLinks.map((social) => {
            const SocialIcon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[var(--surface)]/90 border border-[var(--border)] hover:border-isaacblue p-3.5 flex items-center gap-3 transition-colors group"
              >
                <SocialIcon className="text-[var(--text-secondary)] group-hover:text-isaacblue transition-colors shrink-0" size={18} />
                <div className="min-w-0">
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)] block">
                    {social.name}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-secondary)] truncate block">
                    {social.handle}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
