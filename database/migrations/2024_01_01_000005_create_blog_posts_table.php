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
        Schema::create('blog_posts', function (Blueprint $table) {
            $table->id();
            $table->string('title')->comment('Blog post title');
            $table->string('slug')->unique()->comment('URL-friendly version of the title');
            $table->text('excerpt')->nullable()->comment('Short description of the post');
            $table->longText('content')->comment('Full blog post content');
            $table->string('featured_image')->nullable()->comment('Featured image URL');
            $table->json('tags')->nullable()->comment('Post tags as JSON array');
            $table->boolean('is_published')->default(false)->comment('Whether post is published');
            $table->timestamp('published_at')->nullable()->comment('Publication date');
            $table->timestamps();
            
            // Indexes for performance
            $table->index(['is_published', 'published_at']);
            $table->index('slug');
            // Full text search index (MySQL/PostgreSQL specific)
            // $table->fullText(['title', 'content', 'excerpt']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('blog_posts');
    }
};