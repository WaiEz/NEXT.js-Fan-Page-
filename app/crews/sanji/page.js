import Image from "next/image";
export default function Sanji() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-yellow-600">
      Sanji
      </h1>

      <div>
                     <Image
                       src="/photos/sanji.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
                   </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Cook / “Black Leg” Sanji</li>
          <li>Current Bounty: 1,032,000,000 Berries</li>
          <li><b>Description:</b> A master chef and martial artist who fights using powerful kicks. Sanji dreams of finding the legendary sea called the All Blue.
          </li>
        </ul>
      </div>

    </main>
  );
}