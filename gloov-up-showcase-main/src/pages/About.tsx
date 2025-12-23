import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import logo from "@/assets/gloov-logo.png";
import { AboutGloovup } from "@/components/AboutGloovup";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <AboutGloovup />
        <section className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Meet Our Founder
            </h1>
            <p className="text-muted-foreground text-lg">
              The vision behind Gloov Up
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Founder Avatar */}
              <div className="flex-shrink-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl gradient-primary p-1 glow-primary">
                  <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center">
                    <img
                      src={logo}
                      alt="Founder"
                      className="w-32 h-32 md:w-40 md:h-40 object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Founder Info */}
              <div className="text-center md:text-left animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Arunachalam
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm Arunachalam, Founder & CEO of Gloov Up Agency. A lawyer, entrepreneur,
                  and marketer from Kumbakonam, I started Gloov Up with a vision to empower
                  businesses with technology, creativity, and growth strategies. From working
                  with startups to international companies, my journey has always been about
                  delivering measurable impact and building long-term partnerships.
                </p>

                <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="glass-card px-6 py-3">
                    <span className="text-primary font-bold text-xl">600+</span>
                    <span className="text-muted-foreground ml-2">Clients Served</span>
                  </div>
                  <div className="glass-card px-6 py-3">
                    <span className="text-primary font-bold text-xl">7+</span>
                    <span className="text-muted-foreground ml-2">Years Experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Company Values */}
          <div className="mt-24 grid md:grid-cols-3 gap-8">
            {[
              { title: "Innovation", description: "We embrace cutting-edge technology to deliver exceptional results." },
              { title: "Excellence", description: "Quality is at the heart of everything we create." },
              { title: "Partnership", description: "We build lasting relationships with our clients." },
            ].map((value, index) => (
              <div
                key={index}
                className="glass-card p-8 text-center hover-scale animate-fade-in-up"
                style={{ animationDelay: `${0.6 + index * 0.2}s` }}
              >
                <h3 className="text-xl font-bold text-primary mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
