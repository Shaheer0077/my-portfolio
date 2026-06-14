"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certificationsList } from "@/data/portfolio";

export default function Certifications() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="certifications"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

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
            Certifications &{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Badges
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

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificationsList.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-panel p-6 rounded-3xl border-white/5 hover:border-primary/20 transition-all duration-300 shadow-md group relative flex flex-col justify-between"
            >
              <div>
                {/* Header Badge Row */}
                <div className="flex justify-between items-center mb-4">
                  <div className="p-3 w-fit bg-primary/10 text-primary group-hover:text-secondary rounded-2xl transition-colors duration-300">
                    <Award size={20} />
                  </div>
                  <span className="text-[10px] font-black text-secondary tracking-wider bg-secondary/10 px-2 py-0.5 rounded uppercase">
                    {cert.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm font-black text-white group-hover:text-secondary mb-2 transition-colors duration-300 leading-snug">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <p className="text-xs font-bold text-text-muted mb-4">
                  {cert.issuer}
                </p>
              </div>

              {/* Footer Credentials Info */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4">
                {cert.credentialId ? (
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono text-text-muted bg-black/45 px-2 py-0.5 rounded border border-white/5 uppercase">
                    <ShieldCheck size={10} className="text-green-400" />
                    ID: {cert.credentialId.split("-").pop()}
                  </span>
                ) : (
                  <div />
                )}

                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary transition-colors"
                  >
                    Verify
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
