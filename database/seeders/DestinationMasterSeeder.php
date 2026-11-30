<?php

namespace Database\Seeders;

use App\Models\DestinationMaster;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;

class DestinationMasterSeeder extends Seeder
{
    public function run(): void
    {
        // 外部キー制約などを一時無効化して安全にデータをクリア
        Schema::disableForeignKeyConstraints();
        DestinationMaster::truncate();
        Schema::enableForeignKeyConstraints();

        // 指定された初期データの投入
        $masters = [
            ['name' => '応接室１', 'area' => '本館１F'],
            ['name' => '応接室２', 'area' => '本館１F'],
            ['name' => '社長室', 'area' => '本館２F'],
            ['name' => '総務部', 'area' => '本館２F'],
            ['name' => 'システム部', 'area' => '開発棟１F'],
            ['name' => '営業部', 'area' => '本館１F'],
            ['name' => '製造部', 'area' => '製造棟'],
        ];

        foreach ($masters as $master) {
            DestinationMaster::create($master);
        }
    }
}