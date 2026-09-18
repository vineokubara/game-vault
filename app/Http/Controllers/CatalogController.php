<?php

namespace App\Http\Controllers;

use App\Http\Requests\CatalogSearchRequest;
use App\Models\Game;
use Inertia\Inertia;
use Inertia\Response;

class CatalogController extends Controller
{
    /**
     * Display the searchable, paginated catalog.
     */
    public function index(CatalogSearchRequest $request): Response
    {
        $search = (string) ($request->validated('search') ?? '');
        $libraryGames = $request->user()?->games()->get()->keyBy('id') ?? collect();
        $paginator = Game::query()
            ->with('developer')
            ->when(strlen($search) >= 3, fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->orderBy('name')
            ->paginate(18)
            ->withQueryString();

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
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'total' => $paginator->total(),
                'from' => $paginator->firstItem() ?? 0,
                'to' => $paginator->lastItem() ?? 0,
            ],
            'filters' => ['search' => strlen($search) >= 3 ? $search : ''],
        ]);
    }
}
