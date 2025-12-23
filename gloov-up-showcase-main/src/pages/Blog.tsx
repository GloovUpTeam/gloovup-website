import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
// import { supabase } from "@/config/supabase";
// import { Database } from "@/types/supabase";

// type BlogPost = Database['public']['Tables']['blogs']['Row'];
interface BlogPost {
  id: string;
  title: string | null;
  description: string | null;
  content: string | null;
  author: string | null;
  publish_date: string | null;
  image_url: string;
  slug: string;
  thumbnail_url: string | null;
  created_at: string;
  category: string | null;
  read_time: string | null;
}

const Blog = () => {
  // STATIC DATA - Frontend Only Mode
  const posts = [
    {
      id: 'static-b1',
      title: 'The Future of Digital Marketing',
      description: 'Discover how AI and automation are reshaping the landscape of digital marketing.',
      content: 'Full content here...',
      author: 'Gloov Up Team',
      publish_date: new Date().toISOString(),
      image_url: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop',
      slug: 'future-of-digital-marketing',
      thumbnail_url: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop',
      created_at: new Date().toISOString(),
      category: 'Digital Marketing',
      read_time: '5 min read'
    },
    {
      id: 'static-b2',
      title: 'Building a Strong Brand Identity',
      description: 'Learn the key elements that make a brand memorable and impactful.',
      content: 'Full content here...',
      author: 'Gloov Up Team',
      publish_date: new Date(Date.now() - 86400000).toISOString(),
      image_url: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=1964&auto=format&fit=crop',
      slug: 'building-strong-brand-identity',
      thumbnail_url: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=1964&auto=format&fit=crop',
      created_at: new Date(Date.now() - 86400000).toISOString(),
      category: 'Branding',
      read_time: '4 min read'
    }
  ];

  const loading = false; // No loading state needed for static data

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <section className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Blog
            </h1>
            <p className="text-muted-foreground text-lg">
              Insights, tips, and stories from our team
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {posts.map((post, index) => (
                <Link
                  to={`/blog/${post.slug}`}
                  key={post.id}
                  className="glass-card p-6 hover-scale cursor-pointer group animate-fade-in-up block"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    {post.category && (
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                        {post.category}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {post.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} />
                        {post.publish_date}
                      </span>
                      {post.read_time && (
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {post.read_time}
                        </span>
                      )}
                    </div>

                    <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              ))}
              {posts.length === 0 && (
                <div className="col-span-2 text-center py-10 text-muted-foreground">
                  No blog posts found.
                </div>
              )}
            </div>
          )}

          {/* Coming Soon Notice */}
          <div className="text-center mt-16 glass-card p-8 max-w-xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <h3 className="text-xl font-bold text-foreground mb-3">More Content Coming Soon!</h3>
            <p className="text-muted-foreground">
              We're working on bringing you more valuable insights and stories. Stay tuned!
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
