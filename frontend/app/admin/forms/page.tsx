"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

// Types
interface Contact {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  telephone?: string;
  sujet: string;
  message: string;
  statut?: string;
  statuts?: string;
  notes_admin?: string;
  date_traitement?: string;
  created_at?: string;
}

interface Feedback {
  id: number;
  nom_complet: string;
  ville?: string;
  temoignage: string;
  evaluation: number;
  status: string;
  notes_admin?: string;
  date_publication?: string;
  created_at?: string;
}

// Composants
const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    "Nouveau": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
    "Validé": { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
    "Refusé": { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
    "Archivé": { bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200" },
  };
  
  const statusConfig = colors[status] || colors["Archivé"];
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
      <span className="w-2 h-2 rounded-full mr-2 bg-current opacity-70"></span>
      {status}
    </span>
  );
};

const RatingStars = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? 'text-amber-500 fill-current' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-sm font-medium text-gray-600">{rating}/5</span>
    </div>
  );
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-20">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
  </div>
);

const ActionButton = ({ 
  children, 
  variant = "primary",
  onClick,
  className = "" 
}: { 
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger" | "success";
  onClick?: () => void;
  className?: string;
}) => {
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
    secondary: "bg-gray-200 text-gray-700 hover:bg-gray-300 focus:ring-gray-500",
    danger: "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500",
    success: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500"
  };

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const StatCard = ({ title, value, icon, color }: { title: string; value: number; icon: string; color: string }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <span className="text-lg">{icon}</span>
      </div>
    </div>
  </div>
);

