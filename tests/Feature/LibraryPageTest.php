<?php

use App\Models\Game;
use App\Models\User;

test('authenticated library page and completion actions work', function () {
    $user = User::factory()->user()->create();
    $game = Game::create(['name' => 'Half-Life 2']);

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
    $game = Game::create(['name' => 'Portal 2']);

    $this->get(route('my-games'))->assertRedirect(route('login'));
    $this->post(route('my-games.store', $game))->assertRedirect(route('login'));
    $this->patch(route('my-games.update', $game), ['finished' => true])->assertRedirect(route('login'));
    $this->delete(route('my-games.destroy', $game))->assertRedirect(route('login'));
});
