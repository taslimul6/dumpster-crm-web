"use client";

import { useState } from "react";
import Image from "next/image";
import { api } from "@/lib/api";
import { shrinkImage } from "@/lib/image";

// Profile photo. Clicking it uploads a new one.
export function Avatar({ user }) {
  const [busy, setBusy] = useState(false);

  async function choose(file) {
    if (!file) return;
    setBusy(true);
    try {
      await api("/profile/image", { method: "PATCH", body: { image: await shrinkImage(file) } });
      window.location.reload();
    } catch (err) {
      setBusy(false);
      window.alert(err.message);
    }
  }

  return (
    <label title="Change profile photo" className="relative grid size-10 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-primary font-bold uppercase text-primary-foreground focus-within:ring-2">
      {user.image ? <Image src={user.image} alt="" width={40} height={40} unoptimized className="size-10 object-cover" /> : user.name.charAt(0)}
      {busy && <span role="status" aria-label="Uploading" className="absolute inset-2 animate-spin rounded-full border-2 border-white border-t-transparent" />}
      <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label="Upload profile photo" disabled={busy}
        onChange={(e) => choose(e.target.files[0])} />
    </label>
  );
}
