<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // 1. システム管理者
        User::create([
            'name' => 'admin_user',
            'email' => 'admin@example.com',
            'password' => Hash::make('Passw0rd!'),
            'employee_id' => 'EMP001',
            'department' => 'システム管理部',
            'full_name' => '管理者 一郎',
            'furigana' => 'カンリシャ イチロウ',
            'is_admin' => 1,
            'role' => null,
        ]);

        // 2. 開発部：変更権限を持つロールのユーザー
        User::create([
            'name' => 'test_user',
            'email' => 'test@example.com',
            'password' => Hash::make('Passw0rd!'),
            'employee_id' => 'EMP002',
            'department' => '開発部',
            'full_name' => '開発 部長',
            'furigana' => 'カイハツ ブチョウ',
            'is_admin' => 0,
            'role' => 'department_manager', // 部署内変更権限を持つロール例
        ]);

        // 3. 開発部：一般ユーザーA
        User::create([
            'name' => 'dev_taro',
            'email' => 'taro@example.com',
            'password' => Hash::make('Passw0rd!'),
            'employee_id' => 'EMP003',
            'department' => '開発部',
            'full_name' => '開発 太郎',
            'furigana' => 'カイハツ タロウ',
            'is_admin' => 0,
            'role' => null,
        ]);

        // 4. 開発部：一般ユーザーB
        User::create([
            'name' => 'dev_hanako',
            'email' => 'hanako@example.com',
            'password' => Hash::make('Passw0rd!'),
            'employee_id' => 'EMP004',
            'department' => '開発部',
            'full_name' => '開発 花子',
            'furigana' => 'カイハツ ハナコ',
            'is_admin' => 0,
            'role' => null,
        ]);

        // 5. 別部署：総務部の一般ユーザー（部署違いのテスト用）
        User::create([
            'name' => 'gen_jiro',
            'email' => 'jiro@example.com',
            'password' => Hash::make('Passw0rd!'),
            'employee_id' => 'EMP005',
            'department' => '総務部',
            'full_name' => '総務 次郎',
            'furigana' => 'ソウム ジロウ',
            'is_admin' => 0,
            'role' => null,
        ]);
    }
}