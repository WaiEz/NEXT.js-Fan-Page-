import Image from "next/image";
export default function Brook() {
  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">
      <div>
        <h1 className="text-5xl font-medium mb-6 text-black">Brook</h1>

        <div>
          <Image
            src="/photos/Brook.jpg"
            alt="Brook portrait"
            width={800}
            height={600}
            className="rounded-md mt-6"
          />
        </div>

        <div className="text-sm text-gray-500">
          <ul>
            <li>Title: Musician / “Soul King” Brook</li>
            <li>Current Bounty: 383,000,000 Berries</li>
            <li>
              Description: A living skeleton revived by the Revive-Revive Fruit.
              Brook is the crew’s musician and swordsman who dreams of reuniting
              with Laboon.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
