import { useMemo } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

// Deterministic pseudo-random for the dot map
const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const DOTS = 320;

export const DataAdvantage = () => {
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: true });

  const dots = useMemo(
    () =>
      Array.from({ length: DOTS }, (_, i) => {
        const col = i % 24;
        const row = Math.floor(i / 24);
        const hot = seeded(i) > 0.86; // ~14% hot spots
        const size = hot ? 3 + seeded(i + 1) * 3 : 2;
        return {
          left: col * (100 / 24) + seeded(i + 2) * 2,
          top: row * 5.6 + seeded(i + 3) * 3,
          hot,
          size,
          delay: seeded(i + 4) * 2,
        };
      }),
    []
  );

  return (
    <section className="relative bg-ink text-white py-24 md:py-36 overflow-hidden noise">
      {/* Motion graphic: rotating rings */}
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[560px] h-[560px] pointer-events-none hidden md:block">
        <div className="absolute inset-0 rounded-full border border-white/10 animate-spin-slower" />
        <div className="absolute inset-16 rounded-full border border-dashed border-brand/30 animate-spin-slow" />
        <div className="absolute inset-32 rounded-full border border-white/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-brand rounded-full animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Copy + counter */}
        <div ref={ref}>
          <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-5">
            Data As A Competitive Advantage
          </p>
          <h2 className="text-4xl sm:text-6xl xl:text-7xl font-black uppercase leading-[0.95] tracking-tighter">
            The Right Message.
            <br />
            <span className="text-outline-light">To The Right</span> Audience.
          </h2>

          <div className="mt-12 flex items-end gap-5">
            <div className="relative">
              <span className="text-[22vw] sm:text-8xl xl:text-[9rem] font-black leading-none tracking-tighter">
                {inView ? <CountUp end={60} duration={2.6} /> : '0'}
                <span className="text-brand">M+</span>
              </span>
              <span className="absolute -top-3 -left-3 w-8 h-8 bg-brand/40 rounded-full blur-xl animate-pulse" />
            </div>
          </div>
          <p className="text-lg md:text-xl font-bold uppercase tracking-wide text-white/80 mt-4">
            Homes &amp; Businesses
          </p>
          <p className="text-white/50 font-medium max-w-md mt-6 leading-relaxed">
            Continuously refined consumer and business records — enriched with demographics, income, household size, and purchase behavior for laser-precise targeting.
          </p>
        </div>

        {/* Motion graphic: targeting dot map */}
        <div className="relative">
          <div className="relative aspect-square rounded-sm border border-white/10 bg-white/[0.02] overflow-hidden dotgrid-light">
            {/* map silhouette hint */}
            <div className="absolute inset-0 opacity-20">
              <svg viewBox="0 0 400 300" className="w-full h-full" fill="none" stroke="rgba(255,255,255,0.25)">
                <path d="M60 40 L120 28 L170 52 L225 38 L290 60 L330 100 L315 150 L350 190 L300 240 L235 260 L170 245 L110 262 L60 220 L40 150 Z" strokeWidth="1.5" />
              </svg>
            </div>

            {dots.map((dot, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${dot.left}%`,
                  top: `${dot.top}%`,
                  width: dot.size,
                  height: dot.size,
                  backgroundColor: dot.hot ? '#F97316' : 'rgba(255,255,255,0.35)',
                }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: dot.delay * 0.3, duration: 0.5 }}
              >
                {dot.hot && (
                  <span className="absolute inset-0 rounded-full bg-brand animate-ping-ring" />
                )}
              </motion.span>
            ))}

            {/* Targeting reticle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <div className="relative w-40 h-40 md:w-52 md:h-52">
                <div className="absolute inset-0 rounded-full border-2 border-brand/70" />
                <div className="absolute inset-6 rounded-full border border-brand/40" />
                <div className="absolute inset-14 rounded-full border border-brand/20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-brand rounded-full shadow-[0_0_30px_rgba(249,115,22,0.9)]" />
                <span className="absolute -top-2 -left-2 w-3 h-3 border-t-2 border-l-2 border-brand" />
                <span className="absolute -top-2 -right-2 w-3 h-3 border-t-2 border-r-2 border-brand" />
                <span className="absolute -bottom-2 -left-2 w-3 h-3 border-b-2 border-l-2 border-brand" />
                <span className="absolute -bottom-2 -right-2 w-3 h-3 border-b-2 border-r-2 border-brand" />
              </div>
            </motion.div>

            {/* Floating data readouts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="absolute top-6 right-6 bg-ink/90 border border-white/15 px-4 py-3 animate-float"
            >
              <p className="text-[9px] font-black text-brand uppercase tracking-widest">Segment</p>
              <p className="text-sm font-black">Age 35–54 · $75K+</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="absolute bottom-8 left-6 bg-ink/90 border border-white/15 px-4 py-3 animate-float-slow"
            >
              <p className="text-[9px] font-black text-brand uppercase tracking-widest">Geography</p>
              <p className="text-sm font-black">92707 · 5-mile radius</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
