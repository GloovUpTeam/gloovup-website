import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
// import { supabase } from "@/config/supabase";
// import { Database } from "@/types/supabase";

// type HeroSlide = Database['public']['Tables']['hero_slides']['Row'];
interface HeroSlide {
  id: string;
  title: string | null;
  description: string | null;
  image_url: string;
  is_active: boolean;
  order_index: number;
  created_at: string;
}

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // STATIC DATA - Frontend Only Mode
  const slides = [
    {
      id: "static-1",
      title: "Digital Success Partner",
      description: "We help businesses grow with cutting-edge digital solutions and strategic marketing.",
      image_url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
      is_active: true,
      order_index: 1,
      created_at: new Date().toISOString()
    },
    {
      id: "static-2",
      title: "Creative Innovation",
      description: "Transforming ideas into reality with modern web design and development.",
      image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
      is_active: true,
      order_index: 2,
      created_at: new Date().toISOString()
    }
  ];

  /* 
   * REMOVED SUPABASE FETCH LOGIC 
   * The app now runs in pure frontend mode.
   */
  const loading = false; // No loading state needed for static data

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      handleSlideChange((currentSlide + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [currentSlide, slides.length]);

  const handleSlideChange = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 700);
  };

  if (loading) {
    return (
      <section className="min-h-[500px] lg:min-h-[600px] flex items-center justify-center pt-20 pb-8 bg-background">
        <div className="animate-pulse w-full max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* Skeleton matching layout */}
          <div className="space-y-4">
            <div className="h-12 w-3/4 bg-muted/20 rounded-lg" />
            <div className="h-12 w-1/2 bg-muted/20 rounded-lg" />
            <div className="h-24 w-full bg-muted/20 rounded-lg mt-8" />
            <div className="h-14 w-48 bg-muted/20 rounded-lg mt-8" />
          </div>
          <div className="aspect-video bg-muted/20 rounded-xl" />
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    // REQUIREMENT: Show minimal placeholder if no data (e.g. empty table)
    // "Hero Section must NOT be ... conditionally hidden."
    return (
      <section className="min-h-[400px] flex flex-col items-center justify-center bg-background border-b border-border/50 text-center px-4">
        <div className="max-w-md mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-muted-foreground/50">Hero Section</h2>
          <p className="text-muted-foreground">
            Hero Section
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center pt-20 pb-6 lg:pb-8 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`transition-all duration-700 ${index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8 absolute pointer-events-none"
                  }`}
              >
                {index === currentSlide && (
                  <>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4">
                      {slide.title ? (
                        <span className="text-foreground block animate-fade-in-up">
                          {slide.title}
                        </span>
                      ) : (
                        // Fallback title to maintain strict layout if DB title is empty?
                        // User said "hero_slides ... title (text, nullable)".
                        // And "Remove... static content".
                        // If null, we might just not render anything or render a default?
                        // "Your Digital Success Partner" is effectively the brand tagline.
                        // I'll keep it as a fallback ONLY if title is missing, but requirements say "Remove hardcoded".
                        // Let's assume title is provided or render nothing.
                        null
                      )}
                    </h1>

                    {/* Description from DB */}
                    <p
                      className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-8 animate-fade-in-up"
                      style={{ animationDelay: "0.3s" }}
                    >
                      {slide.description}
                    </p>

                    {/* CTA Buttons */}
                    <div
                      className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up"
                      style={{ animationDelay: "0.4s" }}
                    >
                      <Button
                        variant="cta"
                        size="xl"
                        className="group"
                        asChild
                      >
                        <Link to="/contact">
                          Get Free Consultation
                          <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative">
              {/* Glow Effect Behind Image */}
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-3xl opacity-50" />

              {/* Glassmorphism Frame */}
              {/* Requirement: fixed aspect-ratio container, 16:9 ratio */}
              <div className="relative glass-card p-2 rounded-2xl overflow-hidden">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                  {slides.map((slide, index) => (
                    <div
                      key={slide.id}
                      className={`absolute inset-0 transition-all duration-700 ease-out ${index === currentSlide
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-110"
                        }`}
                    >
                      {/* Failsafe: hide slide if image_url broken? 
                          We can't easily check validity before render without overhead.
                          But we can use onError to hide it? 
                          React generic onError. */}
                      <img
                        src={slide.image_url}
                        alt={slide.title || "Hero slide"}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          // If image fails, the slide will be blank. 
                        }}
                      />
                      {/* Subtle overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-background/30" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 border border-primary/30 rounded-full animate-pulse-glow hidden lg:block" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full blur-xl" />
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        {slides.length > 1 && (
          <div className="flex justify-center gap-3 mt-12 lg:mt-16">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => handleSlideChange(index)}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide
                  ? "bg-primary w-8"
                  : "bg-muted hover:bg-primary/50 w-2"
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
