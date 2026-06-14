"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio";

export default function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-black text-white mb-4 tracking-tight"
          >
            About{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Myself
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Text Biography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-6">
              A brief intro to my journey as a developer
            </h3>
            <p className="text-text-muted text-base sm:text-lg mb-6 leading-relaxed font-medium">
              {personalInfo.longBio}
            </p>
            <p className="text-text-muted text-base sm:text-lg mb-8 leading-relaxed font-medium">
              Throughout my work, I maintain a deep commitment to writing clean, maintainable, and type-safe code. I focus heavily on frontend performance (optimizing images, script parsing, and using layout-shift-free animations) and structured backend logic (relational database schemas, API response styling, and background worker queues).
            </p>

            {/* Quick Details Table/Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider block mb-1">Location</span>
                <span className="text-sm font-semibold text-white">{personalInfo.location}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider block mb-1">Email</span>
                <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-primary hover:text-secondary transition-colors">{personalInfo.email}</a>
              </div>
              <div>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider block mb-1">Available for</span>
                <span className="text-sm font-semibold text-white">Full-time Roles & Projects</span>
              </div>
              <div>
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider block mb-1">Core Tech</span>
                <span className="text-sm font-semibold text-white">React, Next.js, Node.js, MongoDB</span>
              </div>
            </div>
          </motion.div>

          {/* Right Statistics Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 grid grid-cols-2 gap-6 w-full"
          >
            {stats.map((stat) => {
              // Dynamically resolve lucide icons
              const IconComponent = (Icons as any)[stat.iconName] || Icons.HelpCircle;

              return (
                <motion.div
                  key={stat.id}
                  variants={cardVariants}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="glass-panel p-6 rounded-3xl flex flex-col justify-between h-[160px] relative overflow-hidden group shadow-md"
                >
                  {/* Subtle hover gradient circle */}
                  <div className="absolute top-0 right-0 w-[80px] h-[80px] bg-primary/5 group-hover:bg-primary/10 rounded-bl-full transition-colors duration-300" />

                  <div className="p-3 w-fit bg-primary/10 text-primary group-hover:text-secondary rounded-2xl transition-colors duration-300">
                    <IconComponent size={22} />
                  </div>

                  <div>
                    <h4 className="text-3xl font-black text-white group-hover:text-secondary tracking-tight transition-colors duration-300">
                      {stat.value}
                    </h4>
                    <p className="text-xs font-bold text-text-muted mt-1 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
