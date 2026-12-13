import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGitCommit, FiGitBranch, FiCpu, FiCode, FiMusic, FiBriefcase, FiHeart, FiAward } from 'react-icons/fi';

const commits = [
  {
    hash: '27may27',
    branch: 'HEAD -> class-of-may-2027',
    period: 'Present – May 2027',
    title: 'Road to Graduation — BSc Computer Science',
    org: 'Emeris University',
    status: 'ACTIVE',
    branchColor: '#7C3AED',
    file: 'degree-progress.md',
    bullets: [
      'Pursuing Bachelor of Computer Science in Application Development (graduating May 2027)',
      'Intentionally focused on academic excellence and personal software & craft projects',
      'Not actively searching for work while finishing final degree milestones',
      'Building full-stack, mobile, and game projects at a sustainable creative pace',
    ],
    tags: ['BSc Computer Science', 'May 2027', 'Application Development'],
  },
  {
    hash: 'f402a19',
    branch: 'former-head-of-it',
    period: '2024 – 2026 (Term Completed)',
    title: 'Student Head of IT (Former)',
    org: 'Emeris University',
    status: 'COMPLETED',
    branchColor: '#D97706',
    file: 'leadership-term.md',
    bullets: [
      'Previously served as elected Student Head of IT in Computer Science',
      'Led student-driven technology initiatives, hackathons, and coding workshops',
      'Mentored peers in programming, web development, and problem-solving',
      'Concluded tenure cleanly to focus on final-year studies toward May 2027 graduation',
    ],
    tags: ['Former Student Head of IT', 'Peer Mentorship', 'Workshops'],
  },
  {
    hash: '9c81e04',
    branch: 'patch-up-sa',
    period: '2026 – Present',
    title: 'Project Lead — Digital Platform Alternatives',
    org: 'Patch-Up SA',
    status: 'COLLABORATION',
    branchColor: '#A855F7',
    file: 'sprint-delivery.md',
    bullets: [
      'Spearheaded agile sprint cycles to design and prototype digital platform alternatives',
      'Collaborated on a volunteer donation portal and Graduate Development Programme tracker',
      'Aligned technical architecture with real stakeholder and NGO workflows',
    ],
    tags: ['Agile Sprints', 'Prototyping', 'Architecture'],
  },
  {
    hash: '7b33d12',
    branch: 'bym-studio',
    period: '2024 – Present',
    title: "Founder & Developer — Boka's Yarn Market & Client Builds",
    org: "Boka's Yarn Market · Imela Projects",
    status: 'CREATIVE + WEB',
    branchColor: '#E879F9',
    file: 'independent-builds.md',
    bullets: [
      'Established independent slow-fashion crochet brand with custom digital product catalog',
      'Built production web platforms including Imela Projects (React, Vercel) and BokaMarket',
      'Blended product photography, storefront UX, and full-stack implementation',
    ],
    tags: ['React', 'Next.js', 'ASP.NET / Blazor', 'Crochet'],
  },
  {
    hash: '5e19b88',
    branch: 'gameforge',
    period: '2024 – Present',
    title: 'Game Developer & EMCCA Voice Leader',
    org: 'Fusion Studio GameForge · EMCCA Voice',
    status: 'ARTS + GAMES',
    branchColor: '#C084FC',
    file: 'collision-point.md',
    bullets: [
      'Co-developed Collision Point, a 3D procedural deep-space runner in Godot 4.6',
      'Implemented adaptive difficulty and GDScript gameplay mechanics via Git collaboration',
      'Performed and led vocal section rehearsals as an EMCCA Voice ensemble member',
    ],
    tags: ['Godot 4.6', 'GDScript', 'EMCCA Voice'],
  },
  {
    hash: '1a00c01',
    branch: 'origin',
    period: '2019 – 2023',
    title: 'Crochet Origins & University Enrollment',
    org: 'Self-Taught Craft · Emeris University',
    status: 'ORIGIN',
    branchColor: '#9CA3AF',
    file: 'foundations.md',
    bullets: [
      'Started crochet in 2019 — developing patience, pattern logic, and tactile precision',
      'Self-taught early programming concepts from 2020–2022 across web and storytelling',
      'Enrolled in Computer Science at Emeris University in 2023',
    ],
    tags: ['Crochet (2019)', 'Self-Taught Code', 'Emeris 2023'],
  },
];

const organizations = [
  {
    name: 'Emeris University',
    role: 'BSc Computer Science (May 2027) · Former Student Head of IT',
    icon: FiCpu,
  },
  {
    name: 'Fusion Studio GameForge',
    role: 'Game Developer — Collision Point',
    icon: FiCode,
  },
  {
    name: 'EMCCA Voice Ensemble',
    role: 'Voice Member & Section Leader',
    icon: FiMusic,
  },
  {
    name: 'Patch-Up SA',
    role: 'Project Lead — Digital Platform Alternatives',
    icon: FiBriefcase,
  },
  {
    name: "Boka's Yarn Market",
    role: 'Founder & Creative Director',
    icon: FiHeart,
  },
  {
    name: 'Imela Projects',
    role: 'Web Developer — Electrical Solutions Platform',
    icon: FiAward,
  },
];

