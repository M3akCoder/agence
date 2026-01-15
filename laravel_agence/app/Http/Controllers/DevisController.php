<?php
namespace App\Http\Controllers;

use App\Models\Devis;
use Illuminate\Http\Request;

class DevisController extends Controller
{public function store(Request $request)
{
    $validated = $request->validate([
        'nom'         => 'required|string|max:255',
        'prenom'      => 'required|string|max:255',
        'email'       => 'required|email|max:255',
        'telephone'   => 'required|string|max:20',
        'entreprise'  => 'nullable|string|max:255',
        'typeService' => 'required|string|max:255',
        'description' => 'nullable|string',
        'delai'       => 'nullable|string',
        'budget'      => 'nullable|string',
        'fichier'     => 'nullable|file', 
        'infosSupp'   => 'nullable|string',
        
    ]);
   
  

    // Gestion du fichier
    if ($request->hasFile('fichier')) {
        $file = $request->file('fichier');
        $path = $file->store('devis_files', 'public'); 
        $validated['fichier'] = $path;
    }

    $devis = Devis::create($validated);

    return response()->json([
        'message' => 'Devis demandé !',
        'devis'   => $devis
    ], 201);
}

}

