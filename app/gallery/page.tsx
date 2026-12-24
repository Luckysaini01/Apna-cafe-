import type { Metadata } from "next";
import Image from "next/image";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Take a look at the food and drinks on the Apna Cafe menu.",
};

const photos = [
  { src: "/menu/chai.jpg", name: "Chai" },
  { src: "/menu/coffee.jpg", name: "Coffee" },
  { src: "/menu/cold-coffee.jpg", name: "Cold coffee" },
  { src: "/menu/momos-assorted.jpg", name: "Momos platter" },
  { src: "/menu/momos-steamed.jpg", name: "Steamed momos" },
  { src: "/menu/pizza-classic.jpg", name: "Classic pizza" },
  { src: "/menu/pizza-veggie.jpg", name: "Veggie pizza" },
  { src: "/menu/pizza-paneer.jpg", name: "Paneer pizza" },
  { src: "/menu/burger-veg.jpg", name: "Veg burger" },
  { src: "/menu/burger-cheese.jpg", name: "Cheese burger" },
  { src: "/menu/cheese-corn-patties.jpg", name: "Cheese corn patties" },
];

export default function GalleryPage() {
  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b724e]">
            A taste of Apna Cafe
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-[#402516]">
            Our Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#755b45]">
            A few favourites from our menu, made fresh and ready to share.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-2xl border border-[#eadbc4] bg-white shadow-sm"
            >
              <Image
                src={photo.src}
                alt={photo.name}
                loading="lazy"
                width={600}
                height={600}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <figcaption className="px-3 py-2.5 text-sm font-semibold text-[#60452f] sm:px-4">
                {photo.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
