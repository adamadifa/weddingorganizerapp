<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use App\Traits\BelongsToTenant;

class Vendor extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'tenant_id',
        'name',
        'category',
        'default_price',
        'details',
        'contact_phone',
        'contact_email',
        'website',
        'portfolio_urls',
        'rating_internal',
    ];

    protected $casts = [
        'default_price' => 'decimal:2',
        'portfolio_urls' => 'array',
        'rating_internal' => 'integer',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }
}
