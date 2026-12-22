"use client";

import { useState } from "react";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { date } from "@/lib/status";

export function Profile() {
  const { data } = authClient.useSession();
  const [message, setMessage] = useState({ text: "", ok: false });
  const [busy, setBusy] = useState(false);
  const user = data?.user;
  if (!user) return <p className="text-muted-foreground">Loading…</p>;

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const { error } = await authClient.updateUser(Object.fromEntries(new FormData(event.currentTarget)));
    setBusy(false);
    setMessage(error ? { text: error.message || "Could not save.", ok: false } : { text: "Profile updated.", ok: true });
  }

  return (
    <>
      <h1 className="text-2xl font-bold">My profile</h1>
      <p className="text-sm text-muted-foreground"><span className="capitalize">{user.role}</span> since {date(user.createdAt)}</p>
      <form onSubmit={submit} className="max-w-lg space-y-4 rounded-2xl border p-5">
        <Field label="Full name" name="name" required defaultValue={user.name} />
        <Field label="Email address" type="email" value={user.email} readOnly disabled />
        <Field label="Phone number" name="phone" type="tel" required defaultValue={user.phone || ""} />
        <Field label="Address" name="address" maxLength={300} defaultValue={user.address || ""} />
        {message.text && <p role="status" className={`text-sm ${message.ok ? "text-primary" : "text-destructive"}`}>{message.text}</p>}
        <Button type="submit" disabled={busy}>Save changes</Button>
      </form>
    </>
  );
}
