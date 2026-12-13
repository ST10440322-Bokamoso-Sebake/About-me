import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowLeft, FiDownload, FiX, FiUser, FiBook, FiBriefcase,
  FiStar, FiCode, FiMail, FiPhone, FiGithub, FiInstagram, FiLinkedin
} from 'react-icons/fi';
import { FaTiktok } from 'react-icons/fa';

/* ───────────────────────────────────────────
   Resume Content Data
─────────────────────────────────────────── */
const resumeData = {
  profile: {
    name: 'Bokamoso Sebake',
    title: 'Computer Science Student (Class of May 2027) · Developer · Creative',
    tagline: 'Building digital worlds one line at a time — with creativity, curiosity, and a whole lot of heart.',
    email: 'bokamoso27sebake@gmail.com',
    phone: '079 320 0067',
    github: 'https://github.com/ST10440322-Bokamoso-Sebake',
    linkedin: 'https://www.linkedin.com/in/bokamoso-sebake',
    instagram: 'https://www.instagram.com/bokamoso1127?igsh=aHA4dDkzem1tbHhu',
    tiktok: 'https://www.tiktok.com/@rainbow27ghost',
    whatsapp: 'https://wa.me/27793200067',
  },
  education: [
    {
      degree: 'Bachelor of Computer Science in Application Development',
      institution: 'Emeris University',
      period: '2023 – May 2027 (Expected)',
      status: 'Graduating May 2027',
      highlights: [
        'Expected Graduation: May 2027',
        'Former Student Head of IT (elected student leadership role)',
        'Focus areas: Application Development, Systems Architecture, Game Dev & Full-Stack',
        'Organised student IT initiatives, peer mentorship, and workshops',
      ],
    },
  ],
  experience: [
    {
      title: 'Student Head of IT',
      org: 'Emeris University',
      period: '2024 – 2026',
      type: 'Former Leadership',
      color: '#E91E8C',
      bullets: [
        'Led technology strategy and initiatives for the student IT community',
        'Mentored peers in programming, web development, and problem-solving',
        'Organised hackathons, coding sessions, and student tech events',
        'Served as a bridge between students and academic IT needs',
      ],
    },
    {
      title: 'Project Lead — Digital Platform Alternatives',
      org: 'Patch-Up SA',
      period: '2026 – Present',
      type: 'Collaboration',
      color: '#A855F7',
      bullets: [
        'Spearheading sprint cycles to design and prototype digital platform alternatives',
        'Architecting a volunteer donation portal and Graduate Development Programme tracker',
        'Collaborating with cross-functional stakeholders on agile delivery',
      ],
    },
    {
      title: 'Full-Stack & Mobile Developer',
      org: 'Independent & Personal Builds',
      period: '2024 – Present',
      type: 'Projects',
      color: '#C084FC',
      bullets: [
        'Built Imela Projects electrical solutions platform (React, Vercel)',
        'Engineered Global Logistic Management System (ASP.NET Core MVC, EF Core, SQL Server)',
        'Developed Hybrid Virtual Pet & Match-3 Android game (Kotlin, Android Room)',
        'Founded BokaMarket & Boka\'s Yarn Market (ASP.NET/Blazor & Next.js)',
      ],
    },
    {
      title: 'Game Developer',
      org: 'Fusion Studio GameForge',
      period: '2024 – Present',
      type: 'Collaboration',
      color: '#F472B6',
      bullets: [
        'Co-developed Collision Point — 3D deep-space runner (Godot 4.6)',
        'Implemented procedural generation and adaptive difficulty',
        'Collaborated in a team using version control (Git)',
        'Handled 3D graphics and GDScript game logic',
      ],
    },
    {
      title: 'Voice Member & Leader',
      org: 'EMCCA Voice Ensemble',
      period: '2023 – Present',
      type: 'Arts',
      color: '#E8A598',
      bullets: [
        'Performs in university vocal ensemble',
        'Leads vocal section rehearsals and coordination',
        'Represents creative voice in academic community',
        'Performs at events and cultural showcases',
      ],
    },
  ],
  skills: {
    technical: [
      { name: 'JavaScript / TypeScript', level: 85 },
      { name: 'React & Next.js', level: 84 },
      { name: 'HTML & CSS / Tailwind', level: 90 },
      { name: 'C# / ASP.NET Core & Blazor', level: 76 },
      { name: 'Kotlin & Android Room', level: 74 },
      { name: 'SQL Server & EF Core', level: 75 },
      { name: 'Godot / GDScript', level: 72 },
      { name: 'Git & GitHub', level: 82 },
    ],
    soft: ['Leadership', 'Team Mentoring', 'Creative Problem Solving', 'Agile / Scrum Delivery', 'Public Speaking', 'Adaptability', 'Collaboration', 'Time Management'],
    tools: ['VS Code', 'Figma', 'Vercel', 'Netlify', 'GitHub', 'Godot Engine', 'Docker', 'Supabase'],
  },
  projects: [
    { title: 'Binary Breakout', subtitle: 'Educational Game', tech: 'JS · Canvas', link: 'https://binarybreakout.netlify.app/', color: '#E91E8C' },
    { title: 'Collision Point', subtitle: '3D Space Runner', tech: 'Godot 4.6 · GDScript', color: '#A855F7' },
    { title: 'Imela Projects', subtitle: 'Client Website', tech: 'React · Vercel', link: 'https://imela-projects.vercel.app/', color: '#C084FC' },
    { title: 'BokaMarket', subtitle: 'E-Commerce Platform', tech: 'ASP.NET · Blazor · C#', link: 'https://bym-xi.vercel.app', color: '#E8A598' },
    { title: 'Global Logistic System', subtitle: 'Enterprise Portal', tech: 'ASP.NET Core · SQL Server', color: '#FF6B9D' },
    { title: 'Virtual Pet & Match-3', subtitle: 'Hybrid Mobile App', tech: 'Kotlin · Android Room', color: '#F9A8D4' },
    { title: "Boka's Yarn Market", subtitle: 'Full-Stack Store', tech: 'Next.js · Clerk · Supabase', color: '#DDD6FE' },
    { title: 'Library System', subtitle: 'Desktop Application', tech: 'Database · GUI · REST API', color: '#C084FC' },
  ],
};

