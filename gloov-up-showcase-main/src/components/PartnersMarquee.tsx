import { useState } from "react";

const partners = [
  "Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix",
  "Spotify", "Adobe", "Salesforce", "Oracle", "IBM", "Intel",
];

export const PartnersMarquee = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="py-6 md:py-12 overflow-hidden border-y border-border/20">
      <div className="container mx-auto px-4 mb-4 md:mb-6">
        <h3 className="text-center text-muted-foreground text-sm uppercase tracking-widest">
          Trusted by Leading Brands
        </h3>
      </div>

      <div
        className="relative space-y-6"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Row 1 - Left to Right */}
        <div className="relative overflow-hidden w-full">
          <div
            className={`flex w-max ${isPaused ? '' : 'animate-marquee-left'}`}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {[...partners, ...partners, ...partners, ...partners].map((partner, index) => (
              <div
                key={`row1-${index}`}
                className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center group"
              >
                <span className="text-xl md:text-3xl font-bold text-muted-foreground/30 group-hover:text-primary group-hover:glow-text transition-all duration-300 whitespace-nowrap cursor-pointer hover:scale-110 transform">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Right to Left */}
        <div className="relative overflow-hidden w-full">
          <div
            className={`flex w-max ${isPaused ? '' : 'animate-marquee-right'}`}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {[...partners.slice().reverse(), ...partners.slice().reverse(), ...partners.slice().reverse(), ...partners.slice().reverse()].map((partner, index) => (
              <div
                key={`row2-${index}`}
                className="flex-shrink-0 mx-8 md:mx-12 flex items-center justify-center group"
              >
                <span className="text-xl md:text-3xl font-bold text-muted-foreground/30 group-hover:text-primary group-hover:glow-text transition-all duration-300 whitespace-nowrap cursor-pointer hover:scale-110 transform">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
