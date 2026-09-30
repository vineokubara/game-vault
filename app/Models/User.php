<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Storage;

#[Fillable(['name', 'username', 'email', 'password', 'avatar', 'is_admin'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    /**
     * @var array<int, string>
     */
    protected $appends = ['avatar_url'];

    /**
     * Get the browser URL for the stored avatar.
     */
    public function getAvatarUrlAttribute(): ?string
    {
        return $this->avatar ? Storage::disk('s3_public')->temporaryUrl($this->avatar, now()->addMinutes(5)) : null;
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'is_admin' => 'boolean',
            'password' => 'hashed',
        ];
    }

    /**
     * @return HasManyThrough<Game, UserGame>
     */
    public function games(): HasManyThrough
    {
        return $this->hasManyThrough(
            Game::class, 
            UserGame::class, 
            'user_id', 
            'id', 
            'id', 
            'game_id'
        );
    }

    /**
     * @return HasMany<UserRating>
     */
    public function ratings(): HasMany
    {
        return $this->hasMany(UserRating::class, 'user_id')
            ->orderBy('created_at', 'desc');
    }
}
