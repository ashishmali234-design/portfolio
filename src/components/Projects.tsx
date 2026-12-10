
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Typewriter from "./Typewriter";

const MEDAPP_LINK =
  "https://www.behance.net/gallery/220550175/MedApp-Doctor-Appointment-Booking-App-UX-Case-Study";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77a5.07 5.07 0 0 0-1.5-3.87S17.31.55 14 2.48a13.38 13.38 0 0 0-7 0C3.69.55 2.5.9 2.5.9A5.07 5.07 0 0 0 1 4.77a5.44 5.44 0 0 0-1.5 3.76c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  github: string;
  isComingSoon?: boolean;
}

const projects: Project[] = [
  {
    title: "Prime Video Redesign",
    description:
      "A Lean UX strategic overhaul of Amazon Prime Video's landing portal, optimizing content discovery and IA paths through high-fidelity interactive design.",
    image: "/images/primevideo_cover_final.jpg",
    tags: ["Lean UX", "Interaction Design", "Interactive Prototype"],
    link: "#",
    github: "#",
  },
  {
    title: "MedApp - Doctor's Appointment Booking App",
    description:
      "A healthcare UX concept that simplifies doctor appointment booking, family health management, and reminders through research and iterative design.",
    image: "/images/medapp_cover.png",
    tags: ["UX Research", "Mobile Design", "Healthcare"],
    link: MEDAPP_LINK,
    github: "#",
  },
  {
    title: "boAt Landing Page",
    description:
      "A dark-mode, high-fidelity landing page interface highlighting the energetic audio performance and lifestyle brand language of boAt acoustics.",
    image: "/images/boat_cover.png",
    tags: ["Visual Design", "Landing Page", "Web UI"],
    link: "#",
    github: "#",
    isComingSoon: true,
  },
];

interface ProjectsProps {
  onOpenPrimeVideo?: () => void;
}

export default function Projects({
  onOpenPrimeVideo,
}: ProjectsProps) {
  return (
    <section
      id="projects"
      className="relative z-20 py-24 px-6 md:px-12 bg-[#121212] overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-left">
          <motion.span
            data-portfolio-reveal="true"
            initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold tracking-[0.3em] text-amber-400 uppercase block mb-3"
          >
            CURATED WORKS
          </motion.span>

          <motion.h2
            data-portfolio-reveal="true"
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-black tracking-tight text-white uppercase min-h-[1.2em]"
          >
            <Typewriter
              segments={[
                {
                  text: "Selected ",
                  className: "font-light text-white",
                },
                {
                  text: "Projects",
                  className:
                    "font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400 inline-block",
                },
              ]}
              delay={100}
            />
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const isPrimeVideo =
              project.title === "Prime Video Redesign";

            const isMedApp =
              project.link === MEDAPP_LINK;

            return (
              <motion.div
                key={project.title}
                data-portfolio-reveal="true"
                initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: false, amount: 0.12, margin: "-20px" }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                onClick={() => {
                  if (isPrimeVideo) {
                    onOpenPrimeVideo?.();
                  } else if (isMedApp) {
                    window.open(
                      MEDAPP_LINK,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
                className={`glass-card flex flex-col h-full rounded-2xl overflow-hidden pointer-events-auto group ${
                  isPrimeVideo || isMedApp
                    ? "cursor-pointer"
                    : ""
                }`}
              >
                {/* Project Cover */}
                <div className="relative aspect-square w-full overflow-hidden bg-black/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading={index === 0 ? "eager" : "lazy"}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60" />

                  {/* Coming Soon Badge */}
                  {project.isComingSoon && (
                    <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 rounded-full bg-black/60 border border-amber-500/30 text-amber-400 text-[9px] uppercase tracking-widest font-black backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                      Coming Soon
                    </div>
                  )}

                  {/* Prime Video Hover */}
                  {isPrimeVideo && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-3">
                      <div className="px-5 py-2.5 rounded-full bg-amber-500 text-black font-extrabold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(245,158,11,0.4)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        Explore Redesign
                      </div>
                    </div>
                  )}

                  {/* MedApp Hover */}
                  {isMedApp && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center items-center pointer-events-none">
                      <span className="px-5 py-2.5 rounded-full bg-amber-500 text-black font-extrabold text-xs tracking-widest uppercase">
                        Explore Case Study
                      </span>
                    </div>
                  )}

                  {/* Coming Soon Hover */}
                  {project.isComingSoon && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-3">
                      <div className="px-5 py-2.5 rounded-full bg-amber-500 text-black font-extrabold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(245,158,11,0.4)] transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        Coming Soon
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <h3
                      className={`text-2xl font-bold tracking-tight text-white transition-colors duration-300 ${
                        isPrimeVideo || project.isComingSoon
                          ? "group-hover:text-amber-400"
                          : "group-hover:text-amber-500"
                      }`}
                    >
                      {project.title}
                    </h3>

                    <div className="flex gap-2 shrink-0">
                      {isPrimeVideo ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenPrimeVideo?.();
                          }}
                          className="p-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 hover:text-amber-300 transition-colors border border-amber-500/20 cursor-pointer"
                          aria-label="Open Prime Video case study"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      ) : isMedApp ? (
                        <a
                          href={MEDAPP_LINK}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                          aria-label="Open MedApp case study on Behance in a new tab"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : project.isComingSoon ? (
                        <span className="text-[9px] tracking-widest uppercase font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full">
                          Soon
                        </span>
                      ) : (
                        <>
                          <a
                            href={project.github}
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-full bg-white/5 hover:bg-amber-500/20 text-white/70 hover:text-white transition-colors border border-white/5"
                            aria-label={`${project.title} Github`}
                          >
                            <Github className="w-4 h-4" />
                          </a>

                          <a
                            href={project.link}
                            onClick={(e) => e.stopPropagation()}
                            className="p-1.5 rounded-full bg-white/5 hover:bg-amber-500/20 text-white/70 hover:text-white transition-colors border border-white/5"
                            aria-label={`${project.title} live demo`}
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-white/60 font-light leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>

                  {/* Project Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-md border text-white bg-white/5 border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
