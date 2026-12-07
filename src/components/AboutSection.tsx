import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { ABOUT_COPY, CORE_TOOLS } from '../data/portfolioData';

export function AboutSection() {
  const [activeTool, setActiveTool] = useState(CORE_TOOLS[0]);

  return (
    <section id="about" className="scroll-mt-24 space-y-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6 max-w-3xl"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white flex items-center gap-2.5">
          <span>About Me</span>
          <ArrowDownRight className="h-7 w-7 text-zinc-400" strokeWidth={1.75} />
        </h2>

        <div className="space-y-4 text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
          {ABOUT_COPY.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </motion.div>

      {/* Core Stack (Technologies highlighted in dark orange) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-7"
      >
        <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white flex items-center gap-2.5">
          <span>Core Stack</span>
          <ArrowDownRight className="h-6 w-6 text-zinc-400" strokeWidth={1.75} />
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 max-w-3xl">
          {CORE_TOOLS.map((tool, idx) => {
            const isSelected = activeTool.id === tool.id;
            const radius = 30;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (tool.percent / 100) * circumference;

            return (
              <motion.button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool)}
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group flex flex-col items-center gap-3 text-center focus:outline-none"
              >
                <div className="relative flex h-20 w-20 items-center justify-center">
                  <svg className="h-20 w-20 -rotate-90" viewBox="0 0 72 72">
                    <circle
                      cx="36"
                      cy="36"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="3.5"
                    />
                    <motion.circle
                      cx="36"
                      cy="36"
                      r={radius}
                      fill="none"
                      stroke={isSelected ? '#f97316' : '#ea580c'}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: offset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                  <span
                    className={`apple-pill absolute flex h-12 w-12 items-center justify-center rounded-full text-sm font-display font-semibold transition ${
                      isSelected ? 'text-orange-400 border-orange-500/50' : 'text-zinc-200'
                    }`}
                  >
                    {tool.short}
                  </span>
                </div>
                <span
                  className={`text-xs transition ${
                    isSelected ? 'text-orange-400 font-medium' : 'text-zinc-400 group-hover:text-zinc-200'
                  }`}
                >
                  {tool.name}
                </span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={activeTool.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.2 }}
            className="text-xs sm:text-sm text-zinc-400 border-l-2 border-orange-500/80 pl-3.5 py-0.5 max-w-xl"
          >
            <span className="text-orange-400 font-medium">{activeTool.name}:</span> {activeTool.note}
          </motion.p>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
