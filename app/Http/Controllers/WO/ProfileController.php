<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage; // For file upload
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use App\Models\Tenant;

class ProfileController extends Controller
{
    public function show()
    {
        return Inertia::render('WO/Profile/Show', [
            'user' => Auth::user(),
            'tenant' => Auth::user()->tenants->first(),
        ]);
    }

    public function update(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
        ]);

        $user->update($validated);

        return redirect()->back()->with('success', 'Profile updated successfully.');
    }

    public function updatePassword(Request $request)
    {
        $validated = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        Auth::user()->update([
            'password' => Hash::make($validated['password']),
        ]);

        return redirect()->back()->with('success', 'Password updated successfully.');
    }

    public function updateTenant(Request $request)
    {
        $tenant = Auth::user()->tenants->first();

        if (!$tenant) {
            abort(404, 'Tenant not found.');
        }

        $validated = $request->validate([
            'business_name' => 'required|string|max:255',
            'domain' => 'nullable|string|max:255|unique:tenants,domain,' . $tenant->id,
            'theme_color' => 'nullable|string|max:7', // Hex color
            'logo' => 'nullable|image|max:1024', // 1MB Max
        ]);

        if ($request->hasFile('logo')) {
            // Delete old logo if exists
            if ($tenant->logo) {
                Storage::disk('public')->delete($tenant->logo);
            }
            $path = $request->file('logo')->store('logos', 'public');
            $validated['logo'] = $path;
        }

        $tenant->update($validated);

        return redirect()->back()->with('success', 'Company settings updated successfully.');
    }
}
