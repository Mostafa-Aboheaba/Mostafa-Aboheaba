"use client";

import { personalInfo } from "@/data/config";
import { MapPin, Calendar } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { trackSectionView } from "@/utils/analytics";
import { useEffect } from "react";

export const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.25,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      trackSectionView("about");
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="about"
      className="border-t border-line px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" title="About Me" />
        <motion.div
          initial={{ y: 16 }}
          animate={inView ? { y: 0 } : { y: 16 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="text-lg leading-relaxed text-fg md:text-xl md:leading-relaxed">
            {personalInfo.about}
          </p>
          <div className="mt-8 flex flex-col gap-4 text-muted sm:flex-row sm:gap-8">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </p>
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Since {personalInfo.since}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
