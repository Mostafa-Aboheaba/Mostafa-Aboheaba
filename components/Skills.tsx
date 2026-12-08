"use client";

import { releaseTools, skills } from "@/data/config";
import { SectionHeading } from "./SectionHeading";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { trackSectionView } from "@/utils/analytics";
import { useEffect } from "react";

export const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      trackSectionView("skills");
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="skills"
      className="border-t border-line px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          title="Skills & Technologies"
          lede="Flutter first, then the release tools and the web stack I started with."
        />

        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {skills.map((skill, index) => (
            <li
              key={skill.name}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[12rem_1fr_2.5rem]"
            >
              <span className="text-sm font-medium text-fg sm:text-base">{skill.name}</span>
              <span className="text-right text-sm tabular-nums text-muted sm:col-start-3">{skill.level}</span>
              <span
                className="relative col-span-2 h-px bg-line sm:col-span-1 sm:col-start-2 sm:row-start-1"
                role="meter"
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={skill.name}
              >
                <motion.span
                  className="absolute inset-y-[-1px] left-0 origin-left bg-accent"
                  style={{ width: `${skill.level}%` }}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.8, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10 max-w-3xl">
          <p className="text-sm text-muted">Also in the work</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {releaseTools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-line px-3 py-1.5 text-sm text-fg"
              >
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
