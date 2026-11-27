import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Copy,
  Github,
  Linkedin,
  MapPin,
  Play,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/resume';

const CODE_TABS = {
  'profile.py': `from pydantic import BaseModel

class DeveloperProfile(BaseModel):
    name: str = "Rohan Gadade"
    location: str = "Pune, Maharashtra"
    education: str = "MSc Industrial Mathematics (8.49 CGPA, A+)"
    core_stack: list[str] = ["Python", "FastAPI", "React", "PostgreSQL", "Docker"]
    internship: str = "Om Intelligence (AI Leela) · 6 Months"
    open_to_work: bool = True`,
  'fittrack_api.py': `@router.post("/workouts/log", response_model=WorkoutOut)
async def log_workout(
    payload: WorkoutCreate,
    user: User = Depends(get_current_user),  # JWT Auth
    db: Session = Depends(get_db),
):
    calories = calculate_met_burn(payload.type, payload.duration_min)
    return crud.create_workout(db, user.id, payload, calories)`,
  'deploy.sh': `# Production container & cloud pipeline
$ docker build -t fittrack-api:latest .
$ docker run -p 8000:8000 --env-file .env fittrack-api
$ curl -s https://fittrack.onrender.com/health
{"status":"healthy","db":"postgresql","auth":"jwt-rs256"}`,
};

export default function Hero({ onCopyEmail }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('profile.py');
  const [apiTriggered, setApiTriggered] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-28 sm:pt-36 pb-16 sm:pb-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.availability}</span>
            <span className="hidden sm:inline text-cyan-400/40">|</span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
              <MapPin className="h-3 w-3 text-cyan-400" />
              {PROFILE.coordinates}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.02] text-white">
            Rohan{' '}
            <span className="text-gradient-cyan">Gadade</span>
          </h1>

          <div className="mt-4 flex h-9 items-center gap-2 overflow-hidden">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
              &gt;_
            </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.roles[roleIndex]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="font-mono text-base sm:text-xl font-medium text-cyan-300"
              >
                {PROFILE.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
            MSc Industrial Mathematics graduate (<span className="text-white font-semibold">8.49 CGPA, A+</span>)
            crafting production-grade APIs, analytical backends, and interactive React experiences.
            Built and deployed <span className="text-cyan-300 font-medium">FitTrack</span> with FastAPI,
            JWT auth, PostgreSQL, and Docker during a 6-month Deep Learning &amp; Full Stack internship.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.28)] hover:brightness-110 transition"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:text-white transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-cyan-400" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/75 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 transition"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/75 text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 transition"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right column: Interactive FastAPI / Terminal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/40 via-slate-700/40 to-indigo-500/40 shadow-[0_24px_70px_rgba(2,6,23,0.85)]">
            <div className="rounded-2xl bg-[#070b14]/95 backdrop-blur-xl overflow-hidden">
              {/* Window bar */}
              <div className="flex items-center justify-between border-b border-slate-800/90 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>rohan-runtime</span>
                </div>
                <button
                  type="button"
                  onClick={() => setApiTriggered((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 font-mono text-[10px] text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer"
                >
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span>{apiTriggered ? 'Reset' : 'GET /hire'}</span>
                </button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-slate-800/80 bg-slate-950/60 px-2 pt-2 gap-1">
                {Object.keys(CODE_TABS).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setApiTriggered(false);
                    }}
                    className={`rounded-t-lg px-3 py-1.5 font-mono text-[11px] transition cursor-pointer ${
                      activeTab === tab && !apiTriggered
                        ? 'bg-[#0b1220] text-cyan-300 border-t border-x border-slate-800'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Code / Response area */}
              <div className="p-4 sm:p-5 min-h-[245px] flex flex-col justify-between bg-[#070b14]">
                {apiTriggered ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3 font-mono text-xs"
                  >
                    <div className="flex items-center justify-between text-emerald-400">
                      <span>HTTP/1.1 200 OK</span>
                      <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px]">
                        14ms · FastAPI
                      </span>
                    </div>
                    <pre className="overflow-x-auto leading-relaxed text-slate-200">
{`{
  "candidate": "Rohan Gadade",
  "role": "Python / Full Stack Developer",
  "city": "Pune, Maharashtra",
  "strengths": [
    "FastAPI + Pydantic + JWT",
    "React + PostgreSQL + Docker",
    "Data Structures & Algorithms"
  ],
  "contact": "${PROFILE.email}",
  "ready_to_join": true
}`}
                    </pre>
                  </motion.div>
                ) : (
                  <pre className="overflow-x-auto font-mono text-[11.5px] sm:text-xs leading-relaxed text-slate-300">
                    <code>{CODE_TABS[activeTab]}</code>
                  </pre>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/70 pt-3 font-mono text-[11px] text-slate-400">
                  <span>SPPU · CGPA 8.49 (A+)</span>
                  <span className="text-cyan-400">Python 3.12 · Docker Ready</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
