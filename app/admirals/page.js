import ImageSlider from "@/components/slider1";

const slides = [
  {
    src: "/admirals/buddha.jpg",
    alt: "Sengoku",
    title: "Admiral Sengoku",
  },
  {
    src: "/admirals/gravity.jpg",
    alt: "Fujitora",
    title: "Admiral Fujitora",
  },
  {
    src: "/admirals/ice.jpg",
    alt: "Aokiji",
    title: "Admiral Aokiji",
  },
  {
    src: "/admirals/light.jpg",
    alt: "Kizaru",
    title: "Admiral Kizaru",
  },
  {
    src: "/admirals/magma.jpg",
    alt: "Akainu",
    title: "Admiral Akainu",
  },
  {
    src: "/admirals/monkeyking.jpg",
    alt: "Kong",
    title: "Admiral Kong",
  },
  {
    src: "/admirals/tree.jpg",
    alt: "Ryokugyu",
    title: "Admiral Ryokugyu",
  },
];

export default function AdmiralsPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-serif font-bold text-slate-900 sm:text-5xl">
          Marine Admirals
        </h1>
        <p className="mt-4 text-slate-600">
          The elite force that upholds justice across the seas.
        </p>
        <div className="mt-10">
          <ImageSlider slides={slides} />
        </div>
      </section>
    </main>
  );
}
