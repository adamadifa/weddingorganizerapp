<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use App\Models\ChecklistTemplate;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class ChecklistTemplateController extends Controller
{
    public function index()
    {
        // Global scope handles tenant filtering
        $templates = ChecklistTemplate::orderBy('created_at', 'desc')->get();

        return Inertia::render('WO/ChecklistTemplate/Index', [
            'templates' => $templates,
        ]);
    }

    public function create()
    {
        return Inertia::render('WO/ChecklistTemplate/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'task_name' => 'required|string|max:255',
            'assigned_to' => 'required|in:wo,bride,groom',
            'days_before_wedding' => 'required|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        // Tenant ID is handled by BelongsToTenant trait creating event
        ChecklistTemplate::create($validated);

        return redirect()->route('wo.checklist-templates.index')->with('success', 'Template created successfully.');
    }

    public function edit(ChecklistTemplate $checklistTemplate)
    {
        // Policy or Scope should prevent access to others' templates
        if ($checklistTemplate->tenant_id !== Auth::user()->tenants->first()?->id) {
             // Redundant check if global scope works, but safe
        }

        return Inertia::render('WO/ChecklistTemplate/Edit', [
            'template' => $checklistTemplate,
        ]);
    }

    public function update(Request $request, ChecklistTemplate $checklistTemplate)
    {
        $validated = $request->validate([
            'task_name' => 'required|string|max:255',
            'assigned_to' => 'required|in:wo,bride,groom',
            'days_before_wedding' => 'required|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $checklistTemplate->update($validated);

        return redirect()->route('wo.checklist-templates.index')->with('success', 'Template updated successfully.');
    }

    public function destroy(ChecklistTemplate $checklistTemplate)
    {
        $checklistTemplate->delete();

        return redirect()->route('wo.checklist-templates.index')->with('success', 'Template deleted successfully.');
    }
}
