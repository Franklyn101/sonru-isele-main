"use client";

import { useEffect, useState, useTransition } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { logout, saveContent } from "@/app/admin/actions";
import { altKey, defaultValues, type ContentPatch, type SiteContent } from "@/lib/content/content";
import { defaultGallery, sections, type GalleryItem } from "@/lib/content/fields";
import { GalleryEditor } from "./GalleryEditor";
import { ImageEditor, TextEditor } from "./FieldEditors";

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

  const section = sections.find((s) => s.id === sectionId)!;

  return (
    <div className="min-h-svh bg-secondary pb-28">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <h1 className="font-semibold">Sonru Isele admin</h1>
          <div className="flex items-center gap-1 text-sm">
            <a
              href={section.path}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-secondary"
            >
              <ExternalLink className="h-4 w-4" /> View page
            </a>
            <form action={logout}>
              <button className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-secondary">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl gap-8 px-4 py-6 md:grid md:grid-cols-[11rem_minmax(0,1fr)]">
        <nav aria-label="Pages" className="-mx-4 mb-6 flex gap-1 overflow-x-auto px-4 md:sticky md:top-6 md:mx-0 md:mb-0 md:flex-col md:self-start md:px-0">
          {sections.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-current={s.id === sectionId ? "page" : undefined}
              onClick={() => {
                setSectionId(s.id);
                window.scrollTo({ top: 0 });
              }}
              className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm font-medium ${
                s.id === sectionId ? "bg-primary text-primary-foreground" : "hover:bg-border/60"
              }`}
            >
              {s.title}
            </button>
          ))}
        </nav>

        <main key={sectionId} className="space-y-6">
          <h2 className="text-2xl font-semibold">{section.title}</h2>
          {section.id === "gallery" && (
            <GalleryEditor items={draft.gallery} onChange={setGallery} trackUpload={trackUpload} />
          )}
          {section.groups.map((group) => (
            <section key={group.title} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <p role="status" className={`text-sm ${message?.error ? "text-destructive" : "text-muted-foreground"}`}>
            {uploads > 0
              ? "Uploading photo…"
              : (message?.text ??
                (changes === 0 ? "No unsaved changes" : `${changes} unsaved ${changes === 1 ? "change" : "changes"}`))}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={changes === 0 || saving || uploads > 0}
              onClick={() => {
                if (!window.confirm("Discard all unsaved changes?")) return;
                setDraft(saved);
                setMessage(null);
              }}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-secondary disabled:opacity-40"
            >
              Discard
            </button>
            <button
              type="button"
              disabled={changes === 0 || saving || uploads > 0}
              onClick={save}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
            >
              {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
