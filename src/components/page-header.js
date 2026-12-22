export function PageHeader({ title, text }) {
  return (
    <div className="border-b bg-primary/5">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {text && <p className="mt-2 max-w-2xl text-muted-foreground">{text}</p>}
      </div>
    </div>
  );
}
