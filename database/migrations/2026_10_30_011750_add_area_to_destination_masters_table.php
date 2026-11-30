<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('destination_masters', function (Blueprint $table) {
            $table->string('area')->nullable()->after('name')->comment('エリア（建屋名・階数）');
        });
    }

    public function down(): void
    {
        Schema::table('destination_masters', function (Blueprint $table) {
            $table->dropColumn('area');
        });
    }
};