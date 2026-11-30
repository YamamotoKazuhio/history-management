<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('employee_id')->unique()->after('id')->comment('社員番号');
            $table->string('department')->after('email')->comment('部署');
            $table->string('full_name')->after('department')->comment('氏名（フルネーム）');
            $table->string('furigana')->after('full_name')->comment('フリガナ');
            $table->boolean('is_admin')->default(false)->after('furigana')->comment('管理者権限の有無');
            $table->string('role')->nullable()->after('is_admin')->comment('ロール指定（変更権限等）');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn([
                'employee_id',
                'department',
                'full_name',
                'furigana',
                'is_admin',
                'role',
            ]);
        });
    }
};