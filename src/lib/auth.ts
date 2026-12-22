import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { donorDetailsSchema, passwordSchema } from "@/features/auth/auth.schema";
import { db, mongoClient } from "@/lib/mongodb";

export const auth = betterAuth({
  database: mongodbAdapter(db, { client: mongoClient }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  user: {
    additionalFields: {
      // input: false → values sent at sign-up are ignored; only the admin API changes these
      role: { type: "string", required: false, defaultValue: "donor", input: false },
      status: { type: "string", required: false, defaultValue: "active", input: false },
      bloodGroup: { type: "string", required: true },
      district: { type: "string", required: true },
      upazila: { type: "string", required: true },
    },
  },

  // Profile changes go through PATCH /api/users/me on the Express server, which validates them
  disabledPaths: ["/update-user"],

  databaseHooks: {
    user: {
      create: {
        // The form checks this too, but a request can be sent without the form
        before: async (user) => {
          const result = donorDetailsSchema.safeParse(user);
          if (!result.success) {
            throw new APIError("BAD_REQUEST", { message: result.error.issues[0].message });
          }
          return { data: { ...user, ...result.data } };
        },
      },
    },
  },

  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const result = passwordSchema.safeParse(ctx.body?.password);
      if (!result.success) {
        throw new APIError("BAD_REQUEST", { message: result.error.issues[0].message });
      }
    }),
  },

  plugins: [nextCookies()], // keep last
});

export type Session = typeof auth.$Infer.Session;