/* ───────────────────────────────────────────
   Navigation Stations (Bruno Simon style)
─────────────────────────────────────────── */
const stations = [
  { id: 'profile', label: 'About Me', icon: FiUser, x: '50%', y: '42%', color: '#FF6B9D', glow: 'rgba(255,107,157,0.5)' },
  { id: 'education', label: 'Education', icon: FiBook, x: '22%', y: '28%', color: '#C084FC', glow: 'rgba(192,132,252,0.5)' },
  { id: 'experience', label: 'Experience', icon: FiBriefcase, x: '78%', y: '28%', color: '#E8A598', glow: 'rgba(232,165,152,0.5)' },
  { id: 'skills', label: 'Skills', icon: FiStar, x: '25%', y: '65%', color: '#F9A8D4', glow: 'rgba(249,168,212,0.5)' },
  { id: 'projects', label: 'Projects', icon: FiCode, x: '75%', y: '65%', color: '#DDD6FE', glow: 'rgba(221,214,254,0.5)' },
];

/* ───────────────────────────────────────────
   Canvas Particle System
─────────────────────────────────────────── */
function initParticles(canvas) {
  const W = canvas.width;
  const H = canvas.height;

  const stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.8 + 0.3,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.005,
    color: Math.random() > 0.5 ? '#FFB3C6' : '#DDD6FE',
  }));

  const petals = Array.from({ length: 22 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H - H,
    vx: (Math.random() - 0.5) * 0.6,
    vy: Math.random() * 0.8 + 0.4,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.03,
    size: Math.random() * 10 + 6,
    opacity: Math.random() * 0.6 + 0.3,
    color: ['#FFB3C6', '#FF6B9D', '#F9A8D4', '#E8A598', '#C084FC'][Math.floor(Math.random() * 5)],
  }));

  return { stars, petals, sparkles: [] };
}

