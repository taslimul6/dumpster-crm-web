export const STATUSES = ["REQUESTED", "APPROVED", "ASSIGNED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "CANCELLED"];
export const CANCELLABLE = ["REQUESTED", "APPROVED", "ASSIGNED", "SCHEDULED"];
export const statusLabel = (status) => String(status).replaceAll("_", " ").toLowerCase();
export const taka = (value) => `৳${Number(value || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
export const date = (value) => (value ? new Date(value).toLocaleDateString("en-GB", { dateStyle: "medium" }) : "—");
export const SLOT_LABELS = { morning: "Morning (8–12)", afternoon: "Afternoon (12–4)", evening: "Evening (4–7)" };
