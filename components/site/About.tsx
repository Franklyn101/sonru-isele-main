"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";

import { useContent } from "./ContentProvider";

export function About() {
  const { t, img } = useContent();
  const large = img("about.collage.1");
  const tall = img("about.collage.2");
  const wide = img("about.collage.3");

  return (
    <section id="about" className="relative bg-background py-24 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20 lg:items-center">
        {/* Image collage */}
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-6 grid-rows-6 gap-3 sm:gap-4 aspect-square max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="col-span-4 row-span-4 overflow-hidden rounded-3xl shadow-elegant"
            >
              <img
                src={large.src}
                alt={large.alt}
                width={900}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="col-span-2 row-span-3 col-start-5 overflow-hidden rounded-3xl shadow-soft"
            >
              <img
                src={tall.src}
                alt={tall.alt}
                width={900}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="col-span-3 row-span-2 col-start-4 row-start-5 overflow-hidden rounded-3xl shadow-soft"
            >
              <img
                src={wide.src}
                alt={wide.alt}
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105"
              />
            </motion.div>
            <div className="col-span-3 row-span-2 col-start-1 row-start-5 rounded-3xl bg-[var(--gradient-gold)] p-5 sm:p-6 text-gold-foreground shadow-[var(--shadow-gold)] flex flex-col justify-center">
              <div className="font-display text-3xl sm:text-4xl font-semibold">{t("about.years")}</div>
              <div className="text-xs sm:text-sm font-medium opacity-85">{t("about.yearsLabel")}</div>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary/80">
              <span className="h-px w-8 bg-gold" /> Who We Are
            </span>
          </Reveal>

          <Reveal delay={0.5}>
            <h2 className="mt-5 text-balance text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-foreground">
              {t("about.story.title")}{" "}
              <span className="text-gradient-gold italic">{t("about.story.highlight")}</span>{" "}
              {t("about.story.titleEnd")}
            </h2>
          </Reveal>

          <Reveal delay={1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {t("about.story.body")}
            </p>
          </Reveal>

          <Reveal delay={1.5}>
            <figure className="mt-8 rounded-2xl border border-border bg-secondary/60 p-6 sm:p-7">
              <Quote className="h-7 w-7 text-gold" aria-hidden />
              <blockquote className="mt-3 text-base sm:text-lg font-display italic text-foreground/90">
                {t("about.quote.body")}
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {t("about.quote.author")}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}