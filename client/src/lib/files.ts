export function newId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `id-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`;
}

export function asPdfBlob(value: unknown): Blob {
  if (value instanceof Blob) return value;
  return new Blob([value as BlobPart], { type: "application/pdf" });
}

export function pdfDownloadName(displayName: string, view: "original" | "simplified"): string {
  const trimmed = displayName.trim() || "document.pdf";
  const withExt = /\.pdf$/i.test(trimmed) ? trimmed : `${trimmed}.pdf`;
  if (view === "original") return withExt;
  return withExt.replace(/\.pdf$/i, "-simplified.pdf");
}

/**
 * Attach displayName to a PDF blob so later upload and download code can
 * read it. A plain Blob has bytes but no filename; FormData then sends
 * "upload.pdf", and the download fallback uses "document.pdf".
 *
 * The PDF bytes are the same on every path. Only the name can be lost.
 */
export function blobAsNamedFile(blob: Blob, displayName: string): Blob {
  try {
    const file = new File([blob], displayName, { type: "application/pdf" });
    console.log("[blobAsNamedFile] named with File", displayName);
    return file;
  } catch (error) {
    console.log("[blobAsNamedFile] File constructor failed, trying blob.name", error);
    try {
      Object.defineProperty(blob, "name", { value: displayName });
      console.log("[blobAsNamedFile] set blob.name", displayName);
    } catch (defineError) {
      console.log("[blobAsNamedFile] could not attach name; upload still works", defineError);
    }
    return blob;
  }
}
