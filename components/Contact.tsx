"use client";

import { personalInfo } from "@/data/config";
import { Mail, Github, Linkedin, MessageCircle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { trackSocialClick, trackEmailClick, trackSectionView } from "@/utils/analytics";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

const socialLinks = [
  {
    name: "Email",
    detail: personalInfo.email,
    icon: Mail,
    url: `mailto:${personalInfo.email}`,
    label: "Send an email",
  },
  {
    name: "LinkedIn",
    detail: personalInfo.linkedin,
    icon: Linkedin,
    url: `https://linkedin.com/in/${personalInfo.linkedin}`,
    label: "Visit LinkedIn profile",
  },
  {
    name: "WhatsApp",
    detail: personalInfo.whatsapp,
    icon: MessageCircle,
    url: `https://wa.me/${personalInfo.whatsapp.replace(/[^0-9]/g, "")}`,
    label: "Chat on WhatsApp",
  },
  {
    name: "GitHub",
    detail: personalInfo.github,
    icon: Github,
    url: `https://github.com/${personalInfo.github}`,
    label: "Visit GitHub profile",
  },
];

export const Contact = () => {
  const { ref, inView } = useInView({
    threshold: 0.25,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      trackSectionView("contact");
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="contact"
      className="border-t border-line px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          title="Get in touch"
          lede="I take Flutter work through flavors, tests, and store release. Email, LinkedIn, or WhatsApp — I usually reply within 24 hours."
        />

        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            const handleClick = () => {
              if (social.name === "Email") {
                trackEmailClick();
                return;
              }
              trackSocialClick(social.name.toLowerCase().replace(/\s+/g, "_"), social.url);
            };

            return (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleClick}
                  className="group flex items-center gap-4 py-5"
                  aria-label={social.label}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-colors duration-300 group-hover:border-accent">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{social.name}</span>
                    <span className="block truncate text-base text-fg transition-colors duration-300 group-hover:text-accent sm:text-lg">
                      {social.detail}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
