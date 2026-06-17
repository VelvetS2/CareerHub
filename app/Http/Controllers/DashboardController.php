<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use Illuminate\Http\Request;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $jobs = JobListing::query()
            ->when($request->get('keyword'), fn ($q, $k) => $q->search($k))
            ->when($request->get('type'), fn ($q, $t) => $q->where('type', $t))
            ->when($request->get('mode'), fn ($q, $m) => $q->where('mode', $m))
            ->where('status', 'aktif')
            ->latest()
            ->get();

        return inertia('dashboard', [
            'jobListings' => $jobs,
            'filters' => [
                'keyword' => $request->get('keyword'),
                'type' => $request->get('type'),
                'mode' => $request->get('mode'),
            ],
        ]);
    }
}
