import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';

const inputClass =
  'w-full bg-transparent border-b-2 border-gray-300 pb-2.5 text-ink placeholder:text-ink/30 focus:border-brand focus:outline-none transition-colors duration-300 text-sm md:text-base';

export const Contact = () => {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative bg-white py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 dotgrid opacity-60 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left */}
          <div>
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-4">Contact</p>
            <h2 className="text-5xl sm:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
              Let's
              <br />
              Synergize.
            </h2>
            <p className="mt-6 text-ink/70 font-medium max-w-md leading-relaxed">
              Tell us where you want to go. We'll bring the strategy, the data, the creative, and the production to get you there.
            </p>

            <div className="mt-10 space-y-6">
              <a href="tel:8889026166" className="group flex items-center gap-5 w-fit">
                <span className="p-4 bg-ink text-brand group-hover:bg-brand group-hover:text-black transition-colors duration-300">
                  <Phone className="w-6 h-6" />
                </span>
                <span>
                  <span className="block text-[10px] font-black uppercase tracking-widest text-ink/40">Call Us</span>
                  <span className="font-black text-xl md:text-2xl">888.902.6166</span>
                </span>
              </a>
              <div className="flex items-center gap-5">
                <span className="p-4 bg-ink text-brand">
                  <MapPin className="w-6 h-6" />
                </span>
                <span>
                  <span className="block text-[10px] font-black uppercase tracking-widest text-ink/40">Visit Us</span>
                  <span className="font-black text-lg md:text-xl leading-tight">
                    130 E Alton Ave.
                    <br />
                    Santa Ana, CA 92707
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-gray-200 shadow-2xl shadow-black/5 p-6 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="min-h-[420px] flex flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.15 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-brand" strokeWidth={1.5} />
                  </motion.div>
                  <h3 className="font-black uppercase text-3xl mt-6">Message Received</h3>
                  <p className="text-ink/60 font-medium mt-3 max-w-xs">
                    Thanks for reaching out — a Synergy strategist will contact you within one business day.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">First Name *</label>
                      <input required type="text" className={inputClass} placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">Last Name *</label>
                      <input required type="text" className={inputClass} placeholder="Smith" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">Email *</label>
                      <input required type="email" className={inputClass} placeholder="john@company.com" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">Phone</label>
                      <input type="tel" className={inputClass} placeholder="(555) 000-0000" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">Company</label>
                      <input type="text" className={inputClass} placeholder="Company name" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">Website</label>
                      <input type="url" className={inputClass} placeholder="www.example.com" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-ink/50 mb-2">
                      What can we help you accomplish?
                    </label>
                    <textarea rows={4} className={`${inputClass} resize-none`} placeholder="Tell us about your campaign goals..." />
                  </div>
                  <button
                    type="submit"
                    className="group w-full bg-brand text-black font-black uppercase tracking-widest text-sm py-5 flex items-center justify-center gap-3 hover:bg-ink hover:text-white transition-colors duration-300 shadow-lg shadow-brand/30"
                  >
                    Start Your Campaign
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
