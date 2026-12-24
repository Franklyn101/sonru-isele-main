"use client";

import { JoinMission } from "../../components/site/JoinMission";
import { PageHeader } from "../../components/site/pageHeader";
import { Reveal, Stagger, itemVariants } from "@/components/site/Reveal";
import { motion } from "framer-motion";
import { HandHeart, Handshake, Building2, Megaphone } from "lucide-react";
import { Metadata } from "next";

import { useContent, useHeader } from "@/components/site/ContentProvider";
export const metadata: Metadata = {
  title: "Get Involved — Sonru Isele Charity Foundation",
  description:
    "Volunteer, partner, fundraise or advocate. Find the role that fits you and join the Sonru Isele Charity Foundation mission.",
  alternates: {
    canonical: "/get-involved",
  },
  openGraph: {
    title: "Get Involved — Sonru Isele Charity Foundation",
    description: "Volunteer, partner, fundraise or advocate with SONRU ISELE.",
    url: "/get-involved",
  },
};

const wayIcons = [HandHeart, Handshake, Building2, Megaphone];

export default function GetInvolvedPageClient() {
  const { t } = useContent();
  const ways = ([1, 2, 3, 4] as const).map((n) => ({
    icon: wayIcons[n - 1],
    title: t(`involved.ways.${n}.title`),
    body: t(`involved.ways.${n}.body`),
  }));

  return (
    <>
      <PageHeader
        crumb="Get Involved"
        {...useHeader("involved")}
      />

      <section className="bg-background py-20">
        <div className="container-page">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-primary/80">
              <span className="h-px w-8 bg-gold" /> Ways to help
            </span>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((w, i) => (
              <motion.article key={i} variants={itemVariants} className="group rounded-3xl border border-border bg-card p-6 hover-lift">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <w.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
              </motion.article>
            ))}
          </Stagger>
        </div>
      </section>

      <JoinMission />
    </>
  );
}