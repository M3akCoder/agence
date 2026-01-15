"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  CheckCircle, 
  ArrowRight, 
  Smartphone, 
  MonitorSmartphone,
  Globe,
  Cpu,
  Code,
  Zap,
  Shield,
  Clock,
  ChevronRight,
  Sparkles,
  Target,
  Users,
  RefreshCw,
  Headphones,
  Award,
  MessageSquare,
  Cloud,
  Terminal,
  PieChart,
  FileText,
  Building,
  Rocket,
  ShieldCheck,
  Briefcase,
  Palette as Brush,
  LineChart,
  Database,
  Layers,
  Smartphone as Phone,
  TabletSmartphone,
  Server,
  Wifi,
  Lock,
  Battery,
  Cpu as Chip,
  GitBranch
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
    router.push(`/Devis?formule=${encodeURIComponent(title)}&service=applications`);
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

// Page principale APPLICATIONS SUR MESURE
export default function Detailautre() {
  const router = useRouter();

  const handleFormulaSelect = (formula: string) => {
    router.push(`/Devis?formule=${encodeURIComponent(formula)}&service=applications`);
  };

  const handleConsultationClick = () => {
    router.push('/contact?service=applications&type=consultation');
  };

  const services: ServiceCardProps[] = [
    {
      icon: <Smartphone className="w-full h-full text-[#3B60E2]" />,
      title: "APPLICATION MOBILE",
      description: "Applications natives iOS et Android performantes, conçues pour offrir une expérience utilisateur exceptionnelle.",
      features: [
        "Développement natif iOS (Swift) & Android (Kotlin)",
        "Design UI/UX personnalisé et intuitif",
        "Intégration API et services backend",
        "Publication sur App Store et Google Play",
        "Maintenance et mises à jour",
        "Support technique dédié"
      ],
      color: "blue",
      popular: true,
      onSelect: () => handleFormulaSelect("APPLICATION MOBILE")
    },
    {
      icon: <Globe className="w-full h-full text-[#553592]" />,
      title: "APPLICATION WEB",
      description: "Applications web complexes et performantes avec interfaces riches et fonctionnalités avancées.",
      features: [
        "Développement frontend (React, Vue, Angular)",
        "Architecture backend scalable (Node.js, Python)",
        "Bases de données optimisées (PostgreSQL, MongoDB)",
        "Sécurité et authentification avancées",
        "Hébergement cloud et déploiement",
        "Tests et optimisation de performance"
      ],
      color: "purple",
      onSelect: () => handleFormulaSelect("APPLICATION WEB")
    },
    {
      icon: <MonitorSmartphone className="w-full h-full text-[#553592]" />,
      title: "CROSS-PLATFORM",
      description: "Applications multiplateformes efficaces qui fonctionnent sur iOS, Android et le web avec un code unique.",
      features: [
        "Développement React Native / Flutter",
        "Code unique pour iOS, Android, Web",
        "Performances natives optimisées",
        "Interface responsive adaptative",
        "Publication multi-stores",
        "Maintenance centralisée"
      ],
      color: "purple",
      onSelect: () => handleFormulaSelect("CROSS-PLATFORM")
    }
  ];

  const additionalServices = [
    { 
      icon: <Server className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, 
      title: "Backend & API", 
      desc: "Développement de serveurs et API sécurisées" 
    },
    { 
      icon: <Database className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, 
      title: "Bases de Données", 
      desc: "Conception et optimisation de bases de données" 
    },
    { 
      icon: <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, 
      title: "Sécurité Avancée", 
      desc: "Audits de sécurité et protection des données" 
    },
    { 
      icon: <GitBranch className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, 
      title: "CI/CD & DevOps", 
      desc: "Automatisation du déploiement et intégration continue" 
    },
  ];

  const processSteps: ProcessStepProps[] = [
    {
      number: "01",
      title: "Conception & Spécifications",
      description: "Analyse des besoins, conception de l'architecture technique et création des spécifications détaillées.",
      duration: "2-3 semaines",
      deliverables: [
        "Cahier des charges fonctionnel",
        "Wireframes et maquettes interactives",
        "Architecture technique",
        "Planning de développement"
      ]
    },
    {
      number: "02",
      title: "Développement & Intégration",
      description: "Développement des fonctionnalités, intégration des services et création des interfaces utilisateur.",
      duration: "4-8 semaines",
      deliverables: [
        "Code source versionné",
        "Fonctionnalités développées",
        "API et services intégrés",
        "Tests unitaires et d'intégration"
      ]
    },
    {
      number: "03",
      title: "Tests & Validation",
      description: "Tests approfondis, validation des fonctionnalités et optimisation des performances.",
      duration: "1-2 semaines",
      deliverables: [
        "Tests utilisateurs et UX",
        "Audit de performance",
        "Tests de sécurité",
        "Rapport de validation"
      ]
    },
    {
      number: "04",
      title: "Déploiement & Formation",
      description: "Mise en production, formation des utilisateurs et accompagnement post-lancement.",
      duration: "1 semaine",
      deliverables: [
        "Application déployée en production",
        "Documentation technique et utilisateur",
        "Formation des administrateurs",
        "Support de lancement"
      ]
    }
  ];

  const includedFeatures = [
    { icon: <Code className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Code Qualité", desc: "Standards élevés et best practices" },
    { icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Sécurité", desc: "Protection des données et RGPD" },
    { icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Performance", desc: "Applications rapides et optimisées" },
    { icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "UX/UI Design", desc: "Interfaces intuitives et modernes" },
    { icon: <Cloud className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Cloud Native", desc: "Architecture scalable et élastique" },
    { icon: <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Maintenance", desc: "Support et mises à jour régulières" },
    { icon: <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Support 24/7", desc: "Assistance technique réactive" },
    { icon: <Chip className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Techno Avancées", desc: "Stack technologique moderne" }
  ];

  const platformOptions = [
    {
      name: "iOS",
      icon: "📱",
      description: "Applications natives pour iPhone et iPad",
      technologies: ["Swift", "SwiftUI", "Xcode"],
      store: "App Store"
    },
    {
      name: "Android",
      icon: "🤖",
      description: "Applications natives pour smartphones et tablettes Android",
      technologies: ["Kotlin", "Jetpack Compose", "Android Studio"],
      store: "Google Play"
    },
    {
      name: "Web",
      icon: "🌐",
      description: "Applications web progressives et responsives",
      technologies: ["React", "Vue.js", "Next.js"],
      store: "Navigateurs modernes"
    },
    {
      name: "Cross-Platform",
      icon: "🔄",
      description: "Une seule base de code pour toutes les plateformes",
      technologies: ["React Native", "Flutter", "Expo"],
      store: "Multi-stores"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="pt-16 sm:pt-20 md:pt-24 pb-10 sm:pb-12 md:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-5 md:mb-6 border border-[#553592]/20">
              <Code className="w-3 h-3 sm:w-4 sm:h-4 text-[#553592]" />
              <span className="text-[#553592] font-medium text-xs sm:text-sm">DÉVELOPPEMENT D'APPLICATIONS</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 tracking-tight px-2 sm:px-0">
              <span className="block text-gray-900">Applications</span>
              <span className="bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#553592] bg-clip-text text-transparent">
                Sur Mesure
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2 sm:px-0">
              Des applications natives et cross-platform avec interfaces intuitives, performances optimisées et architecture scalable pour votre business.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button 
                onClick={() => document.getElementById('formules')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-[#553592]/20 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center text-sm sm:text-base"
              >
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                Voir nos solutions
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </button>
              <button 
                onClick={handleConsultationClick}
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-white text-[#553592] border border-[#553592]/30 rounded-lg font-semibold hover:bg-[#553592]/5 transition flex items-center gap-2 w-full sm:w-auto justify-center text-sm sm:text-base"
              >
                <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-[#553592]" />
                Consultation gratuite
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {[
              { value: "99.9%", label: "Disponibilité", icon: "📈" },
              { value: "<100ms", label: "Temps de réponse", icon: "⚡" },
              { value: "4.8/5", label: "Note utilisateurs", icon: "⭐" },
              { value: "30j", label: "Livraison moyenne", icon: "🚀" }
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
              Nos Solutions de Développement
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base px-2 sm:px-0">
              Choisissez le type d'application qui correspond à vos besoins. Chaque solution est entièrement personnalisable selon vos spécifications.
            </p>
            <p className="text-[#553592] font-medium text-xs sm:text-sm mt-2">
              👇 Cliquez sur une solution pour demander un devis personnalisé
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
      <section className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 text-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4">
              Notre Approche du Développement
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {includedFeatures.map((feature, idx) => (
              <div key={idx} className="bg-gradient-to-b from-white to-gray-50 p-4 sm:p-5 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300">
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
            ❓ Questions fréquentes sur les applications
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {[
              {
                q: "Quelle est la différence entre natif et cross-platform ?",
                a: "Les applications natives sont développées spécifiquement pour iOS (Swift) ou Android (Kotlin), offrant des performances optimales. Les applications cross-platform utilisent un code unique (React Native, Flutter) qui fonctionne sur plusieurs plateformes, réduisant les coûts et le temps de développement."
              },
              {
                q: "Combien de temps pour développer une application ?",
                a: "Le délai varie selon la complexité : 2-3 mois pour une application MVP simple, 3-6 mois pour une application standard, et 6+ mois pour des applications complexes avec nombreuses fonctionnalités et intégrations."
              },
              {
                q: "Pouvez-vous reprendre un projet existant ?",
                a: "Absolument ! Nous pouvons auditer votre code existant, le moderniser, ajouter des fonctionnalités ou effectuer une refonte complète. Nous travaillons avec toutes les technologies modernes."
              }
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