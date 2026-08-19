import { Phone, MapPin, ArrowUp } from 'lucide-react';

const socials = [
  {
    label: 'LinkedIn',
    path: 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z',
  },
  {
    label: 'Facebook',
    path: 'M13.5 21v-8.25h2.77l.41-3.22H13.5V7.47c0-.93.26-1.57 1.6-1.57h1.7V3.02c-.3-.04-1.3-.13-2.47-.13-2.44 0-4.11 1.49-4.11 4.23v2.41H7.45v3.22h2.77V21h3.28z',
  },
  {
    label: 'Instagram',
    path: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  },
  {
    label: 'X',
    path: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z',
  },
];

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Case Studies', href: '#work' },
  { label: 'Results', href: '#results' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = ['Creative Strategy', 'Targeted Data', 'Print Production', 'Campaign Analytics', 'Consumer Connect', 'Direct Mail'];

export const Footer = () => {
  return (
    <footer className="bg-ink text-white pt-16 md:pt-20 pb-8 relative overflow-hidden noise">
      {/* Animated brand element */}
      <div className="absolute -bottom-24 -right-10 text-[12rem] md:text-[18rem] font-black leading-none text-white/[0.03] select-none pointer-events-none">
        S
      </div>
      <div className="absolute top-10 right-10 w-3 h-3 bg-brand rounded-full animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <img
              src="https://synergydr.com/wp-content/uploads/2015/11/SynergyLogo-10.svg"
              alt="Synergy Direct Response"
              className="h-10 md:h-12 w-auto brightness-0 invert"
            />
            <p className="text-white/50 text-sm font-medium mt-5 max-w-xs leading-relaxed">
              A full-service direct response company. Creative, data, production, and analytics — engineered for measurable ROI.
            </p>
            <div className="flex gap-3 mt-7">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  className="p-2.5 border border-white/15 text-white/60 hover:bg-brand hover:border-brand hover:text-black transition-colors duration-300"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-brand mb-5">Company</h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm font-medium text-white/60 hover:text-white transition-colors group inline-flex items-center gap-2">
                    <span className="w-0 group-hover:w-3 h-px bg-brand transition-all duration-300" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-brand mb-5">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm font-medium text-white/60 hover:text-white transition-colors group inline-flex items-center gap-2">
                    <span className="w-0 group-hover:w-3 h-px bg-brand transition-all duration-300" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-brand mb-5">Contact</h4>
            <ul className="space-y-4 text-sm font-medium text-white/60">
              <li>
                <a href="tel:8889026166" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Phone className="w-4 h-4 text-brand shrink-0" /> 888.902.6166
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>
                  130 E Alton Ave.
                  <br />
                  Santa Ana, CA 92707
                </span>
              </li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-6 bg-brand text-black font-black uppercase tracking-widest text-[11px] px-5 py-3.5 hover:bg-white transition-colors duration-300"
            >
              Let's Synergize
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-xs text-white/40 font-medium">
            © {new Date().getFullYear()} Synergy Direct Response. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-white/40 font-medium">
            <a href="#top" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#top" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#top" className="hover:text-white transition-colors">Sitemap</a>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white/50 hover:text-brand transition-colors"
          >
            Back to top <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
