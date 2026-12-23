import { CalendarClock, CircleCheck, Mail, MapPin } from "lucide-react";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { formatDate } from "@/lib/date";
import type { Donor } from "../search.types";

export const DonorCard = ({ donor }: { donor: Donor }) => {
  return (
    <article className="cs_card gap-4">
      <div className="flex items-center gap-4">
        <UserAvatar name={donor.name} image={donor.image} className="size-14 text-lg" />
        <h3 className="cs_card_title min-w-0 flex-1 break-words">{donor.name}</h3>
        <span className="cs_blood_badge">{donor.bloodGroup}</span>
      </div>
      <p className="flex items-center gap-2.5 text-sm">
        <MapPin className="size-4 shrink-0 text-(--cs_primary_color)" /> {donor.upazila}, {donor.district}
      </p>
      <p className="flex items-center gap-2.5 text-sm">
        {donor.nextDonationDate ? (
          <>
            <CalendarClock className="size-4 shrink-0 text-amber-700" /> Can donate from{" "}
            {formatDate(donor.nextDonationDate)}
          </>
        ) : (
          <>
            <CircleCheck className="size-4 shrink-0 text-green-700" /> Can donate now
          </>
        )}
      </p>
      {donor.email && (
        <a
          href={`mailto:${donor.email}`}
          className="mt-auto flex items-center gap-2.5 text-sm break-all hover:text-(--cs_primary_color)"
        >
          <Mail className="size-4 shrink-0 text-(--cs_primary_color)" /> {donor.email}
        </a>
      )}
    </article>
  );
};
