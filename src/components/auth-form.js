"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { homeFor } from "@/lib/roles";

export function AuthForm({ mode }) {
  const register = mode === "register";
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  // Google sends people back with ?error=... when sign-in fails.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("error")) {
      Promise.resolve().then(() => setError("Google sign-in failed. Try again or use email and password."));
    }
  }, []);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const { data, error } = register
      ? await authClient.signUp.email(values)
      : await authClient.signIn.email(values);
    if (error) {
      setBusy(false);
      return setError(error.message || "Something went wrong. Please try again.");
    }
    setSuccess(register ? "Account created. Redirecting…" : "Login successful. Redirecting…");
    // A full page load so the server-side route protection sees the new session.
    window.location.assign(homeFor(data.user.role));
  }

  async function google() {
    setError("");
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/login",
      errorCallbackURL: "/login?error=google",
    });
    if (error) setError(error.status === 404 ? "Google login is not set up yet." : error.message);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <h1 className="text-2xl font-bold">{register ? "Create your account" : "Welcome back"}</h1>
        <form onSubmit={submit} method="post" className="mt-6 space-y-4">
          {register && <Field label="Full name" name="name" required autoComplete="name" />}
          <Field label="Email address" name="email" type="email" required autoComplete="email" />
          {register && (
            <Field label="Phone number" name="phone" type="tel" required autoComplete="tel"
              pattern="\+?[0-9 \-]{7,15}" title="7 to 15 digits" />
          )}
          <Field label="Password" name="password" type="password" required minLength={8}
            autoComplete={register ? "new-password" : "current-password"} />
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {success && <p role="status" className="text-sm text-primary">{success}</p>}
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {busy ? "Please wait…" : register ? "Register" : "Login"}
          </Button>
        </form>
        <Button variant="outline" size="lg" className="mt-3 w-full" onClick={google} disabled={busy}>
          Continue with Google
        </Button>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {register ? "Already have an account? " : "New here? "}
          <Link href={register ? "/login" : "/register"} className="text-primary underline">
            {register ? "Login" : "Register"}
          </Link>
        </p>
      </div>
    </div>
  );
}
