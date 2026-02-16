<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use App\Models\BudgetItem;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class BudgetController extends Controller
{
    public function index()
    {
        $wedding = Auth::user()->wedding;

        if (!$wedding) {
            return redirect()->route('dashboard');
        }

        $budgetItems = BudgetItem::where('wedding_id', $wedding->id)
            ->orderBy('name')
            ->get();

        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        return Inertia::render($isMobile ? 'Bride/BudgetMobile' : 'Bride/Budget/Index', [
            'budgetItems' => $budgetItems,
            'budgetTotal' => $wedding->budget_total,
        ]);
    }
}
