const items = [
  "Brands", "Influencers", "Artists", "Free meals",
  "QR redeem", "Drop events", "Delivery", "Real visibility",
];

export default function Marquee() {
  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-t border-b border-black/10 py-[1.1rem] bg-[var(--color-ink)]" aria-hidden="true">
      <div className="flex gap-12 w-max animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-5 text-xs font-medium tracking-[0.14em] uppercase text-[var(--color-cream)] whitespace-nowrap opacity-70">
            {item}
            <span className="w-1 h-1 rounded-full bg-[var(--color-ember)] inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}
