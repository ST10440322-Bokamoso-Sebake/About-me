import React from 'react';

const items = [
  'REACT',
  'NEXT.JS',
  'TAILWIND_CSS',
  'C#',
  'ASP.NET_CORE',
  'BLAZOR',
  'KOTLIN',
  'ANDROID_ROOM',
  'SQL_SERVER',
  'SUPABASE',
  'GODOT_4.6',
  'GDSCRIPT',
  'TYPESCRIPT',
  'CROCHET_CRAFT',
  'GIT',
];

const TechMarquee = () => {
  const repeated = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 border-y border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-sm overflow-hidden py-3 select-none"
    >
      <div className="animate-marquee flex items-center gap-6">
        {repeated.map((item, idx) => (
          <span
            key={idx}
            className="font-mono text-xs tracking-[0.22em] text-[var(--text-secondary)] flex items-center gap-6 whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="text-isaacblue text-[10px]">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
