<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DestinationHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'target_date',
        'status',
        'destination',
        'contact_info',
        'return_at',
    ];

    /**
     * ユーザーとのリレーション（多対1）
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
