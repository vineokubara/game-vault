<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\Pivot;

class UserGame extends Pivot
{
    protected $table = 'user_game';

    public $timestamps = true;

    protected $fillable = [
        'game_id',
        'user_id',
        'favorited',
        'finished',
    ];

    protected $casts = [
        'favorited' => 'boolean',
        'finished' => 'boolean',
    ];

    /**
     * @return BelongsTo<Game, $this>
     */
    public function game(): BelongsTo
    {
        return $this->belongsTo(Game::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
