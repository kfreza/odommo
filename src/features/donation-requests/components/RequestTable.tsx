import { StatusBadge } from "@/components/shared/StatusBadge";
import { UrgencyBadge } from "@/components/shared/UrgencyBadge";
import { formatDate, formatTime } from "@/lib/date";
import type { DonationRequest } from "../donation-requests.types";
import { RowActions, StatusActions } from "./RequestActions";

type RequestTableProps = {
  requests: DonationRequest[];
  canManage: boolean;
  // For the donor: shows who to contact instead of the donor, and no Done or Cancel
  isDonorView?: boolean;
};

const PersonInfo = ({ name, email }: { name: string; email: string }) => (
  <>
    <p className="font-medium text-(--cs_heading_color)">{name}</p>
    <p className="text-xs break-all">{email}</p>
  </>
);

// Used on the dashboard home, "my requests", "my donations" and "all requests" pages.
// A table when there is room for it, cards when there is not (measured on the container, not the screen).
export const RequestTable = ({ requests, canManage, isDonorView = false }: RequestTableProps) => {
  const personLabel = isDonorView ? "Requester" : "Donor";
  const getPerson = ({ requesterName, requesterEmail, donor }: DonationRequest) =>
    isDonorView ? { name: requesterName, email: requesterEmail } : donor;

  return (
    <div className="@container">
      <div className="hidden overflow-x-auto rounded-2xl border border-(--cs_border_color) bg-(--cs_card_color) @4xl:block">
        <table className="cs_table">
          <thead>
            <tr>
              <th scope="col">Recipient</th>
              <th scope="col">Date and time</th>
              <th scope="col">Blood</th>
              <th scope="col">{personLabel}</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => {
              const person = getPerson(request);
              return (
                <tr key={request.id}>
                  <td>
                    <p className="font-semibold text-(--cs_heading_color)">{request.recipientName}</p>
                    <p className="text-xs">
                      {request.recipientUpazila}, {request.recipientDistrict}
                    </p>
                  </td>
                  <td className="whitespace-nowrap">
                    <p>{formatDate(request.donationDate)}</p>
                    <p className="text-xs">{formatTime(request.donationTime)}</p>
                  </td>
                  <td>
                    <span className="cs_blood_badge">{request.bloodGroup}</span>
                  </td>
                  <td>
                    {person ? <PersonInfo {...person} /> : <span aria-label="No donor yet">–</span>}
                  </td>
                  <td>
                    <div className="flex flex-col items-start gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        <StatusBadge status={request.status} />
                        <UrgencyBadge urgency={request.urgency} />
                      </div>
                      {!isDonorView && <StatusActions request={request} />}
                    </div>
                  </td>
                  <td>
                    <RowActions request={request} canManage={canManage} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-4 @2xl:grid-cols-2 @4xl:hidden">
        {requests.map((request) => {
          const person = getPerson(request);
          return (
            <li key={request.id} className="cs_card gap-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold break-words text-(--cs_heading_color)">{request.recipientName}</p>
                  <p className="text-xs">
                    {request.recipientUpazila}, {request.recipientDistrict}
                  </p>
                </div>
                <span className="cs_blood_badge">{request.bloodGroup}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <p>
                  {formatDate(request.donationDate)}, {formatTime(request.donationTime)}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <StatusBadge status={request.status} />
                  <UrgencyBadge urgency={request.urgency} />
                </div>
              </div>
              {person && (
                <div className="rounded-xl bg-(--cs_muted_bg) p-3 text-sm">
                  <p className="text-xs font-semibold uppercase">{personLabel}</p>
                  <PersonInfo {...person} />
                </div>
              )}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                <RowActions request={request} canManage={canManage} />
                {!isDonorView && <StatusActions request={request} />}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
