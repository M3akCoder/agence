<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::create('appointments', function (Blueprint $table) {
           $table->id();
            $table->string('prenom');
            $table->string('nom');
            $table->string('email');
            $table->string('telephone');
            $table->date('date');
            $table->time('heure');
            $table->enum('status', ['pending', 'confirmed', 'cancelled'])->default('pending');
            $table->string('confirmation_token', 100)->unique()->nullable();
            $table->string('meeting_link')->nullable()->after('heure');

            $table->timestamps();
        });
    }
    

    public function down()
    {
        Schema::dropIfExists('appointments');
    }
};