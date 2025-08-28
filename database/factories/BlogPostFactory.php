<?php

namespace Database\Factories;

use App\Models\BlogPost;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\BlogPost>
 */
class BlogPostFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\BlogPost>
     */
    protected $model = BlogPost::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $titles = [
            '10 Tips for a Successful Job Interview',
            'How to Write a Compelling Cover Letter',
            'The Future of Remote Work in 2024',
            'Salary Negotiation Strategies That Work',
            'Building Your Professional Network',
            'Resume Writing Best Practices',
            'Transitioning to a New Career Field',
            'The Importance of Work-Life Balance',
            'LinkedIn Profile Optimization Guide',
            'Job Search in the Digital Age',
            'Industry Trends to Watch This Year',
            'Skills That Employers Value Most',
        ];

        $tags = [
            'career-advice', 'job-search', 'interview-tips', 'resume-writing',
            'networking', 'remote-work', 'salary-negotiation', 'professional-development',
            'linkedin', 'job-hunting', 'workplace-culture', 'career-change'
        ];

        $title = $this->faker->randomElement($titles);

        return [
            'title' => $title,
            'slug' => Str::slug($title),
            'excerpt' => $this->faker->sentences(2, true),
            'content' => $this->faker->paragraphs(8, true),
            'featured_image' => null,
            'tags' => $this->faker->randomElements($tags, random_int(2, 5)),
            'is_published' => $this->faker->boolean(80), // 80% chance of being published
            'published_at' => $this->faker->dateTimeBetween('-2 months', 'now'),
        ];
    }

    /**
     * Indicate that the blog post is published.
     */
    public function published(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_published' => true,
            'published_at' => $this->faker->dateTimeBetween('-2 months', 'now'),
        ]);
    }

    /**
     * Indicate that the blog post is unpublished.
     */
    public function unpublished(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_published' => false,
            'published_at' => null,
        ]);
    }
}