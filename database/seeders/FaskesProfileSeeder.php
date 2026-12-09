<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FaskesProfileSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $profiles = [
            [
                'nama_faskes' => 'Klinik Adijaya Makmur Sentosa',
                'kode_faskes_bpjs' => fake()->numerify('ID-######'),
                'kode_faskes_kemenkes' => fake()->numerify('ID-#######'),
                'ihs_organization_id' => fake()->numerify('ID-########'),
                'alamat' => 'JL SUDIRMAN No. 01',
                'kota' => 'Jember',
                'provinsi' => 'Jawa Timur',
                'no_telp' => '081778653391',
                'email' => 'clinic.adijayams@gmail.com',
                'logo' => 'default.png', 
            ]
        ];

        foreach ($profiles as $item) {
            \App\Models\FaskesProfile::create($item);
        }
    }
}
