<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * 親サイト（社内ポータル）のDB接続を使用
     *
     * @var string
     */
    protected $connection = 'portal_mysql';

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'employee_number',
        'department',
        'full_name',
        'furigana',
        'is_admin',
        'role',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_admin' => 'boolean',
        ];
    }

    /**
     * 既存コード互換のため employee_id 参照時に employee_number を返す
     */
    public function getEmployeeIdAttribute(): ?string
    {
        return $this->attributes['employee_number'] ?? null;
    }

    /**
     * 行先履歴とのリレーション（1対多）
     */
    public function destinationHistories(): HasMany
    {
        return $this->hasMany(DestinationHistory::class);
    }

    /**
     * 変更権限を持つロール（roleが指定されているか等）を持っているか判定
     */
    public function hasDepartmentManagementRole(): bool
    {
        // 部署内変更権限を持つロールが設定されているか
        return !empty($this->role) || $this->is_admin == 1;
    }
}