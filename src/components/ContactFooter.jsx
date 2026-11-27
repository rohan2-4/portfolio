import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/resume';

export default function ContactFooter({ onNotify }) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState(null);

  const copyValue = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    onNotify(`${label} copied to clipboard`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `${message.trim() || 'Hi Rohan, I came across your portfolio and would love to connect!'}\n\nFrom: ${
        name.trim() || 'Visitor'
      } (${senderEmail.trim() || 'no-email-provided'})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    onNotify('Opening your email client with the message');
  };

  return (
    <footer id="contact" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl p-[1px] bg-gradient-to-br from-cyan-400/40 via-slate-700/40 to-indigo-500/40"
      >
        <div className="relative rounded-3xl bg-[#070b14]/95 p-6 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
                  Let&apos;s Connect
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
                  Ready to build reliable Python &amp; Full Stack systems.
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  Seeking Python Developer and Full Stack Developer opportunities in Pune.
                  Reach out for interviews, collaborations, or engineering discussions.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => copyValue('Email', PROFILE.email)}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/75 px-4 py-3.5 text-left hover:border-cyan-400/50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-cyan-400" />
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-slate-400">
                        Email
                      </span>
                      <span className="text-sm font-medium text-white">{PROFILE.email}</span>
                    </div>
                  </div>
                  {copiedField === 'Email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyValue('Phone', PROFILE.phoneFormatted)}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/75 px-4 py-3.5 text-left hover:border-cyan-400/50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-cyan-400" />
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-slate-400">
                        Phone
                      </span>
                      <span className="text-sm font-medium text-white">
                        {PROFILE.phoneFormatted}
                      </span>
                    </div>
                  </div>
                  {copiedField === 'Phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/50 px-4 py-3">
                  <MapPin className="h-4 w-4 text-indigo-400" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-slate-400">
                      Base Location
                    </span>
                    <span className="text-sm text-slate-200">{PROFILE.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Composer */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-6 space-y-4 rounded-2xl border border-slate-800/90 bg-slate-950/60 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-300">
                  Direct Message Composer
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  POST /contact
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] text-slate-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Hiring Manager"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[11px] text-slate-400">
                    Your Email
                  </label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[11px] text-slate-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the Python / Full Stack role or project..."
                  className="w-full resize-none rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.25)] hover:brightness-110 transition cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>Send Message via Email</span>
              </button>
            </form>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
        <p className="font-mono">
          © {new Date().getFullYear()} {PROFILE.name} · Crafted with React, Tailwind &amp; Framer Motion
        </p>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
