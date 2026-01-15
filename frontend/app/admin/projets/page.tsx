"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Projet = {
  id: number;
  title: string;
  category: string;
  image_media?: string | null;
  link_url?: string | null;
};

const categories = [
  { value: "web", label: "Sites Web" },
  { value: "mobile", label: "Mobile" },
  { value: "automation", label: "Automatisation" },
  { value: "marketing", label: "Marketing Digital" }
];

const getEncodedImageUrl = (imagePath: string | null | undefined): string | null => {
  if (!imagePath) return null;
  
  const baseUrl = 'http://127.0.0.1:8000';
  
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  let cleanPath = imagePath.trim();
  
  if (cleanPath.startsWith('/')) {
    cleanPath = cleanPath.substring(1);
  }
  
  if (!cleanPath.startsWith('storage/')) {
    cleanPath = `storage/${cleanPath}`;
  }
  
  try {
    const pathParts = cleanPath.split('/');
    const encodedParts = pathParts.map(part => encodeURIComponent(part));
    const encodedPath = encodedParts.join('/');
    
    return `${baseUrl}/${encodedPath}`;
  } catch (error) {
    console.error("Erreur d'encodage:", error);
    return `${baseUrl}/${cleanPath}`;
  }
};

const ProjectImage = ({ 
  src, 
  alt, 
  className 
}: { 
  src?: string | null, 
  alt: string, 
  className?: string 
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    if (!src) {
      setImageUrl(null);
      setHasError(false);
      setIsLoading(false);
      return;
    }
    
    const url = getEncodedImageUrl(src);
    
    setImageUrl(url);
    setHasError(false);
    setIsLoading(true);
    
    if (url) {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        setIsLoading(false);
      };
      img.onerror = () => {
        setHasError(true);
        setIsLoading(false);
      };
    }
  }, [src]);
  
  if (isLoading) {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100`}>
        <div className="animate-pulse flex flex-col items-center gap-2">
          <div className="text-gray-400 text-3xl">📸</div>
          <div className="text-xs text-gray-500">Chargement...</div>
        </div>
      </div>
    );
  }
  
  if (hasError || !imageUrl) {
    return (
      <div className={`${className} flex flex-col items-center justify-center bg-gradient-to-br from-purple-50 to-indigo-50 p-4`}>
        <div className="text-gray-400 text-4xl mb-2">📷</div>
        <div className="text-xs text-gray-500 text-center">
          {hasError ? "Image non disponible" : "Pas d'image"}
        </div>
      </div>
    );
  }
  
  return (
    <div className="relative w-full h-full overflow-hidden">
      <img
        src={imageUrl}
        alt={alt}
        className={`${className} object-cover transition-opacity duration-300`}
        onError={(e) => {
          setHasError(true);
          e.currentTarget.style.display = 'none';
        }}
        loading="lazy"
      />
    </div>
  );
};

const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = localStorage.getItem("adminToken");
  
  const headers: Record<string, string> = {};
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  if (!(options.body instanceof FormData)) {
    headers['Accept'] = 'application/json';
  }
  
  const finalHeaders = {
    ...headers,
    ...(options.headers || {}),
  };
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: finalHeaders,
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("Erreur HTTP:", response.status, errorText);
      
      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.message || errorData.error || `Erreur ${response.status}: ${response.statusText}`);
      } catch {
        throw new Error(`Erreur ${response.status}: ${response.statusText}`);
      }
    }
    
    return response.json();
  } catch (error) {
    console.error("Erreur fetchWithAuth:", error);
    throw error;
  }
};

export default function AdminProjetsPage() {
  const router = useRouter();
  
  const [projets, setProjets] = useState<Projet[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [validationErrors, setValidationErrors] = useState<Record<string, string[]>>({});
  
  const [form, setForm] = useState({
    title: "",
    category: "web",
    image_media: null as File | null,
    link_url: "",
    editingId: null as number | null
  });

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      router.push("/admin/login");
    } else {
      fetchProjets();
    }
  }, []);

  const fetchProjets = async () => {
    try {
      setLoading(true);
      setError("");
      
      const data = await fetchWithAuth("http://127.0.0.1:8000/api/admin/projets");
      
      if (data && data.success && data.data) {
        setProjets(data.data);
      } else {
        setError("Format de données incorrect");
      }
    } catch (err: any) {
      console.error("Erreur fetchProjets:", err);
      setError(err.message || "Erreur lors du chargement des projets");
    } finally {
      setLoading(false);
    }
  };

  const testImageUrl = (imagePath: string | null | undefined) => {
    if (!imagePath) return;
    
    const testUrl = getEncodedImageUrl(imagePath);
    if (testUrl) {
      window.open(testUrl, '_blank');
    }
  };

  const openModal = (projet?: Projet) => {
    if (projet) {
      setForm({
        title: projet.title || "",
        category: projet.category || "web",
        image_media: null,
        link_url: projet.link_url || "",
        editingId: projet.id
      });
    } else {
      setForm({
        title: "",
        category: "web",
        image_media: null,
        link_url: "",
        editingId: null
      });
    }
    setValidationErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setForm({
      title: "",
      category: "web",
      image_media: null,
      link_url: "",
      editingId: null
    });
    setError("");
    setValidationErrors({});
    setIsModalOpen(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setForm(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'file') {
      const files = (e.target as HTMLInputElement).files;
      setForm(prev => ({ ...prev, [name]: files ? files[0] : null }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
    
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const saveProjet = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      setValidationErrors({});

      const isEditing = !!form.editingId;
      const endpoint = isEditing 
        ? `http://127.0.0.1:8000/api/admin/projets/${form.editingId}`
        : "http://127.0.0.1:8000/api/admin/projets";
      
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("category", form.category);
      
      if (form.link_url) formData.append("link_url", form.link_url);
      
      if (form.image_media) {
        formData.append("image_media", form.image_media);
      } else if (!isEditing) {
        setError("L'image est obligatoire pour créer un projet");
        setLoading(false);
        return;
      }

      const method = isEditing ? "PUT" : "POST";
      
      const data = await fetchWithAuth(endpoint, {
        method,
        body: formData,
      });

      if (data.success) {
        setSuccess(data.message || (isEditing ? "Projet modifié" : "Projet créé"));
        await fetchProjets();
        closeModal();
      } else {
        setError(data.message || "Erreur lors de l'enregistrement");
      }
      
    } catch (err: any) {
      console.error("Erreur saveProjet:", err);
      
      try {
        if (err.message.includes("Validation échouée")) {
          const errorObj = JSON.parse(err.message);
          if (errorObj.errors) {
            setValidationErrors(errorObj.errors);
          }
        }
      } catch (parseErr) {
        setError(err.message || "Erreur lors de l'enregistrement");
      }
    } finally {
      setLoading(false);
    }
  };

  const removeProjet = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce projet ?")) return;
    
    try {
      setLoading(true);
      
      const data = await fetchWithAuth(`http://127.0.0.1:8000/api/admin/projets/${id}`, {
        method: 'DELETE',
      });
      
      if (data.success) {
        setSuccess(data.message || "Projet supprimé");
        await fetchProjets();
      } else {
        setError(data.message || "Erreur lors de la suppression");
      }
    } catch (err: any) {
      setError(err.message || "Erreur lors de la suppression");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto pt-16 sm:pt-20">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-8 gap-4 sm:gap-6">
          <div className="text-center lg:text-left">
           
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">
            <button
              onClick={() => openModal()}
              disabled={loading}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-semibold disabled:opacity-50 text-sm sm:text-base"
            >
              Nouveau Projet
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-red-800">❌ {error}</span>
            </div>
            <button onClick={() => setError("")} className="text-red-600 hover:text-red-800 font-bold">×</button>
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-green-800">✅ {success}</span>
            </div>
            <button onClick={() => setSuccess("")} className="text-green-600 hover:text-green-800 font-bold">×</button>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {loading && !projets.length ? (
            <div className="col-span-full flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Chargement des projets...</p>
            </div>
          ) : projets.length > 0 ? (
            projets.map(projet => {
              return (
                <div key={projet.id} className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 relative">
                    <ProjectImage
                      src={projet.image_media || null}
                      alt={projet.title}
                      className="w-full h-full object-cover"
                    />
                    
                    {projet.image_media && (
                      <div className="absolute top-2 right-2 opacity-0 hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => testImageUrl(projet.image_media)}
                          className="px-3 py-1 text-xs bg-black/70 text-white rounded-full backdrop-blur-sm"
                          title="Tester l'URL de l'image"
                        >
                          🔗 Test URL
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="inline-block px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full mb-1">
                          {projet.category === 'web' && 'Site Web'}
                          {projet.category === 'mobile' && 'Mobile'}
                          {projet.category === 'automation' && 'Automatisation'}
                          {projet.category === 'marketing' && 'Marketing Digital'}
                        </span>
                        <h3 className="font-bold text-gray-900 mt-1 text-lg">{projet.title}</h3>
                      </div>
                      
                    </div>
                    
                    <div className="flex gap-2 mt-4">
                      <button 
                        onClick={() => openModal(projet)} 
                        disabled={loading}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-sm font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50 border border-blue-100"
                      >
                        ✏️ Modifier
                      </button>
                      <button 
                        onClick={() => removeProjet(projet.id)} 
                        disabled={loading}
                        className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-sm font-medium text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50 border border-red-100"
                      >
                        🗑️ Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="flex flex-col items-center gap-4">
                <div className="text-4xl">📁</div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun projet</h3>
                  <p className="text-gray-600 mb-6">Commencez par créer votre premier projet</p>
                  <button 
                    onClick={() => openModal()}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium shadow-md hover:shadow-lg"
                  >
                    Créer un projet
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <form onSubmit={saveProjet} className="bg-white rounded-xl shadow-2xl w-full max-w-2xl my-8">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 sticky top-0 z-10 rounded-t-xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  {form.editingId ? "Modifier le projet" : "Nouveau projet"}
                </h2>
                <button 
                  type="button" 
                  onClick={closeModal} 
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre *
                  {validationErrors.title && (
                    <span className="text-red-600 ml-2">⚠️</span>
                  )}
                </label>
                <input 
                  name="title" 
                  value={form.title} 
                  onChange={handleChange} 
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black ${
                    validationErrors.title ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  placeholder="Nom du projet"
                />
                {validationErrors.title && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.title.join(', ')}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Catégorie *
                  {validationErrors.category && (
                    <span className="text-red-600 ml-2">⚠️</span>
                  )}
                </label>
                <select 
                  name="category" 
                  value={form.category} 
                  onChange={handleChange} 
                  required
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black ${
                    validationErrors.category ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
                {validationErrors.category && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.category.join(', ')}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lien du projet (optionnel)
                  {validationErrors.link_url && (
                    <span className="text-red-600 ml-2">⚠️</span>
                  )}
                </label>
                <input 
                  name="link_url" 
                  type="url" 
                  value={form.link_url} 
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-black ${
                    validationErrors.link_url ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                />
                {validationErrors.link_url && (
                  <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                    <span>⚠️</span> {validationErrors.link_url.join(', ')}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image {!form.editingId && "*"}
                  {validationErrors.image_media && (
                    <span className="text-red-600 ml-2">⚠️</span>
                  )}
                </label>
                <input 
                  name="image_media" 
                  type="file" 
                  accept="image/*" 
                  onChange={handleChange}
                  required={!form.editingId}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 ${
                    validationErrors.image_media ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                />
                <p className="text-xs text-gray-500 mt-2">
                  {form.editingId 
                    ? "Laissez vide pour conserver l'image actuelle" 
                    : "Image obligatoire (JPEG, PNG, JPG, WEBP, GIF)"}
                </p>
                {form.image_media && (
                  <p className="text-sm text-green-600 mt-1">
                    ✅ Fichier sélectionné: {form.image_media.name}
                  </p>
                )}
                {validationErrors.image_media && (
                  <p className="mt-1 text-sm text-red-600">
                    ⚠️ {validationErrors.image_media.join(', ')}
                  </p>
                )}
              </div>

            
            </div>

            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3 rounded-b-xl">
              <button 
                type="button" 
                onClick={closeModal}
                disabled={loading}
                className="px-6 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors disabled:opacity-50"
              >
                Annuler
              </button>
              <button 
                type="submit" 
                disabled={loading}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 font-medium flex items-center gap-2 transition-colors shadow-md hover:shadow-lg"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Enregistrement...
                  </>
                ) : form.editingId ? (
                  <>
                    💾 Mettre à jour
                  </>
                ) : (
                  <>
                    Créer le projet
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}