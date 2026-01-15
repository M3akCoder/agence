"use client";
import React from "react";

export default function More() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 pt-24">
      <div className="max-w-3xl w-full text-center">
        {/* 🔹 Titre de l'offre */}
        <h1 className="text-4xl sm:text-5xl font-bold text-blue-700 mb-8">
          Offre : Attirer les Clients (F)
        </h1>

        {/* 🔹 Description de l'offre */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Description de {'l\'offre'}:
        </h2>
        <p className="text-gray-700 leading-relaxed mb-10">
          Nous recherchons des personnes motivées pour développer notre clientèle
          et promouvoir nos services grâce à différentes stratégies marketing.
        </p>

        {/* 🔹 Informations complémentaires */}
        <div className="text-sm text-gray-600 mb-10">
          📅 19 octobre 2025 • ⏱️ 2 min de lecture
        </div>

        {/* 🔹 Compétences / Tags */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Compétences / domaines :
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {['Marketing', 'Acquisition', 'Réseaux sociaux', 'Partenariats'].map((tag, i) => (
              <span
                key={i}
                className="text-sm bg-white text-blue-600 px-4 py-1 rounded-full border border-blue-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* 🔹 Ce que nous offrons */}
        <section className="mb-10 text-left">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Ce que nous offrons :
          </h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Une équipe dynamique et collaborative</li>
            <li>Des projets innovants et modernes</li>
            <li>Un environnement flexible avec possibilité de télétravail</li>
            <li>Des opportunités rapides de montée en compétences</li>
          </ul>
        </section>

        {/* 🔹 Profil recherché */}
        <section className="mb-10 text-left">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">
            Profil recherché :
          </h2>
          <ul className="list-none text-gray-700 space-y-2">
            <li>✔️ Personne motivée et dynamique</li>
            <li>✔️ Intérêt pour le marketing et l’acquisition de clients</li>
            <li>✔️ Maîtrise des réseaux sociaux et des partenariats</li>
            <li>✔️ Capacité à travailler en équipe et atteindre des objectifs</li>
            <li>✔️ Organisation, autonomie et rigueur</li>
          </ul>
        </section>

        {/* 🔹 Qui sommes-nous ? */}
        <section className="text-left">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">
            Qui sommes-nous ?
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Chez <span className="font-semibold text-blue-600">M3akCoder</span>,
            nous recherchons des personnes motivées pour contribuer au développement commercial
            et au succès de notre agence. Vous participerez à la mise en place de campagnes,
            à l’acquisition de clients et à la promotion de nos services via différents canaux.
          </p>
          <p className="text-gray-700 leading-relaxed">
            📩 Contactez-nous :{" "}
            <a
              href="mailto:m3akcoder1@gmail.com"
              className="text-blue-600 font-semibold hover:underline"
            >
              contact@m3akcoder.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
