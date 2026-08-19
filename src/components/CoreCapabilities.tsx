import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Database, Printer, LineChart, ArrowRight, Plus } from 'lucide-react';
import clsx from 'clsx';

const services = [
  {
    id: '01',
    title: 'Creative',
    icon: PenTool,
    description: 'Campaign strategy, concepting, design, and copywriting that cuts through the mailbox noise and drives action.',
    image: 'https://images.pexels.com/photos/6248966/pexels-photo-6248966.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=640',
    tags: ['Strategy', 'Design', 'Copywriting', 'Branding'],
  },
  {
    id: '02',
    title: 'Targeted Data',
    icon: Database,
    description: 'Audience segmentation, demographic and geographic targeting, and household-level intelligence from 60M+ records.',
    image: 'https://images.pexels.com/photos/7947635/pexels-photo-7947635.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=640',
    tags: ['Segments', 'Demographics', 'ZIP Targeting', 'Lists'],
  },
  {
    id: '03',
    title: 'Production',
    icon: Printer,
    description: 'High-quality printing, mailing, fulfillment, and packaging — managed end to end in our own production facility.',
    image: 'https://images.pexels.com/photos/31788399/pexels-photo-31788399.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=640',
    tags: ['Print', 'Mail', 'Fulfillment', 'EDDM'],
  },
  {
    id: '04',
    title: 'Analytics',
    icon: LineChart,
    description: 'Dashboards, attribution, and ROI reporting that tie every campaign dollar to measurable business results.',
    image: 'https://images.pexels.com/photos/7413936/pexels-photo-7413936.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=640',
    tags: ['Dashboards', 'Attribution', 'ROI', 'Reporting'],
  },
];

export const CoreCapabilities = () => {
  const [activeId, setActiveId] = useState(services[0].id);

  return (
    <section id="services" className="bg-cream py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-16">
          <div>
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-4">Core Capabilities</p>
            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tighter">
              Four Disciplines.
              <br />
              <span className="text-outline">One Engine.</span>
            </h2>
          </div>
          <p className="text-ink/60 font-medium max-w-sm text-sm md:text-base">
            Hover a panel to explore — every capability is integrated, so nothing falls between the cracks.
          </p>
        </div>

        {/* Desktop: expanding horizontal panels */}
        <div className="hidden lg:flex gap-3 h-[560px]" onMouseLeave={() => setActiveId(services[0].id)}>
          {services.map((service) => {
            const isActive = activeId === service.id;
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                layout
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActiveId(service.id)}
                onClick={() => setActiveId(service.id)}
                className={clsx(
                  'relative overflow-hidden cursor-pointer transition-all duration-500',
                  isActive ? 'flex-[2.6]' : 'flex-[1] hover:flex-[1.15]',
                  'bg-ink text-white'
                )}
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className={clsx(
                      'w-full h-full object-cover transition-all duration-700',
                      isActive ? 'opacity-55 scale-100' : 'opacity-25 scale-110'
                    )}
                  />
                  <div className={clsx('absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent transition-opacity duration-500', isActive ? 'opacity-90' : 'opacity-70')} />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-8">
                  <div className={clsx('flex items-center gap-4 transition-all duration-500', isActive ? 'mb-6' : 'mb-0')}>
                    <div className={clsx('p-3 border transition-all duration-500 shrink-0', isActive ? 'bg-brand border-brand text-black rotate-6' : 'border-white/40 text-white')}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] font-black text-brand tracking-[0.3em]">{service.id}</p>
                      <h3 className={clsx('font-black uppercase tracking-tight whitespace-nowrap transition-all duration-500', isActive ? 'text-4xl' : 'text-xl [writing-mode:vertical-rl] rotate-180 lg:[writing-mode:horizontal-tb]')}>
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 16 }}
                        transition={{ duration: 0.4 }}
                      >
                        <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-sm mb-5">{service.description}</p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {service.tags.map((tag) => (
                            <span key={tag} className="text-[10px] font-black uppercase tracking-widest border border-white/30 px-3 py-1.5">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="group/btn inline-flex items-center gap-2 bg-brand text-black font-black uppercase tracking-widest text-xs px-6 py-4 hover:bg-white transition-colors duration-300">
                          Learn More
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile/tablet: image accordion */}
        <div className="lg:hidden space-y-3">
          {services.map((service) => {
            const isOpen = activeId === service.id;
            const Icon = service.icon;
            return (
              <div key={service.id} className="overflow-hidden rounded-sm border border-gray-200 bg-white">
                <button
                  onClick={() => setActiveId(isOpen ? '' : service.id)}
                  className="w-full flex items-center gap-4 p-4 text-left"
                >
                  <div className={clsx('p-2.5 transition-colors duration-300 shrink-0', isOpen ? 'bg-brand text-black' : 'bg-ink text-white')}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-black text-brand tracking-widest">{service.id}</p>
                    <h3 className="font-black uppercase text-xl">{service.title}</h3>
                  </div>
                  <Plus className={clsx('w-6 h-6 text-ink/50 transition-transform duration-300 shrink-0', isOpen && 'rotate-45')} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="relative h-44">
                        <img src={service.image} alt={service.title} loading="lazy" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </div>
                      <div className="p-5">
                        <p className="text-ink/70 text-sm leading-relaxed mb-4">{service.description}</p>
                        <div className="flex flex-wrap gap-2 mb-5">
                          {service.tags.map((tag) => (
                            <span key={tag} className="text-[10px] font-black uppercase tracking-widest border border-gray-300 px-2.5 py-1">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="inline-flex items-center gap-2 bg-brand text-black font-black uppercase tracking-widest text-xs px-5 py-3.5">
                          Learn More <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
