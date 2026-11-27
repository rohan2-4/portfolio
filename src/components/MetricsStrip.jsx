import { motion } from 'framer-motion';
import { METRICS } from '../data/resume';

const MARQUEE_ITEMS = [
  'Python',
  'FastAPI',
  'React.js',
  'PostgreSQL',
  'Docker',
  'JWT Authentication',
  'Pydantic',
  'SQLAlchemy',
  'REST APIs',
  'Pandas',
  'Flask',
  'MySQL',
  'SQLite',
  'Render',
  'Git & GitHub',
  'Postman',
];

export default function MetricsStrip() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pb-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((metric, idx) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group glass-panel relative overflow-hidden rounded-2xl p-5 transition hover:border-cyan-400/40"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-cyan-400/10 blur-2xl transition group-hover:bg-cyan-400/20" />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {metric.value}
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400">
                {metric.suffix}
              </span>
            </div>
            <h3 className="mt-2 text-sm font-semibold text-slate-100">{metric.label}</h3>
            <p className="mt-1 text-xs text-slate-400">{metric.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Infinite Tech Marquee */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-950/60 py-3.5">
        <div className="animate-marquee flex items-center gap-6">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-6 shrink-0">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-300 hover:text-cyan-300 transition">
                {item}
              </span>
              <span className="h-1 w-1 rounded-full bg-cyan-400/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
