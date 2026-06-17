<?php

namespace App\Http\Controllers;

use App\Models\JobListing;
use Illuminate\Http\Request;
use Inertia\Response;
use Inertia\Inertia;

class WelcomeController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $jobs = JobListing::query()
            ->when($request->get('keyword'), fn ($q, $keyword) => $q->search($keyword))
            ->when($request->get('type'), fn ($q, $type) => $q->where('type', $type))
            ->when($request->get('mode'), fn ($q, $mode) => $q->where('mode', $mode))
            ->where('status', 'aktif')
            ->latest()
            ->get();

        return Inertia::render('welcome', [
            'jobListings' => $jobs,
            'filters' => [
                'keyword' => $request->get('keyword'),
                'type' => $request->get('type'),
                'mode' => $request->get('mode'),
            ],
        ]);
    }
}
