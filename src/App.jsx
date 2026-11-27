import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import AmbientField from './components/AmbientField';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import SkillsMatrix from './components/SkillsMatrix';
import ProjectShowcase from './components/ProjectShowcase';
import TimelineSection from './components/TimelineSection';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';
import { PROFILE } from './data/resume';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    notify(`Copied ${PROFILE.email}`);
  };

  return (
    <div className="relative min-h-screen bg-[#05070c] text-slate-100">
      <IntroLoader />
      <AmbientField />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero onCopyEmail={handleCopyEmail} />
        <MetricsStrip />
        <SkillsMatrix />
        <ProjectShowcase />
        <TimelineSection />
      </main>

      <ContactFooter onNotify={notify} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-slate-900/95 px-4 py-3 text-xs font-medium text-cyan-200 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
