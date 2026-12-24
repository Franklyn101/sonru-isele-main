"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Trash2 } from "lucide-react";
import { gallerySpans, type GalleryItem, type GallerySpan } from "@/lib/content/fields";
import { errorText, inputClass, type TrackUpload } from "./FieldEditors";
import { uploadImage } from "./upload-image";

const iconButton =
  "inline-flex shrink-0 items-center justify-center rounded-lg border border-border p-2 hover:bg-secondary disabled:opacity-30 pointer-coarse:min-h-11 pointer-coarse:min-w-11";

export function GalleryEditor({
  items,
  onChange,
  trackUpload,
}: {
  items: GalleryItem[];
  onChange: (update: (items: GalleryItem[]) => GalleryItem[]) => void;
  trackUpload: TrackUpload;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Editing is paused while photos upload, so positions cannot shift underneath.
  const upload = (files: File[], place: (url: string) => (items: GalleryItem[]) => GalleryItem[]) =>
    trackUpload(async () => {
      setBusy(true);
      setError(null);
      const errors: string[] = [];
      for (const file of files) {
        try {
          onChange(place(await uploadImage(file)));
        } catch (e) {
          errors.push(errorText(e));
        }
      }
      if (errors.length > 0) setError(errors.join(" "));
      setBusy(false);
    });

  const edit = (index: number, change: Partial<GalleryItem>) =>
    onChange((list) => list.map((item, i) => (i === index ? { ...item, ...change } : item)));

  const swap = (a: number, b: number) =>
    onChange((list) => {
      const next = [...list];
      [next[a], next[b]] = [next[b], next[a]];
      return next;
    });

  return (
    <section className="rounded-2xl border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold">Gallery photos ({items.length})</h3>
          <p className="mt-1 text-sm text-muted-foreground">New photos are added at the start.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-within:ring-2 focus-within:ring-primary/30 hover:bg-primary/90 pointer-coarse:min-h-11">
          {busy ? "Uploading…" : "Add photos"}
          <input
            type="file"
            accept="image/*"
            multiple
            disabled={busy}
            aria-label="Add photos to the gallery"
            className="sr-only"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              e.target.value = "";
              // Reversed because each photo goes to the front, which keeps the chosen order.
              if (files.length > 0) upload(files.reverse(), (src) => (list) => [{ src, alt: "", span: "" }, ...list]);
            }}
          />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <fieldset disabled={busy} className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        <legend className="sr-only">Gallery photos</legend>
        {items.map((item, i) => (
          // On phones the photo sits beside its caption, so the list stays short.
          <div
            key={i}
            className="grid min-w-0 grid-cols-[6rem_minmax(0,1fr)] gap-2 rounded-xl border border-border p-3 sm:grid-cols-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt=""
              loading="lazy"
              className="h-24 w-full rounded-lg bg-secondary object-cover sm:h-40"
            />
            <div className="flex min-w-0 flex-col gap-2">
              <input
                type="text"
                value={item.alt}
                maxLength={5000}
                placeholder="Caption"
                aria-label={`Caption for photo ${i + 1}`}
                onChange={(e) => edit(i, { alt: e.target.value })}
                className={inputClass}
              />
              <select
                value={item.span}
                aria-label={`Size of photo ${i + 1}`}
                onChange={(e) => edit(i, { span: e.target.value as GallerySpan })}
                className={inputClass}
              >
                {gallerySpans.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-full flex items-center gap-1.5 sm:gap-2">
              <label className="mr-auto inline-flex cursor-pointer items-center rounded-lg border border-border px-3 py-1.5 text-sm font-medium focus-within:ring-2 focus-within:ring-primary/30 hover:bg-secondary pointer-coarse:min-h-11">
                Change
                <input
                  type="file"
                  accept="image/*"
                  aria-label={`Change photo ${i + 1}`}
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    e.target.value = "";
                    if (file) {
                      upload([file], (src) => (list) => list.map((it, n) => (n === i ? { ...it, src } : it)));
                    }
                  }}
                />
              </label>
              <button
                type="button"
                disabled={i === 0}
                onClick={() => swap(i, i - 1)}
                aria-label={`Move photo ${i + 1} earlier`}
                className={iconButton}
              >
                <ArrowLeft className="h-4 w-4 max-sm:rotate-90" />
              </button>
              <button
                type="button"
                disabled={i === items.length - 1}
                onClick={() => swap(i, i + 1)}
                aria-label={`Move photo ${i + 1} later`}
                className={iconButton}
              >
                <ArrowRight className="h-4 w-4 max-sm:rotate-90" />
              </button>
              <button
                type="button"
                onClick={() => onChange((list) => list.filter((_, n) => n !== i))}
                aria-label={`Remove photo ${i + 1}`}
                className={`${iconButton} text-destructive`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </fieldset>
    </section>
  );
}
