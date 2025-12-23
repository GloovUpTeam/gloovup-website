import { useParams, Navigate, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { blogPosts } from "@/data/blogData";
import { Calendar, Clock, ArrowLeft, Share2, Tag, BookOpen } from "lucide-react";
import { useEffect } from "react";

const BlogDetail = () => {
    const { slug } = useParams();
    const post = blogPosts.find((p) => p.slug === slug);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-24 pb-16">
                {/* Back Link */}
                <div className="container mx-auto px-4 mb-8">
                    <Link
                        to="/blog"
                        className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors"
                    >
                        <ArrowLeft size={16} className="mr-2" />
                        Back to Blog
                    </Link>
                </div>

                {/* Hero Header */}
                <section className="container mx-auto px-4 mb-12">
                    <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
                        <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                            {post.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                            {post.title}
                        </h1>

                        <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm md:text-base">
                            <span className="flex items-center gap-2">
                                <Calendar size={18} />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <Clock size={18} />
                                {post.readTime}
                            </span>
                            {post.author && (
                                <span className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                                    By {post.author}
                                </span>
                            )}
                        </div>
                    </div>
                </section>

                {/* Featured Image */}
                <div className="container mx-auto px-4 mb-16">
                    <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-[300px] md:h-[500px] object-cover"
                        />
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">

                        {/* Left Column: Content (70% aka 8 cols) */}
                        <div className="lg:col-span-8 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                            <div
                                className="prose prose-invert prose-lg max-w-none 
                prose-headings:font-bold prose-headings:text-foreground 
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                prose-strong:text-foreground prose-li:text-muted-foreground"
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />
                        </div>

                        {/* Right Sidebar (30% aka 4 cols) */}
                        <div className="lg:col-span-4 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                            <div className="sticky top-28 space-y-8">

                                {/* Table of Contents / Quick Nav */}
                                <div className="glass-card p-6 rounded-xl">
                                    <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                                        <BookOpen size={20} className="text-primary" />
                                        In this article
                                    </h3>
                                    <ul className="space-y-3 text-muted-foreground text-sm">
                                        {/* 
                        In a real dynamic implementation, we'd parse the HTML for H2s.
                        For this static content, we'll map a few expected sections or use generic placeholders that look good. 
                        Since we control the data, we know the structure.
                     */}
                                        <li className="hover:text-primary cursor-pointer transition-colors border-l-2 border-transparent hover:border-primary pl-3">
                                            Introduction
                                        </li>
                                        <li className="hover:text-primary cursor-pointer transition-colors border-l-2 border-transparent hover:border-primary pl-3">
                                            Key Insights
                                        </li>
                                        <li className="hover:text-primary cursor-pointer transition-colors border-l-2 border-transparent hover:border-primary pl-3">
                                            Conclusion
                                        </li>
                                    </ul>
                                </div>

                                {/* Key Highlights */}
                                <div className="glass-card p-6 rounded-xl border border-primary/20 bg-primary/5">
                                    <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                                        <Tag size={20} className="text-primary" />
                                        Key Takeaways
                                    </h3>
                                    <ul className="space-y-3">
                                        {post.highlights.map((highlight, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Share Box */}
                                <div className="glass-card p-6 rounded-xl text-center">
                                    <p className="text-foreground font-semibold mb-4">Share this article</p>
                                    <div className="flex justify-center gap-4">
                                        <button className="p-2 rounded-full bg-card hover:bg-primary/20 hover:text-primary transition-colors border border-border">
                                            <Share2 size={18} />
                                        </button>
                                        {/* Add more social icons as needed */}
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
};

export default BlogDetail;
