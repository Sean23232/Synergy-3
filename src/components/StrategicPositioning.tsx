import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowDown } from 'lucide-react';

const flow = ['Creative', 'Data', 'Production', 'Analytics'];

export const StrategicPositioning = () => {
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: true });

  return (
    <section id="strategy" className="relative bg-white py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial headline */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-5"
            >
              Strategic Positioning
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-5xl sm:text-6xl xl:text-8xl font-black uppercase leading-[0.95] tracking-tighter"
            >
              Your Goals.
              <br />
              <span className="text-outline">Our</span> Expertise.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 text-base md:text-xl text-ink/70 font-medium max-w-lg leading-relaxed"
            >
              We are a full-service direct response company: strategy, creative, data, production, and analytics under one roof — engineered to move people to act and prove every dollar you spend.
            </motion.p>

            {/* Animated flow */}
            <div ref={ref} className="mt-12 space-y-3">
              {flow.map((word, i) => (
                <div key={word}>
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, delay: 0.15 + i * 0.15 }}
                    className="group flex items-center gap-5 cursor-default"
                  >
                    <span className="text-xs font-black text-brand tabular-nums">0{i + 1}</span>
                    <span className="text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight text-ink/85 group-hover:text-brand transition-colors duration-300">
                      {word}
                    </span>
                    <span className="flex-1 h-px bg-gray-300 group-hover:bg-brand transition-colors duration-300" />
                    <ArrowDown className="w-5 h-5 text-gray-300 group-hover:text-brand transition-colors rotate-0 group-hover:translate-y-1" />
                  </motion.div>
                  {i < flow.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={inView ? { scaleY: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
                      className="ml-[7px] w-[2px] h-6 bg-brand/40 origin-top"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Imagery side */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative overflow-hidden rounded-sm group"
              >
                <img
                  src="https://images.pexels.com/photos/6248966/pexels-photo-6248966.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
                  alt="Marketing strategists presenting campaign creative"
                  loading="lazy"
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="relative overflow-hidden rounded-sm group mt-8 md:mt-16"
              >
                <img
                  src="https://images.pexels.com/photos/7947754/pexels-photo-7947754.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700"
                  alt="Campaign performance bar chart on printed report"
                  loading="lazy"
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 bg-white shadow-lg px-4 py-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-ink/50">ROI Reporting</p>
                  <p className="text-sm font-black">Every dollar accounted for</p>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="absolute -top-4 -right-2 md:-right-4 bg-brand text-black px-5 py-4 shadow-2xl shadow-brand/40 rotate-2"
            >
              <p className="text-2xl md:text-3xl font-black leading-none">20+</p>
              <p className="text-[10px] font-black uppercase tracking-widest mt-1">Years Direct Response</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
