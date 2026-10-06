<?php

use App\Models\Game;
use App\Models\Platform;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

test('platform management is forbidden to non-admin users', function () {
    $user = User::factory()->create();
    $platform = Platform::create(['name' => 'PC']);

    $this->actingAs($user)->get(route('admin.platforms.index'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.platforms.create'))->assertForbidden();
    $this->actingAs($user)->get(route('admin.platforms.edit', $platform))->assertForbidden();
    $this->actingAs($user)->post(route('admin.platforms.store'), ['name' => 'Console'])->assertForbidden();
    $this->actingAs($user)->put(route('admin.platforms.update', $platform), ['name' => 'Console'])->assertForbidden();
    $this->actingAs($user)->delete(route('admin.platforms.destroy', $platform))->assertForbidden();

    expect($platform->fresh()->name)->toBe('PC');
});

test('admins can create update and delete platforms', function () {
    $admin = User::factory()->admin()->create();
    $platform = Platform::create(['name' => 'PC']);
    $game = Game::create(['name' => 'Portal 2']);
    $platform->games()->attach($game);

    $this->actingAs($admin)->get(route('admin.platforms.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Admin/Platforms/Index')
            ->where('platforms.0.games_count', 1));

    $this->actingAs($admin)->get(route('admin.platforms.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Admin/Platforms/Edit')
            ->where('platform', null));

    $this->actingAs($admin)
        ->post(route('admin.platforms.store'), ['name' => 'Nintendo Switch'])
        ->assertRedirect(route('admin.platforms.index'));

    $createdPlatform = Platform::query()->where('name', 'Nintendo Switch')->firstOrFail();
    $this->assertModelExists($createdPlatform);

    $this->actingAs($admin)->get(route('admin.platforms.edit', $createdPlatform))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Admin/Platforms/Edit')
            ->where('platform.name', 'Nintendo Switch'));

    $this->actingAs($admin)
        ->put(route('admin.platforms.update', $createdPlatform), ['name' => 'Nintendo Switch'])
        ->assertRedirect(route('admin.platforms.index'));

    $this->actingAs($admin)
        ->put(route('admin.platforms.update', $createdPlatform), ['name' => 'Nintendo Switch 2'])
        ->assertRedirect(route('admin.platforms.index'));

    expect($createdPlatform->fresh()->name)->toBe('Nintendo Switch 2');

    $this->actingAs($admin)
        ->delete(route('admin.platforms.destroy', $platform))
        ->assertRedirect(route('admin.platforms.index'));

    $this->assertModelMissing($platform);
    expect($game->fresh()->platforms)->toBeEmpty();
});

test('platform names must be unique', function () {
    $admin = User::factory()->admin()->create();
    $platform = Platform::create(['name' => 'PC']);
    $otherPlatform = Platform::create(['name' => 'PlayStation']);

    $this->actingAs($admin)
        ->post(route('admin.platforms.store'), ['name' => 'PC'])
        ->assertSessionHasErrors(['name' => 'The name has already been taken.']);

    $this->actingAs($admin)
        ->put(route('admin.platforms.update', $otherPlatform), ['name' => 'PC'])
        ->assertSessionHasErrors(['name' => 'The name has already been taken.']);

    expect(Platform::query()->count())->toBe(2)
        ->and($platform->fresh()->name)->toBe('PC')
        ->and($otherPlatform->fresh()->name)->toBe('PlayStation');
});

test('games can be assigned platforms from the game form', function () {
    Storage::fake('s3');
    $admin = User::factory()->admin()->create();
    $platform = Platform::create(['name' => 'PC']);

    $this->actingAs($admin)->get(route('admin.games.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Admin/Games/Edit')
            ->where('allPlatforms', [['id' => $platform->id, 'name' => 'PC']]));

    $this->actingAs($admin)
        ->post(route('admin.games.store'), [
            'name' => 'Portal 2',
            'description' => 'Puzzle adventure.',
            'release_date' => '2011-04-18',
            'developer' => 'Valve',
            'platform_ids' => [$platform->id],
            'thumbnail' => UploadedFile::fake()->create('portal2.jpg', 100, 'image/jpeg'),
        ])
        ->assertRedirect(route('admin.games.index'));

    $game = Game::query()->where('name', 'Portal 2')->firstOrFail();
    expect($game->platforms->modelKeys())->toBe([$platform->id]);
});
