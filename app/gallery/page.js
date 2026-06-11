import React from "react";
import Image from "next/image";

const galleryItems = [
  {
    src: "/photos/doflamingo.jpg",
    title: "Donquixote Doflamingo",
    description: "Celestial Dragon turned Warlord of the Sea",
  },
  {
    src: "/photos/kaido.jpg",
    title: "Kaido",
    description: "The strongest creature in the world",
  },
  {
    src: "/photos/blackbeard.jpg",
    title: "Blackbeard",
    description: "Ambitious pirate with a dark crew",
  },
    {
    src: "/photos/akainu.jpg",
    title: "Sakazuki Akainu",
    description: "The iron‑fisted Marine who enforces absolute order.",
  },
  {
    src: "/photos/katakuri.jpg",
    title: "Katakuri",
    description: "The undefeated son who guards Big Mom’s empire",
  },
  {
    src: "/photos/enel.jpg",
    title: "Enel",
    description: "A tyrant who rules with divine lightning.",
  },
  {
    src: "/photos/crocodile.jpg",
    title: "Crocodile",
    description: "A cunning warlord with a thirst for power.",
  },
  {
    src: "/photos/bigmom.jpg",
    title: "Bigmom",
    description: "A gluttonous emperor who rules through fear and chaos.",
  },
   {
    src: "/photos/imu.jpg",
    title: "Imu Sama",
    description: "A mysterious ruler hidden behind the throne of power.",
  },
];

const page = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <div className="mb-10 border-b border-slate-200 pb-8">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-600">
            Gallery
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Villains Gallery
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            A refined collection of iconic One Piece antagonists, presented with
            a balanced, modern layout for improved visual clarity and
            storytelling.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {galleryItems.map((item) => (
            <article
              key={item.src}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(15,23,42,0.12)]"
            >
              <div className="relative aspect-4/5 w-full">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <div className="space-y-3 p-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h2>
                <p className="text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default page;
