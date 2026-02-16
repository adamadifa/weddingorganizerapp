<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class RegisterController extends Controller
{
    public function show()
    {
        return Inertia::render('Auth/Register');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        // Assign 'bride' role by default for public registration
        // Note: 'wo' role is created securely by Super Admin
        $user->assignRole('bride');

        // Create a default Tenant (Personal Planner) and Wedding for the user
        // This ensures Dashboard and Checklist features work immediately
        $tenant = \App\Models\Tenant::create([
            'user_id' => $user->id,
            'business_name' => $user->name . "'s Planner",
            'status' => 'active',
        ]);

        $wedding = \App\Models\Wedding::create([
            'tenant_id' => $tenant->id,
            'user_id' => $user->id,
            'partner_1_name' => $user->name,
            'partner_2_name' => 'Partner',
            'wedding_date' => now()->addYear(),
            'status' => 'planning',
        ]);

        Auth::login($user);

        return redirect('/dashboard');
    }
}
