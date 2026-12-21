"use client";

import { Inter, Outfit } from "next/font/google";
import { ErrorView } from "@/components/shared/ErrorView";
import "./globals.css";

// Replaces the root layout when the layout itself fails, so it brings its own fonts and styles
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

const GlobalError = ({ error, retry }: { error: unknown; retry: () => void }) => {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <title>Something went wrong | Odommo</title>
        <ErrorView error={error} retry={retry} />
      </body>
    </html>
  );
};

export default GlobalError;
