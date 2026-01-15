"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, 
  ExternalLink, 
  Eye,
  Code,
  Palette,
  Smartphone,
  Globe,
  ShoppingCart,
  Star,
  Zap,
  Shield,
  Users,
  CheckCircle,
  Target,
  TrendingUp,
  Cpu
} from "lucide-react";
import { apiService } from "@/utils/apiService";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  link?: string;
  featured: boolean;
}

function ProjectCard({ project, onView }: { project: Project; onView: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-white border border-gray-200 hover:border-purple-500/40 hover:shadow-lg transition-all duration-300"
    >
      <div className="relative h-40 sm:h-44 md:h-48 lg:h-52 overflow-hidden bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            {project.featured && (
              <motion.div
                className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
        
        {project.image && (
          <div className="absolute inset-0">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-300"
              loading="lazy"
            />
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
       
      </div>

      <div className="p-4 sm:p-5 md:p-6">
        <div className="mb-3 sm:mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2 sm:gap-3">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 line-clamp-1">
              {project.title}
            </h3>
            
            <motion.span
              className="text-xs font-medium px-2 sm:px-3 py-1 rounded-full bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-700 border border-purple-200 whitespace-nowrap w-fit"
              whileHover={{ scale: 1.05 }}
            >
              {project.category === "web" && "Site Web"}
              {project.category === "mobile" && "Application"}
              {project.category === "automation" && "Automatisation"}
              {project.category === "marketing" && "Marketing Digital"}
            </motion.span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-purple-100">
          <div className="flex items-center gap-2 sm:gap-3">
            {project.link && (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-gradient-to-r from-purple-100 to-indigo-100 hover:from-purple-200 hover:to-indigo-200 transition-all group/link"
                whileHover={{ scale: 1.1 }}
                title="Visiter le site"
              >
                <ExternalLink className="w-4 h-4 text-purple-600 group-hover/link:text-purple-700" />
              </motion.a>
            )}
          </div>
          
         
        </div>
      </div>
    </motion.div>
  );
}

function ProjectDetailModal({ project, isOpen, onClose }: { project: Project | null; isOpen: boolean; onClose: () => void }) {
  if (!project || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Overlay */}
        <div 
          className="fixed inset-0 transition-opacity bg-gray-900/75" 
          onClick={onClose}
        />
        
        {/* Modal */}
        <div className="inline-block align-bottom bg-white rounded-xl md:rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl w-full mx-4">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 md:px-6 py-4 md:py-5 text-white">
            <div className="flex items-center justify-between">
              <div className="pr-4">
                <h3 className="text-xl md:text-2xl font-bold line-clamp-2">{project.title}</h3>
                <div className="mt-2">
                  <span className="text-xs md:text-sm bg-white/20 px-3 py-1 rounded-full">
                    {project.category === "web" && "Site Web"}
                    {project.category === "mobile" && "Application Mobile"}
                    {project.category === "automation" && "Automatisation"}
                    {project.category === "marketing" && "Marketing Digital"}
                  </span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white transition-colors p-1 flex-shrink-0"
                aria-label="Fermer"
              >
                <svg className="h-5 w-5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

         
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiService.get("/projets");
      
      if (response && response.data) {
        setProjects(response.data);
      } else if (Array.isArray(response)) {
        setProjects(response);
      } else {
        setError("Format de données incorrect");
      }
    } catch (err: any) {
      console.error("Erreur lors du chargement des projets:", err);
      setError("Impossible de charger les projets");
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  // AJOUT DE LA CATÉGORIE MARKETING DANS LE FILTRE
  const categories = [
    { id: "all", label: "Tous les projets", count: projects.length, icon: "📁", color: "from-purple-600 to-indigo-600" },
    { id: "web", label: "Sites Web", count: projects.filter(p => p.category === "web").length, icon: "🌐", color: "from-purple-600 to-indigo-600" },
    { id: "mobile", label: "Mobile", count: projects.filter(p => p.category === "mobile").length, icon: "📱", color: "from-purple-600 to-indigo-600" },
    { id: "automation", label: "Automatisation", count: projects.filter(p => p.category === "automation").length, icon: "⚡", color: "from-purple-600 to-indigo-600" },
    { id: "marketing", label: "Marketing Digital", count: projects.filter(p => p.category === "marketing").length, icon: "📈", color: "from-purple-600 to-indigo-600" }
  ];

  const handleViewProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <section id="projets" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-b-2 border-purple-600 mx-auto mb-3 md:mb-4"></div>
          <p className="text-gray-600 text-sm md:text-base">Chargement des projets...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="projets" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-red-600 mb-3 md:mb-4 text-sm md:text-base">❌ {error}</div>
          <button
            onClick={fetchProjects}
            className="px-4 py-2 md:px-6 md:py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm md:text-base"
          >
            Réessayer
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="projets" className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <ProjectDetailModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 md:mb-12 lg:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 px-4 py-1.5 md:px-5 md:py-2 rounded-full mb-4 md:mb-6 border border-purple-200">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600" />
            <span className="text-xs md:text-sm font-medium text-purple-700">NOS RÉALISATIONS</span>
          </div>
          
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6">
            <span className="text-gray-900">Nos Projets</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600"> Réalisés</span>
          </h2>
          
          <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Découvrez une sélection de projets sur lesquels nous avons travaillé, 
            mettant en valeur notre expertise technique et notre créativité.
          </p>
        </motion.div>

        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 md:mb-10 lg:mb-12"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-4 py-2 md:px-5 md:py-2.5 rounded-lg md:rounded-xl font-medium transition-all duration-300 flex items-center gap-2 text-sm md:text-base whitespace-nowrap ${
                  filter === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg shadow-purple-600/20`
                    : "bg-white text-gray-600 border border-purple-200 hover:border-purple-600 hover:text-purple-600"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-sm md:text-base">{category.icon}</span>
                <span className="hidden sm:inline">{category.label}</span>
                <span className="sm:hidden">
                  {category.id === "all" ? "Tous" : 
                   category.id === "web" ? "Web" : 
                   category.id === "mobile" ? "Mobile" : 
                   category.id === "automation" ? "Auto" : 
                   "Marketing"}
                </span>
                <span className={`px-2 py-0.5 md:px-2 md:py-1 text-xs rounded-full ${
                  filter === category.id
                    ? "bg-white/20"
                    : "bg-gray-100"
                }`}>
                  {category.count}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Grille de projets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onView={() => handleViewProject(project)}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 md:mt-16 lg:mt-20 text-center"
        >
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-10 border border-purple-200">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-3 md:mb-4">
              Votre projet mérite la même excellence
            </h3>
            <p className="text-gray-600 mb-6 md:mb-8 max-w-2xl mx-auto text-base md:text-lg">
              Discutons de votre vision et créons ensemble une solution digitale 
              qui correspond parfaitement à vos besoins et objectifs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
              <Link 
                href="/contact" 
                className="group inline-flex items-center justify-center px-6 py-3 md:px-8 md:py-3 lg:px-10 lg:py-4 bg-gradient-to-r from-[#553592] to-[#3B60E2] text-white font-bold rounded-xl md:rounded-2xl hover:shadow-lg md:hover:shadow-2xl hover:shadow-[#553592]/30 transition-all duration-300 transform hover:-translate-y-1 text-sm md:text-base lg:text-lg"
              >
                Discuter de mon projet
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}