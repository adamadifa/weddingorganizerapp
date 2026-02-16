<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class VendorController extends Controller
{
    public function index(Request $request)
    {
        $query = Vendor::where('tenant_id', Auth::user()->tenants->first()?->id);

        if ($request->filled('search')) {
            $query->where(function($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('category', 'like', '%' . $request->search . '%');
            });
        }
        
        if ($request->filled('category')) {
             $query->where('category', $request->category);
        }

        $vendors = $query->orderBy('name', 'asc')->paginate(10)->withQueryString();
        
        $categories = ['Catering', 'Decoration', 'Makeup', 'Photography', 'Videography', 'Music', 'Venue', 'Attire', 'Other'];

        return Inertia::render('WO/Vendor/Index', [
            'vendors' => $vendors,
            'filters' => $request->only(['search', 'category']),
            'categories' => $categories,
        ]);
    }

    public function create()
    {
        return Inertia::render('WO/Vendor/Create', [
            'categories' => ['Catering', 'Decoration', 'Makeup', 'Photography', 'Videography', 'Music', 'Venue', 'Attire', 'Other'],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|in:Catering,Decoration,Makeup,Photography,Videography,Music,Venue,Attire,Other',
            'default_price' => 'nullable|numeric|min:0',
            'contact_phone' => 'nullable|string|max:20',
            'contact_email' => 'nullable|email|max:255',
            'website' => 'nullable|url|max:255',
            'details' => 'nullable|string',
            'rating_internal' => 'nullable|integer|min:1|max:5',
        ]);

        $data = $validated;
        $data['tenant_id'] = Auth::user()->tenants->first()?->id;

        Vendor::create($data);


        return redirect()->route('wo.vendors.index')->with('success', 'Vendor created successfully.');
    }

    public function edit(Vendor $vendor)
    {
        if ($vendor->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        return Inertia::render('WO/Vendor/Edit', [
            'vendor' => $vendor,
            'categories' => ['Catering', 'Decoration', 'Makeup', 'Photography', 'Videography', 'Music', 'Venue', 'Attire', 'Other'],
        ]);
    }

    public function update(Request $request, Vendor $vendor)
    {
        if ($vendor->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|in:Catering,Decoration,Makeup,Photography,Videography,Music,Venue,Attire,Other',
            'default_price' => 'nullable|numeric|min:0',
            'contact_phone' => 'nullable|string|max:20',
            'contact_email' => 'nullable|email|max:255',
            'website' => 'nullable|url|max:255',
            'details' => 'nullable|string',
            'rating_internal' => 'nullable|integer|min:1|max:5',
        ]);

        $vendor->update($validated);

        return redirect()->route('wo.vendors.index')->with('success', 'Vendor updated successfully.');
    }

    public function destroy(Vendor $vendor)
    {
        if ($vendor->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }
        
        $vendor->delete();

        return redirect()->back()->with('success', 'Vendor deleted successfully.');
    }
}
