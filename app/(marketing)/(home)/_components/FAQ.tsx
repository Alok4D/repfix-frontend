"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { faqData } from "./faq-data";

export default function FAQSection() {
  const half = Math.ceil(faqData.length / 2);
  const leftFaqs = faqData.slice(0, half);
  const rightFaqs = faqData.slice(half);

  return (
    <section className="bg-[#0B111B] py-20 px-6 text-white">
      <div className="max-w-345 mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          {/* <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You <span className="text-primary">Need to Know</span>
          </h2> */}
          <h2 className=" font-bold text-2xl max-w-2xl mx-auto">
            <span className="text-primary">Frequently Asked Questions</span>{" "}
            About Online Reputation Management
          </h2>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-y-4"
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {leftFaqs.map((faq, index) => (
                <AccordionItem
                  key={`left-${index}`}
                  value={`item-left-${index}`}
                  className="border border-[#1F2937] bg-[#111827]/50 rounded-xl px-6 py-1 data-[state=open]:bg-[#111827] hover:bg-[#161e2c] hover:border-blue-500/20 transition-all duration-300"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 text-base pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-y-4"
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {rightFaqs.map((faq, index) => (
                <AccordionItem
                  key={`right-${index}`}
                  value={`item-right-${index}`}
                  className="border border-[#1F2937] bg-[#111827]/50 rounded-xl px-6 py-1 data-[state=open]:bg-[#111827] hover:bg-[#161e2c] hover:border-blue-500/20 transition-all duration-300"
                >
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 text-base pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
