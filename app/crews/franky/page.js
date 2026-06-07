import Image from "next/image";
export default function Franky() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-emerald-400">
      Cyborg Franky
      </h1>

              <div>
               <Image
                 src="/photos/franki.jpg"
                 alt="frankty portrait"
                 width={800}
                 height={600}
                 className="rounded-md mt-6"
               />
             </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Shipwright / “Cyborg” Franky</li>
          <li>Current Bounty: 394,000,000 Berries</li>
          <li>Description: A cyborg shipwright who built the Thousand Sunny. Franky is loud, energetic, and dreams of creating a ship that sails around the entire world.</li>
        </ul>
      </div>

    </main>
  );
}