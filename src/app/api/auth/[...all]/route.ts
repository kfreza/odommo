import { toNextJsHandler } from "better-auth/next-js";
import { auth } from "@/lib/auth";
import { connectMongo } from "@/lib/mongodb";

const handlers = toNextJsHandler(auth);

// Reopen the Mongo client first in case a cold start left it closed
export const GET = async (request: Request) => {
  await connectMongo();
  return handlers.GET(request);
};

export const POST = async (request: Request) => {
  await connectMongo();
  return handlers.POST(request);
};