export default function AdminFormsPage() {
  const API_BASE = "http://127.0.0.1:8000/api/admin";
  const router = useRouter();
  
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showArchives, setShowArchives] = useState(false);
  const [activeTab, setActiveTab] = useState<"contacts" | "feedbacks">("contacts");

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
  }, [router]);

  const getAuthHeaders = useCallback(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      throw new Error("Redirection vers login");
    }
    return {
      "Accept": "application/json",
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    };
  }, [router]);

  const apiRequest = useCallback(async (endpoint: string, options: RequestInit = {}) => {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: getAuthHeaders(),
        ...options,
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("adminToken");
        router.push("/admin/login");
        throw new Error("Session expirée");
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Erreur serveur' }));
        throw new Error(errorData.message || `Erreur ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      if (error.message === "Redirection vers login") {
        router.push("/admin/login");
        return;
      }
      console.error('API Error:', error);
      throw error;
    }
  }, [API_BASE, getAuthHeaders, router]);

  const fetchContacts = useCallback(async () => {
    try {
      const data = await apiRequest(`/contacts?archived=${showArchives}`);
      return data.data || [];
    } catch (err: any) {
      if (err.message === "Redirection vers login") return [];
      setError(`Erreur contacts: ${err.message}`);
      return [];
    }
  }, [apiRequest, showArchives]);

  const fetchFeedbacks = useCallback(async () => {
    try {
      const data = await apiRequest("/feedbacks");
      return data.data || [];
    } catch (err: any) {
      if (err.message === "Redirection vers login") return [];
      setError(`Erreur feedbacks: ${err.message}`);
      return [];
    }
  }, [apiRequest]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      // Vérifier à nouveau l'authentification avant de charger
      const token = localStorage.getItem("adminToken");
      if (!token) {
        router.push("/admin/login");
        return;
      }

      const [contactsData, feedbacksData] = await Promise.all([
        fetchContacts(),
        fetchFeedbacks(),
      ]);
      setContacts(contactsData);
      setFeedbacks(feedbacksData);
    } catch (err: any) {
      if (err.message === "Redirection vers login") return;
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [fetchContacts, fetchFeedbacks, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

 

  const updateStatus = async (table: 'contacts' | 'feedbacks', id: number, status: string) => {
    try {
      await apiRequest(`/${table}/${id}`, {
        method: "PUT",
        body: JSON.stringify(
          table === "contacts" ? { 
            statuts: status,
            statut: status 
          } : { 
            status: status 
          }
        ),
      });
      await fetchData();
    } catch (err: any) {
      if (err.message === "Redirection vers login") return;
      setError(err.message);
    }
  };

  const publishFeedback = async (id: number) => {
    try {
      await apiRequest(`/feedbacks/${id}/publish`, {
        method: "PATCH",
      });
      await fetchData();
    } catch (err: any) {
      if (err.message === "Redirection vers login") return;
      setError(err.message);
    }
  };

  const deleteItem = async (table: 'contacts' | 'feedbacks', id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) return;
    
    try {
      await apiRequest(`/${table}/${id}`, {
        method: "DELETE",
      });
      await fetchData();
    } catch (err: any) {
      if (err.message === "Redirection vers login") return;
      setError(err.message);
    }
  };

  const stats = {
    totalContacts: contacts.length,
    newContacts: contacts.filter(c => (c.statuts || c.statut) === "Nouveau").length,
    totalFeedbacks: feedbacks.length,
    publishedFeedbacks: feedbacks.filter(f => f.status === "Validé").length,
  };

  const renderTable = (title: string, columns: string[], data: any[], table: 'contacts' | 'feedbacks') => {
    const getStatus = (item: any) => {
      if (table === 'contacts') {
        return item.statuts || item.statut || 'Nouveau';
      }
      return item.status || 'Nouveau';
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                {data.length} {data.length === 1 ? 'élément' : 'éléments'} au total
              </p>
            </div>
            {table === "contacts" && (
              <button
                onClick={() => setShowArchives(!showArchives)}
                className="mt-2 sm:mt-0 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                {showArchives ? "📂 Voir les contacts actifs" : "📁 Voir les archives"}
              </button>
            )}
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {columns.map((col) => (
                  <th 
                    key={col} 
                    className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
                  >
                    {col}
                  </th>
                ))}
                {table === "feedbacks" && (
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Évaluation
                  </th>
                )}
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {data.length > 0 ? data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors duration-150">
                  {columns.map((col) => {
                    const key = col.toLowerCase().replace(/ /g, "_");
                    const value = item[key];
                    const isMessage = key === "témoignage" || key === "message";
                    
                    return (
                      <td 
                        key={col} 
                        className="px-6 py-4 text-sm text-gray-900 max-w-xs"
                        title={isMessage ? value : undefined}
                      >
                        {isMessage ? (
                          <span className="line-clamp-2">{value || <span className="text-gray-400">—</span>}</span>
                        ) : (
                          value || <span className="text-gray-400">—</span>
                        )}
                      </td>
                    );
                  })}
                  {table === "feedbacks" && (
                    <td className="px-6 py-4">
                      <RatingStars rating={item.evaluation} />
                    </td>
                  )}
                  <td className="px-6 py-4">
                    <StatusBadge status={getStatus(item)} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end items-center space-x-2">
                      <select
                        value={getStatus(item)}
                        onChange={(e) => updateStatus(table, item.id, e.target.value)}
                        className="text-sm border border-gray-300 text-gray-900 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      >
                        {table === 'contacts' ? (
                          <>
                            <option value="Nouveau">Nouveau</option>
                            <option value="Validé">Validé</option>
                            <option value="Refusé">Refusé</option>
                            <option value="Archivé">Archivé</option>
                          </>
                        ) : (
                          <>
                            <option value="Nouveau">Nouveau</option>
                            <option value="Validé">Validé</option>
                            <option value="Refusé">Refusé</option>
                          </>
                        )}
                      </select>
                      
                      {table === "feedbacks" && getStatus(item) === "Nouveau" && (
                        <ActionButton
                          variant="success"
                          onClick={() => publishFeedback(item.id)}
                          className="text-xs"
                        >
                          Publier
                        </ActionButton>
                      )}
                      
                      <ActionButton
                        variant="danger"
                        onClick={() => deleteItem(table, item.id)}
                        className="text-xs"
                      >
                        Supprimer
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td 
                    colSpan={columns.length + (table === "feedbacks" ? 3 : 2)} 
                    className="px-6 py-12 text-center"
                  >
                    <div className="text-gray-400">
                      <svg className="mx-auto h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-lg font-medium text-gray-500">Aucun enregistrement trouvé</p>
                      <p className="text-sm mt-1">Les données apparaîtront ici une fois disponibles</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-white">
      {/* Header avec déconnexion */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
             
            </div>

          </div>
        </div>
      </header>

      <div className="p-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Tableau de bord des formulaires</h1>
            <p className="text-gray-600 mt-2">Gérez les contacts et les avis clients</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl flex justify-between items-center">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-rose-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-rose-700 font-medium">{error}</p>
              </div>
              <button 
                onClick={() => setError("")}
                className="text-rose-600 hover:text-rose-800 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

         
          {/* Navigation Tabs */}
          <div className="mb-6 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab("contacts")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === "contacts"
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Contacts ({contacts.length})
              </button>
              <button
                onClick={() => setActiveTab("feedbacks")}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === "feedbacks"
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Avis Clients ({feedbacks.length})
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="space-y-8">
            {activeTab === "contacts" && renderTable(
              "Demandes de contact",
              ["Nom", "Prenom", "Email", "Telephone", "Sujet"],
              contacts,
              "contacts"
            )}
            
            {activeTab === "feedbacks" && renderTable(
              "Avis clients",
              ["Nom Complet", "Ville", "Temoignage"],
              feedbacks,
              "feedbacks"
            )}
          </div>
        </div>
      </div>
    </div>
  );
}