<?php
namespace App\Http\Controllers;

use App\Models\Feedback;
use Illuminate\Http\Request;

class FeedbackController extends Controller
{
    public function store(Request $request) {
        $validated = $request->validate([
            'nom_complet' => 'required|string|max:255',
            'ville' => 'required|string|max:100',
            'temoignage' => 'required|string',
            'evaluation' => 'required|integer|min:1|max:5',
        ]);

        Feedback::create($validated);

        return response()->json(['message' => 'Feedback envoyé !']);
    }

    // 🔹 NOUVELLE MÉTHODE : Récupérer les feedbacks validés pour la page client
    public function getPublishedFeedbacks()
    {
        try {
            $feedbacks = Feedback::where('status', 'Validé')
                ->orderBy('created_at', 'desc')
                ->get(['nom_complet', 'ville', 'temoignage', 'evaluation', 'created_at']);

            return response()->json([
                'success' => true,
                'data' => $feedbacks,
                'message' => 'Feedbacks publiés récupérés avec succès'
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la récupération des feedbacks'
            ], 500);
        }
    }
}