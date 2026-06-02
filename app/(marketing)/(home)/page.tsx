import ContactSection from "./_components/ContactSection";
import CustomersReviewRating from "./_components/CustomersReviewRating";
import FAQSection from "./_components/FAQ";
import Footer from "./_components/Footer";
import HowItWorks from "./_components/HowItWorks";
import Intro from "./_components/Intro";
import NegativeContentSection from "./_components/NegativeContentSection";
import ReputationCTA from "./_components/ReputationCTA";
import ReputationManagementCard from "./_components/ReputationManagementCard";
import ReputationServices from "./_components/ReputationServices";
import ReputationStatsSection from "./_components/ReputationStatsSection";
import StatsBar from "./_components/StatsBar";
import { faqData } from "./_components/faq-data";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Online Reputation Management & Removal Services | RepFix.ai",
  description:
    "RepFix.ai uses AI to scan, score, and remove harmful content about you online. Free reputation scan in 60 seconds. Trusted by professionals worldwide.",
  openGraph: {
    title: "AI Online Reputation Management | RepFix.ai",
    description:
      "Scan your online reputation in 60 seconds. AI-powered detection and removal of negative content across the web.",
    url: "https://repfix.ai",
    siteName: "RepFix.ai",
    images: [
      {
        url: "https://repfix.ai/og-image.png",
        width: 1200,
        height: 630,
        alt: "RepFix.ai - AI Online Reputation Management",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Online Reputation Management | RepFix.ai",
    description:
      "Scan your online reputation in 60 seconds. AI-powered detection and removal of negative content across the web.",
    images: ["https://repfix.ai/og-image.png"],
  },
  alternates: {
    canonical: "https://repfix.ai",
  },
};

export default function Home() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "RepFix.ai",
    url: "https://repfix.ai",
    logo: "https://repfix.ai/logo.png",
    sameAs: [
      "https://facebook.com/repfixai",
      "https://linkedin.com/company/repfixai",
      "https://twitter.com/repfixai",
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Reputation Management Services",
    description:
      "Comprehensive AI-powered removal and monitoring services for individuals and businesses.",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Negative Article & News Removal",
          description:
            "Remove or de-index negative news articles, blog posts, and investigative pieces from search results.",
          provider: { "@type": "Organization", name: "RepFix.ai" },
          serviceType: "Online Reputation Management",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Service",
          name: "Personal Image & Photo Removal",
          description:
            "Remove unauthorized photos, leaked content, and embarrassing images from search results and platforms.",
          provider: { "@type": "Organization", name: "RepFix.ai" },
          serviceType: "Online Reputation Management",
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "Fake Review Removal & Management",
          description:
            "Identify and remove fake or malicious reviews on Google, Yelp, Glassdoor, and 50+ other platforms.",
          provider: { "@type": "Organization", name: "RepFix.ai" },
          serviceType: "Online Reputation Management",
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "Service",
          name: "Social Media Cleanup",
          description:
            "Audit your full social media history and remove old posts or comments that could damage your reputation.",
          provider: { "@type": "Organization", name: "RepFix.ai" },
          serviceType: "Online Reputation Management",
        },
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "Service",
          name: "Executive Reputation Protection",
          description:
            "A premium, white-glove service for C-suite executives and public figures with proactive monitoring.",
          provider: { "@type": "Organization", name: "RepFix.ai" },
          serviceType: "Online Reputation Management",
        },
      },
      {
        "@type": "ListItem",
        position: 6,
        item: {
          "@type": "Service",
          name: "24/7 Brand Reputation Monitoring",
          description:
            "Continuous AI-driven monitoring of your name or brand across the open web with instant alerts.",
          provider: { "@type": "Organization", name: "RepFix.ai" },
          serviceType: "Online Reputation Management",
        },
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Remove Negative Online Content with RepFix.ai",
    description:
      "Four simple steps to scan, analyze, and remove harmful online content using RepFix.ai's reputation management platform.",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Run a Free Reputation Scan",
        text: "Enter your name, business, or domain. Our AI scans Google, social media, news sites, forums, and review platforms for mentions of you — typically in under 3 minutes.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Get Your AI Reputation Score",
        text: "Receive a Reputation Score from 0–100 based on sentiment, SEO impact, and risk. Each finding is categorized and ranked by severity, so you know exactly what to address first.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Order Targeted Removal Services",
        text: "Pick the items you want addressed. Each removal request is priced individually before you commit — no subscriptions, no surprise fees. Our ORM experts start the removal process immediately using proven legal and technical strategies.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Monitor & Track Removal",
        text: "Track the progress of your removals in real-time. Your personalized dashboard updates as each negative link is successfully deleted from search results and platforms.",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationSchema,
            serviceSchema,
            faqSchema,
            howToSchema,
          ]),
        }}
      />
      <Intro />
      <NegativeContentSection />
      <HowItWorks />
      <StatsBar />
      <ReputationStatsSection />
      <ReputationServices />
      <CustomersReviewRating />
      <FAQSection />
      <ReputationManagementCard />
      <ReputationCTA />
      <ContactSection />
      <Footer />
    </>
  );
}
