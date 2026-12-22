const control = "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30";

export function Field({ label, as: Tag = "input", className = "", children, ...props }) {
  return (
    <label className={`block space-y-1 text-sm font-medium ${className}`}>
      <span>{label}</span>
      <Tag className={control} {...props}>{children}</Tag>
    </label>
  );
}
