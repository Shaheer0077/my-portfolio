"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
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

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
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

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#030d12] border-t border-white/[0.04] py-12 md:py-16 overflow-hidden">
      
      {/* Background shape */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[250px] h-[250px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center gap-10 relative z-10">
        
        {/* Upper footer */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 pb-10 border-b border-white/5">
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

          {/* Quick links map */}
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => {
              const targetId = link.href.replace("#", "");
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, targetId)}
                    className="text-xs font-bold text-text-muted hover:text-white transition-colors uppercase tracking-wider"
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Social connections */}
          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/5 hover:border-primary/50 text-text-muted hover:text-white rounded-full bg-white/5 hover:bg-primary/10 transition-all duration-300"
              aria-label="GitHub Link"
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/5 hover:border-primary/50 text-text-muted hover:text-white rounded-full bg-white/5 hover:bg-primary/10 transition-all duration-300"
              aria-label="LinkedIn Link"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2 border border-white/5 hover:border-primary/50 text-text-muted hover:text-white rounded-full bg-white/5 hover:bg-primary/10 transition-all duration-300"
              aria-label="Email Link"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Lower footer */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs font-bold text-text-muted uppercase tracking-wider">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p>
            Designed with{" "}
            <span className="text-red-500 animate-pulse">❤</span> using Next.js & Tailwind
          </p>
        </div>

      </div>

      {/* Floating Back-to-Top widget */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={handleScrollToTop}
            className="fixed bottom-8 right-8 z-40 p-3.5 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 cursor-pointer transform hover:-translate-y-1 hover:scale-105 border border-white/10"
            aria-label="Scroll back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

    </footer>
  );
}
