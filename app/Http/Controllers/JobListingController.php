<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\JobCategory;
use App\Models\JobListing;
use Illuminate\Http\Request;
use Inertia\Inertia;

class JobListingController extends Controller
{
    /**
     * Display a listing of the jobs.
     */
    public function index(Request $request)
    {
        $query = JobListing::with('jobCategory')
            ->active()
            ->latest();

        // Search by keyword
        if ($request->filled('search')) {
            $query->searchByKeyword($request->search);
        }

        // Filter by location
        if ($request->filled('location')) {
            $query->filterByLocation($request->location);
        }

        // Filter by category
        if ($request->filled('category')) {
            $query->filterByCategory($request->category);
        }

        // Filter by job type
        if ($request->filled('type')) {
            $query->where('type', $request->type);
        }

        $jobs = $query->paginate(12);
        $categories = JobCategory::all();

        return Inertia::render('jobs/index', [
            'jobs' => $jobs,
            'categories' => $categories,
            'filters' => $request->only(['search', 'location', 'category', 'type']),
        ]);
    }

    /**
     * Display the specified job listing.
     */
    public function show(JobListing $jobListing)
    {
        $jobListing->load('jobCategory');
        
        // Get related jobs from the same category
        $relatedJobs = JobListing::with('jobCategory')
            ->active()
            ->where('job_category_id', $jobListing->job_category_id)
            ->where('id', '!=', $jobListing->id)
            ->limit(4)
            ->get();

        return Inertia::render('jobs/show', [
            'job' => $jobListing,
            'relatedJobs' => $relatedJobs,
        ]);
    }
}