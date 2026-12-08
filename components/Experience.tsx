"use client";

import { workExperience } from "@/data/config";
import { SectionHeading } from "./SectionHeading";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { trackSectionView } from "@/utils/analytics";
import { useEffect } from "react";

const Experience = () => {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      trackSectionView("experience");
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="experience"
      className="border-t border-line px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          title="Work Experience"
          lede="Egypt and KSA, from an Ionic internship to Flutter products still in use."
        />

        <div className="relative">
          <motion.div
            className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-line"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <div>
            {workExperience.map((experience, index) => (
              <TimelineItem key={experience.id} experience={experience} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface TimelineItemProps {
  experience: (typeof workExperience)[0];
  index: number;
}

const TimelineItem = ({ experience, index }: TimelineItemProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });
  const isCurrent = experience.endDate === "Present";

  return (
    <motion.article
      ref={ref}
      className="relative pb-12 pl-10 last:pb-0"
      initial={{ y: 16 }}
      animate={inView ? { y: 0 } : { y: 16 }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
    >
      <span
        className="absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-accent bg-bg"
        aria-hidden="true"
      />

      <div className="grid gap-3 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12">
        <div className="text-sm leading-relaxed text-muted">
          <p>{experience.startDate}</p>
          <p className={isCurrent ? "text-accent" : undefined}>{experience.endDate}</p>
          <p className="mt-2">{experience.type}</p>
          <p>{experience.location}</p>
        </div>

        <div>
          <h3 className="font-display text-2xl tracking-[-0.02em] text-fg md:text-[1.7rem]">
            {experience.company}
          </h3>
          <p className="mt-1 text-sm text-accent">{experience.title}</p>
          <p className="mt-4 max-w-2xl leading-relaxed text-fg/90">{experience.description}</p>

          {experience.achievements.length > 0 && (
            <div className="mt-4">
              <h4 className="text-sm font-medium text-fg">What I shipped</h4>
              <ul className="mt-2 space-y-2">
                {experience.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-4 flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line bg-accent-soft px-2.5 py-1 text-xs text-fg"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
};

export default Experience;
