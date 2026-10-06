<?php

use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\GameController as AdminGameController;
use App\Http\Controllers\Admin\PlatformController;
use App\Http\Controllers\CatalogController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\LibraryController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn () => Inertia::render('Welcome'));

Route::middleware('auth')->group(function () {
    // Catalog
    Route::get('/catalog', [CatalogController::class, 'index'])->name('catalog');
    Route::get('/games/{game}', [GameController::class, 'show'])->name('game.show');

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['verified'])->name('dashboard');

    // Library
    Route::middleware('check.user')->group(function () {
        Route::get('/my-games', [LibraryController::class, 'index'])->name('my-games');
        Route::post('/my-games/{game}', [LibraryController::class, 'store'])->name('my-games.store');
        Route::patch('/my-games/{game}', [LibraryController::class, 'update'])->name('my-games.update');
        Route::delete('/my-games/{game}', [LibraryController::class, 'destroy'])->name('my-games.destroy');

        Route::post('/my-games/{game}/rate', [LibraryController::class, 'rate'])->name('my-games.rate');
    });

    // Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar'])->name('profile.avatar');
    Route::delete('/profile/avatar', [ProfileController::class, 'destroyAvatar'])->name('profile.avatar.destroy');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Admin
    Route::middleware(['verified', 'check.admin'])->prefix('admin')->name('admin.')->group(function () {
        Route::resource('games', AdminGameController::class)->except(['show']);
        Route::resource('categories', CategoryController::class)->except(['show']);
        Route::resource('platforms', PlatformController::class)->except(['show']);
    });
});

require __DIR__.'/auth.php';
