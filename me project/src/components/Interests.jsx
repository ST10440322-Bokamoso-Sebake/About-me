import React from 'react';
import { FiCode, FiHeart, FiCamera, FiMusic, FiBookOpen, FiCoffee } from 'react-icons/fi';
import { motion } from 'framer-motion';

const interests = [
  {
    icon: FiCode,
    title: 'Programming',
    description: 'Exploring new languages, game logic, and creative systems that solve real problems.',
  },
  {
    icon: FiHeart,
    title: 'Crochet',
    description: 'Handmade textile design and stitch patterns — the creative counterpart to clean software architecture.',
  },
  {
    icon: FiCamera,
    title: 'Photography',
    description: 'Capturing quiet details, product photography for BYM, and everyday visual stories.',
  },
  {
    icon: FiMusic,
    title: 'Music & Voice',
    description: 'Singing with EMCCA Voice Ensemble and finding inspiration across diverse genres.',
  },
  {
    icon: FiBookOpen,
    title: 'Reading',
    description: 'Books on technology, personal growth, design craft, and imaginative storytelling.',
  },
  {
    icon: FiCoffee,
    title: 'Coffee & Cafés',
    description: 'A warm cup beside a laptop or crochet hook — one of my favorite simple rituals.',
  },
];

const personalFacts = [
  'Animal lover — I have a soft spot for all kinds of animals',
  'Always curious — constantly picking up new ideas and skills',
  'Creative problem solver — bridging handmade craft and code',
  'Balance seeker — prioritizing healthy rhythms while finishing my degree',
];

const Interests = () => {
  return (
    <section id="interests" className="relative z-10 py-12 sm:py-16 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-isaacblue font-semibold">
            {'// '}Beyond Code — Interests &amp; Hobbies
          </span>
          <div className="flex-1 h-[1px] bg-[var(--border)]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {interests.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] hover:border-isaacblue p-5 transition-all group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 border border-[var(--border)] bg-isaacblue/10 flex items-center justify-center text-isaacblue group-hover:bg-isaacblue group-hover:text-white transition-colors">
                    <Icon size={17} />
                  </div>
                  <h3 className="font-bold text-base text-[var(--text-primary)]">{item.title}</h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] p-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-isaacblue mb-4">
            QUICK FACTS // PERSONAL NOTES
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {personalFacts.map((fact) => (
              <div
                key={fact}
                className="flex items-center gap-3 p-3 border border-[var(--border)] bg-[var(--background)]/60 text-sm text-[var(--text-primary)]"
              >
                <span className="font-mono text-isaacblue font-bold">✦</span>
                <span>{fact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Interests;
