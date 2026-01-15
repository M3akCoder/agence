"use client";

import { useState, useEffect, useRef } from "react";

interface Appointment {
  prenom: string;
  nom: string;
  email: string;
  tel: string;
  date?: string;
  heure?: string;
  projet?: string;
}

interface DateOption {
  display: string;
  date: Date;
}

interface RdvModalProps {
  closeModal: () => void;
}

// Fonction pour convertir la date en format YYYY-MM-DD
const formatDateForBackend = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Fonction pour formater la date en français pour l'affichage
const formatDateForDisplay = (date: Date): string => {
  return date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
};

export default function RdvModal({ closeModal }: RdvModalProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<Appointment>({
    prenom: "",
    nom: "",
    email: "",
    tel: "",
    projet: ""
  });

  const modalRef = useRef<HTMLDivElement>(null);
  const [apiError, setApiError] = useState<string>("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [countryCode, setCountryCode] = useState("+33");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [datesDisponibles, setDatesDisponibles] = useState<DateOption[]>([]);
  const [loadingDates, setLoadingDates] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [appointmentData, setAppointmentData] = useState<any>(null);
  const [selectedDateObj, setSelectedDateObj] = useState<Date | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";
  const GOOGLE_MEET_LINK = "https://meet.google.com/fso-tseb-oed";

  const countryCodes = [
    { code: "+33", flag: "🇫🇷", name: "France" },
    { code: "+212", flag: "🇲🇦", name: "Maroc" },
    { code: "+1", flag: "🇺🇸", name: "États-Unis" },
    { code: "+44", flag: "🇬🇧", name: "Royaume-Uni" },
    { code: "+32", flag: "🇧🇪", name: "Belgique" },
    { code: "+41", flag: "🇨🇭", name: "Suisse" },
    { code: "+34", flag: "🇪🇸", name: "Espagne" },
    { code: "+49", flag: "🇩🇪", name: "Allemagne" },
    { code: "+39", flag: "🇮🇹", name: "Italie" },
    { code: "+31", flag: "🇳🇱", name: "Pays-Bas" },
    { code: "+216", flag: "🇹🇳", name: "Tunisie" },
    { code: "+213", flag: "🇩🇿", name: "Algérie" },
    { code: "+225", flag: "🇨🇮", name: "Côte d'Ivoire" },
    { code: "+221", flag: "🇸🇳", name: "Sénégal" },
    { code: "+229", flag: "🇧🇯", name: "Bénin" },
    { code: "+228", flag: "🇹🇬", name: "Togo" },
    { code: "+226", flag: "🇧🇫", name: "Burkina Faso" },
  ];

  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEscapeKey);
    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, [closeModal]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    if (selectedDateObj) {
      fetchAvailableSlots(selectedDateObj);
    }
  }, [selectedDateObj]);

  useEffect(() => {
    setForm(prev => ({ ...prev, tel: `${countryCode}${phoneNumber}` }));
  }, [countryCode, phoneNumber]);

  // Charger les dates disponibles
  useEffect(() => {
    const loadAvailableDates = async () => {
      setLoadingDates(true);
      try {
        const today = new Date();
        const availableDates: DateOption[] = [];
        
        // Vérifier les 30 prochains jours
        for (let i = 1; i <= 30; i++) {
          const date = new Date(today);
          date.setDate(today.getDate() + i);
          
          // Ne garder que les jours ouvrables (lundi-vendredi)
          if (date.getDay() !== 0 && date.getDay() !== 6) {
            const formattedDate = formatDateForBackend(date);
            
            // Vérifier si cette date a des créneaux disponibles
            try {
              const params = new URLSearchParams();
              params.append('date', formattedDate);
              
              const url = `${API_URL}/appointments/available-slots?${params.toString()}`;
              const response = await fetch(url, {
                method: 'GET',
                headers: {
                  'Accept': 'application/json',
                  'Content-Type': 'application/json',
                },
              });
              
              if (response.ok) {
                const data = await response.json();
                if (data.success && data.available_slots && data.available_slots.length > 0) {
                  // Cette date a des créneaux disponibles, on l'ajoute
                  availableDates.push({
                    display: date.toLocaleDateString('fr-FR', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short'
                    }),
                    date: new Date(date)
                  });
                  
                  // Limiter à 14 dates maximum
                  if (availableDates.length >= 14) {
                    break;
                  }
                }
              }
            } catch (error) {
              console.error(`Erreur vérification date ${formattedDate}:`, error);
            }
          }
        }
        
        setDatesDisponibles(availableDates);
      } catch (error) {
        console.error("Erreur chargement dates:", error);
        // En cas d'erreur, générer des dates par défaut
        const defaultDates = generateDefaultDates();
        setDatesDisponibles(defaultDates);
      } finally {
        setLoadingDates(false);
      }
    };

    loadAvailableDates();
  }, []);

  const generateDefaultDates = (): DateOption[] => {
    const dates: DateOption[] = [];
    const today = new Date();
    
    for (let i = 1; i <= 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push({
          display: date.toLocaleDateString('fr-FR', {
            weekday: 'short',
            day: 'numeric',
            month: 'short'
          }),
          date: new Date(date)
        });
      }
    }
    return dates;
  };

  const fetchAvailableSlots = async (dateObj: Date) => {
    const formattedDate = formatDateForBackend(dateObj);
    
    if (!formattedDate) {
      setAvailableSlots([]);
      return;
    }

    setLoadingSlots(true);
    setApiError("");
    
    try {
      const params = new URLSearchParams();
      params.append('date', formattedDate);
      
      const url = `${API_URL}/appointments/available-slots?${params.toString()}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`Erreur ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success && data.available_slots) {
        setAvailableSlots(data.available_slots);
      } else {
        setAvailableSlots([]);
      }
    } catch (error: any) {
      console.error("Erreur chargement créneaux:", error);
      setAvailableSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setApiError("");
  };

  const handleDateChange = (dateOption: DateOption) => {
    setSelectedDateObj(dateOption.date);
    setForm({ ...form, date: dateOption.display, heure: "" });
    setApiError("");
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setPhoneNumber(value);
    setApiError("");
  };

  const handleSubmitInfos = (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");
    
    if (!form.prenom.trim()) {
      setApiError("Le prénom est requis");
      return;
    }
    if (!form.nom.trim()) {
      setApiError("Le nom est requis");
      return;
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setApiError("Un email valide est requis");
      return;
    }
    if (!phoneNumber.trim() || phoneNumber.length < 9) {
      setApiError("Un numéro de téléphone valide est requis (au moins 9 chiffres)");
      return;
    }

    setStep(2);
  };

  const handleSubmitRdv = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setApiError("");
    
    if (!selectedDateObj || !form.heure) {
      setApiError("Veuillez sélectionner une date et une heure");
      setLoading(false);
      return;
    }

    try {
      const formattedDate = formatDateForBackend(selectedDateObj);
      
      // Validation supplémentaire : vérifier que la date est dans le futur
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const selectedDateCopy = new Date(selectedDateObj);
      selectedDateCopy.setHours(0, 0, 0, 0);
      
      if (selectedDateCopy < today) {
        throw new Error("La date sélectionnée est dans le passé. Veuillez choisir une date future.");
      }

      const appointmentPayload = {
        prenom: form.prenom.trim(),
        nom: form.nom.trim(),
        email: form.email.trim(),
        telephone: form.tel,
        date: formattedDate,
        heure: form.heure,
        projet: form.projet || null,
        meeting_link: GOOGLE_MEET_LINK,
      };

      const response = await fetch(`${API_URL}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(appointmentPayload),
      });

      const responseText = await response.text();
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('Erreur parsing JSON:', parseError);
        throw new Error(`Réponse serveur invalide: ${responseText.substring(0, 100)}`);
      }

      if (!response.ok) {
        let errorMessage = `Erreur ${response.status}: `;
        if (data.errors) {
          Object.values(data.errors).forEach((errorArray: any) => {
            if (Array.isArray(errorArray)) {
              errorArray.forEach((err: string) => {
                errorMessage += err + ' ';
              });
            }
          });
        } else {
          errorMessage += data.message || response.statusText;
        }
        throw new Error(errorMessage.trim());
      }

      if (data.success) {
        setAppointmentData(data.data);
        setSuccess(true);
        setStep(3);
      } else {
        setApiError(data.message || "Erreur lors de la réservation");
      }
    } catch (error: any) {
      console.error("Erreur API:", error);
      setApiError(error.message || "Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={closeModal}
      />
      
      <div className="flex min-h-screen items-center justify-center p-2 sm:p-4">
        <div 
          ref={modalRef}
          className="relative bg-white rounded-lg sm:rounded-xl lg:rounded-2xl shadow-xl sm:shadow-2xl w-full max-w-2xl lg:max-w-4xl overflow-hidden border border-gray-300"
        >
          <button
            onClick={closeModal}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-200 transition-colors shadow-sm"
            aria-label="Fermer"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="bg-gradient-to-r from-gray-50 to-white border-b p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg sm:rounded-xl flex items-center justify-center shadow-md">
                  <span className="text-white text-base sm:text-lg lg:text-xl font-bold">M3</span>
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">M3akCoder</h1>
                  <p className="text-gray-600 text-xs sm:text-sm">Appel de découverte • 30 minutes</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs sm:text-sm font-medium text-gray-700">Étape {step}/3</div>
                <div className="w-20 sm:w-24 lg:w-28 h-1.5 sm:h-2 bg-gray-200 rounded-full mt-1.5 sm:mt-2">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
                    style={{ width: `${(step/3)*100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row">
            {/* Sidebar gauche */}
            <div className="lg:w-2/5 bg-gradient-to-b from-gray-50 to-white p-4 sm:p-6 lg:p-8 border-r border-gray-200">
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white border border-gray-200 rounded-lg sm:rounded-xl flex items-center justify-center shadow-sm">
                    <span className="text-lg sm:text-xl">👨‍💻</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base sm:text-lg">Votre Expert Technique</h3>
                  </div>
                </div>
                
                <p className="text-gray-800 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                  <strong className="font-semibold text-gray-900">30 minutes pour clarifier vos objectifs</strong> 
                </p>
                
                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
                  <div className="flex items-center bg-white p-2.5 sm:p-3 rounded-lg border border-gray-100 shadow-sm">
                    <span className="text-gray-500 mr-2 sm:mr-3">⏱️</span>
                    <span className="text-gray-800">Durée : 30 minutes</span>
                  </div>
                  <div className="flex items-center bg-white p-2.5 sm:p-3 rounded-lg border border-gray-100 shadow-sm">
                    <span className="text-gray-500 mr-2 sm:mr-3">📹</span>
                    <span className="text-gray-800">Google Meet (lien automatique)</span>
                  </div>
                  <div className="flex items-center bg-white p-2.5 sm:p-3 rounded-lg border border-gray-100 shadow-sm">
                    <span className="text-gray-500 mr-2 sm:mr-3">📅</span>
                    <span className="text-gray-800">Créneaux disponibles uniquement</span>
                  </div>
                </div>
              </div>
              
              {apiError && (
                <div className="mt-4 p-3 sm:p-4 bg-red-50 border border-red-100 rounded-lg sm:rounded-xl">
                  <p className="text-red-700 text-xs sm:text-sm font-medium">{apiError}</p>
                </div>
              )}
            </div>

            {/* Contenu principal */}
            <div className="lg:w-3/5 p-4 sm:p-6 lg:p-8 bg-white">
              {step === 1 && (
                <>
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3">Réservez votre appel</h2>
                  
                  <form onSubmit={handleSubmitInfos} className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2">Prénom *</label>
                        <input 
                          type="text" 
                          name="prenom" 
                          required 
                          value={form.prenom} 
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500 text-sm sm:text-base"
                          placeholder="Votre prénom"
                        />
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2">Nom *</label>
                        <input 
                          type="text" 
                          name="nom" 
                          required 
                          value={form.nom} 
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500 text-sm sm:text-base"
                          placeholder="Votre nom"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2">Email *</label>
                      <input 
                        type="email" 
                        name="email" 
                        required 
                        value={form.email} 
                          onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500 text-sm sm:text-base"
                        placeholder="votre@email.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2">Téléphone *</label>
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <div className="relative w-full sm:w-32">
                          <select
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 appearance-none text-sm sm:text-base"
                          >
                            {countryCodes.map((country) => (
                              <option key={country.code} value={country.code}>
                                {country.flag} {country.code}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </div>
                        <input 
                          type="tel" 
                          value={phoneNumber}
                          onChange={handlePhoneNumberChange}
                          className="w-full border border-gray-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900 placeholder-gray-500 text-sm sm:text-base"
                          placeholder="6 12 34 56 78"
                          pattern="[0-9\s]{9,}"
                          title="Entrez au moins 9 chiffres"
                        />
                      </div>
                    </div>
                    
                    <div className="pt-4">
                      <button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:opacity-95 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
                        disabled={!form.prenom || !form.nom || !form.email || !phoneNumber}
                      >
                        Continuer vers les créneaux →
                      </button>
                      <p className="text-xs text-gray-500 text-center mt-3 sm:mt-4">
                        En continuant, vous acceptez notre politique de confidentialité
                      </p>
                    </div>
                  </form>
                </>
              )}

              {step === 2 && (
                <>
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3">Choisissez votre créneau</h2>
                  <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">Sélectionnez une date et une heure disponibles</p>
                  
                  <form onSubmit={handleSubmitRdv} className="space-y-6 sm:space-y-8">
                    {/* Dates disponibles */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-3 sm:mb-4">Date *</label>
                      {loadingDates ? (
                        <div className="text-center py-8 sm:py-10">
                          <div className="inline-block animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-500"></div>
                          <p className="text-gray-600 mt-2 sm:mt-3 text-sm">Chargement des dates disponibles...</p>
                        </div>
                      ) : datesDisponibles.length === 0 ? (
                        <div className="text-center py-6 sm:py-8 lg:py-10 bg-yellow-50 border border-yellow-100 rounded-lg sm:rounded-xl text-sm sm:text-base">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-yellow-400 mx-auto mb-2 sm:mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p className="text-yellow-700 font-medium">Aucune date disponible pour le moment</p>
                          <p className="text-yellow-600 text-xs sm:text-sm mt-1 sm:mt-2">Veuillez réessayer plus tard</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                          {datesDisponibles.map((dateOption) => (
                            <label 
                              key={dateOption.display} 
                              className={`border rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 cursor-pointer transition-all duration-200 text-xs sm:text-sm ${
                                form.date === dateOption.display 
                                  ? 'border-blue-500 bg-blue-50 shadow-sm' 
                                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                              }`}
                            >
                              <input 
                                type="radio" 
                                name="date" 
                                value={dateOption.display}
                                checked={form.date === dateOption.display}
                                onChange={() => handleDateChange(dateOption)}
                                className="hidden"
                              />
                              <div className="font-semibold text-gray-900 mb-0.5 sm:mb-1">{dateOption.display.split(' ')[0]}</div>
                              <div className="text-gray-700">{dateOption.display.split(' ').slice(1).join(' ')}</div>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Heures disponibles */}
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
                        <label className="block text-xs sm:text-sm font-semibold text-gray-900">
                          Heure *
                        </label>
                        {selectedDateObj && !loadingSlots && (
                          <div className="text-xs sm:text-sm text-gray-600">
                            {availableSlots.length} créneau{availableSlots.length > 1 ? 'x' : ''} disponible{availableSlots.length > 1 ? 's' : ''}
                          </div>
                        )}
                      </div>
                      
                      {!selectedDateObj ? (
                        <div className="text-center py-6 sm:py-8 lg:py-10 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg sm:rounded-xl text-sm sm:text-base">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-gray-300 mx-auto mb-2 sm:mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p className="text-gray-600">Sélectionnez d'abord une date</p>
                        </div>
                      ) : loadingSlots ? (
                        <div className="text-center py-8 sm:py-10 lg:py-12">
                          <div className="inline-block animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-500"></div>
                          <p className="text-gray-600 mt-2 sm:mt-3 text-sm">Chargement des créneaux disponibles...</p>
                        </div>
                      ) : availableSlots.length === 0 ? (
                        <div className="text-center py-6 sm:py-8 lg:py-10 bg-red-50 border border-red-100 rounded-lg sm:rounded-xl text-sm sm:text-base">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-red-400 mx-auto mb-2 sm:mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p className="text-red-700 font-medium">Aucun créneau disponible pour cette date</p>
                          <button 
                            type="button"
                            onClick={() => setSelectedDateObj(null)}
                            className="mt-2 text-xs sm:text-sm text-red-600 hover:text-red-800 underline"
                          >
                            Choisir une autre date
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                          {availableSlots.map((heure) => (
                            <label 
                              key={heure} 
                              className={`border rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 text-center cursor-pointer transition-all duration-200 text-xs sm:text-sm ${
                                form.heure === heure 
                                  ? 'border-blue-500 bg-blue-50 shadow-sm' 
                                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                              }`}
                            >
                              <input 
                                type="radio" 
                                name="heure" 
                                value={heure}
                                checked={form.heure === heure}
                                onChange={handleChange}
                                className="hidden"
                              />
                              <span className="font-semibold text-gray-900">{heure}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="pt-4 sm:pt-6 border-t border-gray-100">
                      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <button 
                          type="button"
                          onClick={() => setStep(1)}
                          className="flex-1 border border-gray-300 text-gray-700 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-sm text-sm sm:text-base"
                        >
                          ← Retour
                        </button>
                        <button 
                          type="submit" 
                          disabled={loading || !selectedDateObj || !form.heure || loadingSlots || availableSlots.length === 0}
                          className={`flex-1 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-semibold transition-all duration-200 shadow-md text-sm sm:text-base ${
                            loading || !selectedDateObj || !form.heure || loadingSlots || availableSlots.length === 0
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-95 hover:shadow-lg'
                          }`}
                        >
                          {loading ? (
                            <span className="flex items-center justify-center">
                              <svg className="animate-spin h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-white" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                              </svg>
                              Réservation...
                            </span>
                          ) : (
                            'Confirmer le rendez-vous'
                          )}
                        </button>
                      </div>
                      
                      {selectedDateObj && form.heure && (
                        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 border border-blue-100 rounded-lg sm:rounded-xl text-sm">
                          <div className="flex items-center">
                            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <p className="text-gray-800">
                              <span className="font-semibold">Rendez-vous : </span>
                              {formatDateForDisplay(selectedDateObj)} à {form.heure}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </form>
                </>
              )}

              {step === 3 && success && (
                <div className="text-center py-4 sm:py-6 lg:py-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-green-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-sm">
                    <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">Rendez-vous confirmé !</h2>
                  
                  {selectedDateObj && form.heure && (
                    <p className="text-gray-700 mb-4 sm:mb-6 text-base sm:text-lg">
                      <strong className="font-semibold text-gray-900">{formatDateForDisplay(selectedDateObj)} à {form.heure}</strong>
                    </p>
                  )}
                  
                  <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-gray-50 border border-gray-200 rounded-lg sm:rounded-xl shadow-sm">
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-start">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 mt-0.5 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <div className="text-left">
                          <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-1">Email de confirmation :</p>
                          <p className="text-gray-700 text-sm sm:text-base break-all">{form.email}</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 mt-0.5 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                        </svg>
                        <div className="text-left">
                          <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-1">Lien Google Meet :</p>
                          <a 
                            href={GOOGLE_MEET_LINK}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-800 hover:underline break-all text-xs sm:text-sm"
                          >
                            {GOOGLE_MEET_LINK}
                          </a>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200">
                      Un email de confirmation a été envoyé à {form.email} avec tous les détails du rendez-vous.
                    </p>
                  </div>
                  
                  <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base">
                    Utilisez le lien ci-dessus pour rejoindre la réunion à l'heure prévue.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                    <button 
                      onClick={() => {
                        setStep(1);
                        setForm({ prenom: "", nom: "", email: "", tel: "", projet: "" });
                        setPhoneNumber("");
                        setCountryCode("+33");
                        setSuccess(false);
                        setAppointmentData(null);
                        setApiError("");
                        setSelectedDateObj(null);
                        setAvailableSlots([]);
                      }}
                      className="flex-1 border border-gray-300 text-gray-700 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-sm text-sm sm:text-base"
                    >
                      Prendre un nouveau RDV
                    </button>
                    <button 
                      onClick={closeModal}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-semibold hover:opacity-95 transition-all duration-200 shadow-md hover:shadow-lg text-sm sm:text-base"
                    >
                      Fermer
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Pied de page */}
          <div className="border-t border-gray-200 p-3 sm:p-4 text-center text-xs sm:text-sm text-gray-500 bg-gray-50">
            <p>
              Propulsé par <span className="font-semibold text-gray-700">M3akCoder</span> • 
              <a href="#" className="text-gray-600 hover:text-gray-900 hover:underline mx-1 sm:mx-2">Mentions légales</a> • 
              <a href="#" className="text-gray-600 hover:text-gray-900 hover:underline mx-1 sm:mx-2">Support</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}