"use client";

import Image from "next/image";

const marqueeItems = [
  {
    name: "Google",
    icon: "/images/marquee-icons/google.png",
    alt: "Google logo — RepFix supports content management across Google",
  },
  {
    name: "YouTube",
    icon: "/images/marquee-icons/youtube.png",
    alt: "YouTube logo — RepFix supports content management across YouTube",
  },
  {
    name: "Facebook",
    icon: "/images/marquee-icons/facebook.png",
    alt: "Facebook logo — RepFix supports content management across Facebook",
  },
  {
    name: "Instagram",
    icon: "/images/marquee-icons/instagram.png",
    alt: "Instagram logo — RepFix supports content management across Instagram",
  },
  {
    name: "Reddit",
    icon: "/images/marquee-icons/reddit.png",
    alt: "Reddit logo — RepFix supports content management across Reddit",
  },
  {
    name: "X (Twitter)",
    icon: "/images/marquee-icons/x-twitter.png",
    alt: "X (Twitter) logo — RepFix supports content management across X (Twitter)",
  },
  {
    name: "TikTok",
    icon: "/images/marquee-icons/tiktok.png",
    alt: "TikTok logo — RepFix supports content management across TikTok",
  },
  {
    name: "LinkedIn",
    icon: "/images/marquee-icons/linkedin.png",
    alt: "LinkedIn logo — RepFix supports content management across LinkedIn",
  },
  {
    name: "Yelp",
    icon: "/images/marquee-icons/yelp.png",
    alt: "Yelp logo — RepFix supports content management across Yelp",
  },
  {
    name: "Glassdoor",
    icon: "/images/marquee-icons/glassdoor.png",
    alt: "Glassdoor logo — RepFix supports content management across Glassdoor",
  },
  {
    name: "Trustpilot",
    icon: "/images/marquee-icons/trustpilot.png",
    alt: "Trustpilot logo — RepFix supports content management across Trustpilot",
  },
];

export default function ActivityMarquee() {
  return (
    <div>
      <div className="w-full bg-[#0A0C10] border-t border-b border-white/10 py-6 overflow-hidden relative">
        <div className="flex w-fit animate-marquee whitespace-nowrap">
          {/* Render twice for seamless loop */}
          {[1, 2].map((setIndex) => (
            <div key={setIndex} className="flex items-center">
              {marqueeItems.map((item, idx) => (
                <div
                  key={`${setIndex}-${idx}`}
                  className="inline-flex items-center gap-3 px-6 py-3 mx-3 bg-white/5 border border-white/10 rounded-xl transition-colors hover:bg-white/10"
                >
                  <div className="relative h-6 flex items-center justify-center">
                    <Image
                      src={item.icon}
                      alt={item.alt}
                      width={120}
                      height={24}
                      draggable={false}
                      className="object-contain"
                      style={{
                        width: "auto",
                        height: "100%",
                        maxWidth: "120px",
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm font-bold">
                      {item.name}
                    </span>
                    <span className="text-white opacity-50">•</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <style jsx global>{`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
        `}</style>
      </div>
    </div>
  );
}
