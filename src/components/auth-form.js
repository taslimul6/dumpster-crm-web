"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export function AuthForm({ mode }) {
  const register = mode === "register";
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const { data, error } = register
      ? await authClient.signUp.email(values)
      : await authClient.signIn.email(values);
    setBusy(false);
    if (error) return setError(error.message || "Could not sign you in. Please try again.");
    router.push(data.user.role === "admin" ? "/admin" : "/dashboard");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-bold">{register ? "Create your account" : "Welcome back"}</h1>
      <form onSubmit={submit} method="post" className="mt-6 space-y-4">
        {register && (
          <>
            <Field label="Full name or business name" name="name" required autoComplete="name" />
            <Field label="Account type" name="role" as="select" defaultValue="household">
              <option value="household">Household</option>
              <option value="business">Business</option>
            </Field>
          </>
        )}
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Password" name="password" type="password" required minLength={8}
          autoComplete={register ? "new-password" : "current-password"} />
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={busy}>
          {busy ? "Please wait…" : register ? "Register" : "Login"}
        </Button>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">
        {register ? "Already have an account? " : "New here? "}
        <Link href={register ? "/login" : "/register"} className="text-primary underline">{register ? "Login" : "Register"}</Link>
      </p>
    </div>
  );
}
