import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

// The placeholder keeps `next build` working before MONGODB_URI is set; queries need a real one.
const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017", {
  serverSelectionTimeoutMS: 5000,
});
const db = client.db(process.env.MONGODB_DB || "dumpster");

export const auth = betterAuth({
  // Transactions need a replica set, so leave the client out to support a plain local MongoDB.
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  user: {
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "household", input: true },
    },
  },
  hooks: {
    // People may only pick household or business. Admins are set with `npm run make-admin`.
    before: createAuthMiddleware(async (ctx) => {
      if (!["/sign-up/email", "/update-user"].includes(ctx.path)) return;
      const role = ctx.body?.role;
      const allowed = role === undefined || (ctx.path === "/sign-up/email" && ["household", "business"].includes(role));
      if (!allowed) throw new APIError("BAD_REQUEST", { message: "Invalid account type." });
    }),
  },
  plugins: [
    jwt({
      jwt: {
        expirationTime: "15m",
        definePayload: ({ user }) => ({ name: user.name, email: user.email, role: user.role }),
      },
    }),
    nextCookies(),
  ],
});
