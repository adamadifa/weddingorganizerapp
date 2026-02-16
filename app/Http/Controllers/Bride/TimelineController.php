<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use App\Models\Timeline;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TimelineController extends Controller
{
    public function index()
    {
        $wedding = Auth::user()->wedding;

        if (!$wedding) {
            return redirect()->route('dashboard');
        }

        $timelines = Timeline::where('wedding_id', $wedding->id)
            ->orderBy('sort_order')
            ->orderBy('start_time')
            ->get();

        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        return Inertia::render($isMobile ? 'Bride/TimelineMobile' : 'Bride/Timeline/Index', [
            'timelines' => $timelines,
            'weddingDate' => $wedding->wedding_date,
        ]);
    }

    public function store(Request $request)
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding) abort(403);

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

        return redirect()->back()->with('success', 'Timeline event added.');
    }

    public function update(Request $request, Timeline $timeline)
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding || $timeline->wedding_id !== $wedding->id) abort(403);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'nullable|date_format:H:i',
            'location' => 'nullable|string|max:255',
            'pic' => 'nullable|string|max:255',
        ]);

        $timeline->update($validated);

        return redirect()->back()->with('success', 'Timeline event updated.');
    }

    public function destroy(Timeline $timeline)
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding || $timeline->wedding_id !== $wedding->id) abort(403);

        $timeline->delete();

        return redirect()->back()->with('success', 'Timeline event deleted.');
    }
}
