<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\FaskesProfileController;
use App\Http\Controllers\EmployeePositionController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('/faskes-profiles', [FaskesProfileController::class, 'index'])->name('faskes-profiles.index');
    Route::get('/faskes-profiles/{id}/edit', [FaskesProfileController::class, 'edit'])->name('faskes-profiles.edit');
    Route::put('/faskes-profiles/{id}', [FaskesProfileController::class, 'update'])->name('faskes-profiles.update');

    Route::get('/employee-positions', [EmployeePositionController::class, 'index'])->name('employee-positions.index');
    Route::get('/employee-positions/create', [EmployeePositionController::class, 'create'])->name('employee-positions.create');
    Route::post('/employee-positions', [EmployeePositionController::class, 'store'])->name('employee-positions.store');
    Route::get('/employee-positions/{id}/edit', [EmployeePositionController::class, 'edit'])->name('employee-positions.edit');
    Route::put('/employee-positions/{id}', [EmployeePositionController::class, 'update'])->name('employee-positions.update');
    Route::delete('/employee-positions/{id}', [EmployeePositionController::class, 'destroy'])->name('habit-categories.destroy');
});

require __DIR__.'/settings.php';
