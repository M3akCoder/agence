<?php
// app/Http/Controllers/Admin/ContactsController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller; // <-- important
use App\Models\Contact;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class ContactsController extends Controller
{
   
    /**
     * Liste tous les contacts avec filtres et recherche
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = Contact::query();

            // Détecte la colonne statut si existante
            $columns = DB::getSchemaBuilder()->getColumnListing('contacts');
            $statusColumn = in_array('statuts', $columns) ? 'statuts' : (in_array('statut', $columns) ? 'statut' : null);

            // Filtre par archivé si présent
            if ($statusColumn && $request->filled('archived')) {
                if ($request->archived === 'true') {
                    $query->where($statusColumn, 'Archivé');
                } else {
                    $query->where($statusColumn, '!=', 'Archivé');
                }
            }

            // Filtre par statut
            if ($statusColumn && $request->filled('statut') && $request->statut !== 'all') {
                $query->where($statusColumn, $request->statut);
            }

            // Recherche par mots-clés
            if ($request->filled('search')) {
                $search = $request->search;
                $query->where(function($q) use ($search, $columns) {
                    $searchable = ['nom', 'prenom', 'email', 'entreprise', 'sujet', 'message'];
                    foreach ($searchable as $col) {
                        if (in_array($col, $columns)) {
                            $q->orWhere($col, 'like', "%{$search}%");
                        }
                    }
                });
            }

            $contacts = $query->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'data' => $contacts,
                'message' => 'Contacts récupérés avec succès'
            ]);

        } catch (\Exception $e) {
            Log::error('Erreur récupération contacts', ['error' => $e->getMessage(), 'request' => $request->all()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la récupération des contacts'], 500);
        }
    }

    /**
     * Affiche un contact spécifique
     */
    public function show($id): JsonResponse
    {
        try {
            $contact = Contact::find($id);
            if (!$contact) {
                return response()->json(['success' => false, 'message' => 'Contact non trouvé'], 404);
            }

            return response()->json(['success' => true, 'data' => $contact, 'message' => 'Contact récupéré avec succès']);

        } catch (\Exception $e) {
            Log::error('Erreur récupération contact', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la récupération du contact'], 500);
        }
    }

    /**
     * Met à jour le statut et notes d'un contact
     */
    public function update(Request $request, $id): JsonResponse
    {
        try {
            $contact = Contact::find($id);
            if (!$contact) {
                return response()->json(['success' => false, 'message' => 'Contact non trouvé'], 404);
            }

            $columns = DB::getSchemaBuilder()->getColumnListing('contacts');
            $statusColumn = in_array('statuts', $columns) ? 'statuts' : (in_array('statut', $columns) ? 'statut' : null);

            $rules = ['notes_admin' => 'nullable|string|max:1000'];
            if ($statusColumn) {
                $rules[$statusColumn] = 'required|in:Nouveau,Validé,Refusé,Archivé';
            }

            $validator = Validator::make($request->all(), $rules);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'errors' => $validator->errors(),
                    'message' => 'Données de validation invalides'
                ], 422);
            }

            $updateData = ['notes_admin' => $request->notes_admin];
            if ($statusColumn) {
                $updateData[$statusColumn] = $request->{$statusColumn};
            }

            if (in_array('date_traitement', $columns) && $statusColumn) {
                $updateData['date_traitement'] = $request->{$statusColumn} !== 'Nouveau' ? now() : null;
            }

            $contact->update($updateData);

            Log::info('Contact mis à jour', ['id' => $id, 'statut' => $request->{$statusColumn} ?? null]);

            return response()->json(['success' => true, 'data' => $contact, 'message' => 'Contact mis à jour avec succès']);

        } catch (\Exception $e) {
            Log::error('Erreur mise à jour contact', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la mise à jour du contact'], 500);
        }
    }

    /**
     * Supprime un contact
     */
    public function destroy($id): JsonResponse
    {
        try {
            $contact = Contact::find($id);
            if (!$contact) {
                return response()->json(['success' => false, 'message' => 'Contact non trouvé'], 404);
            }

            $contactInfo = "Contact #{$contact->id} - {$contact->prenom} {$contact->nom}";
            $contact->delete();

            Log::info('Contact supprimé', ['id' => $id, 'contact' => $contactInfo]);

            return response()->json(['success' => true, 'message' => 'Contact supprimé avec succès']);

        } catch (\Exception $e) {
            Log::error('Erreur suppression contact', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la suppression du contact'], 500);
        }
    }

    /**
     * Statistiques des contacts
     */
    public function stats(): JsonResponse
    {
        try {
            $columns = DB::getSchemaBuilder()->getColumnListing('contacts');
            $statusColumn = in_array('statuts', $columns) ? 'statuts' : (in_array('statut', $columns) ? 'statut' : null);

            $stats = [
                'total' => Contact::count(),
                'nouveaux' => $statusColumn ? Contact::where($statusColumn, 'Nouveau')->count() : 0,
                'traites' => $statusColumn ? Contact::where($statusColumn, 'Validé')->orWhere($statusColumn, 'Traité')->count() : 0,
                'semaine' => Contact::where('created_at', '>=', now()->subWeek())->count(),
            ];

            return response()->json(['success' => true, 'data' => $stats, 'message' => 'Statistiques récupérées avec succès']);

        } catch (\Exception $e) {
            Log::error('Erreur stats contacts', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la récupération des statistiques'], 500);
        }
    }
}
