"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  CheckCircle, 
  ArrowRight, 
  TrendingUp, 
  Target, 
  Users, 
  Mail,
  Search,
  Hash,
  Globe,
  BarChart3,
  Settings,
  Clock,
  ChevronRight,
  Sparkles,
  Zap,
  Shield,
  RefreshCw,
  Headphones,
  Award,
  MessageSquare,
  Cloud,
  Terminal,
  Code,
  PieChart,
  FileText,
  Smartphone,
  Building,
  Rocket,
  ShieldCheck,
  MonitorSmartphone,
  Briefcase,
  Palette as Brush,
  LineChart,
  Megaphone,
  Camera,
  ThumbsUp
} from "lucide-react";

// Types
interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  popular?: boolean;
  color: string;
  onSelect: () => void;
}

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
}

// Carte de service
function ServiceCard({ icon, title, description, features, popular, color, onSelect }: ServiceCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    // Rediriger vers la page de devis avec la formule sélectionnée
    router.push(`/Devis?formule=${encodeURIComponent(title)}`);
  };

  return (
    <div 
      className={`relative p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl transition-all duration-500 transform hover:-translate-y-1 md:hover:-translate-y-2 border-2 cursor-pointer ${
        popular 
          ? `shadow-lg sm:shadow-xl ${color === 'blue' ? 'border-[#3B60E2] shadow-[#3B60E2]/10' : color === 'purple' ? 'border-[#553592] shadow-[#553592]/10' : 'border-[#553592] shadow-[#553592]/10'}`
          : 'border-gray-100 shadow-md sm:shadow-lg hover:shadow-lg sm:hover:shadow-xl'
      } bg-white h-full flex flex-col`}
      onClick={handleCardClick}
    >
      {popular && (
        <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
          <span className={`px-3 sm:px-4 md:px-5 py-1 rounded-full text-xs font-semibold shadow-md whitespace-nowrap ${
            color === 'blue' ? 'bg-[#3B60E2] text-white' : 
            color === 'purple' ? 'bg-[#553592] text-white' : 
            'bg-[#553592] text-white'
          }`}>
            ⭐ Recommandé
          </span>
        </div>
      )}
      
      <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl flex-shrink-0 ${
          color === 'blue' ? 'bg-[#3B60E2]/10' : 
          color === 'purple' ? 'bg-[#553592]/10' : 
          'bg-[#553592]/10'
        }`}>
          <div className="w-5 h-5 sm:w-6 sm:h-6">
            {icon}
          </div>
        </div>
        <div className="flex-1">
          <h3 className={`text-lg sm:text-xl md:text-2xl font-bold ${
            color === 'blue' ? 'text-[#3B60E2]' : 
            color === 'purple' ? 'text-[#553592]' : 
            'text-[#553592]'
          }`}>{title}</h3>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm flex-grow">{description}</p>
      
      <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2 sm:gap-3">
            <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
              color === 'blue' ? 'text-[#3B60E2]' : 
              color === 'purple' ? 'text-[#553592]' : 
              'text-[#553592]'
            }`} />
            <span className="text-gray-700 text-xs sm:text-sm leading-tight">{feature}</span>
          </div>
        ))}
      </div>
      
      <div className="pt-4 sm:pt-6 border-t border-gray-100 mt-auto">
        <button
          onClick={handleCardClick}
          className={`w-full py-2 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base ${
            color === 'blue' 
              ? 'bg-gradient-to-r from-[#3B60E2] to-[#553592] text-white hover:shadow-lg hover:shadow-[#3B60E2]/20' : 
            color === 'purple'
              ? 'bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white hover:shadow-lg hover:shadow-[#553592]/20' :
              'bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white hover:shadow-lg hover:shadow-[#553592]/20'
          }`}
        >
          <span>Demander un devis</span>
          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
        </button>
        <p className="text-gray-500 text-xs text-center mt-1 sm:mt-2">
          Cliquez pour obtenir un devis personnalisé
        </p>
      </div>
    </div>
  );
}

