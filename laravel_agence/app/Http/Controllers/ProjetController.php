<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Projet;

class ProjetController extends Controller
{
    public function index() 
    {
        try {
            $projets = Projet::orderBy('created_at', 'desc')->get();
            
            $projets->transform(function ($projet) {
                if ($projet->image_media) {
                    if (str_starts_with($projet->image_media, 'http')) {
                    } 
                    else if (str_starts_with($projet->image_media, 'storage/')) {
                        $relativePath = str_replace('storage/', '', $projet->image_media);
                        $encodedPath = str_replace(' ', '%20', $relativePath);
                        $projet->image_media = url('storage/' . $encodedPath);
                    }
                    else {
                        $encodedPath = str_replace(' ', '%20', $projet->image_media);
                        $projet->image_media = url('storage/' . $encodedPath);
                    }
                }
                
               
                
                return [
                    'id' => $projet->id,
                    'title' => $projet->title,
                    'category' => $projet->category,
                    'image' => $projet->image_media,
                    'link' => $projet->link_url,
                    'featured' => (bool) $projet->featured,
                    'created_at' => $projet->created_at,
                    'updated_at' => $projet->updated_at
                ];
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
}