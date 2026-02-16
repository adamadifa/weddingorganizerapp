<?php

namespace App\Http\Controllers\WO\Wedding;

use App\Http\Controllers\Controller;
use App\Models\Timeline;
use App\Models\Wedding;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TimelineController extends Controller
{
    public function index(Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $timelines = Timeline::where('wedding_id', $wedding->id)
            ->orderBy('sort_order', 'asc')
            ->orderBy('start_time', 'asc')
            ->get();

        return Inertia::render('WO/Wedding/Timeline/Index', [
            'wedding' => $wedding,
            'timelines' => $timelines,
        ]);
    }

    public function store(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'nullable|date_format:H:i',
            'location' => 'nullable|string|max:255',
            'pic' => 'nullable|string|max:255',
        ]);

        $maxOrder = Timeline::where('wedding_id', $wedding->id)->max('sort_order') ?? 0;
        $validated['wedding_id'] = $wedding->id;
        $validated['sort_order'] = $maxOrder + 1;

        Timeline::create($validated);

        return redirect()->back()->with('success', 'Timeline event added successfully.');
    }

    public function update(Request $request, Timeline $timeline)
    {
        $wedding = $timeline->wedding;
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'nullable|date_format:H:i',
            'location' => 'nullable|string|max:255',
            'pic' => 'nullable|string|max:255',
        ]);

        $timeline->update($validated);

        return redirect()->back()->with('success', 'Timeline event updated successfully.');
    }

    public function destroy(Timeline $timeline)
    {
        $wedding = $timeline->wedding;
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $timeline->delete();

        return redirect()->back()->with('success', 'Timeline event deleted successfully.');
    }
}
