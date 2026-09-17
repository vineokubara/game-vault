<?php

namespace App\Http\Controllers;

use App\Models\Game;
use Inertia\Inertia;
use Inertia\Response;

class GameCatalogController extends Controller
{
    /**
     * Display all games alphabetically for the catalog page.
     */
    public function index(): Response
    {
        return Inertia::render('Catalog', [
            'games' => Game::query()
                ->orderBy('name')
                ->get(['id', 'name', 'thumbnail']),
        ]);
    }
}
