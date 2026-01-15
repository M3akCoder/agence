"use client";
import { motion } from "framer-motion";
import { useRouter } from 'next/navigation';
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Head from 'next/head';
import "./globals.css";
import Navbar from "./Compononts/navbar";

interface Feedback {
  id: number;
  nom_complet: string;
  ville: string;
  evaluation: number;
  temoignage: string;
}

export default function Home() {
  const [showScroll, setShowScroll] = useState(false);
  const router = useRouter();
  const [alertMessage, setAlertMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Détection mobile/tablette
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Gestion du scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Gestion des alertes
  useEffect(() => {
    if (alertMessage) {
      const timer = setTimeout(() => {
        setAlertMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [alertMessage]);

  // Chargement des feedbacks
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/feedbacks/published");
        const result = await response.json();
        if (result.success) setFeedbacks(result.data);
      } catch (error) {
        console.error("Erreur API :", error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeedbacks();
  }, []);

  const handleFeedbackSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    console.log("Envoi du feedback :", Array.from(formData.entries()));

    try {
      const response = await fetch("http://127.0.0.1:8000/api/feedback/", {
        method: "POST",
        body: formData,
        headers: { "Accept": "application/json" },
      });

      console.log("Réponse brute :", response);

      if (!response.ok) {
        const text = await response.text();
        console.error("Erreur réponse backend :", text);
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      console.log("Réponse JSON :", data);

      setAlertMessage({
        type: 'success',
        text: data.message || "Votre témoignage a été publié avec succès !"
      });

      form.reset();
      
      const charCount = document.getElementById('charCount');
      if (charCount) charCount.textContent = '0';
      
      const starsDisplay = document.querySelector('.stars-display');
      if (starsDisplay) starsDisplay.innerHTML = '';

      const refreshResponse = await fetch("http://127.0.0.1:8000/api/feedbacks/published");
      const refreshResult = await refreshResponse.json();
      if (refreshResult.success) setFeedbacks(refreshResult.data);

    } catch (err) {
      console.error("Erreur lors de l'envoi du feedback :", err);
      
      setAlertMessage({
        type: 'error',
        text: "Erreur lors de l'envoi du témoignage. Vérifiez la console pour plus d'informations."
      });
    }
  };

  const renderStars = (count: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`text-lg ${i < count ? "text-yellow-400" : "text-gray-300"}`}>
        ★
      </span>
    ));
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#553592]"></div>
    </div>
  );

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      </Head>
      
      <main className="overflow-x-hidden">
        {/* Font Awesome */}
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          rel="stylesheet"
        />
        <Navbar />

        {/* Alert Message */}
        {alertMessage && (
          <div className={`fixed ${isMobile ? 'top-20' : 'top-4'} right-4 z-50 p-4 rounded-lg shadow-lg max-w-xs sm:max-w-sm ${
            alertMessage.type === 'success' 
              ? 'bg-green-100 text-green-800 border border-green-200' 
              : 'bg-red-100 text-red-800 border border-red-200'
          }`}>
            <div className="flex items-center">
              {alertMessage.type === 'success' ? (
                <i className="fas fa-check-circle mr-2"></i>
              ) : (
                <i className="fas fa-exclamation-circle mr-2"></i>
              )}
              <span className="text-sm">{alertMessage.text}</span>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section
          id="home"
          className="relative w-full min-h-screen flex items-center justify-center bg-white overflow-hidden pt-16 md:pt-20"
        >
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#f8fafc_1px,transparent_1px),linear-gradient(180deg,#f8fafc_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:60px_60px] opacity-20" />
            
            <div className="absolute top-1/4 -right-32 sm:-right-24 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-[#553592]/5 to-transparent rounded-full blur-2xl sm:blur-3xl" />
            <div className="absolute bottom-1/4 -left-32 sm:-left-24 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-tr from-[#3B60E2]/5 to-transparent rounded-full blur-2xl sm:blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
              
              <div className="relative order-2 lg:order-1">
                <motion.div
                  className="inline-flex items-center gap-3 mb-4"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#553592] to-[#3B60E2] flex items-center justify-center shadow shadow-[#553592]/20">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                  </div>
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#553592] bg-[#553592]/10 px-3 py-1 rounded-full">
                    Innovation Digitale
                  </span>
                </motion.div>

                <div className="mb-4 sm:mb-6">
                  <motion.h1
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="block text-gray-900 mb-1 sm:mb-2">
                      Transformez vos
                    </span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#553592]">
                      idées en réalité
                    </span>
                  </motion.h1>
                </div>

                <div className="mb-4 sm:mb-6">
                  <motion.p
                    className="text-sm sm:text-base text-gray-600 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    Des solutions digitales sur-mesure pour booster votre entreprise. 
                    Sites web, applications mobiles, automatisation et marketing digital.
                  </motion.p>
                </div>

                <motion.div
                  className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <button
                    onClick={() => router.push('/Devis')}
                    className="px-4 py-3 sm:px-6 sm:py-1 rounded-xl bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white font-bold hover:shadow-lg hover:shadow-[#553592]/25 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-3 text-sm sm:text-base w-full sm:w-auto"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd"/>
                    </svg>
                    <span>DÉMARRER MON PROJET</span>
                  </button>

                  <button
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-4 py-3 sm:px-6 sm:py-1 rounded-xl bg-white text-[#553592] border-2 border-[#553592]/30 font-bold hover:bg-[#553592]/10 hover:border-[#553592]/50 transition-all duration-300 flex items-center justify-center gap-3 text-sm sm:text-base w-full sm:w-auto"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                    <span>DÉCOUVRIR NOS SERVICES</span>
                  </button>
                </motion.div>
              </div>

              <motion.div
                className="relative order-1 lg:order-2 mb-8 lg:mb-0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="relative bg-white rounded-xl p-4 sm:p-6 border border-gray-200 shadow-lg overflow-hidden">
                  
                  <div className="absolute top-3 right-3">
                    <div className="px-3 py-1 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white text-xs font-semibold rounded-full shadow">
                      Excellence
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="w-full h-40 sm:h-44 bg-gradient-to-br from-[#553592]/10 to-[#3B60E2]/15 rounded-lg flex items-center justify-center">
                      <div className="text-center p-3">
                        <div className="text-3xl mb-2">🎯</div>
                        <div>
                          <div className="text-base font-bold text-[#553592]">VOTRE RÉUSSITE</div>
                          <div className="text-sm text-[#3B60E2] font-medium mt-1">COMMENCE ICI</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    {[
                      {
                        icon: "📈",
                        title: "Performance",
                        description: "Sites ultra-rapides"
                      },
                      {
                        icon: "🔐",
                        title: "Sécurité",
                        description: "Protection maximale"
                      },
                      {
                        icon: "🤝",
                        title: "Support",
                        description: "Équipe dédiée 24/7"
                      }
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100"
                      >
                        <div className="text-xl">{item.icon}</div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-gray-900">{item.title}</div>
                          <div className="text-xs text-gray-600">{item.description}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    className="pt-3 border-t border-gray-200"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[
                        { value: "20+", label: "Clients", icon: "👥" },
                        { value: "95%", label: "Réussite", icon: "✅" },
                        { value: "24/7", label: "Support", icon: "🛡️" }
                      ].map((stat, index) => (
                        <div
                          key={index}
                          className="p-2.5 rounded-lg bg-gray-50 border border-gray-200"
                        >
                          <div className="text-base font-bold text-gray-900 flex items-center justify-center gap-1 mb-1">
                            <span>{stat.icon}</span>
                            <span>{stat.value}</span>
                          </div>
                          <div className="text-xs font-medium text-gray-600">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section Services */}
        <section id="services" className="py-12 sm:py-20 bg-gradient-to-b from-white via-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-16">
              <span className="inline-block px-4 py-2 sm:px-5 sm:py-2.5 bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#2DD4D9] text-white text-xs sm:text-sm font-semibold rounded-full mb-4 sm:mb-6 shadow-lg">
                NOS EXPERTISES
              </span>
              
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                Nous transformons vos ambitions en plateformes performantes et innovantes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-16 sm:mb-20">
              
              {[
                {
                  id: 1,
                  tag: "POPULAIRE",
                  icon: "fas fa-mobile-alt",
                  title: "Applications\nSur Mesure",
                  description: "Applications natives et cross-platform avec interfaces intuitives et performances optimisées.",
                  features: [
                    { icon: "fas fa-bolt", text: "Applications mobiles natives" },
                    { icon: "fas fa-layer-group", text: "Applications web complexes" },
                    { icon: "fas fa-sync-alt", text: "Solutions cross-platform" },
                    { icon: "fas fa-shield-alt", text: "Sécurité optimisée" }
                  ],
                  link: "/Detailapp",
                  gradient: "from-[#553592] to-[#3B60E2]"
                },
                {
                  id: 2,
                  tag: "ESSENTIEL",
                  icon: "fas fa-globe",
                  title: "Sites Web\nPerformants",
                  description: "Sites vitrine, e-commerce et corporate optimisés pour le référencement et la conversion.",
                  features: [
                    { icon: "fas fa-store", text: "Boutiques e-commerce" },
                    { icon: "fas fa-paint-brush", text: "Design responsive" },
                    { icon: "fas fa-bolt", text: "Performance optimale" },
                    { icon: "fas fa-search-plus", text: "SEO intégré" }
                  ],
                  link: "/Detailsite",
                  gradient: "from-[#3B60E2] to-[#2DD4D9]"
                },
                {
                  id: 3,
                  tag: "INNOVANT",
                  icon: "fas fa-robot",
                  title: "Automatisation\nIntelligente",
                  description: "Solutions d'IA et automatisation pour optimiser vos processus métiers et booster votre productivité.",
                  features: [
                    { icon: "fas fa-cogs", text: "Automatisation de processus" },
                    { icon: "fas fa-chart-line", text: "Analyse prédictive IA" },
                    { icon: "fas fa-comments", text: "Chatbots intelligents" },
                    { icon: "fas fa-database", text: "Traitement de données" }
                  ],
                  link: "/DetailAI",
                  gradient: "from-[#3B60E2] to-[#2DD4D9]"
                },
                {
                  id: 4,
                  tag: "STRATÉGIQUE",
                  icon: "fas fa-chart-bar",
                  title: "Marketing\nDigital",
                  description: "Stratégies digitales complètes pour augmenter votre visibilité et générer plus de leads qualifiés.",
                  features: [
                    { icon: "fas fa-search", text: "SEO & référencement" },
                    { icon: "fas fa-ad", text: "Publicité ciblée" },
                    { icon: "fas fa-users", text: "Réseaux sociaux" },
                    { icon: "fas fa-envelope", text: "Email marketing" }
                  ],
                  link: "/DetailMrg",
                  gradient: "from-[#553592] to-[#3B60E2]"
                }
              ].map((service) => (
                <div key={service.id} className="group relative bg-white rounded-2xl sm:rounded-3xl shadow-lg sm:shadow-2xl hover:shadow-xl sm:hover:shadow-3xl transition-all duration-500 overflow-hidden border border-gray-100">
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10">
                    <span className="inline-flex items-center px-3 py-1 sm:px-4 sm:py-1.5 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white text-xs font-bold rounded-full shadow">
                      <i className={`fas fa-${service.tag === 'POPULAIRE' ? 'fire' : service.tag === 'ESSENTIEL' ? 'star' : service.tag === 'INNOVANT' ? 'brain' : 'bullseye'} text-xs mr-1`}></i>
                      {service.tag}
                    </span>
                  </div>
                  
                  <div className="relative p-6 sm:p-8 h-full flex flex-col">
                    <div className="relative mb-6 sm:mb-8">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#553592] to-[#3B60E2] rounded-xl sm:rounded-2xl blur-lg sm:blur-xl opacity-30 group-hover:opacity-50 transition-all duration-500"></div>
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#553592] via-[#3B60E2] to-[#2DD4D9] rounded-xl sm:rounded-2xl flex items-center justify-center transform group-hover:scale-105 group-hover:rotate-3 transition-all duration-500 shadow-lg sm:shadow-2xl">
                        <i className={`${service.icon} text-white text-2xl sm:text-3xl`}></i>
                      </div>
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4 whitespace-pre-line">
                      {service.title}
                    </h3>
                    
                    <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed flex-grow">
                      {service.description}
                    </p>
                    
                    <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                      {service.features.map((item, index) => (
                        <div key={index} className="flex items-center group/item">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover/item:scale-105 transition-transform">
                            <i className={`${item.icon} text-[#553592] text-xs sm:text-sm`}></i>
                          </div>
                          <span className="text-xs sm:text-sm text-gray-700 font-medium">{item.text}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link 
                      href={service.link}
                      className={`group/btn inline-flex items-center justify-center w-full py-3 sm:py-4 px-4 sm:px-6 bg-gradient-to-r ${service.gradient} text-white font-semibold rounded-lg sm:rounded-xl hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 transform group-hover:translate-y-[-3px] text-sm sm:text-base`}
                    >
                      <span>Découvrir</span>
                      <i className="fas fa-arrow-right ml-2 sm:ml-3 group-hover/btn:translate-x-1 sm:group-hover/btn:translate-x-2 transition-transform"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Final */}
            <div className="text-center">
              <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl sm:shadow-2xl border border-gray-100">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                  Prêt à lancer votre projet digital ?
                </h3>
                <p className="text-gray-600 mb-6 sm:mb-10 max-w-2xl mx-auto text-base sm:text-lg">
                  Discutons de vos objectifs et créons ensemble une solution sur mesure
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                  <Link 
                    href="/contact" 
                    className="group inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white font-bold rounded-xl sm:rounded-2xl hover:shadow-lg sm:hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 text-sm sm:text-base"
                  >
                    <i className="fas fa-calendar-check mr-2 sm:mr-3"></i>
                    <span>Contacter</span>
                    <i className="fas fa-arrow-right ml-2 sm:ml-3 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform"></i>
                  </Link>
                  <Link 
                    href="/Devis" 
                    className="group inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 bg-white border-2 border-[#553592] text-[#553592] font-bold rounded-xl sm:rounded-2xl hover:bg-[#553592] hover:text-white transition-all duration-300 text-sm sm:text-base"
                  >
                    <i className="fas fa-file-invoice mr-2 sm:mr-3"></i>
                    <span>Devis gratuit</span>
                  </Link>
                </div>
                <p className="text-gray-500 text-xs sm:text-sm mt-6 sm:mt-8">
                  <i className="fas fa-clock mr-2"></i>
                  Réponse sous 24h • Devis gratuit et sans engagement
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section Feedback */}
        <section id="feedback" className="py-10 sm:py-12 bg-white">
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Partagez votre expérience
              </h2>
            </div>

            <div className="w-full">
              <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-4 sm:p-6 md:p-8">
                  <form onSubmit={handleFeedbackSubmit} className="space-y-6 sm:space-y-8">
                    {/* Informations */}
                    <div className="space-y-4 sm:space-y-6">
                      {/* Nom */}
                      <div>
                        <label className="block text-gray-900 font-medium mb-2 flex items-center text-sm sm:text-base">
                          <i className="fas fa-user text-[#553592] mr-2"></i>
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          name="nom_complet"
                          className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:border-[#553592] focus:ring-2 focus:ring-[#553592]/20 focus:outline-none text-gray-900 text-sm sm:text-base"
                          placeholder="Votre nom complet"
                          required
                        />
                      </div>

                      {/* Ville */}
                      <div>
                        <label className="block text-gray-900 font-medium mb-2 flex items-center text-sm sm:text-base">
                          <i className="fas fa-map-marker-alt text-[#553592] mr-2"></i>
                          Ville *
                        </label>
                        <input
                          type="text"
                          name="ville"
                          className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:border-[#553592] focus:ring-2 focus:ring-[#553592]/20 focus:outline-none text-gray-900 text-sm sm:text-base"
                          placeholder="Votre ville"
                          required
                        />
                      </div>
                    </div>

                    {/* Evaluation */}
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 flex items-center">
                        <i className="fas fa-star text-[#553592] mr-2"></i>
                        Votre évaluation
                      </h3>

                      <div className="relative">
                        <select
                          name="evaluation"
                          className="w-full pl-10 pr-10 py-2.5 sm:py-3 border border-gray-300 rounded-lg
                                     focus:border-[#553592] focus:ring-2 focus:ring-[#553592]/20
                                     focus:outline-none appearance-none text-yellow-400 text-sm sm:text-base"
                          required
                          onChange={(e) => {
                            const value = parseInt(e.target.value);
                            const starsDisplay = document.getElementById("stars-display");
                            if (starsDisplay) {
                              starsDisplay.innerHTML = "";
                              for (let i = 0; i < 5; i++) {
                                const star = document.createElement("span");
                                star.className = `text-lg sm:text-xl ${
                                  i < value ? "text-yellow-400" : "text-gray-300"
                                }`;
                                star.textContent = "★";
                                starsDisplay.appendChild(star);
                              }
                            }
                          }}
                        >
                          <option value="5" className="text-yellow-400">★★★★★</option>
                          <option value="4" className="text-yellow-400">★★★★</option>
                          <option value="3" className="text-yellow-400">★★★</option>
                          <option value="2" className="text-yellow-400">★★</option>
                          <option value="1" className="text-yellow-400">★</option>
                        </select>

                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                          <i className="fas fa-chevron-down text-gray-900"></i>
                        </div>
                      </div>
                    </div>

                    {/* Témoignage */}
                    <div>
                      <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4 flex items-center">
                        <i className="fas fa-comment text-[#553592] mr-2"></i>
                        Votre témoignage
                      </h3>
                      <textarea
                        name="temoignage"
                        rows={4}
                        maxLength={400}
                        className="w-full pl-10 pr-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg
                                   focus:border-[#553592] focus:ring-2 focus:ring-[#553592]/20
                                   focus:outline-none text-gray-900 resize-none text-sm sm:text-base"
                        placeholder="Décrivez votre expérience en détail..."
                        required
                      />
                    </div>

                    
                    <div className="pt-2 sm:pt-4">
                      <button
                        type="submit"
                        className="w-full bg-[#553592] hover:bg-[#4a2f80] text-white
                                   font-medium py-3 px-6 rounded-lg transition-colors
                                   flex items-center justify-center text-sm sm:text-base"
                      >
                        <i className="fas fa-paper-plane mr-2"></i>
                        Envoyer
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll To Top Button */}
        {showScroll && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="
              fixed bottom-20 sm:bottom-6 right-4 sm:right-6
              w-10 h-10 sm:w-12 sm:h-12 rounded-full
              bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#2DD4D9]
              text-white shadow-lg hover:shadow-xl 
              transition-all duration-300 
              flex items-center justify-center
              z-50
              border border-white/20
              hover:scale-105 active:scale-95
            "
            aria-label="Retour en haut de page"
          >
            <svg 
              className="w-5 h-5 sm:w-6 sm:h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2.5" 
                d="M5 10l7-7m0 0l7 7m-7-7v18" 
              />
            </svg>
          </button>
        )}

        {/* WhatsApp Floating Button */}
        <a
          href="https://wa.me/212783339703"
          target="_blank"
          rel="noopener noreferrer"
          className="
            fixed bottom-28 sm:bottom-20 left-4 sm:left-6 p-3 rounded-full
            bg-gradient-to-r from-[#25D366] via-[#1EBEA5] to-[#128C7E]
            text-white text-xl sm:text-2xl shadow-lg hover:opacity-90 transition z-50
            flex items-center justify-center
            w-12 h-12 sm:w-14 sm:h-14
          "
          title="Contactez-nous sur WhatsApp"
        >
          <i className="fab fa-whatsapp"></i>
        </a>
      </main>
    </>
  );
}