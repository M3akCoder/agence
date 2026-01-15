"use client";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  // Fonction pour naviguer vers une section
  const goTo = (id: string) => {
    if (pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">

        {/* Logo et description */}
        <div>
          <h3 className="text-2xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#2DD4D9]">
            M3akCoder
          </h3>
          <p className="text-gray-400 text-sm">
            Votre partenaire digital pour des solutions web et mobiles modernes.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-semibold mb-3 text-lg">Navigation</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {["accueil", "agence", "services", "projets", "blog", "contact"].map((id) => (
              <li key={id}>
                <button onClick={() => goTo(id)} className="hover:text-white transition">
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>

     {/* Contact */}
<div>
  <h4 className="font-semibold mb-3 text-lg">Contact</h4>
  <ul className="space-y-2 text-gray-400 text-sm">
    <li>
      <a 
        href="mailto:contact@m3akcoder.com" 
        className="hover:text-white transition-colors"
      >
        contact@m3akcoder.com
      </a>
    </li>
    <li>
      <a 
        href="https://wa.me/212665350576" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hover:text-white transition-colors"
      >
        +212 665350576
      </a>
    </li>
    <li>
      <a 
        href="https://m3akcoder.com" 
        target="_blank" 
        rel="noopener noreferrer"
        className="hover:text-white transition-colors"
      >
        m3akcoder.ma
      </a>
    </li>
  </ul>
</div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-3 text-lg">Support</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {["Contact", "FAQ", "Recrutement"].map((item) => (
              <li key={item}>
                <button onClick={() => goTo("contact")} className="hover:text-white transition">
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Réseaux sociaux */}
        <div>
          <h4 className="font-semibold mb-3 text-lg">Suivez-nous</h4>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/profile.php?id=61581868811376" target="_blank" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition"><FaFacebookF /></a>
            <a href="https://www.instagram.com/m3akcoder?igsh=MmJldjA4c3A0ZHU5" target="_blank" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-500 transition"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/m3ak-coder-a2606138a/" target="_blank" className="w-9 h-9 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bas du footer */}
      <div className="border-t border-gray-800 mt-8 pt-4 text-center text-gray-400 text-sm">
        © 2025{" "}
        <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#2DD4D9]">
          M3akCoder
        </span>{" "}
        - Tous droits réservés.
      </div>
    </footer>
  );
}
