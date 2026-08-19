import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Database, Layers, Zap, LineChart, Users, ArrowRight } from 'lucide-react';

const features = [
  { icon: Target, title: 'Strategy-First Thinking', copy: 'Every campaign begins with your business goals — then creative, data, and media decisions follow the plan.' },
  { icon: Database, title: '60M+ Audience Database', copy: 'One of the deepest consumer & business databases in the industry, refined daily.' },
  { icon: Layers, title: 'Everything Under One Roof', copy: 'Strategy, creative, print, mail, and analytics — one accountable team, zero handoffs.' },
  { icon: Zap, title: 'Direct-Response Specialists', copy: 'Decades of campaigns built to make the phone ring, the coupon come in, and the sale close.' },
  { icon: LineChart, title: 'Measurable Analytics', copy: 'Campaign dashboards that tie every dollar spent to revenue returned.' },
  { icon: Users, title: 'Experienced Professionals', copy: 'Seasoned marketers, designers, data scientists, and production pros on every account.' },
];

export const WhySynergy = () => {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" className="bg-cream py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sticky-ish intro */}
          <div className="lg:col-span-4" ref={ref}>
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-4">Why Synergy</p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95]">
              The Synergy
              <br />
              Difference.
            </h2>
            <div className="mt-8 relative overflow-hidden rounded-sm">
              <img
                src="https://images.pexels.com/photos/1181346/pexels-photo-1181346.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=600"
                alt="Synergy marketing team planning a campaign"
                loading="lazy"
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-brand text-black px-4 py-2.5 shadow-xl">
                <p className="text-[10px] font-black uppercase tracking-widest">Since</p>
                <p className="font-black text-xl leading-none">2001</p>
              </div>
            </div>
          </div>

          {/* Numbered rows */}
          <div className="lg:col-span-8 space-y-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative bg-white border border-gray-200 p-5 md:p-7 flex items-center gap-5 md:gap-8 hover:bg-ink hover:border-ink transition-colors duration-400 cursor-default overflow-hidden"
                >
                  <span className="text-2xl md:text-4xl font-black text-brand/30 group-hover:text-brand/70 transition-colors tabular-nums shrink-0">
                    0{i + 1}
                  </span>
                  <div className={clsxShrink}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-black uppercase tracking-tight text-lg md:text-2xl flex items-center gap-3 flex-wrap">
                      {f.title}
                    </h3>
                    <p className="text-ink/60 group-hover:text-white/60 font-medium text-sm md:text-base mt-1 leading-relaxed transition-colors">
                      {f.copy}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-brand shrink-0 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const clsxShrink = 'p-3 bg-brand text-black shrink-0 hidden sm:flex';
