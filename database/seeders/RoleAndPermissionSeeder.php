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
        
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();
        
        Role::create(['name' => 'Superadmin']);
        Role::create(['name' => 'Admin'])
            ->givePermissionTo([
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
                ]);

        $roles = [
            [
                'name' => 'Registration Officer'
            ],
            [
                'name' => 'Doctor'
            ],
            [
                'name' => 'Nurse'
            ],
            [
                'name' => 'Pharmacist'
            ],
            [
                'name' => 'Cashier'
            ],
        ];

        foreach ($roles as $item) {
            Role::create($item);
        }
    }
}
