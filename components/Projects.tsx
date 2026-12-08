"use client";

import { projects } from "@/data/config";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { AnimatedCard } from "./AnimatedCard";
import { ProjectReel } from "./ProjectReel";
import { motion } from "framer-motion";
import Image from "next/image";
import { getAssetPath } from "@/utils/paths";
import { trackProjectClick, trackSectionView } from "@/utils/analytics";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

export const Projects = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      trackSectionView("projects");
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="projects"
      className="border-t border-line px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          title="Featured Projects"
          lede="Klu for customers and salons, then schools, property, sandwiches, and bookings."
        />

        <div className="flex flex-col gap-8">
          {projects.map((project, index) => {
            const imageFirst = index % 2 === 0;
            const links =
              project.links?.filter((link) => link.href && link.href !== "#") ??
              (project.liveUrl && project.liveUrl !== "#"
                ? [{ label: project.linkLabel, href: project.liveUrl }]
                : []);
            const frames = project.screenshots?.filter(Boolean) ?? [];
            return (
              <AnimatedCard key={project.id} delay={index * 0.06}>
                <article className="grid overflow-hidden rounded-[1.4rem] border border-line bg-elevated md:grid-cols-2">
                  <motion.div
                    className={`relative bg-bg ${
                      frames.length > 0 ? "min-h-[460px] md:min-h-[540px]" : "min-h-[240px] md:min-h-[320px]"
                    } ${imageFirst ? "md:order-1" : "md:order-2"}`}
                    whileHover={{ scale: 1.015 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {frames.length > 0 ? (
                      <ProjectReel name={project.name} frames={frames} />
                    ) : project.image ? (
                      <Image
                        src={getAssetPath(project.image)}
                        alt={project.imageAlt}
                        fill
                        className="object-contain p-6"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,var(--accent-soft),transparent_70%)]">
                        <p className="font-display text-6xl italic tracking-[-0.04em] text-fg">{project.name}</p>
                      </div>
                    )}
                  </motion.div>
                  <div className={`flex flex-col p-6 sm:p-8 ${imageFirst ? "md:order-2" : "md:order-1"}`}>
                    <h3 className="font-display text-3xl tracking-[-0.03em] text-fg">
                      {project.name}
                    </h3>
                    <p className="mt-4 flex-grow leading-relaxed text-muted">{project.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-line px-2.5 py-1 text-xs text-fg"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {links.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">
                        {links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackProjectClick(project.name, link.href)}
                            className="inline-flex items-center gap-2 text-sm font-medium text-fg"
                            aria-label={`${link.label} for ${project.name}`}
                          >
                            <span className="border-b border-accent pb-0.5">{link.label}</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