const Journey = () => {
  const [selectedHash, setSelectedHash] = useState(commits[0].hash);
  const activeCommit = commits.find((c) => c.hash === selectedHash) || commits[0];

  return (
    <section id="journey" className="relative z-10 py-14 sm:py-20 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-isaacblue mb-3">
            / 03 — Career &amp; Academic Log
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Journey &amp; Experience
            </h2>
            <p className="font-mono text-[11px] sm:text-xs text-[var(--text-secondary)]">
              git log --graph --all · {commits.length} COMMITS
            </p>
          </div>
        </div>

        {/* Git Log Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mb-12 sm:mb-14">
          {/* Left: Commit Graph */}
          <div className="lg:col-span-6 bg-[var(--surface)]/95 backdrop-blur-sm border border-[var(--border)] p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4 font-mono text-xs">
              <span className="flex items-center gap-2 text-isaacblue font-semibold">
                <FiGitBranch size={14} /> HEAD -&gt; class-of-may-2027
              </span>
              <span className="text-[var(--text-secondary)]">DEC 2026</span>
            </div>

            <div className="relative space-y-2">
              <div
                aria-hidden="true"
                className="absolute left-[13px] top-4 bottom-4 w-[2px] bg-[var(--border)]"
              />

              {commits.map((c) => {
                const isActive = c.hash === selectedHash;
                return (
                  <button
                    key={c.hash}
                    type="button"
                    onClick={() => setSelectedHash(c.hash)}
                    className={`relative w-full text-left pl-10 pr-3 py-3 border transition-all ${
                      isActive
                        ? 'border-isaacblue bg-isaacblue/10'
                        : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--background)]/60'
                    }`}
                  >
                    <span
                      className="absolute left-1.5 top-4 w-4 h-4 rounded-full border-2 flex items-center justify-center bg-[var(--surface)]"
                      style={{ borderColor: c.branchColor }}
                    >
                      {isActive && (
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: c.branchColor }}
                        />
                      )}
                    </span>

                    <div className="flex flex-wrap items-center gap-2 mb-1 font-mono text-[11px]">
                      <span className="text-isaacblue font-bold">{c.hash}</span>
                      <span
                        className="px-1.5 py-0.5 text-[10px] border"
                        style={{
                          color: c.branchColor,
                          borderColor: `${c.branchColor}55`,
                        }}
                      >
                        {c.branch}
                      </span>
                      <span className="text-[var(--text-secondary)] ml-auto">{c.period}</span>
                    </div>

                    <p className="font-semibold text-sm text-[var(--text-primary)]">{c.title}</p>
                    <p className="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {c.org}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Commit Diff Card with subtle 3D page turn */}
          <div className="lg:col-span-6 book-stage">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCommit.hash}
                initial={{ opacity: 0, rotateY: 22, transformOrigin: 'left center' }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -22 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="book-page h-full bg-[var(--surface)]/95 backdrop-blur-sm border border-[var(--border)] p-6 md:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 mb-5 font-mono text-xs">
                    <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                      <FiGitCommit className="text-isaacblue" size={15} />
                      commit <strong className="text-isaacblue">{activeCommit.hash}</strong>
                    </span>
                    <span className="px-2 py-0.5 border border-[var(--border)] text-[10px] tracking-widest text-[var(--text-primary)]">
                      {activeCommit.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-isaacblue mb-1">{activeCommit.org}</p>
                  <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-1">
                    {activeCommit.title}
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-secondary)] mb-6">
                    {activeCommit.period}
                  </p>

                  {/* Diff Block */}
                  <div className="border border-[var(--border)] bg-[var(--background)]/75 p-4 mb-6">
                    <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3 font-mono text-[11px] text-[var(--text-secondary)]">
                      <span>diff --git a/{activeCommit.file}</span>
                      <span className="text-isaacblue">+{activeCommit.bullets.length} -0</span>
                    </div>
                    <ul className="space-y-2.5">
                      {activeCommit.bullets.map((b, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-primary)] leading-relaxed"
                        >
                          <span className="font-mono text-isaacblue font-bold shrink-0">+</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)] block mb-2">
                    FILES / TAGS CHANGED
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeCommit.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] bg-[var(--background)]/60 text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Organizations Strip */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-primary)] font-semibold">
              Organizations &amp; Affiliations
            </h3>
            <div className="flex-1 h-[1px] bg-[var(--border)]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {organizations.map((org) => {
              const OrgIcon = org.icon;
              return (
                <div
                  key={org.name}
                  className="bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] hover:border-isaacblue p-4 transition-colors flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 border border-[var(--border)] bg-isaacblue/10 flex items-center justify-center text-isaacblue shrink-0">
                    <OrgIcon size={17} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[var(--text-primary)]">{org.name}</h4>
                    <p className="font-mono text-[11px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                      {org.role}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
