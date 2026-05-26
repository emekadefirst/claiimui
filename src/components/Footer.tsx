const links = ["Privacy", "Terms", "Contact", "Instagram"];

export default function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-16 py-10 md:py-14 border-t border-black/10 grid grid-cols-1 md:grid-cols-3 items-center gap-8">

      {/* Left */}
      <div className="flex flex-col gap-2">
        <a href="#" className="font-[family-name:var(--font-playfair)] text-lg tracking-tight text-[var(--color-ink)] no-underline">
          claiim<span className="text-[var(--color-ember)]">.</span>
        </a>
        <p className="text-[0.8125rem] text-[var(--color-muted)] font-light leading-[1.6] max-w-[260px]">
          Where sponsorship feeds people and builds culture.
        </p>
      </div>

      {/* Center */}
      <p className="text-xs text-[var(--color-muted)] tracking-wide text-center">
        © 2025 claiim
      </p>

      {/* Right */}
      <div className="flex gap-8 md:justify-end flex-wrap">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="text-[0.8125rem] font-normal text-[var(--color-muted)] no-underline transition-colors duration-200 hover:text-[var(--color-ink)]"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
