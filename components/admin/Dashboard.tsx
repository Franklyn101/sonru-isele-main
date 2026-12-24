"use client";

import { useEffect, useState, useTransition } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { logout, saveContent } from "@/app/admin/actions";
import { altKey, defaultValues, type ContentPatch, type SiteContent } from "@/lib/content/content";
import { defaultGallery, sections, type GalleryItem } from "@/lib/content/fields";
import { GalleryEditor } from "./GalleryEditor";
import { ImageEditor, inputClass, TextEditor } from "./FieldEditors";

// Touch screens get finger-sized buttons throughout the dashboard.
const headerButton =
  "inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 hover:bg-secondary pointer-coarse:min-h-11 pointer-coarse:min-w-11";

const sameGallery = (a: GalleryItem[], b: GalleryItem[]) => JSON.stringify(a) === JSON.stringify(b);

export function Dashboard({ saved: initial }: { saved: SiteContent }) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [sectionId, setSectionId] = useState(sections[0].id);
  const [uploads, setUploads] = useState(0);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);
  const [saving, startSaving] = useTransition();

  const changedKeys = Object.keys(draft.values).filter((key) => draft.values[key] !== saved.values[key]);
  const galleryChanged = !sameGallery(draft.gallery, saved.gallery);
  const changes = changedKeys.length + (galleryChanged ? 1 : 0);
  const hasUnsaved = changes > 0 || uploads > 0;

  useEffect(() => {
    if (!hasUnsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasUnsaved]);

  const setValue = (key: string, value: string) => {
    setMessage(null);
    setDraft((d) => ({ ...d, values: { ...d.values, [key]: value } }));
  };
  const setGallery = (update: (items: GalleryItem[]) => GalleryItem[]) => {
    setMessage(null);
    setDraft((d) => ({ ...d, gallery: update(d.gallery) }));
  };
  const trackUpload = async (upload: () => Promise<void>) => {
    setUploads((n) => n + 1);
    try {
      await upload();
    } finally {
      setUploads((n) => n - 1);
    }
  };

  const save = () =>
    startSaving(async () => {
      const sent = draft;
      const patch: ContentPatch = {
        values: Object.fromEntries(
          changedKeys.map((key) => [key, sent.values[key] === defaultValues[key] ? null : sent.values[key]]),
        ),
      };
      if (galleryChanged) patch.gallery = sameGallery(sent.gallery, defaultGallery) ? null : sent.gallery;

      const result = await saveContent(patch).catch(() => ({ error: "No connection. Your changes are not saved yet." }));
      if (result.error) {
        setMessage({ text: result.error, error: true });
      } else {
        setSaved(sent);
        setMessage({ text: "Saved. The website is updated." });
      }
    });

  const openSection = (id: string) => {
    setSectionId(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const section = sections.find((s) => s.id === sectionId)!;

  return (
    <div className="min-h-svh bg-secondary pb-28">
      <header className="sticky top-0 z-20 border-b border-border bg-card lg:static">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 lg:py-3">
          <h1 className="hidden font-semibold lg:block">Sonru Isele admin</h1>
          <select
            aria-label="Page to edit"
            value={sectionId}
            onChange={(e) => openSection(e.target.value)}
            className={`${inputClass} min-w-0 max-w-xs font-semibold lg:hidden`}
          >
            {sections.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
          <div className="flex shrink-0 items-center gap-1 text-sm">
            <a
              href={section.path}
              target="_blank"
              rel="noreferrer"
              className={headerButton}
            >
              <ExternalLink className="h-4 w-4" />
              <span className="max-sm:sr-only">View page</span>
            </a>
            <form action={logout}>
              <button className={headerButton}>
                <LogOut className="h-4 w-4" />
                <span className="max-sm:sr-only">Sign out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl gap-8 px-4 py-5 lg:grid lg:grid-cols-[11rem_minmax(0,1fr)] lg:py-6">
        <nav aria-label="Pages" className="sticky top-6 hidden flex-col gap-1 self-start lg:flex">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-current={s.id === sectionId ? "page" : undefined}
              onClick={() => openSection(s.id)}
              className={`rounded-lg px-3 py-2 text-left text-sm font-medium ${
                s.id === sectionId ? "bg-primary text-primary-foreground" : "hover:bg-border/60"
              }`}
            >
              {s.title}
            </button>
          ))}
        </nav>

        <main key={sectionId} className="space-y-4 sm:space-y-6">
          <h2 className="hidden text-2xl font-semibold lg:block">{section.title}</h2>
          {section.id === "gallery" && (
            <GalleryEditor items={draft.gallery} onChange={setGallery} trackUpload={trackUpload} />
          )}
          {section.groups.map((group) => (
            <section key={group.title} className="rounded-2xl border border-border bg-card p-4 sm:p-6">
              <h3 className="font-semibold">{group.title}</h3>
              <div className="mt-4 space-y-5">
                {group.fields.map((field) =>
                  field.kind === "image" ? (
                    <ImageEditor
                      key={field.key}
                      field={field}
                      src={draft.values[field.key]}
                      alt={draft.values[altKey(field.key)]}
                      onSrc={(value) => setValue(field.key, value)}
                      onAlt={(value) => setValue(altKey(field.key), value)}
                      trackUpload={trackUpload}
                    />
                  ) : (
                    <TextEditor
                      key={field.key}
                      field={field}
                      value={draft.values[field.key]}
                      onChange={(value) => setValue(field.key, value)}
                    />
                  ),
                )}
              </div>
            </section>
          ))}
        </main>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-end gap-x-3 gap-y-2 px-4 py-2 sm:flex-nowrap sm:py-3">
          <p role="status" className={`min-w-0 text-sm sm:flex-1 ${message?.error ? "w-full text-destructive" : "flex-1 text-muted-foreground"}`}>
            {uploads > 0
              ? "Uploading photo…"
              : (message?.text ??
                (changes === 0 ? "No unsaved changes" : `${changes} unsaved ${changes === 1 ? "change" : "changes"}`))}
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              disabled={changes === 0 || saving || uploads > 0}
              onClick={() => {
                if (!window.confirm("Discard all unsaved changes?")) return;
                setDraft(saved);
                setMessage(null);
              }}
              className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-secondary disabled:opacity-40 sm:px-4 pointer-coarse:min-h-11"
            >
              Discard
            </button>
            <button
              type="button"
              disabled={changes === 0 || saving || uploads > 0}
              onClick={save}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-40 pointer-coarse:min-h-11"
            >
              {saving ? (
                "Saving…"
              ) : (
                <>
                  Save<span className="max-sm:sr-only"> changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
