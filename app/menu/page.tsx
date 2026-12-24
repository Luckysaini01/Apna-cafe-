import { MenuGrid } from "@/components/menu/MenuGrid";
import { SiteShell } from "@/components/layout/SiteShell";
import Link from "next/link";
import { ArrowRight, Utensils } from "lucide-react";

export default function MenuPage() {
  return (
    <SiteShell>
      <main className="min-h-[70svh] bg-[#fff8e7]">
        <div className="mx-auto max-w-6xl px-4 pt-5 sm:px-6 sm:pt-7">
          <div className="flex flex-col gap-3 rounded-2xl border border-[#e8d6b8] bg-[#f5ead8] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#6b4226]"><Utensils aria-hidden="true" size={17} /></span>
              <div>
                <p className="text-sm font-bold text-[#402516]">Want to order from this menu?</p>
                <p className="mt-0.5 text-xs leading-5 text-[#806b56]">Choose Table 1, 2, 3, or 4, then add your favourites to the cart.</p>
              </div>
            </div>
            <Link href="/order" className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#402516] px-4 text-sm font-bold text-white transition hover:bg-[#6b4226]">
              Choose a table <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <MenuGrid />
      </main>
    </SiteShell>
  );
}
