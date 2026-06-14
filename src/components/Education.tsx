"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";
import { educationList } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute bottom-[10%] right-[5%] w-[250px] h-[250px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-black text-white mb-4 tracking-tight"
          >
            My{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Education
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

        {/* Education Timeline */}
        <div className="relative max-w-4xl mx-auto pl-10 sm:pl-12">
          {/* Vertical left timeline bar */}
          <div className="absolute left-[16px] sm:left-[20px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="space-y-12">
            {educationList.map((edu) => (
              <div key={edu.id} className="relative">

                {/* Timeline dot */}
                <div className="absolute -left-[36px] sm:-left-[42px] top-1 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-background-dark border-2 border-primary flex items-center justify-center text-primary group shadow-md shadow-primary/20">
                  <GraduationCap size={14} className="sm:size-16 group-hover:scale-110 transition-transform" />
                </div>

                {/* Content Card */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="glass-panel p-6 sm:p-8 rounded-3xl border-white/5 hover:border-primary/20 transition-all duration-300 shadow-md group relative"
                >
                  {/* Subtle top glow indicator */}
                  <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-black text-white group-hover:text-secondary transition-colors duration-300">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-extrabold text-primary">
                        {edu.institute}
                      </p>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-text-muted">
                        <Calendar size={12} />
                        {edu.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-text-muted text-xs leading-relaxed font-medium">
                    {edu.description}
                  </p>
                </motion.div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
