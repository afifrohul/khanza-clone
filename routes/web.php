<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\FaskesProfileController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('/faskes-profiles', [FaskesProfileController::class, 'index'])->name('faskes-profiles.index');
    Route::get('/faskes-profiles/{id}/edit', [FaskesProfileController::class, 'edit'])->name('faskes-profiles.edit');
    Route::put('/faskes-profiles/{id}', [FaskesProfileController::class, 'update'])->name('faskes-profiles.update');
});

require __DIR__.'/settings.php';
