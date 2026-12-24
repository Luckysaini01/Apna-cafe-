import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3, Heart, Leaf, PackageCheck } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Bestsellers } from "@/components/shared/Bestsellers";
import { Hero } from "@/components/shared/Hero";

export default function Home() {
  return (
    <SiteShell>
      <main>
        <Hero />
        <section aria-label="Cafe highlights" className="border-y border-[#eadbc4] bg-white/70">
          <div className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-[#eadbc4] px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
            <div className="flex items-center gap-3 py-4 sm:px-5 sm:first:pl-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6eddb] text-[#6b4226]"><PackageCheck aria-hidden="true" size={19} /></span>
              <div><p className="text-sm font-bold text-[#402516]">Easy online ordering</p><p className="mt-0.5 text-xs text-[#806b56]">Pick your favourites in a few taps</p></div>
            </div>
            <div className="flex items-center gap-3 py-4 sm:px-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6eddb] text-[#6b4226]"><Heart aria-hidden="true" size={19} /></span>
              <div><p className="text-sm font-bold text-[#402516]">Made with care</p><p className="mt-0.5 text-xs text-[#806b56]">Fresh, vegetarian comfort food</p></div>
            </div>
            <div className="flex items-center gap-3 py-4 sm:px-5 sm:last:pr-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f6eddb] text-[#6b4226]"><Clock3 aria-hidden="true" size={19} /></span>
              <div><p className="text-sm font-bold text-[#402516]">Made when you order</p><p className="mt-0.5 text-xs text-[#806b56]">Fresh from our kitchen to you</p></div>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 pb-2 pt-14 sm:px-6 sm:pt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a06a3f]">What sounds good?</p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-[#402516] sm:text-4xl">Find your kind of comfort</h2>
            </div>
            <Link href="/menu" className="hidden items-center gap-2 pb-1 text-sm font-bold text-[#6b4226] hover:text-[#402516] sm:inline-flex">All menu <ArrowRight aria-hidden="true" size={16} /></Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              { title: "Chai break", note: "A little warmth in every cup", src: "/menu/chai.jpg", tone: "bg-[#f0dfc0]" },
              { title: "Momo mood", note: "Steamed, fried, shared", src: "/menu/momos-assorted.jpg", tone: "bg-[#e7c6a6]" },
              { title: "Pizza party", note: "One more slice? Always.", src: "/menu/pizza-paneer.jpg", tone: "bg-[#d8d6b8]" },
            ].map((category) => (
              <Link key={category.title} href="/order" className={`group relative isolate flex min-h-44 items-end overflow-hidden rounded-2xl p-5 text-white shadow-sm sm:min-h-52 ${category.tone}`}>
                <Image src={category.src} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#25140c]/80 via-[#25140c]/15 to-transparent" />
                <div className="flex w-full items-end justify-between gap-3">
                  <div><h3 className="font-serif text-2xl font-bold">{category.title}</h3><p className="mt-1 text-xs text-white/85">{category.note}</p></div>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/50 bg-white/15 transition group-hover:bg-white group-hover:text-[#402516]"><ArrowRight aria-hidden="true" size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <Bestsellers />
        <section className="px-4 pb-14 sm:px-6 sm:pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] bg-[#402516] px-6 py-10 text-[#fff8e7] sm:px-10 sm:py-12">
            <div aria-hidden="true" className="absolute -right-14 -top-28 size-72 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -right-4 -top-16 size-52 rounded-full border border-white/10" />
            <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#f0ca6c]"><Leaf aria-hidden="true" size={15} />Fresh, veg, and made with care</p>
                <h2 className="mt-3 max-w-xl font-serif text-3xl font-bold sm:text-4xl">Your next favourite is waiting.</h2>
                <p className="mt-2 max-w-lg text-sm leading-6 text-white/70">Gather your cravings, find your comfort, and let us make it fresh.</p>
              </div>
              <Link href="/menu" className="inline-flex min-h-12 shrink-0 items-center gap-3 rounded-full bg-[#e6b849] px-5 font-bold text-[#402516] transition hover:bg-[#f0ca6c]">
                Explore the menu <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
