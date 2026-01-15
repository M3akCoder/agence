"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Définir le type des props
interface SplashScreenProps {
  onLoadingComplete?: () => void; // Rend la prop optionnelle
}

export default function SplashScreen({ onLoadingComplete }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [taille, setTaille] = useState(0.3);

  useEffect(() => {
    // Animation : petit → grand
    const animer = setInterval(() => {
      setTaille(ancien => {
        if (ancien >= 1) {
          clearInterval(animer);
          return 1;
        }
        return ancien + 0.02;
      });
    }, 80);

    // Disparaît après 5 secondes
    const timer = setTimeout(() => {
      setIsVisible(false);
      onLoadingComplete?.(); // Utilisation sécurisée avec optional chaining
    }, 5000);

    return () => {
      clearInterval(animer);
      clearTimeout(timer);
    };
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0F172A]">
      
      {/* VOTRE LOGO PNG */}
      <div 
        className="relative transition-all duration-300"
        style={{ 
          transform: `scale(${taille})`,
          opacity: taille < 0.5 ? taille * 2 : 1
        }}
      >
        {/* IMPORTANT : vérifiez le chemin ici 👇 */}
        <Image
          src="/logoo.png"           // ← Doit être dans /public/logoo.png
          alt="Logo m3akcoder"
          width={400}               // Taille de votre logo
          height={200}
          className="object-contain"
          priority                  // Charge en premier
        />
        
        {/* Effet lumineux autour du logo */}
        <div 
          className="absolute inset-0 -z-10 blur-3xl"
          style={{
            background: `radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)`,
            transform: `scale(${taille * 1.5})`
          }}
        />
      </div>

      {/* Barre de progression */}
      <div className="mt-12 w-64">
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-300"
            style={{ width: `${taille * 100}%` }}
          />
        </div>
        <p className="text-center mt-2 text-sm text-gray-400">
          Chargement... {Math.round(taille * 100)}%
        </p>
      </div>

      <p className="absolute bottom-8 text-xs text-gray-600">
        © {new Date().getFullYear()} m3akcoder
      </p>
    </div>
  );
}