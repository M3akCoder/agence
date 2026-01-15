// app/blog/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Blog & Offres d'emploi | M3akCoder",
  description: "Articles, conseils en développement web et mobile, et nos offres d'emploi actuelles.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero Blog */}
      <section
        id="blog"
        className="py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-white"
      >
        <div className="max-w-7xl mx-auto">

          {/* En-tête du Blog */}
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-black mb-3 px-2">
              Notre Blog
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-gray-300 mx-auto rounded-full"></div>
          </div>

          {/* Boutons de Filtre - Adapté mobile */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-16 px-2">
            <button className="py-2 px-4 sm:px-6 bg-white text-[#3B60E2] font-medium rounded-full shadow-lg hover:bg-[#2DD4D9] hover:text-white transition duration-300 text-sm sm:text-base">
              Tous les articles
            </button>
            <button className="py-2 px-4 sm:px-6 bg-[#553592] text-white font-medium rounded-full border border-white hover:bg-[#3B60E2] transition duration-300 text-sm sm:text-base">
              Offres {'d\'emploi'}
            </button>
          </div>

          {/* Cartes des articles - Grille responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 px-2 sm:px-0">
            
            {/* Carte : Attirer les Clients */}
            <div className="p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl bg-white border border-gray-200 transform transition duration-300 hover:-translate-y-2 sm:hover:-translate-y-3 hover:shadow-xl sm:hover:shadow-2xl">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#553592] mb-2">
                Offre : Attirer les Clients (F)
              </h3>
              <p className="text-gray-700 mb-4 text-sm sm:text-base leading-relaxed">
                Nous recherchons des personnes motivées et dynamiques pour rejoindre notre équipe et contribuer à attirer de nouveaux clients pour l'agence M3akCoder via différents canaux : hors ligne, réseaux sociaux, campagnes, partenariats, etc.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Marketing', 'Acquisition', 'Réseaux sociaux', 'Partenariats'].map((tag, i) => (
                  <span key={i} className="text-xs sm:text-sm bg-[#553592] text-white px-2 sm:px-3 py-1 rounded-full border border-[#3B60E2]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-xs sm:text-sm text-gray-600 mb-4">📅 19 octobre 2025 • ⏱️ 2 min de lecture</div>
              <div className="flex justify-end mt-4">
                <Link href="/blog/plus">
                  <button className="px-4 sm:px-5 py-2 bg-[#553592] text-white text-xs sm:text-sm font-medium rounded-full hover:bg-[#3B60E2] transition">
                    Lire la suite
                  </button>
                </Link>
              </div>
            </div>

            {/* Carte : Développement d'Applications */}
            <div className="p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-2xl bg-white border border-gray-200 transform transition duration-300 hover:-translate-y-2 sm:hover:-translate-y-3 hover:shadow-xl sm:hover:shadow-2xl">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-[#553592] mb-2">
                Offre : Développement {'d\'Applications'} (F/H)
              </h3>
              <p className="text-gray-700 mb-4 text-sm sm:text-base leading-relaxed">
                Nous recherchons des développeurs ou designers passionnés pour créer des applications web et mobiles performantes, esthétiques et optimisées pour l'expérience utilisateur.
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {['React Native', 'Flutter', 'Swift', 'Kotlin', 'Node.js'].map((tag, i) => (
                  <span key={i} className="text-xs sm:text-sm bg-[#553592] text-white px-2 sm:px-3 py-1 rounded-full border border-[#3B60E2]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="text-xs sm:text-sm text-gray-600 mb-4">📅 19 octobre 2025 • ⏱️ 2 min de lecture</div>
              <div className="flex justify-end">
                <Link href="/blog/More">
                  <button className="px-4 sm:px-5 py-2 bg-[#553592] text-white text-xs sm:text-sm font-medium rounded-full hover:bg-[#3B60E2] transition">
                    Lire la suite
                  </button>
                </Link>
              </div>
            </div>

          </div>

          {/* Indicateur pour mobile - montre qu'il y a plus de contenu */}
          <div className="lg:hidden text-center mt-8">
            <div className="inline-flex items-center text-sm text-gray-600">
              <span className="mr-2">Faites défiler pour voir plus</span>
              <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}