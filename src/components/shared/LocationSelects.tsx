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
};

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
}: LocationSelectsProps) => {
  const upazilas = useMemo(() => getUpazilasByDistrict(district), [district]);

  return (
    <>
      <div>
        <Label htmlFor={`${idPrefix}-district`} className="cs_form_label">
          {districtLabel}
        </Label>
        <Select value={district || undefined} onValueChange={onDistrictChange}>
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
        <Select key={district} value={upazila || undefined} onValueChange={onUpazilaChange} disabled={!district}>
          <SelectTrigger id={`${idPrefix}-upazila`} className={fieldClass} aria-invalid={!!upazilaError}>
            <SelectValue placeholder={district ? "Select upazila" : "Select a district first"} />
          </SelectTrigger>
          <SelectContent className="max-h-72">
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
