<?php

namespace Database\Factories;

use App\Models\JobCategory;
use App\Models\JobListing;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\JobListing>
 */
class JobListingFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\JobListing>
     */
    protected $model = JobListing::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $jobTitles = [
            'Senior Software Engineer',
            'Product Manager',
            'UI/UX Designer',
            'Data Analyst',
            'Marketing Specialist',
            'Sales Representative',
            'Customer Success Manager',
            'Full Stack Developer',
            'DevOps Engineer',
            'Business Analyst',
            'Content Writer',
            'Digital Marketing Manager',
            'Frontend Developer',
            'Backend Developer',
            'Project Manager',
        ];

        $companies = [
            'TechCorp', 'InnovateLabs', 'DataDriven Inc', 'CloudTech Solutions',
            'Digital Dynamics', 'FutureSoft', 'CodeCrafters', 'PixelPerfect',
            'NextGen Systems', 'SmartScale', 'VelocityTech', 'BuildBetter',
            'GrowthHackers', 'DesignForward', 'MetricsMatter'
        ];

        $locations = [
            'New York, NY', 'San Francisco, CA', 'Austin, TX', 'Seattle, WA',
            'Boston, MA', 'Chicago, IL', 'Los Angeles, CA', 'Denver, CO',
            'Atlanta, GA', 'Miami, FL', 'Portland, OR', 'Nashville, TN',
            'Remote', 'Hybrid - New York', 'Remote (US Only)'
        ];

        $requirements = [
            'Bachelor\'s degree in relevant field',
            '3+ years of professional experience',
            'Strong communication skills',
            'Experience with modern development tools',
            'Problem-solving abilities',
            'Team collaboration skills',
            'Attention to detail',
            'Self-motivated and proactive',
        ];

        $benefits = [
            'Competitive salary and equity',
            'Comprehensive health insurance',
            'Flexible work arrangements',
            'Professional development budget',
            'Unlimited PTO',
            '401(k) with company matching',
            'Modern office space',
            'Team building events',
        ];

        return [
            'title' => $this->faker->randomElement($jobTitles),
            'company' => $this->faker->randomElement($companies),
            'location' => $this->faker->randomElement($locations),
            'type' => $this->faker->randomElement(['full-time', 'part-time', 'contract', 'internship', 'remote']),
            'salary_range' => $this->faker->randomElement([
                '$60,000 - $80,000',
                '$80,000 - $120,000',
                '$120,000 - $160,000',
                '$50,000 - $70,000',
                'Competitive',
                'DOE (Depends on Experience)',
            ]),
            'description' => $this->faker->paragraphs(3, true),
            'requirements' => $this->faker->randomElements($requirements, random_int(3, 6)),
            'benefits' => $this->faker->randomElements($benefits, random_int(4, 7)),
            'job_category_id' => JobCategory::factory(),
            'company_logo' => null,
            'application_url' => $this->faker->url(),
            'application_email' => $this->faker->companyEmail(),
            'is_featured' => $this->faker->boolean(20), // 20% chance of being featured
            'is_active' => true,
            'expires_at' => $this->faker->dateTimeBetween('now', '+3 months'),
        ];
    }

    /**
     * Indicate that the job listing is featured.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }

    /**
     * Indicate that the job listing is not active.
     */
    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
        ]);
    }
}