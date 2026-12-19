<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\LocaleController;

use App\Http\Controllers\FaskesProfileController;
use App\Http\Controllers\EmployeePositionController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\UserController;

Route::redirect('/', '/login')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::post('/locale', [LocaleController::class, 'update'])
        ->name('locale.update');

    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::get('/faskes-profiles', [FaskesProfileController::class, 'index'])->name('faskes-profiles.index');
    Route::get('/faskes-profiles/{id}/edit', [FaskesProfileController::class, 'edit'])->name('faskes-profiles.edit');
    Route::put('/faskes-profiles/{id}', [FaskesProfileController::class, 'update'])->name('faskes-profiles.update');

    Route::get('/users', [UserController::class, 'index'])->name('users.index');
    // Route::get('/users/create', [UserController::class, 'create'])->name('users.create');
    // Route::post('/users', [UserController::class, 'store'])->name('users.store');
    // Route::get('/users/{id}/edit', [UserController::class, 'edit'])->name('users.edit');
    // Route::put('/users/{id}', [UserController::class, 'update'])->name('users.update');
    // Route::delete('/users/{id}', [UserController::class, 'destroy'])->name('users.destroy');

    Route::get('/employee-positions', [EmployeePositionController::class, 'index'])->name('employee-positions.index');
    Route::get('/employee-positions/create', [EmployeePositionController::class, 'create'])->name('employee-positions.create');
    Route::post('/employee-positions', [EmployeePositionController::class, 'store'])->name('employee-positions.store');
    Route::get('/employee-positions/{id}/edit', [EmployeePositionController::class, 'edit'])->name('employee-positions.edit');
    Route::put('/employee-positions/{id}', [EmployeePositionController::class, 'update'])->name('employee-positions.update');
    Route::delete('/employee-positions/{id}', [EmployeePositionController::class, 'destroy'])->name('employee-positions.destroy');
    
    Route::get('/employees', [EmployeeController::class, 'index'])->name('employees.index');
    Route::get('/employees/create', [EmployeeController::class, 'create'])->name('employees.create');
    Route::post('/employees', [EmployeeController::class, 'store'])->name('employees.store');
    Route::get('/employees/{id}/edit', [EmployeeController::class, 'edit'])->name('employees.edit');
    Route::put('/employees/{id}', [EmployeeController::class, 'update'])->name('employees.update');
    Route::delete('/employees/{id}', [EmployeeController::class, 'destroy'])->name('employees.destroy');

});

require __DIR__.'/settings.php';
