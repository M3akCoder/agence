const createApiService = () => {
  const baseURL = "http://127.0.0.1:8000/api";

  const getHeaders = (isFormData = false) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const headers: HeadersInit = {};
    
    if (!isFormData) {
      headers["Content-Type"] = "application/json";
      headers["Accept"] = "application/json";
    }
    
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
  };

  const handleResponse = async (response: Response) => {
    const contentType = response.headers.get("content-type");
    
    // Vérifier si c'est du HTML (erreur)
    if (contentType && contentType.includes("text/html")) {
      const text = await response.text();
      throw new Error(`Erreur serveur (${response.status}): ${text.substring(0, 100)}`);
    }

    if (!response.ok) {
      let message = `Erreur ${response.status}`;
      try {
        const data = await response.json();
        message = data.message || data.error || message;
      } catch {
        // Ignorer si pas de JSON
      }
      throw new Error(message);
    }

    try {
      return await response.json();
    } catch (error) {
      // Si pas de contenu mais requête réussie (comme DELETE)
      return { success: true, message: "Opération réussie" };
    }
  };

  return {
    get: (endpoint: string): Promise<any> =>
      fetch(`${baseURL}${endpoint}`, { 
        headers: getHeaders(),
        credentials: 'include' // Important pour les cookies de session
      }).then(handleResponse),
    
    post: (endpoint: string, data: any, isFormData = false): Promise<any> =>
      fetch(`${baseURL}${endpoint}`, {
        method: "POST",
        headers: getHeaders(isFormData),
        body: isFormData ? data : JSON.stringify(data),
        credentials: 'include'
      }).then(handleResponse),
    
    put: (endpoint: string, data: any, isFormData = false): Promise<any> =>
      fetch(`${baseURL}${endpoint}`, {
        method: "PUT",
        headers: getHeaders(isFormData),
        body: isFormData ? data : JSON.stringify(data),
        credentials: 'include'
      }).then(handleResponse),
    
    delete: (endpoint: string): Promise<any> =>
      fetch(`${baseURL}${endpoint}`, { 
        method: "DELETE", 
        headers: getHeaders(),
        credentials: 'include'
      }).then(handleResponse),
  };
};

export const apiService = createApiService();