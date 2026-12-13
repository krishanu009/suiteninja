export function SectionHero({ title, lede }: { title: string; lede?: string }) {
  return (
    <header className="section-hero">
      <p className="section-kicker">Notes</p>
      <h1>{title}</h1>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  );
}
