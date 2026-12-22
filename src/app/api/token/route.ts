import { headers } from "next/headers";
import jwt from "jsonwebtoken";
import { auth } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";

const TOKEN_TTL_SECONDS = 60 * 60; // 1 hour

const noStore = { "Cache-Control": "no-store" };

// GET /api/token → short-lived JWT for the Express API, for the logged-in user only.
// It carries just the email; Express reads the role and status from the database.
export const GET = async () => {
  const requestHeaders = await headers();
  await connectMongo();

  const session = await auth.api.getSession({ headers: requestHeaders });
  if (!session) {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401, headers: noStore });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    console.error("JWT_SECRET is not set");
    return Response.json({ success: false, message: "Server is not configured" }, { status: 500, headers: noStore });
  }

  const token = jwt.sign({ email: session.user.email }, secret, {
    algorithm: "HS256",
    expiresIn: TOKEN_TTL_SECONDS,
  });

  return Response.json(
    { success: true, token, expiresAt: Date.now() + TOKEN_TTL_SECONDS * 1000 },
    { headers: noStore },
  );
};
