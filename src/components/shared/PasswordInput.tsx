"use client";

import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { fieldClass } from "@/lib/form";
import { cn } from "@/lib/utils";

// Password field with a show/hide toggle
export const PasswordInput = ({ className, ...props }: Omit<ComponentProps<"input">, "type">) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <Input type={isVisible ? "text" : "password"} className={cn(fieldClass, "pr-11", className)} {...props} />
      <button
        type="button"
        onClick={() => setIsVisible((visible) => !visible)}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-(--cs_body_color) hover:text-(--cs_primary_color)"
        aria-label={isVisible ? "Hide password" : "Show password"}
      >
        {isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
};
