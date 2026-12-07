<?php

use App\Models\Game;
use App\Models\User;

test('authenticated library page and completion actions work', function () {
    $user = User::factory()->create();
    $game = Game::factory()->create();

    $this->actingAs($user)
        ->get(route('my-games'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('MyGames')->where('games', []));

    $this->actingAs($user)
        ->post(route('my-games.store', $game))
        ->assertRedirect();

    $this->assertDatabaseHas('user_game', [
        'user_id' => $user->id,
        'game_id' => $game->id,
        'finished' => false,
    ]);

    $this->actingAs($user)
        ->patch(route('my-games.update', $game), ['finished' => true])
        ->assertRedirect();

    $this->assertDatabaseHas('user_game', [
        'user_id' => $user->id,
        'game_id' => $game->id,
        'finished' => true,
    ]);

    $this->actingAs($user)
        ->delete(route('my-games.destroy', $game))
        ->assertRedirect();

    $this->assertDatabaseMissing('user_game', [
        'user_id' => $user->id,
        'game_id' => $game->id,
    ]);
});

test('admin user cannot access the library page', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs($admin)
        ->get(route('my-games'))
        ->assertForbidden();
});

test('library routes require authentication', function () {
    $game = Game::factory()->create();

    $this->get(route('my-games'))->assertRedirect(route('login'));
    $this->post(route('my-games.store', $game))->assertRedirect(route('login'));
    $this->patch(route('my-games.update', $game), ['finished' => true])->assertRedirect(route('login'));
    $this->delete(route('my-games.destroy', $game))->assertRedirect(route('login'));
    $this->post(route('my-games.rate', $game), ['gameplay' => 5, 'visuals' => 5, 'audio' => 5, 'narrative' => 5, 'overall' => 5])->assertRedirect(route('login'));
});

test('admin user cannot rate a game', function () {
    $admin = User::factory()->admin()->create();
    $game = Game::factory()->create();

    $this->actingAs($admin)
        ->post(route('my-games.rate', $game), ['gameplay' => 5, 'visuals' => 5, 'audio' => 5, 'narrative' => 5, 'overall' => 5])
        ->assertForbidden();
});

test('user can rate a game', function () {
    $user = User::factory()->create();
    $game = Game::factory()->create();

    $this->actingAs($user)
        ->post(route('my-games.store', $game))
        ->assertRedirect();

    $this->actingAs($user)
        ->post(route('my-games.rate', $game), ['gameplay' => 5, 'visuals' => 5, 'audio' => 5, 'narrative' => 5, 'overall' => 5])
        ->assertRedirect();

    $this->assertDatabaseHas('user_ratings', [
        'user_id' => $user->id,
        'game_id' => $game->id,
        'gameplay' => 5,
        'visuals' => 5,
        'audio' => 5,
        'narrative' => 5,
        'overall' => 5,
    ]);
});

test('user cannot rate a game they have not added to their library', function () {
    $user = User::factory()->create();
    $game = Game::factory()->create();

    $this->actingAs($user)
        ->post(route('my-games.rate', $game), ['gameplay' => 5, 'visuals' => 5, 'audio' => 5, 'narrative' => 5, 'overall' => 5])
        ->assertForbidden();
});

test('library shows the current user ratings for each game', function () {
    $user = User::factory()->create();
    $ratedGame = Game::factory()->create(['name' => 'Rated Game']);
    $unratedGame = Game::factory()->create(['name' => 'Unrated Game']);

    foreach ([$ratedGame, $unratedGame] as $game) {
        $this->actingAs($user)
            ->post(route('my-games.store', $game))
            ->assertRedirect();
    }

    $this->actingAs($user)
        ->post(route('my-games.rate', $ratedGame), [
            'overall' => 4,
            'gameplay' => 5,
            'visuals' => 4,
            'audio' => 3,
            'narrative' => 2,
        ])
        ->assertRedirect();

    $this->actingAs($user)
        ->get(route('my-games'))
        ->assertInertia(fn ($page) => $page
            ->where('games.0.name', 'Rated Game')
            ->where('games.0.ratings.overall', 4)
            ->where('games.0.ratings.gameplay', 5)
            ->where('games.0.ratings.visuals', 4)
            ->where('games.0.ratings.audio', 3)
            ->where('games.0.ratings.narrative', 2)
            ->where('games.1.name', 'Unrated Game')
            ->where('games.1.ratings', null));
});

test('user cannot rate a game with invalid data', function () {
    $user = User::factory()->create();
    $game = Game::factory()->create();

    $this->actingAs($user)
        ->post(route('my-games.store', $game))
        ->assertRedirect();

    $this->actingAs($user)
        ->post(route('my-games.rate', $game), ['gameplay' => 6, 'visuals' => 5, 'audio' => 5, 'narrative' => 5, 'overall' => 5])
        ->assertSessionHasErrors('gameplay');

    $this->actingAs($user)
        ->post(route('my-games.rate', $game), ['gameplay' => 5, 'visuals' => 'abc', 'audio' => 5, 'narrative' => 5, 'overall' => 5])
        ->assertSessionHasErrors('visuals');

    $this->actingAs($user)
        ->post(route('my-games.rate', $game), ['gameplay' => 5, 'visuals' => 5, 'audio' => '', 'narrative' => 5, 'overall' => 5])
        ->assertSessionHasErrors('audio');
});
