import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'why-me', label: 'Why Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6">
      <div className="apple-glass mx-auto flex max-w-4xl items-center justify-between rounded-full px-4 py-2.5">
        {/* Left: Monochrome Glass Monogram */}
        <a
          href="#home"
          className="apple-pill flex h-8 w-8 items-center justify-center rounded-full font-display text-xs font-bold text-white transition hover:scale-105"
        >
          HV
        </a>

        {/* Center: Clean Nav */}
        <nav className="hidden sm:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-xs sm:text-sm transition-colors ${
                  isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="apple-pill absolute inset-0 rounded-full -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Crisp White Apple-style CTA */}
        <a
          href="/Harsh_Vashisht_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition hover:bg-zinc-200"
        >
          <span>Resume</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}
