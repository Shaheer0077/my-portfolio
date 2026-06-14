"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { services } from "@/data/portfolio";

export default function Services() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="services"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute top-[30%] left-[10%] w-[250px] h-[250px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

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
            What I{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Offer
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

        {/* Services Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const IconComponent = (Icons as any)[service.iconName] || Icons.HelpCircle;

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="glass-panel p-8 rounded-3xl border-white/5 hover:border-primary/20 transition-all duration-300 shadow-md group relative overflow-hidden"
              >
                {/* Accent top gradient indicator */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Floating blur glow */}
                <div className="absolute -top-12 -left-12 w-[100px] h-[100px] bg-primary/0 group-hover:bg-primary/[0.03] rounded-full blur-2xl transition-colors duration-300 pointer-events-none" />

                {/* Service Icon */}
                <div className="p-4 w-fit bg-primary/10 text-primary group-hover:text-secondary rounded-2xl mb-6 transition-colors duration-300 shadow-sm">
                  <IconComponent size={24} />
                </div>

                {/* Service Title */}
                <h3 className="text-lg font-black text-white group-hover:text-secondary mb-3 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-text-muted text-xs leading-relaxed font-medium">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
