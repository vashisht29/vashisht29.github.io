import { motion } from 'framer-motion';
import { ArrowDownRight, Code2, Copy, FileText, Mail, Phone } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onCopy: (label: string, value: string) => void;
}

export function ContactSection({ onCopy }: ContactSectionProps) {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 space-y-6"
        >
          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
              Let&apos;s Build
              <br />
              Something.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light max-w-md">
              Looking for a software engineer who can ship full-stack products, integrate AI thoughtfully, and build reliable backend systems? Let&apos;s connect.
            </p>
          </div>

          <ArrowDownRight className="h-7 w-7 text-zinc-400" strokeWidth={1.75} />

          {/* Bottom links highlighted in dark orange */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={() => onCopy('Email', PORTFOLIO_PROFILE.email)}
              className="group flex items-center gap-3.5 text-sm text-orange-400 hover:text-orange-300 transition"
            >
              <span className="apple-pill flex h-8 w-8 items-center justify-center rounded-md text-orange-400 group-hover:border-orange-500/50 transition">
                <Mail className="h-4 w-4" />
              </span>
              <span>{PORTFOLIO_PROFILE.email}</span>
              <Copy className="h-3.5 w-3.5 text-zinc-500 group-hover:text-orange-400 transition" />
            </button>

            <button
              type="button"
              onClick={() => onCopy('Phone', PORTFOLIO_PROFILE.phone)}
              className="group flex items-center gap-3.5 text-sm text-orange-400 hover:text-orange-300 transition"
            >
              <span className="apple-pill flex h-8 w-8 items-center justify-center rounded-md text-orange-400 group-hover:border-orange-500/50 transition">
                <Phone className="h-4 w-4" />
              </span>
              <span>{PORTFOLIO_PROFILE.phone}</span>
              <Copy className="h-3.5 w-3.5 text-zinc-500 group-hover:text-orange-400 transition" />
            </button>

            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-orange-400 hover:text-orange-300 transition"
            >
              <span className="apple-pill flex h-8 w-8 items-center justify-center rounded-md text-orange-400 group-hover:border-orange-500/50 transition">
                <Code2 className="h-4 w-4" />
              </span>
              <span>{PORTFOLIO_PROFILE.githubLabel}</span>
            </a>

            <a
              href="/Harsh_Vashisht_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3.5 text-sm text-orange-400 hover:text-orange-300 transition pt-1"
            >
              <span className="apple-pill flex h-8 w-8 items-center justify-center rounded-md text-orange-400 group-hover:border-orange-500/50 transition">
                <FileText className="h-4 w-4" />
              </span>
              <span className="font-medium underline underline-offset-4">
                View Resume (PDF) ↗
              </span>
            </a>
          </div>
        </motion.div>

        {/* Apple Liquid-Glass Monogram Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 flex md:justify-end"
        >
          <div className="apple-glass relative w-full max-w-[270px] rounded-2xl p-6 space-y-5 overflow-hidden">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/[0.08] blur-2xl" />
            <div className="flex items-center justify-between">
              <span className="font-display text-3xl font-bold tracking-tight text-white">HV.</span>
              <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-white">{PORTFOLIO_PROFILE.name}</p>
              <p className="text-xs text-zinc-400">Software &amp; AI Systems Engineer</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="inline-flex items-center justify-center rounded-lg bg-white py-2 text-xs font-medium text-black transition hover:bg-zinc-200"
              >
                Email Me
              </a>
              <a
                href="/Harsh_Vashisht_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="apple-pill inline-flex items-center justify-center rounded-lg py-2 text-xs font-medium text-orange-400 transition hover:border-orange-500/50"
              >
                Resume ↗
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
