"use client";

import Image from "next/image";
import Link from "next/link";
import { Linkedin, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const scrollToSection = (e: React.MouseEvent, id: string) => {
    if (id.startsWith("#") && id !== "#") {
      e.preventDefault();
      const elementId = id.replace("#", "");
      if (elementId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="w-full bg-[#020817] px-4 pb-8 pt-16 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 xl:gap-12">
          {/* Column 1: Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/header-image/Gemini_Generated_Image_q7wpcvq7wpcvq7wp-Photoroom 1.png"
                alt="RepFix.ai Logo"
                width={100}
                height={100}
                className="w-17.5 h-15"
              />
            </Link>
            <p className="text-sm text-[#7B8694] leading-relaxed mb-6 max-w-xs">
              AI-powered online reputation management. Built for professionals, agencies, and enterprises.
            </p>
            <div className="flex items-center gap-4">
              <Link href="#" className="text-[#7B8694] hover:text-[#319EF6] transition-colors">
                <Linkedin size={20} />
              </Link>
              <Link href="#" className="text-[#7B8694] hover:text-[#319EF6] transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="text-[#7B8694] hover:text-[#319EF6] transition-colors">
                <Youtube size={20} />
              </Link>
            </div>
          </div>

          {/* Column 2: Product */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Product</h3>
            <ul className="space-y-4">
              {[
                { name: 'How It Works', href: '#how-it-works' },
                { name: 'Free Reputation Scan', href: '#home' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-sm text-[#7B8694] hover:text-[#319EF6] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Services</h3>
            <ul className="space-y-4">
              {['Article Removal', 'Image Removal', 'Review Removal'].map((item) => (
                <li key={item}>
                  <Link 
                    href="#service" 
                    onClick={(e) => scrollToSection(e, "#service")}
                    className="text-sm text-[#7B8694] hover:text-[#319EF6] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Resources</h3>
            <ul className="space-y-4">
              {[
                { name: 'Blog', href: '#blog' },
                { name: 'Removal Guides', href: '#how-it-works' },
                { name: 'Help Center', href: '#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-sm text-[#7B8694] hover:text-[#319EF6] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Company */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-4">
              {[
                { name: 'About Us', href: '#home' },
                { name: 'Contact', href: '#contact' },
                { name: 'Affiliate Program', href: '#service' },
                { name: 'Partners', href: '#service' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-sm text-[#7B8694] hover:text-[#319EF6] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#7B8694]">
          {['Privacy Policy', 'Terms of Service', 'Refund Policy', 'Cookie Policy', 'DMCA Policy', 'Acceptable Use', 'DPA', 'Accessibility'].map((item) => (
            <Link key={item} href="#" className="hover:text-white transition-colors">
              {item}
            </Link>
          ))}
        </div>

        {/* Bottom Bar: Address & Copyright */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[11px] text-[#525B6A] border-t border-white/5 pt-8">
          <p>
            RepFix.ai LLC | [Real address] | Registered in [Jurisdiction]
          </p>
          <p>© 2026 RepFix.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

