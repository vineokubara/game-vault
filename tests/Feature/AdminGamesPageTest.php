<?php

use App\Models\Category;
use App\Models\Game;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('admin pages reject non-admin users', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->get(route('admin.games.index'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.games.create'))->assertForbidden();
});

test('admin can manage games and their catalog relationships', function () {
    Storage::fake('s3');
    $admin = User::factory()->create(['is_admin' => true]);
    $category = Category::create(['name' => 'Action']);

    $this->actingAs($admin)->get(route('admin.games.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Admin/Games/Index'));

    $this->actingAs($admin)->get(route('admin.games.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('Admin/Games/Edit')->where('game', null));

    $this->actingAs($admin)
        ->post(route('admin.games.store'), [
            'name' => 'Portal 2',
            'description' => 'Puzzle adventure.',
            'release_date' => '2011-04-18',
            'developer' => 'Valve',
            'categories' => [$category->name],
            'thumbnail' => UploadedFile::fake()->create('portal2.jpg', 100, 'image/jpeg'),
        ])
        ->assertRedirect(route('admin.games.index'));

    $game = Game::query()->where('name', 'Portal 2')->firstOrFail();
    expect($game->developer->name)->toBe('Valve')
        ->and($game->categories->pluck('name')->all())->toContain('Action');

    $this->actingAs($admin)
        ->patch(route('admin.games.update', $game), [
            'name' => 'Portal 2 Remastered',
            'description' => 'Updated description.',
            'release_date' => '2011-04-18',
            'developer' => 'Valve',
            'categories' => [],
        ])
        ->assertRedirect(route('admin.games.index'));

    expect($game->refresh()->name)->toBe('Portal 2 Remastered')
        ->and($game->categories)->toBeEmpty();

    $this->actingAs($admin)
        ->delete(route('admin.games.destroy', $game))
        ->assertRedirect(route('admin.games.index'));

    $this->assertModelMissing($game);
});
