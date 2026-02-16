<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class WeddingController extends Controller
{
    public function show()
    {
        $user = Auth::user();
        $wedding = $user->wedding;

        if (!$wedding) {
            return redirect()->route('dashboard')->with('error', 'No wedding found.');
        }

        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        return Inertia::render($isMobile ? 'Bride/WeddingMobile' : 'Bride/Wedding/Show', [
            'wedding' => $wedding,
        ]);
    }

    public function update(Request $request)
    {
        $user = Auth::user();
        $wedding = $user->wedding;

        if (!$wedding) {
            abort(404);
        }

        $validated = $request->validate([
            'partner_1_name' => 'required|string|max:255',
            'partner_2_name' => 'required|string|max:255',
            'wedding_date' => 'required|date',
            'theme' => 'nullable|string|max:255',
            'location' => 'nullable|string|max:255',
            'budget_total' => 'nullable|numeric|min:0',
        ]);

        $wedding->update($validated);

        return redirect()->back()->with('success', 'Wedding details updated successfully.');
    }
}
