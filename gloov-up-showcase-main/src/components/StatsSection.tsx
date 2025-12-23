import { useEffect, useState, useRef } from "react";

const stats = [
  { value: 292, suffix: "+", label: "Clients" },
  { value: 600, suffix: "+", label: "Projects" },
  { value: 7, suffix: "", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Satisfaction" },
];

const CountUp = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = target / (duration / 16);

          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className="text-3xl md:text-5xl font-bold text-primary glow-text">
      {count}{suffix}
    </div>
  );
};

export const StatsSection = () => {
  return (
    <section className="py-8 md:py-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-cta" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Impact
          </h2>
          <p className="text-muted-foreground text-lg">
            Proven Track Record – Numbers That Matter
          </p>
        </div>

        {/* Stats Grid - 4 cols desktop, 2 cols mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="crystal-card p-6 md:p-8 text-center group"
            >
              <CountUp target={stat.value} suffix={stat.suffix} />
              <p className="text-sm md:text-base text-muted-foreground mt-3">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
