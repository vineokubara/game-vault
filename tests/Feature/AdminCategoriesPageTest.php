<?php

use App\Models\Category;
use App\Models\Game;
use App\Models\User;

test('category pages reject non-admin users', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('admin.categories.index'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.categories.create'))->assertForbidden();
});

test('admin can manage categories', function () {
    $admin = User::factory()->create(['is_admin' => true]);

    $this->actingAs($admin)->get(route('admin.categories.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Admin/Categories/Index'));

    $this->actingAs($admin)
        ->post(route('admin.categories.store'), [
            'name' => 'Action',
            'color' => '#ef4444',
        ])
        ->assertRedirect(route('admin.categories.index'));

    $category = Category::query()->where('name', 'Action')->firstOrFail();

    $this->actingAs($admin)
        ->put(route('admin.categories.update', $category), [
            'name' => 'Adventure',
            'color' => '#22c55e',
        ])
        ->assertRedirect(route('admin.categories.index'));

    expect($category->refresh()->name)->toBe('Adventure')
        ->and($category->color)->toBe('#22c55e');

    $this->actingAs($admin)
        ->delete(route('admin.categories.destroy', $category))
        ->assertRedirect(route('admin.categories.index'));

    $this->assertModelMissing($category);
});

test('admin game updates can assign and remove existing categories', function () {
    $admin = User::factory()->create(['is_admin' => true]);
    $game = Game::create([
        'name' => 'Portal 2',
        'description' => 'Puzzle adventure.',
        'release_date' => '2011-04-18',
    ]);
    $category = Category::create(['name' => 'Puzzle', 'color' => '#3b82f6']);

    $this->actingAs($admin)
        ->patch(route('admin.games.update', $game), [
            'name' => 'Portal 2',
            'description' => 'Puzzle adventure.',
            'release_date' => '2011-04-18',
            'developer' => 'Valve',
            'category_ids' => [$category->id],
        ])
        ->assertRedirect();

    expect($game->refresh()->categories->pluck('id')->all())->toBe([$category->id]);

    $this->actingAs($admin)
        ->patch(route('admin.games.update', $game), [
            'name' => 'Portal 2',
            'description' => 'Puzzle adventure.',
            'release_date' => '2011-04-18',
            'developer' => 'Valve',
            'category_ids' => [],
        ])
        ->assertRedirect();

    expect($game->refresh()->categories)->toBeEmpty();
});
