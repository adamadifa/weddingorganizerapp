<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use App\Models\Guest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Exports\GuestsExport;
use Maatwebsite\Excel\Facades\Excel;
use Barryvdh\DomPDF\Facade\Pdf;

class GuestController extends Controller
{
    public function exportExcel()
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding) abort(403);
        return Excel::download(new GuestsExport($wedding->id), 'guests.xlsx');
    }

    public function exportPdf()
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding) abort(403);
        $guests = Guest::where('wedding_id', $wedding->id)->orderBy('name')->get();
        $pdf = Pdf::loadView('exports.guests', ['guests' => $guests, 'wedding' => $wedding]);
        return $pdf->download('guests.pdf');
    }

    public function index()
    {
        $wedding = Auth::user()->wedding;

        if (!$wedding) {
            return redirect()->route('dashboard');
        }

        $guests = Guest::where('wedding_id', $wedding->id)
            ->orderBy('name')
            ->get();

        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        return Inertia::render($isMobile ? 'Bride/GuestMobile' : 'Bride/Guest/Index', [
            'guests' => $guests,
        ]);
    }

    public function store(Request $request)
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding) abort(403);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'group' => 'required|in:family,friend,colleague,other',
            'rsvp_status' => 'required|in:pending,confirmed,declined',
            'plus_ones' => 'nullable|integer|min:0',
            'notes' => 'nullable|string|max:500',
        ]);

        $validated['wedding_id'] = $wedding->id;
        Guest::create($validated);

        return redirect()->back()->with('success', 'Guest added successfully.');
    }

    public function update(Request $request, Guest $guest)
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding || $guest->wedding_id !== $wedding->id) abort(403);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'group' => 'required|in:family,friend,colleague,other',
            'rsvp_status' => 'required|in:pending,confirmed,declined',
            'plus_ones' => 'nullable|integer|min:0',
            'notes' => 'nullable|string|max:500',
        ]);

        $guest->update($validated);

        return redirect()->back()->with('success', 'Guest updated successfully.');
    }

    public function destroy(Guest $guest)
    {
        $wedding = Auth::user()->wedding;
        if (!$wedding || $guest->wedding_id !== $wedding->id) abort(403);

        $guest->delete();

        return redirect()->back()->with('success', 'Guest deleted successfully.');
    }
}
