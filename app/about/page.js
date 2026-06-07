import Image from "next/image";
export default function About() {
  return (
    <div className="p-8 max-w-5xl mx-auto rounded-lg shadow-lg mb-12 bg-red-500 mt-11">
      <h1 className="font-bold text-4xl flex items-center justify-center mb-12 text-amber-100">
        About Straw Hats
      </h1>
      <div>
        <p>
          The One Piece Straw Hats are a pirate crew led by Monkey D. Luffy, who
          dreams of becoming the Pirate King. Each member has a unique role and
          dream. Roronoa Zoro is the swordsman aiming to be the world’s
          strongest swordsman, while Nami is the navigator who wants to map the
          entire world. Usopp is the sniper known for his creativity and
          bravery, and Sanji is the cook searching for the All Blue. Tony Tony
          Chopper serves as the doctor, Nico Robin is the archaeologist seeking
          the true history, and Franky is the shipwright who built their ship.
          Brook is the musician with a cheerful spirit, while Jinbe is the
          helmsman known for wisdom and strength. Together, the Straw Hats
          travel across the seas, face powerful enemies, and share a strong bond
          of friendship and adventure.
        </p>

        <div>
          <Image
            src="/photos/onepiece-banner.jpg"
            alt="onepiece banner"
            width={1200}
            height={400}
            className="rounded-md mt-6"
          />
        </div>
      </div>
    </div>
  );
}
