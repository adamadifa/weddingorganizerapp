<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

use App\Traits\BelongsToTenant;

class Wedding extends Model
{
    use BelongsToTenant;

    protected $fillable = [
        'tenant_id',
        'user_id',
        'package_id',
        'partner_1_name',
        'partner_2_name',
        'bride_email',
        'groom_email',
        'bride_phone',
        'groom_phone',
        'wedding_date',
        'theme',
        'location',
        'budget_total',
        'guest_count',
        'partner_1_photo',
        'partner_2_photo',
        'status',
    ];

    protected $appends = ['bride_name', 'groom_name', 'bride_photo_url', 'groom_photo_url'];

    public function getBrideNameAttribute()
    {
        return $this->partner_1_name;
    }

    public function getGroomNameAttribute()
    {
        return $this->partner_2_name;
    }

    public function getBridePhotoUrlAttribute()
    {
        return $this->partner_1_photo ? Storage::disk('public')->url($this->partner_1_photo) : null;
    }

    public function getGroomPhotoUrlAttribute()
    {
        return $this->partner_2_photo ? Storage::disk('public')->url($this->partner_2_photo) : null;
    }

    protected $casts = [
        'wedding_date' => 'date',
        'budget_total' => 'decimal:2',
    ];

    public function tenant()
    {
        return $this->belongsTo(Tenant::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function package()
    {
        return $this->belongsTo(WeddingPackage::class);
    }
    
    public function checklists()
    {
        return $this->hasMany(Checklist::class);
    }

    public function budgetItems()
    {
        return $this->hasMany(BudgetItem::class);
    }
    
    public function guests()
    {
        return $this->hasMany(Guest::class);
    }
}
