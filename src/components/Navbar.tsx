export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-6 md:px-12 lg:px-16 md:py-8 border-b border-black/10">
      <a href="#" className="font-[family-name:var(--font-playfair)] text-2xl tracking-tight text-[var(--color-ink)] no-underline">
        claiim<span className="text-[var(--color-ember)]">.</span>
      </a>

      <ul className="hidden md:flex gap-10 list-none">
        {["For Brands", "For Restaurants", "Creators"].map((item) => (
          <li key={item}>
            <a
              href="#"
              className="text-sm font-normal text-[var(--color-muted)] no-underline tracking-wide transition-colors duration-200 hover:text-[var(--color-ink)]"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="#"
        className="text-sm font-medium text-[var(--color-ink)] border border-[var(--color-ink)] px-5 py-2 no-underline transition-all duration-200 hover:bg-[var(--color-ink)] hover:text-[var(--color-cream)]"
      >
        Get early access
      </a>
    </nav>
  );
}
