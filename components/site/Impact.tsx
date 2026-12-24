"use client";

import { motion } from "framer-motion";
import { Stagger, Reveal, itemVariants } from "./Reveal";
import { StatValue, useContent } from "./ContentProvider";

export function Impact() {
  const { t, img } = useContent();
  const pillars = ([1, 2, 3, 4] as const).map((n) => ({
    title: t(`impact.pillars.${n}.title`),
    body: t(`impact.pillars.${n}.body`),
    metric: t(`impact.pillars.${n}.metric`),
    metricLabel: t(`impact.pillars.${n}.metricLabel`),
    img: img(`impact.pillars.${n}.image`),
  }));

  return (
    <section id="impact" className="relative bg-background py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary/80">
                <span className="h-px w-8 bg-gold" /> Our Impact
              </span>
            </Reveal>
            <Reveal delay={0.5}>
              <h2 className="mt-5 text-balance text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-foreground">
                {t("impact.pillars.title")}{" "}
                <span className="text-gradient-gold italic">{t("impact.pillars.highlight")}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <p className="max-w-md text-muted-foreground">
              {t("impact.pillars.body")}
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <motion.article
              key={i}
              variants={itemVariants}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft hover-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img.src}
                  alt={p.img.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>

                <div className="mt-5">
                  <div className="font-display text-3xl font-semibold text-primary">
                    <StatValue value={p.metric} />
                  </div>
                  <div className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    {p.metricLabel}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </Stagger>
      </div>
    </section>
  );
}