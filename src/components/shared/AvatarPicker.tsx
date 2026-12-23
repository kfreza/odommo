"use client";

import { useEffect, useRef, useState } from "react";
import { ImageUp, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

type AvatarPickerProps = {
  id: string;
  file?: File | null;
  // The saved photo, shown until a new one is picked
  currentUrl?: string | null;
  onChange: (file: File | null) => void;
  invalid?: boolean;
  // Shows the photo without the upload button
  readOnly?: boolean;
};

// Picks an image and shows a preview. The upload itself happens on submit.
export const AvatarPicker = ({ id, file, currentUrl, onChange, invalid, readOnly = false }: AvatarPickerProps) => {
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

  const photoUrl = file && previewUrl ? previewUrl : currentUrl;

  const openFileDialog = () => {
    if (!inputRef.current) return;
    // Clearing the value lets the same file be picked again
    inputRef.current.value = "";
    inputRef.current.click();
  };

  return (
    <div className="flex items-center gap-4">
      <span
        className={cn(
          "flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 bg-(--cs_muted_bg)",
          invalid ? "border-destructive" : "border-(--cs_border_color)",
        )}
      >
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- local preview or an ImgBB photo
          <img src={photoUrl} alt="Profile photo" className="size-full object-cover" />
        ) : (
          <UserRound className="size-7 text-(--cs_body_color)" />
        )}
      </span>

      <div className={cn(readOnly && "hidden")}>
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          className="sr-only"
          aria-invalid={invalid}
          disabled={readOnly}
          onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
        />
        <button type="button" onClick={openFileDialog} className="cs_btn cs_btn_style_2 px-4 py-2">
          <ImageUp className="size-4" /> {photoUrl ? "Change photo" : "Upload photo"}
        </button>
        <p className="mt-1.5 text-xs">{file ? file.name : "JPG, PNG or WebP, up to 2 MB"}</p>
      </div>
    </div>
  );
};
