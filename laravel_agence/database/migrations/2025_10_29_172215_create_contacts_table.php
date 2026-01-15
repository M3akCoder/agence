<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('contacts', function (Blueprint $table) {
            $table->id();
            $table->string('nom'); 
            $table->string('prenom'); 
            $table->string('email'); 
            $table->string('telephone', 50)->nullable(); 
            $table->string('entreprise')->nullable(); 
            $table->string('sujet'); 
            $table->text('message'); 
              $table->enum('statuts', ['Nouveau', 'Validé', 'Refusé', 'Archivé'])->default('Nouveau');
            $table->timestamp('date_traitement')->nullable();
            $table->boolean('archived')->default(false);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('contacts');
    }
};
