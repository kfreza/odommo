"use client";

import { useEffect, useRef, useState } from "react";
import { ImageUp, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

type AvatarPickerProps = {
  id: string;
  file?: File | null;
  onChange: (file: File | null) => void;
  invalid?: boolean;
};

// Picks an image and shows a preview. The upload itself happens on submit.
export const AvatarPicker = ({ id, file, onChange, invalid }: AvatarPickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);

  const handleFile = (next: File | null) => {
    // Free the old preview before making a new one
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = next ? URL.createObjectURL(next) : null;
    setPreviewUrl(previewRef.current);
    onChange(next);
  };

  // Free the preview when the form goes away
  useEffect(() => {
    return () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    };
  }, []);

  const showPreview = Boolean(file && previewUrl);

  return (
    <div className="flex items-center gap-4">
      <span
        className={cn(
          "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-(--cs_muted_bg)",
          invalid ? "border-destructive" : "border-(--cs_border_color)",
        )}
      >
        {showPreview ? (
          // eslint-disable-next-line @next/next/no-img-element -- local blob preview, not optimisable
          <img src={previewUrl!} alt="Selected profile photo" className="size-full object-cover" />
        ) : (
          <UserRound className="size-7 text-(--cs_body_color)" />
        )}
      </span>

      <div>
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          className="sr-only"
          aria-invalid={invalid}
          onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
        />
        <button type="button" onClick={() => inputRef.current?.click()} className="cs_btn cs_btn_style_2 px-4 py-2">
          <ImageUp className="size-4" /> {file ? "Change photo" : "Upload photo"}
        </button>
        <p className="mt-1.5 text-xs">{file ? file.name : "JPG, PNG or WebP, up to 2 MB"}</p>
      </div>
    </div>
  );
};
