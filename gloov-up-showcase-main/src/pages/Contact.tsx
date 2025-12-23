import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const locations = [
  { city: "Chennai", angle: 0 },
  { city: "Kumbakonam", angle: 120 },
  { city: "Bangalore", angle: 240 },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <section className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-muted-foreground text-lg">
              Let's discuss your next project
            </p>
          </div>

          {/* Animated Location Circle */}
          <div className="flex justify-center mb-20">
            <div className="relative w-[280px] h-[280px] md:w-[350px] md:h-[350px]">
              {/* Circular Path (invisible) with running dots */}
              <div className="absolute inset-0">
                <svg className="w-full h-full" viewBox="0 0 350 350">
                  {/* Outer Orbit Circle (Faint) */}
                  <circle
                    cx="175"
                    cy="175"
                    r="140"
                    fill="none"
                    stroke="hsl(var(--primary) / 0.1)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  {/* Connection Paths: Chennai -> Kumbakonam -> Bangalore */}
                  <defs>
                    <path id="path-chennai-kumbakonam" d="M 175 55 L 296 235" fill="none" />
                    <path id="path-kumbakonam-bangalore" d="M 296 235 L 54 235" fill="none" />
                  </defs>

                  {/* Visible Dashed Lines */}
                  <path
                    d="M 175 55 L 296 235"
                    fill="none"
                    stroke="hsl(var(--primary) / 0.4)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                  <path
                    d="M 296 235 L 54 235"
                    fill="none"
                    stroke="hsl(var(--primary) / 0.4)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />

                  {/* Running Dots Animation */}
                  {/* Dot 1: Chennai -> Kumbakonam */}
                  <circle r="4" fill="hsl(var(--primary))" className="drop-shadow-[0_0_8px_rgba(34,209,163,0.8)]">
                    <animateMotion
                      dur="3s"
                      repeatCount="indefinite"
                      rotate="auto"
                    >
                      <mpath xlinkHref="#path-chennai-kumbakonam" />
                    </animateMotion>
                  </circle>

                  {/* Dot 2: Kumbakonam -> Bangalore */}
                  <circle r="4" fill="hsl(var(--primary))" className="drop-shadow-[0_0_8px_rgba(34,209,163,0.8)]">
                    <animateMotion
                      dur="3s"
                      begin="1.5s"
                      repeatCount="indefinite"
                      rotate="auto"
                    >
                      <mpath xlinkHref="#path-kumbakonam-bangalore" />
                    </animateMotion>
                  </circle>
                </svg>
              </div>

              {/* Location Badges */}
              {locations.map((location, index) => {
                const radius = 140;
                const angleRad = ((location.angle - 90) * Math.PI) / 180;
                const x = 175 + Math.cos(angleRad) * radius;
                const y = 175 + Math.sin(angleRad) * radius;

                return (
                  <div
                    key={index}
                    className="absolute animate-fade-in-up"
                    style={{
                      left: `${(x / 350) * 100}%`,
                      top: `${(y / 350) * 100}%`,
                      transform: "translate(-50%, -50%)",
                      animationDelay: `${index * 0.2}s`,
                    }}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full gradient-primary flex items-center justify-center shadow-[0_0_30px_rgba(34,209,163,0.5)] animate-pulse-glow">
                        <MapPin className="w-6 h-6 md:w-7 md:h-7 text-primary-foreground" />
                      </div>
                      <span className="text-sm md:text-base font-semibold text-foreground whitespace-nowrap px-3 py-1 rounded-full bg-card/80 backdrop-blur-sm border border-primary/20">
                        {location.city}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Center Element */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center border border-primary/30">
                  <span className="text-2xl md:text-3xl font-bold text-primary">G</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-2xl font-bold text-foreground mb-8">Contact Information</h2>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full crystal-card flex items-center justify-center text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground font-medium">+91 9677387448</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full crystal-card flex items-center justify-center text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-medium">hello@gloovup.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full crystal-card flex items-center justify-center text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="text-foreground font-medium">Valangaiman, Tamil Nadu 612804</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/919677387448"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full flex items-center justify-center gap-3 py-4 rounded-full gradient-primary text-primary-foreground font-semibold hover-scale inline-block text-center"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden crystal-card h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.8776!2d79.3936!3d10.8876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDUzJzE1LjQiTiA3OcKwMjMnMzYuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gloov Up Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="crystal-card p-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <h2 className="text-2xl font-bold text-foreground mb-8">Send us a Message</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Name</label>
                  <Input
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-muted/50 border-border/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Email</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-muted/50 border-border/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Mobile (Optional)</label>
                  <Input
                    placeholder="Your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-muted/50 border-border/50"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Message</label>
                  <Textarea
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-muted/50 border-border/50 min-h-[120px]"
                    required
                  />
                </div>

                <Button type="submit" variant="cta" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
