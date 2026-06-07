import Image from "next/image";
export default function Robin() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-shadow-black">
      Nico Robin
      </h1>
      <div>
                     <Image
                       src="/photos/nicorobin.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
                   </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Archaeologist / “Devil Child” Robin</li>
          <li>Current Bounty: 930,000,000 Berries</li>
          <li><b>Description:</b>An intelligent archaeologist capable of reading ancient Poneglyphs. Robin seeks to uncover the true history of the world.
          </li>
        </ul>
      </div>

    </main>
  );
}