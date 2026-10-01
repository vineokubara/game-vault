<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Developer;
use App\Models\Game;
use App\Models\Platform;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class GameController extends Controller
{
    /** Display the searchable admin game list. */
    public function index(Request $request): Response
    {
        $search = trim($request->string('search')->value());
        $paginator = Game::query()->with(['developer', 'categories'])->when(strlen($search) >= 2, fn ($query) => $query->where('name', 'like', "%{$search}%"))->orderBy('name')->paginate(20)->withQueryString();

        return Inertia::render('Admin/Games/Index', [
            'games' => collect($paginator->items())->map(fn (Game $game): array => [
                'id' => $game->id,
                'name' => $game->name,
                'thumbnail' => $game->thumbnail_url,
                'categories' => $game->categories->map->only(['name', 'color'])->values(),
            ])->values(),
            'meta' => ['current_page' => $paginator->currentPage(), 'last_page' => $paginator->lastPage(), 'total' => $paginator->total(), 'from' => $paginator->firstItem() ?? 0, 'to' => $paginator->lastItem() ?? 0],
            'filters' => ['search' => $search],
        ]);
    }

    /** Display the create form. */
    public function create(): Response
    {
        return Inertia::render('Admin/Games/Edit', [
            'game' => null, 
            'allCategories' => Category::orderBy('name')->get(['id', 'name', 'color']), 
            'allDevelopers' => Developer::orderBy('name')->pluck('name'),
            'allPlatforms' => Platform::orderBy('name')->pluck('name'),
        ]);
    }

    /** Display the edit form. */
    public function edit(Game $game): Response
    {
        $game->load(['developer', 'categories']);

        return Inertia::render('Admin/Games/Edit', [
            'game' => [
                'id' => $game->id, 
                'name' => $game->name, 
                'description' => $game->description, 
                'release_date' => $game->release_date?->format('Y-m-d'), 
                'thumbnail' => $game->thumbnail_url, 
                'developer' => $game->developer?->name, 
                'category_ids' => $game->categories()->pluck('id')->all(),
                'platform_ids' => $game->platforms()->pluck('id')->all(),
            ], 
            'allCategories' => Category::orderBy('name')->get(['id', 'name', 'color']), 
            'allDevelopers' => Developer::orderBy('name')->pluck('name'),
            'allPlatforms' => Platform::orderBy('name')->get(['id', 'name']),
        ]);
    }

    /** Store a new game. */
    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request, requireThumbnail: true);
        $thumbnail = $this->storeThumbnail($request->file('thumbnail'));
        unset($data['thumbnail']);
        $data['thumbnail'] = $thumbnail;
        $game = Game::create($data);
        $this->syncRelations($game, $data);

        return redirect()->route('admin.games.index')->with('success', $game->name.' has been added to the catalog.');
    }

    /** Update an existing game. */
    public function update(Request $request, Game $game): RedirectResponse
    {
        $data = $this->validated($request);
        if ($request->hasFile('thumbnail')) {
            if ($game->thumbnail) {
                Storage::disk('s3')->delete($game->thumbnail);
            }
            $data['thumbnail'] = $this->storeThumbnail($request->file('thumbnail'));
        } else {
            unset($data['thumbnail']);
        }

        $game->update($data);
        $this->syncRelations($game, $data);

        return redirect()->route('admin.games.index')->with('success', 'Changes saved.');
    }

    /** Delete a game and its local thumbnail. */
    public function destroy(Game $game): RedirectResponse
    {
        if ($game->thumbnail) {
            Storage::disk('s3')->delete($game->thumbnail);
        }

        $game->delete();

        return redirect()->route('admin.games.index');
    }

    /** Store the uploaded thumbnail on the private S3/MinIO disk. */
    private function storeThumbnail(?UploadedFile $file): ?string
    {
        if (! $file) {
            return null;
        }

        return $file->store('thumbnails', 's3');
    }

    /** @return array<string, mixed> */
    private function validated(Request $request, bool $requireThumbnail = false): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'release_date' => ['required', 'date'],
            'thumbnail' => [$requireThumbnail ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'extensions:jpg,jpeg,png,webp', 'max:2048'],
            'developer' => ['required', 'string', 'max:100'],
            'categories' => ['array'],
            'categories.*' => ['string', 'max:100'],
            'category_ids' => ['array'],
            'category_ids.*' => ['integer', 'exists:categories,id'],
            'platform_ids' => ['array'],
            'platform_ids.*' => ['integer', 'exists:platforms,id'],
        ]);
    }

    /** @param array<string, mixed> $data */
    private function syncRelations(Game $game, array $data): void
    {
        if (! empty($data['developer'])) {
            $game->update(['developer_id' => Developer::firstOrCreate(['name' => trim($data['developer'])])->id]);
        }

        $categoryIds = array_key_exists('category_ids', $data)
            ? collect($data['category_ids'])->filter()->unique()->values()->all()
            : collect($data['categories'] ?? [])->filter()->map(fn (string $name): int => Category::firstOrCreate(['name' => trim($name)])->id)->all();
        $game->categories()->sync($categoryIds);

        $platformIds = array_key_exists('platform_ids', $data)
            ? collect($data['platform_ids'])->filter()->unique()->values()->all()
            : [];
        $game->platforms()->sync($platformIds);
    }
}
