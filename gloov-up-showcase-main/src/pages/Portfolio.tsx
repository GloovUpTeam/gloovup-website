import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ExternalLink, Laptop, Smartphone, Megaphone, Search, X, Award } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Input } from "@/components/ui/input";
// import { supabase } from "@/config/supabase";
// import { Database } from "@/types/supabase";

// type PortfolioItem = Database['public']['Tables']['portfolio']['Row'];
interface PortfolioItem {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  category: string;
  project_url: string | null;
  created_at: string;
  status: string;
}

// Sub Category Definitions (for Filters)
const subCategories = [
  { id: "all", name: "All" },
  { id: "offline", name: "Offline Marketing" },
  { id: "performance", name: "Performance Marketing" },
  { id: "lead", name: "Lead Generation" },
  { id: "app", name: "App Development" },
  { id: "code", name: "Code / Custom" },
  { id: "ecommerce", name: "E-commerce" },
  { id: "business", name: "Business Portfolio" },
  { id: "branding", name: "Branding & Identity" },
];

// Main Categories Configuration
const mainCategories = [
  {
    id: "web-development",
    title: "Web Development Projects",
    icon: Laptop,
    description: "Websites, Landing Pages, & Business Portals",
    matchCategories: ["code", "ecommerce", "business", "lead"], // Underlying data categories
    allowedFilters: ["all", "code", "ecommerce", "business", "lead"] // Chips to show
  },
  {
    id: "app-development",
    title: "App Development",
    icon: Smartphone,
    description: "Android, iOS, & Mobile Dashboards",
    matchCategories: ["app"],
    allowedFilters: ["all", "app"]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: Megaphone,
    description: "Performance, Lead Gen, & SEO Campaigns",
    matchCategories: ["performance", "offline", "lead"],
    allowedFilters: ["all", "performance", "offline", "lead"]
  },
  {
    id: "pr-branding",
    title: "PR & Branding",
    icon: Award,
    description: "Brand Strategy, PR Campaigns, Identity & Visibility",
    matchCategories: ["branding"],
    allowedFilters: ["all", "branding"]
  }
];

