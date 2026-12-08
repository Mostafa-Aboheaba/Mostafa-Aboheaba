"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { personalInfo } from "@/data/config";
import { ArrowDown, Download, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { getAssetPath } from "@/utils/paths";
import { trackSocialClick, trackCVDownload, trackNavigation } from "@/utils/analytics";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const HeroScene = dynamic(
  () => import("./HeroScene").then((mod) => mod.HeroScene),
  { ssr: false }
);

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: `https://github.com/${personalInfo.github}`,
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: `https://linkedin.com/in/${personalInfo.linkedin}`,
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    url: `https://wa.me/${personalInfo.whatsapp.replace(/[^0-9]/g, "")}`,
  },
  {
    name: "Email",
    icon: Mail,
    url: `mailto:${personalInfo.email}`,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = () => {
  const [imageError, setImageError] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const [givenName, ...restName] = personalInfo.name.split(" ");
  const familyName = restName.join(" ");

  const handleScrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  const getInitials = () =>
    personalInfo.name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase();

  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:gap-8">
        <div>
          <motion.p
            className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-accent"
            initial={reducedMotion ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            {personalInfo.location}
          </motion.p>

          <h1 className="font-display text-[clamp(3.4rem,9vw,7.4rem)] leading-[0.88] tracking-[-0.045em] text-fg">
            <motion.span
              className="block"
              initial={reducedMotion ? false : { y: 22 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, ease }}
            >
              {givenName}
            </motion.span>
            <motion.span
              className="block italic text-fg/90"
              initial={reducedMotion ? false : { y: 22 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease }}
            >
              {familyName}
            </motion.span>
          </h1>

          <motion.p
            className="mt-6 text-lg text-fg sm:text-xl"
            initial={reducedMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            initial={reducedMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            className="mt-8 flex gap-3"
            initial={reducedMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease }}
          >
            {socialLinks.map((social) => {
              const Icon = social.icon;
              const handleSocialClick = () => {
                trackSocialClick(social.name.toLowerCase().replace(/\s+/g, "_"), social.url);
              };
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSocialClick}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
                  aria-label={social.name}
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </motion.div>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={reducedMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
          >
            <a
              href={getAssetPath(personalInfo.cv)}
              download="Mostafa_Aboheaba_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackCVDownload}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-transform duration-300 hover:-translate-y-0.5"
              aria-label="Download CV"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#projects"
              onClick={() => trackNavigation("projects")}
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm font-semibold text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label="View Projects"
            >
              View Projects
            </a>
          </motion.div>

          <motion.dl
            className="mt-10 grid max-w-sm grid-cols-2 gap-6 border-t border-line pt-6"
            initial={reducedMotion ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease }}
          >
            <div>
              <dd className="font-display text-4xl tracking-[-0.03em] text-fg">
                {personalInfo.stats.experience}
              </dd>
              <dt className="mt-1 text-sm text-muted">Years</dt>
            </div>
            <div>
              <dd className="font-display text-4xl tracking-[-0.03em] text-fg">
                {personalInfo.stats.projects}
              </dd>
              <dt className="mt-1 text-sm text-muted">Products</dt>
            </div>
          </motion.dl>
        </div>

          <motion.div
            className="relative mx-auto mt-4 h-[360px] w-full max-w-md lg:mt-0 lg:h-[540px]"
          initial={reducedMotion ? false : { y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--accent-soft),transparent_62%)]" />
            <HeroScene reducedMotion={reducedMotion} />
          </div>
          <div className="absolute inset-0 flex items-start justify-center pt-2 lg:items-center lg:pt-0">
            <div className="relative aspect-square w-[min(78%,300px)] overflow-hidden rounded-[1.7rem] bg-[#14110e] shadow-plate ring-1 ring-white/10">
              {imageError ? (
                <div className="flex h-full w-full items-center justify-center font-display text-5xl text-[#f3eee6]">
                  {getInitials()}
                </div>
              ) : (
                <img
                  src={getAssetPath(personalInfo.photo)}
                  alt={`Portrait of ${personalInfo.name}`}
                  className="h-full w-full object-contain object-bottom"
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl justify-start lg:mt-6">
        <button
          type="button"
          onClick={handleScrollToAbout}
          className="inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-fg"
          aria-label="Scroll to about section"
        >
          <ArrowDown className="h-4 w-4" />
          About
        </button>
      </div>
    </section>
  );
};
