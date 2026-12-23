"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BLOOD_GROUPS, type BloodGroup } from "@/constants";
import { fieldClass } from "@/lib/form";

type BloodGroupSelectProps = {
  id?: string;
  value?: string;
  onChange: (value: BloodGroup) => void;
  invalid?: boolean;
  disabled?: boolean;
  placeholder?: string;
};

export const BloodGroupSelect = ({
  id,
  value,
  onChange,
  invalid,
  disabled,
  placeholder = "Select blood group",
}: BloodGroupSelectProps) => {
  return (
    // "" (not undefined) is what makes Radix show the placeholder again after a reset
    <Select value={value ?? ""} onValueChange={(next) => onChange(next as BloodGroup)} disabled={disabled}>
      <SelectTrigger id={id} className={fieldClass} aria-invalid={invalid}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {BLOOD_GROUPS.map((group) => (
          <SelectItem key={group} value={group}>
            {group}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
