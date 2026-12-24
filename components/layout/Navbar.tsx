"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, ShoppingBag } from "lucide-react";
import { CAFE } from "@/lib/config";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery", visibility: "hidden min-[380px]:inline-flex" },
  { href: "/contact", label: "Contact", visibility: "hidden min-[480px]:inline-flex" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#eadbc4] bg-[#fffaf0]/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Link href="/" className="flex min-w-0 items-center gap-1.5 text-[#4a2d19] sm:gap-2">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#6b4226] text-[#fff8e7] sm:size-9">
            <Coffee aria-hidden="true" size={19} />
          </span>
          <span className="min-w-0">
            <span className="block font-serif text-base font-bold leading-tight">
              {CAFE.name}
            </span>
            <span className="hidden text-[10px] font-medium tracking-wide text-[#9b724e] min-[380px]:block">
              {CAFE.tagline}
            </span>
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-0 sm:gap-1">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-1.5 py-2 text-[11px] font-semibold transition min-[380px]:px-2 min-[380px]:text-xs sm:px-4 sm:text-sm",
                  link.visibility,
                  active
                    ? "bg-[#6b4226] text-white"
                    : "text-[#60452f] hover:bg-[#f1e5d3]",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/order"
            aria-current={pathname.startsWith("/order") ? "page" : undefined}
            className={cn(
              "ml-1 inline-flex min-h-9 items-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition sm:ml-2 sm:min-h-10 sm:gap-2 sm:px-4 sm:text-sm",
              pathname.startsWith("/order")
                ? "bg-[#6b4226] text-white"
                : "bg-[#e6b849] text-[#402516] hover:bg-[#f0ca6c]",
            )}
          >
            <ShoppingBag aria-hidden="true" size={15} />
            Order
          </Link>
        </div>
      </nav>
    </header>
  );
}
