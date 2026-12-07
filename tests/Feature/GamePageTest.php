<?php

use App\Models\Category;
use App\Models\Developer;
use App\Models\Game;
use App\Models\GameMedia;
use App\Models\User;

test('game detail page includes related catalog data', function () {
    $developer = Developer::create(['name' => 'Valve']);
    $category = Category::create(['name' => 'Puzzle', 'color' => '#FF6600']);
    $game = Game::create([
        'name' => 'Portal 2',
        'developer_id' => $developer->id,
        'description' => 'A cooperative puzzle platformer.',
        'release_date' => '2011-04-18',
    ]);
    $game->categories()->attach($category);
    GameMedia::create(['game_id' => $game->id, 'url' => '/portal.jpg', 'type' => 'image']);

    $this->actingAs(User::factory()->create())
        ->get(route('game.show', $game))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('GameShow')
            ->where('game.name', 'Portal 2')
            ->where('game.developer.name', 'Valve')
            ->where('game.categories.0.name', 'Puzzle')
            ->where('game.media.0.url', '/portal.jpg')
            ->where('game.ratings', null)
            ->where('inLibrary', false)
            ->where('finished', false));
});

test('game detail page includes the current library user rating', function () {
    $user = User::factory()->create();
    $game = Game::factory()->create();
    $user->games()->attach($game);
    $user->ratings()->create([
        'game_id' => $game->id,
        'overall' => 4,
        'gameplay' => 5,
        'visuals' => 4,
        'audio' => 3,
        'narrative' => 2,
    ]);

    $this->actingAs($user)
        ->get(route('game.show', $game))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('game.ratings.overall', 4)
            ->where('game.ratings.gameplay', 5)
            ->where('game.ratings.visuals', 4)
            ->where('game.ratings.audio', 3)
            ->where('game.ratings.narrative', 2)
            ->where('inLibrary', true));
});
