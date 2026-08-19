import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown } from 'lucide-react';

const stats = [
  { value: '30%', label: 'Sales Lift', delay: 0.9 },
  { value: '37%', label: 'Conv. Rate', delay: 1.05 },
  { value: '60M+', label: 'Records', delay: 1.2 },
];

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-white flex items-center">
      {/* Banner video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-center opacity-70"
          poster="https://images.pexels.com/videos/9306129/pexels-photo-9306129.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1280"
        >
          <source src="https://videos.pexels.com/video-files/9306129/9306129-uhd_4096_2160_30fps.mp4" type="video/mp4" />
        </video>
        {/* Light overlay so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/60" />
      </div>

      {/* Floating motion-graphic stat chips (desktop) */}
      <div className="absolute inset-0 z-10 hidden md:block pointer-events-none">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: s.delay, duration: 0.6 }}
            className={`absolute animate-float${i === 1 ? '-slow' : ''}`}
            style={{
              top: i === 0 ? '22%' : i === 1 ? '64%' : '30%',
              left: i === 0 ? '8%' : i === 1 ? '10%' : 'auto',
              right: i === 2 ? '8%' : 'auto',
              animationDelay: `${i * 1.3}s`,
            }}
          >
            <div className="bg-white/90 backdrop-blur border border-gray-200 shadow-xl px-6 py-4 rounded-sm">
              <p className="text-3xl font-black text-brand">{s.value}</p>
              <p className="text-xs font-bold uppercase tracking-widest text-ink/60">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 text-xs md:text-sm font-black uppercase tracking-[0.25em] text-brand mb-6 bg-brand/10 px-4 py-2"
        >
          <span className="w-2 h-2 bg-brand rounded-full animate-pulse" />
          Direct Response Marketing Agency
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="text-[13vw] leading-[0.95] sm:text-7xl md:text-8xl xl:text-[7.5rem] font-black uppercase tracking-tighter text-ink"
        >
          Ignite Your
          <br />
          <span className="relative inline-block">
            Brand.
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="absolute -bottom-2 left-0 right-0 h-3 md:h-4 bg-brand origin-left"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 max-w-xl text-base md:text-xl text-ink/70 font-medium leading-relaxed"
        >
          Direct response marketing built around creativity, data, production, and measurable results — from a team with decades of real-world campaign experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
        >
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-3 bg-brand text-black font-black uppercase tracking-widest text-sm px-9 py-5 transition-all duration-300 hover:bg-ink hover:text-white shadow-lg shadow-brand/30"
          >
            Let's Synergize
            <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-3 border-2 border-ink/80 text-ink font-black uppercase tracking-widest text-sm px-9 py-[18px] transition-all duration-300 hover:bg-ink hover:text-white"
          >
            Explore Our Services
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#strategy"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-ink/50 hover:text-brand transition-colors"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  );
};
