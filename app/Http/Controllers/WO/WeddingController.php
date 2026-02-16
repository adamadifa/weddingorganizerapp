<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use App\Models\Wedding;
use App\Models\WeddingPackage;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class WeddingController extends Controller
{
    public function index()
    {
        // BelongsToTenant scope handles filtering
        $weddings = Wedding::with('package')->orderBy('wedding_date', 'asc')->get();

        return Inertia::render('WO/Wedding/Index', [
            'weddings' => $weddings,
        ]);
    }

    public function create()
    {
        $packages = WeddingPackage::all(); // Packages might not be tenant scoped? Check usage.
        return Inertia::render('WO/Wedding/Create', [
            'packages' => $packages
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'bride_name' => 'required|string|max:255',
            'groom_name' => 'required|string|max:255',
            'wedding_date' => 'required|date',
            'package_id' => 'required|exists:wedding_packages,id',
            'bride_email' => 'nullable|email',
            'groom_email' => 'nullable|email',
            'bride_phone' => 'nullable|string',
            'groom_phone' => 'nullable|string',
            'location' => 'nullable|string',
            'budget_total' => 'nullable|numeric|min:0',
            'guest_count' => 'nullable|integer|min:0',
        ]);

        // Create User for the couple if not exists (using bride email for now, or generate one)
        // Simplification: just create wedding linked to tenant owner for now? 
        // No, creating separate user for Bride Portal is better.
        
        $user = \App\Models\User::firstOrCreate(
            ['email' => $validated['bride_email'] ?? 'bride'.rand(1000,9999).'@example.com'],
            [
                'name' => $validated['bride_name'],
                'password' => \Illuminate\Support\Facades\Hash::make('password'),
            ]
        );
        if (!$user->hasRole('bride')) {
             $user->assignRole('bride');
        }

        $data = $validated;
        $data['user_id'] = $user->id;
        $data['partner_1_name'] = $validated['bride_name'];
        $data['partner_2_name'] = $validated['groom_name'];
        // Remove mapped fields if strict, but create ignores extra if not fillable?
        // Better to be explicit given fillable array.
        
        Wedding::create($data);

        return redirect()->route('wo.weddings.index')->with('success', 'Wedding created successfully.');
    }

    public function edit(Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        $packages = WeddingPackage::all();
        
        return Inertia::render('WO/Wedding/Edit', [
            'wedding' => $wedding->load('package'),
            'packages' => $packages
        ]);
    }

    public function update(Request $request, Wedding $wedding)
    {
        // Ensure user owns this wedding
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'bride_name' => 'required|string|max:255',
            'groom_name' => 'required|string|max:255',
            'wedding_date' => 'required|date',
            'package_id' => 'required|exists:wedding_packages,id',
            'bride_email' => 'nullable|email',
            'groom_email' => 'nullable|email',
            'bride_phone' => 'nullable|string',
            'groom_phone' => 'nullable|string',
            'location' => 'nullable|string',
            'budget_total' => 'nullable|numeric|min:0',
            'guest_count' => 'nullable|integer|min:0',
            'status' => 'nullable|string',
            'partner_1_photo' => 'nullable|image|max:5120',
            'partner_2_photo' => 'nullable|image|max:5120',
        ]);

        $data = $validated;
        $data['partner_1_name'] = $validated['bride_name'];
        $data['partner_2_name'] = $validated['groom_name'];

        if ($request->hasFile('partner_1_photo')) {
            if ($wedding->partner_1_photo) {
                Storage::disk('public')->delete($wedding->partner_1_photo);
            }
            $data['partner_1_photo'] = $request->file('partner_1_photo')->store('weddings', 'public');
        }

        if ($request->hasFile('partner_2_photo')) {
             if ($wedding->partner_2_photo) {
                Storage::disk('public')->delete($wedding->partner_2_photo);
            }
            $data['partner_2_photo'] = $request->file('partner_2_photo')->store('weddings', 'public');
        }

        $wedding->update($data);

        return redirect()->route('wo.weddings.edit', $wedding->id)->with('success', 'Wedding updated successfully.');
    }

    public function destroy(Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }
        
        $wedding->delete();
        return redirect()->route('wo.weddings.index')->with('success', 'Wedding deleted successfully.');
    }

    public function getBudgetItems(Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $items = \App\Models\BudgetItem::where('wedding_id', $wedding->id)
            ->select('id', 'name', 'actual_cost', 'paid_amount', 'status')
            ->orderBy('name', 'asc')
            ->get();

        return response()->json($items);
    }
}
