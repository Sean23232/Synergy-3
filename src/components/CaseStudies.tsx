import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const caseStudies = [
  {
    client: 'Fired Pie',
    metric: '30%',
    metricLabel: 'Sales Increase',
    objective: 'Drive local store traffic & franchise sales',
    strategy: 'Consumer Connect EDDM saturation mail',
    audience: '54,000+ households in target trade areas',
    channel: 'Direct Mail · EDDM',
    result: 'Store-level sales lifted 30% following the campaign.',
    image: 'https://images.pexels.com/photos/7430701/pexels-photo-7430701.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200',
  },
  {
    client: 'Hearing Planet',
    metric: '37%',
    metricLabel: 'Conversion Rate',
    objective: 'High-value appointment generation',
    strategy: 'Targeted direct-response campaign',
    audience: 'Precisely qualified prospects by age & geography',
    channel: 'Direct Mail · Data Targeting',
    result: '37% conversion rate from a targeted direct-response campaign.',
    image: 'https://images.pexels.com/photos/7821726/pexels-photo-7821726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200',
  },
];

export const CaseStudies = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', dragFree: false });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="work" className="bg-cream py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-brand mb-4">Featured Work</p>
            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tighter">
              Case Studies
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              aria-label="Previous case study"
              className="p-3.5 border-2 border-ink text-ink hover:bg-ink hover:text-white transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next case study"
              className="p-3.5 bg-ink text-white hover:bg-brand hover:text-black transition-colors duration-300"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-5">
            {caseStudies.map((study, index) => (
              <div key={index} className="flex-[0_0_88%] sm:flex-[0_0_60%] lg:flex-[0_0_52%] min-w-0 pl-5">
                <article className="group bg-white border border-gray-200 cursor-pointer overflow-hidden h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-56 md:h-80 overflow-hidden">
                    <img
                      src={study.image}
                      alt={`${study.client} campaign`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 bg-brand text-black font-black uppercase tracking-widest text-[10px] px-3 py-2 shadow-lg">
                      {study.metric} {study.metricLabel}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/70">Case Study 0{index + 1}</p>
                        <h3 className="text-3xl md:text-4xl font-black uppercase text-white tracking-tight">{study.client}</h3>
                      </div>
                      <div className="w-11 h-11 bg-white text-ink flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm mb-6">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-ink/40 mb-1">Objective</p>
                        <p className="font-bold leading-snug">{study.objective}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-ink/40 mb-1">Channel</p>
                        <p className="font-bold leading-snug">{study.channel}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-ink/40 mb-1">Strategy</p>
                        <p className="font-bold leading-snug">{study.strategy}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-ink/40 mb-1">Audience</p>
                        <p className="font-bold leading-snug">{study.audience}</p>
                      </div>
                    </div>
                    <div className="mt-auto border-t border-gray-200 pt-5 flex items-center justify-between">
                      <p className="text-ink/60 font-medium text-sm">{study.result}</p>
                      <span className="inline-flex items-center gap-1.5 text-brand font-black uppercase tracking-widest text-xs group-hover:gap-3 transition-all duration-300">
                        Read Case Study <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            ))}

            {/* CTA card */}
            <div className="flex-[0_0_88%] sm:flex-[0_0_60%] lg:flex-[0_0_52%] min-w-0 pl-5">
              <div className="bg-ink text-white h-full min-h-[520px] flex flex-col items-center justify-center text-center p-10 relative overflow-hidden noise">
                <div className="absolute inset-0 dotgrid-light opacity-60" />
                <div className="relative z-10">
                  <p className="text-xs font-black uppercase tracking-[0.3em] text-brand mb-6">Next Up</p>
                  <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight">
                    Your Brand
                    <br />
                    Could Be
                    <br />
                    <span className="text-outline-light">Next.</span>
                  </h3>
                  <p className="text-white/60 font-medium mt-6 max-w-sm mx-auto">
                    The next case study we write could be yours. Let's build a campaign worth talking about.
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-brand text-black font-black uppercase tracking-widest text-xs px-8 py-4 mt-8 hover:bg-white transition-colors duration-300"
                  >
                    Start Your Campaign <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
