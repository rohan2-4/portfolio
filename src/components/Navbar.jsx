import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'hero', label: 'Overview' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenResume }) {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActive(offsets[0].id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-3">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 z-50"
      />
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-[0_12px_40px_rgba(2,6,23,0.75)]'
            : 'bg-slate-950/35 backdrop-blur-md border border-white/5'
        }`}
      >
        <a href="#hero" className="group flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 border border-cyan-400/30 font-mono text-xs font-bold text-cyan-300 group-hover:border-cyan-300 transition">
            RG
          </div>
          <div className="hidden sm:block">
            <span className="font-display text-sm font-bold tracking-wide text-white">
              Rohan Gadade
            </span>
            <span className="block font-mono text-[10px] text-slate-400">
              Pune · Full Stack
            </span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1 rounded-xl bg-slate-900/70 p-1 border border-slate-800/80">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 border border-cyan-400/30"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-400" />
            <span>Resume</span>
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:brightness-110 transition"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Hire Me</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
