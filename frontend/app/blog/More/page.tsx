// app/more/page.tsx
"use client";

import React from "react";

export default function More() {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-6 pt-24">
            <div className="max-w-3xl w-full text-center">
                {/* 🔹 Titre principal */}
                <h1 className="text-4xl sm:text-5xl font-bold text-blue-700 mb-8">
                    Offre : Développement {'d\'Applications'} (F/H)
                </h1>

                {/* 🔹 Description de l'offre */}
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                    Description de {'l\'offre'} :
                </h2>
                <p className="text-gray-700 leading-relaxed mb-10">
                    Nous recherchons des développeurs ou designers passionnés pour créer
                    des applications web et mobiles performantes, esthétiques et
                    optimisées pour l’expérience utilisateur. Vous participerez à la
                    conception, au développement et à l’amélioration d’interfaces modernes
                    et intuitives destinées à divers secteurs d’activité.
                </p>

                {/* 🔹 Informations complémentaires */}
                <div className="text-sm text-gray-600 mb-10">
                    📅 Publié le 19 octobre 2025 • ⏱️ Lecture estimée : 2 min
                </div>

                {/* 🔹 Technologies utilisées */}
                <section className="mb-10">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                        Technologies utilisées :
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3">
                        {["React Native", "Flutter", "Swift", "Kotlin", "Node.js"].map(
                            (tech, i) => (
                                <span
                                    key={i}
                                    className="text-sm bg-blue-100 text-blue-700 px-4 py-1 rounded-full border border-blue-400"
                                >
                                    {tech}
                                </span>
                            )
                        )}
                    </div>
                </section>

                {/* 🔹 Ce que nous offrons */}
                <section className="mb-10 text-left">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                        Ce que nous offrons :
                    </h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>Une équipe dynamique, motivée et bienveillante</li>
                        <li>Des projets modernes et variés</li>
                        <li>Un environnement flexible (télétravail possible)</li>
                        <li>De réelles opportunités d’évolution et de formation</li>
                        <li>Une culture d’entreprise centrée sur la créativité</li>
                    </ul>
                </section>

                {/* 🔹 Profil recherché */}
                <section className="mb-10 text-left">
                    <h2 className="text-2xl font-bold text-blue-700 mb-4">
                        Profil recherché :
                    </h2>
                    <ul className="list-none text-gray-700 space-y-2">
                        <li>✔️ Développeur ou designer passionné(e) par le digital</li>
                        <li>✔️ Connaissance ou intérêt pour React Native, Flutter ou technologies similaires</li>
                        <li>✔️ Capacité à concevoir des interfaces esthétiques et ergonomiques</li>
                        <li>✔️ Bonne maîtrise des bonnes pratiques (clean code, API, tests)</li>
                        <li>✔️ Esprit d’équipe, autonomie et curiosité technique</li>
                        <li>✔️ Envie de travailler sur des projets à fort impact</li>
                    </ul>
                </section>

                {/* 🔹 Qui sommes-nous ? */}
                <section className="text-left">
                    <h2 className="text-2xl font-bold text-blue-700 mb-4">
                        Qui sommes-nous ?
                    </h2>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        <span className="font-semibold text-blue-600">M3akCoder</span> est une
                        agence digitale spécialisée dans la conception et le développement
                        de sites web et d’applications performantes. Notre mission est
                        d’aider nos clients à digitaliser leurs activités et à renforcer leur
                        présence en ligne grâce à des solutions innovantes et efficaces.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4">
                        Nous croyons en l’importance d’une collaboration ouverte et
                        transparente, où chaque membre de l’équipe contribue à la réussite
                        collective. Rejoignez-nous pour participer à des projets créatifs
                        et stimulants qui font la différence.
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
