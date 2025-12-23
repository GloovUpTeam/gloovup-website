import { useState, useEffect, useRef } from "react";
import centerLogo from "@/assets/service-center.png";
import brandingImg from "@/assets/service-branding.png";
import seoImg from "@/assets/service-seo.png";
import webImg from "@/assets/service-web.png";
import ecommerceImg from "@/assets/service-ecommerce.png";
import marketingImg from "@/assets/service-marketing.png";
import appImg from "@/assets/service-app.png";

const services = [
  { image: webImg, name: "Web Development", angle: 270 },
  { image: marketingImg, name: "Digital Marketing", angle: 330 },
  { image: seoImg, name: "SEO Optimization", angle: 30 },
  { image: brandingImg, name: "Branding & Design", angle: 90 },
  { image: appImg, name: "App Development", angle: 150 },
  { image: ecommerceImg, name: "E-Commerce Solutions", angle: 210 },
];


export const ServicesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hasHintShown, setHasHintShown] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && !hasHintShown) {
      // Show hint shortly after section becomes visible
      const startTimer = setTimeout(() => {
        setShowHint(true);
        setHasHintShown(true);
      }, 300);

      // Keep visible for exactly 3 seconds, then hide permanently
      const hideTimer = setTimeout(() => {
        setShowHint(false);
      }, 3300); // 300ms delay + 3000ms duration

      return () => {
        clearTimeout(startTimer);
      };
    }
  }, [isVisible, hasHintShown]);

  return (
    <section ref={sectionRef} className="py-8 md:py-16 relative overflow-hidden">
      {/* Background Gradient - Same as Impact Section */}
      <div className="absolute inset-0 gradient-cta" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions to elevate your brand
          </p>
        </div>

        {/* Universal Circular Layout (Scaled on Mobile) */}
        <div className="flex relative h-[320px] sm:h-[450px] md:h-[550px] items-center justify-center scale-[0.55] sm:scale-75 md:scale-100 origin-center transition-transform duration-300">
          {/* Center Logo - Clean (No Glow/Background) */}
          <div
            className={`absolute z-20 w-44 h-44 lg:w-56 lg:h-56 flex items-center justify-center animate-float transition-transform duration-700 ${isVisible ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
              }`}
          >
            <img
              src={centerLogo}
              alt="Gloov Up"
              className="w-36 h-36 lg:w-48 lg:h-48 object-contain"
            />
          </div>

          {/* Services Around Center */}
          {services.map((service, index) => {
            const radius = 210;
            const angleRad = (service.angle * Math.PI) / 180;
            const x = Math.cos(angleRad) * radius;
            const y = Math.sin(angleRad) * radius;
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className={`absolute transition-all duration-500 ease-out ${isVisible
                  ? 'scale-100 opacity-100'
                  : 'scale-50 opacity-0'
                  }`}
                style={{
                  left: `calc(50% + ${x}px - 75px)`,
                  top: `calc(50% + ${y}px - 60px)`,
                  transform: isHovered ? 'scale(1.15) rotate(-3deg)' : 'scale(1)',
                  transitionDelay: `${index * 0.1}s`,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Temporary Hint for Digital Marketing */}
                {/* Arrow Indicator for Web Development */}
                {service.name === "Web Development" && showHint && (
                  <div className="absolute left-[85%] -top-2 z-50 flex items-start gap-1 pointer-events-none animate-in fade-in duration-500 min-w-max">
                    <svg
                      width="45"
                      height="35"
                      viewBox="0 0 60 40"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] translate-y-3"
                    >
                      <path
                        d="M55 5 C 40 5, 20 25, 2 25"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10 18 L 2 25 L 12 32"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-white text-xs md:text-sm font-medium whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] pt-0 animate-pulse">
                      Tap to View
                    </span>
                  </div>
                )}

                <div
                  className={`crystal-card p-4 w-[150px] text-center cursor-pointer transition-all duration-300 animate-zoom-pulse hover:[animation-play-state:paused] active:scale-95 active:bg-primary/10 lg:active:scale-100 lg:active:bg-transparent ${isHovered ? 'glow-primary shadow-[0_0_40px_rgba(34,209,163,0.4)]' : ''
                    }`}
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <div className={`w-16 h-16 mx-auto mb-3 transition-all duration-300 ${isHovered ? 'scale-110 drop-shadow-[0_0_20px_rgba(34,209,163,0.6)]' : ''
                    }`}>
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground leading-tight">
                    {service.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
