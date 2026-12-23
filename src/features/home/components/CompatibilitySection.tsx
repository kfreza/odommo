"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Info } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { BLOOD_GROUPS, type BloodGroup } from "@/constants";
import { CAN_RECEIVE_FROM, getCanDonateTo } from "@/constants/blood-compatibility";
import { cn } from "@/lib/utils";

type GroupListProps = {
  title: string;
  icon: typeof ArrowUpRight;
  groups: BloodGroup[];
};

const GroupList = ({ title, icon: Icon, groups }: GroupListProps) => (
  <div className="cs_card">
    <div className="flex items-center gap-3">
      <span className="cs_feature_icon size-10">
        <Icon className="size-5" />
      </span>
      <h3 className="cs_card_title">{title}</h3>
    </div>
    <ul className="mt-5 grid grid-cols-4 gap-2">
      {BLOOD_GROUPS.map((group) => {
        const isMatch = groups.includes(group);
        return (
          <li
            key={group}
            className={cn("cs_compat_chip", isMatch && "cs_compat_chip_match")}
            aria-label={`${group}: ${isMatch ? "compatible" : "not compatible"}`}
          >
            {group}
          </li>
        );
      })}
    </ul>
    <p className="mt-4 text-sm">
      {groups.length} of {BLOOD_GROUPS.length} groups
    </p>
  </div>
);

export const CompatibilitySection = () => {
  const [selected, setSelected] = useState<BloodGroup>("O+");

  return (
    <section className="cs_section bg-(--cs_card_color)">
      <div className="cs_container">
        <Reveal>
          <SectionHeading
            eyebrow="Blood compatibility"
            title="Who can you help?"
            subtitle="Pick a blood group to see who it can donate to and who it can receive from."
          />
        </Reveal>

        <div
          role="radiogroup"
          aria-label="Blood group"
          className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2"
        >
          {BLOOD_GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              role="radio"
              aria-checked={selected === group}
              onClick={() => setSelected(group)}
              className={cn("cs_group_btn", selected === group && "cs_group_btn_active")}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2" aria-live="polite">
          <GroupList title={`${selected} can donate to`} icon={ArrowUpRight} groups={getCanDonateTo(selected)} />
          <GroupList title={`${selected} can receive from`} icon={ArrowDownLeft} groups={CAN_RECEIVE_FROM[selected]} />
        </div>

        <p className="mx-auto mt-6 flex max-w-4xl items-start gap-2 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-(--cs_primary_color)" />
          This guide covers red blood cell compatibility only. The hospital always tests and cross-matches blood
          before a transfusion.
        </p>
      </div>
    </section>
  );
};
