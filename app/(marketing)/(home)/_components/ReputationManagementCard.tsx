"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

const featuredPosts = [
  {
    title: "How to Remove Negative Articles from Google: A 2026 Step-by-Step Guide",
    excerpt: "Search delisting, content removal, and rank suppression — plus the three legal pathways most people don't know about.",
    tag: "Removal Guides",
    readTime: "12 min",
    slug: "remove-negative-articles-from-google",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "What 50,000 Reputation Scans Taught Us About First-Page Risk",
    excerpt: "We analyzed 50,000 anonymized scans to find out what actually ends up on Page 1 — and why most 'online presence' advice is wrong.",
    tag: "Research",
    readTime: "8 min",
    slug: "what-reputation-scans-taught-us",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "The Streisand Effect: When Reputation Removal Backfires",
    excerpt: "Sometimes the act of trying to remove content amplifies it. Here's how to know when to fight and when to suppress instead.",
    tag: "Strategy",
    readTime: "6 min",
    slug: "streisand-effect-reputation",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
  }
];

export default function ReputationSection() {
  return (
    <section className="bg-[#020817] text-white py-10 md:py-15" id="blog">
      <div className="max-w-[1380px] mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="max-w-4xl mb-16">
          <h2 className="text-white text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-[1.1] mb-6">
            Online Reputation <br className="hidden sm:block" /> Management Resources
          </h2>
          <p className="text-[#A8B3C2] text-[16px] sm:text-[18px] md:text-[18px] leading-relaxed max-w-3xl">
            Practical guides, real-world case studies, and the latest in
            reputation defense. No fluff, no SEO bait — just the information
            we wish we'd had when we started in this industry.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#319EF6]/30 transition-all hover:shadow-2xl hover:shadow-[#319EF6]/5"
            >
              {/* Image */}
              <div className="relative h-52 w-full overflow-hidden">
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

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[#7B8694] text-xs mb-4">
                  <Clock className="size-3.5" />
                  <span>{post.readTime} read</span>
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#319EF6] transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h3>
                
                <p className="text-[#7B8694] text-sm leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>

                <Link 
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-[13px] font-bold text-[#319EF6] hover:gap-3 transition-all"
                >
                  Read Article
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

