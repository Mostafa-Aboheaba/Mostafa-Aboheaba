"use client";

import { blogPosts } from "@/data/config";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { AnimatedCard } from "./AnimatedCard";
import { useInView } from "react-intersection-observer";
import { trackSectionView } from "@/utils/analytics";
import { useEffect } from "react";

const hasArabic = (value: string) => /[\u0600-\u06FF]/.test(value);

export const TechBlog = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      trackSectionView("blog");
    }
  }, [inView]);

  return (
    <section
      ref={ref}
      id="blog"
      className="border-t border-line px-5 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          title="Tech Blog"
          lede="Egyptian Arabic notes on flavors and on keeping a feature from turning into chaos."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {blogPosts.map((post, index) => (
            <AnimatedCard key={post.id} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-[1.4rem] border border-line bg-elevated p-6 sm:p-8">
                <p
                  className={`text-[0.72rem] font-medium uppercase tracking-[0.16em] text-accent ${
                    hasArabic(post.category) ? "font-arabic normal-case tracking-normal" : ""
                  }`}
                  lang={hasArabic(post.category) ? "ar" : "en"}
                  dir={hasArabic(post.category) ? "rtl" : "ltr"}
                >
                  {post.category}
                </p>
                <h3
                  className="mt-4 font-arabic text-2xl font-semibold leading-snug text-fg"
                  lang="ar"
                  dir="rtl"
                >
                  {post.title}
                </h3>
                <p className="mt-4 flex-grow font-arabic text-base leading-relaxed text-muted" lang="ar" dir="rtl">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4 text-sm text-muted">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-fg"
                  aria-label={`Read more: ${post.title}`}
                >
                  <span className="border-b border-accent pb-0.5">Read More</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
};
