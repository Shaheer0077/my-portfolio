"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-24 bg-background-dark relative overflow-hidden scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute bottom-[20%] left-[5%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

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
            Work{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Experience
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

        {/* Timeline container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-[16px] md:left-1/2 transform md:-translate-x-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`flex flex-col md:flex-row items-stretch ${isEven ? "md:flex-row-reverse" : ""
                    }`}
                >
                  {/* Left or Right spacing placeholder (Desktop only) */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Node Point Indicator */}
                  <div className="relative flex justify-start md:justify-center z-10">
                    <div className="absolute left-[16px] md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-background-dark border-2 border-primary flex items-center justify-center text-primary group shadow-md shadow-primary/20">
                      <Briefcase size={12} className="group-hover:scale-110 transition-transform" />
                    </div>
                  </div>

                  {/* Timeline Card Container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? "md:pr-12" : "md:pl-12"
                      }`}
                  >
                    <div className="glass-panel p-6 sm:p-8 rounded-3xl border-white/5 hover:border-primary/20 transition-all duration-300 shadow-md group relative">

                      {/* Interactive glow border bottom */}
                      <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />

                      {/* Header details */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-lg font-black text-white group-hover:text-secondary transition-colors duration-300">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-extrabold text-primary">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex flex-col sm:items-end gap-1">
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-text-muted">
                            <Calendar size={12} />
                            {exp.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-text-muted">
                            <MapPin size={11} />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Accomplishments bullets */}
                      <ul className="list-disc pl-4 space-y-2 mb-6 text-text-muted text-sm font-medium">
                        {exp.description.map((bullet, bIdx) => (
                          <li key={bIdx} className="leading-relaxed">
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      {/* Technology skills tags */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 text-[10px] font-bold text-white bg-white/5 rounded-md border border-white/5"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
