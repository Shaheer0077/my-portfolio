"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].title);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section
      id="skills"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      <div className="absolute top-[10%] left-[5%] w-[250px] h-[250px] bg-primary/5 rounded-full blur-[70px] pointer-events-none" />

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
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {skillCategories.map((category) => {
            const isActive = activeTab === category.title;
            return (
              <button
                key={category.title}
                onClick={() => setActiveTab(category.title)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all cursor-pointer ${isActive
                  ? "text-white"
                  : "text-text-muted hover:text-white border border-white/5 bg-white/5 hover:bg-white/10"
                  }`}
              >
                {category.title}
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full -z-10 shadow-lg shadow-primary/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="min-h-[280px]">
          <AnimatePresence mode="wait">
            {skillCategories.map((category) => {
              if (category.title !== activeTab) return null;

              return (
                <motion.div
                  key={category.title}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, y: -15, transition: { duration: 0.2 } }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
                >
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      variants={itemVariants}
                      whileHover={{ scale: 1.01, transition: { duration: 0.1 } }}
                      className="glass-panel p-6 rounded-2xl flex flex-col justify-between border-white/5 relative overflow-hidden group shadow-md"
                    >
                      {/* Ambient background hover glow */}
                      <div className="absolute -inset-y-12 -inset-x-12 bg-primary/0 group-hover:bg-primary/[0.02] rounded-full blur-2xl transition-colors duration-300 pointer-events-none" />

                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-bold text-white tracking-wide">
                          {skill.name}
                        </span>
                        <span className="text-xs font-black text-secondary">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Animated Progress Bar */}
                      <div className="w-full h-2.5 bg-black/35 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
