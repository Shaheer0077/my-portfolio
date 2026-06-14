"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { projects } from "@/data/portfolio";

export default function Projects() {
  // Extract unique categories (plus "All")
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute top-[10%] right-[5%] w-[350px] h-[350px] bg-secondary/5 rounded-full blur-[90px] pointer-events-none" />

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
            Featured{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Projects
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

        {/* Categories Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${isActive
                  ? "text-white"
                  : "text-text-muted hover:text-white border border-white/5 bg-white/5 hover:bg-white/10"
                  }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="activeProjectCategory"
                    className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full -z-10 shadow-lg shadow-primary/15"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -8 }}
                className="glass-panel rounded-3xl overflow-hidden border-white/5 hover:border-primary/20 transition-all duration-300 shadow-lg flex flex-col h-full group relative"
              >
                {/* Project Image Container */}
                <div className="relative h-[200px] overflow-hidden">

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80" />

                  {/* Featured Badge */}
                  {project.featured && (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-black tracking-wider text-zinc-950 bg-white border border-white/20 rounded-md backdrop-blur-sm uppercase shadow-sm">
                      <Sparkles size={10} className="text-zinc-900 animate-pulse" />
                      Featured
                    </span>
                  )}

                  {/* Project Category Tag */}
                  <span className="absolute top-4 right-4 text-[9px] font-extrabold tracking-wider text-zinc-200 bg-black/60 px-2.5 py-1 rounded backdrop-blur-sm border border-white/10 uppercase shadow-sm">
                    {project.category}
                  </span>
                </div>

                {/* Project Content */}
                <div className="p-6 flex flex-col justify-between flex-1">

                  <div>
                    <h3 className="text-lg font-black text-white group-hover:text-secondary mb-2 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-text-muted text-xs leading-relaxed font-medium mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tech Stack List */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-[9px] font-extrabold text-white bg-white/5 border border-white/5 rounded-md uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-white transition-colors"
                      >
                        <Github size={14} />
                        Source
                      </a>
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
