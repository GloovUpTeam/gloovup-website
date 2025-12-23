import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  { name: "Clikes", url: "https://clikes.in/" },
  { name: "Timizi", url: "https://www.timizi.com/" },
  { name: "GT Global Pest Control", url: "https://gtglobalpestcontrol.com/" },
  { name: "Giftanza Hub", url: "https://giftanzahub.com/" },
  { name: "PowerShift", url: "https://powershift.in/" },
  { name: "Lavieto", url: "https://lavieto.com/" },
  { name: "Duckin", url: "https://duckin.in/" },
];

export const ProjectsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section className="py-8 md:py-16 relative overflow-hidden bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            Showcasing our best work
          </p>
        </div>

        {/* Laptop Frame */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative">
            {/* Laptop Top */}
            <div className="relative bg-card rounded-t-2xl border border-border/30 p-2 md:p-4">
              {/* Browser Bar */}
              <div className="flex items-center gap-2 mb-2 md:mb-4 px-2">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-destructive/50" />
                  <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="flex-1 bg-muted/50 rounded-full px-3 py-1 text-xs text-muted-foreground truncate">
                  {projects[currentIndex].url}
                </div>
              </div>

              {/* Screen */}
              <div className="relative aspect-video bg-muted rounded-lg overflow-hidden group-hover:bg-muted/80 transition-colors">
                <img
                  src={`https://image.thum.io/get/width/1200/crop/800/noanimate/${projects[currentIndex].url}`}
                  alt={`${projects[currentIndex].name} Preview`}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Laptop Bottom */}
            <div className="h-4 md:h-6 bg-gradient-to-b from-card to-muted rounded-b-lg" />
            <div className="h-2 md:h-3 bg-muted mx-auto w-1/3 rounded-b-xl" />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>

            <Button
              variant="cta"
              size="lg"
              className="hover-scale"
              asChild
            >
              <a href={projects[currentIndex].url} target="_blank" rel="noopener noreferrer">
                Visit Site <ExternalLink className="ml-2 w-4 h-4" />
              </a>
            </Button>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {projects.map((_, index) => (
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
