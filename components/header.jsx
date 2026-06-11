"use client";

import { useState } from "react";
import Link from "next/link";

function MenuIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function CloseIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="M6 6 18 18" />
    </svg>
  );
}

function ChevronDownIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

const menuItems = [
  { title: "Home", url: "/" },
  { title: "About", url: "/about" },
  { title: "Admirals", url: "/admirals" },
  { title: "Notes", url: "/notes" },
  { title: "Gallery", url: "/gallery" },
];

const crewItems = [
  { title: "CHOPPER", url: "/crews/chopper" },
  { title: "BROOK", url: "/crews/brook" },
  { title: "FRANKY", url: "/crews/franky" },
  { title: "JINBE", url: "/crews/jinbe" },
  { title: "LUFFY", url: "/crews/luffy" },
  { title: "NAMI", url: "/crews/nami" },
  { title: "ROBIN", url: "/crews/robin" },
  { title: "SANJI", url: "/crews/sanji" },
  { title: "USSOP", url: "/crews/ussop" },
  { title: "ZORO", url: "/crews/zoro" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCrewOpen, setIsCrewOpen] = useState(false);

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsCrewOpen(false);
  };

  return (
    <header className="relative border-b border-gray-700 bg-gray-800 text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          One Piece
        </Link>

        <div className="hidden items-center gap-8 sm:flex">
          <ul className="flex items-center gap-8">
            {menuItems.map((item) => (
              <li key={item.url}>
                <Link href={item.url} className="hover:text-gray-300">
                  {item.title}
                </Link>
              </li>
            ))}

            <li className="relative">
              <button
                type="button"
                className="flex items-center gap-1 hover:text-gray-300"
                onClick={() => setIsCrewOpen((open) => !open)}
                aria-expanded={isCrewOpen}
                aria-controls="crew-menu"
              >
                Crew <ChevronDownIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              {isCrewOpen && (
                <div
                  id="crew-menu"
                  className="absolute right-0 top-8 z-20 w-40 rounded bg-white p-3 text-black shadow-2xl"
                >
                  <ul className="flex flex-col gap-2">
                    {crewItems.map((item) => (
                      <li key={item.url}>
                        <Link
                          href={item.url}
                          className="block hover:text-gray-500"
                          onClick={closeMenus}
                        >
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </div>

        <button
          type="button"
          className="sm:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <CloseIcon className="h-5 w-5" aria-hidden="true" />
          ) : (
            <MenuIcon className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="absolute left-0 top-full z-20 w-full bg-white p-4 text-black shadow-2xl sm:hidden">
          <div className="flex flex-col items-center gap-4">
            <ul className="flex flex-col items-center gap-4">
              {menuItems.map((item) => (
                <li key={item.url}>
                  <Link
                    href={item.url}
                    className="text-black hover:text-gray-500"
                    onClick={closeMenus}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="w-full">
              <button
                type="button"
                className="flex items-center gap-1 text-black hover:text-gray-500"
                onClick={() => setIsCrewOpen((open) => !open)}
                aria-expanded={isCrewOpen}
                aria-controls="crew-menu-mobile"
              >
                Crew <ChevronDownIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              {isCrewOpen && (
                <div
                  id="crew-menu-mobile"
                  className="mt-2 flex w-full flex-col items-center gap-3"
                >
                  {crewItems.map((item) => (
                    <Link
                      key={item.url}
                      href={item.url}
                      className="text-black hover:text-gray-500"
                      onClick={closeMenus}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
