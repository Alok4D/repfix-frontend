"use client";

import { Mail, MessageSquare, User, Loader, ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useCreateContactMutation } from "@/lib/feature/contact/contactApi";
import { toast } from "sonner";

const topics = [
  "Sales / pricing question",
  "Technical support",
  "Press / media inquiry",
  "Partnership / affiliate",
  "Compliance / data request",
  "Other",
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "",
    message: "",
  });

  const [createContact, { isLoading }] = useCreateContactMutation();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.topic || !formData.message) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const res = await createContact(formData).unwrap();
      if (res.success) {
        toast.success(res.message || "Message sent successfully");
        setFormData({ name: "", email: "", topic: "", message: "" });
      }
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      className="flex bg-[#020817] items-center justify-center px-4 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-28"
      id="contact"
    >
      <div className="w-full max-w-7xl flex flex-col lg:grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-24 items-start">
        {/* Left Side - Content */}
        <div className="w-full">
          <h2
            className="text-white text-[32px] sm:text-[42px] md:text-[48px] lg:text-[40px] font-bold leading-[1.1] mb-6"
            style={{ fontFamily: "var(--font-manrope), sans-serif" }}
          >
            Have Questions? Talk to a <br className="hidden sm:block" />
            <span className="text-[#319EF6]">Reputation Specialist</span>
          </h2>

          <p className="text-[#A8B3C2] text-[16px] sm:text-[18px] md:text-[20px] leading-relaxed mb-10 max-w-xl">
            Our team responds to every inquiry personally. Most requests
            are answered within 4 hours during business hours (Mon-Fri,
            9am-9pm EST).
          </p>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div>
              <p className="text-[#7B8694] text-sm font-semibold uppercase tracking-wider mb-2">Prefer email?</p>
              <a href="mailto:hello@repfix.ai" className="text-white hover:text-[#319EF6] transition-colors font-medium">hello@repfix.ai</a>
            </div>
            <div>
              <p className="text-[#7B8694] text-sm font-semibold uppercase tracking-wider mb-2">Media Inquiries</p>
              <a href="mailto:press@repfix.ai" className="text-white hover:text-[#319EF6] transition-colors font-medium">press@repfix.ai</a>
            </div>
            <div className="sm:col-span-2">
              <p className="text-[#7B8694] text-sm font-semibold uppercase tracking-wider mb-2">Compliance & Data Requests</p>
              <a href="mailto:privacy@repfix.ai" className="text-white hover:text-[#319EF6] transition-colors font-medium">privacy@repfix.ai</a>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full p-px rounded-[32px] bg-gradient-to-b from-white/10 to-transparent">
          <div className="bg-[#0A1320] rounded-[31px] p-6 sm:p-10 lg:p-12 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-white/80 text-sm font-medium ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#556070] group-focus-within:text-[#319EF6] transition-colors" size={18} />
                    <input
                      name="name"
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-[15px] outline-none focus:border-[#319EF6]/50 focus:bg-[#319EF6]/5 transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label className="text-white/80 text-sm font-medium ml-1">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#556070] group-focus-within:text-[#319EF6] transition-colors" size={18} />
                    <input
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-[15px] outline-none focus:border-[#319EF6]/50 focus:bg-[#319EF6]/5 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Topic Dropdown */}
              <div className="flex flex-col gap-2">
                <label className="text-white/80 text-sm font-medium ml-1">Inquiry Topic</label>
                <div className="relative">
                  <select
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="w-full appearance-none bg-white/5 border border-white/10 rounded-2xl py-4 pl-4 pr-12 text-white text-[15px] outline-none focus:border-[#319EF6]/50 focus:bg-[#319EF6]/5 transition-all cursor-pointer"
                  >
                    <option value="" disabled className="bg-[#0A1320]">Select a topic</option>
                    {topics.map((t) => (
                      <option key={t} value={t} className="bg-[#0A1320]">
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#556070] pointer-events-none" size={18} />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-white/80 text-sm font-medium">Message</label>
                  <span className="text-xs text-[#7B8694]">{formData.message.length}/1000</span>
                </div>
                <div className="relative group">
                  <MessageSquare className="absolute left-4 top-5 text-[#556070] group-focus-within:text-[#319EF6] transition-colors" size={18} />
                  <textarea
                    name="message"
                    rows={5}
                    maxLength={1000}
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white text-[15px] outline-none focus:border-[#319EF6]/50 focus:bg-[#319EF6]/5 transition-all resize-none"
                  />
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex flex-1 justify-center items-center gap-2 bg-[#319EF6] hover:bg-[#1a8de0] transition-all text-white rounded-full px-8 py-4 text-[16px] font-medium w-full sm:w-auto disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_20px_rgba(49,158,246,0.2)]"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                >
                  {isLoading ? (
                    <Loader className="animate-spin" size={20} />
                  ) : (
                    "Send Message"
                  )}
                </button>
                
                <span className="text-[#556070] font-medium hidden sm:block">OR</span>

                <a
                  href="https://calendly.com/alokroy602701/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 justify-center items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-white rounded-full px-8 py-4 text-[16px] font-medium w-full sm:w-auto"
                  style={{ fontFamily: "var(--font-manrope), sans-serif" }}
                >
                  Book a 15-min Call
                  <ExternalLink size={18} className="text-[#319EF6]" />
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

