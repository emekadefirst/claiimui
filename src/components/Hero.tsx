const stats = [
  { number: "12k+", label: "Meals sponsored" },
  { number: "340",  label: "Partner restaurants" },
  { number: "89%",  label: "Claim rate per drop" },
  { number: "60s",  label: "Avg. time to claim" },
];

function ArrowRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="flex-1 flex flex-col px-6 md:px-12 lg:px-16 pt-16 md:pt-24 pb-16 md:pb-20">

      {/* Tag */}
      <div className="flex items-center gap-3 mb-10">
        <span className="inline-block w-6 h-px bg-[var(--color-ember)]" />
        <span className="text-xs font-medium tracking-[0.15em] uppercase text-[var(--color-ember)]">
          Sponsorship meets dining
        </span>
      </div>

      {/* Two-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-end flex-1">
        <h1 className="font-[family-name:var(--font-playfair)] text-[clamp(3.5rem,6vw,5.5rem)] font-normal leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)]">
          Free meals.<br />
          <em className="italic text-[var(--color-ember)]">Real</em><br />
          moments.
        </h1>

        <div className="flex flex-col justify-end pb-2">
          <p className="text-[1.0625rem] font-light leading-[1.7] text-[var(--color-muted)] max-w-[380px] mb-12">
            Brands, artists, and creators sponsor free meals at partner restaurants.
            Users race to claim them. Redeem with a QR code — or get it delivered.
          </p>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="bg-[var(--color-ink)] text-[var(--color-cream)] text-[0.9375rem] font-medium px-9 py-[0.875rem] no-underline transition-opacity duration-200 hover:opacity-75 tracking-wide"
            >
              Claim a meal
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-sm font-normal text-[var(--color-muted)] no-underline transition-colors duration-200 hover:text-[var(--color-ink)] group"
            >
              Sponsor a drop
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight />
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-12 mt-20 pt-12 border-t border-black/10">
        {stats.map(({ number, label }) => (
          <div key={label} className="flex flex-col gap-1.5">
            <span className="font-[family-name:var(--font-playfair)] text-[2rem] font-normal tracking-[-0.03em] text-[var(--color-ink)]">
              {number}
            </span>
            <span className="text-[0.8125rem] font-normal text-[var(--color-muted)] tracking-wide">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
