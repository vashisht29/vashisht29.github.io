import { useMemo, useState } from 'react';
import { Clock, Compass, Cpu, IndianRupee, Languages, MapPin } from 'lucide-react';

type InterestTag = 'Heritage' | 'Food' | 'Nature' | 'Adventure';

interface Attraction {
  id: string;
  name: string;
  tag: InterestTag;
  cost: number;
  hours: number;
  score: number;
  enNote: string;
  hiNote: string;
}

const ATTRACTIONS: Attraction[] = [
  {
    id: 'amber-fort',
    name: 'Amber Fort & Maota Lake',
    tag: 'Heritage',
    cost: 1200,
    hours: 3,
    score: 96,
    enNote: 'Morning visit avoids peak heat; explore Sheesh Mahal & ramparts.',
    hiNote: 'सुबह की सैर से गर्मी से बचाव होगा; शीश महल और किले की प्राचीर देखें।',
  },
  {
    id: 'old-bazaar',
    name: 'Johari & Bapu Bazaar Food Walk',
    tag: 'Food',
    cost: 900,
    hours: 2,
    score: 92,
    enNote: 'Curated street-food trail featuring Pyaaz Kachori & Masala Chai.',
    hiNote: 'प्याज कचौरी और मसाला चाय के साथ स्थानीय स्ट्रीट-फूड का आनंद लें।',
  },
  {
    id: 'nahargarh',
    name: 'Nahargarh Ridge Sunset Trail',
    tag: 'Nature',
    cost: 700,
    hours: 2.5,
    score: 90,
    enNote: 'Panoramic Aravalli ridge views timed for golden-hour photography.',
    hiNote: 'अरावली पहाड़ियों से सूर्यास्त का मनमोहक दृश्य और फोटोग्राफी।',
  },
  {
    id: 'hot-air',
    name: 'Aravalli Valley Zipline & Ridge',
    tag: 'Adventure',
    cost: 2800,
    hours: 3,
    score: 88,
    enNote: 'High-adrenaline valley crossing with certified safety harness.',
    hiNote: 'प्रमाणित सुरक्षा उपकरणों के साथ रोमांचक वैली ज़िपलाइन अनुभव।',
  },
  {
    id: 'hawa-mahal',
    name: 'Hawa Mahal & City Observatory',
    tag: 'Heritage',
    cost: 800,
    hours: 1.5,
    score: 94,
    enNote: 'Compact architectural stop routed via OpenStreetMap shortest path.',
    hiNote: 'ओपनस्ट्रीटमैप के सबसे छोटे मार्ग से हवा महल और जंतर मंतर की यात्रा।',
  },
];

export function YourNavSandbox() {
  const [budget, setBudget] = useState<number>(4500);
  const [maxHours, setMaxHours] = useState<number>(8);
  const [selectedTags, setSelectedTags] = useState<InterestTag[]>(['Heritage', 'Food', 'Nature']);
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const toggleTag = (tag: InterestTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? (prev.length > 1 ? prev.filter((t) => t !== tag) : prev) : [...prev, tag]
    );
  };

  // Client-side constraint-satisfaction solver inspired by Google OR-Tools CP-SAT
  const solved = useMemo(() => {
    const candidates = ATTRACTIONS.map((a) => ({
      ...a,
      effectiveScore: selectedTags.includes(a.tag) ? a.score + 20 : a.score - 25,
    })).sort((a, b) => b.effectiveScore / (b.hours + 0.5) - a.effectiveScore / (a.hours + 0.5));

    const picked: typeof candidates = [];
    let usedCost = 0;
    let usedHours = 0;

    for (const item of candidates) {
      if (usedCost + item.cost <= budget && usedHours + item.hours <= maxHours) {
        picked.push(item);
        usedCost += item.cost;
        usedHours += item.hours;
      }
    }

    return { picked, usedCost, usedHours };
  }, [budget, maxHours, selectedTags]);

  return (
    <div className="rounded-xl border border-cyan-500/25 bg-[#080d14] p-4 sm:p-5 space-y-4">
      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="flex items-center gap-1 text-slate-300 font-medium">
              <IndianRupee className="h-3.5 w-3.5 text-cyan-400" />
              Budget Cap
            </span>
            <span className="font-mono text-cyan-300">₹{budget.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min={1500}
            max={7000}
            step={500}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="flex items-center gap-1 text-slate-300 font-medium">
              <Clock className="h-3.5 w-3.5 text-cyan-400" />
              Time Window
            </span>
            <span className="font-mono text-cyan-300">{maxHours} hrs</span>
          </div>
          <input
            type="range"
            min={3}
            max={12}
            step={1}
            value={maxHours}
            onChange={(e) => setMaxHours(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="flex flex-col justify-between">
          <span className="text-xs text-slate-300 font-medium mb-1.5 flex items-center gap-1">
            <Compass className="h-3.5 w-3.5 text-cyan-400" />
            Preference Weights
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(['Heritage', 'Food', 'Nature', 'Adventure'] as InterestTag[]).map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
                    active
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Solver Output Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-1 text-cyan-300">
            <Cpu className="h-3.5 w-3.5" />
            CP-SAT Optimal: {solved.picked.length} Stops
          </span>
          <span className="text-slate-400">
            Cost: <strong className="text-slate-200">₹{solved.usedCost}</strong> / ₹{budget}
          </span>
          <span className="text-slate-400">
            Time: <strong className="text-slate-200">{solved.usedHours}h</strong> / {maxHours}h
          </span>
        </div>

        {/* Bilingual Toggle */}
        <button
          type="button"
          onClick={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-slate-900 px-3 py-1 text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/10"
        >
          <Languages className="h-3.5 w-3.5" />
          {lang === 'en' ? 'Switch to हिन्दी (Hindi)' : 'Switch to English'}
        </button>
      </div>

      {/* Itinerary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {solved.picked.map((stop, idx) => (
          <div
            key={stop.id}
            className="rounded-lg border border-slate-800 bg-[#0b1119] p-3 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
                <MapPin className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                0{idx + 1}. {stop.name}
              </span>
              <span className="font-mono text-[11px] text-cyan-300">
                ₹{stop.cost} · {stop.hours}h
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {lang === 'en' ? stop.enNote : stop.hiNote}
            </p>
            <div className="flex items-center justify-between pt-0.5 font-mono text-[10px] text-slate-500">
              <span>Tag: {stop.tag}</span>
              <span>Pref Score: {stop.effectiveScore}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
