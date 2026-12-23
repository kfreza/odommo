"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, Hospital, Mail, MapPin, UserRound } from "lucide-react";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { UrgencyBadge } from "@/components/shared/UrgencyBadge";
import { formatDate, formatTime } from "@/lib/date";
import { useDonationRequest } from "../hooks/useDonationRequests";
import { DonateDialog } from "./DonateDialog";
import { RequestLoadState } from "./RequestLoadState";

type RequestDetailsProps = {
  id: string;
  user: { id: string; name: string; email: string };
};

const PersonInfo = ({ title, name, email }: { title: string; name: string; email: string }) => (
  <div className="rounded-xl bg-(--cs_muted_bg) p-4">
    <h2 className="text-xs font-semibold tracking-wide uppercase">{title}</h2>
    <p className="mt-2 flex items-center gap-2 font-semibold text-(--cs_heading_color)">
      <UserRound className="size-4 shrink-0" /> {name}
    </p>
    <a
      href={`mailto:${email}`}
      className="mt-1 flex items-center gap-2 text-sm break-all hover:text-(--cs_primary_color)"
    >
      <Mail className="size-4 shrink-0" /> {email}
    </a>
  </div>
);

export const RequestDetails = ({ id, user }: RequestDetailsProps) => {
  const { data: request, error, refetch } = useDonationRequest(id);

  if (!request) return <RequestLoadState error={error} retry={refetch} />;

  const isOwner = request.requesterId === user.id;
  const facts = [
    { icon: Hospital, label: "Hospital", value: request.hospitalName },
    { icon: MapPin, label: "Location", value: `${request.recipientUpazila}, ${request.recipientDistrict}` },
    { icon: MapPin, label: "Full address", value: request.fullAddress },
    { icon: CalendarDays, label: "Date", value: formatDate(request.donationDate) },
    { icon: Clock, label: "Time", value: formatTime(request.donationTime) },
  ];

  return (
    <div className="mx-auto w-full max-w-3xl">
      <Link href="/donation-requests" className="mb-6 inline-flex items-center gap-2 text-sm font-medium">
        <ArrowLeft className="size-4" /> All donation requests
      </Link>

      <article className="cs_card h-auto gap-7 p-6 sm:p-8">
        <header className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <StatusBadge status={request.status} />
              <UrgencyBadge urgency={request.urgency} />
            </div>
            <h1 className="mt-3 font-heading text-2xl font-bold break-words text-(--cs_heading_color) md:text-3xl">
              {request.recipientName} needs blood
            </h1>
          </div>
          <span className="cs_blood_badge px-4 py-2 text-xl">{request.bloodGroup}</span>
        </header>

        <dl className="grid gap-5 sm:grid-cols-2">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-3">
              <Icon className="mt-0.5 size-5 shrink-0 text-(--cs_primary_color)" />
              <div className="min-w-0">
                <dt className="text-xs">{label}</dt>
                <dd className="font-medium break-words text-(--cs_heading_color)">{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <section>
          <h2 className="text-xs font-semibold tracking-wide uppercase">Message</h2>
          <p className="mt-2 break-words whitespace-pre-line text-(--cs_heading_color)">{request.requestMessage}</p>
        </section>

        <div className="grid gap-4 sm:grid-cols-2">
          <PersonInfo title="Requested by" name={request.requesterName} email={request.requesterEmail} />
          {request.donor && <PersonInfo title="Donor" name={request.donor.name} email={request.donor.email} />}
        </div>

        {request.status === "pending" &&
          (isOwner ? (
            <p className="text-sm">
              This is your own request, so you cannot donate to it.{" "}
              <Link
                href={`/dashboard/edit-donation-request/${request.id}`}
                className="font-semibold text-(--cs_primary_color) hover:underline"
              >
                Edit it
              </Link>
            </p>
          ) : (
            <DonateDialog request={request} donor={user} />
          ))}
      </article>
    </div>
  );
};
