
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <div>
          {/* This is the main heading shown on the home page. */}
          <h1 className = "text-6xl font-serif flex justify-center items-center align-middle">One Piece

          </h1>
          <div>
                         <Image
                           src="/photos/coverimg.jpg"
                           alt="frankty portrait"
                           width={800}
                           height={600}
                           className="rounded-md mt-6"
                         />
                       </div>
        </div>
    </div>
  );
}
