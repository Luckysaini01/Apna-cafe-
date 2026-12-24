import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Leaf } from "lucide-react";
import { CAFE } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fff8e7]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-44 size-[34rem] rounded-full border border-[#eadbc4]/70" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 size-[22rem] rounded-full border border-[#eadbc4]/70" />
      <div className="mx-auto grid min-h-[38rem] max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:py-20">
        <div className="relative z-10 max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#e7d5b8] bg-white/70 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#75502f] shadow-sm">
            <Leaf aria-hidden="true" size={14} className="text-[#66844c]" />
            Pure veg · freshly made
          </p>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.34em] text-[#a06a3f]">
            {CAFE.tagline}
          </p>
          <h1 className="mt-3 font-serif text-[3.5rem] font-bold leading-[0.98] tracking-[-0.045em] text-[#402516] sm:text-7xl">
            Good food.<br />
            <span className="text-[#a45c32]">Apne</span> people.
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-[#755b45] sm:text-lg">
            Chai ki chuski, garma-garam momos, and a little more time together.
            Your neighbourhood adda is just a few clicks away.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/order"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#402516] px-6 text-sm font-bold text-[#fff8e7] shadow-[0_10px_24px_rgba(64,37,22,0.18)] transition hover:-translate-y-0.5 hover:bg-[#6b4226]"
            >
              Choose table & order
              <span className="flex size-7 items-center justify-center rounded-full bg-[#e6b849] text-[#402516] transition group-hover:translate-x-0.5">
                <ArrowRight aria-hidden="true" size={15} />
              </span>
            </Link>
            <Link
              href="/gallery"
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-bold text-[#6b4226] transition hover:bg-[#f1e5d3]"
            >
              Take a look <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="mt-9 flex items-center gap-3 text-xs font-semibold text-[#806b56]">
            <span className="flex -space-x-2" aria-hidden="true">
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#fff8e7] bg-[#e8c790] text-sm">☕</span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#fff8e7] bg-[#e2a778] text-sm">🥟</span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#fff8e7] bg-[#b5c28d] text-sm">🍕</span>
            </span>
            <span>Little treats, big adda energy</span>
          </div>
        </div>

        <div className="relative mx-auto aspect-[1.08/1] w-full max-w-[33rem] lg:mr-0">
          <div className="absolute inset-[5%_4%_4%_10%] rotate-[-5deg] rounded-[2.4rem] bg-[#e6b849]" />
          <div className="absolute inset-[2%_7%_8%_6%] rotate-[3deg] overflow-hidden rounded-[2.2rem] border-[7px] border-white bg-[#eadbc4] shadow-[0_28px_70px_rgba(64,37,22,0.2)]">
            <Image
              src="/menu/momos-assorted.jpg"
              alt="A shareable plate of Apna Cafe momos"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 530px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#25140c]/55 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white sm:bottom-7 sm:left-7 sm:right-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f4d476]">Made for sharing</p>
                <p className="mt-1 font-serif text-2xl font-bold sm:text-3xl">Momo moments</p>
              </div>
              <span className="mb-1 grid size-10 place-items-center rounded-full bg-white/20 backdrop-blur"><ArrowDown aria-hidden="true" size={18} /></span>
            </div>
          </div>
          <div className="absolute -left-1 bottom-[7%] w-[39%] -rotate-6 overflow-hidden rounded-2xl border-4 border-[#fff8e7] bg-white shadow-[0_14px_34px_rgba(64,37,22,0.2)] sm:-left-4">
            <div className="relative aspect-square">
              <Image src="/menu/chai.jpg" alt="Freshly brewed chai" fill sizes="180px" className="object-cover" />
            </div>
            <p className="px-3 py-2 text-center font-serif text-sm font-bold text-[#402516]">Chai & chill</p>
          </div>
          <div className="absolute right-0 top-[7%] rotate-6 rounded-2xl border border-white/80 bg-[#fffaf0] px-4 py-3 text-center shadow-lg sm:right-[-1%]">
            <span className="block text-lg leading-none">✳</span>
            <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#6b4226]">Your local<br />favourite</span>
          </div>
        </div>
      </div>
    </section>
  );
}
