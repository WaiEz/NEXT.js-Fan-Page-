import Image from "next/image";
export default function Ussop() {
  return(
    <main className="min-h-screen p-8 max-w-5xl mx-auto ">

      <h1 className="text-5xl font-medium mb-6 text-yellow-900">
      Ussop
      </h1>

      <div>
                     <Image
                       src="/photos/ussop.jpg"
                       alt="frankty portrait"
                       width={800}
                       height={600}
                       className="rounded-md mt-6"
                     />
                   </div>

      <div className="text-sm text-gray-500">
        <ul>
          <li>Title: Sniper / “God” Usopp</li>
          <li>Current Bounty: 500,000,000 Berries</li>
          <li><b>Description:</b> The crew’s sniper and inventor. Although often cowardly, Usopp becomes brave when protecting his friends and dreams of becoming a great warrior of the sea.
          </li>
        </ul>
      </div>

    </main>
  );
}