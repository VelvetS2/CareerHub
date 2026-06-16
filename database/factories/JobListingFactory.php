<?php

namespace Database\Factories;

use App\Models\JobListing;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<JobListing>
 */
class JobListingFactory extends Factory
{
    protected $model = JobListing::class;

    public function definition(): array
    {
        $types = ['kerja', 'magang', 'paruh_waktu'];
        $type = fake()->randomElement($types);

        return [
            'title' => fake()->sentence(3),
            'description' => fake()->paragraphs(3, true),
            'company_name' => fake()->company(),
            'location' => fake()->city(),
            'type' => $type,
            'status' => 'aktif',
            'deadline' => fake()->dateTimeBetween('+1 week', '+2 months'),
            'salary' => fake()->optional(0.7)->numberBetween(2000000, 15000000),
            'created_by' => User::factory(),
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'nonaktif',
        ]);
    }
}
