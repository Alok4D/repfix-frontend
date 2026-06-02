"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  FileWarning,
  History,
  ImageMinus,
  MessageSquareOff,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Negative Article & News Removal",
    description:
      "Remove or de-index negative news articles, blog posts, and investigative pieces from Google search results. Works under applicable laws including the EU Right to Be Forgotten and DMCA in the US.",
    icon: FileWarning,
    bestFor: "executives, founders, public figures",
    cta: "Learn about article removal",
    slug: "#",
  },
  {
    title: "Personal Image & Photo Removal",
    description:
      "Remove unauthorized photos, leaked content, and embarrassing images from search results and source platforms. We handle DMCA takedowns and direct platform escalations.",
    icon: ImageMinus,
    bestFor: "anyone targeted by non-consensual imagery",
    cta: "Learn about image removal",
    slug: "#",
  },
  {
    title: "Fake Review Removal & Management",
    description:
      "Identify and remove fake or malicious reviews on Google, Yelp, Glassdoor, Trustpilot, and 50+ other review platforms. Includes evidence collection for platform escalation.",
    icon: MessageSquareOff,
    bestFor: "businesses, professionals, restaurants, clinics",
    cta: "Learn about review removal",
    slug: "#",
  },
  {
    title: "Social Media Cleanup",
    description:
      "Audit your full social media history. Remove or archive old posts, comments, and tagged content that could damage your professional reputation. Cross-platform coverage.",
    icon: History,
    bestFor: "career changers, executives entering new roles",
    cta: "Learn about social cleanup",
    slug: "#",
  },
  {
    title: "Executive Reputation Protection",
    description:
      "A premium, white-glove service for C-suite executives, public figures, and high-net-worth individuals. Includes dedicated account manager, 24/7 crisis hotline, and proactive monitoring.",
    icon: ShieldCheck,
    bestFor: "CEOs, CFOs, board members, public figures",
    cta: "Learn about executive protection",
    slug: "#",
  },
  {
    title: "24/7 Brand Reputation Monitoring",
    description:
      "Continuous AI-driven monitoring of your name, brand, or business across the open web. Get instant alerts when new content appears so you can respond before it ranks.",
    icon: Activity,
    bestFor: "businesses, public figures, agencies",
    cta: "Learn about monitoring",
    slug: "#",
  },
];

export default function ReputationServices() {
  return (
    <section
      className="relative overflow-hidden bg-[#020817] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      id="service"
    >
      {/* Background Orbs for Depth */}
      <div className="absolute left-1/4 top-1/4 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 translate-x-1/2 translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 text-center lg:mb-20">
          <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-[12px] font-medium tracking-wider text-primary uppercase">
            Service Catalog
          </div>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-[42px] sm:leading-[1.1] lg:text-[48px]">
            Reputation Management Services for{" "}
            <span className="bg-linear-to-r from-primary to-blue-400 bg-clip-text text-transparent">
              Every Online Threat
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-[1.6] text-slate-400 sm:text-[18px]">
            Whether you&apos;re fighting a defamatory article, a fake review
            brigade, or outdated content — we have a professional workflow built
            for it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Outer Glow Effect on Hover */}
              <div className="absolute -inset-0.5 rounded-[24px] bg-linear-to-br from-primary/50 to-blue-500/30 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />

              <Card className="relative h-full overflow-hidden rounded-[22px] border border-white/8 bg-[#0B1224]/80 backdrop-blur-md transition-all duration-300 group-hover:border-white/20 group-hover:bg-[#0F172A]/90">
                <CardContent className="flex h-full flex-col p-7 text-left sm:p-8">
                  {/* Icon and Title Side-by-Side */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary/20 to-blue-500/10 text-primary shadow-inner shadow-white/5 ring-1 ring-white/10 group-hover:from-primary/30 group-hover:to-blue-500/20 group-hover:text-white transition-all duration-500">
                      <service.icon className="h-6 w-6" strokeWidth={2.5} />
                    </div>
                    <h3 className="text-[18px] font-bold leading-tight tracking-tight text-white sm:text-[20px]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-[14px] leading-[1.6] text-slate-400 grow sm:text-[15px]">
                    {service.description}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary/80">
                        Best For
                      </span>
                      <p className="mt-1 text-[13px] font-medium text-slate-300">
                        {service.bestFor}
                      </p>
                    </div>

                    <Link
                      href={service.slug}
                      className="group/btn inline-flex items-center gap-2 text-[14px] font-semibold text-white transition-all duration-200 hover:text-primary"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
