<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\Wedding;
use App\Models\Vendor;
use App\Models\Transaction;
use App\Models\User;

class WoDashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $tenant = $user->tenants->first();

        if (!$tenant) {
             return Inertia::render('WO/Dashboard', [
                'stats' => [
                    'active_weddings' => 0,
                    'total_vendors' => 0,
                    'total_clients' => 0,
                    'monthly_income' => 0,
                    'income' => 0,
                    'expense' => 0,
                    'revenue' => 0, // Balance
                ],
                'recent_weddings' => [],
                'upcoming_events' => []
            ]);
        }

        $tenantId = $tenant->id;

        // Stats
        $activeWeddings = Wedding::where('tenant_id', $tenantId)->where('status', 'planning')->count();
        $totalVendors = Vendor::where('tenant_id', $tenantId)->count();
        
        // Clients - Count unique weddings as "Clients" / Projects
        $totalClients = Wedding::where('tenant_id', $tenantId)->count();

        // Finance
        $totalIncome = Transaction::where('tenant_id', $tenantId)->where('type', 'income')->sum('amount');
        $totalExpense = Transaction::where('tenant_id', $tenantId)->where('type', 'expense')->sum('amount');
        $revenue = $totalIncome - $totalExpense;

        // Monthly Income (Current Month)
        $monthlyIncome = Transaction::where('tenant_id', $tenantId)
            ->where('type', 'income')
            ->whereMonth('transaction_date', now()->month)
            ->whereYear('transaction_date', now()->year)
            ->sum('amount');

        // Recent Weddings
        $recentWeddings = Wedding::where('tenant_id', $tenantId)
            ->orderBy('created_at', 'desc')
            ->take(5)
            ->get()
            ->map(function ($wedding) {
                return [
                    'id' => $wedding->id,
                    'couple' => $wedding->partner_1_name . ' & ' . $wedding->partner_2_name,
                    'date' => $wedding->wedding_date ? $wedding->wedding_date->format('d M Y') : 'TBD',
                    'status' => ucfirst($wedding->status),
                ];
            });

        // Revenue History (Last 6 Months)
        $revenueHistory = [];
        for ($i = 5; $i >= 0; $i--) {
            $date = now()->subMonths($i);
            $monthName = $date->format('M');
            $year = $date->year;
            $month = $date->month;

            $income = Transaction::where('tenant_id', $tenantId)
                ->where('type', 'income')
                ->whereYear('transaction_date', $year)
                ->whereMonth('transaction_date', $month)
                ->sum('amount');
            
            $expense = Transaction::where('tenant_id', $tenantId)
                ->where('type', 'expense')
                ->whereYear('transaction_date', $year)
                ->whereMonth('transaction_date', $month)
                ->sum('amount');

            $revenueHistory[] = [
                'month' => $monthName,
                'amount' => $income - $expense
            ];
        }

        return Inertia::render('WO/Dashboard', [
            'stats' => [
                'active_weddings' => $activeWeddings,
                'total_vendors' => $totalVendors,
                'total_clients' => $totalClients,
                'monthly_income' => $monthlyIncome,
                'income' => $totalIncome,
                'expense' => $totalExpense,
                'revenue' => $revenue, // Total Balance
            ],
            'recent_weddings' => $recentWeddings,
            'revenue_history' => $revenueHistory,
            // Placeholder for upcoming events (calendar view not yet implemented fully on dashboard)
            'upcoming_events' => [] 
        ]);
    }
}
