"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface Devis {
  id: number;
  prenom: string;
  nom: string;
  email: string;
  telephone?: string;
  typeService: string;
  description: string;
  delai?: string;
  budget?: string;
  fichier?: string;
  infosSupp?: string;
  status: "Nouveau" | "Validé" | "Archivé" | "Refusé";
  created_at: string;
  updated_at: string;
}

export default function DevisManagement() {
  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
  const router = useRouter();

  const [devis, setDevis] = useState<Devis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewArchives, setViewArchives] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [selectedDevis, setSelectedDevis] = useState<Devis | null>(null);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
  }, [router]);
  

  // Headers d'authentification avec redirection
  const getAuthHeaders = () => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      throw new Error("Redirection vers login");
    }
    return { 
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    };
  };

  // Charger les données
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    
    try {
      const headers = getAuthHeaders();
      const statusFilter = viewArchives ? 'archives' : 'actifs';
      
      const devisRes = await axios.get(
        `${API_BASE}/api/admin/devis?status=${statusFilter}&page=${currentPage}&per_page=${itemsPerPage}`, 
        { headers }
      );
      
      if (devisRes.data.success) {
        setDevis(devisRes.data.data || []);
        // Si l'API retourne des infos de pagination
        if (devisRes.data.meta) {
          setTotalPages(devisRes.data.meta.last_page || 1);
          setCurrentPage(devisRes.data.meta.current_page || 1);
        } else {
          // Calculer manuellement si pas de pagination côté API
          const allDevis = devisRes.data.data || [];
          setTotalPages(Math.ceil(allDevis.length / itemsPerPage));
        }
      }
      
    } catch (err: any) {
      console.error("Fetch error:", err);
      
      if (err.response?.status === 401 || err.message === "Redirection vers login") {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminUser");
        router.push("/admin/login");
        return;
      }
      
      setError(err.response?.data?.message || "Erreur de chargement");
    } finally {
      setLoading(false);
    }
  }, [API_BASE, viewArchives, currentPage, itemsPerPage, router]);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
      return;
    }
    fetchData();
  }, [fetchData, router, currentPage, viewArchives]);

  // Déconnexion
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    router.push("/admin/login");
  };

  // Changer le statut
  const handleStatusChange = async (devisId: number, newStatus: string) => {
    setActionLoading(devisId);
    setError("");

    try {
      const headers = getAuthHeaders();
      
      await axios.patch(
        `${API_BASE}/api/admin/devis/${devisId}/status`,
        { status: newStatus },
        { headers }
      );
      
      setDevis(prev => prev.map(d => 
        d.id === devisId ? { ...d, status: newStatus as any } : d
      ));
      
      if (newStatus === 'Archivé') {
        await fetchData();
      }
      
    } catch (err: any) {
      console.error("Status change error:", err);
      if (err.response?.status === 401 || err.message === "Redirection vers login") {
        handleLogout();
        return;
      }
      setError(err.response?.data?.message || "Erreur lors du changement de statut");
    } finally {
      setActionLoading(null);
    }
  };

  // Voir le fichier
  const handleViewFile = (filename: string) => {
    if (!filename) {
      alert("Aucun fichier attaché");
      return;
    }
    
    const fileUrl = `${API_BASE}/storage/${filename}`;
    window.open(fileUrl, '_blank');
  };

  // Supprimer un devis
  const handleDelete = async (devisId: number, devisName: string) => {
    if (!confirm(`Supprimer le devis de ${devisName} ?`)) {
      return;
    }

    setActionLoading(devisId);
    setError("");

    try {
      const headers = getAuthHeaders();
      
      await axios.delete(`${API_BASE}/api/admin/devis/${devisId}`, { headers });
      
      await fetchData();
      
    } catch (err: any) {
      console.error("Delete error:", err);
      if (err.response?.status === 401 || err.message === "Redirection vers login") {
        handleLogout();
        return;
      }
      setError(err.response?.data?.message || "Erreur lors de la suppression");
    } finally {
      setActionLoading(null);
    }
  };

  // Pagination - Calculer les éléments à afficher
  const getPaginatedData = () => {
    // Si l'API gère déjà la pagination, retourner tous les éléments
    // Sinon, faire la pagination côté client
    return devis;
  };

  // Changer de page
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Générer les boutons de pagination
  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Bouton précédent
    if (currentPage > 1) {
      pages.push(
        <button
          key="prev"
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          ←
        </button>
      );
    }

    // Première page
    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className={`px-3 py-1 border rounded ${1 === currentPage ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
        >
          1
        </button>
      );
      if (startPage > 2) {
        pages.push(<span key="dots1" className="px-2">...</span>);
      }
    }

    // Pages visibles
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-1 border rounded ${i === currentPage ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
        >
          {i}
        </button>
      );
    }

    // Dernière page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(<span key="dots2" className="px-2">...</span>);
      }
      pages.push(
        <button
          key={totalPages}
          onClick={() => handlePageChange(totalPages)}
          className={`px-3 py-1 border rounded ${totalPages === currentPage ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}`}
        >
          {totalPages}
        </button>
      );
    }

    // Bouton suivant
    if (currentPage < totalPages) {
      pages.push(
        <button
          key="next"
          onClick={() => handlePageChange(currentPage + 1)}
          className="px-3 py-1 border rounded hover:bg-gray-100"
        >
          →
        </button>
      );
    }

    return pages;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
       <div className="h-20"></div>
      <header className="bg-white shadow border-b">
        <div className="px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold text-gray-800">Gestion des Devis</h1>
            </div>
           
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <div className="p-4">
        {/* Message d'erreur */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
            <button 
              onClick={() => setError("")}
              className="float-right text-red-700 hover:text-red-900"
            >
              ✕
            </button>
          </div>
        )}

        {/* Bouton de navigation */}
        <div className="mb-6">
          <button
            onClick={() => {
              setViewArchives(!viewArchives);
              setCurrentPage(1); // Réinitialiser à la page 1
            }}
            className={`px-4 py-2 rounded ${viewArchives ? 'bg-gray-600 text-white' : 'bg-blue-600 text-white'} hover:opacity-90`}
          >
            {viewArchives ? '← Retour aux devis actifs' : 'Voir les archives'}
          </button>
        </div>

        {/* Tableau */}
        {devis.length === 0 ? (
          <div className="bg-white rounded border p-8 text-center">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {viewArchives ? "Aucun devis archivé" : "Aucun devis actif"}
            </h3>
            <p className="text-gray-600">
              {viewArchives ? "Tous les devis sont actifs." : "Aucune demande de devis pour le moment."}
            </p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded border overflow-hidden mb-4">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Client</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Service</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Date</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Statut</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getPaginatedData().map((devis) => (
                      <tr key={devis.id} className="border-t hover:bg-gray-50">
                        {/* Client */}
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">
                            {devis.prenom} {devis.nom}
                          </div>
                          <div className="text-sm text-gray-500">{devis.email}</div>
                        </td>

                        {/* Service */}
                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-900">
                            {devis.typeService}
                          </div>
                        </td>

                        {/* Date */}
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {new Date(devis.created_at).toLocaleDateString('fr-FR')}
                        </td>

                        {/* Statut */}
                        <td className="px-4 py-3">
                          <select
                            value={devis.status}
                            onChange={(e) => handleStatusChange(devis.id, e.target.value)}
                            disabled={actionLoading === devis.id}
                            className={`text-sm px-2 py-1 rounded border ${actionLoading === devis.id ? 'opacity-50' : ''} ${
                              devis.status === 'Nouveau' ? 'bg-blue-100 text-blue-800' :
                              devis.status === 'Validé' ? 'bg-green-100 text-green-800' :
                              devis.status === 'Archivé' ? 'bg-gray-100 text-gray-800' :
                              'bg-red-100 text-red-800'
                            }`}
                          >
                            <option value="Nouveau">Nouveau</option>
                            <option value="Validé">Validé</option>
                            <option value="Refusé">Refusé</option>
                            <option value="Archivé">Archivé</option>
                          </select>
                        </td>

                        {/* Actions */}
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-1">
                            <button
                              onClick={() => setSelectedDevis(devis)}
                              className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                            >
                              Détails
                            </button>
                            <button
                              onClick={() => handleDelete(devis.id, `${devis.prenom} ${devis.nom}`)}
                              disabled={actionLoading === devis.id}
                              className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 disabled:opacity-50"
                            >
                              {actionLoading === devis.id ? '...' : 'Supprimer'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 text-black" >
                <div className="text-sm text-gray-900">
                  Page {currentPage} sur {totalPages} • {devis.length} éléments
                </div>
                <div className="flex flex-wrap gap-1 justify-center">
                  {renderPagination()}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Aller à la page:</span>
                  <input
                    type="number"
                    min="1"
                    max={totalPages}
                    value={currentPage}
                    onChange={(e) => {
                      const page = Math.max(1, Math.min(totalPages, parseInt(e.target.value) || 1));
                      setCurrentPage(page);
                    }}
                    className="w-16 px-2 py-1 border rounded text-center"
                  />
                </div>
              </div>
            )}
          </>
        )}

        {/* Modal de détails */}
        {selectedDevis && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    Détails du devis
                  </h3>
                  <button
                    onClick={() => setSelectedDevis(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-700">Client</h4>
                    <p className="text-gray-600">{selectedDevis.prenom} {selectedDevis.nom}</p>
                    <p className="text-gray-600">{selectedDevis.email}</p>
                    {selectedDevis.telephone && <p className="text-gray-600">{selectedDevis.telephone}</p>}
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700">Projet</h4>
                    <p className="text-gray-600"><strong>Service:</strong> {selectedDevis.typeService}</p>
                    <p className="text-gray-600"><strong>Délai:</strong> {selectedDevis.delai || 'Non spécifié'}</p>
                    <p className="text-gray-600"><strong>Budget:</strong> {selectedDevis.budget || 'Non spécifié'}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700">Description</h4>
                    <p className="text-gray-600">{selectedDevis.description}</p>
                  </div>

                  {selectedDevis.infosSupp && (
                    <div>
                      <h4 className="font-semibold text-gray-700">Informations supplémentaires</h4>
                      <p className="text-gray-600">{selectedDevis.infosSupp}</p>
                    </div>
                  )}

                  {selectedDevis.fichier && (
                    <div>
                      <h4 className="font-semibold text-gray-700">Fichier joint</h4>
                      <button
                        onClick={() => handleViewFile(selectedDevis.fichier!)}
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                      >
                        Voir le fichier
                      </button>
                    </div>
                  )}

                  <div className="text-sm text-gray-500">
                    <p>Créé le: {new Date(selectedDevis.created_at).toLocaleString('fr-FR')}</p>
                    <p>Modifié le: {new Date(selectedDevis.updated_at).toLocaleString('fr-FR')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}