<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use App\Models\WeddingPackage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class PackageController extends Controller
{
    public function index()
    {
        // BelongsToTenant scope handles filtering
        $packages = WeddingPackage::orderBy('created_at', 'desc')->get();

        return Inertia::render('WO/Package/Index', [
            'packages' => $packages,
        ]);
    }

    public function create()
    {
        return Inertia::render('WO/Package/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'features' => 'nullable|array',
            'capacity' => 'nullable|integer|min:0',
        ]);

        // Tenant ID is handled by BelongsToTenant trait creating event
        WeddingPackage::create($validated);

        return redirect()->route('wo.packages.index')->with('success', 'Package created successfully.');
    }

    public function edit(WeddingPackage $package)
    {
        if ($package->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        return Inertia::render('WO/Package/Edit', [
            'package' => $package,
        ]);
    }

    public function update(Request $request, WeddingPackage $package)
    {
        if ($package->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string',
            'features' => 'nullable|array',
            'capacity' => 'nullable|integer|min:0',
        ]);

        $package->update($validated);

        return redirect()->route('wo.packages.index')->with('success', 'Package updated successfully.');
    }

    public function destroy(WeddingPackage $package)
    {
        if ($package->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }
        
        $package->delete();
        return redirect()->route('wo.packages.index')->with('success', 'Package deleted successfully.');
    }
}
