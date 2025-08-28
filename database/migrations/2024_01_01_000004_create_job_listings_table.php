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
        Schema::create('job_listings', function (Blueprint $table) {
            $table->id();
            $table->string('title')->comment('Job title');
            $table->string('company')->comment('Company name');
            $table->string('location')->comment('Job location');
            $table->enum('type', ['full-time', 'part-time', 'contract', 'internship', 'remote'])->default('full-time')->comment('Job type');
            $table->string('salary_range')->nullable()->comment('Salary range (e.g., $50k-$70k)');
            $table->text('description')->comment('Job description');
            $table->json('requirements')->nullable()->comment('Job requirements as JSON array');
            $table->json('benefits')->nullable()->comment('Job benefits as JSON array');
            $table->foreignId('job_category_id')->constrained()->onDelete('cascade');
            $table->string('company_logo')->nullable()->comment('Company logo URL');
            $table->string('application_url')->nullable()->comment('External application URL');
            $table->string('application_email')->nullable()->comment('Application email');
            $table->boolean('is_featured')->default(false)->comment('Whether job is featured');
            $table->boolean('is_active')->default(true)->comment('Whether job is active');
            $table->timestamp('expires_at')->nullable()->comment('Job expiration date');
            $table->timestamps();
            
            // Indexes for performance
            $table->index(['is_active', 'created_at']);
            $table->index(['job_category_id', 'is_active']);
            $table->index('location');
            $table->index('type');
            $table->index('is_featured');
            // Full text search index (MySQL/PostgreSQL specific)
            // $table->fullText(['title', 'company', 'description']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('job_listings');
    }
};