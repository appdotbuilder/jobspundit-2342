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
        Schema::create('job_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('Category name (e.g., Technology, Healthcare)');
            $table->string('slug')->unique()->comment('URL-friendly version of the name');
            $table->string('icon')->nullable()->comment('Icon class for display');
            $table->text('description')->nullable()->comment('Category description');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('slug');
            $table->index('name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_categories');
    }
};