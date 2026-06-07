import Image from "next/image";
export default function Zoro() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-green-600">
      Roronoa Zoro
      </h1>

      <div>
                     <Image
                       src="/photos/zoro.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
                   </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Combatant / “Pirate Hunter” Zoro</li>
          <li>Current Bounty: 1,111,000,000 Berries</li>
          <li><b>Description:</b> The crew’s swordsman who uses the powerful Three Sword Style. Zoro aims to become the world’s strongest swordsman and is famous for his immense strength and terrible sense of direction.
          </li>
        </ul>
      </div>

    </main>
  );
}