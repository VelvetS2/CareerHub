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
            'status' => 'menunggu',
        ]);

        return redirect("/lowongan/{$id}")->with('success', 'Lamaran berhasil dikirim!');
    }
}
