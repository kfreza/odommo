import { UserAvatar } from "@/components/shared/UserAvatar";
import { ROLE_LABELS } from "@/config/dashboard-nav";
import type { UserStatus } from "@/constants";
import { cn } from "@/lib/utils";
import type { User } from "../users.types";
import { UserActions } from "./UserActions";

export const USER_STATUS_LABELS: Record<UserStatus, string> = { active: "Active", blocked: "Blocked" };

const UserStatusBadge = ({ status }: { status: UserStatus }) => (
  <span
    className={cn(
      "inline-block rounded-full px-2.5 py-1 text-xs font-semibold",
      status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800",
    )}
  >
    {USER_STATUS_LABELS[status]}
  </span>
);

type UserTableProps = {
  users: User[];
  // Admins cannot change themselves, so their own row has no menu
  currentUserId: string;
};

// A table when there is room for it, cards when there is not (measured on the container, not the screen)
export const UserTable = ({ users, currentUserId }: UserTableProps) => {
  const renderActions = (user: User) =>
    user.id === currentUserId ? <span className="text-xs font-semibold">You</span> : <UserActions user={user} />;

  return (
    <div className="@container">
      <div className="hidden overflow-x-auto rounded-2xl border border-(--cs_border_color) bg-(--cs_card_color) @3xl:block">
        <table className="cs_table">
          <thead>
            <tr>
              <th scope="col">User</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="*:align-middle">
                <td>
                  <div className="flex items-center gap-3">
                    <UserAvatar name={user.name} image={user.image} />
                    <span className="font-semibold text-(--cs_heading_color)">{user.name}</span>
                  </div>
                </td>
                <td className="break-all">{user.email}</td>
                <td>
                  <span className="cs_role_badge">{ROLE_LABELS[user.role]}</span>
                </td>
                <td>
                  <UserStatusBadge status={user.status} />
                </td>
                <td>{renderActions(user)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="grid gap-4 @xl:grid-cols-2 @3xl:hidden">
        {users.map((user) => (
          <li key={user.id} className="cs_card gap-4 p-5">
            <div className="flex items-start gap-3">
              <UserAvatar name={user.name} image={user.image} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold break-words text-(--cs_heading_color)">{user.name}</p>
                <p className="text-xs break-all">{user.email}</p>
              </div>
              {renderActions(user)}
            </div>
            <div className="mt-auto flex gap-2">
              <span className="cs_role_badge py-1">{ROLE_LABELS[user.role]}</span>
              <UserStatusBadge status={user.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
