// "use client";

// import { AnimatePresence, motion } from "framer-motion";
// import { useState } from "react";
// import { Step1Mockup } from "./mockups/Step1Mockup";
// import { Step2Mockup } from "./mockups/Step2Mockup";
// import { Step3Mockup } from "./mockups/Step3Mockup";
// import { Step4Mockup } from "./mockups/Step4Mockup";
// import { Step5Mockup } from "./mockups/Step5Mockup";
// import { Step6Mockup } from "./mockups/Step6Mockup";

// const steps = [
//   {
//     id: 1,
//     title: "Instant Sign-In",
//     desc: "Create your account in seconds. Use your email or social login to access your private RepFix dashboard where all your data remains encrypted and confidential.",
//     image: "/Instant%20Sign-In.png",
//   },
//   {
//     id: 2,
//     title: "Provide Name & Scan",
//     desc: "Enter your name or business identity. Our AI engine instantly crawls the web, analyzing search results, news, and social media to find every mention of you.",
//     image: "/Provide%20Name%20&%20Scan.png",
//   },
//   {
//     id: 3,
//     title: "Risk Analysis",
//     desc: "Negative reviews, Harmful or misleading content, Defamatory mentions, Reputation-damaging posts, Brand image risks. You will receive a structured report outlining the findings and potential threats.",
//     image: "/Risk%20Analysis.png",
//   },
//   {
//     id: 4,
//     title: "Confirm & Track Order",
//     desc: "Once you place your order, you can monitor the progress in real-time. Watch your status change from 'Processing' to 'Successfully Removed' through your live tracking bar.",
//     image: "/Confirm%20&%20Track%20Order.png",
//   },
//   {
//     id: 5,
//     title: "Chat & 24/7 Support",
//     desc: "Have questions? Use our Chat to talk directly with our ORM experts at any time. We provide 24/7 monitoring and support to ensure your reputation stays protected.",
//     image: "/Chat%20&%20247%20Support.png",
//   },
//   {
//     id: 6,
//     title: "Top-up & Easy Ordering",
//     desc: "Top up your account to place orders instantly. This streamlined process allows us to manage your projects efficiently and handle any necessary refunds with ease.",
//     image: "/Top-up%20&%20Easy%20Ordering.png",
//   },
// ];

// export function HowItWorks() {
//   const [hoveredId, setHoveredId] = useState<number | null>(null);

//   return (
//     <section
//       className={`bg-[#0B111B] py-20 px-3 md:px-6 lg:px-0 text-white text-center relative ${hoveredId !== null ? "z-50" : "z-10"}`}
//       id="how-it-works"
//     >
//       <div className="max-w-[1280px] mx-auto relative z-10">
//         {/* Header Section */}
//         <h2 className="text-3xl md:text-5xl font-bold mb-4">
//           How It <span className="text-[#3B82F6]">Works</span>
//         </h2>
//         <p className="text-gray-400 mb-10 md:mb-16 text-lg">
//           We make reputation management easy, fast, and automated.
//         </p>

//         {/* Steps Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 relative lg:[grid-auto-rows:1fr]">
//           {steps.map((step, index) => (
//             <motion.div
//               key={step.id}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, margin: "-50px" }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               onMouseEnter={() => setHoveredId(step.id)}
//               onMouseLeave={() => setHoveredId(null)}
//               className={`
//                 bg-[#319EF633] p-8 rounded-lg border border-gray-800 text-left
//                 transition-all duration-300 hover:border-blue-500/30 cursor-pointer
//                 relative group/card h-full
//                 lg:col-span-2
//                 ${hoveredId === step.id ? "z-50 shadow-2xl shadow-blue-500/20" : "z-10"}
//               `}
//             >
//               {/* Image Overlay on Hover */}
//               <AnimatePresence>
//                 {hoveredId === step.id && (
//                   <motion.div
//                     initial={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
//                     animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
//                     exit={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
//                     className="absolute top-1/2 left-1/2 z-[500] pointer-events-none hidden lg:block w-[450px] xl:w-[500px] h-[450px] xl:h-[500px]"
//                     // className={`absolute top-1/2 left-1/2 z-[500] hidden lg:block w-[450px] xl:w-[500px] h-[450px] xl:h-[500px] ${step.id !== 6 ? "pointer-events-none" : ""}`}
//                   >
//                     {step.id === 1 && <Step1Mockup />}
//                     {step.id === 2 && <Step2Mockup />}
//                     {step.id === 3 && <Step3Mockup />}
//                     {step.id === 4 && <Step4Mockup />}
//                     {step.id === 5 && <Step5Mockup />}
//                     {step.id === 6 && <Step6Mockup />}
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Step Number Circle */}
//               <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center mb-6 font-bold text-lg group-hover/card:border-blue-500 group-hover/card:text-blue-500 transition-colors">
//                 {step.id}
//               </div>

