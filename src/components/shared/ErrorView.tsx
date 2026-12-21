"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, TriangleAlert } from "lucide-react";

type ErrorViewProps = {
  error: unknown;
  retry: () => void;
};

// Shared by error.tsx and global-error.tsx
export const ErrorView = ({ error, retry }: ErrorViewProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  // Server errors carry a digest that matches the server log
  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <section className="cs_section flex flex-1 items-center">
      <div className="cs_container text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-(--cs_accent_color) text-(--cs_primary_color)">
          <TriangleAlert className="size-8" />
        </span>
        <h1 className="cs_section_title mt-6">Something went wrong</h1>
        <p className="cs_section_subtitle mx-auto">
          This page could not load right now. Please try again. If it keeps happening, come back in a few minutes.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => retry()} className="cs_btn cs_btn_style_1">
            <RotateCcw className="size-4" /> Try again
          </button>
          <Link href="/" className="cs_btn cs_btn_style_2">
            Back to home
          </Link>
        </div>

        {digest && <p className="mt-6 text-xs">Error reference: {digest}</p>}
      </div>
    </section>
  );
};
