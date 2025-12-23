import { useState } from "react";
import { Rocket, Palette, Handshake } from "lucide-react";
// import { supabase } from "@/config/supabase";

export const AboutGloovup = () => {
    // STATIC DATA - Frontend Only Mode
    const description = "Gloovup is a creative digital agency focused on building powerful digital experiences for startups and growing businesses.";
    const loading = false;

    /*
    useEffect(() => {
        fetchAbout();
    }, []);

    const fetchAbout = async () => {
        ...
    };
    */

    return (
        <section className="container mx-auto px-4 mb-24 relative">
            <div className="text-center animate-fade-in-up">
                {/* Small highlight text */}
                <span className="inline-block text-primary font-bold tracking-wider text-sm uppercase mb-4 glow-text">
                    About Gloovup
                </span>

                {/* Main Heading */}
                <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 max-w-3xl mx-auto leading-tight">
                    Your Growth Partner in the Digital World
                </h2>

                {/* Description */}
                <div className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed min-h-[100px]">
                    {loading ? (
                        <div className="animate-pulse flex flex-col gap-2">
                            <div className="h-4 bg-muted/20 rounded w-full"></div>
                            <div className="h-4 bg-muted/20 rounded w-5/6 mx-auto"></div>
                            <div className="h-4 bg-muted/20 rounded w-4/6 mx-auto"></div>
                        </div>
                    ) : (
                        <p>{description || "Gloovup is a creative digital agency focused on building powerful digital experiences for startups and growing businesses."}</p>
                    )}
                </div>

                {/* Highlights */}
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
                    <div className="glass-card p-6 flex flex-col items-center hover-scale">
                        <Rocket className="w-10 h-10 text-primary mb-4 glow-primary-sm" />
                        <h3 className="font-bold text-lg mb-1">Growth-Driven Solutions</h3>
                        <p className="text-sm text-muted-foreground">Digital Solutions</p>
                    </div>
                    <div className="glass-card p-6 flex flex-col items-center hover-scale">
                        <Palette className="w-10 h-10 text-primary mb-4 glow-primary-sm" />
                        <h3 className="font-bold text-lg mb-1">Modern UI & Tech</h3>
                        <p className="text-sm text-muted-foreground">Secure & Scalable</p>
                    </div>
                    <div className="glass-card p-6 flex flex-col items-center hover-scale">
                        <Handshake className="w-10 h-10 text-primary mb-4 glow-primary-sm" />
                        <h3 className="font-bold text-lg mb-1">Long-Term Partnerships</h3>
                        <p className="text-sm text-muted-foreground">Client Focused</p>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                    <div className="glass-card py-4 px-6 flex flex-col justify-center items-center">
                        <span className="text-3xl font-bold text-primary glow-text">600+</span>
                        <span className="text-base text-muted-foreground mt-1">Projects Delivered</span>
                    </div>
                    <div className="glass-card py-4 px-6 flex flex-col justify-center items-center">
                        <span className="text-3xl font-bold text-primary glow-text">292+</span>
                        <span className="text-base text-muted-foreground mt-1">Happy Clients</span>
                    </div>
                    <div className="glass-card py-4 px-6 flex flex-col justify-center items-center">
                        <span className="text-xl font-bold text-foreground">Trusted by</span>
                        <span className="text-base text-primary mt-1">Startups & Businesses</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
