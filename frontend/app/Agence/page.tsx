"use client";
import { useState, useEffect } from 'react';
import Link from "next/link";
import { motion } from 'framer-motion';
import Head from 'next/head';

export default function TechStackPage() {
  const [activeStack, setActiveStack] = useState('sitesweb');
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  // État pour les témoignages
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Interface pour les témoignages
  interface Feedback {
    id: number;
    nom_complet: string;
    ville: string;
    evaluation: number;
    temoignage: string;
    date?: string;
  }

  // Détection mobile/tablette
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Fonction pour récupérer les témoignages depuis l'API
  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:8000/api/feedbacks/published");
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setFeedbacks(result.data);
      } else {
        setError(result.message || "Erreur lors de la récupération des témoignages");
      }
    } catch (error) {
      console.error("Erreur API :", error);
      setError("Impossible de charger les témoignages. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const techStacks = {
    sitesweb: {
      title: "Sites Web Performants",
      description: "Solutions web complètes pour présence digitale optimale",
      technologies: [
        {
          category: "Architecture Web",
          color: "#553592",
          items: [
            { name: "Architecture Jamstack", expertise: 98, description: "Performance maximale et sécurité renforcée" },
            { name: "Serverless Functions", expertise: 97, description: "Backend scalable sans gestion d'infrastructure" },
            { name: "CDN Global", expertise: 96, description: "Distribution mondiale pour chargement ultra-rapide" },
            { name: "Headless CMS", expertise: 95, description: "Gestion de contenu flexible et puissante" },
          ]
        },
        {
          category: "Performance & SEO",
          color: "#3B60E2",
          items: [
            { name: "Optimisation Core Web Vitals", expertise: 97, description: "Scores Google parfaits pour meilleur référencement" },
            { name: "SEO Technique Avancé", expertise: 96, description: "Structured Data, sitemaps et optimisation on-page" },
            { name: "Optimisation Images", expertise: 98, description: "Compression avancée et formats modernes" },
            { name: "PWA Native", expertise: 94, description: "Applications web installables avec expérience native" },
          ]
        },
        {
          category: "Fonctionnalités Avancées",
          color: "#2DD4D9",
          items: [
            { name: "E-commerce Complet", expertise: 95, description: "Boutique avec paiements sécurisés et gestion stocks" },
            { name: "Réservations en Ligne", expertise: 96, description: "Système de booking avec notifications et rappels" },
            { name: "Formulaires Intelligents", expertise: 97, description: "Validation, anti-spam et intégration CRM" },
            { name: "Multilingue", expertise: 94, description: "Traduction automatique et gestion de contenu multilangue" },
          ]
        }
      ]
    },
    applications: {
      title: "Applications Sur Mesure",
      description: "Solutions logicielles personnalisées pour vos processus métiers",
      technologies: [
        {
          category: "Applications Mobiles",
          color: "#553592",
          items: [
            { name: "Applications Natives", expertise: 96, description: "Performance optimale iOS et Android" },
            { name: "Applications Cross-Platform", expertise: 95, description: "Une base de code pour toutes les plateformes" },
            { name: "Hors Ligne", expertise: 94, description: "Fonctionnalité complète sans connexion internet" },
            { name: "Notifications Push", expertise: 93, description: "Engagement utilisateur avec notifications personnalisées" },
          ]
        },
        {
          category: "Backend & API",
          color: "#3B60E2",
          items: [
            { name: "API RESTful Modernes", expertise: 97, description: "Architecture API scalable et sécurisée" },
            { name: "Authentification Avancée", expertise: 96, description: "Sécurité multi-niveaux et gestion des sessions" },
            { name: "WebSockets Temps Réel", expertise: 95, description: "Communication instantanée et synchronisation" },
            { name: "Microservices", expertise: 94, description: "Architecture modulaire pour scalabilité maximale" },
          ]
        },
        {
          category: "Base de Données & Stockage",
          color: "#2DD4D9",
          items: [
            { name: "Bases de Données Relationnelles", expertise: 96, description: "Intégrité des données et transactions complexes" },
            { name: "Bases de Données NoSQL", expertise: 95, description: "Flexibilité et performance pour données non structurées" },
            { name: "Cache Hautes Performances", expertise: 97, description: "Accélération des requêtes et réduction de latence" },
            { name: "Stockage Cloud Sécurisé", expertise: 96, description: "Fichiers et médias avec réplication automatique" },
          ]
        }
      ]
    },
    marketing: {
      title: "Marketing Digital",
      description: "Stratégies et outils pour croissance digitale mesurable",
      technologies: [
        {
          category: "Analytics & Tracking",
          color: "#553592",
          items: [
            { name: "Analytics Avancés", expertise: 98, description: "Tracking précis et analyse comportementale utilisateur" },
            { name: "Attribution Multi-Canal", expertise: 97, description: "Compréhension complète du parcours client" },
            { name: "Heatmaps & Session Recording", expertise: 96, description: "Visualisation de l'expérience utilisateur" },
            { name: "A/B Testing", expertise: 95, description: "Tests d'optimisation basés sur données" },
          ]
        },
        {
          category: "Publicité & Acquisition",
          color: "#3B60E2",
          items: [
            { name: "Campagnes SEA Automatisées", expertise: 97, description: "Publicité search et display optimisée" },
            { name: "Publicité Réseaux Sociaux", expertise: 96, description: "Ciblage avancé et retargeting" },
            { name: "Marketing Automation", expertise: 95, description: "Workflows marketing personnalisés et automatisés" },
            { name: "Email Marketing", expertise: 96, description: "Campagnes segmentées et automatisées" },
          ]
        },
        {
          category: "SEO & Contenu",
          color: "#2DD4D9",
          items: [
            { name: "SEO Technique Expert", expertise: 98, description: "Audit complet et optimisation structurelle" },
            { name: "SEO Local", expertise: 97, description: "Optimisation pour recherche géolocalisée" },
            { name: "Content Strategy", expertise: 96, description: "Stratégie de contenu optimisée pour référencement" },
            { name: "Link Building", expertise: 95, description: "Stratégie d'acquisition de backlinks de qualité" },
          ]
        }
      ]
    },
    automation: {
      title: "Automatisation Intelligente",
      description: "Solutions IA pour optimiser et automatiser vos opérations",
      technologies: [
        {
          category: "Intelligence Artificielle",
          color: "#553592",
          items: [
            { name: "Chatbots Intelligents", expertise: 97, description: "Assistants conversationnels avec compréhension contextuelle" },
            { name: "Analyse Automatique de Documents", expertise: 96, description: "OCR avancé et extraction de données" },
            { name: "Recommandations Personnalisées", expertise: 95, description: "Systèmes de recommandation basés sur ML" },
            { name: "Analyse Prédictive", expertise: 94, description: "Prévisions basées sur données historiques" },
          ]
        },
        {
          category: "Automatisation Processus",
          color: "#3B60E2",
          items: [
            { name: "RPA (Robotic Process Automation)", expertise: 98, description: "Automatisation des tâches répétitives" },
            { name: "Workflows Automatisés", expertise: 97, description: "Orchestration de processus métiers complexes" },
            { name: "Intégration de Systèmes", expertise: 96, description: "Connecteurs pour ERP, CRM et outils métiers" },
            { name: "Automatisation No-Code", expertise: 95, description: "Solutions visuelles sans développement" },
          ]
        },
        {
          category: "Data & Intelligence",
          color: "#2DD4D9",
          items: [
            { name: "ETL Automatisés", expertise: 97, description: "Pipeline de données automatisé et monitoring" },
            { name: "Reporting Intelligent", expertise: 96, description: "Dashboards automatisés avec alertes" },
            { name: "Qualité des Données", expertise: 95, description: "Nettoyage et validation automatique des données" },
            { name: "Business Intelligence", expertise: 94, description: "Analyse et visualisation de données business" },
          ]
        }
      ]
    }
  };

  const serviceStats = {
    sitesweb: [
      { value: "20+", label: "Sites déployés" },
      { value: "95/100", label: "Score performance" },
      { value: "+40%", label: "Conversion moyenne" }
    ],
    applications: [
      { value: "20+", label: "Applications live" },
      { value: "4.8★", label: "Note moyenne stores" },
      { value: "99.9%", label: "Uptime garanti" }
    ],
    marketing: [
      { value: "3.5x", label: "ROI moyen" },
      { value: "-35%", label: "Coût acquisition" },
      { value: "+60%", label: "Trafic organique" }
    ],
    automation: [
      { value: "-70%", label: "Tâches manuelles" },
      { value: "95%", label: "Précision IA" },
      { value: "24/7", label: "Opération continue" }
    ]
  };

  const serviceLinks = {
    sitesweb: "/Detailsite",
    applications: "/Detailapp",
    marketing: "/DetailMrg",
    automation: "/DetailAI"
  };

  const serviceIcons = {
    sitesweb: "fas fa-globe",
    applications: "fas fa-mobile-alt",
    marketing: "fas fa-chart-bar",
    automation: "fas fa-robot"
  };

  // Récupérer les données du service actif
  const currentServiceStats = serviceStats[activeStack as keyof typeof serviceStats];
  const currentTechStack = techStacks[activeStack as keyof typeof techStacks];

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      </Head>
      
      {/* Ajouter Font Awesome dans le head */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 md:pb-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 px-4 py-2 md:px-5 md:py-2.5 rounded-full mb-4 md:mb-6 border border-[#553592]/20">
              <div className="w-2 h-2 bg-[#553592] rounded-full animate-pulse"></div>
              <span className="text-[#553592] font-semibold text-xs md:text-sm">TECHNOLOGIES & EXPERTISE</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
              <span className="block">Notre Arsenal</span>
              <span className="block bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#2DD4D9] bg-clip-text text-transparent">
                Technologique
              </span>
            </h1>
            
            <p className="text-base md:text-xl text-gray-600 max-w-3xl mx-auto mb-6 md:mb-10 px-4">
              Des solutions technologiques éprouvées et innovantes pour transformer 
              vos ambitions digitales en résultats concrets et mesurables.
            </p>
            
            {/* Stats par service */}
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8 md:mb-12">
              {currentServiceStats && currentServiceStats.map((stat, idx) => (
                <div key={`service-stat-${activeStack}-${idx}`} className="bg-white p-4 md:p-5 rounded-xl shadow-sm border border-gray-100 min-w-[120px]">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-600 text-xs md:text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Services - Responsive */}
          <div className="flex justify-center mb-8 md:mb-12">
            <div className="inline-flex flex-wrap justify-center gap-2 md:gap-3 bg-gray-100 p-2 md:p-3 rounded-xl md:rounded-2xl max-w-full overflow-x-auto">
              {Object.keys(techStacks).map((key) => (
                <button
                  key={`service-nav-${key}`}
                  onClick={() => setActiveStack(key)}
                  className={`px-3 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl font-medium transition-all duration-300 flex items-center gap-2 md:gap-3 whitespace-nowrap ${
                    activeStack === key 
                      ? 'bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white shadow-lg'
                      : 'text-gray-700 hover:text-[#553592] hover:bg-white'
                  }`}
                >
                  <i className={`${serviceIcons[key as keyof typeof serviceIcons]} text-sm md:text-base`}></i>
                  <span className="text-xs md:text-sm">
                    {key === 'sitesweb' ? 'Sites Web' : 
                     key === 'applications' ? 'Applications' : 
                     key === 'marketing' ? 'Marketing' : 
                     'Automatisation'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stack Technique Active */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 md:mb-12 text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-4">
              {currentTechStack.title}
            </h2>
            <p className="text-gray-600 text-base md:text-xl max-w-3xl mx-auto px-4">
              {currentTechStack.description}
            </p>
          </div>

          {/* Grid Technologies - Responsive */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
            {currentTechStack.technologies.map((category, catIdx) => (
              <div key={`tech-category-${activeStack}-${catIdx}`} className="group">
                <div className="h-full bg-gradient-to-b from-white to-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 hover:shadow-xl md:hover:shadow-2xl transition-all duration-500">
                  {/* Category Header */}
                  <div className="flex items-center mb-6 md:mb-8">
                    <div 
                      className="w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl flex items-center justify-center mr-4 md:mr-5 shadow-lg"
                      style={{ 
                        background: `linear-gradient(135deg, ${category.color}15, ${category.color}25)`,
                        border: `2px solid ${category.color}20`
                      }}
                    >
                      <div className="text-xl md:text-2xl font-bold" style={{ color: category.color }}>
                        {category.category.split(' ').map(w => w[0]).join('')}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-gray-900">{category.category}</h3>
                      <div className="text-xs md:text-sm text-gray-600 mt-1">Expertise certifiée</div>
                    </div>
                  </div>

                  <div className="space-y-4 md:space-y-6">
                    {category.items.map((tech, techIdx) => {
                      const techKey = `${activeStack}-${catIdx}-${techIdx}-${tech.name.replace(/\s+/g, '-')}`;
                      return (
                        <div 
                          key={techKey}
                          className="group/item"
                          onMouseEnter={() => !isMobile && setHoveredTech(techKey)}
                          onMouseLeave={() => !isMobile && setHoveredTech(null)}
                          onClick={() => isMobile && setHoveredTech(hoveredTech === techKey ? null : techKey)}
                        >
                          <div className={`p-4 md:p-5 rounded-xl transition-all duration-300 ${
                            hoveredTech === techKey 
                              ? 'bg-gradient-to-r from-gray-50 to-white border border-gray-200 shadow-sm' 
                              : 'hover:bg-gray-50'
                          }`}>
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                              <div className="flex items-center">
                                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full mr-3" style={{ backgroundColor: category.color }}></div>
                                <h4 className="font-bold text-gray-900 text-base md:text-lg">{tech.name}</h4>
                              </div>
                              <div className="flex items-center">
                                <div className="text-sm font-bold mr-3" style={{ color: category.color }}>
                                  {tech.expertise}%
                                </div>
                                <div className="w-16 md:w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full rounded-full transition-all duration-500"
                                    style={{ 
                                      width: `${tech.expertise}%`,
                                      background: `linear-gradient(to right, ${category.color}, ${category.color}80)`
                                    }}
                                  ></div>
                                </div>
                              </div>
                            </div>
                            <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{tech.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Processus de Développement */}
          <div className="bg-gradient-to-r from-[#553592]/5 to-[#2DD4D9]/5 rounded-2xl p-6 md:p-8 mb-8 md:mb-12">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8 text-center">
              Notre Processus pour <span className="text-[#553592]">{currentTechStack.title}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                {
                  step: "01",
                  title: "Analyse & Conception",
                  description: "Étude approfondie des besoins et conception de l'architecture",
                  color: "#553592"
                },
                {
                  step: "02",
                  title: "Développement & Test",
                  description: "Développement itératif avec tests continus et validation",
                  color: "#3B60E2"
                },
                {
                  step: "03",
                  title: "Déploiement & Optimisation",
                  description: "Mise en production et optimisation des performances",
                  color: "#2DD4D9"
                },
                {
                  step: "04",
                  title: "Support & Évolution",
                  description: "Maintenance continue et évolutions futures",
                  color: "#553592"
                }
              ].map((step, idx) => (
                <div key={`process-step-${activeStack}-${idx}`} className="bg-white rounded-xl p-4 md:p-6 shadow-sm">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-3 md:mb-4" style={{ backgroundColor: `${step.color}15` }}>
                    <div className="font-bold text-base md:text-lg" style={{ color: step.color }}>{step.step}</div>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">{step.title}</h4>
                  <p className="text-gray-600 text-xs md:text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Avantages Compétitifs */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#3B60E2]/10 to-[#2DD4D9]/10 px-4 py-2 md:px-5 md:py-2.5 rounded-full mb-4 md:mb-6 border border-[#3B60E2]/20">
              <i className="fas fa-award text-[#3B60E2] text-sm md:text-base"></i>
              <span className="text-[#3B60E2] font-semibold text-xs md:text-sm">NOS AVANTAGES CLÉS</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Pourquoi nous <span className="text-[#553592]">choisir</span> ?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: "shield-alt",
                title: "Sécurité Maximale",
                description: "Systèmes sécurisés avec chiffrement de bout en bout, conformité RGPD et protection DDoS avancée",
                color: "#553592"
              },
              {
                icon: "tachometer-alt",
                title: "Performance Garantie",
                description: "Optimisation continue pour des temps de chargement minimaux et une expérience utilisateur fluide",
                color: "#3B60E2"
              },
              {
                icon: "expand-arrows-alt",
                title: "Scalabilité Infinie",
                description: "Architectures conçues pour évoluer avec votre croissance, sans interruption de service",
                color: "#2DD4D9"
              },
              {
                icon: "headset",
                title: "Support Premium",
                description: "Équipe dédiée disponible 24/7 pour maintenance, assistance et formations personnalisées",
                color: "#553592"
              },
              {
                icon: "chart-line",
                title: "ROI Mesurable",
                description: "Approche data-driven avec suivi précis des performances et retours sur investissement garantis",
                color: "#3B60E2"
              },
              {
                icon: "sync-alt",
                title: "Innovation Continue",
                description: "Veille technologique permanente et intégration des dernières innovations du marché",
                color: "#2DD4D9"
              }
            ].map((advantage, idx) => (
              <div key={`advantage-${idx}`} className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 border border-gray-200 hover:shadow-lg md:hover:shadow-xl hover:-translate-y-1 md:hover:-translate-y-2 transition-all duration-500">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6" style={{ backgroundColor: `${advantage.color}15` }}>
                  <i className={`fas fa-${advantage.icon} text-lg md:text-2xl`} style={{ color: advantage.color }}></i>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-4">{advantage.title}</h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparaison Services - Version Mobile Optimisée */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Solutions pour <span className="text-[#553592]">chaque besoin</span>
            </h2>
            <p className="text-gray-600 text-base md:text-xl max-w-3xl mx-auto px-4">
              Chaque service apporte une expertise spécifique adaptée à vos objectifs digitaux
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Version Table pour desktop, Cards pour mobile */}
              <div className="hidden md:block">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-6 font-bold text-gray-900 text-lg">Caractéristiques</th>
                      {Object.keys(techStacks).map((service) => (
                        <th key={`service-header-${service}`} className="text-center py-4 px-6">
                          <div className="flex flex-col items-center">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 flex items-center justify-center mb-3">
                              <i className={`${serviceIcons[service as keyof typeof serviceIcons]} text-[#553592] text-xl`}></i>
                            </div>
                            <span className="font-bold text-gray-900">{techStacks[service as keyof typeof techStacks].title}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { 
                        critere: "Délai moyen de livraison", 
                        sitesweb: "2-6 semaines", 
                        applications: "3-8 semaines", 
                        marketing: "3-8 semaines", 
                        automation: "4-8 semaines" 
                      },
                      { 
                        critere: "Investissement recommandé", 
                        sitesweb: "1500 DH", 
                        applications: "2000 DH", 
                        marketing: "1500 DH", 
                        automation: "1500 DH" 
                      },
                    ].map((row, idx) => (
                      <tr key={`comparison-row-${idx}`} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-6 font-medium text-gray-900">{row.critere}</td>
                        {Object.keys(techStacks).map((service) => (
                          <td key={`comparison-cell-${service}-${idx}`} className="text-center py-4 px-6">
                            <div className={`font-medium ${
                              row[service as keyof typeof row].includes('DH') ? 'text-black' : 
                              'text-gray-700'
                            }`}>
                              {row[service as keyof typeof row]}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Version Mobile - Cards */}
              <div className="md:hidden space-y-6">
                {Object.keys(techStacks).map((service) => (
                  <div key={`mobile-service-${service}`} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 flex items-center justify-center mr-4">
                        <i className={`${serviceIcons[service as keyof typeof serviceIcons]} text-[#553592] text-xl`}></i>
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{techStacks[service as keyof typeof techStacks].title}</h3>
                        <p className="text-gray-600 text-sm">{techStacks[service as keyof typeof techStacks].description}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Délai moyen de livraison</span>
                        <span className="font-medium text-gray-900">
                          {service === 'sitesweb' ? '2-6 semaines' : 
                           service === 'applications' ? '3-8 semaines' : 
                           service === 'marketing' ? '3-8 semaines' : 
                           '4-8 semaines'}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">Investissement recommandé</span>
                        <span className="font-medium text-black">
                          {service === 'sitesweb' ? '1500 DH' : 
                           service === 'applications' ? '2000 DH' : 
                           service === 'marketing' ? '1500 DH' : 
                           '1500 DH'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 md:mb-16 text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#2DD4D9]/10 to-[#553592]/10 px-4 py-2 md:px-5 md:py-2.5 rounded-full mb-4 md:mb-6 border border-[#2DD4D9]/20">
              <i className="fas fa-comment-dots text-[#553592] text-sm md:text-base"></i>
              <span className="text-[#553592] font-semibold text-xs md:text-sm">SATISFACTION CLIENT</span>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
              Ce que nos clients <span className="text-[#553592]">disent</span>
            </h2>
          </div>

          {/* Section de feedbacks */}
          {loading ? (
            <div className="text-center py-8 md:py-12">
              <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-b-2 border-[#553592] mx-auto mb-3 md:mb-4"></div>
              <p className="text-gray-600 text-sm md:text-base">Chargement des témoignages...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8 md:py-12">
              <i className="fas fa-exclamation-triangle text-yellow-500 text-3xl md:text-4xl mb-3 md:mb-4"></i>
              <p className="text-gray-600 text-sm md:text-base">{error}</p>
            </div>
          ) : feedbacks.length === 0 ? (
            <div className="text-center py-8 md:py-12">
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 max-w-md mx-auto">
                <i className="fas fa-comments text-gray-300 text-4xl md:text-5xl mb-3 md:mb-4"></i>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Aucun témoignage pour le moment</h3>
                <p className="text-gray-600 text-sm md:text-base">Soyez le premier à partager votre expérience !</p>
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 h-2 bg-gradient-to-r from-[#553592]/20 via-[#3B60E2]/20 to-[#2DD4D9]/20 transform -translate-y-1/2 rounded-full hidden md:block"></div>
              
              <div className="relative overflow-x-auto pb-4 md:pb-8 pt-2 md:pt-4">
                <div className="flex gap-4 md:gap-6 min-w-max px-4 md:px-12">
                  {feedbacks.map((feedback: Feedback, index) => (
                    <motion.div
                      key={`feedback-${feedback.id}-${index}`}
                      className="flex-shrink-0 w-72 md:w-80"
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <div className="bg-white rounded-xl shadow-md md:shadow-lg border border-gray-200 overflow-hidden hover:shadow-lg md:hover:shadow-xl transition-all duration-300">
                        <div className="h-2 bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#2DD4D9]"></div>
                        
                        <div className="p-4 md:p-6">
                          <div className="flex items-center justify-between mb-3 md:mb-4">
                            <div className="flex items-center">
                              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-r from-[#553592]/20 to-[#3B60E2]/20 rounded-full flex items-center justify-center mr-3">
                                <span className="text-[#553592] font-bold text-base md:text-lg">
                                  {feedback.nom_complet.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <h4 className="font-bold text-gray-900 text-sm md:text-base">{feedback.nom_complet}</h4>
                                <div className="flex items-center mt-1">
                                  <i className="fas fa-map-marker-alt text-gray-400 text-xs mr-1"></i>
                                  <span className="text-gray-500 text-xs md:text-sm">{feedback.ville}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="mb-3 md:mb-4">
                            <div className="flex mb-2">
                              {[...Array(5)].map((_, i) => (
                                <span
                                  key={`feedback-star-${feedback.id}-${i}`}
                                  className={`text-base md:text-lg ${i < feedback.evaluation ? "text-yellow-400" : "text-gray-200"}`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                            <p className="text-gray-700 italic leading-relaxed text-sm md:text-base">
                              "{feedback.temoignage.length > 120 ? feedback.temoignage.substring(0, 120) + '...' : feedback.temoignage}"
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-12 shadow-xl md:shadow-2xl border border-gray-200">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6">
                Prêt à <span className="text-[#553592]">transformer</span> votre entreprise ?
              </h2>
              <p className="text-gray-600 text-base md:text-xl max-w-2xl mx-auto px-4">
                Discutons de votre projet et choisissons ensemble la meilleure solution technologique
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <i className="fas fa-calendar-check text-[#553592] text-xl md:text-2xl"></i>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-4">Consultation Gratuite</h3>
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">Audit stratégique de votre projet digital</p>
                <Link 
                  href="./contact"
                  className="inline-block px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white font-semibold rounded-lg md:rounded-xl hover:shadow-lg md:hover:shadow-xl transition-all duration-300 text-sm md:text-base w-full md:w-auto"
                >
                  Contacter nos experts
                </Link>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-[#3B60E2]/10 to-[#2DD4D9]/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <i className="fas fa-file-invoice-dollar text-[#3B60E2] text-xl md:text-2xl"></i>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-4">Devis Personnalisé</h3>
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">Estimation précise adaptée à votre projet</p>
                <Link 
                  href="/Devis"
                  className="inline-block px-4 py-2 md:px-6 md:py-3 bg-white border-2 border-[#3B60E2] text-[#3B60E2] font-semibold rounded-lg md:rounded-xl hover:bg-[#3B60E2] hover:text-white transition-all duration-300 text-sm md:text-base w-full md:w-auto"
                >
                  Demander un devis
                </Link>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-[#2DD4D9]/10 to-[#553592]/10 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <i className={`${serviceIcons[activeStack as keyof typeof serviceIcons]} text-[#2DD4D9] text-xl md:text-2xl`}></i>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-4">Plus d'Informations</h3>
                <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">Découvrez notre service en détail</p>
                <Link 
                  href={serviceLinks[activeStack as keyof typeof serviceLinks]}
                  className="inline-block px-4 py-2 md:px-6 md:py-3 bg-gradient-to-r from-[#2DD4D9] to-[#553592] text-white font-semibold rounded-lg md:rounded-xl hover:shadow-lg md:hover:shadow-xl transition-all duration-300 text-sm md:text-base w-full md:w-auto"
                >
                  Explorer {currentTechStack.title}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}