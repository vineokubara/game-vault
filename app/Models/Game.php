<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class Game extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'developer_id',
        'description',
        'release_date',
        'thumbnail',
    ];

    protected $casts = [
        'release_date' => 'date',
    ];

    /**
     * Get the browser URL for the stored thumbnail.
     */
    public function getThumbnailUrlAttribute(): ?string
    {
        if (!$this->thumbnail) {
            return null;
        }

        if (str_starts_with($this->thumbnail, '/') || str_contains($this->thumbnail, '://')) {
            return $this->thumbnail;
        }

        return Storage::disk('s3_public')->temporaryUrl($this->thumbnail, now()->addMinutes(5));
    }

    /**
     * @return BelongsTo<Developer, $this>
     */
    public function developer(): BelongsTo
    {
        return $this->belongsTo(Developer::class);
    }

    /**
     * @return BelongsToMany<Category, $this>
     */
    public function categories(): BelongsToMany
    {
        return $this->belongsToMany(Category::class);
    }

    /**
     * @return HasMany<GameMedia>
     */
    public function media(): HasMany
    {
        return $this->hasMany(GameMedia::class);
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'user_game')
            ->using(UserGame::class)
            ->withPivot(['favorited', 'finished'])
            ->withTimestamps();
    }

    /**
     * @return HasMany<UserRating>
     */
    public function ratings(): HasMany
    {
        return $this->hasMany(UserRating::class, 'game_id')
            ->orderBy('created_at', 'desc');
    }

    /**
     * @return BelongsToMany<Platform, $this>
     */
    public function platforms(): BelongsToMany
    {
        return $this->belongsToMany(Platform::class, 'platform_game');
    }
}
