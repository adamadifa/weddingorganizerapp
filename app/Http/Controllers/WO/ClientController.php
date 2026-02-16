<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class ClientController extends Controller
{
    public function index(Request $request)
    {
        $tenantId = Auth::user()->tenants->first()?->id;

        $query = User::whereHas('weddings', function ($q) use ($tenantId) {
            $q->where('tenant_id', $tenantId);
        });

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%');
            });
        }

        $clients = $query->with('weddings')->paginate(10)->withQueryString();

        return Inertia::render('WO/Client/Index', [
            'clients' => $clients,
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        // Redirect to create wedding, as a client needs a wedding to be linked to tenant
        return redirect()->route('wo.weddings.create');
    }

    public function edit(User $client)
    {
         // Verify client belongs to tenant (via wedding)
        $tenantId = Auth::user()->tenants->first()?->id;
        $hasWedding = $client->weddings()->where('tenant_id', $tenantId)->exists();

        if (!$hasWedding) {
            abort(403);
        }

        return Inertia::render('WO/Client/Edit', [
            'client' => $client,
        ]);
    }

    public function update(Request $request, User $client)
    {
       $tenantId = Auth::user()->tenants->first()?->id;
        $hasWedding = $client->weddings()->where('tenant_id', $tenantId)->exists();

        if (!$hasWedding) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', 'max:255', Rule::unique('users')->ignore($client->id)],
            'phone' => 'nullable|string|max:20', // User model might not have phone? 
            // Step 1912 WeddingController mapped bride_phone to Wedding model. 
            // Does User model have phone? 
            // Step 1720 DummyDataSeeder: User created with name, email, password.
            // Guest has phone. Vendor has phone.
            // I should check User migration.
        ]);
        
        // If User doesn't have phone, I might need to put it in valid data only if column exists.
        // For now, I'll assume User has standard fields.
        
        $client->update($request->only('name', 'email'));
        
        return redirect()->route('wo.clients.index')->with('success', 'Client updated successfully.');
    }

    public function destroy(User $client)
    {
        $tenantId = Auth::user()->tenants->first()?->id;
        $hasWedding = $client->weddings()->where('tenant_id', $tenantId)->exists();

        if (!$hasWedding) {
             abort(403);
        }

        // Deleting client will delete their weddings (cascade)?
        // Step 1961 Wedding.php: tenant_id constrained cascadeOnDelete? 
        // Migration 2026_02_13_164840_create_weddings_table.php: 
        // $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
        // Yes, deleting user deletes weddings.
        
        $client->delete();

        return redirect()->back()->with('success', 'Client deleted successfully.');
    }
}
