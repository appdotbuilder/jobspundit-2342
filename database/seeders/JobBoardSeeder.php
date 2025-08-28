<?php

namespace Database\Seeders;

use App\Models\BlogPost;
use App\Models\JobCategory;
use App\Models\JobListing;
use Illuminate\Database\Seeder;

class JobBoardSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create predefined job categories
        $categories = [
            ['name' => 'Technology', 'slug' => 'technology', 'icon' => '💻', 'description' => 'Software development, IT, and tech roles'],
            ['name' => 'Healthcare', 'slug' => 'healthcare', 'icon' => '🏥', 'description' => 'Medical, nursing, and healthcare positions'],
            ['name' => 'Marketing', 'slug' => 'marketing', 'icon' => '📢', 'description' => 'Digital marketing, SEO, and advertising jobs'],
            ['name' => 'Finance', 'slug' => 'finance', 'icon' => '💰', 'description' => 'Accounting, banking, and financial services'],
            ['name' => 'Education', 'slug' => 'education', 'icon' => '🎓', 'description' => 'Teaching, training, and educational roles'],
            ['name' => 'Design', 'slug' => 'design', 'icon' => '🎨', 'description' => 'UI/UX, graphic design, and creative positions'],
            ['name' => 'Sales', 'slug' => 'sales', 'icon' => '📈', 'description' => 'Sales representatives and business development'],
            ['name' => 'Customer Service', 'slug' => 'customer-service', 'icon' => '🤝', 'description' => 'Support, helpdesk, and customer relations'],
        ];

        foreach ($categories as $category) {
            JobCategory::create($category);
        }

        // Create job listings for each category
        JobCategory::all()->each(function ($category) {
            JobListing::factory()
                ->count(random_int(5, 12))
                ->create(['job_category_id' => $category->id]);
        });

        // Create some featured jobs
        JobListing::factory()
            ->count(8)
            ->featured()
            ->create();

        // Create blog posts
        BlogPost::factory()
            ->count(15)
            ->published()
            ->create();

        BlogPost::factory()
            ->count(5)
            ->unpublished()
            ->create();
    }
}