<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use Illuminate\Http\Request;
use Inertia\Response;

class JobListingController extends Controller
{
    public function show(string $id): Response
    {
        $job = JobListing::with('creator')->findOrFail($id);

        return inertia('job-listings/detail', [
            'job' => $job,
        ]);
    }

    public function store(Request $request): \Illuminate\Http\RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'company_name' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
            'type' => 'required|in:penuh_waktu,paruh_waktu,kontrak,magang',
            'mode' => 'required|in:ditempat,jarak_jauh,hybrid',
            'salary' => 'nullable|numeric',
            'deadline' => 'nullable|date',
            'description' => 'required|string',
        ]);

        $validated['created_by'] = $request->user()->id;
        $validated['status'] = 'aktif';

        JobListing::create($validated);

        return redirect('/dashboard');
    }
}