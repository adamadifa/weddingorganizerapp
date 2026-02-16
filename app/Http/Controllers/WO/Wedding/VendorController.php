<?php

namespace App\Http\Controllers\WO\Wedding;

use App\Http\Controllers\Controller;
use App\Models\Wedding;
use App\Models\Vendor;
use App\Models\BudgetItem;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class VendorController extends Controller
{
    public function index(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        // Get assigned vendors (via BudgetItems)
        $assignedVendors = $wedding->budgetItems()
            ->whereNotNull('vendor_id')
            ->with('vendor')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id, // BudgetItem ID (for deletion/unassign)
                    'vendor' => $item->vendor,
                    'estimated_cost' => $item->estimated_cost,
                    'actual_cost' => $item->actual_cost,
                    'status' => $item->status,
                    'notes' => $item->notes,
                ];
            });

        // Get all available vendors for the tenant
        // exclude already assigned ones? Maybe not, allow multiple items per vendor?
        // Usually 1 vendor per category, but maybe multiple.
        // Let's filter out assigned ones visually or logically if needed.
        // For now, simple list.
        $availableVendors = Vendor::where('tenant_id', $wedding->tenant_id)
            ->orderBy('name')
            ->get();

        $categories = ['Catering', 'Decoration', 'Makeup', 'Photography', 'Videography', 'Music', 'Venue', 'Attire', 'Other'];

        return Inertia::render('WO/Wedding/Vendor', [
            'wedding' => $wedding,
            'assignedVendors' => $assignedVendors,
            'availableVendors' => $availableVendors,
            'categories' => $categories,
        ]);
    }

    public function store(Request $request, Wedding $wedding)
    {
        if ($wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
            abort(403);
        }

        $validated = $request->validate([
            'vendor_id' => 'required|exists:vendors,id',
            'estimated_cost' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $vendor = Vendor::findOrFail($validated['vendor_id']);

        // Create Budget Item for this vendor
        $wedding->budgetItems()->create([
            'tenant_id' => $wedding->tenant_id,
            'vendor_id' => $vendor->id,
            'name' => $vendor->name . ' (' . $vendor->category . ')',
            'estimated_cost' => $validated['estimated_cost'] ?? $vendor->default_price ?? 0,
            'status' => 'unpaid',
            'notes' => $validated['notes'] ?? 'Vendor assigned: ' . $vendor->name,
        ]);

        return redirect()->back()->with('success', 'Vendor assigned successfully.');
    }

    public function destroy(BudgetItem $budgetItem)
    {
         if ($budgetItem->wedding->tenant_id !== Auth::user()->tenants->first()?->id) {
             abort(403);
        }

        // Ideally check if it has vendor_id, but route restriction handles it?
        // Check if it's a vendor assignment item
        if ($budgetItem->vendor_id) {
            $budgetItem->delete(); // Remove the budget item (which unassigns the vendor)
            return redirect()->back()->with('success', 'Vendor unassigned successfully.');
        }

        return redirect()->back()->with('error', 'This item is not a vendor assignment.');
    }
}
