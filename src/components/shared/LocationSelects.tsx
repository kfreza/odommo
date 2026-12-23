"use client";

import { useMemo } from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { fieldClass } from "@/lib/form";
import { DISTRICTS, getUpazilasByDistrict } from "@/lib/geo";

type LocationSelectsProps = {
  idPrefix: string;
  district: string;
  upazila: string;
  onDistrictChange: (district: string) => void;
  onUpazilaChange: (upazila: string) => void;
  districtError?: string;
  upazilaError?: string;
  districtLabel?: string;
  upazilaLabel?: string;
  // When set, the upazila list starts with this option and choosing it sends "" (any upazila)
  anyUpazilaLabel?: string;
  disabled?: boolean;
};

// Radix Select cannot use "" as an item value, so "any" gets its own value
const ANY_UPAZILA = "__any__";

// District → upazila pair. Picking a new district clears the upazila (the parent does that in onDistrictChange).
export const LocationSelects = ({
  idPrefix,
  district,
  upazila,
  onDistrictChange,
  onUpazilaChange,
  districtError,
  upazilaError,
  districtLabel = "District",
  upazilaLabel = "Upazila",
  anyUpazilaLabel,
  disabled = false,
}: LocationSelectsProps) => {
  const upazilas = useMemo(() => getUpazilasByDistrict(district), [district]);

  const upazilaPlaceholder = !district ? "Select a district first" : (anyUpazilaLabel ?? "Select upazila");

  return (
    <>
      <div>
        <Label htmlFor={`${idPrefix}-district`} className="cs_form_label">
          {districtLabel}
        </Label>
        <Select value={district || undefined} onValueChange={onDistrictChange} disabled={disabled}>
          <SelectTrigger id={`${idPrefix}-district`} className={fieldClass} aria-invalid={!!districtError}>
            <SelectValue placeholder="Select district" />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {DISTRICTS.map((item) => (
              <SelectItem key={item.id} value={item.name}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {districtError && <p className="cs_form_error">{districtError}</p>}
      </div>

      <div>
        <Label htmlFor={`${idPrefix}-upazila`} className="cs_form_label">
          {upazilaLabel}
        </Label>
        {/* key resets the Select when the district changes */}
        <Select
          key={district}
          // With an "any" option the select stays controlled: "" shows as that option
          value={upazila || (anyUpazilaLabel && district ? ANY_UPAZILA : undefined)}
          onValueChange={(value) => onUpazilaChange(value === ANY_UPAZILA ? "" : value)}
          disabled={disabled || !district}
        >
          <SelectTrigger id={`${idPrefix}-upazila`} className={fieldClass} aria-invalid={!!upazilaError}>
            <SelectValue placeholder={upazilaPlaceholder} />
          </SelectTrigger>
          <SelectContent className="max-h-72">
            {anyUpazilaLabel && <SelectItem value={ANY_UPAZILA}>{anyUpazilaLabel}</SelectItem>}
            {upazilas.map((item) => (
              <SelectItem key={item.id} value={item.name}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {upazilaError && <p className="cs_form_error">{upazilaError}</p>}
      </div>
    </>
  );
};
