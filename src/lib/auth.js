import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { PHONE_PATTERN } from "@/lib/roles";

// The placeholder keeps `next build` working before MONGODB_URI is set; queries need a real one.
const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017", {
  serverSelectionTimeoutMS: 15000,
});
const db = client.db(process.env.MONGODB_DB || "dumpster");

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;

export const auth = betterAuth({
  // Transactions need a replica set, so leave the client out to support a plain local MongoDB.
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders:
    GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET
      ? { google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET } }
      : {},
  user: {
    additionalFields: {
      // `input: false` means no sign-up or profile update can set the role.
      role: { type: "string", required: false, defaultValue: "customer", input: false },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
      active: { type: "boolean", required: false, defaultValue: true, input: false },
    },
  },
  databaseHooks: {
    session: {
      create: {
        // Deactivated accounts cannot sign in.
        before: async (session, ctx) => {
          const user = await ctx?.context.internalAdapter.findUserById(session.userId);
          if (user?.active === false) throw new APIError("FORBIDDEN", { message: "Your account is deactivated." });
        },
      },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // A serverless instance whose first connection failed keeps a closed client, so reconnect here.
      await client.connect();
      const signUp = ctx.path === "/sign-up/email";
      if (!signUp && ctx.path !== "/update-user") return;
      const { name, phone, address, image } = ctx.body || {};
      // Photos are saved only through the API, which checks their type and size.
      if (image !== undefined) throw new APIError("BAD_REQUEST", { message: "Upload the photo from your dashboard." });
      if (address !== undefined && String(address).length > 300) {
        throw new APIError("BAD_REQUEST", { message: "The address is too long." });
      }
      if ((signUp || name !== undefined) && !String(name || "").trim()) {
        throw new APIError("BAD_REQUEST", { message: "Full name is required." });
      }
      if ((signUp || phone !== undefined) && !PHONE_PATTERN.test(String(phone || ""))) {
        throw new APIError("BAD_REQUEST", { message: "Enter a valid phone number." });
      }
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
