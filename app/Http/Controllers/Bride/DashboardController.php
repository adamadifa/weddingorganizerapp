<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use App\Models\BudgetItem;
use App\Models\Checklist;
use App\Models\Guest;
use App\Models\Vendor;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $wedding = $user->wedding;
        
        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        if (!$wedding) {
            return Inertia::render($isMobile ? 'Bride/DashboardMobile' : 'Dashboard', [
                'stats' => null,
            ]);
        }

        // Guest Stats
        $totalGuests = Guest::where('wedding_id', $wedding->id)->count();
        $confirmedGuests = Guest::where('wedding_id', $wedding->id)->where('rsvp_status', 'confirmed')->count();
        $totalWithPlusOnes = Guest::where('wedding_id', $wedding->id)
            ->selectRaw('COALESCE(SUM(plus_ones), 0) + COUNT(*) as total')
            ->value('total');
        $rsvpRate = $totalGuests > 0 ? round(($confirmedGuests / $totalGuests) * 100) : 0;

        // Days to Wedding
        $weddingDate = $wedding->wedding_date;
        $daysToGo = $weddingDate ? Carbon::now()->startOfDay()->diffInDays(Carbon::parse($weddingDate)->startOfDay(), false) : null;

        // Checklist Stats
        $totalTasks = Checklist::where('wedding_id', $wedding->id)->count();
        $completedTasks = Checklist::where('wedding_id', $wedding->id)->where('is_completed', true)->count();
        $taskProgress = $totalTasks > 0 ? round(($completedTasks / $totalTasks) * 100) : 0;

        // Budget Stats
        $budgetTotal = (float) $wedding->budget_total;
        $budgetUsed = (float) BudgetItem::where('wedding_id', $wedding->id)->sum('paid_amount');
        $budgetEstimated = (float) BudgetItem::where('wedding_id', $wedding->id)->sum('estimated_cost');
        $budgetPercent = $budgetTotal > 0 ? round(($budgetUsed / $budgetTotal) * 100) : 0;

        // Budget by Category (for donut chart) — group by name prefix or use static categories
        $budgetItems = BudgetItem::where('wedding_id', $wedding->id)->get();
        $budgetByCategory = $budgetItems->groupBy(function ($item) {
            // Simple categorization based on item name keywords
            $name = strtolower($item->name);
            if (str_contains($name, 'venue') || str_contains($name, 'food') || str_contains($name, 'catering')) return 'Venue & Food';
            if (str_contains($name, 'attire') || str_contains($name, 'makeup') || str_contains($name, 'dress') || str_contains($name, 'mua')) return 'Attire & Makeup';
            if (str_contains($name, 'decor') || str_contains($name, 'flower') || str_contains($name, 'bunga')) return 'Decoration';
            if (str_contains($name, 'photo') || str_contains($name, 'video')) return 'Photography';
            return 'Others';
        })->map(function ($items) {
            return $items->sum('estimated_cost');
        });

        // Monthly expenses for bar chart (last 12 months)
        $monthlyExpenses = [];
        for ($i = 11; $i >= 0; $i--) {
            $month = Carbon::now()->subMonths($i);
            $amount = BudgetItem::where('wedding_id', $wedding->id)
                ->whereYear('created_at', $month->year)
                ->whereMonth('created_at', $month->month)
                ->sum('paid_amount');
            $monthlyExpenses[] = [
                'month' => $month->format('M'),
                'amount' => (float) $amount,
            ];
        }

        // Recent Checklist Items
        $recentChecklists = Checklist::where('wedding_id', $wedding->id)
            ->orderBy('updated_at', 'desc')
            ->take(5)
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'title' => $item->task_name,
                    'status' => $item->is_completed ? 'Completed' : ($item->due_date && Carbon::parse($item->due_date)->isPast() ? 'Overdue' : 'In Progress'),
                    'time' => Carbon::parse($item->updated_at)->diffForHumans(),
                ];
            });

        // Top Vendors
        $vendors = Vendor::where('tenant_id', $wedding->tenant_id)
            ->take(3)
            ->get()
            ->map(function ($vendor) {
                return [
                    'name' => $vendor->name,
                    'category' => $vendor->category ?? 'General',
                    'img' => 'https://ui-avatars.com/api/?name=' . urlencode($vendor->name) . '&background=f3e8ff&color=7c3aed',
                ];
            });

        return Inertia::render($isMobile ? 'Bride/DashboardMobile' : 'Dashboard', [
            'stats' => [
                'totalGuests' => $totalGuests,
                'confirmedGuests' => $confirmedGuests,
                'totalWithPlusOnes' => (int) $totalWithPlusOnes,
                'rsvpRate' => $rsvpRate,
                'daysToGo' => max(0, (int) $daysToGo),
                'weddingDate' => $weddingDate ? Carbon::parse($weddingDate)->format('M d, Y') : null,
                'taskProgress' => $taskProgress,
                'totalTasks' => $totalTasks,
                'completedTasks' => $completedTasks,
                'budgetTotal' => $budgetTotal,
                'budgetUsed' => $budgetUsed,
                'budgetEstimated' => $budgetEstimated,
                'budgetPercent' => $budgetPercent,
                'budgetByCategory' => $budgetByCategory,
                'monthlyExpenses' => $monthlyExpenses,
                'recentChecklists' => $recentChecklists,
                'vendors' => $vendors,
            ],
        ]);
    }
}
