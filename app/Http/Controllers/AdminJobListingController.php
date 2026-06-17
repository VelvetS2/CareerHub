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

    public function downloadCv(string $id, string $applicationId)
    {
        $application = Application::where('id', $applicationId)
            ->where('job_listing_id', $id)
            ->firstOrFail();

        $path = storage_path('app/public/' . $application->cv_path);

        if (!file_exists($path)) {
            abort(404, 'File tidak ditemukan.');
        }

        $filename = basename($application->cv_path);

        return response()->download($path, $filename);
    }

    public function update(Request $request, string $id)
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

        return redirect("/admin/lowongan/{$id}")->with('success', 'Lowongan berhasil diperbarui.');
    }

    public function destroy(string $id)
    {
        $job = JobListing::findOrFail($id);
        $job->delete();

        return redirect('/dashboard')->with('success', 'Lowongan berhasil dihapus.');
    }
}
