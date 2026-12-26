<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\LocaleController;
use App\Http\Controllers\DashboardController;

use App\Http\Controllers\FaskesProfileController;
use App\Http\Controllers\EmployeePositionController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PaymentMethodController;
use App\Http\Controllers\PayerController;
use App\Http\Controllers\MedicineController;
use App\Http\Controllers\PolyController;
use App\Http\Controllers\PatientCategoryController;

Route::redirect('/', '/login')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::post('/locale', [LocaleController::class, 'update'])
        ->name('locale.update');

    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/faskes-profiles', [FaskesProfileController::class, 'index'])->name('faskes-profiles.index');
    Route::get('/faskes-profiles/{id}/edit', [FaskesProfileController::class, 'edit'])->name('faskes-profiles.edit');
    Route::put('/faskes-profiles/{id}', [FaskesProfileController::class, 'update'])->name('faskes-profiles.update');

    Route::get('/permissions', [PermissionController::class, 'index'])->name('permissions.index');
    Route::get('/permissions/create', [PermissionController::class, 'create'])->name('permissions.create');
    Route::post('/permissions', [PermissionController::class, 'store'])->name('permissions.store');
    Route::get('/permissions/{id}/edit', [PermissionController::class, 'edit'])->name('permissions.edit');
    Route::put('/permissions/{id}', [PermissionController::class, 'update'])->name('permissions.update');
    Route::delete('/permissions/{id}', [PermissionController::class, 'destroy'])->name('permissions.destroy');

    Route::get('/roles', [RoleController::class, 'index'])->name('roles.index');
    Route::get('/roles/create', [RoleController::class, 'create'])->name('roles.create');
    Route::post('/roles', [RoleController::class, 'store'])->name('roles.store');
    Route::get('/roles/{id}/edit', [RoleController::class, 'edit'])->name('roles.edit');
    Route::put('/roles/{id}', [RoleController::class, 'update'])->name('roles.update');
    Route::delete('/roles/{id}', [RoleController::class, 'destroy'])->name('roles.destroy');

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

    Route::get('/patient-categories', [PatientCategoryController::class, 'index'])->name('patient-categories.index');
    Route::get('/patient-categories/create', [PatientCategoryController::class, 'create'])->name('patient-categories.create');
    Route::post('/patient-categories', [PatientCategoryController::class, 'store'])->name('patient-categories.store');
    Route::get('/patient-categories/{id}/edit', [PatientCategoryController::class, 'edit'])->name('patient-categories.edit');
    Route::put('/patient-categories/{id}', [PatientCategoryController::class, 'update'])->name('patient-categories.update');
    Route::delete('/patient-categories/{id}', [PatientCategoryController::class, 'destroy'])->name('patient-categories.destroy');

    Route::get('/polies', [PolyController::class, 'index'])->name('polies.index');
    Route::get('/polies/create', [PolyController::class, 'create'])->name('polies.create');
    Route::post('/polies', [PolyController::class, 'store'])->name('polies.store');
    Route::get('/polies/{id}/edit', [PolyController::class, 'edit'])->name('polies.edit');
    Route::put('/polies/{id}', [PolyController::class, 'update'])->name('polies.update');
    Route::delete('/polies/{id}', [PolyController::class, 'destroy'])->name('polies.destroy');

    Route::get('/payers', [PayerController::class, 'index'])->name('payers.index');
    Route::get('/payers/create', [PayerController::class, 'create'])->name('payers.create');
    Route::post('/payers', [PayerController::class, 'store'])->name('payers.store');
    Route::get('/payers/{id}/edit', [PayerController::class, 'edit'])->name('payers.edit');
    Route::put('/payers/{id}', [PayerController::class, 'update'])->name('payers.update');
    Route::delete('/payers/{id}', [PayerController::class, 'destroy'])->name('payers.destroy');

    Route::get('/payment-methods', [PaymentMethodController::class, 'index'])->name('payment-methods.index');
    Route::get('/payment-methods/create', [PaymentMethodController::class, 'create'])->name('payment-methods.create');
    Route::post('/payment-methods', [PaymentMethodController::class, 'store'])->name('payment-methods.store');
    Route::get('/payment-methods/{id}/edit', [PaymentMethodController::class, 'edit'])->name('payment-methods.edit');
    Route::put('/payment-methods/{id}', [PaymentMethodController::class, 'update'])->name('payment-methods.update');
    Route::delete('/payment-methods/{id}', [PaymentMethodController::class, 'destroy'])->name('payment-methods.destroy');

    Route::get('/medicines', [MedicineController::class, 'index'])->name('medicines.index');
    Route::get('/medicines/create', [MedicineController::class, 'create'])->name('medicines.create');
    Route::post('/medicines', [MedicineController::class, 'store'])->name('medicines.store');
    Route::get('/medicines/{id}/edit', [MedicineController::class, 'edit'])->name('medicines.edit');
    Route::put('/medicines/{id}', [MedicineController::class, 'update'])->name('medicines.update');
    Route::delete('/medicines/{id}', [MedicineController::class, 'destroy'])->name('medicines.destroy');

});

require __DIR__.'/settings.php';
