import { ArrowLeft, Clock, Calendar, User, Share2, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

const blogPosts = {
  "remove-negative-articles-from-google": {
    title: "How to Remove Negative Articles from Google: A 2026 Step-by-Step Guide",
    date: "May 15, 2026",
    author: "Alex Sterling",
    readTime: "12 min",
    tag: "Removal Guides",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
    content: (
      <div className="prose prose-invert prose-blue max-w-none">
        <p className="text-xl text-[#A8B3C2] leading-relaxed mb-8">
          In 2026, the digital landscape is more complex than ever. A single negative article from years ago can still haunt your search results, affecting everything from job opportunities to personal relationships. This guide outlines the exact process we use at RepFix.ai to help our clients reclaim their digital narrative.
        </p>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">Phase 1: The Audit & Impact Assessment</h2>
        <p>
          Before jumping into removal, you must understand what you're fighting. Not all negative content is created equal. We categorize content into three categories:
        </p>
        <ul className="space-y-4 my-8">
          <li className="flex gap-3">
            <CheckCircle2 className="size-6 text-[#319EF6] shrink-0" />
            <span><strong>Defamatory:</strong> Content that is factually false and damaging.</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="size-6 text-[#319EF6] shrink-0" />
            <span><strong>Privacy Violations:</strong> Personal information shared without consent (doxing).</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle2 className="size-6 text-[#319EF6] shrink-0" />
            <span><strong>Outdated/Irrelevant:</strong> True information that is no longer relevant to the public interest.</span>
          </li>
        </ul>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">Phase 2: The Three Legal Pathways</h2>
        <p>
          Google rarely removes content just because you don't like it. You need a legal hook. In 2026, the following pathways are the most effective:
        </p>
        
        <h3 className="text-2xl font-semibold text-white mt-8 mb-4">1. The Right to Be Forgotten (RTBF)</h3>
        <p>
          While originally a European concept, global privacy standards have evolved. If the content is "inadequate, irrelevant, or excessive," Google may de-index the URL from search results even if the original site refuses to take it down.
        </p>

        <h3 className="text-2xl font-semibold text-white mt-8 mb-4">2. DMCA & Copyright Claims</h3>
        <p>
          If a negative article uses a photo you own without permission, a DMCA takedown can be a swift way to remove the entire page or at least the visual evidence that draws the eye.
        </p>

        <h3 className="text-2xl font-semibold text-white mt-8 mb-4">3. Court Orders & Defamation</h3>
        <p>
          This is the "nuclear option." A valid court order declaring the content defamatory is the only guaranteed way to get Google to remove content globally.
        </p>

        <div className="bg-[#319EF6]/10 border border-[#319EF6]/20 rounded-2xl p-8 my-12 text-center">
          <h4 className="text-2xl font-bold text-white mb-4">Need Professional Help?</h4>
          <p className="text-[#A8B3C2] mb-6">Our AI-powered tools and legal experts specialize in removing harmful content efficiently.</p>
          <Link href="/login" className="inline-flex items-center gap-2 bg-[#319EF6] text-white px-8 py-3 rounded-full font-bold hover:bg-[#1a8de0] transition-all">
            Start Your Free Scan <ArrowRight className="size-5" />
          </Link>
        </div>
      </div>
    )
  },
  "what-reputation-scans-taught-us": {
    title: "What 50,000 Reputation Scans Taught Us About First-Page Risk",
    date: "May 10, 2026",
    author: "Sarah Chen",
    readTime: "8 min",
    tag: "Research",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    content: (
      <div className="prose prose-invert prose-blue max-w-none">
        <p className="text-xl text-[#A8B3C2] leading-relaxed mb-8">
          At RepFix.ai, we've processed over 50,000 anonymized reputation scans in the last 12 months. This data gives us a unique, birds-eye view of how the modern internet perceives individuals and brands. The results were surprising—and they prove that most "standard" ORM advice is dangerously outdated.
        </p>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">Key Finding 1: The "Page 2" Myth</h2>
        <p>
          For years, the joke was "the best place to hide a dead body is on page 2 of Google." Our data shows this is no longer true. With continuous scrolling and mobile-first indexing, users are exploring much deeper into search results. <strong>18% of reputation damage</strong> now originates from what used to be considered "deep" search results.
        </p>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">Key Finding 2: The Social Velocity Spike</h2>
        <p>
          Negative sentiment on social media platforms like X (formerly Twitter) and Reddit now indexes 4x faster than traditional news articles. If a thread goes viral, it can appear in Google's "Top Stories" or "Discussions" carousel within 45 minutes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center">
            <div className="text-3xl font-bold text-[#319EF6] mb-2">64%</div>
            <div className="text-sm text-[#7B8694]">of users trust Google results over personal recommendations.</div>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center">
            <div className="text-3xl font-bold text-[#319EF6] mb-2">3.2s</div>
            <div className="text-sm text-[#7B8694]">is the average time it takes for a user to form a bias based on Page 1.</div>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center">
            <div className="text-3xl font-bold text-[#319EF6] mb-2">92%</div>
            <div className="text-sm text-[#7B8694]">of negative content is linked to "zombie" social accounts.</div>
          </div>
        </div>
      </div>
    )
  },
  "streisand-effect-reputation": {
    title: "The Streisand Effect: When Reputation Removal Backfires",
    date: "May 05, 2026",
    author: "Marcus Thorne",
    readTime: "6 min",
    tag: "Strategy",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    content: (
      <div className="prose prose-invert prose-blue max-w-none">
        <p className="text-xl text-[#A8B3C2] leading-relaxed mb-8">
          Named after Barbra Streisand's 2003 attempt to suppress photographs of her residence, which inadvertently drew further public attention to it, the "Streisand Effect" is the greatest fear of every reputation manager. In the age of social media, trying to hide information often makes it go viral.
        </p>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">Why It Happens</h2>
        <p>
          The internet hates being told what it can't see. When a public figure or corporation sends a heavy-handed legal threat to a small blogger or a forum, it creates a "David vs. Goliath" narrative that the internet loves to amplify.
        </p>

        <h2 className="text-3xl font-bold text-white mt-12 mb-6">The "Suppress vs. Remove" Decision Matrix</h2>
        <p>
          At RepFix.ai, we use a strict decision matrix to determine if a removal attempt is safe:
        </p>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden my-12">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/10">
                <th className="p-4 border-b border-white/10">Factor</th>
                <th className="p-4 border-b border-white/10">Removal Target</th>
                <th className="p-4 border-b border-white/10">Suppression Target</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 border-b border-white/10 font-bold">Visibility</td>
                <td className="p-4 border-b border-white/10 text-red-400">Low/Niche</td>
                <td className="p-4 border-b border-white/10 text-green-400">High/Viral</td>
              </tr>
              <tr>
                <td className="p-4 border-b border-white/10 font-bold">Accuracy</td>
                <td className="p-4 border-b border-white/10 text-red-400">Factually False</td>
                <td className="p-4 border-b border-white/10 text-green-400">Opinions/Facts</td>
              </tr>
              <tr>
                <td className="p-4 border-b border-white/10 font-bold">Hostility</td>
                <td className="p-4 border-b border-white/10 text-red-400">Neutral Site</td>
                <td className="p-4 border-b border-white/10 text-green-400">Activist/Fan Base</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    )
  }
};

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-[#020817] min-h-screen text-white pb-20">
      {/* Article Hero */}
      <div className="relative w-full h-[60vh] min-h-[400px]">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/60 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full pb-12">
          <div className="max-w-7xl mx-auto px-4">
            <Link 
              href="/#blog" 
              className="inline-flex items-center gap-2 text-sm text-[#319EF6] mb-6 hover:gap-3 transition-all"
            >
              <ArrowLeft className="size-4" />
              Back to Resources
            </Link>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-3 py-1 rounded-full bg-[#319EF6] text-white text-[11px] font-bold uppercase tracking-wider">
                {post.tag}
              </span>
              <div className="flex items-center gap-2 text-[#A8B3C2] text-sm">
                <Clock className="size-4" />
                <span>{post.readTime} read</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-8">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-[#A8B3C2]">
              <div className="flex items-center gap-2">
                <div className="size-10 rounded-full bg-white/10 flex items-center justify-center">
                  <User className="size-5" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{post.author}</div>
                  <div className="text-xs">Senior ORM Strategist</div>
                </div>
              </div>
              <div className="h-8 w-px bg-white/10 hidden sm:block" />
              <div className="hidden sm:block">
                <div className="text-white font-bold text-sm">Published</div>
                <div className="text-xs">{post.date}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-16">
          {/* Article Text */}
          <article>
            {post.content}
            
          </article>

          {/* Sidebar (Optional) */}
          <aside className="hidden lg:block w-64 sticky top-24 h-fit">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h4 className="text-lg font-bold mb-4">Latest Insights</h4>
              <div className="space-y-6">
                {Object.values(blogPosts)
                  .filter(p => p.title !== post.title)
                  .map(p => (
                    <Link key={p.title} href={`/blog/${p.title.toLowerCase().split(' ').join('-')}`} className="group block">
                      <div className="text-[11px] text-[#319EF6] font-bold uppercase mb-1">{p.tag}</div>
                      <div className="text-sm font-bold group-hover:text-[#319EF6] transition-colors line-clamp-2">
                        {p.title}
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
            
            <div className="mt-8 bg-gradient-to-br from-[#319EF6] to-[#1a8de0] rounded-2xl p-6">
              <h4 className="text-lg font-bold mb-2">Free Scan</h4>
              <p className="text-sm mb-6 text-white/80 leading-relaxed">
                Check your reputation score in 60 seconds.
              </p>
              <Link href="/login" className="block w-full py-3 bg-white text-[#319EF6] text-center font-bold rounded-xl hover:bg-slate-100 transition-colors">
                Start Scan
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
