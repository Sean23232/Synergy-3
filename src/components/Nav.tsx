import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Results', href: '#results' },
  { label: 'Consumer Connect', href: '#connect' },
  { label: 'Contact', href: '#contact' },
];

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#top" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
              <img
                src="https://synergydr.com/wp-content/uploads/2015/11/SynergyLogo-10.svg"
                alt="Synergy Direct Response"
                className="h-8 md:h-10 w-auto"
              />
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative text-sm font-bold uppercase tracking-widest text-ink/70 hover:text-ink transition-colors group py-2"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="tel:8889026166"
                className="hidden md:flex items-center gap-2 text-sm font-bold text-ink/70 hover:text-brand transition-colors"
              >
                <Phone className="w-4 h-4" /> 888.902.6166
              </a>
              <a
                href="#contact"
                className="hidden sm:inline-flex bg-brand text-black font-black uppercase tracking-widest text-xs px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300"
              >
                Let's Synergize
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden p-2 text-ink"
                aria-label="Toggle menu"
              >
                {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-center px-8 pt-20">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                  className="py-5 text-4xl font-black uppercase tracking-tight border-b border-gray-200 flex items-center justify-between group"
                >
                  {link.label}
                  <span className="text-brand text-2xl opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </motion.a>
              ))}
            </div>
            <div className="px-8 pb-12 space-y-4">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block text-center bg-brand text-black font-black uppercase tracking-widest py-4"
              >
                Let's Synergize
              </a>
              <a href="tel:8889026166" className="block text-center font-bold text-ink/70">
                888.902.6166
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
