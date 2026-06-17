<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\JobListing;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Inertia\Response;

class JobListingController extends Controller
{
    public function show(string $id): Response
    {
        $job = JobListing::with('creator')->findOrFail($id);

        $hasApplied = false;
        if (auth()->check()) {
            $hasApplied = Application::where('user_id', auth()->id())
                ->where('job_listing_id', $id)
                ->exists();
        }

        return inertia('job-listings/detail', [
            'job' => $job,
            'hasApplied' => $hasApplied,
            'auth' => [
                'user' => auth()->check() ? [
                    'name' => auth()->user()->name,
                    'role' => auth()->user()->role,
                ] : null,
            ],
        ]);
    }

    public function apply(Request $request, string $id): RedirectResponse
    {
        $request->validate([
            'cv' => 'required|file|mimes:pdf|max:2048',
        ]);

        $job = JobListing::findOrFail($id);

        $alreadyApplied = Application::where('user_id', auth()->id())
            ->where('job_listing_id', $id)
            ->exists();

        if ($alreadyApplied) {
            return redirect("/lowongan/{$id}")->with('error', 'Anda sudah melamar lowongan ini.');
        }

        $cvPath = $request->file('cv')->store('cvs', 'public');

        Application::create([
            'user_id' => auth()->id(),
            'job_listing_id' => $id,
            'cv_path' => $cvPath,
        ]);

        return redirect("/lowongan/{$id}")->with('success', 'Lamaran berhasil dikirim!');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'company_name' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
            'type' => 'required|string|in:penuh_waktu,paruh_waktu,kontrak,magang',
            'mode' => 'required|string|in:ditempat,jarak_jauh,hybrid',
            'salary' => 'nullable|numeric|min:0',
            'deadline' => 'nullable|date',
            'description' => 'required|string',
        ]);

        $validated['created_by'] = auth()->id();

        JobListing::create($validated);

        return redirect('/dashboard')->with('success', 'Lowongan berhasil ditambahkan.');
    }

    public function update(Request $request, string $id): RedirectResponse
    {
        $job = JobListing::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'company_name' => 'required|string|max:255',
            'location' => 'nullable|string|max:255',
            'type' => 'required|string|in:penuh_waktu,paruh_waktu,kontrak,magang',
            'mode' => 'required|string|in:ditempat,jarak_jauh,hybrid',
            'salary' => 'nullable|numeric|min:0',
            'deadline' => 'nullable|date',
            'description' => 'required|string',
        ]);

        $job->update($validated);

        return redirect("/lowongan/{$id}")->with('success', 'Lowongan berhasil diperbarui.');
    }

    public function destroy(string $id): RedirectResponse
    {
        $job = JobListing::findOrFail($id);
        $job->delete();

        return redirect('/dashboard')->with('success', 'Lowongan berhasil dihapus.');
    }
}
