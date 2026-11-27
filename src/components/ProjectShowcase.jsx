import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Database,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/resume';

function ProjectVisual({ type }) {
  if (type === 'fittrack') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-cyan-500/20 bg-gradient-to-br from-[#081221] via-[#070d18] to-[#0c1428] p-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5" /> FitTrack Telemetry
          </span>
          <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
            JWT · 200 OK
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-2.5">
            <span className="text-[10px] text-slate-400">Calories</span>
            <p className="mt-0.5 font-display text-lg font-bold text-cyan-300">640 kcal</p>
          </div>
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-2.5">
            <span className="text-[10px] text-slate-400">Session</span>
            <p className="mt-0.5 font-display text-lg font-bold text-white">52 min</p>
          </div>
          <div className="rounded-lg bg-slate-900/80 border border-slate-800 p-2.5">
            <span className="text-[10px] text-slate-400">Container</span>
            <p className="mt-0.5 font-mono text-xs font-semibold text-indigo-300 pt-1">Dockerized</p>
          </div>
        </div>
        <div className="mt-4 flex items-end gap-1.5 h-10">
          {[38, 62, 50, 82, 74, 95, 88].map((val, i) => (
            <motion.div
              key={i}
              initial={{ height: 6 }}
              whileInView={{ height: `${val}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
              className="flex-1 rounded-t bg-gradient-to-t from-cyan-500/40 to-cyan-300"
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'datasight') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-indigo-500/20 bg-gradient-to-br from-[#0b1024] via-[#070b17] to-[#11152c] p-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-indigo-300">
          <span className="inline-flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5" /> CSV -&gt; Pandas Pipeline
          </span>
          <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-indigo-200">
            PostgreSQL
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {[
            { name: 'dataset_sales_q4.csv', pct: 92, color: 'from-cyan-400 to-indigo-400' },
            { name: 'outlier_detection.py', pct: 76, color: 'from-indigo-400 to-violet-400' },
            { name: 'export_insights.json', pct: 100, color: 'from-emerald-400 to-cyan-400' },
          ].map((row) => (
            <div key={row.name} className="space-y-1">
              <div className="flex justify-between font-mono text-[10px] text-slate-300">
                <span>{row.name}</span>
                <span>{row.pct}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-800/90 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${row.color}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'telegram') {
    return (
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-sky-500/20 bg-gradient-to-br from-[#07131e] via-[#070b14] to-[#0d1929] p-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-sky-300">
          <span className="inline-flex items-center gap-1.5">
            <Bot className="h-3.5 w-3.5" /> @PollSurveyBot
          </span>
          <span className="rounded bg-sky-500/15 px-2 py-0.5 text-sky-200">
            SQLite Synced
          </span>
        </div>
        <div className="mt-3 space-y-2 text-[11px]">
          <div className="max-w-[85%] rounded-lg rounded-tl-none bg-slate-800/90 px-3 py-1.5 text-slate-200">
            /create_poll &quot;Preferred Backend Framework?&quot;
          </div>
          <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-none border border-cyan-400/25 bg-cyan-500/15 px-3 py-1.5 text-cyan-100">
            Poll #104 live! FastAPI (68%) · Flask (22%) · Django (10%)
          </div>
          <div className="font-mono text-[10px] text-slate-400 pt-1">
            Concurrent session lock: active · 0 dropped responses
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-amber-500/20 bg-gradient-to-br from-[#13111c] via-[#070b14] to-[#171219] p-4">
      <div className="flex items-center justify-between text-[11px] font-mono text-amber-300">
        <span className="inline-flex items-center gap-1.5">
          <Database className="h-3.5 w-3.5" /> CampusLinker Schema
        </span>
        <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-200">
          Flask · MySQL
        </span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2.5">
          <span className="text-amber-300 font-semibold">students</span>
          <p className="mt-1 text-slate-400">id · PK</p>
          <p className="text-slate-400">admission_no</p>
        </div>
        <div className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2.5">
          <span className="text-cyan-300 font-semibold">exams</span>
          <p className="mt-1 text-slate-400">student_id FK</p>
          <p className="text-slate-400">grade_point</p>
        </div>
        <div className="rounded-lg border border-slate-700/80 bg-slate-900/80 p-2.5">
          <span className="text-indigo-300 font-semibold">fees_ledger</span>
          <p className="mt-1 text-slate-400">student_id FK</p>
          <p className="text-slate-400">receipt_status</p>
        </div>
      </div>
    </div>
  );
}

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            <Layers className="h-3.5 w-3.5" />
            <span>Selected Builds</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Featured Engineering Projects
          </h2>
        </div>
        <a
          href="https://github.com/rohan2-4"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200 transition"
        >
          <Github className="h-4 w-4" />
          <span>View All on GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            className="group glass-panel flex flex-col justify-between rounded-3xl p-5 sm:p-6 transition duration-300 hover:border-cyan-400/40 hover:shadow-[0_20px_60px_rgba(8,145,178,0.14)]"
          >
            <div>
              <ProjectVisual type={project.previewType} />

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                    {project.badge}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white group-hover:text-cyan-200 transition">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{project.subtitle}</p>
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/75 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 transition"
                >
                  <Github className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition cursor-pointer"
              >
                <span>Inspect Architecture &amp; Highlights</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[11px] text-slate-500">0{idx + 1}</span>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Architecture Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
                    {activeProject.badge}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
                    {activeProject.title} — {activeProject.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-xl border border-slate-700 p-2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-800 bg-slate-900/75 p-3"
                  >
                    <span className="block font-mono text-[10px] uppercase text-slate-400">
                      {m.label}
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-semibold text-cyan-200">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Engineering Highlights
                </h4>
                {activeProject.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 border border-slate-800"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:brightness-110 transition"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Open Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
