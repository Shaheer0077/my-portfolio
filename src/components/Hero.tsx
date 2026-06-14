"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Mail, ArrowDown, Sparkles } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import { personalInfo } from "@/data/portfolio";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const floatingVariants: Variants = {
    animate: {
      y: [0, -12, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut" as const,
      },
    },
  };

  const handleScrollTo = (targetId: string) => {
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
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-background-dark pt-28 pb-16 overflow-hidden"
    >
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-[10%] left-[-5%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-[10%] right-[-5%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />

      {/* Floating abstract code background shapes */}
      <motion.div
        variants={floatingVariants}
        animate="animate"
        className="absolute top-[25%] right-[15%] text-primary/5 font-mono text-3xl hidden md:block select-none pointer-events-none"
      >
        {"<div />"}
      </motion.div>
      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[25%] left-[12%] text-secondary/5 font-mono text-4xl hidden md:block select-none pointer-events-none"
      >
        {"{ const dev }"}
      </motion.div>

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Text Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-center lg:text-left flex flex-col justify-center items-center lg:items-start"
          >
            {/* Intro Tag */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-secondary text-xs font-semibold tracking-wider uppercase mb-6"
            >
              <Sparkles size={12} className="text-secondary animate-bounce" />
              Welcome to my portfolio
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1] mb-6"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-primary via-emerald-300 to-secondary bg-clip-text text-transparent drop-shadow-sm block sm:inline">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.h2
              variants={itemVariants}
              className="text-xl sm:text-2xl font-bold text-primary mb-6"
            >
              {personalInfo.title}
            </motion.h2>

            {/* Short Introduction */}
            <motion.p
              variants={itemVariants}
              className="text-text-muted text-base sm:text-lg max-w-xl mb-10 leading-relaxed font-medium"
            >
              {personalInfo.shortBio}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
            >
              <button
                onClick={() => handleScrollTo("projects")}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-secondary hover:opacity-95 text-zinc-950 rounded-md font-bold text-sm transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer shadow-lg shadow-primary/20"
              >
                View Projects
              </button>
              <button
                onClick={() => handleScrollTo("contact")}
                className="w-full sm:w-auto px-8 py-4 border border-primary/20 hover:border-primary/50 text-secondary rounded-md font-bold text-sm bg-primary/5 hover:bg-primary/10 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                Hire Me
              </button>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white/10 hover:border-white/30 text-zinc-500 hover:text-white rounded-full bg-white/[0.04] hover:bg-white/10 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 border border-white/10 hover:border-white/30 text-zinc-500 hover:text-white rounded-full bg-white/[0.04] hover:bg-white/10 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-3 border border-white/10 hover:border-white/30 text-zinc-500 hover:text-white rounded-full bg-white/[0.04] hover:bg-white/10 transition-all duration-300"
                aria-label="Email Contact"
              >
                <Mail size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Image/Graphic Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] md:w-[380px] md:h-[380px]">

              {/* Outer Rotating Glowing Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-15px] rounded-full border border-dashed border-primary/10 pointer-events-none"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-5px] rounded-full border border-dashed border-secondary/10 pointer-events-none"
              />

              {/* Neon border circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary via-cyan-400 to-secondary rounded-full p-[2px] shadow-2xl shadow-primary/10">

                {/* Profile Container */}
                <div className="w-full h-full bg-[#040d12] rounded-full overflow-hidden flex items-center justify-center relative group">

                  {/* Real Image Placeholder (If present) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/profile.png"
                    alt={personalInfo.name}
                    onError={(e) => {
                      // Fallback: replace with an elegant developer avatar SVG when image path is empty/fails
                      e.currentTarget.style.display = "none";
                      const parent = e.currentTarget.parentElement;
                      const fallback = parent?.querySelector(".fallback-svg");
                      if (fallback) fallback.classList.remove("hidden");
                    }}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Fallback elegant designer avatar SVG */}
                  <div className="fallback-svg hidden w-full h-full flex items-center justify-center bg-gradient-to-b from-[#0a202b] to-[#050f14]">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-2/3 h-2/3 text-primary/70 fill-none stroke-current"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 80h80M25 80l5-25h40l5 25M30 50V30c0-10 8-15 20-15s20 5 20 15v20M45 35h10M40 42h20"
                      />
                      <circle cx="50" cy="30" r="4" className="fill-secondary animate-pulse" />
                    </svg>
                  </div>

                  {/* Ambient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                </div>
              </div>

              {/* Float floating skill tag badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-4 -left-4 px-4 py-2 glass-panel rounded-2xl shadow-md text-xs font-bold text-slate-100 flex items-center gap-1.5 border border-white/5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> React / Next.js
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-2 -right-4 px-4 py-2 glass-panel rounded-2xl shadow-md text-xs font-bold text-slate-100 flex items-center gap-1.5 border border-white/5"
              >
                <span className="w-2 h-2 rounded-full bg-primary" /> Node.js
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => handleScrollTo("about")}
        >
          <span className="text-[10px] text-text-muted font-bold tracking-widest uppercase">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-text-muted hover:text-white"
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
