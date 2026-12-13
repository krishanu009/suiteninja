"use client";

import { useState, useTransition } from "react";
import { uploadImageAction } from "@/lib/admin-actions";

export function ImageSource({ src, onSrc }: { src: string; onSrc: (src: string) => void }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <div className="admin-fields">
      <label>
        Image address
        <input value={src} onChange={(event) => onSrc(event.target.value)} placeholder="/media/photo.png or https://" />
      </label>
      <label>
        Upload an image
        <input
          className="admin-file"
          type="file"
          accept="image/png,image/jpeg,image/gif,image/webp"
          disabled={pending}
          onChange={(event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            const data = new FormData();
            data.set("file", file);
            startTransition(async () => {
              const result = await uploadImageAction(data);
              if (!result.ok) {
                setError(result.error);
                return;
              }
              setError("");
              onSrc(result.src);
            });
          }}
        />
      </label>
      {pending ? <p>Uploading…</p> : null}
      {error ? <p>{error}</p> : null}
      {src ? <img className="admin-image-thumb" src={src} alt="" /> : null}
    </div>
  );
}
