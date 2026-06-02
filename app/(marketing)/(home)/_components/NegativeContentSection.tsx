"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { AlertTriangle, SearchX, Star } from "lucide-react";
import Link from "next/link";

const features = [
  {
    title: "Negative News & Articles",
    description:
      "A single hit-piece, lawsuit mention, or out-of-context quote can rank #1 for your name for years — long after the situation has resolved. Old articles outlive their relevance, but Google keeps showing them.",
    icon: <AlertTriangle className="w-6 h-6 text-white" />,
    linkText: "How we remove negative articles \u2192",
    linkUrl: "#", // Add appropriate routing link here later
  },
  {
    title: "Fake Reviews & False Claims",
    description:
      "Competitor sabotage, ex-employee revenge, and AI-generated reviews can drag your rating from 4.8 to 3.2 over a weekend. Most platforms require specific evidence and persistence to remove fake reviews — which is exactly what we provide.",
    icon: <Star className="w-6 h-6 text-white" fill="white" />,
    linkText: "How we handle fake reviews \u2192",
    linkUrl: "#", // Add appropriate routing link here later
  },
  {
    title: "Outdated & Embarrassing Content",
    description:
      "Old social media posts, mugshots, withdrawn allegations, and decade-old forum comments still rank above your current LinkedIn — even after a court order. We file delisting and removal requests under applicable laws including the EU's Right to Be Forgotten.",
    icon: <SearchX className="w-6 h-6 text-white" />,
    linkText: "How we suppress outdated content \u2192",
    linkUrl: "#", // Add appropriate routing link here later
  },
];

export default function NegativeContentSection() {
  return (
    <section className="bg-[#0a0c10] py-16 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Why Online <span className="text-primary">Reputation Management</span>{" "}
          Matters in 2026
        </h2>
        <p className="text-gray-400 text-lg md:text-xl max-w-4xl mx-auto mb-12 leading-relaxed">
          Hiring managers Google candidates. Investors run diligence on
          founders. Customers check reviews before they buy. Even one piece of
          misleading, outdated, or malicious content on Page 1 of search results
          can quietly cost you jobs, deals, and trust — usually without you ever
          knowing.
        </p>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="h-full"
            >
              <Card className="bg-[#120f15] border-[#221c25] hover:-translate-y-1.5 hover:border-red-900/40 hover:bg-[#161219] hover:shadow-xl transition-all duration-300 text-left p-4 flex flex-col h-full">
                <CardHeader className="space-y-4 pb-4">
                  {/* Red Icon Container */}
                  <div className="bg-[#cc0000] w-12 h-12 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/20 shrink-0">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-white leading-snug">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col grow">
                  <p className="text-gray-400 leading-relaxed mb-6 grow">
                    {feature.description}
                  </p>
                  <Link
                    href={feature.linkUrl}
                    className="text-primary hover:text-primary/80 transition-colors font-medium text-sm mt-auto inline-flex items-center"
                  >
                    {feature.linkText}
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
