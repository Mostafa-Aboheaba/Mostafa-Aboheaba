"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const AnimatedCard = ({
  children,
  delay = 0,
  className = "",
}: AnimatedCardProps) => {
  const reducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.12,
  });

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { y: 18 }}
      animate={inView || reducedMotion ? { y: 0 } : { y: 18 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
