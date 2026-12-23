import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { PATH_HEADER, type Role, type UserStatus } from "@/constants";
import { auth } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: Role;
  status: UserStatus;
};

// Server only. Reads the session from the database, once per request.
export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const requestHeaders = await headers();
  await connectMongo();

  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) return null;

  const { id, name, email, image, role, status } = session.user;
  return {
    id,
    name,
    email,
    image: image ?? null,
    role: (role ?? "donor") as Role,
    status: (status ?? "active") as UserStatus,
  };
});

// Call at the top of every private page. A layout check alone is not enough:
// layouts do not run again when moving between pages.
export const requireSession = async (): Promise<SessionUser> => {
  const user = await getSessionUser();
  if (!user) {
    const path = (await headers()).get(PATH_HEADER);
    redirect(path ? `/login?redirect=${encodeURIComponent(path)}` : "/login");
  }
  return user;
};

// For pages only some roles may open; everyone else goes to their dashboard home.
// The Express API checks the role again for every request.
export const requireRole = async (...roles: Role[]): Promise<SessionUser> => {
  const user = await requireSession();
  if (!roles.includes(user.role)) redirect("/dashboard");
  return user;
};
