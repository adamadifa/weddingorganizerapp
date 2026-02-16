<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Traits\BelongsToTenant;

class Transaction extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'tenant_id',
        'wedding_id',
        'budget_item_id',
        'amount',
        'type',
        'transaction_date',
        'payment_method',
        'notes',
        'proof_file',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'transaction_date' => 'date',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function wedding()
    {
        return $this->belongsTo(Wedding::class);
    }

    public function budgetItem()
    {
        return $this->belongsTo(BudgetItem::class);
    }
}
