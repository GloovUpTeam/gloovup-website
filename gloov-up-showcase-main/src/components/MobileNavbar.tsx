import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/gloov-up-logo-full.png";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
];

export const MobileNavbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-[10000] h-20 bg-black/95 backdrop-blur-lg border-b border-white/10 flex items-center justify-between px-4 transition-none">
                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-0"
                    onClick={() => setIsOpen(false)}
                >
                    <img
                        src={logo}
                        alt="Gloov Up"
                        className="h-8 w-auto object-contain"
                    />
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    className="text-foreground p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </header>

            {/* Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 top-20 z-[9999] bg-black/95 backdrop-blur-xl animate-slide-in-right">
                    <div className="flex flex-col items-center gap-6 pt-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={`text-lg font-medium transition-colors ${location.pathname === link.path
                                        ? "text-primary"
                                        : "text-foreground/80"
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button
                            variant="cta"
                            size="lg"
                            className="mt-4"
                            asChild
                        >
                            <Link to="/contact" onClick={() => setIsOpen(false)}>
                                Get Free Consultation
                            </Link>
                        </Button>
                    </div>
                </div>
            )}

            {/* Structural Spacer - Pushes content down by 80px (h-20) */}
            <div className="h-20 w-full" aria-hidden="true" />
        </>
    );
};
