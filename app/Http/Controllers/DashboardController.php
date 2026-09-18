<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Game;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display library analytics for a user or aggregate analytics for an admin.
     */
    public function index(Request $request): Response
    {
        $user = $request->user();
        $query = $user->is_admin ? DB::table('user_game') : $user->games()->getQuery()->select('games.*');
        $totalGames = $user->is_admin ? (clone $query)->count() : $user->games()->count();
        $finishedGames = $user->is_admin ? (clone $query)->where('finished', true)->count() : $user->games()->wherePivot('finished', true)->count();
        $gameIds = $user->is_admin ? (clone $query)->distinct()->pluck('game_id') : $user->games()->pluck('games.id');
        $categories = Category::withCount(['games' => fn ($relation) => $relation->whereIn('games.id', $gameIds)])
            ->get(['id', 'name', 'color'])
            ->filter(fn (Category $category): bool => $category->games_count > 0)
            ->sortByDesc('games_count')
            ->values();

        return Inertia::render('Dashboard', [
            'stats' => [
                'total_games' => $totalGames,
                'finished_games' => $finishedGames,
                'categories_count' => $categories->count(),
            ],
            'category_breakdown' => $categories->map(fn (Category $category): array => [
                'name' => $category->name,
                'count' => $category->games_count,
                'color' => $category->color,
            ])->values(),
        ]);
    }
}
