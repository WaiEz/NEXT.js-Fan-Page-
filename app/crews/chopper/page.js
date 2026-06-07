import Image from "next/image";
export default function Chopper() {
  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">
      <h1 className="text-5xl font-medium mb-6 text-pink-600">
        Tony Tony Chopper
      </h1>
      <div>
        <Image
          src="/photos/chopper.jpg"
          alt="chopper portrait"
          width={800}
          height={600}
          className="rounded-md mt-6"
        />
      </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title:Doctor / “Cotton Candy Lover” Chopper</li>
          <li>Current Bounty: 1,000 Berries</li>
          <li>
            <b>Description:</b>A reindeer who ate the Human-Human Fruit,
            allowing him to transform and speak like a human. Chopper is the
            crew’s doctor and wants to cure every disease.
          </li>
        </ul>
      </div>
    </main>
  );
}
