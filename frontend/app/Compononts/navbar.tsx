"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import RdvButton from "./RdvButton";

export default function Navbar() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 

  const links = [
    { name: "Accueil", href: "/" },
    { name: "Agence", href: "/Agence" },
    { name: "Services", href: "/#services" },
    { name: "Projets", href: "/projets" },
    { name: "Blog", href: "/bloog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-lg shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* LOGO à gauche */}
          <Image
            src="/images/M3akCoder.png"
            alt="M3akCoder"
            width={80}
            height={80}
            className="cursor-pointer select-none hover:opacity-90 transition-opacity"
            onClick={() => {
              router.push("/");
              setActiveLink("Accueil");
            }}
            priority
          />

          {/* Navigation CENTRÉE et ÉTALÉE */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <div className="flex items-center justify-between w-full max-w-2xl mx-auto">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className={`px-4 py-2 font-medium transition-all duration-300 ${
                    activeLink === link.name
                      ? "text-[#553592] font-bold border-b-2 border-[#553592]"
                      : "text-gray-600 hover:text-[#553592] hover:font-semibold"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Bouton RDV à droite */}
          <div className="hidden md:block">
            <RdvButton />
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-gray-700 hover:text-[#553592] transition-colors"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-white/95 backdrop-blur-lg flex flex-col items-center justify-center gap-4 z-50 pt-20">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveLink(link.name);
                setIsOpen(false);
              }}
              className={`w-4/5 text-center py-3 text-lg font-medium transition-all duration-300 ${
                activeLink === link.name
                  ? "text-[#553592] font-bold border-l-4 border-[#553592] pl-4"
                  : "text-gray-600 hover:text-[#553592]"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <div className="mt-6">
            <RdvButton />
          </div>
        </div>
      )}
    </nav>
  );
}