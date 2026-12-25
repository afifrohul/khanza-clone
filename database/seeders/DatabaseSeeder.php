<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        // User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);

        $this->call([
            FaskesProfileSeeder::class,
            MedicineSeeder::class,
            PatientCategorySeeder::class,
            PayerSeeder::class,
            PaymentMethodSeeder::class,
            PolySeeder::class,
            EmployeePositionSeeder::class,
            RoleAndPermissionSeeder::class,
            UserSeeder::class,
            EmployeeSeeder::class,
            EmployeeMedicalPersonnelSeeder::class,
        ]);
    }
}
