<?php

namespace App\Services;

use App\Models\Game;
use App\Models\User;

class RateService
{
    public function rate(User $user, Game $game, array $ratings): void
    {
        $user->ratings()->updateOrCreate(
            ['game_id' => $game->id],
            $ratings
        );
    }
}
