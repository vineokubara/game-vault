<?php

namespace App\Http\Controllers;

use App\Models\Game;
use App\Services\RateService;
use App\Http\Requests\RateRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LibraryController extends Controller
{
    /**
     * Display the user's library.
     */
    public function index(Request $request): Response
    {
        $games = $request->user()->games()->with('developer')->orderBy('name')->get()->map(fn (Game $game): array => [
            'id' => $game->id,
            'name' => $game->name,
            'thumbnail' => $game->thumbnail_url,
            'release_date' => $game->release_date?->format('Y-m-d'),
            'developer' => $game->developer?->only(['id', 'name']),
            'finished' => (bool) $game->pivot->finished,
        ]);

        return Inertia::render('MyGames', ['games' => $games]);
    }

    /**
     * Add a game to the user's library.
     */
    public function store(Request $request, Game $game): RedirectResponse
    {
        $request->user()->games()->syncWithoutDetaching([$game->id]);

        return back();
    }

    /**
     * Update a game's finished state in the user's library.
     */
    public function update(Request $request, Game $game): RedirectResponse
    {
        $validated = $request->validate(['finished' => ['required', 'boolean']]);
        $request->user()->games()->updateExistingPivot($game->id, $validated);

        return back();
    }

    /**
     * Remove a game from the user's library.
     */
    public function destroy(Request $request, Game $game): RedirectResponse
    {
        $request->user()->games()->detach($game->id);

        return back();
    }

    /**
     * Rate a game.
     */
    public function rate(RateRequest $request, Game $game): RedirectResponse
    {
        $user = $request->user();

        if (!$user->games()->where('game_id', $game->id)->exists()) {
            abort(403);
        }

        app(RateService::class)->rate($user, $game, $request->validated());

        return back();
    }
}
