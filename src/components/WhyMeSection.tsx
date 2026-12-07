import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { WHY_ME_ITEMS } from '../data/portfolioData';

export function WhyMeSection() {
  return (
    <section id="why-me" className="scroll-mt-24 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2.5"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Why Me
        </h2>
        <ArrowDownRight className="h-7 w-7 text-zinc-400" strokeWidth={1.75} />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WHY_ME_ITEMS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3 }}
            className="apple-glass rounded-2xl p-6 space-y-2 transition-all"
          >
            <span className="font-mono text-[11px] text-zinc-500">0{idx + 1}</span>
            <h3 className="font-display text-lg font-medium text-white">{item.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed font-light">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
