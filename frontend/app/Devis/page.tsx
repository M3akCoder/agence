"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";

export default function DevisForm() {
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    email: "",
    telephone: "",
    typeService: "",
    description: "",
    delai: "",
    budget: "",
    fichier: null as File | null,
    infosSupp: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const { name, value, files } = target;

    if (files && files.length > 0) {
      setFormData({ ...formData, [name]: files[0] });
      setFileName(files[0].name);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formPayload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) formPayload.append(key, value as any);
      });

      await axios.post(
        "http://127.0.0.1:8000/api/devis",
        formPayload,
        {
          headers: {
            "Accept": "application/json",
          },
        }
      );

      // Afficher l'animation de succès
      setShowSuccess(true);
      
      // Réinitialiser le formulaire après 3 secondes
      setTimeout(() => {
        setFormData({
          prenom: "",
          nom: "",
          email: "",
          telephone: "",
          typeService: "",
          description: "",
          delai: "",
          budget: "",
          fichier: null,
          infosSupp: "",
        });
        setFileName("");
        setShowSuccess(false);
      }, 3000);

    } catch (error: any) {
      console.error("Erreur lors de l'envoi du devis:", error);
      if (error.response) {
        console.error("Détails erreur serveur:", error.response.data);
      }
      alert("Erreur lors de l'envoi, veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileRemove = () => {
    setFormData({ ...formData, fichier: null });
    setFileName("");
  };

  return (
    <div className="min-h-screen bg-white py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animation de succès */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="animate-success-popup bg-white rounded-2xl md:rounded-3xl shadow-2xl p-6 sm:p-8 max-w-sm sm:max-w-md mx-4 text-center relative overflow-hidden">
            {/* Confettis animés */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 animate-confetti"
                  style={{
                    backgroundColor: ['#38bdf8', '#0ea5e9', '#0284c7', '#4c84a3ff', '#25404bff'][i % 5],
                    left: `${Math.random() * 100}%`,
                    top: '-10px',
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random() * 2}s`,
                  }}
                />
              ))}
            </div>

            <div className="relative mb-4 sm:mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full animate-ping opacity-20"></div>
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <svg 
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white animate-checkmark" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={3} 
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 animate-fade-in">
              Demande envoyée avec succès !
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 animate-fade-in delay-200">
              Votre demande de devis a été transmise. Notre équipe vous contactera sous 24h.
            </p>
            
            <div className="animate-fade-in delay-400">
              <button
                onClick={() => setShowSuccess(false)}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-sky-400 to-blue-600 text-white font-semibold rounded-lg sm:rounded-xl text-sm sm:text-base hover:from-sky-500 hover:to-blue-700 transform hover:scale-105 transition duration-300 shadow-lg"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Demande de Devis Personnalisé
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Partagez votre projet et recevez une estimation sur mesure sous 24h
          </p>
        </div>

        <div className="bg-white rounded-xl sm:rounded-2xl md:rounded-3xl shadow-lg sm:shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-sky-400 via-blue-500 to-blue-600 p-4 sm:p-5 md:p-6">
            <div className="flex items-center justify-center max-w-2xl mx-auto">
              {['Contact', 'Projet', 'Documents'].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className={`flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border-2 ${
                    index === 0 
                      ? 'bg-white text-blue-600 border-white shadow-sm sm:shadow-md' 
                      : 'bg-white/20 text-white border-white/30'
                  } font-bold text-xs sm:text-sm md:text-sm`}>
                    {index + 1}
                  </div>
                  <span className={`ml-1 sm:ml-2 font-medium text-xs sm:text-sm md:text-base ${
                    index === 0 ? 'text-white' : 'text-blue-100'
                  }`}>
                    {step}
                  </span>
                  {index < 2 && (
                    <div className="w-8 sm:w-10 md:w-12 h-1 bg-gradient-to-r from-sky-300 to-blue-400 mx-2 sm:mx-3 md:mx-4 rounded-full"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
            {/* Informations de Contact */}
            <div className="mb-6 sm:mb-8 md:mb-10 p-4 sm:p-5 md:p-6 bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl sm:rounded-2xl border border-blue-100">
              <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                <div className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full mr-2 sm:mr-3 shadow-sm">
                  <span className="text-white font-bold text-xs sm:text-sm">1</span>
                </div>
                <h2 className="text-lg sm:text-xl md:text-xl font-bold text-gray-900">
                  Informations de Contact
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700">
                    Prénom *
                  </label>
                  <input
                    name="prenom"
                    type="text"
                    required
                    value={formData.prenom}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 focus:outline-none"
                    placeholder="Votre prénom"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700">
                    Nom *
                  </label>
                  <input
                    name="nom"
                    type="text"
                    required
                    value={formData.nom}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 focus:outline-none"
                    placeholder="Votre nom"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700">
                    Email *
                  </label>
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 focus:outline-none"
                    placeholder="votre@email.com"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700">
                    Téléphone *
                  </label>
                  <input
                    name="telephone"
                    type="tel"
                    required
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 focus:outline-none"
                    placeholder="+212 6 XX XX XX XX"
                  />
                </div>
                
               
              </div>
            </div>

            {/* Détails du Projet */}
            <div className="mb-6 sm:mb-8 md:mb-10 p-4 sm:p-5 md:p-6 bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl sm:rounded-2xl border border-blue-100">
              <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                <div className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full mr-2 sm:mr-3 shadow-sm">
                  <span className="text-white font-bold text-xs sm:text-sm">2</span>
                </div>
                <h2 className="text-lg sm:text-xl md:text-xl font-bold text-gray-900">
                  Détails du Projet
                </h2>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700">
                    Type de service *
                  </label>
                  <select
                    name="typeService"
                    required
                    value={formData.typeService}
                    onChange={handleChange}
                    className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 appearance-none focus:outline-none text-gray-800 bg-white"
                  >
                    <option value="">Sélectionnez un service</option>
                    <option value="siteweb">Création de site web</option>
                    <option value="app">Application mobile</option>
                    <option value="ecommerce">Marketing Digital</option>
                    <option value="seo">Automatisation AI</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-900">
                    Description du projet *
                  </label>
                  <textarea
                    name="description"
                    required
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 resize-none focus:outline-none text-gray-800 bg-white"
                    placeholder="Décrivez votre projet en détail..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-1">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700">
                      Délai souhaité *
                    </label>
                    <select
                      name="delai"
                      required
                      value={formData.delai}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 focus:outline-none text-gray-800 bg-white"
                    >
                      <option value="">Choisissez un délai</option>
                      <option value="urgent">🚀 Urgent (1-2 semaines)</option>
                      <option value="1mois">📅 1 mois</option>
                      <option value="2mois">🗓️ 2 mois</option>
                      <option value="3mois">⏳ 3 mois ou plus</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700">
                      Budget estimé *
                    </label>
                    <select
                      name="budget"
                      required
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 focus:outline-none text-gray-800 bg-white"
                    >
                      <option value="">Sélectionnez un budget</option>
                      <option value="1500">💰 1 500 - 3 000 DH</option>
                      <option value="3000">💵 3 000 - 6 000 DH</option>
                      <option value="6000">💎 6 000 - 12 000 DH</option>
                      <option value="12000">🏆 +12 000 DH</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Documents Optionnels */}
            <div className="mb-6 sm:mb-8 md:mb-10 p-4 sm:p-5 md:p-6 bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl sm:rounded-2xl border border-blue-100">
              <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
                <div className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-gradient-to-r from-sky-400 to-blue-600 rounded-full mr-2 sm:mr-3 shadow-sm">
                  <span className="text-white font-bold text-xs sm:text-sm">3</span>
                </div>
                <h2 className="text-lg sm:text-xl md:text-xl font-bold text-gray-900">
                  Documents 
                </h2>
              </div>
              
              <div className="bg-white rounded-lg sm:rounded-xl p-3 sm:p-4 border border-gray-200">
                <div className="space-y-3">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700">
                    Joindre un fichier
                  </label>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                    <input
                      type="file"
                      name="fichier"
                      onChange={handleChange}
                      className="block w-full text-xs sm:text-sm text-gray-600 file:mr-2 sm:file:mr-3 file:py-1.5 sm:file:py-2 file:px-2 sm:file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 transition duration-200"
                      id="fileUpload"
                    />
                    
                    {fileName && (
                      <div className="flex items-center space-x-2 bg-blue-50 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg border border-blue-100">
                        <svg className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="text-xs text-gray-700 truncate max-w-[150px] sm:max-w-xs">{fileName}</span>
                        <button
                          type="button"
                          onClick={handleFileRemove}
                          className="text-gray-400 hover:text-red-500 transition duration-200 ml-1"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Informations Complémentaires - Optionnel */}
            <div className="mb-6 sm:mb-8 md:mb-10 p-4 sm:p-5 md:p-6 bg-gradient-to-r from-blue-50 to-sky-50 rounded-xl sm:rounded-2xl border border-blue-100">
              <div className="space-y-1">
                <label className="block text-xs sm:text-sm font-medium text-gray-700">
                  Notes supplémentaires (optionnel)
                </label>
                <textarea
                  name="infosSupp"
                  value={formData.infosSupp}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-3 py-2 sm:py-2.5 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition duration-200 resize-none focus:outline-none text-gray-800 bg-white"
                  placeholder="Contraintes techniques, préférences de design, technologies spécifiques..."
                />
              </div>
            </div>

            {/* Bouton d'envoi */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3 bg-gradient-to-r from-sky-400 to-blue-600 text-white font-bold rounded-lg sm:rounded-xl md:rounded-xl hover:from-sky-500 hover:to-blue-700 transform hover:scale-105 transition duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group text-sm sm:text-base md:text-base w-full sm:w-auto"
              >
                {/* Effet de brillance */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 sm:h-5 sm:w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Envoyer ma demande de devis
                  </>
                )}
              </button>
              
              <p className="text-gray-500 text-xs sm:text-sm mt-3 sm:mt-4">
                ⚡ Réponse garantie sous 24 heures ouvrées
              </p>
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes successPopup {
          0% {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
          }
          70% {
            transform: scale(1.05) translateY(-5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        
        @keyframes checkmark {
          0% {
            stroke-dashoffset: 50;
            opacity: 0;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
        
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-success-popup {
          animation: successPopup 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        
        .animate-checkmark {
          animation: checkmark 0.5s ease-out 0.3s forwards;
        }
        
        .animate-confetti {
          animation: confetti linear forwards;
        }
        
        .animate-fade-in {
          opacity: 0;
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .delay-200 {
          animation-delay: 0.2s;
        }
        
        .delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}