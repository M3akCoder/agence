<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Projet;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class ProjetController extends Controller
{
    public function index()
    {
        try {
            $projets = Projet::orderBy('created_at', 'desc')->get();
            
            // Formater les URLs des images
            $projets->transform(function ($projet) {
                if ($projet->image_media) {
                    // Si l'image est déjà une URL complète, la garder
                    if (str_starts_with($projet->image_media, 'http')) {
                        // Déjà une URL, ne rien changer
                    } 
                    // Si c'est un chemin storage/, le convertir en URL
                    else if (str_starts_with($projet->image_media, 'storage/')) {
                        $projet->image_media = asset($projet->image_media);
                    }
                    // Si c'est un chemin relatif simple
                    else {
                        $projet->image_media = asset('storage/' . $projet->image_media);
                    }
                }
                
                return $projet;
            });
            
            return response()->json([
                'success' => true,
                'data' => $projets
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors du chargement des projets',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function store(Request $request)
    {
        \Log::info('Données brutes reçues:', $request->all());
        
        // Traitement des données
        $data = $request->all();
        
        // Traiter featured
        if (isset($data['featured'])) {
            if (is_string($data['featured'])) {
                $data['featured'] = filter_var($data['featured'], FILTER_VALIDATE_BOOLEAN);
            }
            $data['featured'] = (bool) $data['featured'];
        } else {
            $data['featured'] = false;
        }

        // Validation SIMPLIFIÉE (sans description et technologies)
        $validator = Validator::make($data, [
            'title' => 'required|string|max:255',
            'category' => 'required|in:web,mobile,automation,marketing', // Ajout de 'marketing'
            'image_media' => 'required|image|mimes:jpeg,png,jpg,webp,gif|max:5120',
            'link_url' => 'nullable|url',
            'featured' => 'required|boolean'
        ], [
            'image_media.required' => 'L\'image est requise.',
            'image_media.image' => 'Le fichier doit être une image.',
            'featured.boolean' => 'Le champ vedette doit être vrai ou faux.',
        ]);

        if ($validator->fails()) {
            \Log::error('Validation échouée:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'Validation échouée',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Gérer l'upload de l'image
            if ($request->hasFile('image_media')) {
                $image = $request->file('image_media');
                $imageName = time() . '_' . $image->getClientOriginalName();
                $path = $image->storeAs('projets', $imageName, 'public');
                
                // Stocker le chemin relatif pour la base de données
                $imageUrl = 'storage/' . $path;
                
                \Log::info('Image uploadée:', ['path' => $path, 'url' => $imageUrl]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => 'Image est requise'
                ], 422);
            }

            $projet = Projet::create([
                'title' => $data['title'],
                'description' => '', // Champ vide car non requis dans le frontend
                'category' => $data['category'],
                'technologies' => json_encode([]), // Tableau vide
                'image_media' => $imageUrl,
                'link_url' => $data['link_url'] ?? null,
                'github_url' => null, // Champ nul car non requis
                'featured' => $data['featured'],
            ]);

            \Log::info('Projet créé avec succès:', ['id' => $projet->id]);

            return response()->json([
                'success' => true,
                'message' => 'Projet créé avec succès',
                'data' => $projet
            ], 201);

        } catch (\Exception $e) {
            \Log::error('Erreur création projet:', [
                'error' => $e->getMessage(), 
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la création',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $id)
    {
        $projet = Projet::find($id);
        
        if (!$projet) {
            return response()->json([
                'success' => false,
                'message' => 'Projet non trouvé'
            ], 404);
        }

        \Log::info('Données brutes reçues pour update:', $request->all());
        
        // Convertir featured en boolean si c'est une chaîne
        $data = $request->all();
        
        if (isset($data['featured']) && is_string($data['featured'])) {
            $data['featured'] = filter_var($data['featured'], FILTER_VALIDATE_BOOLEAN);
            $request->merge(['featured' => $data['featured']]);
        }

        \Log::info('Données après traitement update:', $data);

        // Validation SIMPLIFIÉE pour update
        $validator = Validator::make($data, [
            'title' => 'sometimes|string|max:255',
            'category' => 'sometimes|in:web,mobile,automation,marketing', // Ajout de 'marketing'
            'image_media' => 'nullable|image|mimes:jpeg,png,jpg,webp,gif|max:5120',
            'link_url' => 'nullable|url',
            'featured' => 'sometimes|boolean'
        ]);

        if ($validator->fails()) {
            \Log::error('Validation échouée update:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'Validation échouée',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Gérer l'upload de la nouvelle image
            if ($request->hasFile('image_media')) {
                // Supprimer l'ancienne image
                if ($projet->image_media) {
                    $oldPath = str_replace('storage/', '', $projet->image_media);
                    if (Storage::disk('public')->exists($oldPath)) {
                        Storage::disk('public')->delete($oldPath);
                        \Log::info('Ancienne image supprimée:', ['path' => $oldPath]);
                    }
                }

                $image = $request->file('image_media');
                $imageName = time() . '_' . $image->getClientOriginalName();
                $path = $image->storeAs('projets', $imageName, 'public');
                $projet->image_media = 'storage/' . $path;
                
                \Log::info('Nouvelle image uploadée:', ['path' => $path]);
            }

            // Mettre à jour les autres champs si présents
            if (isset($data['title'])) {
                $projet->title = $data['title'];
            }
            if (isset($data['category'])) {
                $projet->category = $data['category'];
            }
            if (isset($data['link_url'])) {
                $projet->link_url = $data['link_url'];
            }
            if (isset($data['featured'])) {
                $projet->featured = $data['featured'];
            }
            
            $projet->save();

            \Log::info('Projet mis à jour avec succès:', ['id' => $projet->id]);

            return response()->json([
                'success' => true,
                'message' => 'Projet mis à jour avec succès',
                'data' => $projet
            ], 200);

        } catch (\Exception $e) {
            \Log::error('Erreur update projet:', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la mise à jour',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        $projet = Projet::find($id);
        
        if (!$projet) {
            return response()->json([
                'success' => false,
                'message' => 'Projet non trouvé'
            ], 404);
        }

        try {
            // Supprimer l'image
            if ($projet->image_media) {
                $oldPath = str_replace('storage/', '', $projet->image_media);
                Storage::disk('public')->delete($oldPath);
            }

            $projet->delete();

            return response()->json([
                'success' => true,
                'message' => 'Projet supprimé avec succès'
            ], 200);

        } catch (\Exception $e) {
            \Log::error('Erreur suppression projet:', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la suppression',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}