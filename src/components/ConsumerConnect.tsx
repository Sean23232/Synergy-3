import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CircleDot, Users, Wallet, Baby, ArrowRight } from 'lucide-react';
import clsx from 'clsx';

const filters = [
  { id: 'zip', label: 'ZIP Code', icon: MapPin },
  { id: 'radius', label: 'Radius', icon: CircleDot },
  { id: 'household', label: 'Household', icon: Users },
  { id: 'income', label: 'Income', icon: Wallet },
  { id: 'age', label: 'Age', icon: Baby },
];

const details: Record<string, { title: string; copy: string; tag: string }> = {
  zip: {
    title: 'Down to the ZIP Code',
    copy: 'Select any ZIP or set of ZIPs and we map the postal routes inside them — building your audience block by block.',
    tag: '92707 · 92627 · 92683',
  },
  radius: {
    title: 'Around a Radius',
    copy: 'Draw a mile radius around any storefront or location and we saturate every carrier route inside it.',
    tag: '5-mile radius · 14 routes',
  },
  household: {
    title: 'By Household',
    copy: 'Filter by household size, homeownership, and dwelling type to reach the people most likely to respond.',
    tag: 'Owner · 3+ persons',
  },
  income: {
    title: 'By Income',
    copy: 'Target by estimated household income band — from value segments to premium audiences.',
    tag: '$75K – $125K',
  },
  age: {
    title: 'By Age',
    copy: 'Age-based selection tuned to your offer, from young families to established homeowners.',
    tag: '35 – 54 years',
  },
};

export const ConsumerConnect = () => {
  const [active, setActive] = useState('zip');
  const detail = details[active];

  return (
    <section id="connect" className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Copy + filters */}
          <div>
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-4">Consumer Connect</p>
            <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tighter leading-[0.95]">
              Reach Your
              <br />
              <span className="text-outline">Local</span> Customers.
            </h2>
            <p className="mt-6 text-ink/70 font-medium leading-relaxed max-w-lg">
              Our EDDM &amp; saturation-mail solution delivers your message to every doorstep that matters —
              selected by postal carrier route, mileage, radius, ZIP code, income, age, and household size.
            </p>

            {/* Filter chips */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {filters.map((f) => {
                const Icon = f.icon;
                const isActive = active === f.id;
                return (
                  <button
                    key={f.id}
                    onMouseEnter={() => setActive(f.id)}
                    onClick={() => setActive(f.id)}
                    className={clsx(
                      'inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black uppercase tracking-widest border-2 transition-all duration-300',
                      isActive
                        ? 'bg-brand border-brand text-black scale-105 shadow-lg shadow-brand/30'
                        : 'border-ink/20 text-ink/60 hover:border-ink hover:text-ink'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {f.label}
                  </button>
                );
              })}
            </div>

            {/* Detail readout */}
            <div className="mt-8 min-h-[130px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="font-black text-2xl">{detail.title}</p>
                  <p className="text-ink/60 font-medium mt-2 max-w-md leading-relaxed">{detail.copy}</p>
                  <span className="inline-block mt-4 bg-ink text-brand font-black uppercase tracking-widest text-[10px] px-3 py-1.5">
                    {detail.tag}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 bg-ink text-white font-black uppercase tracking-widest text-sm px-8 py-5 hover:bg-brand hover:text-black transition-colors duration-300"
            >
              Discover Consumer Connect
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
            </a>
          </div>

          {/* Interactive targeting visual */}
          <div className="relative">
            <div className="relative aspect-square rounded-sm bg-cream border border-gray-200 overflow-hidden dotgrid">
              {/* Route rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[70%] h-[70%]">
                  <div className="absolute inset-0 rounded-full border-2 border-brand/60 animate-spin-slow" style={{ borderStyle: 'dashed' }} />
                  <div className="absolute inset-[12%] rounded-full border border-brand/30" />
                  <div className="absolute inset-[26%] rounded-full border border-brand/15" />
                  <motion.div
                    animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 2.2, repeat: Infinity }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-brand rounded-full shadow-[0_0_40px_rgba(249,115,22,0.8)]"
                  />
                  <span className="absolute inset-0 m-auto w-1 h-1 bg-ink rounded-full" />
                </div>
              </div>

              {/* Scattered household dots */}
              {Array.from({ length: 42 }).map((_, i) => {
                const angle = (i / 42) * Math.PI * 2;
                const r = 18 + ((i * 37) % 30);
                return (
                  <span
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full bg-ink/25"
                    style={{
                      left: `calc(50% + ${Math.cos(angle) * r}%)`,
                      top: `calc(50% + ${Math.sin(angle) * r}%)`,
                    }}
                  />
                );
              })}

              {/* Postal route polylines */}
              <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 400 400" fill="none">
                <path d="M40 120 C 120 100, 180 160, 240 120 S 340 80, 380 140" stroke="#F97316" strokeWidth="1.5" strokeDasharray="6 6" />
                <path d="M60 300 C 140 280, 200 340, 280 300 S 360 260, 380 320" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="4 6" />
                <path d="M120 40 C 160 120, 100 200, 180 260 S 260 320, 320 380" stroke="#F97316" strokeWidth="1" strokeDasharray="4 6" />
              </svg>

              {/* Floating readout per filter */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="absolute top-5 left-5 right-5 flex items-center justify-between"
                >
                  <div className="bg-white border border-gray-200 shadow-lg px-4 py-3">
                    <p className="text-[9px] font-black uppercase tracking-widest text-ink/40">Filtering by</p>
                    <p className="font-black uppercase">{active}</p>
                  </div>
                  <div className="bg-ink text-brand font-black text-[10px] uppercase tracking-widest px-4 py-3">
                    {filters.find((f) => f.id === active)?.label}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Route count badge */}
              <div className="absolute bottom-5 left-5 bg-white border border-gray-200 shadow-lg px-4 py-3 animate-float">
                <p className="text-2xl font-black text-brand leading-none">128</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-ink/40 mt-1">Carrier Routes</p>
              </div>
              <div className="absolute bottom-5 right-5 bg-white border border-gray-200 shadow-lg px-4 py-3 animate-float-slow">
                <p className="text-2xl font-black leading-none">14.2K</p>
                <p className="text-[9px] font-black uppercase tracking-widest text-ink/40 mt-1">Doorsteps</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
