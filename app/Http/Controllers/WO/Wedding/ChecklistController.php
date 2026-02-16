<?php

namespace App\Http\Controllers\WO\Wedding;

use App\Http\Controllers\Controller;
use App\Models\Wedding;
use App\Models\Checklist;
use App\Models\ChecklistTemplate;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class ChecklistController extends Controller
{
    public function index(Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $checklists = $wedding->checklists()
            ->orderBy('created_at', 'desc')
            ->get();
            
        // Get templates for import dropdown
        $templates = ChecklistTemplate::where('tenant_id', $wedding->tenant_id)->get();

        return Inertia::render('WO/Wedding/Checklist', [
            'wedding' => $wedding,
            'checklists' => $checklists,
            'templates' => $templates,
        ]);
    }

    public function store(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'task_name' => 'required|string|max:255',
            'assigned_to' => 'required|in:wo,bride,groom',
            'days_before_wedding' => 'nullable|integer',
            'notes' => 'nullable|string',
        ]);

        $wedding->checklists()->create($validated);

        return redirect()->back()->with('success', 'Task added successfully.');
    }

    public function update(Request $request, Checklist $checklist)
    {
        // Check if checklist belongs to a wedding owned by tenant
        if ($checklist->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        $validated = $request->validate([
            'task_name' => 'required|string|max:255',
            'assigned_to' => 'required|in:wo,bride,groom',
            'status' => 'required|in:pending,completed',
            'days_before_wedding' => 'nullable|integer',
            'notes' => 'nullable|string',
        ]);

        $checklist->update($validated);

        return redirect()->back()->with('success', 'Task updated successfully.');
    }

    public function destroy(Checklist $checklist)
    {
        if ($checklist->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }
        
        $checklist->delete();

        return redirect()->back()->with('success', 'Task deleted successfully.');
    }

    public function import(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }
        
        // Import all templates for this tenant
        // Ideally user selects specific templates, but usually "Import All" is the requested feature.
        // Step 64 in implementation plan said "Import Templates" to bulk-create.
        
        $templates = ChecklistTemplate::where('tenant_id', $wedding->tenant_id)->get();
        
        $count = 0;
        foreach ($templates as $template) {
            // Avoid duplicates? Or just create?
            // Simple check: same task_name?
            $exists = $wedding->checklists()->where('task_name', $template->task_name)->exists();
            if (!$exists) {
                $wedding->checklists()->create([
                    'task_name' => $template->task_name,
                    'is_completed' => false,
                    'assigned_to' => $template->assigned_to ?? 'wo',
                    'notes' => $template->notes,
                    'days_before_wedding' => $template->days_before_wedding,
                ]);
                $count++;
            }
        }

        return redirect()->back()->with('success', "$count tasks imported from templates.");
    }
}
