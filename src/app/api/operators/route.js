import { auth } from "@/lib/auth";
import { PHONE_PATTERN, ROLES } from "@/lib/roles";

const fail = (error, status = 400) => Response.json({ error }, { status });

// Only an admin can create operator accounts. The new operator is not signed in here.
export async function POST(request) {
  if (request.headers.get("origin") !== new URL(process.env.BETTER_AUTH_URL || request.url).origin) {
    return fail("Request not allowed.", 403);
  }
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) return fail("Please log in.", 401);
  if (session.user.role !== ROLES.admin) return fail("Admin access only.", 403);

  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const password = String(body.password || "");
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return fail("Full name and a valid email are required.");
  if (!PHONE_PATTERN.test(phone)) return fail("Enter a valid phone number.");
  if (password.length < 8 || password.length > 128) return fail("Password must be 8 to 128 characters.");

  const ctx = await auth.$context;
  if (await ctx.internalAdapter.findUserByEmail(email)) return fail("This email is already registered.", 409);

  const hash = await ctx.password.hash(password);
  const user = await ctx.internalAdapter.createUser(
    { name, email, phone, role: ROLES.operator, emailVerified: false },
    { method: "email-password" },
  );
  await ctx.internalAdapter.linkAccount({
    userId: user.id, providerId: "credential", accountId: user.id, password: hash,
  });
  return Response.json({ ok: true }, { status: 201 });
}
