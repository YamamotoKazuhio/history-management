<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destination_masters', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique()->comment('行先候補名');
            $table->timestamps();
        });

        // 初期データの挿入例
        DB::table('destination_masters')->insert([
            ['name' => '客先訪問', 'created_at' => now(), 'updated_at' => now()],
            ['name' => '出張', 'created_at' => now(), 'updated_at' => now()],
            ['name' => '外出・打合せ', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'テレワーク', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('destination_masters');
    }
};
