<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // UserSeeder と DestinationMasterSeeder を呼び出し
        $this->call([
            UserSeeder::class,
            DestinationMasterSeeder::class,
        ]);
    }
}
