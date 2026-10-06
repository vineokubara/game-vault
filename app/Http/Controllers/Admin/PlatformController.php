<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePlatformRequest;
use App\Http\Requests\UpdatePlatformRequest;
use App\Models\Platform;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PlatformController extends Controller
{
    /**
     * Display all platforms with their game counts.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Platforms/Index', [
            'platforms' => Platform::withCount('games')->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Show the platform creation form.
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Platforms/Edit', ['platform' => null]);
    }

    /**
     * Store a newly created platform.
     */
    public function store(StorePlatformRequest $request): RedirectResponse
    {
        Platform::create($request->validated());

        return redirect()->route('admin.platforms.index')->with('success', 'Platform created.');
    }

    /**
     * Show the platform edit form.
     */
    public function edit(Platform $platform): Response
    {
        return Inertia::render('Admin/Platforms/Edit', [
            'platform' => $platform->only(['id', 'name']),
        ]);
    }

    /**
     * Update the specified platform.
     */
    public function update(UpdatePlatformRequest $request, Platform $platform): RedirectResponse
    {
        $platform->update($request->validated());

        return redirect()->route('admin.platforms.index')->with('success', 'Platform updated.');
    }

    /**
     * Remove the specified platform and its game assignments.
     */
    public function destroy(Platform $platform): RedirectResponse
    {
        $platform->delete();

        return redirect()->route('admin.platforms.index')->with('success', 'Platform deleted.');
    }
}
