<?php

use App\Models\User;

test('dashboard page renders library statistics for authenticated users', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Dashboard')
            ->where('stats.total_games', 0)
            ->where('stats.finished_games', 0));
});
