"use client";

import React from "react";
import { 
  CheckCircle, 
  ArrowRight, 
  Brain, 
  Cpu, 
  Zap, 
  MessageSquare,
  Workflow,
  LineChart,
  Database,
  Clock,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Headphones,
  Bot,
  Cloud,
  Code,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { useRouter } from "next/navigation";

// Types
interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  popular?: boolean;
  color: string;
}

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
}

// Carte de service
function ServiceCard({ icon, title, description, features, popular, color }: ServiceCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/Devis?formule=${encodeURIComponent(title)}`);
  };

  return (
    <div 
      className={`relative p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border-2 cursor-pointer ${
        popular 
          ? `shadow-lg sm:shadow-xl lg:shadow-xl ${color === 'purple' ? 'border-[#553592] shadow-[#553592]/10' : color === 'blue' ? 'border-[#3B60E2] shadow-[#3B60E2]/10' : 'border-[#553592] shadow-[#553592]/10'}`
          : 'border-gray-100 shadow-md sm:shadow-lg lg:shadow-lg hover:shadow-lg sm:hover:shadow-xl'
      } bg-white`}
      onClick={handleCardClick}
    >
      {popular && (
        <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
          <span className={`px-3 sm:px-4 lg:px-5 py-1 sm:py-1.5 rounded-full text-xs font-semibold shadow-md ${
            color === 'purple' ? 'bg-[#553592] text-white' : 
            color === 'blue' ? 'bg-[#3B60E2] text-white' : 
            'bg-[#553592] text-white'
          }`}>
            ⭐ Recommandé
          </span>
        </div>
      )}
      
      <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${
          color === 'purple' ? 'bg-[#553592]/10' : 
          color === 'blue' ? 'bg-[#3B60E2]/10' : 
          'bg-[#553592]/10'
        }`}>
          {icon}
        </div>
        <div>
          <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold ${
            color === 'purple' ? 'text-[#553592]' : 
            color === 'blue' ? 'text-[#3B60E2]' : 
            'text-[#553592]'
          }`}>{title}</h3>
        </div>
      </div>
      
      <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm">{description}</p>
      
      <div className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2 sm:gap-3">
            <CheckCircle className={`w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 ${
              color === 'purple' ? 'text-[#553592]' : 
              color === 'blue' ? 'text-[#3B60E2]' : 
              'text-[#553592]'
            }`} />
            <span className="text-gray-700 text-xs sm:text-sm">{feature}</span>
          </div>
        ))}
      </div>
      
      <div className="pt-4 sm:pt-6 border-t border-gray-100">
        <div className={`w-full py-2 sm:py-3 px-4 sm:px-6 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base ${
          color === 'purple' 
            ? 'bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white hover:shadow-lg hover:shadow-[#553592]/20' : 
          color === 'blue'
            ? 'bg-gradient-to-r from-[#3B60E2] to-[#553592] text-white hover:shadow-lg hover:shadow-[#3B60E2]/20' :
            'bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white hover:shadow-lg hover:shadow-[#553592]/20'
        }`}>
          Demander un devis
          <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
        </div>
        <p className="text-gray-500 text-xs text-center mt-2">
          Cliquez pour obtenir un devis personnalisé
        </p>
      </div>
    </div>
  );
}

// Étape de processus
function ProcessStep({ number, title, description, duration, deliverables }: ProcessStepProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div className="relative group">
      <div className="flex items-start gap-4 sm:gap-6 p-4 sm:p-6 rounded-lg sm:rounded-2xl bg-white border border-gray-100 shadow-sm sm:shadow-md hover:shadow-md sm:hover:shadow-lg transition-all duration-300">
        <div className="flex-shrink-0 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-[#553592] to-[#3B60E2] rounded-lg sm:rounded-xl blur opacity-10 group-hover:opacity-20 transition"></div>
          <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#553592] to-[#3B60E2] flex items-center justify-center text-white font-bold text-base sm:text-lg">
            {number}
          </div>
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2 sm:mb-3">
            <div>
              <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">{title}</h4>
              <div className="flex items-center gap-2 text-gray-500 text-xs mb-2 sm:mb-3">
                <Clock className="w-3 h-3 text-[#553592]" />
                {duration}
              </div>
            </div>
            {deliverables.length > 0 && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className={`w-3 h-3 sm:w-4 sm:h-4 text-[#553592] transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
              </button>
            )}
          </div>
          
          <p className="text-gray-600 text-xs sm:text-sm mb-3 sm:mb-4">{description}</p>
          
          {isExpanded && deliverables.length > 0 && (
            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100">
              <h5 className="text-xs font-semibold text-gray-700 mb-2">Livrables inclus :</h5>
              <div className="grid grid-cols-1 gap-1.5">
                {deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#553592]"></div>
                    {item}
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

// Page principale
export default function Detailautre() {
  const router = useRouter();

  const handleContactClick = () => {
    router.push("/contact");
  };

  const services = [
    {
      icon: <Brain className="w-5 h-5 sm:w-6 sm:h-6 text-[#553592]" />,
      title: "ESSENTIEL",
      description: "Solution d'automatisation de base pour optimiser vos tâches répétitives et gagner en productivité.",
      features: [
        "Automatisation de tâches simples",
        "Chatbot basique avec réponses prédéfinies",
        "Traitement de données Excel/CSV",
        "Rapports automatisés simples",
        "Intégrations basiques (Email, Calendrier)",
        "Formation de prise en main"
      ],
      color: "purple",
      popular: true
    },
    {
      icon: <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-[#3B60E2]" />,
      title: "PROFESSIONNEL",
      description: "Solution avancée avec IA pour automatiser vos processus métiers complexes et analyses prédictives.",
      features: [
        "Automatisation de workflows complets",
        "Chatbot IA avec apprentissage",
        "Analyse prédictive de données",
        "Intégrations API avancées",
        "Dashboard de monitoring",
        "Support technique prioritaire"
      ],
      color: "blue"
    },
    {
      icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-[#553592]" />,
      title: "ENTERPRISE",
      description: "Solution complète d'automatisation intelligente avec machine learning et intégrations sur-mesure.",
      features: [
        "Automatisation de processus métier end-to-end",
        "IA avec machine learning personnalisé",
        "Analyse en temps réel big data",
        "Intégrations systèmes d'entreprise (ERP, CRM)",
        "Maintenance et optimisation continue",
        "Support premium dédié 24/7"
      ],
      color: "purple"
    }
  ];

  const includedFeatures = [
    { icon: <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "IA Personnalisée", desc: "Solutions d'IA adaptées à vos besoins" },
    { icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Sécurité des Données", desc: "Chiffrement et protection avancée" },
    { icon: <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Haute Performance", desc: "Traitement rapide et scalable" },
    { icon: <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "ROI Garanti", desc: "Mesurable et optimisé pour vos résultats" },
    { icon: <Cloud className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Cloud Sécurisé", desc: "Infrastructure performante et fiable" },
    { icon: <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Maintenance", desc: "Optimisation et mises à jour continues" },
    { icon: <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-[#553592]" />, title: "Support Expert", desc: "Assistance technique spécialisée" },
    { icon: <Code className="w-4 h-4 sm:w-5 sm:h-5 text-[#3B60E2]" />, title: "Intégrations", desc: "Compatibilité avec vos outils existants" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 px-2">
            <div className="inline-flex items-center gap-1 sm:gap-2 bg-gradient-to-r from-[#553592]/10 to-[#3B60E2]/10 px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full mb-4 sm:mb-6 border border-[#553592]/20">
              <Brain className="w-3 h-3 sm:w-4 sm:h-4 text-[#553592]" />
              <span className="text-[#553592] font-medium text-xs sm:text-sm">AUTOMATISATION INTELLIGENTE & IA</span>
            </div>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 tracking-tight">
              <span className="block text-gray-900">Automatisez Vos</span>
              <span className="bg-gradient-to-r from-[#553592] via-[#3B60E2] to-[#553592] bg-clip-text text-transparent">
                Processus Métiers
              </span>
            </h1>
            
            <p className="text-sm sm:text-base lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6 sm:mb-8 px-2">
              Des solutions d'IA et d'automatisation sur-mesure pour optimiser vos opérations, réduire les coûts et booster votre productivité.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <button 
                onClick={() => document.getElementById('formules')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-[#553592]/20 transition-all duration-300 flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center"
              >
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                Découvrir nos solutions
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
              </button>
              <button 
                onClick={handleContactClick}
                className="px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-[#553592] border border-[#553592]/30 rounded-lg font-semibold hover:bg-[#553592]/5 transition flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center"
              >
                <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-[#553592]" />
                Nous contacter
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto px-2">
            {[
              { value: "70%", label: "Gain de productivité", icon: "⚡" },
              { value: "50%", label: "Réduction des erreurs", icon: "🎯" },
              { value: "85%", label: "Tâches automatisées", icon: "🤖" },
              { value: "40%", label: "Réduction des coûts", icon: "💰" }
            ].map((stat, idx) => (
              <div key={idx} className="bg-white p-3 sm:p-4 rounded-lg sm:rounded-xl shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="text-base sm:text-lg mb-1">{stat.icon}</div>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-xs font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formules Section */}
      <section id="formules" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 text-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 px-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Nos Solutions d'Automatisation
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
              Des solutions modulaires adaptées à chaque niveau de maturité digitale. 
              Transformez vos processus manuels en workflows intelligents.
            </p>
            <p className="text-[#553592] font-medium text-xs sm:text-sm mt-2">
              👇 Cliquez sur une solution pour demander un devis personnalisé
            </p>
          </div>

          {/* Grid des formules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16 px-2">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Avantages Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#553592]/5 to-transparent text-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 px-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Avantages de nos solutions d'automatisation
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 px-2">
            {includedFeatures.map((feature, idx) => (
              <div key={idx} className="bg-white p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                <div className="mb-2 sm:mb-3">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-xs sm:text-sm mb-1">{feature.title}</h3>
                <p className="text-gray-600 text-xs">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-3xl mx-auto px-2">
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-gray-900 mb-6 sm:mb-8">
            ❓ Questions fréquentes sur l'automatisation
          </h3>
          <div className="space-y-3 sm:space-y-4">
            {[
              {
                q: "Comment obtenir un devis personnalisé ?",
                a: "Cliquez simplement sur la solution qui vous intéresse. Vous serez redirigé vers notre page de devis où vous pourrez nous transmettre les détails de votre projet. Nous vous enverrons un devis détaillé sous 24h."
              },
              {
                q: "Mes données sont-elles sécurisées ?",
                a: "Absolument. Toutes nos solutions respectent le RGPD et les standards de sécurité les plus stricts. Vos données restent sous votre contrôle à tout moment."
              },
              {
                q: "Puis-je automatiser mes processus existants sans tout changer ?",
                a: "Oui ! Nos solutions s'intègrent à vos outils existants (ERP, CRM, logiciels métiers). Nous automatisons d'abord ce qui existe avant de proposer des améliorations."
              },
              {
                q: "Quel est le ROI moyen de l'automatisation ?",
                a: "Nos clients constatent en moyenne 30 à 70% de gain de productivité et un ROI entre 6 et 18 mois selon le périmètre automatisé."
              }
            ].map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-5 hover:border-[#553592]/30 transition">
                <div className="font-semibold text-gray-900 text-xs sm:text-sm mb-1 sm:mb-2">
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