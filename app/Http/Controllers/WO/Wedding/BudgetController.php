<?php

namespace App\Http\Controllers\WO\Wedding;

use App\Http\Controllers\Controller;
use App\Models\Wedding;
use App\Models\BudgetItem;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class BudgetController extends Controller
{
    public function index(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $budgetItems = $wedding->budgetItems() // Ensure relationship exists in Wedding model
            ->orderBy('created_at', 'desc')
            ->get();

        // Stats
        $stats = [
            'total_budget' => $wedding->budget_total ?? 0,
            'estimated_cost' => $wedding->budgetItems()->sum('estimated_cost'),
            'actual_cost' => $wedding->budgetItems()->sum('actual_cost'),
            'paid_amount' => $wedding->budgetItems()->sum('paid_amount'),
            'balance' => ($wedding->budget_total ?? 0) - $wedding->budgetItems()->sum('actual_cost'),
        ];

        return Inertia::render('WO/Wedding/Budget', [
            'wedding' => $wedding,
            'budgetItems' => $budgetItems,
            'stats' => $stats,
        ]);
    }

    public function store(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'estimated_cost' => 'required|numeric|min:0',
            'actual_cost' => 'nullable|numeric|min:0',
            'paid_amount' => 'nullable|numeric|min:0',
            'status' => 'required|in:unpaid,partial,paid',
            'notes' => 'nullable|string',
        ]);

        $data = $validated;
        $data['tenant_id'] = $wedding->tenant_id;
        // Status logic? If paid_amount >= actual_cost, paid?
        // Let user define status or auto-calculate?
        // Basic implementation: trust input.

        $wedding->budgetItems()->create($data);

        return redirect()->back()->with('success', 'Budget item added successfully.');
    }

    public function update(Request $request, BudgetItem $budgetItem)
    {
        if ($budgetItem->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'estimated_cost' => 'required|numeric|min:0',
            'actual_cost' => 'nullable|numeric|min:0',
            'paid_amount' => 'nullable|numeric|min:0',
            'status' => 'required|in:unpaid,partial,paid',
            'notes' => 'nullable|string',
        ]);

        $budgetItem->update($validated);

        return redirect()->back()->with('success', 'Budget item updated successfully.');
    }

    public function destroy(BudgetItem $budgetItem)
    {
        if ($budgetItem->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }
        
        $budgetItem->delete();

        return redirect()->back()->with('success', 'Budget item deleted successfully.');
    }
}
