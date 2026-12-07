<?php

use App\Models\Category;
use App\Models\Game;
use App\Models\User;

beforeEach(function () {
    $this->actingAs(User::factory()->create());
});

it('renders games alphabetically on the catalog page', function () {
    Game::create(['name' => 'Zelda']);
    Game::create(['name' => 'Astro Bot', 'thumbnail' => '/covers/astro-bot.jpg']);
    $this->assertDatabaseCount('games', 2);

    $response = $this->get('/catalog');

    $response
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Catalog')
            ->where('meta.total', 2)
            ->where('filters.search', '')
            ->where('filters.categories', [])
            ->where('filters.platform', '')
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

it('includes only games matching all selected categories', function () {
    $action = Category::create(['name' => 'Action']);
    $rolePlaying = Category::create(['name' => 'Role Playing']);
    $adventure = Category::create(['name' => 'Adventure']);

    $actionGame = Game::create(['name' => 'Action Match']);
    $bothCategoriesGame = Game::create(['name' => 'Both Match']);
    $rolePlayingGame = Game::create(['name' => 'Role Playing Match']);
    Game::create(['name' => 'No Match']);

    $actionGame->categories()->attach($action);
    $bothCategoriesGame->categories()->attach([$action->id, $rolePlaying->id, $adventure->id]);
    $rolePlayingGame->categories()->attach($rolePlaying);

    $response = $this->get('/catalog?'.http_build_query([
        'categories' => [$action->id, $rolePlaying->id],
    ]));

    $response->assertInertia(fn ($page) => $page
        ->where('meta.total', 1)
        ->where('games.0.name', 'Both Match')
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
