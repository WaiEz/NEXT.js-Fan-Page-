import Image from "next/image";
export default function Nami() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-orange-600">
      Nami
      </h1>

      <div>
                     <Image
                       src="/photos/nami.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
                   </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Navigator / “Cat Burglar” Nami</li>
          <li>Current Bounty: 366,000,000 Berries</li>
          <li><b>Description:</b> A genius navigator skilled in weather prediction and map-making. Nami dreams of drawing a map of the entire world and often manages the crew’s finances.
          </li>
        </ul>
      </div>

    </main>
  );
}