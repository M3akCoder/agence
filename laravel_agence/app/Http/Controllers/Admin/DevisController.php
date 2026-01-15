<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Devis;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class DevisController extends Controller
{
 
    /**
     * Liste des devis (non archivés par défaut)
     */
    public function index(Request $request)
    {
        try {
            $status = $request->get('status', 'actifs');
            
            if ($status === 'archives') {
                $devis = Devis::where('status', 'Archivé')
                            ->orderBy('updated_at', 'desc')
                            ->get();
            } else {
                $devis = Devis::where('status', '!=', 'Archivé')
                            ->orderBy('created_at', 'desc')
                            ->get();
            }

            return response()->json([
                'success' => true,
                'data' => $devis,
                'filter' => $status
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching devis: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des devis'
            ], 500);
        }
    }

    /**
     * Statistiques des devis
     */
    public function stats()
    {
        try {
            $stats = [
                'total' => Devis::count(),
                'nouveaux' => Devis::where('status', 'Nouveau')->count(),
                'valides' => Devis::where('status', 'Validé')->count(),
                'archives' => Devis::where('status', 'Archivé')->count(),
                'refusés' => Devis::where('status', 'Refusé')->count(),
                'actifs' => Devis::where('status', '!=', 'Archivé')->count(),
            ];

            return response()->json([
                'success' => true,
                'data' => $stats
            ]);

        } catch (\Exception $e) {
            Log::error('Error fetching devis stats: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des statistiques'
            ], 500);
        }
    }

    /**
     * Archiver un devis
     */
    public function archive($id)
    {
        try {
            $devis = Devis::findOrFail($id);
            $devis->status = 'Archivé';
            $devis->save();

            return response()->json([
                'success' => true,
                'message' => 'Devis archivé avec succès',
                'data' => $devis
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Devis non trouvé'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error archiving devis: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'archivage du devis'
            ], 500);
        }
    }

    

    /**
     * Changer le statut d'un devis
     */
    public function updateStatus(Request $request, $id)
    {
        try {
            $request->validate([
                'status' => 'required|in:Nouveau,Validé,Archivé,Refusé'
            ]);

            $devis = Devis::findOrFail($id);
            $devis->status = $request->status;
            $devis->save();

            return response()->json([
                'success' => true,
                'message' => 'Statut mis à jour avec succès',
                'data' => $devis
            ]);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Données invalides',
                'errors' => $e->errors()
            ], 422);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Devis non trouvé'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error updating devis status: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la mise à jour du statut'
            ], 500);
        }
    }

    /**
     * Supprimer un devis
     */
    public function destroy($id)
    {
        try {
            $devis = Devis::findOrFail($id);

            // Supprimer le fichier associé s'il existe
            if ($devis->fichier) {
                $filePath = storage_path('app/public/devis/' . $devis->fichier);
                if (file_exists($filePath)) {
                    unlink($filePath);
                }
            }

            $devis->delete();

            return response()->json([
                'success' => true,
                'message' => 'Devis supprimé avec succès'
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Devis non trouvé'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error deleting devis: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la suppression du devis'
            ], 500);
        }
    }

    /**
     * Obtenir l'URL publique du fichier
     */
    public function getFileUrl($id)
    {
        try {
            $devis = Devis::findOrFail($id);

            if (!$devis->fichier) {
                return response()->json([
                    'success' => false,
                    'message' => 'Aucun fichier attaché à ce devis'
                ], 404);
            }

            // Chemin correct pour les fichiers
            $filePath = storage_path('app/public/devis/' . $devis->fichier);
            $publicPath = public_path('storage/devis/' . $devis->fichier);

            // Vérifier si le fichier existe dans storage
            if (!file_exists($filePath)) {
                // Vérifier si le fichier existe dans public storage
                if (!file_exists($publicPath)) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Fichier introuvable sur le serveur'
                    ], 404);
                }
            }

            // URL publique correcte
            $fileUrl = asset('storage/devis/' . $devis->fichier);

            return response()->json([
                'success' => true,
                'file_url' => $fileUrl,
                'file_name' => $devis->fichier
            ]);

        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Devis non trouvé'
            ], 404);
        } catch (\Exception $e) {
            Log::error('Error getting file url: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'accès au fichier'
            ], 500);
        }
    }
}