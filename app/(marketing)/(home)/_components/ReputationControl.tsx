import { Brain, Smile, Trash2, TrendingUp } from "lucide-react";
import Image from "next/image";

const controlFeatures = [
  {
    title: "AI Scan",
    desc: "Proprietary algorithms scan 100M+ data points to find every mention.",
    icon: Brain,
  },
  {
    title: "Content Removal",
    desc: "Legal and technical tools to permanently remove harmful online content.",
    icon: Trash2,
  },
  {
    title: "Sentiment Analysis",
    desc: "Understand the emotional weight and reach of every mention across the web.",
    icon: Smile,
  },
  {
    title: "SEO Suppression",
    desc: "Push down negative results by promoting positive, authoritative content.",
    icon: TrendingUp,
  },
];

export default function ReputationControl() {
  return (
    <section className="bg-[#0B111B] py-20 px-6 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-5xl font-bold mb-4">
            We help you take control of your online reputation
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Our platform combines advanced AI technology with human expertise to
            monitor, protect, and enhance your digital presence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {controlFeatures.map((f, i) => (
              <div
                key={i}
                className="bg-[#111827] p-8 rounded-2xl border border-gray-800/50"
              >
                <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center mb-6">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="relative group">
            <div className="rounded-3xl overflow-hidden aspect-4/3 md:aspect-square relative -mb-3">
              <Image
                src="/images/reputation-services-img/Image (Team working on reputation).png" // Replace with your actual image path
                alt="Reputation Management"
                width={600}
                height={600}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
