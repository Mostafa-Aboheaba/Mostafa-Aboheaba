"use client";

import { Pause, Play } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { getAssetPath } from "@/utils/paths";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const FRAME_MS = 3200;

type ProjectReelProps = {
  name: string;
  frames: string[];
};

export const ProjectReel = ({ name, frames }: ProjectReelProps) => {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.4 });
  const several = frames.length > 1;
  const moving = !reduced && !paused && inView;

  useEffect(() => {
    if (!moving || !several) {
      return;
    }
    const timeoutId = window.setTimeout(() => {
      setIndex((current) => (current + 1) % frames.length);
    }, FRAME_MS);
    return () => window.clearTimeout(timeoutId);
  }, [moving, several, index, frames.length]);

  const handleSelect = (nextIndex: number) => {
    setIndex(nextIndex);
  };

  const handleTogglePlayback = () => {
    setPaused((current) => !current);
  };

  return (
    <div
      ref={ref}
      className="absolute inset-0"
      role="region"
      aria-roledescription="carousel"
      aria-label={`${name} preview`}
    >
      {frames.map((src, frameIndex) => {
        const active = frameIndex === index;
        return (
          <motion.div
            key={src}
            className="absolute inset-0"
            initial={false}
            animate={
              several
                ? { opacity: active ? 1 : 0, scale: active && moving ? 1.04 : 1 }
                : { scale: moving ? [1, 1.06, 1] : 1 }
            }
            transition={
              several
                ? { duration: reduced ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }
                : { duration: 9, repeat: moving ? Infinity : 0, ease: "easeInOut" }
            }
            aria-hidden={!active}
          >
            <Image
              src={getAssetPath(src)}
              alt={active ? `${name} preview, frame ${frameIndex + 1} of ${frames.length}` : ""}
              fill
              className="object-contain p-4"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        );
      })}

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10">
        {several ? (
          <div className="flex items-center gap-1.5" role="tablist" aria-label={`${name} frames`}>
            {frames.map((src, frameIndex) => (
              <button
                key={src}
                type="button"
                role="tab"
                aria-selected={frameIndex === index}
                aria-label={`Show ${name} frame ${frameIndex + 1}`}
                onClick={() => handleSelect(frameIndex)}
                className={`h-1.5 rounded-full ${
                  frameIndex === index ? "w-6 bg-[#e4b07a]" : "w-1.5 bg-white/75"
                }`}
              />
            ))}
          </div>
        ) : (
          <span className="text-xs text-white/80">Preview</span>
        )}
        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-pressed={paused || reduced}
          aria-label={paused || reduced ? `Play ${name} preview` : `Pause ${name} preview`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white"
        >
          {paused || reduced ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
