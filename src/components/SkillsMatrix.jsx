import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../data/resume';

const ACCENT_MAP = {
  cyan: 'border-cyan-400/25 hover:border-cyan-400/60 bg-cyan-500/[0.04]',
  indigo: 'border-indigo-400/25 hover:border-indigo-400/60 bg-indigo-500/[0.04]',
  amber: 'border-amber-400/25 hover:border-amber-400/60 bg-amber-500/[0.04]',
};

const DOT_MAP = {
  cyan: 'bg-cyan-400',
  indigo: 'bg-indigo-400',
  amber: 'bg-amber-400',
};

export default function SkillsMatrix() {
  const [selected, setSelected] = useState('all');

  const filtered =
    selected === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selected);

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            <Cpu className="h-3.5 w-3.5" />
            <span>Technical Arsenal</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Engineered Across the Full Stack
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-400">
            Filter by layer to inspect the languages, frameworks, databases, and DevOps tools I use to ship resilient applications.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = selected === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelected(cat.id)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? 'text-slate-950 font-semibold'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((skill) => (
          <motion.div
            layout
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            key={skill.name}
            className={`group rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
              ACCENT_MAP[skill.accent] || ACCENT_MAP.cyan
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-100 group-hover:text-white">
                {skill.name}
              </span>
              <span className={`h-2 w-2 rounded-full ${DOT_MAP[skill.accent] || DOT_MAP.cyan}`} />
            </div>
            <span className="mt-2 block font-mono text-[11px] text-slate-400">
              {skill.level}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
