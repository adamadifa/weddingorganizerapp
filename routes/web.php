<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\RegisterController;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

use App\Http\Controllers\Auth\WoRegisterController;

Route::middleware('guest')->group(function () {
    Route::get('login', [LoginController::class, 'show'])->name('login');
    Route::post('login', [LoginController::class, 'store']);
    Route::get('register', [RegisterController::class, 'show'])->name('register');
    Route::post('register', [RegisterController::class, 'store']);
    Route::get('wo/register', [WoRegisterController::class, 'show'])->name('wo.register');
    Route::post('wo/register', [WoRegisterController::class, 'store']);
});

Route::middleware(['auth', 'role:wo'])->group(function () {
    Route::get('/wo/dashboard', [App\Http\Controllers\WoDashboardController::class, 'index'])->name('wo.dashboard');
    Route::resource('/wo/checklist-templates', App\Http\Controllers\WO\ChecklistTemplateController::class)->names('wo.checklist-templates');
    Route::resource('/wo/weddings', App\Http\Controllers\WO\WeddingController::class)->names('wo.weddings');
    Route::resource('/wo/packages', App\Http\Controllers\WO\PackageController::class)->names('wo.packages');
    
    // Wedding Checklist Routes (WO)
    Route::controller(App\Http\Controllers\WO\Wedding\ChecklistController::class)->group(function () {
        Route::get('/wo/weddings/{wedding}/checklists', 'index')->name('wo.weddings.checklists.index');
        Route::post('/wo/weddings/{wedding}/checklists/import', 'import')->name('wo.weddings.checklists.import');
        Route::post('/wo/weddings/{wedding}/checklists', 'store')->name('wo.weddings.checklists.store');
        Route::put('/wo/checklists/{checklist}', 'update')->name('wo.checklists.update');
        Route::delete('/wo/checklists/{checklist}', 'destroy')->name('wo.checklists.destroy');
    });

    // Wedding Guest Routes (WO)
    Route::controller(App\Http\Controllers\WO\Wedding\GuestController::class)->group(function () {
        Route::get('/wo/weddings/{wedding}/guests', 'index')->name('wo.weddings.guests.index');
        Route::post('/wo/weddings/{wedding}/guests', 'store')->name('wo.weddings.guests.store');
        Route::put('/wo/guests/{guest}', 'update')->name('wo.guests.update');
        Route::delete('/wo/guests/{guest}', 'destroy')->name('wo.guests.destroy');
    });

    // Wedding Budget Routes (WO)
    Route::controller(App\Http\Controllers\WO\Wedding\BudgetController::class)->group(function () {
        Route::get('/wo/weddings/{wedding}/budget', 'index')->name('wo.weddings.budget.index');
        Route::post('/wo/weddings/{wedding}/budget', 'store')->name('wo.budget.store');
        Route::put('/wo/budget/{budgetItem}', 'update')->name('wo.budget.update');
        Route::delete('/wo/budget/{budgetItem}', 'destroy')->name('wo.budget.destroy');
    });
    
    // Wedding Vendors (Assignments)
    Route::controller(App\Http\Controllers\WO\Wedding\VendorController::class)->group(function () {
        Route::get('/wo/weddings/{wedding}/vendors', 'index')->name('wo.weddings.vendors.index');
        Route::post('/wo/weddings/{wedding}/vendors', 'store')->name('wo.weddings.vendors.store');
        Route::delete('/wo/weddings/vendors/{budgetItem}', 'destroy')->name('wo.weddings.vendors.destroy');
    });

    // Wedding Timeline Routes (WO)
    Route::controller(App\Http\Controllers\WO\Wedding\TimelineController::class)->group(function () {
        Route::get('/wo/weddings/{wedding}/timeline', 'index')->name('wo.weddings.timeline.index');
        Route::post('/wo/weddings/{wedding}/timeline', 'store')->name('wo.weddings.timeline.store');
        Route::put('/wo/timeline/{timeline}', 'update')->name('wo.timeline.update');
        Route::delete('/wo/timeline/{timeline}', 'destroy')->name('wo.timeline.destroy');
    });

    // Global Vendor Management
    Route::resource('/wo/vendors', App\Http\Controllers\WO\VendorController::class)->names([
        'index' => 'wo.vendors.index',
        'create' => 'wo.vendors.create',
        'store' => 'wo.vendors.store',
        'edit' => 'wo.vendors.edit',
        'update' => 'wo.vendors.update',
        'destroy' => 'wo.vendors.destroy',
    ]);
    Route::get('/wo/weddings/{wedding}/budget-items', [App\Http\Controllers\WO\WeddingController::class, 'getBudgetItems'])->name('wo.weddings.budget-items');

    // Finance Dashboard & CRUD
    Route::resource('/wo/finances', App\Http\Controllers\WO\FinanceController::class)->names([
        'index' => 'wo.finances.index',
        'create' => 'wo.finances.create',
        'store' => 'wo.finances.store',
        'edit' => 'wo.finances.edit',
        'update' => 'wo.finances.update',
        'destroy' => 'wo.finances.destroy',
    ]);
    
    // Client Management
    Route::resource('/wo/clients', App\Http\Controllers\WO\ClientController::class)->names([
        'index' => 'wo.clients.index',
        'create' => 'wo.clients.create', // redirect to wedding create
        'store' => 'wo.clients.store', // needed?
        'edit' => 'wo.clients.edit',
        'update' => 'wo.clients.update',
        'destroy' => 'wo.clients.destroy',
        'destroy' => 'wo.clients.destroy',
    ]);

    // Profile Settings
    Route::controller(App\Http\Controllers\WO\ProfileController::class)->group(function () {
        Route::get('/wo/profile', 'show')->name('wo.profile.show');
        Route::put('/wo/profile', 'update')->name('wo.profile.update');
        Route::put('/wo/profile/password', 'updatePassword')->name('wo.profile.password');
        Route::post('/wo/profile/tenant', 'updateTenant')->name('wo.profile.tenant'); // Post for file upload support with method spoofing if needed, but modern laravel handles PUT file uploads? 
        // HTML forms only support GET/POST, but Inertia handling PUT with files can be tricky in PHP.
        // Laravel's _method = PUT works. But sometimes multipart/form-data with PUT is buggy in PHP.
        // Let's use POST for tenant update with file upload just to be safe or ensure _method is handled.
        // Actually, Inertia router.post(url, {_method: 'put'}) is standard. 
        // But for file uploads, standard POST is safest. Let's use POST for tenant update or use _method field.
        // Let's use POST and name it updateTenant.
    });
});

