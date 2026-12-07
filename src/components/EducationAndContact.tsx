import { useState } from 'react';
import { Check, Copy, ExternalLink, GraduationCap, Mail, Phone, Send, Sparkles } from 'lucide-react';
import { EDUCATION, PROFILE, SOFT_SKILLS } from '../data/resumeData';

interface EducationAndContactProps {
  onCopy: (label: string, value: string) => void;
}

export function EducationAndContact({ onCopy }: EducationAndContactProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSenderName('');
      setSenderEmail('');
      setMessage('');
    }, 300);
  };

  return (
    <div className="space-y-20">
      {/* Education & Soft Skills */}
      <section id="education" className="scroll-mt-24 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-amber-400">
            <GraduationCap className="h-3.5 w-3.5" />
            03 // Academic Background
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Education & Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EDUCATION.map((edu, idx) => (
            <div
              key={edu.institution}
              className="rounded-2xl border border-slate-800/90 bg-[#0c111a]/90 p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-amber-300 border border-amber-500/30 bg-amber-500/10 rounded-full px-2.5 py-0.5">
                  {edu.period}
                </span>
                <span className="font-mono text-xs text-emerald-400 font-semibold">
                  {edu.metric}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-white">{edu.institution}</h3>
              <p className="text-sm font-medium text-slate-300">{edu.degree}</p>
              <p className="text-xs text-slate-400 leading-relaxed">{edu.highlight}</p>
              <div className="pt-1 font-mono text-[11px] text-slate-500">
                0{idx + 1} // Verified Academic Record
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Strip */}
        <div className="rounded-2xl border border-slate-800/80 bg-[#0a0f17] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>Core Interpersonal & Engineering Strengths</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SOFT_SKILLS.map((s) => (
              <span
                key={s}
                className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1 text-xs text-slate-300"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24 space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <Mail className="h-3.5 w-3.5" />
            04 // Connect
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s Build Something Reliable
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Direct Channels */}
          <div className="lg:col-span-2 space-y-3">
            <button
              type="button"
              onClick={() => onCopy('Email', PROFILE.email)}
              className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#0c111a] p-4 text-left transition hover:border-emerald-500/40"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-500/10 p-2.5 text-emerald-400">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-slate-500">Email (Click to copy)</span>
                  <span className="text-sm font-medium text-slate-100">{PROFILE.email}</span>
                </div>
              </div>
              <Copy className="h-4 w-4 text-slate-500" />
            </button>

            <button
              type="button"
              onClick={() => onCopy('Phone', PROFILE.phone)}
              className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#0c111a] p-4 text-left transition hover:border-cyan-500/40"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-cyan-500/10 p-2.5 text-cyan-400">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-slate-500">Phone (Click to copy)</span>
                  <span className="text-sm font-medium text-slate-100">{PROFILE.phone}</span>
                </div>
              </div>
              <Copy className="h-4 w-4 text-slate-500" />
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between rounded-xl border border-slate-800 bg-[#0c111a] p-4 text-left transition hover:border-slate-600"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-800 p-2.5 text-slate-200">
                  <ExternalLink className="h-4 w-4" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-slate-500">GitHub Profile</span>
                  <span className="text-sm font-medium text-slate-100">{PROFILE.githubHandle}</span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-500" />
            </a>
          </div>

          {/* Interactive Signal Dispatch Form */}
          <form
            onSubmit={handleDispatch}
            className="lg:col-span-3 rounded-2xl border border-slate-800/90 bg-[#0c111a] p-5 sm:p-6 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-mono text-[11px] text-slate-400 mb-1.5">Your Name</label>
                <input
                  required
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    setSent(false);
                  }}
                  placeholder="Recruiter / Founder / Teammate"
                  className="w-full rounded-lg border border-slate-800 bg-[#070a10] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] text-slate-400 mb-1.5">Your Email</label>
                <input
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-slate-800 bg-[#070a10] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/50 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] text-slate-400 mb-1.5">Message / Role Details</label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setSent(false);
                }}
                placeholder="Tell Harsh about the role, project, or collaboration..."
                className="w-full rounded-lg border border-slate-800 bg-[#070a10] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/50 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                {sent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {sent ? 'Signal Queued!' : 'Send Message'}
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Harsh%20Vashisht`}
                className="font-mono text-xs text-slate-400 hover:text-emerald-300 underline underline-offset-4"
              >
                Or open in default mail app →
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
