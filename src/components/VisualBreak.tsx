import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight } from 'lucide-react';

export const VisualBreak = () => {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section className="relative min-h-[70vh] md:h-[80vh] w-full overflow-hidden flex items-center justify-center">
      {/* Banner video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        poster="https://images.pexels.com/videos/29906414/being-made-factory-machine-newspaper-29906414.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=720&w=1280"
      >
        <source src="https://videos.pexels.com/video-files/29906414/12837350_3840_2160_24fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-ink/75" />

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm font-black uppercase tracking-[0.35em] text-brand mb-6"
        >
          Strategy · Data · Production · Analytics
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.95] text-white"
        >
          Make Great
          <br />
          <span className="relative inline-block">
            Things Happen.
            <motion.span
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-2 left-0 right-0 h-3 md:h-4 bg-brand origin-left"
            />
          </span>
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 bg-brand text-black font-black uppercase tracking-widest text-sm px-10 py-5 hover:bg-white transition-colors duration-300 shadow-2xl shadow-brand/40"
          >
            Start A Conversation
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
