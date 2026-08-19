import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const stats = [
  {
    value: 30,
    suffix: '%',
    label: 'Sales Increase',
    context: 'for Fired Pie following a Consumer Connect direct mail campaign',
  },
  {
    value: 37,
    suffix: '%',
    label: 'Conversion Rate',
    context: 'for Hearing Planet from a targeted direct-response campaign',
  },
  {
    value: 54,
    suffix: 'K',
    label: 'Prospects Targeted',
    context: 'households reached in the Hearing Planet campaign',
  },
  {
    value: 60,
    suffix: 'M+',
    label: 'Database Records',
    context: 'homes & businesses available for every campaign we build',
  },
];

export const ProofResults = () => {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="results" className="relative bg-brand text-black py-20 md:py-32 overflow-hidden">
      <p className="absolute -top-10 -right-10 text-[16vw] font-black leading-none text-black/5 select-none pointer-events-none hidden md:block">
        ROI
      </p>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <h2 className="text-5xl sm:text-6xl xl:text-8xl font-black uppercase leading-[0.9] tracking-tighter">
            The Proof Is
            <br />
            In The Pudding.
          </h2>
          <p className="max-w-xs text-black/70 font-bold uppercase tracking-wide text-sm leading-relaxed">
            Real campaigns. Real audiences. Numbers that speak for themselves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-px bg-black/15 border border-black/15">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-brand p-7 md:p-9 group hover:bg-black hover:text-white transition-colors duration-500"
            >
              <div className="text-6xl md:text-7xl font-black tracking-tighter leading-none">
                {inView ? <CountUp end={stat.value} duration={2.4} delay={0.3} /> : '0'}
                <span className="text-black/60 group-hover:text-brand transition-colors">{stat.suffix}</span>
              </div>
              <div className="mt-5 pt-5 border-t-2 border-black/20 group-hover:border-brand/50 transition-colors">
                <p className="font-black uppercase tracking-wide text-lg md:text-xl">{stat.label}</p>
                <p className="text-black/60 group-hover:text-white/60 font-medium text-sm mt-2 leading-relaxed">{stat.context}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
