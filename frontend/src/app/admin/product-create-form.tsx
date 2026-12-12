"use client";

import { ReactNode, useState, useTransition } from "react";
import { createProduct } from "./actions";

async function preparePhoto(file: File) {
  const bitmap = await createImageBitmap(file);
  try {
    const ratio = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("Photo processing is unavailable in this browser.");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.86, 0.72, 0.55]) {
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
      if (blob && blob.size <= 590_000) return new File([blob], "photo.jpg", { type: "image/jpeg" });
    }
    throw new Error("A photo is too large. Try a smaller copy.");
  } finally {
    bitmap.close();
  }
}

export function ProductCreateForm({ children }: { children: ReactNode }) {
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success?: string; error?: string }>({});

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) return;
        const form = event.currentTarget;
        const data = new FormData(form);
        setResult({});
        startTransition(async () => {
          const main = data.get("mainPhoto");
          const gallery = data.getAll("galleryPhotos").filter((file): file is File => file instanceof File && file.size > 0);
          data.delete("mainPhoto");
          data.delete("galleryPhotos");
          if (gallery.length > 5) {
            setResult({ error: "Choose up to five gallery photos." });
            return;
          }
          try {
            if (main instanceof File && main.size) data.set("mainPhoto", await preparePhoto(main));
            for (const file of gallery) data.append("galleryPhotos", await preparePhoto(file));
          } catch {
            setResult({ error: "A photo could not be prepared. Try a smaller JPEG, PNG, or WebP file." });
            return;
          }
          try {
            const response = await createProduct(data);
            setResult(response);
            if (response.success) form.reset();
          } catch {
            setResult({ error: "The piece could not be saved. Sign in again and retry." });
          }
        });
      }}
    >
      <fieldset disabled={pending} className="grid min-w-0 gap-5 lg:grid-cols-2">
        {children}
      </fieldset>
      {pending && <p role="status" className="mt-3 text-sm">Saving piece…</p>}
      {result.error && <p role="alert" className="mt-3 text-sm text-red-800">{result.error}</p>}
      {result.success && <p role="status" className="mt-3 text-sm text-green-800">{result.success}</p>}
    </form>
  );
}
