<?php
// app/Http/Controllers/Admin/FeedbacksController.php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Feedback;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;

class FeedbacksController extends Controller
{
    /**
     * Liste tous les feedbacks avec filtres et recherche
     */
    public function index(Request $request): JsonResponse
    {
        try {
            $query = Feedback::query();

            // Filtre par status si fourni
            if ($request->filled('status') && $request->status !== 'all') {
                $query->where('status', $request->status);
            }

            // Recherche par mots-clés
            if ($request->filled('search')) {
                $search = trim($request->search);
                $query->where(function ($q) use ($search) {
                    $q->where('nom_complet', 'like', "%{$search}%")
                      ->orWhere('ville', 'like', "%{$search}%")
                      ->orWhere('temoignage', 'like', "%{$search}%");
                });
            }

            // Tri par date création descendante
            $feedbacks = $query->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'data' => $feedbacks,
                'message' => 'Feedbacks récupérés avec succès'
            ]);

        } catch (\Exception $e) {
            Log::error('Erreur récupération feedbacks', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'request' => $request->all()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des feedbacks'
            ], 500);
        }
    }

    /**
     * Affiche un feedback spécifique
     */
    public function show($id): JsonResponse
    {
        try {
            $feedback = Feedback::find($id);

            if (!$feedback) {
                return response()->json([
                    'success' => false,
                    'message' => 'Feedback non trouvé'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'data' => $feedback,
                'message' => 'Feedback récupéré avec succès'
            ]);

        } catch (\Exception $e) {
            Log::error('Erreur récupération feedback', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération du feedback'
            ], 500);
        }
    }

    /**
     * Met à jour le statut et les notes d'un feedback
     */
    public function update(Request $request, $id): JsonResponse
    {
        try {
            $feedback = Feedback::find($id);
            if (!$feedback) {
                return response()->json(['success' => false, 'message' => 'Feedback non trouvé'], 404);
            }

            $validator = Validator::make($request->all(), [
                'status' => 'required|in:Nouveau,Validé,Refusé',
                'notes_admin' => 'nullable|string|max:1000'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'errors' => $validator->errors()->messages(),
                    'message' => 'Données de validation invalides'
                ], 422);
            }

            $updateData = [
                'status' => $request->status,
                'notes_admin' => $request->notes_admin,
            ];

            $columns = DB::getSchemaBuilder()->getColumnListing('feedbacks');
            if (in_array('date_publication', $columns)) {
                $updateData['date_publication'] = $request->status === 'Validé' ? now() : null;
            }

            $feedback->update($updateData);

            Log::info('Feedback mis à jour', ['id' => $id, 'status' => $request->status]);

            return response()->json([
                'success' => true,
                'data' => $feedback,
                'message' => 'Feedback mis à jour avec succès'
            ]);

        } catch (\Exception $e) {
            Log::error('Erreur mise à jour feedback', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la mise à jour'], 500);
        }
    }

    /**
     * Publie un feedback
     */
    public function publish($id): JsonResponse
    {
        try {
            $request = new Request(['status' => 'Validé']);
            return $this->update($request, $id);
        } catch (\Exception $e) {
            Log::error('Erreur publication feedback', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la publication'], 500);
        }
    }

    /**
     * Supprime un feedback
     */
    public function destroy($id): JsonResponse
    {
        try {
            $feedback = Feedback::find($id);
            if (!$feedback) {
                return response()->json(['success' => false, 'message' => 'Feedback non trouvé'], 404);
            }

            $feedback->delete();

            Log::info('Feedback supprimé', ['id' => $id]);

            return response()->json([
                'success' => true,
                'message' => 'Feedback supprimé avec succès'
            ]);

        } catch (\Exception $e) {
            Log::error('Erreur suppression feedback', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la suppression'], 500);
        }
    }

    /**
     * Statistiques des feedbacks
     */
    public function stats(): JsonResponse
    {
        try {
            $stats = [
                'total' => Feedback::count(),
                'nouveaux' => Feedback::where('status', 'Nouveau')->count(),
                'publies' => Feedback::where('status', 'Validé')->count(),
                'refuses' => Feedback::where('status', 'Refusé')->count(),
                'moyenne' => round(Feedback::avg('evaluation') ?? 0, 1),
            ];

            return response()->json([
                'success' => true,
                'data' => $stats,
                'message' => 'Statistiques récupérées avec succès'
            ]);

        } catch (\Exception $e) {
            Log::error('Erreur stats feedbacks', ['error' => $e->getMessage()]);
            return response()->json(['success' => false, 'message' => 'Erreur lors de la récupération des statistiques'], 500);
        }
    }
}
