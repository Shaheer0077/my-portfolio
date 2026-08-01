"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { Monitor, Server, Database, Cloud, Wrench } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  Monitor: <Monitor size={14} />,
  Server: <Server size={14} />,
  Database: <Database size={14} />,
  Cloud: <Cloud size={14} />,
  Wrench: <Wrench size={14} />,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].title);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.85, y: 12 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };

  return (
    <section
      id="skills"
      className="pt-16 pb-2 bg-background-dark relative scroll-mt-navbar overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[250px] h-[250px] bg-secondary/4 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Title */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-black text-white mb-4 tracking-tight"
          >
            My Technical{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Skills
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 text-text-muted text-sm max-w-xl mx-auto"
          >
            Technologies and tools I work with to craft modern web experiences.
          </motion.p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {skillCategories.map((category) => {
            const isActive = activeTab === category.title;
            return (
              <button
                key={category.title}
                onClick={() => setActiveTab(category.title)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all cursor-pointer ${isActive
                  ? "text-background-dark"
                  : "text-text-muted hover:text-white border border-white/5 bg-white/5 hover:bg-white/10"
                  }`}
              >
                {category.title}
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full -z-10 shadow-lg shadow-primary/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Icon Grid */}
        <AnimatePresence mode="wait">
          {skillCategories.map((category) => {
            if (category.title !== activeTab) return null;

            return (
              <motion.div
                key={category.title}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.18 } }}
                className="flex flex-wrap justify-center gap-4"
              >
                {category.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.07,
                      y: -4,
                      transition: { duration: 0.15 },
                    }}
                    className="group relative w-[150px] flex flex-col items-center gap-3 p-5 rounded-2xl glass-panel border border-white/5 cursor-default select-none overflow-hidden"
                    style={{
                      boxShadow: `0 0 0 0 ${skill.color}00`,
                    }}
                  >
                    {/* Hover glow backdrop */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                      style={{
                        background: `radial-gradient(ellipse at center, ${skill.color}18 0%, transparent 70%)`,
                      }}
                    />

                    {/* Top accent line */}
                    <div
                      className="absolute top-0 left-1/2 -translate-x-1/2 h-[2px] w-0 group-hover:w-3/4 rounded-full transition-all duration-300 pointer-events-none"
                      style={{ background: skill.color }}
                    />

                    {/* Icon */}
                    <div
                      className="relative w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300"
                      style={{
                        color: skill.color,
                        filter: `drop-shadow(0 0 8px ${skill.color}60)`,
                      }}
                      dangerouslySetInnerHTML={{ __html: skill.icon
                        .replace('<svg ', '<svg width="48" height="44" ')
                      }}
                    />

                    {/* Skill name */}
                    <span className="text-xs font-semibold text-text-muted group-hover:text-white transition-colors duration-200 text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            );
          })}
        </AnimatePresence>

      </div>
    </section>
  );
}
