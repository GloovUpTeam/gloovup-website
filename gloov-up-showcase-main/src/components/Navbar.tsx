import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/gloov-up-logo-full.png";
import { MobileNavbar } from "./MobileNavbar";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Blog", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navbar - Visible only on md+ screens */}
      <div className="hidden md:block">
        <header
          className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
              ? "bg-background/90 backdrop-blur-lg border-b border-border/20"
              : "bg-transparent"
            }`}
        >
          <div className="container mx-auto px-4">
            <nav className="flex items-center justify-between h-20">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-0 group">
                <img
                  src={logo}
                  alt="Gloov Up"
                  className="h-9 lg:h-11 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_15px_hsl(160,72%,48%,0.5)]"
                />
              </Link>

              {/* Desktop Navigation */}
              <div className="flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`nav-underline text-sm font-medium transition-colors duration-300 ${location.pathname === link.path
                        ? "text-primary active"
                        : "text-foreground/80 hover:text-primary"
                      }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* CTA Button */}
              <div>
                <Button
                  variant="cta"
                  size="lg"
                  className="font-semibold"
                  asChild
                >
                  <Link to="/contact">Get Free Consultation</Link>
                </Button>
              </div>
            </nav>
          </div>
        </header>
      </div>

      {/* Mobile Navbar - Visible only on mobile screens */}
      <div className="md:hidden">
        <MobileNavbar />
      </div>
    </>
  );
};

