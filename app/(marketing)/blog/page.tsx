"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Search, Filter } from "lucide-react";
import { useState } from "react";

const blogPosts = [
  {
    title: "How to Remove Negative Articles from Google: A 2026 Step-by-Step Guide",
    excerpt: "Search delisting, content removal, and rank suppression — plus the three legal pathways most people don't know about.",
    tag: "Removal Guides",
    readTime: "12 min",
    slug: "remove-negative-articles-from-google",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
    date: "May 15, 2026"
  },
  {
    title: "What 50,000 Reputation Scans Taught Us About First-Page Risk",
    excerpt: "We analyzed 50,000 anonymized scans to find out what actually ends up on Page 1 — and why most 'online presence' advice is wrong.",
    tag: "Research",
    readTime: "8 min",
    slug: "what-reputation-scans-taught-us",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    date: "May 10, 2026"
  },
  {
    title: "The Streisand Effect: When Reputation Removal Backfires",
    excerpt: "Sometimes the act of trying to remove content amplifies it. Here's how to know when to fight and when to suppress instead.",
    tag: "Strategy",
    readTime: "6 min",
    slug: "streisand-effect-reputation",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    date: "May 05, 2026"
  }
];

const categories = ["All", "Removal Guides", "Research", "Strategy"];

export default function BlogListingPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.tag === activeCategory);

  return (
    <div className="bg-[#020817] min-h-screen text-white pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#319EF6]/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full">
           <div className="absolute top-20 right-0 w-96 h-96 bg-[#319EF6]/10 rounded-full blur-[120px]" />
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-[1380px] mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-[#319EF6] mb-8"
          >
            <Clock className="size-4" />
            Latest Reputation Insights
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8"
          >
            Reputation Resources <br className="hidden md:block" /> & Expert Guides
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#A8B3C2] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Practical, field-tested advice on how to protect your name and grow your influence in a digital-first world.
          </motion.p>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="max-w-[1380px] mx-auto px-4 md:px-8 mb-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-8 border-y border-white/5">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? "bg-[#319EF6] text-white" 
                    : "bg-white/5 text-[#7B8694] hover:bg-white/10 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-[#7B8694]" />
            <input 
              type="text"
              placeholder="Search articles..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-12 pr-6 text-sm focus:outline-none focus:border-[#319EF6]/50 transition-all"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-[1380px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#319EF6]/30 transition-all hover:shadow-2xl hover:shadow-[#319EF6]/5"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#319EF6] text-white text-[11px] font-bold uppercase tracking-wider">
                    {post.tag}
                  </span>
                </div>
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-[#7B8694] text-xs mb-4">
                  <span>{post.date}</span>
                  <div className="size-1 bg-[#7B8694] rounded-full" />
                  <div className="flex items-center gap-1">
                    <Clock className="size-3.5" />
                    <span>{post.readTime} read</span>
                  </div>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-[#319EF6] transition-colors leading-tight">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                
                <p className="text-[#7B8694] text-sm md:text-base leading-relaxed mb-8 flex-1">
                  {post.excerpt}
                </p>

                <Link 
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#319EF6] hover:gap-3 transition-all"
                >
                  Read Article
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-[1380px] mx-auto px-4 md:px-8 mt-32">
        <div className="bg-gradient-to-br from-[#319EF6] to-[#1a8de0] rounded-[32px] p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Stay ahead of the narrative.</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Get the latest reputation management strategies and industry news delivered straight to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-full bg-white text-black text-sm focus:outline-none"
            />
            <button className="px-10 py-4 bg-[#020817] text-white font-bold rounded-full hover:bg-black transition-all">
              Join Us
            </button>
          </form>
          <p className="mt-6 text-sm text-white/60">No spam. Only high-value insights. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
}
