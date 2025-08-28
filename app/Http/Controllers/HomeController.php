<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\JobCategory;
use App\Models\JobListing;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page.
     */
    public function index()
    {
        // Get featured jobs
        $featuredJobs = JobListing::with('jobCategory')
            ->active()
            ->featured()
            ->latest()
            ->limit(6)
            ->get();

        // Get latest jobs if no featured jobs
        if ($featuredJobs->isEmpty()) {
            $featuredJobs = JobListing::with('jobCategory')
                ->active()
                ->latest()
                ->limit(6)
                ->get();
        }

        // Get job categories with job counts
        $categories = JobCategory::withCount(['jobListings' => function ($query) {
            $query->active();
        }])
        ->get()
        ->filter(fn($category) => $category->job_listings_count > 0)
        ->sortByDesc('job_listings_count')
        ->take(8)
        ->values();

        // Get latest blog posts
        $latestPosts = BlogPost::published()
            ->latest('published_at')
            ->limit(3)
            ->get();

        // Get job statistics
        $totalJobs = JobListing::active()->count();
        $totalCompanies = JobListing::active()->distinct('company')->count();
        $totalCategories = JobCategory::has('jobListings')->count();

        return Inertia::render('welcome', [
            'featuredJobs' => $featuredJobs,
            'categories' => $categories,
            'latestPosts' => $latestPosts,
            'stats' => [
                'totalJobs' => $totalJobs,
                'totalCompanies' => $totalCompanies,
                'totalCategories' => $totalCategories,
            ],
        ]);
    }
}