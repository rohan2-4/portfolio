import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '../data/resume';

export default function TimelineSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  });
  const beamHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20">
      <div className="grid gap-14 lg:grid-cols-12">
        {/* Experience Column with Animated Scroll Beam */}
        <div ref={containerRef} className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Experience</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
            Industry &amp; AI Training
          </h2>

          <div className="relative mt-10 pl-7">
            {/* Background track */}
            <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-slate-800/90" />
            {/* Scroll-linked animated beam */}
            <motion.div
              style={{ height: beamHeight }}
              className="absolute left-2 top-2 w-[2px] bg-gradient-to-b from-cyan-400 via-sky-400 to-indigo-500 shadow-[0_0_14px_rgba(34,211,238,0.8)]"
            />

            <div className="space-y-8">
              {EXPERIENCE.map((exp, idx) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative glass-panel rounded-2xl p-6"
                >
                  <span className="absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#05070c]">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  </span>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-cyan-300">
                      {exp.period}
                    </span>
                    <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] text-indigo-200">
                      {exp.type}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-slate-300">{exp.organization}</p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {exp.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Certifications Column */}
        <div className="lg:col-span-5 space-y-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Education</span>
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
              Mathematical Foundations
            </h2>

            <div className="mt-6 space-y-4">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="glass-panel rounded-2xl p-5 hover:border-indigo-400/40 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                      {edu.score}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-cyan-300/90">
                    {edu.institution}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {edu.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* IBM SkillsBuild Certifications */}
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-amber-300">
              <Award className="h-3.5 w-3.5" />
              <span>IBM SkillsBuild · 5 Credentials</span>
            </div>
            <div className="mt-4 grid gap-2.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/90 bg-slate-900/65 px-4 py-3 hover:border-amber-400/40 transition"
                >
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-amber-300" />
                    <div>
                      <p className="text-xs sm:text-sm font-medium text-slate-100">
                        {cert.title}
                      </p>
                      <p className="font-mono text-[10px] text-slate-400">{cert.issuer}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">{cert.code}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
