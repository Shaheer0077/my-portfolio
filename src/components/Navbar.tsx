"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, MessageSquare } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-80px 0px -60% 0px", // triggers when section fills the screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe all sections
    navLinks.forEach((link) => {
      const el = document.getElementById(link.href.replace("#", ""));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navbarOffset = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarOffset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-navbar py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
      style={{ border: "none", borderBottom: "none" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "home")}
          className="text-2xl font-black tracking-tight text-white flex items-center gap-2"
        >
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {personalInfo.name.split(" ")[0]}
          </span>
          <span className="text-white">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              const isActive = activeSection === targetId;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, targetId)}
                    className={`relative text-sm font-medium tracking-wide transition-colors duration-200 py-2 ${
                      isActive ? "text-primary" : "text-text-muted hover:text-white"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            <a
              href={personalInfo.resumeUrl}
              download
              className="flex items-center gap-2 text-xs font-semibold px-4 py-2 border border-white/10 hover:border-primary/50 text-white rounded-full bg-white/5 hover:bg-primary/10 transition-all duration-300"
            >
              <Download size={14} />
              Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "contact")}
              className="flex items-center gap-2 text-xs font-bold px-4 py-2 bg-gradient-to-r from-primary to-secondary hover:opacity-95 text-white rounded-full shadow-md shadow-primary/20 transition-all duration-300"
            >
              <MessageSquare size={14} />
              Hire Me
            </a>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-text-muted hover:text-white transition-colors"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden w-full glass-navbar overflow-hidden absolute top-full left-0 border-t border-white/5"
          >
            <div className="px-6 py-8 flex flex-col gap-6 max-h-[80vh] overflow-y-auto">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => {
                  const targetId = link.href.replace("#", "");
                  const isActive = activeSection === targetId;
                  return (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, targetId)}
                        className={`block text-lg font-medium transition-colors ${
                          isActive
                            ? "text-primary pl-2 border-l-2 border-primary"
                            : "text-text-muted hover:text-white"
                        }`}
                      >
                        {link.name}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/5">
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="flex items-center justify-center gap-2 py-3 px-5 border border-white/10 text-white rounded-full bg-white/5 hover:bg-white/10 text-sm font-semibold transition-all"
                >
                  <Download size={16} />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "contact")}
                  className="flex items-center justify-center gap-2 py-3 px-5 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-sm font-semibold shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all"
                >
                  <MessageSquare size={16} />
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
