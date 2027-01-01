<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class RoleAndPermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
        
        Permission::create(['name' => 'faskes-profile.view']);
        Permission::create(['name' => 'faskes-profile.update']);

        Permission::create(['name' => 'permission.view']);
        Permission::create(['name' => 'permission.create']);
        Permission::create(['name' => 'permission.update']);
        Permission::create(['name' => 'permission.delete']);
        
        Permission::create(['name' => 'role.view']);
        Permission::create(['name' => 'role.create']);
        Permission::create(['name' => 'role.update']);
        Permission::create(['name' => 'role.delete']);
        
        Permission::create(['name' => 'user.view']);
        Permission::create(['name' => 'user.create']);
        Permission::create(['name' => 'user.update']);
        Permission::create(['name' => 'user.delete']);
        
        Permission::create(['name' => 'employee-position.view']);
        Permission::create(['name' => 'employee-position.create']);
        Permission::create(['name' => 'employee-position.update']);
        Permission::create(['name' => 'employee-position.delete']);

        Permission::create(['name' => 'employee.view']);
        Permission::create(['name' => 'employee.create']);
        Permission::create(['name' => 'employee.update']);
        Permission::create(['name' => 'employee.delete']);

        Permission::create(['name' => 'patient-category.view']);
        Permission::create(['name' => 'patient-category.create']);
        Permission::create(['name' => 'patient-category.update']);
        Permission::create(['name' => 'patient-category.delete']);

        Permission::create(['name' => 'poly.view']);
        Permission::create(['name' => 'poly.create']);
        Permission::create(['name' => 'poly.update']);
        Permission::create(['name' => 'poly.delete']);

        Permission::create(['name' => 'payer.view']);
        Permission::create(['name' => 'payer.create']);
        Permission::create(['name' => 'payer.update']);
        Permission::create(['name' => 'payer.delete']);

        Permission::create(['name' => 'payment-method.view']);
        Permission::create(['name' => 'payment-method.create']);
        Permission::create(['name' => 'payment-method.update']);
        Permission::create(['name' => 'payment-method.delete']);

        Permission::create(['name' => 'medicine.view']);
        Permission::create(['name' => 'medicine.create']);
        Permission::create(['name' => 'medicine.update']);
        Permission::create(['name' => 'medicine.delete']);

        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
        
        Role::create(['name' => 'Superadmin']);
        Role::create(['name' => 'Admin'])
            ->givePermissionTo([
                    'faskes-profile.view',
                    'faskes-profile.update',
                    'permission.view',
                    'permission.create',
                    'permission.update',
                    'permission.delete',
                    'role.view',
                    'role.create',
                    'role.update',
                    'role.delete',
                    'user.view',
                    'user.create',
                    'user.update',
                    'user.delete',
                    'employee-position.view',
                    'employee-position.create',
                    'employee-position.update',
                    'employee-position.delete',
                    'employee.view',
                    'employee.create',
                    'employee.update',
                    'employee.delete',
                    'patient-category.view',
                    'patient-category.create',
                    'patient-category.update',
                    'patient-category.delete',
                    'poly.view',
                    'poly.create',
                    'poly.update',
                    'poly.delete',
                    'payer.view',
                    'payer.create',
                    'payer.update',
                    'payer.delete',
                    'payment-method.view',
                    'payment-method.create',
                    'payment-method.update',
                    'payment-method.delete',
                    'medicine.view',
                    'medicine.create',
                    'medicine.update',
                    'medicine.delete',
                ]);
        Role::create(['name' => 'Registration Officer'])
            ->givePermissionTo([
                    'patient-category.view',
                    'poly.view',
                    'payer.view',
                    'payment-method.view',
                    'medicine.view',
                ]);
        Role::create(['name' => 'Doctor'])
            ->givePermissionTo([
                    'patient-category.view',
                    'poly.view',
                    'payer.view',
                    'payment-method.view',
                    'medicine.view',
                ]);
        Role::create(['name' => 'Nurse'])
            ->givePermissionTo([
                    'patient-category.view',
                    'poly.view',
                    'payer.view',
                    'payment-method.view',
                    'medicine.view',
                ]);
        Role::create(['name' => 'Pharmacist'])
            ->givePermissionTo([
                    'patient-category.view',
                    'poly.view',
                    'payer.view',
                    'payment-method.view',
                    'medicine.view',
                ]);
        Role::create(['name' => 'Cashier'])
            ->givePermissionTo([
                    'patient-category.view',
                    'poly.view',
                    'payer.view',
                    'payment-method.view',
                    'medicine.view',
                ]);
    }
}
