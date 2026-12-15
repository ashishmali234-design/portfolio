
"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Brain,
  Layers,
  TrendingUp,
  Video,
  Grid,
} from "lucide-react";
import Typewriter from "./Typewriter";

export default function WhatIDo() {
  const capabilities = [
    {
      title: "AI-Driven Product Design",
      description: "Leveraging AI, automation, and emerging technologies to accelerate design workflows and create intelligent, user-centric digital experiences.",
      icon: <Bot className="w-5 h-5 text-white" />,
      iconBg: "bg-white/5 border-white/10 text-white",
      hoverStyle: "hover:border-[#FFE082]/25 hover:shadow-[0_0_28px_rgba(255,224,130,0.08)]",
      glowColor: "from-[#FFE082]/[0.03] to-transparent"
    },
    {
      title: "Design Thinking & UX Strategy",
      description: "Understanding user needs, defining problems, ideating, prototyping, and validating solutions aligned with user needs and business goals.",
      icon: <Brain className="w-5 h-5 text-white" />,
      iconBg: "bg-white/5 border-white/10 text-white",
      hoverStyle: "hover:border-[#FFE082]/25 hover:shadow-[0_0_28px_rgba(255,224,130,0.08)]",
      glowColor: "from-[#FFE082]/[0.03] to-transparent"
    },
    {
      title: "Product & UX Design",
      description: "Creating intuitive user flows, wireframes, interactive prototypes, and scalable digital experiences for web and mobile products.",
      icon: <Layers className="w-5 h-5 text-white" />,
      iconBg: "bg-white/5 border-white/10 text-white",
      hoverStyle: "hover:border-[#FFE082]/25 hover:shadow-[0_0_28px_rgba(255,224,130,0.08)]",
      glowColor: "from-[#FFE082]/[0.03] to-transparent"
    },
    {
      title: "Financial Product Experiences",
      description: "Designing digital journeys for Gold Loan, Personal Loan, INSTA EMI, EDC, merchant ecosystems, and enterprise platforms.",
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      iconBg: "bg-white/5 border-white/10 text-white",
      hoverStyle: "hover:border-[#FFE082]/25 hover:shadow-[0_0_28px_rgba(255,224,130,0.08)]",
      glowColor: "from-[#FFE082]/[0.03] to-transparent"
    },
    {
      title: "Design Systems & Consistency",
      description: "Building scalable design systems and reusable components to maintain consistency across products and platforms.",
      icon: <Grid className="w-5 h-5 text-white" />,
      iconBg: "bg-white/5 border-white/10 text-white",
      hoverStyle: "hover:border-[#FFE082]/25 hover:shadow-[0_0_28px_rgba(255,224,130,0.08)]",
      glowColor: "from-[#FFE082]/[0.03] to-transparent"
    },
    {
      title: "Creative & Motion Design",
      description: "Creating motion graphics, micro-interactions, training videos, banners, GIFs, and digital creatives to enhance engagement and product understanding.",
      icon: <Video className="w-5 h-5 text-white" />,
      iconBg: "bg-white/5 border-white/10 text-white",
      hoverStyle: "hover:border-[#FFE082]/25 hover:shadow-[0_0_28px_rgba(255,224,130,0.08)]",
      glowColor: "from-[#FFE082]/[0.03] to-transparent"
    }
  ];

  return (
    <section
      id="what-i-do"
      className="relative z-20 py-24 px-6 md:px-12 bg-[#121212] overflow-hidden border-b border-white/5"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Title Block */}
        <div className="mb-16 text-left">
          <motion.h2
            data-portfolio-reveal="true"
            initial={{
              opacity: 0,
              y: 20,
              filter: "blur(4px)"
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)"
            }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase min-h-[1.2em]"
          >
            <Typewriter
              segments={[
                {
                  text: "What I ",
                  className: "font-light text-white"
                },
                {
                  text: "Do",
                  className: "font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 inline-block"
                }
              ]}
              delay={100}
            />
          </motion.h2>
        </div>

        {/* 3-Column Capability Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.title}
              data-portfolio-reveal="true"
              initial={{
                opacity: 0,
                y: 30,
                filter: "blur(4px)"
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)"
              }}
              viewport={{
                once: false,
                amount: 0.12
              }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08
              }}
              className={`group glass-card p-8 rounded-3xl min-h-[280px] relative overflow-hidden flex flex-col items-start transition-all duration-300 ${cap.hoverStyle}`}
            >
              {/* Subtle background card gradient glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cap.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              <div className="relative z-10 w-full">
                {/* Icon + Title Header */}
                <div className="flex items-center gap-4 mb-4">

                  {/* Icon Badge */}
                  <div
                    className={`inline-flex items-center justify-center p-2.5 rounded-xl border bg-black/40 shadow-inner shrink-0 transition-transform duration-300 group-hover:scale-110 ${cap.iconBg}`}
                  >
                    {cap.icon}
                  </div>

                  {/* Capability Title */}
                  <h3 className="text-base md:text-lg font-bold tracking-tight text-white group-hover:text-white transition-colors duration-200 uppercase leading-snug">
                    {cap.title}
                  </h3>
                </div>

                {/* Description Subtext */}
                <p className="text-xs md:text-sm text-white/50 font-light leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                  {cap.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
