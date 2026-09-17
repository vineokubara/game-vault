<?php

use App\Models\Game;

it('renders games alphabetically on the catalog page', function () {
    Game::create(['name' => 'Zelda']);
    Game::create(['name' => 'Astro Bot', 'thumbnail' => '/covers/astro-bot.jpg']);

    $response = $this->get('/catalog');

    $response
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Catalog')
            ->where('games.0.name', 'Astro Bot')
            ->where('games.0.thumbnail', '/covers/astro-bot.jpg')
            ->where('games.1.name', 'Zelda'));
});
