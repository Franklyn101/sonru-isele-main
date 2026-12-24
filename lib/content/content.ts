import { defaultGallery, gallerySpans, sections, type Field, type GalleryItem } from "./fields";

/** Only what has been edited; everything else falls back to the defaults. */
export type StoredContent = { values: Record<string, string>; gallery?: GalleryItem[] };

/** Edits from the dashboard. null puts the original back. */
export type ContentPatch = { values: Record<string, string | null>; gallery?: GalleryItem[] | null };

export type SiteContent = { values: Record<string, string>; gallery: GalleryItem[] };

export const altKey = (key: string) => `${key}.alt`;

export const allFields: Field[] = sections.flatMap((s) => s.groups.flatMap((g) => g.fields as Field[]));

export const defaultValues: Record<string, string> = {};
const imageKeys = new Set<string>();
for (const field of allFields) {
  defaultValues[field.key] = field.value;
  if (field.kind === "image") {
    imageKeys.add(field.key);
    if (field.alt !== null) defaultValues[altKey(field.key)] = field.alt;
  }
}

const isKnownKey = (key: string) => Object.hasOwn(defaultValues, key);

export function resolveContent(stored: StoredContent): SiteContent {
  const values = { ...defaultValues };
  for (const [key, value] of Object.entries(stored.values)) {
    if (isKnownKey(key)) values[key] = value;
  }
  return { values, gallery: stored.gallery ?? defaultGallery };
}

const MAX_TEXT = 5000;
const MAX_GALLERY = 200;

/** Images may only come from this site or its own Vercel Blob storage. */
const isAllowedImage = (src: unknown): src is string =>
  typeof src === "string" &&
  src.length < 1000 &&
  (/^\/(assets|uploads)\/[^/\\]+$/.test(src) ||
    /^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/[^\s"'<>]+$/i.test(src));

const isText = (value: unknown): value is string => typeof value === "string" && value.length <= MAX_TEXT;

/** Applies a patch sent by the browser. Throws if anything in it is not valid. */
export function applyPatch(stored: StoredContent, patch: ContentPatch): StoredContent {
  if (!patch || typeof patch.values !== "object" || patch.values === null) throw new Error("Invalid changes.");

  const next: StoredContent = { ...stored, values: { ...stored.values } };
  for (const [key, value] of Object.entries(patch.values)) {
    if (!isKnownKey(key)) throw new Error("Unknown field.");
    if (value === null) {
      delete next.values[key];
      continue;
    }
    if (imageKeys.has(key) ? !isAllowedImage(value) : !isText(value)) throw new Error("Invalid value.");
    next.values[key] = value;
  }

  if (patch.gallery === null) {
    delete next.gallery;
  } else if (patch.gallery !== undefined) {
    if (!Array.isArray(patch.gallery) || patch.gallery.length > MAX_GALLERY) throw new Error("Invalid gallery.");
    next.gallery = patch.gallery.map(({ src, alt, span }) => {
      if (!isAllowedImage(src) || !isText(alt) || !gallerySpans.some((s) => s.value === span)) {
        throw new Error("Invalid gallery photo.");
      }
      return { src, alt, span };
    });
  }
  return next;
}
