"use client";

import { AnimatedSection } from "./AnimatedSection";

type SectionHeadingProps = {
  index: string;
  title: string;
  lede?: string;
};

export const SectionHeading = ({ index, title, lede }: SectionHeadingProps) => {
  return (
    <AnimatedSection>
      <div className="mb-12 max-w-3xl md:mb-16">
        <p className="mb-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent">
          {index}
        </p>
        <h2 className="font-display text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.05] tracking-[-0.03em] text-balance text-fg">
          {title}
        </h2>
        {lede ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {lede}
          </p>
        ) : null}
      </div>
    </AnimatedSection>
  );
};
