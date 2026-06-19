<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('mahasiswa')->after('email');
        });

        Schema::create('job_listings', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('company_name');
            $table->string('location')->nullable();
            $table->string('type'); // kerja, magang, paruh_waktu
            $table->enum('status', ['aktif', 'nonaktif'])->default('aktif');
            $table->date('deadline')->nullable();
            $table->string('salary')->nullable();
            $table->foreignId('created_by')->constrained('users')->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('job_listings');
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('role');
        });
    }
};
