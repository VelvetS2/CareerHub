<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\JobListingController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', WelcomeController::class)->name('home');
Route::get('/lowongan/{id}', [JobListingController::class, 'show'])->name('job-listings.show');
Route::post('/lowongan/{id}/apply', [JobListingController::class, 'apply'])->name('job-listings.apply');
Route::post('/lowongan', [JobListingController::class, 'store'])->name('job-listings.store');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');
});

require __DIR__.'/settings.php';
