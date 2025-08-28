<?php

use App\Http\Controllers\BlogController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\JobListingController;
use App\Http\Controllers\ToolsController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page with job listings
Route::get('/', [HomeController::class, 'index'])->name('home');

// Job listings routes
Route::controller(JobListingController::class)->group(function () {
    Route::get('/jobs', 'index')->name('jobs.index');
    Route::get('/jobs/{jobListing}', 'show')->name('jobs.show');
});

// Blog routes
Route::controller(BlogController::class)->group(function () {
    Route::get('/blog', 'index')->name('blog.index');
    Route::get('/blog/{blogPost}', 'show')->name('blog.show');
});

// Tools routes
Route::controller(ToolsController::class)->group(function () {
    Route::get('/tools', 'index')->name('tools.index');
    Route::get('/tools/{tool}', 'show')->name('tools.show');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
