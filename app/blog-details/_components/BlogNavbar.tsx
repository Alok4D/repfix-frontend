"use client";

import { LayoutDashboard, LogOut, Menu, User, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGetMeQuery } from "@/lib/feature/auth/authApi";
import { useLogout } from "@/lib/hooks/use-logout";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "How it work", id: "how-it-works" },
  { name: "Service", id: "service" },
  { name: "Reviews", id: "reviews" },
  { name: "Blog", id: "blog" },
  { name: "Contact", id: "contact" },
];

export default function BlogNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (id === "home") {
      router.push("/");
      setMenuOpen(false);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    } else {
      router.push(`/#${id}`);
      setMenuOpen(false);
    }
  };

  return (
    <div className="w-full flex items-start justify-center top-0 z-100 relative pt-2">
      <div
        className="w-full max-w-7xl mx-auto relative"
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
          <ul className="relative z-10 hidden md:flex items-center gap-8 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.id === "home" ? "/" : `/#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-sm font-medium transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-manrope), sans-serif",
                    color: "rgba(203,214,255,0.85)",
                    textDecoration: "none",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "#319EF6")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color =
                      "rgba(203,214,255,0.85)")
                  }
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* User Section - desktop */}
          <div className="relative z-110 hidden md:flex items-center gap-4 pointer-events-auto">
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
              <button
                onClick={() => router.push("/login")}
                type="button"
                className="px-6 py-2 rounded-lg text-sm font-semibold text-white transition-all duration-200"
                style={{
                  fontFamily: "var(--font-manrope), sans-serif",
                  background: "#319EF6",
                  boxShadow: "0 2px 16px rgba(49,158,246,0.35)",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.02em",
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
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="relative z-10 md:hidden p-2 rounded-lg"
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
        {menuOpen && (
          <div
            className="relative z-20 mt-2 rounded-2xl px-6 py-4 flex flex-col gap-4"
            style={{
              background: "rgba(13,27,46,0.97)",
              border: "0.3px solid rgba(203,214,255,0.15)",
              backdropFilter: "blur(16px)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.id === "home" ? "/" : `/#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className="text-sm font-medium"
                style={{
                  fontFamily: "var(--font-manrope), sans-serif",
                  color: "rgba(203,214,255,0.85)",
                  textDecoration: "none",
                }}
              >
                {link.name}
              </a>
            ))}
            {user ? (
              <div className="flex flex-col gap-2 mt-2 pt-4 border-t border-white/10">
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
              <button
                onClick={() => router.push("/login")}
                className="mt-2 px-6 py-2 rounded-lg text-sm font-semibold text-white"
                style={{
                  fontFamily: "var(--font-manrope), sans-serif",
                  background: "#319EF6",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
