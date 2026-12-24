"use client";

import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

import { useContent } from "./ContentProvider";

export function Gallery() {
  const { t, gallery: items } = useContent();
  return (
    <section id="gallery" className="relative bg-background py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary/80">
                <span className="h-px w-8 bg-gold" /> Gallery
              </span>
            </Reveal>
            <Reveal delay={0.5}>
              <h2 className="mt-5 max-w-2xl text-balance text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-foreground">
                {t("gallery.section.title")}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <p className="max-w-md text-muted-foreground">
              {t("gallery.section.body")}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl shadow-soft ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute bottom-3 left-4 right-4 translate-y-2 text-xs text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {it.alt}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}