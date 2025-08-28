<?php

namespace Database\Factories;

use App\Models\JobCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\JobCategory>
 */
class JobCategoryFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var class-string<\App\Models\JobCategory>
     */
    protected $model = JobCategory::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $categories = [
            ['name' => 'Technology', 'icon' => '💻', 'description' => 'Software development, IT, and tech roles'],
            ['name' => 'Healthcare', 'icon' => '🏥', 'description' => 'Medical, nursing, and healthcare positions'],
            ['name' => 'Marketing', 'icon' => '📢', 'description' => 'Digital marketing, SEO, and advertising jobs'],
            ['name' => 'Finance', 'icon' => '💰', 'description' => 'Accounting, banking, and financial services'],
            ['name' => 'Education', 'icon' => '🎓', 'description' => 'Teaching, training, and educational roles'],
            ['name' => 'Design', 'icon' => '🎨', 'description' => 'UI/UX, graphic design, and creative positions'],
            ['name' => 'Sales', 'icon' => '📈', 'description' => 'Sales representatives and business development'],
            ['name' => 'Customer Service', 'icon' => '🤝', 'description' => 'Support, helpdesk, and customer relations'],
        ];

        $category = $this->faker->randomElement($categories);
        $name = $category['name'];

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'icon' => $category['icon'],
            'description' => $category['description'],
        ];
    }
}