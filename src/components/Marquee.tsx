const items = ['Creative', 'Targeted Data', 'Production', 'Analytics', 'Measurable ROI', 'Direct Mail', 'Consumer Connect'];

export const Marquee = () => {
  const row = [...items, ...items];
  return (
    <div className="bg-ink text-white py-4 md:py-5 overflow-hidden border-y-4 border-brand">
      <div className="flex whitespace-nowrap animate-marquee-fast w-max">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="text-sm md:text-lg font-black uppercase tracking-[0.2em] px-6">{item}</span>
            <span className="text-brand text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
