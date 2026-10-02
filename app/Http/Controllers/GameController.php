<?php

namespace App\Http\Controllers;

use App\Models\Game;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GameController extends Controller
{
    /**
     * Display a game's full catalog details.
     */
    public function show(Request $request, Game $game): Response
    {
        $game->load(['developer', 'categories', 'media']);
        $libraryGame = $request->user()?->games()->whereKey($game->id)->first();
        $rating = $libraryGame
            ? $request->user()?->ratings()->where('game_id', $game->id)->first()
            : null;

        return Inertia::render('GameShow', [
            'game' => [
                'id' => $game->id,
                'name' => $game->name,
                'thumbnail' => $game->thumbnail_url,
                'description' => $game->description,
                'release_date' => $game->release_date?->format('Y-m-d'),
                'developer' => $game->developer?->only(['id', 'name']),
                'categories' => $game->categories->map->only(['id', 'name', 'color'])->values(),
                'media' => $game->media->map->only(['id', 'url', 'type'])->values(),
                'ratings' => $rating?->only(['overall', 'gameplay', 'visuals', 'audio', 'narrative']),
            ],
            'inLibrary' => $libraryGame !== null,
            'finished' => (bool) $libraryGame?->pivot?->finished,
        ]);
    }
}
