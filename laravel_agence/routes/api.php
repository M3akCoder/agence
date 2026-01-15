<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProjetController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\DevisController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\AppointmentController;
use Illuminate\Support\Facades\Http;

Route::get('/projets', [ProjetController::class, 'index']);
Route::get('/blogs', [BlogController::class, 'index']);
Route::get('/services', [ServiceController::class, 'index']);

Route::post('/feedback', [FeedbackController::class, 'store'])->withoutMiddleware(['auth:sanctum']);
Route::get('/feedbacks/published', [FeedbackController::class, 'getPublishedFeedbacks']); // 🔹 NOUVELLE ROUTE

Route::post('/devis', [DevisController::class, 'store'])->withoutMiddleware(['auth:sanctum']);
Route::post('/contact', [ContactController::class, 'store']);

Route::options('{any}', function () {
    return response()->json([], 200);
})->where('any', '.*');

   // ==================== ROUTES POUR LES RENDEZ-VOUS ====================
Route::prefix('appointments')->group(function () {
    // Créer un RDV (POST)
    Route::post('/', [AppointmentController::class, 'store']);
    Route::put('/{id}', [AppointmentController::class, 'update']);
    // Créneaux disponibles (GET) - AJOUTER CETTE ROUTE
    Route::get('/available-slots', [AppointmentController::class, 'availableSlots']);
    
    // Lister tous les RDV (GET)
    Route::get('/', [AppointmentController::class, 'index']);
    
    // Voir un RDV spécifique (GET)
    Route::get('/{id}', [AppointmentController::class, 'show']);
    
    // Supprimer un RDV (DELETE)
    Route::delete('/{id}', [AppointmentController::class, 'destroy']);
});

Route::options('/devis', function(Request $request) {
    return response()->json([], 200)
        ->header('Access-Control-Allow-Origin', '*')
        ->header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
});







// ==================== CONTROLLERS ====================
use App\Http\Controllers\Controller;
use App\Http\Controllers\Admin\ContactsController as AdminContactsController;
use App\Http\Controllers\Admin\FeedbacksController as AdminFeedbacksController;
use App\Http\Controllers\Admin\BlogController as AdminBlogController;
use App\Http\Controllers\Admin\ServiceController as AdminServiceController; 
use App\Http\Controllers\Admin\ProjetController as AdminProjetController;
use App\Http\Controllers\Admin\DevisController as AdminDevisController;
use App\Http\Controllers\Admin\AuthController;

// ==================== MIDDLEWARE ====================
use App\Http\Middleware\IsAdmin;


// ==================== ROUTES D'AUTHENTIFICATION ADMIN ====================
Route::prefix('admin')->group(function () {
    
    // Login public
    Route::post('/login', [AuthController::class, 'login']);
    
});

// ==================== ROUTES ADMIN SÉCURISÉES ====================
Route::middleware(['auth:sanctum', IsAdmin::class])->prefix('admin')->group(function () {
    
    // ========== AUTHENTIFICATION & DASHBOARD ==========
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/dashboard', [AuthController::class, 'dashboard']);

    // ========== GESTION DES DEVIS ==========
    Route::prefix('devis')->group(function () {
        // Lecture et statistiques
        Route::get('/', [AdminDevisController::class, 'index']);
        Route::get('/stats', [AdminDevisController::class, 'stats']);
        Route::get('/{id}', [AdminDevisController::class, 'show']);
        
        // Gestion des statuts
        Route::patch('/{id}/status', [AdminDevisController::class, 'updateStatus']);
        Route::post('/{id}/archive', [AdminDevisController::class, 'archive']);
        
        // Fichiers
        Route::get('/{id}/file-url', [AdminDevisController::class, 'getFileUrl']);
        
        // Suppression
        Route::delete('/{id}', [AdminDevisController::class, 'destroy']);
    });

    // ========== GESTION DES CONTACTS ==========
    Route::prefix('contacts')->group(function () {
        Route::get('/', [AdminContactsController::class, 'index']);
        Route::get('/stats', [AdminContactsController::class, 'stats']);
        Route::get('/{id}', [AdminContactsController::class, 'show']);
        Route::put('/{id}', [AdminContactsController::class, 'update']);
        Route::delete('/{id}', [AdminContactsController::class, 'destroy']);
    });

    // ========== GESTION DES FEEDBACKS ==========
    Route::prefix('feedbacks')->group(function () {
        Route::get('/', [AdminFeedbacksController::class, 'index']);
        Route::get('/stats', [AdminFeedbacksController::class, 'stats']);
        Route::get('/{id}', [AdminFeedbacksController::class, 'show']);
        Route::put('/{id}', [AdminFeedbacksController::class, 'update']);
        Route::patch('/{id}/publish', [AdminFeedbacksController::class, 'publish']);
        Route::delete('/{id}', [AdminFeedbacksController::class, 'destroy']);
    });

      // AJOUTEZ CES ROUTES POUR LES RENDEZ-VOUS DANS L'ADMIN
    Route::prefix('appointments')->group(function () {
        Route::get('/', [AppointmentController::class, 'index']);
        Route::get('/stats', [AppointmentController::class, 'getStats']);
        Route::get('/{id}', [AppointmentController::class, 'show']);
        Route::put('/{id}', [AppointmentController::class, 'update']);
        Route::delete('/{id}', [AppointmentController::class, 'destroy']);
        Route::post('/{id}/send-confirmation', [AppointmentController::class, 'sendConfirmation']);
    });

    // ========== GESTION DES PROJETS (CRUD COMPLET) ==========

     Route::prefix('projets')->group(function () {
        Route::get('/', [AdminProjetController::class, 'index']);
        Route::post('/', [AdminProjetController::class, 'store']);
        Route::put('/{id}', [AdminProjetController::class, 'update']);
        Route::delete('/{id}', [AdminProjetController::class, 'destroy']);
    });
    

// Route pour servir les images du storage
Route::get('/storage/{path}', function ($path) {
    $filePath = storage_path('app/public/' . $path);
    
    if (!file_exists($filePath)) {
        abort(404, "Fichier non trouvé: " . $path);
    }
    
    $mimeType = mime_content_type($filePath);
    
    return response()->file($filePath, [
        'Content-Type' => $mimeType,
        'Cache-Control' => 'public, max-age=31536000',
    ]);
})->where('path', '.*');

});