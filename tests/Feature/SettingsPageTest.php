<?php

use App\Models\User;

test('settings pages render for authenticated users', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('profile.edit'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Profile/Edit'));

    $this->actingAs($user)->get(route('settings.security'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Settings/Security'));

    $this->actingAs($user)->get(route('settings.appearance'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Settings/Appearance'));
});
