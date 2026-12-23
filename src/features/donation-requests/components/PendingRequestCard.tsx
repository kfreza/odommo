import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { UrgencyBadge } from "@/components/shared/UrgencyBadge";
import { formatDate, formatTime } from "@/lib/date";
import type { PublicDonationRequest } from "../donation-requests.types";

export const PendingRequestCard = ({ request }: { request: PublicDonationRequest }) => {
  const details = [
    { icon: MapPin, text: `${request.recipientUpazila}, ${request.recipientDistrict}` },
    { icon: CalendarDays, text: formatDate(request.donationDate) },
    { icon: Clock, text: formatTime(request.donationTime) },
  ];

  return (
    <article className="cs_card">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-wide uppercase">Blood needed for</p>
          <h2 className="cs_card_title break-words">{request.recipientName}</h2>
        </div>
        <span className="cs_blood_badge">{request.bloodGroup}</span>
      </div>
      {request.urgency !== "normal" && (
        <div className="mt-3">
          <UrgencyBadge urgency={request.urgency} />
        </div>
      )}
      <ul className="mt-5 mb-6 space-y-2.5 text-sm">
        {details.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2.5">
            <Icon className="size-4 shrink-0 text-(--cs_primary_color)" />
            {text}
          </li>
        ))}
      </ul>
      <Link
        href={`/donation-requests/${request.id}`}
        className="cs_btn cs_btn_style_3 mt-auto w-full py-2.5"
        aria-label={`View the request for ${request.recipientName}`}
      >
        View <ArrowRight className="size-4" />
      </Link>
    </article>
  );
};
