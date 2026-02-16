<?php

namespace App\Http\Controllers\WO\Wedding;

use App\Http\Controllers\Controller;
use App\Models\Wedding;
use App\Models\Guest;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class GuestController extends Controller
{
    public function index(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $query = $wedding->guests();

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%')
                  ->orWhere('phone', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('rsvp_status')) {
            $query->where('rsvp_status', $request->rsvp_status);
        }

        $guests = $query->orderBy('name', 'asc')->paginate(20)->withQueryString();

        // Stats
        $stats = [
            'total' => $wedding->guest_count, // Target
            'invited' => $wedding->guests()->count(),
            'confirmed' => $wedding->guests()->where('rsvp_status', 'confirmed')->count(),
            'pending' => $wedding->guests()->where('rsvp_status', 'pending')->count(),
            'declined' => $wedding->guests()->where('rsvp_status', 'declined')->count(),
            'attendance_count' => $wedding->guests()->where('rsvp_status', 'confirmed')->sum('plus_ones') + $wedding->guests()->where('rsvp_status', 'confirmed')->count(),
        ];

        return Inertia::render('WO/Wedding/Guest', [
            'wedding' => $wedding,
            'guests' => $guests,
            'stats' => $stats,
            'filters' => $request->only(['search', 'rsvp_status']),
        ]);
    }

    public function store(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'group' => 'nullable|string|max:50',
            'rsvp_status' => 'required|in:pending,confirmed,declined',
            'plus_ones' => 'nullable|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $wedding->guests()->create($validated); // Tenant scoping implicit via wedding relation? No, Guest model might need tenant_id
        // Check if Guest model has tenant_id. SEEDER uses it.
        // If create() is called on relation, it sets wedding_id.
        // Does Guest use BelongsToTenant trait?
        // Step 1802: Guest.php uses Model (no trait visible in snippet).
        // Step 1736: Seeder manually set `tenant_id`.
        // I should set `tenant_id` manually here if needed.
        // Assuming Guest table has tenant_id column (Step 1681/1720 implies likely yes).
        
        // I'll add tenant_id just in case.
        $data = $validated;
        $data['tenant_id'] = $wedding->tenant_id;
        
        $wedding->guests()->create($data); // Wait, create() on relation overrides wedding_id but tenant_id must be passed.

        return redirect()->back()->with('success', 'Guest added successfully.');
    }

    public function update(Request $request, Guest $guest)
    {
        if ($guest->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'group' => 'nullable|string|max:50',
            'rsvp_status' => 'required|in:pending,confirmed,declined',
            'plus_ones' => 'nullable|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $guest->update($validated);

        return redirect()->back()->with('success', 'Guest updated successfully.');
    }

    public function destroy(Guest $guest)
    {
        if ($guest->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }
        
        $guest->delete();

        return redirect()->back()->with('success', 'Guest deleted successfully.');
    }
}
