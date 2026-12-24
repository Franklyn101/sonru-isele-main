"use client";

import Link from "next/link";
import { Impact } from "../../components/site/Impact";
import { PageHeader } from "../../components/site/pageHeader";
import { useContent, useHeader } from "@/components/site/ContentProvider";
import { Reveal, Stagger, itemVariants } from "@/components/site/Reveal";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Our Impact — Sonru Isele Charity Foundation",
  description:
    "Healthcare, education, enterprise and infrastructure outcomes — measured by the lives changed across Nigeria.",
  alternates: {
    canonical: "/impact",
  },
  openGraph: {
    title: "Our Impact — Sonru Isele Charity Foundation",
    description: "Healthcare, education, enterprise and infrastructure outcomes across Nigeria.",
    url: "/impact",
  },
};

export default function ImpactPageClient() {
  const { t } = useContent();
  const stories = ([1, 2, 3] as const).map((n) => ({
    tag: t(`impact.stories.${n}.tag`),
    title: t(`impact.stories.${n}.title`),
    body: t(`impact.stories.${n}.body`),
  }));

  return (
    <>
      <PageHeader
        crumb="Impact"
        {...useHeader("impact")}
      />

      <Impact />

      <section className="bg-secondary/60 py-24 md:py-32">
        <div className="container-page">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary/80">
              <span className="h-px w-8 bg-gold" /> Stories from the field
            </span>
          </Reveal>
          <Reveal delay={0.4}>
            <h2 className="mt-5 max-w-3xl text-balance text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
              {t("impact.stories.title")}
            </h2>
          </Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((s, i) => (
              <motion.article key={i} variants={itemVariants} className="rounded-3xl border border-border bg-card p-7 hover-lift">
                <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-primary">{s.tag}</span>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-primary py-24 text-primary-foreground">
        <div className="container-page text-center">
          <h2 className="mx-auto max-w-3xl text-4xl sm:text-5xl font-semibold">
            {t("impact.cta.title")}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {/* <Link href="/donate" className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-gold)] px-6 py-3 text-sm font-semibold text-gold-foreground shadow-[var(--shadow-gold)] hover:scale-[1.03] transition">
              <Heart className="h-4 w-4" /> Donate now
            </Link> */}
            <Link href="/get-involved" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-semibold hover:bg-primary-foreground/10 transition">
              Volunteer with us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}