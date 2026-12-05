export function PageIntro({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-4xl text-navy">{title}</h1>
        {lede ? <p className="mt-3 max-w-3xl text-lg text-muted">{lede}</p> : null}
      </div>
    </header>
  );
}
