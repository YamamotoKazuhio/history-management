<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('destination_histories', function (Blueprint $table) {
            $table->string('status')->default('在席')->after('target_date')->comment('状態：在席, 休暇, 不在, 帰宅');
        });
    }

    public function down(): void
    {
        Schema::table('destination_histories', function (Blueprint $table) {
            $table->dropColumn('status');
        });
    }
};
