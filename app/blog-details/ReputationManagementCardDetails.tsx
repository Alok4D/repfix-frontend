"use client";
/* eslint-disable @next/next/no-img-element */
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Loader } from "lucide-react";
import { useRouter } from "next/navigation";
import { useGetSingleBlogQuery } from "@/lib/feature/blog/blogApi";
import BlogNavbar from "./_components/BlogNavbar";
import ReputationCTA from "../(marketing)/(home)/_components/ReputationCTA";
import ContactSection from "../(marketing)/(home)/_components/ContactSection";
import Footer from "../(marketing)/(home)/_components/Footer";

interface ReputationManagementCardDetailsProps {
  id: string;
}

const ReputationManagementCardDetails = ({ id }: ReputationManagementCardDetailsProps) => {
  const router = useRouter();
  const { data: blogResponse, isLoading } = useGetSingleBlogQuery(id, { skip: !id });

  const getTimeAgo = (date: string) => {
    if (!date) return "Just now";
    const now = new Date();
    const past = new Date(date);
    const diffInMs = now.getTime() - past.getTime();

    const seconds = Math.floor(diffInMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    return "Just now";
  };
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0c10] flex flex-col items-center justify-center gap-4">
        <Loader className="w-12 h-12 text-blue-500 animate-spin" />
        <p className="text-gray-400 animate-pulse text-lg">Loading insights...</p>
      </div>
    );
  }

  const blog = blogResponse?.data;

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#0a0c10] flex flex-col items-center justify-center gap-6">
        <p className="text-red-400 text-2xl font-semibold">Post not found.</p>
        <Button onClick={() => router.back()} variant="outline">Go Back</Button>
      </div>
    );
  }


  return (
    <>

      <div className="min-h-screen bg-[#0a0c10] text-white font-sans selection:bg-blue-500/30">
        <BlogNavbar />
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 tracking-tight">
            {blog.title}
          </h1>

          {/* Author Metadata */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-800 border border-gray-700">
                <img
                  src={blog.author?.profilePicture || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLat8bZvhXD3ChSXyzGsFVh6qgplm1KhYPKA&s"}
                  alt={blog.author?.name || "Author"}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-sm">{blog.author?.name || "Admin"}</p>
                <p className="text-gray-500 text-xs capitalize">{blog.author?.role || "Admin"}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{blog.createdAt ? new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(new Date(blog.createdAt)) : "N/A"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{getTimeAgo(blog.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/5 shadow-2xl relative aspect-video">
            <img
              src={blog.image || "/images/ab8da03cfb808501c876468d4acdb2bfa8b56ed9.jpg"}
              alt={blog.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>
        <div>
          <div className="bg-[#0a0c10] text-gray-300 font-sans min-h-screen">
            <div className="max-w-6xl mx-auto px-6 py-6 transition-all duration-300">
              <div className="space-y-10">
                <div
                  className="text-lg md:text-xl leading-relaxed text-gray-200 prose prose-invert prose-p:text-gray-400 prose-headings:text-white prose-headings:font-bold prose-lg max-w-none prose-img:rounded-2xl"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
              </div>
            </div>
          </div>
        </div>
        {/* bottom section */}
        <div className="bg-[#0a0c10] text-gray-400 font-sans pb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="space-y-10">
              {/* Footer Tags */}
              <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
                {blog.tags?.map((tag: string) => (
                  <button
                    key={tag}
                    className="px-4 py-2 bg-[#1e2536] text-gray-300 text-xs font-medium rounded-full border border-white/5 hover:bg-white/10 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center pb-10">
          <Button onClick={() => router.back()} size={"lg"} variant={"outline"}>
            Back to Blog
          </Button>
        </div>
        <ReputationCTA />
        <ContactSection />
        <Footer />
      </div>
    </>
  );

};

export default ReputationManagementCardDetails;
