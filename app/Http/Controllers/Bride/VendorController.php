<?php

namespace App\Http\Controllers\Bride;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class VendorController extends Controller
{
    public function index()
    {
        $wedding = Auth::user()->wedding;

        if (!$wedding) {
            return redirect()->route('dashboard');
        }

        // Vendors are tenant-scoped, so we fetch vendors belonging to the bride's tenant
        $vendors = Vendor::where('tenant_id', $wedding->tenant_id)->get();

        $agent = new \Jenssegers\Agent\Agent();
        $isMobile = $agent->isMobile();

        return Inertia::render($isMobile ? 'Bride/VendorMobile' : 'Bride/Vendor/Index', [
            'vendors' => $vendors,
        ]);
    }
}
