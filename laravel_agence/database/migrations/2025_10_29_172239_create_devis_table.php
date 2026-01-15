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
        Schema::create('devis', function (Blueprint $table) {
            $table->id();
           $table->string('prenom'); 
            $table->string('nom');    
             $table->string('email');  
            $table->string('telephone', 50); 
             $table->string('entreprise')->nullable(); 
             $table->string('typeService');
              $table->text('description');  
             $table->string('delai')->nullable(); 
             $table->string('budget')->nullable(); 
             $table->string('fichier')->nullable(); 
             $table->text('infosSupp')->nullable();
             $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('devis');
    }
};
