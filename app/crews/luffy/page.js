import Image from "next/image";
export default function Luffy() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-red-600">
      Monkey D. Luffy
      </h1>

      <div>
                     <Image
                       src="/photos/luffy.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
     </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Captain / “Straw Hat” Luffy</li>
          <li>Current Bounty: 3,000,000,000 Berries</li>
          <li><b>Description:</b> The fearless captain of the Straw Hat Pirates who dreams of becoming the Pirate King. He gained rubber powers from the Gum-Gum Fruit and is known for his loyalty, courage, and unstoppable determination.</li>
        </ul>
      </div>

    </main>
  );
}