import Link from "next/link";

const navItems = [
  { href: "/", label: "Order" },
  { href: "/staff/orders", label: "Staff" },
  { href: "/admin/dashboard", label: "Admin" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-red-950/40 bg-[#171717]/95 text-white backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Pizza shop home">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-base font-black text-primary-foreground ring-2 ring-accent">
            PG
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-wide">Pizza Guys</span>
            <span className="block text-xs text-white/65">Delivery & collection</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-white/75 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