// Étape de processus
function ProcessStep({ number, title, description, duration, deliverables }: ProcessStepProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative group">
      <div className="flex items-start gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-gray-100 shadow-sm sm:shadow-md hover:shadow-md sm:hover:shadow-lg transition-all duration-300">
        <div className="flex-shrink-0 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-[#553592] to-[#3B60E2] rounded-lg sm:rounded-xl blur opacity-10 group-hover:opacity-20 transition"></div>
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#553592] to-[#3B60E2] flex items-center justify-center text-white font-bold text-base sm:text-lg">
            {number}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2 sm:mb-3">
            <div className="min-w-0 pr-2">
              <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2 truncate">{title}</h4>
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 sm:mb-3">
                <Clock className="w-3 h-3 text-[#553592] flex-shrink-0" />
                <span>{duration}</span>
              </div>
            </div>
            {deliverables.length > 0 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
              >
                <ChevronRight className={`w-4 h-4 text-[#553592] transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
              </button>
            )}
          </div>
          
          <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">{description}</p>
          
          {isExpanded && deliverables.length > 0 && (
            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100 animate-fadeIn">
              <h5 className="text-xs font-semibold text-gray-700 mb-1 sm:mb-2">Livrables inclus :</h5>
              <div className="grid grid-cols-1 gap-1 sm:gap-1.5">
                {deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#553592] flex-shrink-0"></div>
                    <span className="break-words">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Page principale MARKETING DIGITAL
export default function Detailautre() {
  const router = useRouter();

  const handleFormulaSelect = (formula: string) => {
    router.push(`/Devis?formule=${encodeURIComponent(formula)}`);
  };

  const handleContactRedirect = () => {
    router.push('/contact');
  };

  const services: ServiceCardProps[] = [
    {
      icon: <Megaphone className="w-full h-full text-[#3B60E2]" />,
      title: "ESSENTIEL",
      description: "Pack de base pour les TPE/PME souhaitant augmenter leur visibilité digitale avec des actions ciblées.",
      features: [
        "Audit SEO complet",
        "Optimisation on-page de base",
        "Création de contenu (1 article/mois)",
        "Gestion réseaux sociaux (3 posts/semaine)",
        "Reporting mensuel",
        "Consultation stratégique mensuelle"
      ],
      color: "blue",
      popular: true,
      onSelect: () => handleFormulaSelect("ESSENTIEL")
    },
    {
      icon: <Target className="w-full h-full text-[#553592]" />,
      title: "PROFESSIONNEL",
      description: "Solution complète pour les entreprises désireuses d'accélérer leur croissance digitale avec des campagnes multi-canaux.",
      features: [
        "Stratégie marketing 360°",
        "Campagnes Google Ads & Facebook Ads",
        "Email marketing automatisé",
        "SEO technique avancé",
        "Gestion complète réseaux sociaux",
        "Analyse concurrentielle approfondie"
      ],
      color: "purple",
      onSelect: () => handleFormulaSelect("PROFESSIONNEL")
    },
    {
      icon: <TrendingUp className="w-full h-full text-[#553592]" />,
      title: "ENTERPRISE",
      description: "Stratégie marketing globale avec optimisation continue pour les grandes entreprises cherchant la domination digitale.",
      features: [
        "Stratégie omnicanale intégrée",
        "Campagnes publicitaires premium",
        "Marketing automation avancé",
        "Analytics prédictif & machine learning",
        "Gestion de crise & e-réputation",
        "Développement de stratégie content marketing"
      ],
      color: "purple",
      onSelect: () => handleFormulaSelect("ENTERPRISE")
    }
  ];

  const additionalServices = [
    { 
      icon: <Camera className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, 
      title: "Production Vidéo", 
      desc: "Création de contenu vidéo pour réseaux" 
    },
    { 
      icon: <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, 
      title: "Influence Marketing", 
      desc: "Campagnes avec influenceurs" 
    },
    { 
      icon: <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, 
      title: "SEO International", 
      desc: "Optimisation multi-marchés" 
    },
    { 
      icon: <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, 
      title: "Chatbots Marketing", 
      desc: "Automatisation via chatbots" 
    },
  ];

  const processSteps: ProcessStepProps[] = [
    {
      number: "01",
      title: "Audit & Stratégie",
      description: "Analyse approfondie de votre marché, concurrents et positionnement digital pour définir une stratégie gagnante.",
      duration: "1-2 semaines",
      deliverables: [
        "Audit digital complet",
        "Analyse concurrentielle détaillée",
        "Personas acheteurs",
        "Roadmap stratégique"
      ]
    },
    {
      number: "02",
      title: "Mise en Œuvre",
      description: "Déploiement des campagnes multi-canaux, optimisation technique et création de contenus engageants.",
      duration: "2-3 semaines",
      deliverables: [
        "Campagnes publicitaires lancées",
        "Optimisations SEO effectuées",
        "Calendrier éditoriel",
        "Templates de communication"
      ]
    },
    {
      number: "03",
      title: "Optimisation & Test",
      description: "Suivi des performances, A/B testing et ajustements continus pour maximiser le retour sur investissement.",
      duration: "En continu",
      deliverables: [
        "Dashboard de performance",
        "Rapports d'optimisation",
        "Tests de conversion",
        "Recommandations stratégiques"
      ]
    },
    {
      number: "04",
      title: "Reporting & Croissance",
      description: "Analyse des résultats, ajustement de la stratégie et planification de la croissance à long terme.",
      duration: "Mensuel/Trimestriel",
      deliverables: [
        "Rapports détaillés de performance",
        "Analyse ROI complète",
        "Plan de croissance stratégique",
        "Prévisions et projections"
      ]
    }
  ];

  const includedFeatures = [
    { icon: <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "SEO Expert", desc: "Optimisation référencement naturel" },
    { icon: <Target className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Publicité Précise", desc: "Campagnes ciblées et optimisées" },
    { icon: <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "ROI Mesurable", desc: "Suivi précis des performances" },
    { icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Social Media", desc: "Gestion complète des réseaux" },
    { icon: <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Email Marketing", desc: "Campagnes automatisées et personnalisées" },
    { icon: <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Optimisation Continue", desc: "Ajustements en temps réel" },
    { icon: <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Support Stratégique", desc: "Consultation et conseils experts" },
    { icon: <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Analytics Avancé", desc: "Données et insights actionnables" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-12 md:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-5 md:mb-6 border border-[#553592]/20">
              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-[#553592]" />
              <span className="text-[#553592] font-medium text-xs sm:text-sm">STRATÉGIES MARKETING DIGITAL</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 tracking-tight px-2 sm:px-0">
              <span className="block text-gray-900">Transformez Votre</span>
              <span className="bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#553592] bg-clip-text text-transparent">
                Visibilité Digitale
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
              Des stratégies digitales sur-mesure pour augmenter votre visibilité, générer des leads qualifiés et booster vos ventes.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button 
                onClick={() => document.getElementById('formules')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-[#553592]/20 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center text-sm sm:text-base"
              >
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                Découvrir nos offres
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </button>
              <button 
                onClick={handleContactRedirect}
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-[#553592] border border-[#553592]/30 rounded-lg font-semibold hover:bg-[#553592]/5 transition flex items-center gap-2 w-full sm:w-auto justify-center text-sm sm:text-base"
              >
                <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-[#553592]" />
                Nous contacter
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {[
              { value: "+40%", label: "Trafic organique", icon: "📈" },
              { value: "3-5x", label: "ROI publicitaire", icon: "💰" },
              { value: "+60%", label: "Engagement social", icon: "💬" },
              { value: "+35%", label: "Taux conversion", icon: "🎯" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-3 sm:p-4 rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="text-base sm:text-lg mb-1">{stat.icon}</div>
                <div className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-xs font-medium leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formules Section */}
      <section id="formules" className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 text-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Nos Offres Marketing Digital
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base px-2 sm:px-0">
              Des solutions complètes et modulables adaptées à chaque étape de votre croissance digitale. 
              Toutes nos formules incluent un accompagnement stratégique personnalisé.
            </p>
            <p className="text-[#553592] font-medium text-xs sm:text-sm mt-2">
              👇 Cliquez sur une offre pour demander un devis personnalisé
            </p>
          </div>

          {/* Grid des formules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mb-12 sm:mb-16">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>

        
        </div>
      </section>

      {/* Avantages Section */}
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#553592]/5 to-transparent text-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
              Ce que nous apportons à votre stratégie digitale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {includedFeatures.map((feature, idx) => (
              <div key={idx} className="bg-white p-3 sm:p-4 md:p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="mb-2 sm:mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{feature.title}</h3>
                <p className="text-gray-600 text-xs sm:text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      {/* FAQ Section */}
      <section className="py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-900 mb-6 sm:mb-8">
            ❓ Questions fréquentes sur le marketing digital
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {[
              {
                q: "Combien de temps pour voir les premiers résultats SEO ?",
                a: "Les premières améliorations techniques sont visibles sous 2-4 semaines. Les résultats significatifs en termes de trafic et positions arrivent généralement entre 3 à 6 mois selon la concurrence."
              },
              {
                q: "Pouvez-vous travailler sur nos outils existants ?",
                a: "Absolument ! Nous nous adaptons à vos outils (Google Analytics, CRM, plateformes publicitaires). Si nécessaire, nous pouvons recommander et mettre en place des solutions optimales."
              },
            ].map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg sm:rounded-xl p-4 sm:p-5 hover:border-[#553592]/30 transition">
                <div className="font-semibold text-gray-900 text-sm sm:text-base mb-1 sm:mb-2">
                  {faq.q}
                </div>
                <p className="text-gray-600 text-xs sm:text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}