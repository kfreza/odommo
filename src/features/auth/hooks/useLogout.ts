"use client";

import { useState } from "react";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/api-client";
import { signOut } from "@/lib/auth-client";

// Logs out and opens the home page with a full load, so no page keeps the old user's data
export const useLogout = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logout = async () => {
    setIsLoggingOut(true);
    try {
      const { error } = await signOut();
      if (error) throw new Error(error.message);
      clearApiToken();
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- full load on purpose
      window.location.assign("/");
    } catch {
      toast.error("Could not log you out. Please try again.");
      setIsLoggingOut(false);
    }
  };

  return { logout, isLoggingOut };
};
