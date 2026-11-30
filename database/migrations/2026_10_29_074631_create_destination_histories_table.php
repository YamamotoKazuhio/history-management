<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destination_histories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete()->comment('ユーザーID');
            $table->date('target_date')->comment('日付');
            $table->string('destination')->comment('行先');
            $table->string('contact_info')->nullable()->comment('連絡先(TEL)');
            $table->dateTime('return_at')->nullable()->comment('戻り予定日時');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('destination_histories');
    }
};