import React from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    name: 'Interface',
    items: [
      { code: 'RC', label: 'React' },
      { code: 'NX', label: 'Next.js' },
      { code: 'TS', label: 'TypeScript' },
      { code: 'JS', label: 'JavaScript' },
      { code: 'TW', label: 'Tailwind CSS' },
      { code: 'FM', label: 'Framer Motion' },
    ],
  },
  {
    name: 'Systems & Mobile',
    items: [
      { code: 'C#', label: 'C#' },
      { code: '.N', label: 'ASP.NET Core' },
      { code: 'BZ', label: 'Blazor' },
      { code: 'KT', label: 'Kotlin' },
      { code: 'RM', label: 'Android Room' },
      { code: 'GF', label: 'GoF Patterns' },
    ],
  },
  {
    name: 'Data & Cloud',
    items: [
      { code: 'SQ', label: 'SQL Server' },
      { code: 'EF', label: 'EF Core' },
      { code: 'SB', label: 'Supabase' },
      { code: 'VC', label: 'Vercel & Netlify' },
    ],
  },
  {
    name: 'Games & Craft',
    items: [
      { code: 'GD', label: 'Godot 4.6' },
      { code: 'GS', label: 'GDScript' },
      { code: 'CV', label: 'HTML5 Canvas' },
      { code: 'CR', label: 'Crochet Design' },
    ],
  },
  {
    name: 'Leadership & Process',
    items: [
      { code: 'AG', label: 'Agile / Scrum' },
      { code: 'GT', label: 'Git & GitHub' },
      { code: 'PM', label: 'Peer Mentoring' },
      { code: 'PS', label: 'Public Speaking' },
    ],
  },
];

const Skills = () => {
  let runningIndex = 0;

  return (
    <section id="skills" className="relative z-10 py-14 sm:py-20 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-isaacblue mb-3">
            / 01 — Stack
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Skills &amp; Technologies
            </h2>
            <p className="font-mono text-[11px] sm:text-xs text-[var(--text-secondary)]">
              24 CAPABILITIES INDEXED · CODE + CRAFT
            </p>
          </div>
        </div>

        {/* Categorized Numbered Grid */}
        <div className="space-y-8 sm:space-y-10">
          {skillGroups.map((group) => (
            <div key={group.name}>
              <div className="flex items-center gap-3 mb-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[var(--text-primary)] font-semibold">
                  {group.name}
                </h3>
                <span className="font-mono text-xs text-isaacblue shrink-0">
                  [ {String(group.items.length).padStart(2, '0')} ]
                </span>
                <div className="flex-1 h-[1px] bg-[var(--border)]" />
              </div>

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5 sm:gap-3">
                {group.items.map((skill, idx) => {
                  runningIndex += 1;
                  const numStr = String(runningIndex).padStart(2, '0');
                  return (
                    <motion.div
                      key={skill.label}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, delay: idx * 0.04 }}
                      className="group bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] hover:border-isaacblue p-3 sm:p-4 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between min-h-[92px] sm:min-h-[112px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[var(--text-secondary)] group-hover:text-isaacblue transition-colors">
                          {numStr}
                        </span>
                        <span className="font-mono text-xs font-bold px-1.5 py-0.5 border border-[var(--border)] text-isaacblue bg-isaacblue/5">
                          {skill.code}
                        </span>
                      </div>

                      <p className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] mt-3 sm:mt-4 break-words">
                        {skill.label}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
