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

it('filters the catalog using a trimmed search parameter', function () {
    Game::create(['name' => 'Astro Bot']);
    Game::create(['name' => 'Zelda']);

    $response = $this->get('/catalog?search=%20astro%20');

    $response
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('filters.search', 'astro')
            ->where('games.0.name', 'Astro Bot')
            ->missing('games.1'));
});

it('rejects an oversized catalog search parameter', function () {
    $response = $this->get('/catalog?search='.str_repeat('a', 256));

    $response
        ->assertRedirect()
        ->assertSessionHasErrors('search');
});

it('uses a valid pagination parameter', function () {
    Game::create(['name' => 'Astro Bot']);

    for ($gameNumber = 1; $gameNumber <= 18; $gameNumber++) {
        Game::create(['name' => "Game {$gameNumber}"]);
    }

    $response = $this->get('/catalog?page=2');

    $response
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('meta.current_page', 2)
            ->where('meta.total', 19));
});

it('rejects an invalid pagination parameter', function () {
    $response = $this->get('/catalog?page=0');

    $response
        ->assertRedirect()
        ->assertSessionHasErrors('page');
});
