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
        $types = ['penuh_waktu', 'paruh_waktu', 'kontrak', 'magang'];
        $modes = ['ditempat', 'jarak_ jauh', 'hybrid'];
        $type = fake()->randomElement($types);
        $mode = fake()->randomElement($modes);

        return [
            'title' => fake()->randomElement([
                'Backend Developer',
                'Frontend Developer',
                'UI/UX Designer',
                'Data Analyst',
                'Project Manager',
                'Digital Marketing',
                'Content Writer',
                'Software Engineer',
                'Quality Assurance',
                'DevOps Engineer',
            ]),
            'description' => fake()->paragraphs(3, true),
            'company_name' => fake()->company(),
            'company_logo' => null,
            'location' => fake()->city(),
            'type' => $type,
            'mode' => $mode,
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