function drawPetal(ctx, x, y, size, rot, color, opacity) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = opacity;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.8, -size * 0.5, size * 0.8, size * 0.5, 0, size * 0.3);
  ctx.bezierCurveTo(-size * 0.8, size * 0.5, -size * 0.8, -size * 0.5, 0, -size);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/* ───────────────────────────────────────────
   Section Content Components
─────────────────────────────────────────── */
const ProfileSection = () => (
  <div className="space-y-6">
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center text-white text-2xl font-bold font-serif shrink-0 shadow-lg shadow-purple-500/30">
        BS
      </div>
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <h3 className="text-2xl font-bold text-white font-serif">{resumeData.profile.name}</h3>
          <span className="inline-block px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-400/30 rounded-full text-xs font-bold tracking-wide">
            CLASS OF MAY 2027
          </span>
        </div>
        <p className="text-purple-300 font-medium mt-1">{resumeData.profile.title}</p>
        <p className="text-gray-400 text-sm mt-2 italic leading-relaxed max-w-md">{resumeData.profile.tagline}</p>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
      {[
        { icon: FiMail, label: resumeData.profile.email, href: `mailto:${resumeData.profile.email}` },
        { icon: FiPhone, label: resumeData.profile.phone, href: `tel:+27793200067` },
        { icon: FiGithub, label: 'GitHub Portfolio', href: resumeData.profile.github },
        { icon: FiLinkedin, label: 'LinkedIn Profile', href: resumeData.profile.linkedin },
        { icon: FiInstagram, label: '@bokamoso1127', href: resumeData.profile.instagram },
        { icon: FaTiktok, label: '@rainbow27ghost', href: resumeData.profile.tiktok },
      ].map((item, i) => (
        <a key={i} href={item.href} target={item.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer"
          className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-purple-500/10 border border-white/10 hover:border-purple-400/40 transition-all group">
          <item.icon className="text-purple-400 shrink-0" size={16} />
          <span className="text-gray-300 text-sm group-hover:text-purple-300 transition-colors truncate">{item.label}</span>
        </a>
      ))}
    </div>
  </div>
);

const EducationSection = () => (
  <div className="space-y-6">
    {resumeData.education.map((edu, i) => (
      <div key={i} className="relative">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400/30 flex items-center justify-center shrink-0">
            <FiBook className="text-purple-400" size={20} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-white font-bold font-serif text-lg">{edu.degree}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/30">{edu.status}</span>
            </div>
            <p className="text-purple-300 font-medium">{edu.institution}</p>
            <p className="text-gray-500 text-sm mt-1">{edu.period}</p>
            <ul className="mt-4 space-y-2">
              {edu.highlights.map((h, j) => (
                <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                  <span className="text-purple-400 mt-1 shrink-0">✦</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const ExperienceSection = () => (
  <div className="space-y-5">
    {resumeData.experience.map((exp, i) => (
      <div key={i} className="rounded-xl p-4 bg-white/5 border border-white/10 hover:border-purple-400/20 transition-all">
        <div className="flex items-start gap-3">
          <div className="w-2 h-full min-h-[48px] rounded-full shrink-0 mt-1" style={{ background: exp.color }} />
          <div className="flex-1">
            <div className="flex flex-wrap justify-between items-start gap-2">
              <div>
                <h3 className="text-white font-bold font-serif">{exp.title}</h3>
                <p className="text-sm font-medium mt-0.5" style={{ color: exp.color }}>{exp.org}</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-500">{exp.period}</span>
                <span className="block text-xs px-2 py-0.5 rounded-full border mt-1" style={{ color: exp.color, borderColor: exp.color + '40' }}>{exp.type}</span>
              </div>
            </div>
            <ul className="mt-3 space-y-1">
              {exp.bullets.map((b, j) => (
                <li key={j} className="text-gray-400 text-xs flex items-start gap-2">
                  <span style={{ color: exp.color }} className="mt-0.5 shrink-0">›</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const SkillsSection = () => (
  <div className="space-y-6">
    <div>
      <h3 className="text-purple-300 font-semibold text-sm uppercase tracking-widest mb-4">Technical Skills</h3>
      <div className="space-y-3">
        {resumeData.skills.technical.map((skill, i) => (
          <div key={i}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-300">{skill.name}</span>
              <span className="text-purple-400 font-medium">{skill.level}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #E91E8C, #A855F7)' }}
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
    <div>
      <h3 className="text-purple-300 font-semibold text-sm uppercase tracking-widest mb-3">Soft Skills</h3>
      <div className="flex flex-wrap gap-2">
        {resumeData.skills.soft.map((s, i) => (
          <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-400/25">{s}</span>
        ))}
      </div>
    </div>
    <div>
      <h3 className="text-fuchsia-300 font-semibold text-sm uppercase tracking-widest mb-3">Tools & Platforms</h3>
      <div className="flex flex-wrap gap-2">
        {resumeData.skills.tools.map((t, i) => (
          <span key={i} className="text-xs px-3 py-1.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-400/25">{t}</span>
        ))}
      </div>
    </div>
  </div>
);

const ProjectsSection = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
    {resumeData.projects.map((proj, i) => (
      <div key={i} className="rounded-xl p-4 bg-white/5 border border-white/10 hover:border-purple-400/30 transition-all group relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5" style={{ background: proj.color }} />
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-white font-bold text-sm group-hover:text-purple-300 transition-colors">{proj.title}</h4>
            <p className="text-gray-500 text-xs mt-0.5">{proj.subtitle}</p>
          </div>
          {proj.link && (
            <a href={proj.link} target="_blank" rel="noopener noreferrer"
              className="text-gray-600 hover:text-purple-400 transition-colors">
              <FiCode size={14} />
            </a>
          )}
        </div>
        <div className="mt-2">
          <span className="text-xs px-2 py-0.5 rounded-full border" style={{ color: proj.color, borderColor: proj.color + '40' }}>{proj.tech}</span>
        </div>
      </div>
    ))}
  </div>
);

const SECTION_CONTENT = {
  profile: { title: 'About Me', component: <ProfileSection />, color: '#FF6B9D' },
  education: { title: 'Education', component: <EducationSection />, color: '#C084FC' },
  experience: { title: 'Experience', component: <ExperienceSection />, color: '#E8A598' },
  skills: { title: 'Skills', component: <SkillsSection />, color: '#F9A8D4' },
  projects: { title: 'Projects', component: <ProjectsSection />, color: '#DDD6FE' },
};

/* ───────────────────────────────────────────
   Main Component
─────────────────────────────────────────── */
const InteractiveResume = () => {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const [entered, setEntered] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [hoveredStation, setHoveredStation] = useState(null);
  const [cvDropdownOpen, setCvDropdownOpen] = useState(false);

  /* ── Canvas Animation ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particlesRef.current = initParticles(canvas);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      // Add sparkle on move
      if (particlesRef.current && Math.random() > 0.85) {
        particlesRef.current.sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 30,
          y: e.clientY + (Math.random() - 0.5) * 30,
          r: Math.random() * 3 + 1,
          life: 1,
          color: ['#FFB3C6', '#E91E8C', '#C084FC', '#DDD6FE'][Math.floor(Math.random() * 4)],
        });
      }
    };
    window.addEventListener('mousemove', onMouseMove);

    const animate = () => {
      animRef.current = requestAnimationFrame(animate);
      const p = particlesRef.current;
      if (!p) return;
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      // Background
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0C0914');
      bg.addColorStop(0.5, '#130920');
      bg.addColorStop(1, '#0C0914');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Stars
      p.stars.forEach(s => {
        s.phase += s.speed;
        const opacity = (Math.sin(s.phase) + 1) / 2 * 0.7 + 0.1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Petals
      p.petals.forEach(pet => {
        pet.x += pet.vx + Math.sin(pet.y * 0.01) * 0.3;
        pet.y += pet.vy;
        pet.rot += pet.rotSpeed;
        if (pet.y > H + 20) {
          pet.y = -20;
          pet.x = Math.random() * W;
          pet.opacity = Math.random() * 0.5 + 0.3;
        }
        drawPetal(ctx, pet.x, pet.y, pet.size, pet.rot, pet.color, pet.opacity);
      });

      // Sparkles
      p.sparkles = p.sparkles.filter(s => s.life > 0);
      p.sparkles.forEach(s => {
        s.life -= 0.05;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Subtle glow around mouse
      if (entered) {
        const grd = ctx.createRadialGradient(mouseRef.current.x, mouseRef.current.y, 0, mouseRef.current.x, mouseRef.current.y, 120);
        grd.addColorStop(0, 'rgba(233,30,140,0.06)');
        grd.addColorStop(1, 'transparent');
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, W, H);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [entered]);

  const openSection = useCallback((id) => setActiveSection(id), []);
  const closeSection = useCallback(() => setActiveSection(null), []);

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden select-none" style={{ fontFamily: 'Quicksand, Inter, sans-serif' }}>

      {/* ── Canvas Background ── */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }} />

      {/* ── Top Navigation Bar ── */}
      <div className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center px-3 sm:px-6 py-3 sm:py-4 gap-2">
        <Link to="/"
          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-purple-300 hover:text-white border border-purple-500/30 hover:border-purple-400 bg-black/30 backdrop-blur-md transition-all hover:bg-purple-500/10 whitespace-nowrap">
          <FiArrowLeft size={15} /> Back to Portfolio
        </Link>

        {/* CV Download */}
        <div className="relative">
          <button
            onClick={() => setCvDropdownOpen(!cvDropdownOpen)}
            onBlur={() => setTimeout(() => setCvDropdownOpen(false), 150)}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white border border-purple-400/50 bg-black/30 backdrop-blur-md hover:bg-purple-500/20 hover:border-purple-400 transition-all whitespace-nowrap"
          >
            <FiDownload size={14} /> Download CV
          </button>
          <AnimatePresence>
            {cvDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                className="absolute top-full right-0 mt-2 w-52 rounded-2xl overflow-hidden shadow-xl border border-purple-500/20 z-50"
                style={{ background: 'rgba(22, 15, 40, 0.95)', backdropFilter: 'blur(16px)' }}
              >
                <a href={`${process.env.PUBLIC_URL}/Bokamoso_Sebake_General_Resume.pdf`} download="Bokamoso_Sebake_CV.pdf"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-purple-500/20 hover:text-purple-300 transition-colors">
                  <span className="text-red-400 font-bold text-xs bg-red-900/40 px-1.5 py-0.5 rounded">PDF</span>
                  Download as PDF
                </a>
                <div className="border-t border-white/5" />
                <a href={`${process.env.PUBLIC_URL}/Bokamoso_Sebake_General.docx`} download="Bokamoso_Sebake_CV.docx"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-purple-500/20 hover:text-purple-300 transition-colors">
                  <span className="text-blue-400 font-bold text-xs bg-blue-900/40 px-1.5 py-0.5 rounded">DOCX</span>
                  Download as Word
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Intro Screen ── */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="absolute inset-0 z-40 flex flex-col items-center justify-center text-center px-6"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
          >
            {/* Decorative ring */}
            <motion.div
              className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full border border-purple-500/15"
              animate={{ rotate: 360, scale: [1, 1.05, 1] }}
              transition={{ rotate: { duration: 20, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity } }}
            />
            <motion.div
              className="absolute w-44 h-44 sm:w-64 sm:h-64 rounded-full border border-purple-500/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative z-10"
            >
              <div className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] sm:tracking-[0.4em] text-purple-400/70 uppercase mb-5 sm:mb-6">
                ✦ Interactive Resume ✦
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-2 sm:mb-3"
                style={{ fontFamily: 'Playfair Display, serif', textShadow: '0 0 60px rgba(233,30,140,0.3)' }}>
                Bokamoso
              </h1>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 sm:mb-8"
                style={{ fontFamily: 'Playfair Display, serif', background: 'linear-gradient(135deg, #FF6B9D, #C084FC)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Sebake
              </h1>

              <p className="text-gray-400 text-sm sm:text-lg mb-8 sm:mb-12 max-w-md mx-auto leading-relaxed">
                Computer Science Student · Class of May 2027 · Developer
              </p>

              <motion.button
                onClick={() => setEntered(true)}
                className="relative px-10 py-4 rounded-full font-bold text-white text-lg overflow-hidden group"
                style={{ background: 'linear-gradient(135deg, #E91E8C, #A855F7)' }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(233,30,140,0.5)' }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-10">✦ Enter My World</span>
              </motion.button>

              <p className="text-gray-600 text-sm mt-6">Click the glowing orbs to explore</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Navigation Station Map ── */}
      <AnimatePresence>
        {entered && (
          <motion.div
            className="absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            {/* Center label */}
            <motion.div
              className="absolute top-[15%] left-1/2 -translate-x-1/2 text-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-gray-500 text-sm tracking-widest uppercase">
                ✦ Click a station to explore ✦
              </p>
            </motion.div>

            {/* Stations */}
            {stations.map((station, i) => {
              const Icon = station.icon;
              const isHovered = hoveredStation === station.id;
              return (
                <motion.div
                  key={station.id}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ left: station.x, top: station.y }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1, type: 'spring', stiffness: 200 }}
                  onClick={() => openSection(station.id)}
                  onMouseEnter={() => setHoveredStation(station.id)}
                  onMouseLeave={() => setHoveredStation(null)}
                >
                  {/* Pulse rings */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `2px solid ${station.color}`, boxShadow: `0 0 20px ${station.glow}` }}
                    animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ border: `1px solid ${station.color}` }}
                    animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 + 0.5 }}
                  />

                  {/* Orb */}
                  <motion.div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center z-10"
                    style={{
                      background: `radial-gradient(circle at 35% 35%, ${station.color}80, ${station.color}20)`,
                      border: `2px solid ${station.color}60`,
                      boxShadow: isHovered ? `0 0 40px ${station.glow}, inset 0 0 20px ${station.color}30` : `0 0 20px ${station.glow}`,
                    }}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon size={22} style={{ color: station.color }} />
                  </motion.div>

                  {/* Label */}
                  <motion.p
                    className="absolute top-full mt-3 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-wide whitespace-nowrap text-center"
                    style={{ color: station.color }}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {station.label}
                  </motion.p>
                </motion.div>
              );
            })}

            {/* Decorative center element */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="w-32 h-32 rounded-full border border-purple-500/10"
                style={{ boxShadow: 'inset 0 0 30px rgba(233,30,140,0.05)' }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Section Panel (slide-in) ── */}
      <AnimatePresence>
        {activeSection && (
          <>
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 z-20 cursor-pointer"
              style={{ background: 'rgba(12, 9, 20, 0.6)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSection}
            />

            {/* Panel */}
            <motion.div
              className="absolute right-0 top-0 bottom-0 z-30 w-full max-w-lg overflow-y-auto"
              style={{
                background: 'rgba(19, 9, 32, 0.96)',
                backdropFilter: 'blur(20px)',
                borderLeft: `1px solid ${SECTION_CONTENT[activeSection]?.color}30`,
                boxShadow: `-20px 0 60px rgba(0,0,0,0.5)`,
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Panel header */}
              <div className="sticky top-0 z-10 flex justify-between items-center px-6 py-5 border-b border-white/5"
                style={{ background: 'rgba(19, 9, 32, 0.98)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-6 rounded-full" style={{ background: SECTION_CONTENT[activeSection]?.color }} />
                  <h2 className="text-xl font-bold text-white font-serif">{SECTION_CONTENT[activeSection]?.title}</h2>
                </div>
                <button onClick={closeSection}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all">
                  <FiX size={18} />
                </button>
              </div>

              {/* Section nav */}
              <div className="flex gap-2 px-6 pt-4 pb-2 overflow-x-auto">
                {stations.map(s => (
                  <button key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all whitespace-nowrap font-medium ${activeSection === s.id ? 'text-white' : 'text-gray-500 border-white/10 hover:border-purple-400/30 hover:text-gray-300'}`}
                    style={activeSection === s.id ? { background: s.color + '30', borderColor: s.color + '60', color: s.color } : {}}>
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="px-6 py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {SECTION_CONTENT[activeSection]?.component}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Bottom bar ── */}
      {entered && !activeSection && (
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          {stations.map(s => (
            <button key={s.id}
              onClick={() => openSection(s.id)}
              className="w-2 h-2 rounded-full transition-all hover:scale-150"
              style={{ background: s.color, boxShadow: `0 0 8px ${s.glow}` }}
              title={s.label}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default InteractiveResume;
