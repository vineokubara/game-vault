<?php

use App\Models\Category;
use App\Models\Developer;
use App\Models\Game;
use App\Models\GameMedia;
use App\Models\User;

it('links games to related developer, category, and media records', function () {
    $developer = Developer::create(['name' => 'Valve']);

    $game = Game::create([
        'name' => 'Portal 2',
        'developer_id' => $developer->id,
        'description' => 'A cooperative puzzle platformer.',
    ]);

    $category = Category::create(['name' => 'Puzzle', 'color' => '#FF6600']);
    $media = GameMedia::create([
        'game_id' => $game->id,
        'url' => 'https://example.com/portal-2.jpg',
        'type' => 'image',
        'sort_order' => 1,
    ]);

    $game->categories()->attach($category);

    expect($game->fresh()->developer->is($developer))->toBeTrue()
        ->and($game->fresh()->categories)->toHaveCount(1)
        ->and($game->fresh()->media)->toHaveCount(1)
        ->and($game->fresh()->media->first()->id)->toBe($media->id)
        ->and($developer->games()->first()->id)->toBe($game->id)
        ->and($category->games()->first()->id)->toBe($game->id);
});

it('tracks user game state with favorited and finished flags', function () {
    $user = User::factory()->create();
    $game = Game::create(['name' => 'Half-Life 2']);

    $user->games()->attach($game, [
        'favorited' => true,
        'finished' => true,
    ]);

    $pivot = $user->fresh()->games()->first()->pivot;

    expect($pivot->favorited)->toBeTrue()
        ->and($pivot->finished)->toBeTrue();
});
