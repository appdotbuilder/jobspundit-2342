<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    /**
     * Display a listing of the blog posts.
     */
    public function index(Request $request)
    {
        $query = BlogPost::published()
            ->latest('published_at');

        // Search by keyword
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%")
                  ->orWhere('excerpt', 'like', "%{$search}%");
            });
        }

        // Filter by tag
        if ($request->filled('tag')) {
            $query->whereJsonContains('tags', $request->tag);
        }

        $posts = $query->paginate(9);

        // Get all unique tags for the filter
        $allTags = BlogPost::published()
            ->whereNotNull('tags')
            ->pluck('tags')
            ->flatten()
            ->unique()
            ->sort()
            ->values();

        return Inertia::render('blog/index', [
            'posts' => $posts,
            'tags' => $allTags,
            'filters' => $request->only(['search', 'tag']),
        ]);
    }

    /**
     * Display the specified blog post.
     */
    public function show(BlogPost $blogPost)
    {
        // Get related posts by tags
        $relatedPosts = [];
        if ($blogPost->tags) {
            $relatedPosts = BlogPost::published()
                ->where('id', '!=', $blogPost->id)
                ->where(function ($query) use ($blogPost) {
                    foreach ($blogPost->tags as $tag) {
                        $query->orWhereJsonContains('tags', $tag);
                    }
                })
                ->limit(3)
                ->get();
        }

        return Inertia::render('blog/show', [
            'post' => $blogPost,
            'relatedPosts' => $relatedPosts,
        ]);
    }
}