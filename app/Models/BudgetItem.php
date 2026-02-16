<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Traits\BelongsToTenant;

class BudgetItem extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'tenant_id',
        'wedding_id',
        'vendor_id',
        'name',
        'estimated_cost',
        'actual_cost',
        'paid_amount',
        'status',
        'notes',
    ];

    protected $casts = [
        'estimated_cost' => 'decimal:2',
        'actual_cost' => 'decimal:2',
        'paid_amount' => 'decimal:2',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function wedding()
    {
        return $this->belongsTo(Wedding::class);
    }

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }

    public function vendor()
    {
        return $this->belongsTo(Vendor::class);
    }
}
