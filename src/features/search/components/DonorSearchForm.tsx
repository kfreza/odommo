"use client";

import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { BloodGroupSelect } from "@/components/shared/BloodGroupSelect";
import { LocationSelects } from "@/components/shared/LocationSelects";
import { Label } from "@/components/ui/label";
import { donorSearchSchema, type DonorSearchValues } from "../search.schema";

type DonorSearchFormProps = {
  initialValues: DonorSearchValues | null;
  onSearch: (values: DonorSearchValues) => void;
};

export const DonorSearchForm = ({ initialValues, onSearch }: DonorSearchFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DonorSearchValues>({
    resolver: zodResolver(donorSearchSchema),
    defaultValues: initialValues ?? { district: "", upazila: "", eligible: false },
  });

  const [district, upazila] = useWatch({ control, name: ["district", "upazila"] });

  return (
    <form
      onSubmit={handleSubmit(onSearch)}
      noValidate
      className="cs_card grid gap-5 p-6 sm:p-8 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-start"
    >
      <div>
        <Label htmlFor="search-blood-group" className="cs_form_label">
          Blood group
        </Label>
        <Controller
          control={control}
          name="bloodGroup"
          render={({ field }) => (
            <BloodGroupSelect
              id="search-blood-group"
              value={field.value}
              onChange={field.onChange}
              invalid={!!errors.bloodGroup}
            />
          )}
        />
        {errors.bloodGroup && <p className="cs_form_error">{errors.bloodGroup.message}</p>}
      </div>

      <LocationSelects
        idPrefix="search"
        district={district}
        upazila={upazila}
        anyUpazilaLabel="Any upazila"
        onDistrictChange={(value) => {
          setValue("district", value, { shouldValidate: true });
          setValue("upazila", "");
        }}
        onUpazilaChange={(value) => setValue("upazila", value, { shouldValidate: true })}
        districtError={errors.district?.message}
        upazilaError={errors.upazila?.message}
      />

      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm font-medium md:col-span-2 lg:order-last lg:col-span-full">
        <input type="checkbox" className="size-4.5 accent-(--cs_primary_color)" {...register("eligible")} />
        Only donors who can donate now
      </label>

      {/* Label-height spacer keeps the button level with the fields on large screens */}
      <div className="md:col-span-2 lg:col-span-1">
        <span className="cs_form_label hidden leading-none lg:block" aria-hidden="true">
          &nbsp;
        </span>
        <button type="submit" className="cs_btn cs_btn_style_1 h-11 w-full py-0 lg:w-auto">
          <Search className="size-4" /> Search
        </button>
      </div>
    </form>
  );
};
