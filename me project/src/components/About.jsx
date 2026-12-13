import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import profilePhotoImage from '../assets/images/hero-image2.jpg';

const characteristics = [
  { param: 'Degree', value: 'BSc Computer Science (App Dev)', notes: 'Emeris University' },
  { param: 'Graduation', value: 'May 2027 (Expected)', notes: 'Currently studying' },
  { param: 'Past Leadership', value: 'Student Head of IT (2024–2026)', notes: 'Term completed' },
  { param: 'Work Status', value: 'Not actively job searching', notes: 'Focused on studies & builds' },
  { param: 'Idle Mode', value: 'Crochet, Animals & Coffee', notes: 'Creative recharge' },
];

const leftPins = [
  { num: 1, label: 'CS THEORY' },
  { num: 2, label: 'CURIOSITY' },
  { num: 3, label: 'CROCHET' },
  { num: 4, label: 'EMPATHY' },
];

const rightPins = [
  { num: 5, label: 'WEB APPS' },
  { num: 6, label: 'SYSTEMS' },
  { num: 7, label: 'GAMES' },
  { num: 8, label: 'ART + CRAFT', highlight: true },
];

const About = () => {
  return (
    <section id="about" className="relative z-10 py-14 sm:py-20 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-isaacblue mb-3">
            / 04 — About
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Creator Datasheet
          </h2>
        </div>

        {/* Datasheet Card (BS-27) */}
        <div className="bg-[var(--surface)]/95 backdrop-blur-sm border border-[var(--border)] shadow-xl">
          {/* Top Datasheet Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[var(--border)] bg-[var(--background)]/70 font-mono text-[11px] sm:text-xs">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span className="px-2 sm:px-2.5 py-1 bg-isaacblue text-white font-bold tracking-wider">
                BS-27
              </span>
              <span className="text-[var(--text-secondary)]">DATASHEET · REV 2026.12</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-isaacblue font-semibold">
                <span className="w-2 h-2 bg-isaacblue animate-pulse shrink-0" />
                STATUS: CLASS OF MAY 2027
              </span>
              <span className="hidden sm:inline text-[var(--text-secondary)]">MIDRAND, ZA</span>
            </div>
          </div>

          {/* Datasheet Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 p-4 sm:p-6 md:p-8">
            {/* Left Column: Description, Features, Operating Table */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-isaacblue font-bold mb-3">
                  1 // General Description
                </h3>
                <div className="space-y-3 text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
                  <p>
                    I am <strong className="text-[var(--text-primary)] font-semibold">Bokamoso Sebake</strong>, a
                    Computer Science undergraduate pursuing a{' '}
                    <strong className="text-[var(--text-primary)] font-semibold">
                      Bachelor of Computer Science in Application Development
                    </strong>{' '}
                    at Emeris University, with graduation scheduled for{' '}
                    <strong className="text-[var(--text-primary)] font-semibold">May 2027</strong>.
                  </p>
                  <p>
                    I previously served as the{' '}
                    <strong className="text-[var(--text-primary)] font-semibold">
                      Student Head of IT
                    </strong>{' '}
                    and have remained active as an{' '}
                    <strong className="text-[var(--text-primary)] font-semibold">
                      EMCCA Voice member
                    </strong>
                    . Today, I am stepping back from formal job hunting so I can focus deeply on completing my degree and crafting software, games, and handmade crochet projects.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-isaacblue font-bold mb-3">
                  2 // Core Traits
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[var(--text-primary)]">
                  {[
                    'Blends full-stack engineering with tactile handmade craft',
                    'Past student leadership & peer technical mentorship',
                    'Grounded, curious learner — loves animals & coffee',
                    'Focused on graduating strong in May 2027',
                  ].map((trait) => (
                    <li
                      key={trait}
                      className="flex items-start gap-2.5 p-2.5 border border-[var(--border)] bg-[var(--background)]/50"
                    >
                      <span className="w-2 h-2 bg-isaacblue mt-1.5 shrink-0" />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-isaacblue font-bold mb-3">
                  3 // Operating Characteristics
                </h3>
                <div className="border border-[var(--border)] overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border)] bg-[var(--background)]/80 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                        <th className="py-2.5 px-3">Parameter</th>
                        <th className="py-2.5 px-3">Value</th>
                        <th className="py-2.5 px-3 hidden sm:table-cell">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs md:text-sm divide-y divide-[var(--border)]">
                      {characteristics.map((row) => (
                        <tr key={row.param} className="hover:bg-[var(--background)]/40">
                          <td className="py-2.5 px-3 font-mono text-xs text-[var(--text-secondary)]">
                            {row.param}
                          </td>
                          <td className="py-2.5 px-3 font-semibold text-[var(--text-primary)]">
                            {row.value}
                            <span className="block sm:hidden font-mono text-[10px] font-normal text-[var(--text-secondary)] mt-0.5">
                              {row.notes}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 font-mono text-xs text-[var(--text-secondary)] hidden sm:table-cell">
                            {row.notes}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Right Column: Portrait Specimen + 8-Pin Craft-Tech Diagram */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {/* Portrait Specimen */}
              <div className="border border-[var(--border)] bg-[var(--background)]/60 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-[var(--text-secondary)] mb-3">
                  <span>FIG. 1 · PROFILE SPECIMEN</span>
                  <span className="text-isaacblue">BOKAMOSO SEBAKE</span>
                </div>
                <div className="relative aspect-square max-w-[260px] mx-auto border border-[var(--border)] overflow-hidden">
                  <img
                    src={profilePhotoImage}
                    alt="Bokamoso Sebake"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* 8-Pin Stitch / IC Configuration */}
              <div className="border border-[var(--border)] bg-[var(--background)]/60 p-4 sm:p-5 overflow-x-auto">
                <p className="font-mono text-[10px] tracking-widest text-[var(--text-secondary)] text-center mb-4">
                  FIG. 2 · CREATIVE-TECH PINOUT (TOP VIEW)
                </p>

                <div className="grid grid-cols-12 items-center gap-1.5 sm:gap-2 min-w-[260px]">
                  {/* IN Pins */}
                  <div className="col-span-4 space-y-2 sm:space-y-2.5 min-w-0">
                    {leftPins.map((pin) => (
                      <div key={pin.num} className="flex items-center justify-end gap-1 sm:gap-1.5 font-mono text-[9px] sm:text-[10px]">
                        <span className="text-[var(--text-secondary)] truncate">{pin.label}</span>
                        <span className="px-1 sm:px-1.5 py-0.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shrink-0">
                          {pin.num}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Center Chip Body */}
                  <div className="col-span-4 bg-[#140E24] dark:bg-black border border-isaacblue/60 text-white py-6 sm:py-8 px-1.5 sm:px-2 text-center flex flex-col items-center justify-center relative">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-isaacblue/60 mb-2" />
                    <span className="font-mono text-[11px] sm:text-xs font-bold tracking-widest text-lavender">
                      BS-27
                    </span>
                    <span className="font-mono text-[8px] sm:text-[9px] text-gray-400 mt-1">
                      MAY 2027
                    </span>
                  </div>

                  {/* OUT Pins */}
                  <div className="col-span-4 space-y-2 sm:space-y-2.5 min-w-0">
                    {rightPins.map((pin) => (
                      <div key={pin.num} className="flex items-center justify-start gap-1 sm:gap-1.5 font-mono text-[9px] sm:text-[10px]">
                        <span
                          className={`px-1 sm:px-1.5 py-0.5 border shrink-0 ${
                            pin.highlight
                              ? 'border-isaacblue bg-isaacblue text-white'
                              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
                          }`}
                        >
                          {pin.num}
                        </span>
                        <span
                          className={`truncate ${
                            pin.highlight ? 'text-isaacblue font-semibold' : 'text-[var(--text-secondary)]'
                          }`}
                        >
                          {pin.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border)] text-center font-mono text-[10px] text-[var(--text-secondary)]">
                  GND · COFFEE &amp; ANIMALS
                </div>
              </div>
            </div>
          </div>

          {/* Datasheet Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-t border-[var(--border)] bg-[var(--background)]/70 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://github.com/ST10440322-Bokamoso-Sebake"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue transition-colors"
              >
                <FiGithub size={13} /> GITHUB
              </a>
              <a
                href="https://www.linkedin.com/in/bokamoso-sebake"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue transition-colors"
              >
                <FiLinkedin size={13} /> LINKEDIN
              </a>
              <a
                href="mailto:bokamoso27sebake@gmail.com"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] hover:border-isaacblue hover:text-isaacblue transition-colors"
              >
                <FiMail size={13} /> EMAIL
              </a>
              <Link
                to="/resume"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-isaacblue text-white hover:bg-deepRose transition-colors"
              >
                INTERACTIVE RESUME
              </Link>
            </div>
            <span className="text-[var(--text-secondary)]">BS-27 · PAGE 1 OF 1</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
