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

          {/* Right Visual — Reference Design */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            {/* .visual */}
            <div
              className="relative flex items-center justify-center"
              style={{ height: "520px", width: "340px" }}
            >
              {/* Badge b1 — React / Next.js (top-left) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                style={{
                  position: "absolute",
                  top: "8%",
                  left: "-6%",
                  background: "#0C121A",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  fontFamily: "monospace",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  zIndex: 2,
                  color: "#f0f8fa",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#2DD4BF", flexShrink: 0 }} />
                React / Next.js
              </motion.div>

              {/* Badge b2 — Node.js (bottom-right) */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                style={{
                  position: "absolute",
                  bottom: "14%",
                  right: "-8%",
                  background: "#0C121A",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  fontFamily: "monospace",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  zIndex: 2,
                  color: "#f0f8fa",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#F2A93C", flexShrink: 0 }} />
                Node.js
              </motion.div>

              {/* .frame — chamfered polygon clip-path */}
              <div
                style={{
                  position: "relative",
                  width: "340px",
                  height: "420px",
                  clipPath: "polygon(20% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%)",
                  overflow: "hidden",
                  border: "1px solid rgba(45,212,191,0.4)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/profile.png"
                  alt={personalInfo.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    filter: "grayscale(15%) contrast(1.05)",
                    display: "block",
                  }}
                />
                {/* ::after bottom fade overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(180deg, transparent 55%, rgba(7,11,16,0.85) 100%)",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* .code-card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.55, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  bottom: "-6%",
                  left: "-10%",
                  width: "230px",
                  background: "#0C121A",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "10px",
                  padding: "14px 16px",
                  fontFamily: "monospace",
                  fontSize: "11.5px",
                  lineHeight: 1.7,
                  color: "#8B93A1",
                  zIndex: 3,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                }}
              >
                <div><span style={{ color: "#2DD4BF" }}>const</span> dev = {"{"}</div>
                <div>&nbsp;&nbsp;stack: <span style={{ color: "#F2A93C" }}>&apos;MERN&apos;</span>,</div>
                <div>&nbsp;&nbsp;based: <span style={{ color: "#F2A93C" }}>&apos;remote&apos;</span>,</div>
                <div>&nbsp;&nbsp;status: <span style={{ color: "#F2A93C" }}>&apos;available&apos;</span></div>
                <div>{"}"}</div>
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
