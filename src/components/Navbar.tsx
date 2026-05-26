"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Zap } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Technologies", href: "/technologies" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation variants for mobile menu links
  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.3 },
    }),
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-blue-900/10 border-b border-slate-200"
            : "bg-gradient-to-b from-slate-900/80 to-transparent backdrop-blur-sm"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? "h-16" : "h-20"
            }`}
          >
            {/* Logo with scaling animation */}
            <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
              <motion.div
                animate={{ scale: scrolled ? 0.85 : 1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/shap_softech_logo.png"
                  alt="Shap Softech Logo"
                  width={140}
                  height={40}
                  className={`object-contain transition-all duration-500 ${
                    scrolled ? "h-7" : "h-9"
                  } w-auto`}
                  priority
                />
              </motion.div>
            </Link>

            {/* Desktop Nav with premium hover effects */}
            <div className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2.5 text-sm font-semibold rounded-md transition-all duration-200 group ${
                    scrolled
                      ? "text-slate-700 hover:text-blue-600"
                      : "text-white/95 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <motion.span
                    className={`absolute bottom-1 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-600 ${
                      scrolled ? "opacity-100" : "opacity-75"
                    }`}
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
              <motion.a
                href="https://hiringeasy.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-200"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <Zap size={14} />
                ATS Resume Creator
              </motion.a>
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <Link
                  href="/contact"
                  className={`px-4 py-2.5 text-sm font-semibold rounded-lg border-2 transition-all duration-200 ${
                    scrolled
                      ? "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
                      : "border-white/80 text-white/95 hover:border-white hover:bg-white/20"
                  }`}
                >
                  Book Consultation
                </Link>
              </motion.div>
            </div>

            {/* Mobile Toggle */}
            <motion.button
              className={`lg:hidden p-2 rounded-lg transition-all duration-200 flex-shrink-0 ${
                scrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={{ rotate: mobileOpen ? 90 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.div>
            </motion.button>
          </div>
        </nav>
      </header>

      {/* Spacer to prevent content jump */}
      <div className={`transition-all duration-500 ${scrolled ? "h-16" : "h-20"}`} />

      {/* Mobile Menu with stagger animation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-2xl"
            style={{ top: scrolled ? "64px" : "80px" }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="space-y-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    custom={index}
                    variants={menuItemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={link.href}
                      className="block px-6 py-3.5 text-base font-semibold text-slate-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 relative group"
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{link.label}</span>
                      <motion.span
                        className="absolute bottom-1 left-6 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-600"
                        initial={{ width: 0 }}
                        whileHover={{ width: "calc(100% - 48px)" }}
                        transition={{ duration: 0.3 }}
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="pt-4 mt-4 space-y-2 border-t border-slate-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <a
                  href="https://hiringeasy.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  <Zap size={16} />
                  ATS Resume Creator
                </a>
                <Link
                  href="/contact"
                  className="block text-center w-full px-4 py-3 text-sm font-semibold border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200"
                  onClick={() => setMobileOpen(false)}
                >
                  Book Consultation
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
