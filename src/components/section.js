export function Section({ title, text, tinted, children }) {
  return (
    <section className={tinted ? "bg-muted/50" : undefined}>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          {text && <p className="mt-2 text-muted-foreground">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
