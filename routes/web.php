<?php

use App\Http\Controllers\AdminJobListingController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\JobListingController;
use App\Http\Controllers\WelcomeController;
use Illuminate\Support\Facades\Route;

Route::get('/', WelcomeController::class)->name('home');
Route::get('/lowongan/{id}', [JobListingController::class, 'show'])->name('job-listings.show');
Route::post('/lowongan/{id}/apply', [JobListingController::class, 'apply'])->name('job-listings.apply');
Route::post('/lowongan', [JobListingController::class, 'store'])->name('job-listings.store');
Route::put('/lowongan/{id}', [JobListingController::class, 'update'])->name('job-listings.update');
Route::delete('/lowongan/{id}', [JobListingController::class, 'destroy'])->name('job-listings.destroy');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', DashboardController::class)->name('dashboard');
    Route::get('/admin/lowongan/{id}', [AdminJobListingController::class, 'show'])->name('admin.job-listings.show');
    Route::put('/admin/lowongan/{id}', [AdminJobListingController::class, 'update'])->name('admin.job-listings.update');
    Route::delete('/admin/lowongan/{id}', [AdminJobListingController::class, 'destroy'])->name('admin.job-listings.destroy');
    Route::get('/admin/lowongan/{id}/download/{applicationId}', [AdminJobListingController::class, 'downloadCv'])->name('admin.job-listings.download-cv');
});

require __DIR__.'/settings.php';
