<?php

namespace Database\Seeders;

use App\Models\JobListing;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->admin()->create([
            'name' => 'Admin CareerHub',
            'email' => 'admin@careerhub.com',
        ]);

        User::factory()->mahasiswa()->create([
            'name' => 'Mahasiswa Contoh',
            'email' => 'mahasiswa@careerhub.com',
        ]);

        JobListing::factory()->count(10)->create();
    }
}
