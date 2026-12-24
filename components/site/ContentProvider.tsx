"use client";

import { createContext, useContext, type ReactNode } from "react";
import { altKey, type SiteContent } from "@/lib/content/content";
import type { ImageKey, TextKey } from "@/lib/content/fields";
import { Counter } from "./counter";

const ContentContext = createContext<SiteContent | null>(null);

export function ContentProvider({ content, children }: { content: SiteContent; children: ReactNode }) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

/** Text and images that can be edited in the admin dashboard. */
export function useContent() {
  const content = useContext(ContentContext);
  if (!content) throw new Error("useContent must be used inside ContentProvider");
  return {
    t: (key: TextKey) => content.values[key],
    img: (key: ImageKey) => ({ src: content.values[key], alt: content.values[altKey(key)] ?? "" }),
    gallery: content.gallery,
  };
}

type HeaderPage = "about" | "impact" | "gallery" | "involved" | "donate";

/** Props for a page's top banner. */
export function useHeader(page: HeaderPage) {
  const { t, img } = useContent();
  const image = img(`${page}.header.image`);
  return {
    eyebrow: t(`${page}.header.eyebrow`),
    title: t(`${page}.header.title`),
    highlight: t(`${page}.header.highlight`),
    description: t(`${page}.header.description`),
    image: image.src,
    imageAlt: image.alt,
  };
}

/** Counts up to values like "500+" or "1,200"; shows anything else as written. */
export function StatValue({ value }: { value: string }) {
  const match = value.trim().match(/^(\d[\d,]*)([^\d.]*)$/);
  return match ? <Counter value={Number(match[1].replaceAll(",", ""))} suffix={match[2]} /> : <>{value}</>;
}
