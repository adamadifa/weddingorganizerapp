<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;

class WoRegisterController extends Controller
{
    public function show()
    {
        return Inertia::render('Auth/WoRegister');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:' . User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'business_name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        // Assign 'wo' role for Wedding Organizer
        $user->assignRole('wo');

        // Create a Tenant for this WO
        Tenant::create([
            'user_id' => $user->id,
            'business_name' => $request->business_name,
            'status' => 'active',
        ]);

        Auth::login($user);

        return redirect('/wo/dashboard');
    }
}
