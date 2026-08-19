import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

// Stylized text wordmarks (placeholder brand lockups)
const brands = [
  { name: "McDonald's", className: 'font-black italic tracking-tight text-2xl md:text-3xl' },
  { name: 'HONDA', className: 'font-black tracking-[0.35em] text-xl md:text-2xl' },
  { name: 'Hilton', className: 'font-serif font-bold tracking-widest text-2xl md:text-3xl' },
  { name: 'at&t', className: 'font-black italic lowercase tracking-tight text-2xl md:text-3xl' },
  { name: 'Coca-Cola', className: 'font-serif italic font-black tracking-widest text-2xl md:text-3xl' },
  { name: 'Pizza Hut', className: 'font-black tracking-wider text-xl md:text-2xl' },
  { name: 'NISSAN', className: 'font-black tracking-[0.3em] text-xl md:text-2xl' },
  { name: 'BANK OF AMERICA', className: 'font-bold tracking-[0.15em] text-lg md:text-xl' },
  { name: 'Hyundai', className: 'font-serif font-bold italic text-2xl md:text-3xl' },
  { name: 'MARRIOTT', className: 'font-black tracking-[0.4em] text-lg md:text-xl' },
  { name: 'T-Mobile', className: 'font-black text-2xl md:text-3xl' },
  { name: 'WELLS FARGO', className: 'font-bold tracking-[0.2em] text-lg md:text-xl' },
];

export const LogoWall = () => {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const row = [...brands, ...brands];

  return (
    <section className="bg-white py-16 md:py-24 border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-14" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6"
        >
          <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand whitespace-nowrap">
            Trusted By Leading Brands
          </p>
          <span className="hidden md:block h-px flex-1 bg-gray-300" />
          <p className="text-xs font-bold uppercase tracking-widest text-ink/40">
            Nationwide campaigns for franchises &amp; enterprise
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex whitespace-nowrap animate-marquee w-max py-2">
          {row.map((brand, i) => (
            <span
              key={i}
              className={`mx-8 md:mx-12 text-gray-400 hover:text-black transition-colors duration-300 cursor-default ${brand.className}`}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
