import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Code2, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { AboutSection } from './components/AboutSection';
import { WhyMeSection } from './components/WhyMeSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ContactSection } from './components/ContactSection';

const HERO_STATS = [
  { value: '3', label: 'Flagship Systems' },
  { value: '8+', label: 'Core Technologies' },
  { value: '2', label: 'CS Degrees' },
  { value: '24/7', label: 'VPS & Cloud Focus' },
];

export function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [toast, setToast] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 15 });

  useEffect(() => {
    const sections = ['home', 'about', 'why-me', 'projects', 'contact'];
    const onScroll = () => {
      const y = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= y) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = Math.round((e.clientX / window.innerWidth) * 100);
    const y = Math.round((e.clientY / window.innerHeight) * 100);
    setMousePos({ x, y });
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setToast(`${label} copied`);
    } catch {
      setToast(`${label}: ${value}`);
    }
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-obsidian-canvas text-[#f4f4f5] relative overflow-x-hidden"
    >
      {/* Interactive cursor-tracking subtle silver crystal spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${mousePos.x}% ${mousePos.y}%, rgba(255, 255, 255, 0.055), transparent 60%)`,
        }}
      />

      {/* Luminous Silver Horizon Arc */}
      <div className="pointer-events-none absolute inset-x-0 top-14 z-0 flex justify-center overflow-hidden">
        <svg viewBox="0 0 1200 220" className="w-full max-w-5xl opacity-60" fill="none">
          <defs>
            <linearGradient id="horizonStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.36)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <path d="M 40 200 Q 600 10 1160 200" stroke="url(#horizonStroke)" strokeWidth="1.25" />
        </svg>
      </div>

      <Navbar activeSection={activeSection} />

      <main className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8 pt-20 sm:pt-28 pb-28 space-y-32">
        {/* Centered Pure Black + Apple Liquid Glass Hero */}
        <section id="home" className="scroll-mt-28 flex flex-col items-center text-center space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="apple-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-zinc-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span>Open to new opportunities</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4 max-w-3xl"
          >
            <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight leading-[1.05] bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Harsh Vashisht
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 font-medium tracking-wide">
              Full-Stack Developer &nbsp;·&nbsp; AI Systems Builder &nbsp;·&nbsp; Real-Time Engineer
            </p>
            <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed max-w-xl mx-auto">
              Building scalable backends, constraint-optimized AI platforms, and low-latency execution engines across Java, Python, React, and PostgreSQL.
            </p>
          </motion.div>

          {/* Crisp White Primary CTA + Apple Liquid Glass Secondary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition hover:bg-zinc-200"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/Harsh_Vashisht_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="apple-pill inline-flex items-center gap-1.5 rounded-full px-6 py-2.5 text-sm font-medium text-zinc-200 transition hover:text-white"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </motion.a>
          </motion.div>

          {/* Apple Glass Icon Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="apple-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition hover:text-white"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => handleCopy('Email', PORTFOLIO_PROFILE.email)}
              aria-label="Copy Email"
              className="apple-pill flex h-9 w-9 items-center justify-center rounded-full text-zinc-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </button>
          </div>

          {/* Apple Liquid-Glass 4-Column Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="apple-glass mt-4 grid w-full max-w-2xl grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 rounded-2xl py-4 px-2"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="px-4 py-2 text-center">
                <div className="font-display text-2xl font-bold text-white">{stat.value}</div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        <AboutSection />

        <WhyMeSection />

        <ProjectsShowcase />

        <ContactSection onCopy={handleCopy} />
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] py-6 px-6">
        <div className="mx-auto flex max-w-5xl flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>{PORTFOLIO_PROFILE.name} · Software &amp; AI Engineering Portfolio</span>
          <a
            href="/Harsh_Vashisht_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 hover:text-orange-300 transition underline underline-offset-4"
          >
            Resume (PDF) ↗
          </a>
        </div>
      </footer>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="apple-glass fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full px-4 py-2 text-xs text-zinc-100"
          >
            <CheckCircle2 className="h-4 w-4 text-white" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
