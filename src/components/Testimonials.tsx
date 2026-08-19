import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    quote:
      "Synergy rebuilt our direct mail program from the ground up. The creative was sharp, the targeting was surgical, and the sales lift showed up on the P&L within one quarter.",
    name: 'Director of Marketing',
    company: 'National Franchise Group',
  },
  {
    quote:
      "Their Consumer Connect campaign hit our trade areas with precision. We saw a 37% conversion rate on a campaign most agencies told us wouldn't work. They understand response.",
    name: 'VP, Client Success',
    company: 'Hearing Planet',
  },
  {
    quote:
      "One partner for strategy, creative, print, and reporting. Synergy made our marketing measurable for the first time — and our board noticed.",
    name: 'Chief Marketing Officer',
    company: 'Multi-Location Retailer',
  },
];

export const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [index, setIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left rail */}
          <div className="lg:col-span-4">
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-4">Client Feedback</p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter mb-8">
              What Clients
              <br />
              Say.
            </h2>
            <div className="flex items-center gap-6">
              <span className="text-sm font-black tabular-nums text-ink/50">
                0{index + 1} <span className="text-ink/25">/ 0{testimonials.length}</span>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={scrollPrev}
                  aria-label="Previous testimonial"
                  className="p-3 border-2 border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-300"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={scrollNext}
                  aria-label="Next testimonial"
                  className="p-3 bg-ink text-white hover:bg-brand hover:text-black transition-colors duration-300"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Carousel */}
          <div className="lg:col-span-8 overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t, i) => (
                <div key={i} className="flex-[0_0_100%] min-w-0 pl-4">
                  <figure className="bg-cream border border-gray-200 p-7 md:p-12 relative h-full">
                    <span className="absolute -top-6 left-7 text-[7rem] md:text-[9rem] leading-none font-black text-brand select-none">
                      "
                    </span>
                    <blockquote className="relative text-xl md:text-3xl xl:text-[2.1rem] font-bold leading-snug tracking-tight pt-10 md:pt-14 text-balance">
                      {t.quote}
                    </blockquote>
                    <figcaption className="mt-10 flex items-center gap-5 border-t border-gray-300 pt-6">
                      <div className="w-12 h-12 rounded-full bg-ink text-brand flex items-center justify-center font-black shrink-0">
                        {t.company.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-lg">{t.name}</p>
                        <p className="text-brand font-bold uppercase tracking-widest text-xs mt-0.5">{t.company}</p>
                      </div>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
