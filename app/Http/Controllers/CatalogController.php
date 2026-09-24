<?php

namespace App\Http\Controllers;

use App\Http\Requests\CatalogFiltersRequest;
use App\Models\Game;
use App\Models\Category;
use App\Models\Platform;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    /**
     * Display the filtered, paginated catalog.
     */
    public function index(CatalogFiltersRequest $request): Response
    {
        $search = (string) ($request->validated('search') ?? '');
        $libraryGames = $request->user()?->games()->get()->keyBy('id') ?? collect();
        $paginator = Game::query()
            ->with(['developer', 'categories', 'platforms'])
            ->when(strlen($search) >= 3, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->when($request->filled('categories'), function ($query) use ($request) {
                $categories = (array) $request->input('categories');
                $query->whereHas('categories', fn ($q) => $q->whereIn('categories.id', $categories), count($categories)); // Exclude games that do not have all selected categories
            })
            ->when($request->filled('platform'), fn ($query) => 
                $query->whereHas('platforms', fn ($q) => $q->where('platforms.id', $request->input('platform')))
            )
            ->orderBy('name')
            ->paginate(18);

        return Inertia::render('Catalog', [
            'games' => collect($paginator->items())->map(fn (Game $game): array => [
                'id' => $game->id,
                'name' => $game->name,
                'thumbnail' => $game->thumbnail_url,
                'release_date' => $game->release_date?->format('Y-m-d'),
                'developer' => $game->developer?->only(['id', 'name']),
                'in_library' => $libraryGames->has($game->id),
                'finished' => (bool) $libraryGames->get($game->id)?->pivot?->finished,
            ])->values(),
            'allCategories' => Category::query()->orderBy('name')->get()->map(fn ($category) => [
                'id' => $category->id,
                'name' => $category->name,
                'color' => $category->color,
            ])->values(),
            'allPlatforms' => Platform::query()->orderBy('name')->get()->map(fn ($platform) => [
                'id' => $platform->id,
                'name' => $platform->name,
            ])->values(),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'total' => $paginator->total(),
                'from' => $paginator->firstItem() ?? 0,
                'to' => $paginator->lastItem() ?? 0,
            ],
            'filters' => [
                'search' => strlen($search) >= 3 ? $search : '',
                'categories' => $request->input('categories', []),
                'platform' => $request->input('platform', ''),
            ],
        ]);
    }
}
