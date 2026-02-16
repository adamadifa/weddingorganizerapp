<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use App\Models\Checklist;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class ChecklistController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $wedding = $user->wedding;

        if (!$wedding) {
            return redirect()->route('dashboard')->with('error', 'No wedding found associated with your account.');
        }

        $checklists = Checklist::where('wedding_id', $wedding->id)
            ->orderBy('is_completed', 'asc')
            ->orderBy('due_date', 'asc')
            ->get();

        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        return Inertia::render($isMobile ? 'Bride/ChecklistMobile' : 'Bride/Checklist/Index', [
            'checklists' => $checklists,
        ]);
    }

    public function update(Request $request, Checklist $checklist)
    {
        // Ensure the checklist belongs to the user's wedding
        if ($checklist->wedding_id !== Auth::user()->wedding->id) {
            abort(403);
        }

        $validated = $request->validate([
            'is_completed' => 'required|boolean',
        ]);

        $checklist->update($validated);

        return redirect()->back()->with('success', 'Checklist updated.');
    }
}
