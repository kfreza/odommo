"use client";

// TEMPORARY (until Phase 4): login is not connected yet, so the dashboard shows a sample account.
// Replace with <DashboardShell user={sessionUser}> once BetterAuth is in place, then delete this file.

import { useState, type ReactNode } from "react";
import { Eye } from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { ROLE_LABELS } from "@/config/dashboard-nav";
import { USER_ROLES, type Role } from "@/constants";
import { cn } from "@/lib/utils";

export const DashboardPreview = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<Role>("donor");

  const previewUser = {
    name: "Preview account",
    email: "preview@odommo.local",
    image: null,
    role,
  };

  return (
    <DashboardShell user={previewUser}>
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2">
          <Eye className="mt-0.5 size-4 shrink-0" />
          Preview mode: login is not connected yet, so this is a sample account. Switch the role to see each menu.
        </p>
        <div role="radiogroup" aria-label="Preview role" className="flex gap-1 rounded-xl bg-white p-1">
          {USER_ROLES.map((item) => (
            <button
              key={item}
              type="button"
              role="radio"
              aria-checked={role === item}
              onClick={() => setRole(item)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                role === item ? "bg-amber-500 text-white" : "text-amber-900 hover:bg-amber-100",
              )}
            >
              {ROLE_LABELS[item]}
            </button>
          ))}
        </div>
      </div>
      {children}
    </DashboardShell>
  );
};
