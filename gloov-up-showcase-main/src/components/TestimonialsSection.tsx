import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Sample videos for demo/placeholder (Google Public Sample Videos - Reliable)
const testimonialVideos = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
];

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialVideos.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonialVideos.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonialVideos.length) % testimonialVideos.length);

  return (
    <section className="py-8 md:py-16 relative overflow-hidden">
      <div className="absolute inset-0 gradient-cta opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from real clients
          </p>
        </div>

        {/* Video Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 md:gap-8">
            {/* Navigation Arrow Left */}
            <button
              onClick={prevSlide}
              className="hidden md:flex w-12 h-12 rounded-full glass-card items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Videos */}
            <div className="flex gap-4 overflow-hidden">
              {[-1, 0, 1].map((offset) => {
                const index = (currentIndex + offset + testimonialVideos.length) % testimonialVideos.length;
                const isCenter = offset === 0;

                return (
                  <div
                    key={index}
                    className={`flex-shrink-0 transition-all duration-500 ${isCenter
                      ? "w-48 md:w-64 opacity-100 scale-100"
                      : "w-32 md:w-48 opacity-50 scale-90 hidden md:block"
                      }`}
                  >
                    <div className="aspect-[9/16] rounded-xl overflow-hidden glass-card flex items-center justify-center relative bg-black">
                      <video
                        src={testimonialVideos[index]}
                        className="w-full h-full object-cover"
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                      {/* Gradient Overlay for text readability if needed, but keeping it clean for now */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Arrow Right */}
            <button
              onClick={nextSlide}
              className="hidden md:flex w-12 h-12 rounded-full glass-card items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-foreground"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-foreground"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonialVideos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-primary w-6" : "bg-muted"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
