<?php

use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\GameController as AdminGameController;
use App\Http\Controllers\CatalogController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GameController;
use App\Http\Controllers\LibraryController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/catalog', [CatalogController::class, 'index'])->name('catalog');
Route::get('/games/{game}', [GameController::class, 'show'])->name('game.show');

Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/my-games', [LibraryController::class, 'index'])->name('my-games');
    Route::post('/my-games/{game}', [LibraryController::class, 'store'])->name('my-games.store');
    Route::patch('/my-games/{game}', [LibraryController::class, 'update'])->name('my-games.update');
    Route::delete('/my-games/{game}', [LibraryController::class, 'destroy'])->name('my-games.destroy');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar'])->name('profile.avatar');
    Route::delete('/profile/avatar', [ProfileController::class, 'destroyAvatar'])->name('profile.avatar.destroy');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/settings/profile', [ProfileController::class, 'edit'])->name('settings.profile');
    Route::get('/settings/security', fn () => Inertia::render('Settings/Security'))->name('settings.security');
    Route::get('/settings/appearance', fn () => Inertia::render('Settings/Appearance'))->name('settings.appearance');
});

Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    Route::resource('games', AdminGameController::class)->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);
    Route::resource('categories', AdminCategoryController::class)->except(['show']);
});

require __DIR__.'/auth.php';