Route::middleware('auth')->group(function () {
    Route::post('logout', [LoginController::class, 'destroy'])->name('logout');
});

Route::middleware(['auth', 'role:bride|groom'])->group(function () {
    Route::get('/dashboard', [App\Http\Controllers\Bride\DashboardController::class, 'index'])->name('dashboard');
    Route::get('/my-wedding', [App\Http\Controllers\Bride\WeddingController::class, 'index'])->name('my-wedding');

    Route::group(['middleware' => ['role:bride|groom']], function () {
         Route::get('/checklist', [App\Http\Controllers\Bride\ChecklistController::class, 'index'])->name('bride.checklist.index');
         Route::put('/checklist/{checklist}', [App\Http\Controllers\Bride\ChecklistController::class, 'update'])->name('bride.checklist.update');

         Route::get('/my-wedding', [App\Http\Controllers\Bride\WeddingController::class, 'show'])->name('bride.wedding.show');
         Route::put('/my-wedding', [App\Http\Controllers\Bride\WeddingController::class, 'update'])->name('bride.wedding.update');

         Route::get('/guests', [App\Http\Controllers\Bride\GuestController::class, 'index'])->name('bride.guests.index');
         Route::get('/guests/export-excel', [App\Http\Controllers\Bride\GuestController::class, 'exportExcel'])->name('bride.guests.export.excel');
         Route::get('/guests/export-pdf', [App\Http\Controllers\Bride\GuestController::class, 'exportPdf'])->name('bride.guests.export.pdf');
         Route::post('/guests', [App\Http\Controllers\Bride\GuestController::class, 'store'])->name('bride.guests.store');
         Route::put('/guests/{guest}', [App\Http\Controllers\Bride\GuestController::class, 'update'])->name('bride.guests.update');
         Route::delete('/guests/{guest}', [App\Http\Controllers\Bride\GuestController::class, 'destroy'])->name('bride.guests.destroy');

         Route::get('/vendors', [App\Http\Controllers\Bride\VendorController::class, 'index'])->name('bride.vendors.index');

         Route::get('/budget', [App\Http\Controllers\Bride\BudgetController::class, 'index'])->name('bride.budget.index');

         Route::get('/timeline', [App\Http\Controllers\Bride\TimelineController::class, 'index'])->name('bride.timeline.index');
         Route::post('/timeline', [App\Http\Controllers\Bride\TimelineController::class, 'store'])->name('bride.timeline.store');
         Route::put('/timeline/{timeline}', [App\Http\Controllers\Bride\TimelineController::class, 'update'])->name('bride.timeline.update');
         Route::delete('/timeline/{timeline}', [App\Http\Controllers\Bride\TimelineController::class, 'destroy'])->name('bride.timeline.destroy');

         Route::get('/profile', [App\Http\Controllers\Bride\ProfileController::class, 'show'])->name('bride.profile.show');
         Route::put('/profile', [App\Http\Controllers\Bride\ProfileController::class, 'update'])->name('bride.profile.update');
         Route::put('/profile/password', [App\Http\Controllers\Bride\ProfileController::class, 'updatePassword'])->name('bride.profile.password');
    });
});
