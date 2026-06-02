"use client";

import { LayoutDashboard, LogOut, Menu, User, X, ChevronDown, ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useLogout } from "@/lib/hooks/use-logout";

interface DropdownItem {
  name: string;
  id: string;
  highlight?: boolean;
}

interface NavLink {
  name: string;
  id: string;
  dropdown?: DropdownItem[];
  action?: string;
}

const servicesDropdown: DropdownItem[] = [
  { name: "Article & News Removal", id: "service" },
  { name: "Image & Photo Removal", id: "service" },
  { name: "Fake Review Removal", id: "service" },
  { name: "Social Media Cleanup", id: "service" },
  { name: "Executive Protection", id: "service" },
  { name: "Brand Monitoring", id: "service" },
  { name: "See All Services →", id: "service", highlight: true },
];

const resourcesDropdown: DropdownItem[] = [
  { name: "Blog", id: "blog" },
  { name: "Free Reputation Scan", id: "home" },
  { name: "Removal Guides", id: "how-it-works" },
  { name: "Case Studies", id: "case-studies" },
  { name: "Help Center", id: "contact" },
];

const navLinks: NavLink[] = [
  { name: "Home", id: "home" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Services", id: "service", dropdown: servicesDropdown },
  { name: "Resources", id: "resources", dropdown: resourcesDropdown },
  { name: "Marketplace", id: "marketplace", action: "marketplace" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const logout = useLogout();

  const { data: userData } = useGetMeQuery(undefined);
  const user = userData?.data;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setMenuOpen(false);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  const handleNavClick = (e: React.MouseEvent, link: NavLink) => {
    if (link.dropdown) {
      e.preventDefault();
      setActiveDropdown(activeDropdown === link.name ? null : link.name);
    } else if (link.action === "marketplace") {
      e.preventDefault();
      setShowSignupModal(true);
    } else {
      scrollToSection(e, link.id);
    }
  };

  return (
    <div className="w-full flex flex-col items-center top-0 z-100 relative">
      <div className="w-full flex items-start justify-center py-6 px-4 lg:px-6 relative">
        <div
          className="w-full max-w-7xl relative backdrop-blur-sm"
          style={{
            borderRadius: "16px",
            border: "0.3px solid #cbd6ff52",
            background: "rgba(255, 255, 255, 0.03)",
          }}
        >
          <div className="absolute inset-0 pointer-events-none rounded-md" />

          {/* Navbar container */}
          <nav className="relative w-full rounded-md px-6 py-4 flex items-center justify-between">
            {/* Radial gradient border glow */}
            <div
              className="absolute inset-0 rounded-md pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(49, 158, 246, 0.08) 0%, transparent 75%)",
              }}
            />

            {/* Logo */}
            <div
              className="cursor-pointer"
              onClick={(e) => scrollToSection(e, "home")}
            >
              <Image
                src="/images/header-image/Gemini_Generated_Image_q7wpcvq7wpcvq7wp-Photoroom 1.png"
                alt="Logo"
                width={100}
                height={100}
                className="w-17.5 h-15"
              />
            </div>

            {/* Nav Links - desktop */}
            <ul className="relative z-10 hidden lg:flex items-center gap-6 xl:gap-8 list-none m-0 p-0">
              {navLinks.map((link) => (
                <li key={link.name} className="relative">
                  <button
                    onClick={(e) => handleNavClick(e, link)}
                    className="flex items-center gap-1.5 text-[13px] font-semibold transition-colors duration-200"
                    style={{
                      fontFamily: "var(--font-manrope), sans-serif",
                      color: activeDropdown === link.name ? "#319EF6" : "rgba(203,214,255,0.85)",
                      cursor: "pointer",
                    }}
                  >
                    {link.name}
                    {link.dropdown && (
                      <ChevronDown className={`size-3.5 transition-transform duration-200 ${activeDropdown === link.name ? "rotate-180" : ""}`} />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {link.dropdown && activeDropdown === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 mt-4 w-64 bg-[#0d1b2e] backdrop-blur-2xl border border-white/10 rounded-xl p-3 shadow-2xl z-[150]"
                      >
                        <div className="flex flex-col gap-1">
                          {link.dropdown.map((item) => (
                            <button
                              key={item.name}
                              onClick={(e) => scrollToSection(e, item.id)}
                              className={`text-left px-3 py-2.5 rounded-lg text-[13px] transition-all ${
                                item.highlight 
                                  ? "text-[#319EF6] font-bold hover:bg-[#319EF6]/10" 
                                  : "text-slate-300 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              {item.name}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            {/* User Section - desktop */}
            <div className="relative z-[110] hidden lg:flex items-center gap-4 pointer-events-auto">
              {user ? (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center p-0.5 rounded-full border border-white/10 hover:border-blue-500/30 transition-all bg-white/5 hover:bg-white/10"
                  >
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-800 border-2 border-blue-500/20">
                      {user.profilePicture ? (
                        <Image
                          src={user.profilePicture}
                          alt={user.name || "User"}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-blue-500/20 to-purple-500/20">
                          <User className="w-5 h-5 text-blue-400" />
                        </div>
                      )}
                    </div>
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-3 w-56 rounded-md bg-[#0d1b2e] backdrop-blur-2xl border border-white/20 p-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] z-9999 pointer-events-auto"
                      >
                        <Link
                          href="/user-dashboard/dashboard-overview"
                          className="flex items-center gap-3 px-4 py-3 rounded-md text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-all group cursor-pointer"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span className="font-semibold">Dashboard</span>
                        </Link>
                        <div
                          role="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm text-red-400 hover:bg-red-400/20 transition-all font-bold cursor-pointer relative z-[10001]"
                        >
                          <LogOut className="w-4 h-4 text-red-400" />
                          <span className="select-none">Logout</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => router.push("/login")}
                    className="text-[13px] font-semibold text-slate-300 hover:text-white transition-colors px-4 py-2"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => router.push("/user-dashboard/reputation-analyze")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-[13px] font-bold text-white transition-all duration-200"
                    style={{
                      background: "#319EF6",
                      boxShadow: "0 2px 16px rgba(49,158,246,0.35)",
                    }}
                    onMouseEnter={(e) => {
                      const target = e.currentTarget as HTMLElement;
                      target.style.background = "#1a8de0";
                      target.style.boxShadow = "0 4px 24px rgba(49,158,246,0.55)";
                    }}
                    onMouseLeave={(e) => {
                      const target = e.currentTarget as HTMLElement;
                      target.style.background = "#319EF6";
                      target.style.boxShadow = "0 2px 16px rgba(49,158,246,0.35)";
                    }}
                  >
                    Run Free Scan
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              className="relative z-10 lg:hidden p-2 rounded-lg"
              style={{
                color: "#CBD6FF",
                background: "rgba(255,255,255,0.05)",
                border: "none",
                cursor: "pointer",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>

          {/* Mobile menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="relative z-20 mt-2 rounded-2xl px-6 py-6 flex flex-col gap-4 overflow-hidden"
                style={{
                  background: "rgba(13,27,46,0.97)",
                  border: "0.3px solid rgba(203,214,255,0.15)",
                  backdropFilter: "blur(16px)",
                }}
              >
                {navLinks.map((link) => (
                  <div key={link.name} className="flex flex-col gap-2">
                    <button
                      onClick={(e) => handleNavClick(e, link)}
                      className="flex items-center justify-between text-sm font-semibold text-slate-300 text-left"
                    >
                      {link.name}
                      {link.dropdown && <ChevronDown className={`size-4 transition-transform ${activeDropdown === link.name ? "rotate-180" : ""}`} />}
                    </button>
                    {link.dropdown && activeDropdown === link.name && (
                      <div className="flex flex-col gap-3 pl-4 mt-2 border-l border-white/10">
                        {link.dropdown.map((item) => (
                          <button
                            key={item.name}
                            onClick={(e) => scrollToSection(e, item.id)}
                            className="text-xs text-slate-400 hover:text-white transition-colors text-left"
                          >
                            {item.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {user ? (
                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3 px-2 mb-2">
                      <div className="w-10 h-10 rounded-full bg-slate-800 border border-blue-500/30 overflow-hidden">
                        {user.profilePicture ? (
                          <Image src={user.profilePicture} alt="User" width={40} height={40} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-400" />
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{user.name}</h4>
                        <p className="text-[10px] text-blue-400 font-medium">{user.email}</p>
                      </div>
                    </div>
                    <Link
                      href="/user-dashboard/dashboard-overview"
                      className="px-4 py-3 rounded-md bg-blue-500/10 text-blue-400 text-sm font-bold flex items-center gap-3"
                      onClick={() => setMenuOpen(false)}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                      }}
                      className="px-4 py-3 rounded-md bg-red-400/10 text-red-400 text-sm font-bold flex items-center gap-3 text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 mt-4">
                    <button
                      onClick={() => router.push("/user-dashboard/reputation-analyze")}
                      className="px-6 py-3 rounded-lg text-sm font-semibold text-white bg-white/5 border border-white/10"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => router.push("/user-dashboard/reputation-analyze")}
                      className="px-6 py-3 rounded-lg text-sm font-bold text-white bg-[#319EF6]"
                    >
                      Run Free Scan
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Marketplace Signup Modal */}
      <AnimatePresence>
        {showSignupModal && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSignupModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-[#0d1b2e] border border-white/10 rounded-2xl p-8 shadow-2xl"
            >
              <button 
                onClick={() => setShowSignupModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X className="size-5" />
              </button>

              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#319EF6]/10 text-[#319EF6] mb-4">
                  <Sparkles className="size-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Access the Marketplace</h3>
                <p className="text-slate-400 text-sm">
                  Sign up for a free account to explore our exclusive network of reputation experts and premium removal services.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => router.push("/user-dashboard/reputation-analyze")}
                  className="w-full py-4 rounded-xl bg-[#319EF6] text-white font-bold hover:bg-[#1a8de0] transition-all shadow-lg shadow-blue-500/20"
                >
                  Create Your Account
                </button>
                <button 
                  onClick={() => router.push("/user-dashboard/reputation-analyze")}
                  className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all"
                >
                  Already have an account? Sign In
                </button>
              </div>

              <p className="mt-8 text-center text-[11px] text-slate-500">
                By signing up, you agree to our Terms of Service and Privacy Policy.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
