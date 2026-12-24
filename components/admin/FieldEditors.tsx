"use client";

import { useState } from "react";
import { altKey, defaultValues } from "@/lib/content/content";
import type { ImageField, TextField } from "@/lib/content/fields";
import { uploadImage } from "./upload-image";

export type TrackUpload = (upload: () => Promise<void>) => Promise<void>;

// 16px text on touch screens stops iPhones zooming in when a field is tapped.
export const inputClass =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 pointer-coarse:min-h-11 pointer-coarse:text-base";
const linkClass =
  "shrink-0 pointer-coarse:-my-3 pointer-coarse:min-h-11 pointer-coarse:px-1 pointer-coarse:text-sm text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground";

export const errorText = (error: unknown) =>
  error instanceof Error ? error.message : "The photo could not be uploaded. Please try again.";

export function TextEditor({
  field,
  value,
  onChange,
}: {
  field: TextField;
  value: string;
  onChange: (value: string) => void;
}) {
  const props = {
    id: field.key,
    value,
    maxLength: 5000,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    className: inputClass,
  };
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={field.key} className="text-sm font-medium">
          {field.label}
        </label>
        {value !== field.value && (
          <button type="button" className={linkClass} onClick={() => onChange(field.value)}>
            Use original
          </button>
        )}
      </div>
      {field.long ? <textarea rows={4} {...props} /> : <input type="text" {...props} />}
      {field.hint && <p className="mt-1 text-xs text-muted-foreground">{field.hint}</p>}
    </div>
  );
}

export function ImageEditor({
  field,
  src,
  alt,
  onSrc,
  onAlt,
  trackUpload,
}: {
  field: ImageField;
  src: string;
  alt: string | undefined;
  onSrc: (value: string) => void;
  onAlt: (value: string) => void;
  trackUpload: TrackUpload;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const choose = (file: File) =>
    trackUpload(async () => {
      setUploading(true);
      setError(null);
      try {
        onSrc(await uploadImage(file));
      } catch (e) {
        setError(errorText(e));
      } finally {
        setUploading(false);
      }
    });

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className={`h-40 w-full shrink-0 rounded-xl border border-border bg-secondary object-contain sm:w-56 ${uploading ? "opacity-40" : ""}`}
      />
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{field.label}</div>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center rounded-lg border border-border px-3 py-2 text-sm font-medium focus-within:ring-2 focus-within:ring-primary/30 hover:bg-secondary pointer-coarse:min-h-11">
            {uploading ? "Uploading…" : "Change photo"}
            <input
              type="file"
              accept="image/*"
              aria-label={`Change photo: ${field.label}`}
              disabled={uploading}
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                e.target.value = "";
                if (file) choose(file);
              }}
            />
          </label>
          {src !== field.value && !uploading && (
            <button type="button" className={linkClass} onClick={() => onSrc(field.value)}>
              Use original
            </button>
          )}
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {error}
          </p>
        )}
        {alt !== undefined && (
          <div className="mt-4">
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label htmlFor={altKey(field.key)} className="text-xs font-medium text-muted-foreground">
                What the photo shows (read aloud to blind visitors)
              </label>
              {alt !== defaultValues[altKey(field.key)] && (
                <button type="button" className={linkClass} onClick={() => onAlt(defaultValues[altKey(field.key)])}>
                  Use original
                </button>
              )}
            </div>
            <input
              id={altKey(field.key)}
              type="text"
              value={alt}
              maxLength={5000}
              onChange={(e) => onAlt(e.target.value)}
              className={inputClass}
            />
          </div>
        )}
      </div>
    </div>
  );
}
