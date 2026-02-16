<?php

namespace App\Http\Controllers\WO;

use App\Http\Controllers\Controller;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class FinanceController extends Controller
{
    public function index()
    {
        $tenantId = Auth::user()->tenants->first()?->id;

        // Total Stats
        $stats = [
            'total_income' => Transaction::where('tenant_id', $tenantId)->where('type', 'income')->sum('amount'),
            'total_expense' => Transaction::where('tenant_id', $tenantId)->where('type', 'expense')->sum('amount'),
        ];
        $stats['balance'] = $stats['total_income'] - $stats['total_expense'];

        // Recent Transactions
        $recentTransactions = Transaction::where('tenant_id', $tenantId)
            ->with(['wedding:id,partner_1_name,partner_2_name', 'budgetItem:id,name'])
            ->orderBy('transaction_date', 'desc')
            ->limit(10)
            ->get();

        // Monthly Stats (Last 6 Months)
        $monthlyStats = Transaction::where('tenant_id', $tenantId)
            ->select(
                DB::raw("DATE_FORMAT(transaction_date, '%Y-%m') as month"),
                DB::raw("SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) as income"),
                DB::raw("SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) as expense")
            )
            ->groupBy('month')
            ->orderBy('month', 'desc')
            ->limit(6)
            ->get()
            ->reverse()
            ->values();

        return Inertia::render('WO/Finance/Index', [
            'stats' => $stats,
            'recentTransactions' => $recentTransactions,
            'monthlyStats' => $monthlyStats,
        ]);
    }

    public function create()
    {
        $tenantId = Auth::user()->tenants->first()?->id;
        
        $weddings = \App\Models\Wedding::where('tenant_id', $tenantId)
            ->select('id', 'partner_1_name', 'partner_2_name')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($wedding) {
                return [
                    'id' => $wedding->id,
                    'name' => $wedding->partner_1_name . ' & ' . $wedding->partner_2_name,
                ];
            });

        return Inertia::render('WO/Finance/Create', [
            'weddings' => $weddings,
        ]);
    }

    public function store(Request $request)
    {
        $tenantId = Auth::user()->tenants->first()?->id;

        $validated = $request->validate([
            'wedding_id' => 'required|exists:weddings,id',
            'amount' => 'required|numeric|min:0',
            'type' => 'required|in:income,expense',
            'transaction_date' => 'required|date',
            'payment_method' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $data = $validated;
        $data['tenant_id'] = $tenantId;

        // Verify wedding belongs to tenant
        $wedding = \App\Models\Wedding::where('id', $data['wedding_id'])
            ->where('tenant_id', $tenantId)
            ->firstOrFail();

        $transaction = Transaction::create($data);

        // Sync with Budget Item if exists
        if (!empty($data['budget_item_id'])) {
            $budgetItem = \App\Models\BudgetItem::find($data['budget_item_id']);
            if ($budgetItem) {
                $budgetItem->paid_amount += $data['amount'];
                if ($budgetItem->paid_amount >= $budgetItem->actual_cost) {
                    $budgetItem->status = 'paid';
                } elseif ($budgetItem->paid_amount > 0) {
                    $budgetItem->status = 'partial';
                }
                $budgetItem->save();
            }
        }

        return redirect()->route('wo.finances.index')->with('success', 'Transaction created successfully.');
    }

    public function edit(Transaction $finance)
    {
        // Parameter name might be 'finance' due to resource route default
        $transaction = $finance; // Alias for clarity
        $tenantId = Auth::user()->tenants->first()?->id;

        if ($transaction->tenant_id !== $tenantId) {
            abort(403);
        }

        $weddings = \App\Models\Wedding::where('tenant_id', $tenantId)
            ->select('id', 'partner_1_name', 'partner_2_name')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($wedding) {
                return [
                    'id' => $wedding->id,
                    'name' => $wedding->partner_1_name . ' & ' . $wedding->partner_2_name,
                ];
            });

        return Inertia::render('WO/Finance/Edit', [
            'transaction' => $transaction,
            'weddings' => $weddings,
        ]);
    }

    public function update(Request $request, Transaction $finance)
    {
        $transaction = $finance;
        $tenantId = Auth::user()->tenants->first()?->id;

        if ($transaction->tenant_id !== $tenantId) {
            abort(403);
        }

        $validated = $request->validate([
            'wedding_id' => 'required|exists:weddings,id',
            'amount' => 'required|numeric|min:0',
            'type' => 'required|in:income,expense',
            'transaction_date' => 'required|date',
            'payment_method' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        // Verify wedding belongs to tenant
        $wedding = \App\Models\Wedding::where('id', $validated['wedding_id'])
            ->where('tenant_id', $tenantId)
            ->firstOrFail();

        $oldAmount = $transaction->amount;
        $oldBudgetItemId = $transaction->budget_item_id;

        $transaction->update($validated);
        
        // Sync Budget Item Logic
        // 1. Revert Old Item
        if ($oldBudgetItemId) {
            $oldItem = \App\Models\BudgetItem::find($oldBudgetItemId);
            if ($oldItem) {
                $oldItem->paid_amount -= $oldAmount;
                // Re-evaluate status
                if ($oldItem->paid_amount <= 0) $oldItem->status = 'unpaid';
                elseif ($oldItem->paid_amount < $oldItem->actual_cost) $oldItem->status = 'partial';
                $oldItem->save();
            }
        }

        // 2. Apply New Item
        if (!empty($validated['budget_item_id'])) {
            $newItem = \App\Models\BudgetItem::find($validated['budget_item_id']);
            if ($newItem) {
                $newItem->paid_amount += $validated['amount'];
                if ($newItem->paid_amount >= $newItem->actual_cost) {
                    $newItem->status = 'paid';
                } elseif ($newItem->paid_amount > 0) {
                    $newItem->status = 'partial';
                }
                $newItem->save();
            }
        }

        return redirect()->route('wo.finances.index')->with('success', 'Transaction updated successfully.');
    }

    public function destroy(Transaction $finance)
    {
        $transaction = $finance;
        $tenantId = Auth::user()->tenants->first()?->id;

        if ($transaction->tenant_id !== $tenantId) {
            abort(403);
        }

        // Revert Budget Item before deleting
        if ($transaction->budget_item_id) {
            $budgetItem = \App\Models\BudgetItem::find($transaction->budget_item_id);
            if ($budgetItem) {
                $budgetItem->paid_amount -= $transaction->amount;
                 if ($budgetItem->paid_amount <= 0) $budgetItem->status = 'unpaid';
                elseif ($budgetItem->paid_amount < $budgetItem->actual_cost) $budgetItem->status = 'partial';
                $budgetItem->save();
            }
        }

        $transaction->delete();

        return redirect()->route('wo.finances.index')->with('success', 'Transaction deleted successfully.');
    }
}
