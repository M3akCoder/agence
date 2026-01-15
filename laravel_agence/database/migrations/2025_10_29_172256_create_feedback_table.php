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
        Schema::create('feedbacks', function (Blueprint $table) {
            $table->id();
            $table->string('nom_complet'); 
            $table->string('ville')->nullable(); 
            $table->text('temoignage');
            $table->integer('evaluation'); 
            $table->enum('status', ['Nouveau', 'Validé', 'Refusé'])->default('Nouveau');
            $table->text('notes_admin')->nullable();
            $table->timestamp('date_publication')->nullable();
            $table->timestamps();
        });
    }
    

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('feedback');
    }
};