//               {/* Step Title */}
//               <h3 className="text-2xl font-bold mb-4 group-hover/card:text-blue-400 transition-colors">
//                 {step.title}
//               </h3>

//               {/* Step Description */}
//               <p className="text-gray-400 text-sm md:text-base leading-relaxed">
//                 {step.desc}
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Background Decorative Element */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
//     </section>
//   );
// }

import { BarChart, CheckCircle2, Clock, ShieldCheck } from "lucide-react";

const steps = [
  {
    id: "1",
    title: "Run a Free Reputation Scan",
    description:
      "Enter your name, business, or domain. Our AI scans Google, social media, news sites, forums, and review platforms for mentions of you — typically in under 3 minutes.",
    badge: "Average scan time: 2 minutes 48 seconds",
    icon: Clock,
  },
  {
    id: "2",
    title: "Get Your AI Reputation Score",
    description:
      "Receive a Reputation Score from 0–100 based on sentiment, SEO impact, and risk. Each finding is categorized and ranked by severity, so you know exactly what to address first.",
    badge: "Includes a free Reputation Health Report you can keep",
    icon: BarChart,
  },
  {
    id: "3",
    title: "Order Targeted Removal Services",
    description:
      "Pick the items you want addressed. Each removal request is priced individually before you commit — no subscriptions, no surprise fees. Our ORM experts start the removal process immediately using proven legal and technical strategies.",
    badge: "Pay only for what you want removed",
    icon: ShieldCheck,
  },
  {
    id: "4",
    title: "Monitor & Track Removal",
    description:
      "Track the progress of your removals in real-time. Your personalized dashboard updates as each negative link is successfully deleted from search results and platforms.",
    badge: "Complete transparency and dedicated support",
    icon: CheckCircle2,
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="w-full bg-[#020817] px-4 py-16 sm:px-6 md:py-20 lg:px-8 xl:py-24"
    >
      <div className="mx-auto max-w-328">
        <div className="text-center">
          <h2 className="text-[34px] font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-[42px]">
            How <span className="text-[#319EF6]">RepFix.ai</span> Works
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[18px] font-normal leading-[1.6] text-white/85 sm:text-[20px]">
            Most reputation tools sell a service. We sell an outcome.
            Here&apos;s exactly how we go from scanning your name to removing
            harmful content — usually in four simple steps.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:mt-16 xl:grid-cols-4 xl:gap-6">
          {steps.map((step) => (
            <div
              key={step.id}
              className="relative flex min-h-95 flex-col items-center rounded-4xl border border-[#0A2540] bg-[#05162A] px-6 pb-8 pt-12 text-center shadow-[0_0_0_1px_rgba(49,158,246,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#12385D]"
            >
              <div className="absolute left-1/2 top-5 flex h-13.5 w-13.5 -translate-x-1/2 items-center justify-center rounded-full bg-[#319EF6] text-[28px] font-bold leading-none text-white shadow-[0_10px_30px_rgba(49,158,246,0.25)] sm:h-14.5 sm:w-14.5 sm:text-[30px]">
                {step.id}
              </div>

              <h3 className="mt-10 text-xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-2xl">
                {step.title}
              </h3>

              <p className="mt-4 mb-6 grow text-[16px] font-normal leading-[1.65] text-[#B6C2D0]">
                {step.description}
              </p>

              {step.badge && step.icon && (
                <div className="mt-auto flex w-full items-center gap-3 rounded-lg border border-[#12385D] bg-[#0A2540]/50 px-4 py-3 text-left text-sm font-medium text-[#B6C2D0]">
                  <step.icon className="h-5.5 w-5.5 shrink-0 text-[#319EF6]" />
                  <span className="leading-snug">{step.badge}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
