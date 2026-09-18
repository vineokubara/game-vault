<?php

use App\Models\Category;
use App\Models\Developer;
use App\Models\Game;
use App\Models\GameMedia;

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

    $this->get(route('game.show', $game))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('GameShow')
            ->where('game.name', 'Portal 2')
            ->where('game.developer.name', 'Valve')
            ->where('game.categories.0.name', 'Puzzle')
            ->where('game.media.0.url', '/portal.jpg')
            ->where('inLibrary', false)
            ->where('finished', false));
});