const Portfolio = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category");
  const searchQuery = searchParams.get("q") || "";
  const activeFilter = searchParams.get("filter") || "all";

  // STATIC DATA - Frontend Only Mode
  const projects = [
    {
      id: 'static-p1',
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with payment integration.',
      image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=2070&auto=format&fit=crop',
      category: 'ecommerce',
      project_url: 'https://example.com',
      created_at: new Date().toISOString(),
      status: 'active'
    },
    {
      id: 'static-p2',
      title: 'Corporate Dashboard',
      description: 'Analytics dashboard for enterprise management.',
      image_url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
      category: 'business',
      project_url: 'https://example.com',
      created_at: new Date().toISOString(),
      status: 'active'
    },
    {
      id: 'static-p3',
      title: 'Mobile App Landing',
      description: 'Showcase page for a new mobile application.',
      image_url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop',
      category: 'app',
      project_url: 'https://example.com',
      created_at: new Date().toISOString(),
      status: 'active'
    }
  ];

  const loading = false; // No loading state needed for static data

  // Scroll to top on category change
  useEffect(() => {
    if (activeCategory) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeCategory]);

  // Handle Category Click
  const handleCategoryClick = (categoryId: string) => {
    setSearchParams({ category: categoryId, q: "", filter: "all" });
  };

  // Handle Search
  const handleSearch = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set("q", value);
    } else {
      newParams.delete("q");
    }
    setSearchParams(newParams);
  };

  // Handle Filter Click
  const handleFilterClick = (filterId: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("filter", filterId);
    setSearchParams(newParams);
  };

  // Get Current Category Config
  const activeCategoryConfig = useMemo(() =>
    mainCategories.find(c => c.id === activeCategory),
    [activeCategory]);

  // Filter Logic
  const filteredProjects = useMemo(() => {
    if (!activeCategory || !activeCategoryConfig) return [];

    return projects.filter(project => {
      // 1. Must match Main Category
      if (!activeCategoryConfig.matchCategories.includes(project.category)) return false;

      // 2. Must match Sub Category Filter (if not 'all')
      if (activeFilter !== "all" && project.category !== activeFilter) return false;

      // 3. Must match Search Query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          project.title.toLowerCase().includes(query) ||
          (project.description && project.description.toLowerCase().includes(query)) ||
          project.category.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [activeCategory, activeCategoryConfig, activeFilter, searchQuery, projects]);

  // Get Visible Filters
  const visibleFilters = useMemo(() => {
    if (!activeCategoryConfig) return [];
    return subCategories.filter(sub => activeCategoryConfig.allowedFilters.includes(sub.id));
  }, [activeCategoryConfig]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-16 px-4 container mx-auto text-center min-h-[80vh] flex flex-col">

        {/* Header Section */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Our Portfolio
          </h1>
          <p className="text-xl text-muted-foreground font-light">
            {activeCategory
              ? "Explore Selected Projects"
              : "Choose a category to explore our work"}
          </p>
        </div>

        {/* Loading State */}
        {loading && !activeCategory && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4" />
              <p className="text-muted-foreground">Loading projects...</p>
            </div>
          </div>
        )}

        {/* Categories Section */}
        {!activeCategory && !loading && (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 mb-20 max-w-7xl mx-auto transition-all duration-500 ease-in-out">
            {mainCategories.map((cat) => {
              return (
                <div
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`
                  relative group overflow-hidden rounded-2xl p-4 md:p-12
                  transition-all duration-500 border text-left
                  cursor-pointer hover:scale-105 hover:shadow-[0_0_30px_rgba(34,209,163,0.15)] bg-white/[0.04] hover:bg-white/[0.08]
                  backdrop-blur-[18px] border-white/10 flex flex-col items-center justify-between min-h-[180px] md:min-h-0
                `}
                >
                  {/* Background Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                  </div>

                  <div className="relative z-10 flex flex-col items-center text-center gap-3 md:gap-6 w-full h-full justify-center">
                    {/* Icon */}
                    <div className={`
                    p-3 md:p-5 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10
                    shadow-xl backdrop-blur-md text-primary
                    group-hover:scale-110 transition-transform duration-500
                  `}>
                      <cat.icon className="w-8 h-8 md:w-12 md:h-12" strokeWidth={1.5} />
                    </div>

                    {/* Text */}
                    <div className="flex flex-col items-center w-full">
                      <h3 className="text-sm md:text-2xl font-bold mb-1 md:mb-2 text-white group-hover:text-primary transition-colors text-center leading-tight">
                        {cat.title}
                      </h3>
                      <p className="text-[10px] md:text-base text-muted-foreground line-clamp-2 md:line-clamp-none px-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ADVANCED SEARCH SECTION (Only when Category Selected) */}
        {activeCategory && (
          <div className="w-full max-w-4xl mx-auto mb-12 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>

            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search projects by name, technology, or industry..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-12 pr-10 py-6 bg-card/50 backdrop-blur-xl border-white/10 rounded-xl text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap justify-center gap-3">
              {visibleFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => handleFilterClick(filter.id)}
                  className={`
                    px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border
                    ${activeFilter === filter.id
                      ? "bg-primary/20 border-primary/50 text-white shadow-[0_0_15px_rgba(34,209,163,0.3)]"
                      : "bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10 hover:text-white"
                    }
                  `}
                >
                  {filter.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Projects Grid Section */}
        {activeCategory && (
          <div className="flex-1 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            {filteredProjects.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {filteredProjects.map((project, index) => (
                  <div
                    key={project.id || index}
                    className="glass-card overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border border-white/5 bg-card/40"
                  >
                    {/* Browser Preview UI */}
                    <div className="relative aspect-[4/3] bg-black/20 overflow-hidden">
                      {/* Browser Bar */}
                      <div className="absolute top-0 left-0 right-0 z-10 flex items-center gap-2 px-3 py-2 bg-black/40 backdrop-blur-md border-b border-white/5">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                        </div>
                        <div className="flex-1 text-[10px] text-white/30 truncate ml-2 font-mono">
                          {project.project_url?.replace('https://', '') || 'Project'}
                        </div>
                      </div>

                      {/* Image */}
                      <div className="pt-8 h-full bg-white/5">
                        {project.project_url && (
                          <img
                            src={project.image_url || `https://image.thum.io/get/width/800/crop/600/noanimate/${project.project_url}`}
                            alt={`${project.title} Preview`}
                            className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                            loading="lazy"
                          />
                        )}
                      </div>

                      {/* Hover Actions */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        {project.project_url && (
                          <a
                            href={project.project_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold flex items-center gap-2 transform scale-95 group-hover:scale-100 transition-all shadow-lg shadow-primary/20"
                          >
                            Visit Site
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-5 text-left">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-white tracking-wide">{project.title}</h3>
                        <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-white/5 text-white/60 border border-white/5">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 font-light">{project.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border border-dashed border-white/10 rounded-2xl bg-white/5 max-w-2xl mx-auto">
                <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold mb-2">No projects found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or filter criteria.
                </p>
                <button
                  onClick={() => {
                    handleSearch("");
                    handleFilterClick("all");
                  }}
                  className="mt-4 text-primary hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
