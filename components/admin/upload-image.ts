const MAX_SIDE = 2000;
const MAX_BYTES = 4 * 1024 * 1024;

const encode = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));

/**
 * Shrinks a photo in the browser, then uploads it. Redrawing the photo also
 * removes hidden details such as the location a phone saved in it.
 */
export async function uploadImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error(`“${file.name}” could not be opened. Please use a JPG, PNG or WebP photo.`);
  });
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // JPG has no transparency, so logos and other PNG or WebP files stay as WebP.
  // Browsers that cannot write WebP produce a PNG instead.
  const photo = await encode(canvas, file.type === "image/png" || file.type === "image/webp" ? "image/webp" : "image/jpeg");
  if (!photo || photo.size > MAX_BYTES) throw new Error(`“${file.name}” is too large. Please use a smaller photo.`);

  const response = await fetch("/admin/upload", { method: "POST", body: photo });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.url) throw new Error(result.error ?? "The photo could not be uploaded. Please try again.");
  return result.url;
}
