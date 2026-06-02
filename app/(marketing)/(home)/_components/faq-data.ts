export type FAQItem = {
  question: string;
  answer: string;
};

export const faqData: FAQItem[] = [
  {
    question: "What is online reputation management?",
    answer:
      "Online reputation management (ORM) is the practice of monitoring, shaping, and protecting how a person or business appears across search engines, social media, news sites, and review platforms. ORM combines content removal, search suppression, brand monitoring, and proactive content strategy. RepFix.ai uses AI to automate the scanning and scoring; human analysts handle the actual removal filings.",
  },
  {
    question: "How does AI-powered reputation scanning work?",
    answer:
      "Our AI crawls 100M+ web pages, social posts, news articles, and review platforms for mentions of your name, brand, or domain. Each mention is analyzed for sentiment (positive/negative/neutral), SEO ranking impact, and factual risk. The result is a Reputation Score (0–100) and a prioritized list of items that may need removal or response.",
  },
  {
    question: "How long does content removal take?",
    answer:
      "Timelines depend entirely on the platform. Google search delisting under the EU Right to Be Forgotten typically takes 4–8 weeks. Major social platforms (Facebook, Instagram, X) usually respond within 3–30 days. Smaller forums and review sites are highly variable. We commit to filing every request within 24 hours of order; we cannot guarantee specific platform response times.",
  },
  {
    question: "Can you remove negative articles from Google search?",
    answer:
      "In many cases, yes. We can submit delisting requests under the EU Right to Be Forgotten (for EU residents), DMCA takedowns (for copyright infringement), court-order takedowns, and platform-specific policies. Outdated, factually incorrect, or non-public-interest content has the highest removal success. News articles about matters of public interest are harder to remove but can sometimes be suppressed in search rankings.",
  },
  {
    question: "Can you remove fake reviews?",
    answer:
      "Yes. Most major review platforms (Google, Yelp, Glassdoor, Trustpilot) have policies against fake, defamatory, or incentivized reviews. The challenge is providing the evidence they require. We investigate the reviewer, document the patterns, and submit removal requests with the documentation each platform needs. Success rates vary by platform.",
  },
  {
    question: "Is RepFix.ai legitimate? How do I know I can trust you?",
    answer:
      "We're a registered business with public founders, transparent pricing, and a money-back guarantee on unsuccessful removals. We use AES-256 encryption, are pursuing SOC 2 certification, and comply with GDPR and CCPA. You can read our full terms, privacy policy, and refund policy in the footer.",
  },
  {
    question: "How much does online reputation management cost?",
    answer:
      "RepFix.ai offers transparent, pay-per-result pricing. Free reputation scans cost nothing. Individual removal requests are priced per item before you commit. Continuous monitoring plans start at $19/month. Executive and enterprise plans are custom quoted. See our pricing page for full details.",
  },
  {
    question: "Will the original publisher know I'm trying to remove content?",
    answer:
      "It depends on the removal method. Direct platform takedowns (Google delisting under RTBF, DMCA) are confidential between you and the platform. Publisher-direct outreach is sometimes needed for stubborn cases — in those situations we discuss the approach with you before contacting anyone.",
  },
  {
    question: "Do I need a lawyer for online reputation management?",
    answer:
      "Most reputation issues don't require a lawyer. Platform takedowns, search delisting, and review removals can usually be handled through standard channels. We do recommend legal counsel when content involves: ongoing defamation cases, court orders, criminal accusations, or coordinated harassment campaigns. We work alongside your attorney when needed.",
  },
  {
    question: "Can RepFix.ai help with my LinkedIn or professional reputation?",
    answer:
      "Yes. We offer LinkedIn-specific reputation services including removal of negative endorsements, dispute resolution for false employment claims, and search suppression for content that appears when someone Googles your professional name. LinkedIn has its own removal policies, which our analysts navigate on your behalf.",
  },
  {
    question: "What if a removal request is unsuccessful?",
    answer:
      "You get a full refund for that specific request — no questions asked. We only charge for results we deliver. If we believe a particular removal is unlikely to succeed, we'll tell you upfront before you commit, so you can make an informed decision.",
  },
  {
    question: "Is my data safe with RepFix.ai?",
    answer:
      "Yes. We use AES-256 encryption at rest and TLS 1.3 in transit. Your scan data is never used to train AI models. Access is restricted to you and the analysts assigned to your account. We're GDPR and CCPA compliant and offer data export and deletion on request.",
  },
];
