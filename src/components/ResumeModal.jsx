import { motion, AnimatePresence } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from '../data/resume';

export default function ResumeModal({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-white">{PROFILE.name}</h2>
                <p className="font-mono text-xs text-cyan-300">{PROFILE.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:brightness-110 transition cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-700 p-2 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-6 text-sm text-slate-300">
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-slate-400">
                <span>{PROFILE.location}</span>
                <span>•</span>
                <span>{PROFILE.phone}</span>
                <span>•</span>
                <span>{PROFILE.email}</span>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  Professional Summary
                </h3>
                <p className="mt-1.5 leading-relaxed">{PROFILE.summary}</p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  Experience
                </h3>
                <div className="mt-2 space-y-3">
                  {EXPERIENCE.map((exp) => (
                    <div key={exp.role} className="rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                      <div className="flex flex-wrap justify-between gap-2">
                        <strong className="text-white">{exp.role}</strong>
                        <span className="font-mono text-xs text-slate-400">{exp.period}</span>
                      </div>
                      <p className="text-xs text-cyan-300">{exp.organization}</p>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-300">
                        {exp.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  Key Projects
                </h3>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5">
                      <strong className="text-white">{proj.title}</strong>
                      <p className="text-[11px] text-cyan-300">{proj.stack.join(' · ')}</p>
                      <p className="mt-1 text-xs text-slate-400">{proj.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                    Education
                  </h3>
                  <div className="mt-2 space-y-2">
                    {EDUCATION.map((ed) => (
                      <div key={ed.degree} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3">
                        <strong className="block text-xs text-white">{ed.degree}</strong>
                        <span className="block text-[11px] text-slate-400">{ed.institution}</span>
                        <span className="font-mono text-[11px] text-emerald-300">{ed.score}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                    Certifications
                  </h3>
                  <ul className="mt-2 space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-xs">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.code} className="text-slate-300">
                        • {c.title} <span className="text-slate-500">({c.issuer})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
