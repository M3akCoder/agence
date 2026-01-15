"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Briefcase,
  Package,
  FileText,
  Eye,
  Trash2,
  CheckCircle,
  XCircle,
  Search,
  Mail,
  Phone,
  LogOut,
  RefreshCw,
  Clock,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  User
} from "lucide-react";

interface Appointment {
  id: number;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  date: string;
  heure: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  meeting_link?: string;
  created_at: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  // Pagination - 5 éléments par page
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

  // Vérification token
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
    } else {
      setIsLoading(false);
      fetchAppointments();
    }
  }, [router]);

  // Fonction pour récupérer les rendez-vous
  const fetchAppointments = async () => {
    setAppointmentsLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${API_URL}/appointments`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          const now = new Date();
          const filteredApps = data.data.filter((appointment: Appointment) => {
            const appointmentDate = new Date(appointment.date + 'T' + appointment.heure);
            return appointmentDate > now;
          });
          
          setAppointments(filteredApps);
          setCurrentPage(1);
          
          // Supprimer automatiquement les rendez-vous expirés
          const expiredApps = data.data.filter((appointment: Appointment) => {
            const appointmentDate = new Date(appointment.date + 'T' + appointment.heure);
            return appointmentDate <= now;
          });
          
          for (const expiredApp of expiredApps) {
            await deleteExpiredAppointment(expiredApp.id);
          }
        }
      }
    } catch (error) {
      console.error("Erreur chargement:", error);
    } finally {
      setAppointmentsLoading(false);
    }
  };

  // Fonction pour supprimer un rendez-vous expiré
  const deleteExpiredAppointment = async (id: number) => {
    try {
      const token = localStorage.getItem("adminToken");
      await fetch(`${API_URL}/appointments/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
    } catch (error) {
      console.error("Erreur suppression rendez-vous expiré:", error);
    }
  };

  // Filtrer les rendez-vous par recherche et statut
  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = searchTerm === "" || 
      appointment.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.telephone.includes(searchTerm);
    
    const matchesStatus = statusFilter === "all" || appointment.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Calculs pour la pagination
  const totalItems = filteredAppointments.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  // Obtenir les rendez-vous pour la page courante
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentAppointments = filteredAppointments.slice(indexOfFirstItem, indexOfLastItem);

  // Fonction pour supprimer un rendez-vous manuellement
  const deleteAppointment = async (id: number) => {
    if (!confirm("Supprimer ce rendez-vous ?")) return;
    
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${API_URL}/appointments/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setAppointments(appointments.filter(a => a.id !== id));
      }
    } catch (error) {
      console.error("Erreur suppression:", error);
    }
  };

  // Fonction pour mettre à jour le statut
  const updateStatus = async (id: number, status: 'pending' | 'confirmed' | 'cancelled') => {
    try {
      const token = localStorage.getItem("adminToken");
      const response = await fetch(`${API_URL}/appointments/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ status })
      });
      
      if (response.ok) {
        setAppointments(appointments.map(a => 
          a.id === id ? { ...a, status } : a
        ));
      }
    } catch (error) {
      console.error("Erreur mise à jour:", error);
    }
  };

  // Fonction pour formater la date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Fonction pour vérifier si un rendez-vous est bientôt (dans les 24h)
  const isSoon = (dateString: string, timeString: string) => {
    const appointmentDate = new Date(dateString + 'T' + timeString);
    const now = new Date();
    const diffHours = (appointmentDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    return diffHours > 0 && diffHours <= 24;
  };

  // Fonction pour vérifier si un rendez-vous est aujourd'hui
  const isToday = (dateString: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString === today;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestion des rendez-vous</h1>
              <p className="text-gray-600 mt-1">
                {appointments.length} rendez-vous à venir • Page {currentPage}/{totalPages}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={fetchAppointments}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                title="Actualiser"
              >
                <RefreshCw className="w-4 h-4" />
                Actualiser
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem("adminToken");
                  router.push("/admin/login");
                }}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {/* Barre de recherche et filtres */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Rechercher par nom, email, téléphone..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                 
                </div>
              </div>

              {/* TABLEAU DES RENDEZ-VOUS */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Client
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-medium text-gray-900 uppercase tracking-wider">
                        Date & Heure
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {appointmentsLoading ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center">
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                        </td>
                      </tr>
                    ) : currentAppointments.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-gray-900">
                          <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-900" />
                          <p className="font-medium">Aucun rendez-vous à venir</p>
                          <p className="text-sm mt-1">Les rendez-vous expirés sont automatiquement supprimés</p>
                        </td>
                      </tr>
                    ) : (
                      currentAppointments.map((appointment) => (
                        <tr key={appointment.id} className="hover:bg-gray-50">
                          {/* Colonne Client */}
                          <td className="py-4 px-4">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded flex items-center justify-center">
                                <User className="h-4 w-4 text-blue-600" />
                              </div>
                              <div className="ml-3">
                                <div className="font-medium text-gray-900">
                                  {appointment.prenom} {appointment.nom}
                                </div>
                              </div>
                            </div>
                          </td>
                          
                          {/* Colonne Contact */}
                          <td className="py-4 px-4">
                            <div className="text-sm text-gray-900">{appointment.email}</div>
                            <div className="text-sm text-gray-900">{appointment.telephone}</div>
                          </td>
                          
                          {/* Colonne Date & Heure */}
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-gray-900" />
                              <span className="text-sm text-black">{formatDate(appointment.date)}</span>
                            </div>
                            <div className="flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3 text-gray-900" />
                              <span className="text-sm  text-black">{appointment.heure}</span>
                              {isToday(appointment.date) && (
                                <span className="ml-2 px-1.5 py-0.5 text-xs bg-blue-100 text-blue-800 rounded">
                                  Aujourd'hui
                                </span>
                              )}
                              {isSoon(appointment.date, appointment.heure) && (
                                <span className="ml-2 px-1.5 py-0.5 text-xs bg-orange-100 text-orange-800 rounded ">
                                  <Clock className="w-2 h-2 inline mr-1" />
                                  Bientôt
                                </span>
                              )}
                            </div>
                          </td>
                          
                          {/* Colonne Statut */}
                          <td className="py-4 px-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                              appointment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {appointment.status === 'confirmed' ? 'Confirmé' : 
                               appointment.status === 'pending' ? 'En attente' : 'Annulé'}
                            </span>
                          </td>
                          
                          {/* Colonne Actions */}
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-1">
                              {/* Bouton Confirmer */}
                              {appointment.status !== 'confirmed' && (
                                <button
                                  onClick={() => updateStatus(appointment.id, 'confirmed')}
                                  className="p-1.5 text-green-600 hover:bg-green-50 rounded"
                                  title="Confirmer"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                              )}
                              
                              {/* Bouton Annuler */}
                              {appointment.status !== 'cancelled' && (
                                <button
                                  onClick={() => updateStatus(appointment.id, 'cancelled')}
                                  className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                                  title="Annuler"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              )}
                              
                             
                              {/* Bouton Voir réunion */}
                              {appointment.meeting_link && (
                                <a
                                  href={appointment.meeting_link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 text-purple-600 hover:bg-purple-50 rounded"
                                  title="Voir réunion"
                                >
                                  <Eye className="w-4 h-4" />
                                </a>
                              )}
                              
                              {/* Bouton Supprimer */}
                              <button
                                onClick={() => deleteAppointment(appointment.id)}
                                className="p-1.5 text-gray-600 hover:bg-gray-100 rounded"
                                title="Supprimer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="border-t border-gray-200 px-4 py-3">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="text-sm text-gray-900">
                      Page {currentPage} sur {totalPages} • {currentAppointments.length} rendez-vous
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                        className="p-2 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-8 h-8 text-sm rounded ${
                              currentPage === page
                                ? 'bg-gray-800 text-white'
                                : ' text-black hover:bg-gray-100'
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                      </div>
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                        className="p-2 rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar (inchangée) */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-medium text-gray-900 mb-3">Navigation rapide</h3>
              <div className="space-y-2">
                <button
                  onClick={() => router.push("/admin/projets")}
                  className="w-full flex items-center gap-3 p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Briefcase className="w-5 h-5" />
                  <span>Gérer les projets</span>
                </button>
                <button
                  onClick={() => router.push("/admin/devis")}
                  className="w-full flex items-center gap-3 p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Package className="w-5 h-5" />
                  <span>Devis reçus</span>
                </button>
                <button
                  onClick={() => router.push("/admin/forms")}
                  className="w-full flex items-center gap-3 p-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <FileText className="w-5 h-5" />
                  <span>Contacts et feedbacks</span>
                </button>
              </div>
            </div>

           
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} M3akCoder • Interface d'administration • Page {currentPage}/{totalPages}
        </div>
      </div>
    </div>
  );
}