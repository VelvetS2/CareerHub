<?php

namespace App\Http\Controllers;

use App\Models\Application;
use App\Models\JobListing;
use Illuminate\Http\Request;
use Inertia\Response;

class AdminJobListingController extends Controller
{
    public function show(string $id): Response
    {
        $job = JobListing::with('creator')->findOrFail($id);

        $applicants = Application::with('user')
            ->where('job_listing_id', $id)
            ->orderByDesc('created_at')
            ->get();

        return inertia('job-listings/admin-detail', [
            'job' => $job,
            'applicants' => $applicants,
        ]);
    }

    public function downloadCv(string $id)
    {
        $application = Application::findOrFail($id);

        $path = storage_path('app/public/' . $application->cv_path);

        if (!file_exists($path)) {
            abort(404, 'File tidak ditemukan.');
        }

        return response()->download($path);
    }
}
