import Image from "next/image";
export default function Jinbe() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-shadow-blue-950">
      Jinbe
      </h1>

        <div>
          <Image
                       src="/photos/jinbe.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
         </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Helmsman / “Knight of the Sea” Jinbe</li>
          <li>Current Bounty: 1,100,000,000 Berries</li>
          <li><b>Description:</b> A powerful Fish-Man karate master and former Warlord of the Sea. Jinbe is calm, wise, and deeply loyal to Luffy and the crew.</li>
        </ul>
      </div>

    </main>
  );
}