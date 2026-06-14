"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Github, Linkedin } from "@/components/BrandIcons";
import { personalInfo } from "@/data/portfolio";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus("success");
        reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-background-dark relative scroll-mt-navbar"
    >
      {/* Background shape */}
      <div className="absolute top-[20%] right-[5%] w-[350px] h-[350px] bg-primary/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[250px] h-[250px] bg-secondary/5 rounded-full blur-[80px] pointer-events-none" />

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
            Get In{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Touch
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
          
          {/* Left Side: Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-4">
              Let's talk about your next big project
            </h3>
            <p className="text-text-muted text-xs leading-relaxed font-medium mb-8">
              Feel free to reach out if you're looking for a developer, have a question, or just want to connect. I'll get back to you as soon as possible.
            </p>

            {/* Email Card */}
            <div className="glass-panel p-5 rounded-2xl border-white/5 flex items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-0.5">Email</span>
                <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-white hover:text-primary transition-colors">
                  {personalInfo.email}
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-panel p-5 rounded-2xl border-white/5 flex items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <Phone size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-0.5">Phone</span>
                <span className="text-sm font-semibold text-white">
                  {personalInfo.phone}
                </span>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-panel p-5 rounded-2xl border-white/5 flex items-center gap-4 hover:border-primary/20 transition-all duration-300">
              <div className="p-3 bg-primary/10 text-primary rounded-xl">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-0.5">Location</span>
                <span className="text-sm font-semibold text-white">
                  {personalInfo.location}
                </span>
              </div>
            </div>

            {/* Social Links Panel */}
            <div className="pt-6">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block mb-3">Connect Socially</span>
              <div className="flex items-center gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-white/5 hover:border-primary/50 text-text-muted hover:text-white rounded-full bg-white/5 hover:bg-primary/10 transition-all duration-300"
                  aria-label="GitHub Link"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 border border-white/5 hover:border-primary/50 text-text-muted hover:text-white rounded-full bg-white/5 hover:bg-primary/10 transition-all duration-300"
                  aria-label="LinkedIn Link"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 w-full"
          >
            <div className="glass-panel p-8 rounded-3xl border-white/5 shadow-lg">
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Status banner triggers */}
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl flex items-center gap-3 text-xs font-semibold"
                    >
                      <CheckCircle2 size={16} />
                      Your message has been sent successfully. I'll get back to you soon!
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center gap-3 text-xs font-semibold"
                    >
                      <AlertCircle size={16} />
                      Something went wrong. Please check your details and try again.
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="shaheer"
                      {...register("name", { required: "Name is required" })}
                      className="w-full bg-black/30 border border-white/10 focus:border-primary/50 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all duration-300"
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-400 font-bold">{errors.name.message}</span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="shaheer@example.com"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                      className="w-full bg-black/30 border border-white/10 focus:border-primary/50 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all duration-300"
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-400 font-bold">{errors.email.message}</span>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    placeholder="Project Inquiry"
                    {...register("subject", { required: "Subject is required" })}
                    className="w-full bg-black/30 border border-white/10 focus:border-primary/50 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all duration-300"
                  />
                  {errors.subject && (
                    <span className="text-[10px] text-red-400 font-bold">{errors.subject.message}</span>
                  )}
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    {...register("message", {
                      required: "Message is required",
                      minLength: { value: 10, message: "Message must be at least 10 characters" },
                    })}
                    className="w-full bg-black/30 border border-white/10 focus:border-primary/50 text-white rounded-xl px-4 py-3 text-xs outline-none transition-all duration-300 resize-none"
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-400 font-bold">{errors.message.message}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-primary to-secondary hover:shadow-lg hover:shadow-primary/20 text-white rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none transform hover:-translate-y-0.5"
                >
                  {status === "loading" ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={14} />
                      Send Message
                    </>
                  )}
                </button>

              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
