<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('devis', function (Blueprint $table) {
            $table->enum('status', ['Nouveau', 'Validé', 'Archivé', 'Refusé', 'En attente'])
                  ->default('Nouveau')
                  ->after('infosSupp');
                  
            $table->text('notes_admin')->nullable()->after('status');
            $table->text('raison_refus')->nullable()->after('notes_admin');
            $table->timestamp('date_traitement')->nullable()->after('raison_refus');
        });
    }

    public function down(): void
    {
        Schema::table('devis', function (Blueprint $table) {
            $table->dropColumn(['status', 'notes_admin', 'raison_refus', 'date_traitement']);
        });
    }
};