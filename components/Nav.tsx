"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon, { type IconName } from "./Icon";

const LINKS: { href: string; label: string; short: string; icon: IconName; mobile?: boolean }[] = [
  { href: "/", label: "Panoramica", short: "Home", icon: "grid", mobile: true },
  { href: "/catalogo", label: "Catalogo", short: "Catalogo", icon: "shirt", mobile: true },
  { href: "/consigliati", label: "Consigliati", short: "Consigli", icon: "list", mobile: true },
  { href: "/wishlist", label: "Wishlist", short: "Wishlist", icon: "heart", mobile: true },
  { href: "/armadio", label: "Il mio armadio", short: "Armadio", icon: "check", mobile: true },
  { href: "/guida", label: "Guida alla qualità", short: "Guida", icon: "book" },
  { href: "/dove-e-quando", label: "Dove e quando", short: "Dove", icon: "calendar" },
];

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path.startsWith(href));

export default function Nav() {
  const path = usePathname();
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-[#eef0f4]/90 backdrop-blur-md">
        <div className="page flex h-16 items-center justify-between gap-6">
          <Link href="/" className="font-display text-[19px] font-bold tracking-[-0.03em] text-ink emboss">
            Vestiti<span className="text-accent">.</span>
          </Link>
          <nav aria-label="Sezioni" className="ml-auto hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const on = isActive(path, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={`btn btn-sm ${on ? "is-on" : ""}`}
                  style={on ? undefined : { boxShadow: "none", background: "transparent" }}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <nav aria-label="Sezioni" className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
        <ul className="raised flex items-center justify-between gap-1 p-1.5" style={{ borderRadius: 20 }}>
          {LINKS.filter((l) => l.mobile).map((l) => {
            const on = isActive(path, l.href);
            return (
              <li key={l.href} className="flex-1">
                <Link
                  href={l.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold ${on ? "sunk text-accent" : "text-body"}`}
                >
                  <Icon name={l.icon} size={20} />
                  {l.short}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
