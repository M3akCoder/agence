"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Service API sécurisé
const createApiService = () => {
  const baseURL = "http://127.0.0.1:8000";

  const getHeaders = () => {
    const token = typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    return headers;
  };

  const handleResponse = async (response: Response) => {
    if (response.status === 401) {
      localStorage.removeItem("adminToken");
      window.location.href = "/admin/login";
      throw new Error("Session expirée. Veuillez vous reconnecter.");
    }

    if (!response.ok) {
      let message = `Erreur ${response.status}`;
      try {
        const data = await response.json();
        message = data.message || message;
      } catch {}
      throw new Error(message);
    }

    return response.json();
  };

  return {
    get: (endpoint: string) =>
      fetch(`${baseURL}${endpoint}`, { headers: getHeaders() }).then(handleResponse),
    post: (endpoint: string, data: any) =>
      fetch(`${baseURL}${endpoint}`, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(data),
      }).then(handleResponse),
    put: (endpoint: string, data: any) =>
      fetch(`${baseURL}${endpoint}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(data),
      }).then(handleResponse),
    delete: (endpoint: string) =>
      fetch(`${baseURL}${endpoint}`, { method: "DELETE", headers: getHeaders() }).then(handleResponse),
  };
};

const apiService = createApiService();

// Interface des services
interface Service {
  id: number;
  titre: string;
  description: string;
  icon_image: string;
  created_at?: string;
  updated_at?: string;
}

export default function AdminServicesPage() {
  const router = useRouter();

  const [services, setServices] = useState<Service[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [newService, setNewService] = useState({
    titre: "",
    description: "",
    icon_image: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔒 Vérification du token admin avant affichage
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
    } else {
      fetchServices();
    }
  }, []);

  // Charger les services
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiService.get("/api/admin/services");
      // ✅ Correction : Accès à data.data si la structure est {data: [], success: true}
      const servicesData = data.data || data;
      setServices(Array.isArray(servicesData) ? servicesData : []);
    } catch (err: any) {
      setError(err.message || "Erreur lors du chargement des services");
    } finally {
      setLoading(false);
    }
  };

  // Ouvrir le modal pour ajouter un nouveau service
  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  // Ajouter / Modifier un service
  const saveService = async () => {
    // Validation des champs requis
    if (!newService.titre.trim()) {
      setError("Le titre est obligatoire");
      return;
    }
    if (!newService.description.trim()) {
      setError("La description est obligatoire");
      return;
    }

    try {
      setLoading(true);
      setError("");
      
      if (editingService) {
        await apiService.put(`/api/admin/services/${editingService.id}`, newService);
      } else {
        await apiService.post("/api/admin/services", newService);
      }
      
      await fetchServices();
      setShowModal(false);
      resetForm();
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  // Supprimer un service
  const deleteService = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce service ?")) return;
    try {
      setLoading(true);
      await apiService.delete(`/api/admin/services/${id}`);
      await fetchServices();
    } catch (err: any) {
      setError(err.message || "Erreur lors de la suppression");
    } finally {
      setLoading(false);
    }
  };

  // Modifier un service existant
  const editService = (service: Service) => {
    setEditingService(service);
    setNewService({
      titre: service.titre || "",
      description: service.description || "",
      icon_image: service.icon_image || "",
    });
    setShowModal(true);
  };

  // Réinitialiser le formulaire
  const resetForm = () => {
    setEditingService(null);
    setNewService({
      titre: "",
      description: "",
      icon_image: "",
    });
    setError("");
  };

  // Déconnexion
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    router.push("/admin/login");
  };

  // Gestion sécurisée des changements d'input
  const handleInputChange = (field: keyof typeof newService, value: string) => {
    setNewService(prev => ({
      ...prev,
      [field]: value || "" // ✅ Toujours garantir une string, jamais null
    }));
  };

  // Éviter les doublons
  const uniqueServices = services.filter((service, index, self) =>
    index === self.findIndex((s) => s.id === service.id)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto pt-16 sm:pt-20">
        
        {/* HEADER PRINCIPAL */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4 sm:gap-6">
          <div className="text-center lg:text-left">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-3">
              Gestion des Services
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              Créez, modifiez et gérez vos services
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">
            <button
              onClick={fetchServices}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg sm:rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Actualiser
            </button>
            
            <button
              onClick={openAddModal}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-lg sm:rounded-xl hover:bg-green-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Nouveau Service
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-lg sm:rounded-xl hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl font-semibold text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Déconnexion
            </button>
          </div>
        </div>

        {/* MESSAGE D'ERREUR */}
        {error && (
          <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg sm:rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="text-red-800 text-sm sm:text-base">{error}</span>
            </div>
            <button
              onClick={() => setError("")}
              className="text-red-600 hover:text-red-800 font-bold text-lg ml-2"
            >
              ×
            </button>
          </div>
        )}

        {/* TABLEAU DES SERVICES */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {loading && !services.length ? (
            <div className="flex flex-col items-center justify-center py-12 sm:py-16">
              <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-blue-600 mb-3 sm:mb-4"></div>
              <p className="text-gray-600 text-sm sm:text-base">Chargement des services...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">Titre</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">Description</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900">Icône</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {uniqueServices.length > 0 ? (
                    uniqueServices.map((service) => (
                      <tr key={service.id} className="hover:bg-gray-50 transition-colors duration-150">
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                            <span className="font-medium text-gray-900 text-sm sm:text-base">
                              {service.titre}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <p className="text-gray-600 line-clamp-2 max-w-[200px] sm:max-w-md text-sm">
                            {service.description}
                          </p>
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          {service.icon_image ? (
                            <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-green-100 text-green-800">
                              <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              Présente
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-gray-100 text-gray-800">
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                              Absente
                            </span>
                          )}
                        </td>
                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                          <div className="flex justify-end gap-1 sm:gap-2">
                            <button
                              onClick={() => editService(service)}
                              className="flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors duration-200"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                              <span className="hidden sm:inline">Modifier</span>
                            </button>
                            <button
                              onClick={() => deleteService(service.id)}
                              className="flex items-center gap-1 px-2 py-1 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors duration-200"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              <span className="hidden sm:inline">Supprimer</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center py-12 sm:py-16">
                        <div className="flex flex-col items-center gap-3 sm:gap-4">
                          <svg className="w-12 h-12 sm:w-16 sm:h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          <div>
                            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1 sm:mb-2">Aucun service</h3>
                            <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">Commencez par créer votre premier service</p>
                            <button
                              onClick={openAddModal}
                              className="px-4 py-2 sm:px-6 sm:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 font-medium text-sm sm:text-base"
                            >
                              Créer un service
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* MODAL AJOUT/MODIFICATION */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            {/* Header du Modal */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  {editingService ? "Modifier le service" : "Nouveau service"}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-1 sm:p-2 hover:bg-gray-200 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Corps du Modal */}
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto max-h-[60vh]">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre du service *
                </label>
                <input
                  type="text"
                  placeholder="Entrez le titre du service..."
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
                  value={newService.titre} 
                  onChange={(e) => handleInputChange('titre', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description du service *
                </label>
                <textarea
                  placeholder="Décrivez le service en détail..."
                  rows={6}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none"
                  value={newService.description} 
                  onChange={(e) => handleInputChange('description', e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Icône (URL ou nom de classe)
                </label>
                <input
                  type="text"
                  placeholder="Ex: fas fa-code, ou URL d'image..."
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200"
                  value={newService.icon_image}
                  onChange={(e) => handleInputChange('icon_image', e.target.value)}
                />
                <p className="text-xs text-gray-500 mt-2">
                  Vous pouvez utiliser Font Awesome (fas fa-nom) ou une URL d'image
                </p>
              </div>
            </div>

            {/* Footer du Modal */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-2 sm:gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 sm:px-6 sm:py-3 text-gray-700 bg-white border border-gray-300 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-colors duration-200 font-medium text-sm sm:text-base"
              >
                Annuler
              </button>
              <button
                onClick={saveService}
                disabled={loading || !newService.titre.trim() || !newService.description.trim()}
                className="px-4 py-2 sm:px-6 sm:py-3 bg-green-600 text-white rounded-lg sm:rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium flex items-center gap-2 text-sm sm:text-base"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white"></div>
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {editingService ? "Mettre à jour" : "Créer le service"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}